import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = "gemini-3.6-flash";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGemini(apiKey, prompt) {
  const maxRetries = 3;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],

          generationConfig: {
            responseMimeType: "application/json",

            responseSchema: {
              type: "OBJECT",
              properties: {
                score: {
                  type: "NUMBER",
                },
                technicalAccuracy: {
                  type: "NUMBER",
                },
                conceptUnderstanding: {
                  type: "NUMBER",
                },
                depth: {
                  type: "NUMBER",
                },
                communication: {
                  type: "NUMBER",
                },
                strengths: {
                  type: "ARRAY",
                  items: {
                    type: "STRING",
                  },
                },
                weaknesses: {
                  type: "ARRAY",
                  items: {
                    type: "STRING",
                  },
                },
                betterAnswer: {
                  type: "STRING",
                },
                followUpQuestion: {
                  type: "STRING",
                },
              },

              required: [
                "score",
                "technicalAccuracy",
                "conceptUnderstanding",
                "depth",
                "communication",
                "strengths",
                "weaknesses",
                "betterAnswer",
                "followUpQuestion",
              ],
            },

            temperature: 0.2,
          },
        }),
      },
    );

    const data = await response.json();

    if (response.ok) {
      return data;
    }

    if (
      (response.status === 429 ||
        response.status === 500 ||
        response.status === 503) &&
      attempt < maxRetries
    ) {
      const delay = Math.pow(2, attempt) * 1500;

      console.log(`Gemini retry ${attempt + 1}/${maxRetries} in ${delay}ms`);

      await sleep(delay);

      continue;
    }

    throw {
      status: response.status,
      data,
    };
  }
}

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY is missing.",
        },
        {
          status: 500,
        },
      );
    }

    const body = await request.json();

    const { question, answer, role, experience, difficulty, topic } = body;

    if (!question || !answer) {
      return NextResponse.json(
        {
          error: "Question and answer are required.",
        },
        {
          status: 400,
        },
      );
    }

    const prompt = `
You are a strict senior technical interviewer evaluating ONE candidate answer.

IMPORTANT:
You must evaluate ONLY the candidate's answer to the EXACT question provided below.

Do NOT:
- evaluate a different question
- assume the candidate answered something they did not mention
- give credit for information that is not present in the answer
- evaluate the candidate based on the question topic alone
- rewrite the candidate's answer before scoring it
- infer technical knowledge that the candidate did not demonstrate

You MAY give partial credit when the candidate demonstrates part of the expected concept.

--------------------------------
INTERVIEW INFORMATION
--------------------------------

Role:
${role || "Frontend Developer"}

Experience:
${experience || "Not specified"}

Difficulty:
${difficulty || "Not specified"}

Topic:
${topic || "General"}

--------------------------------
EXACT INTERVIEW QUESTION
--------------------------------

<<<QUESTION_START>>>

${question}

<<<QUESTION_END>>>

--------------------------------
CANDIDATE'S EXACT ANSWER
--------------------------------

<<<ANSWER_START>>>

${answer}

<<<ANSWER_END>>>

--------------------------------
EVALUATION CRITERIA
--------------------------------

Evaluate these five areas independently:

1. Technical Accuracy
   - Are the technical statements correct?
   - Are there incorrect or misleading statements?

2. Concept Understanding
   - Does the candidate actually understand the concept?
   - Are they explaining WHY/HOW rather than only giving definitions?

3. Depth
   - Did they cover important details?
   - Did they mention trade-offs, edge cases, examples, or practical considerations where relevant?

4. Communication
   - Is the answer structured and understandable?
   - Is the explanation concise and logically organized?

5. Practical Understanding
   - Does the candidate demonstrate how the concept would be used in a real application?

--------------------------------
SCORING
--------------------------------

Score every category from 0 to 10.

Use this general scale:

0-2:
Incorrect, irrelevant, or almost no understanding.

3-4:
Limited understanding with major gaps or mistakes.

5-6:
Basic understanding but missing important details.

7-8:
Good understanding with mostly correct and useful explanation.

9:
Very strong answer with depth and practical understanding.

10:
Exceptional interview-level answer with excellent accuracy, depth,
examples, trade-offs, and practical understanding.

Do NOT give 9 or 10 simply because the answer sounds confident.

--------------------------------
OVERALL SCORE
--------------------------------

The overall score should reflect the actual quality of the candidate's answer.

Consider all five evaluation dimensions.

--------------------------------
STRENGTHS
--------------------------------

List 2-4 specific things the candidate did well.

Do not write generic statements like:

"Good answer."

Instead write things such as:

"Correctly explained that useMemo memoizes a computed value."

--------------------------------
WEAKNESSES
--------------------------------

List 2-4 specific areas that could be improved.

If the answer contains a technical mistake, explicitly mention it.

If the answer is incomplete, mention what important concept was missing.

--------------------------------
BETTER ANSWER
--------------------------------

Write a concise interview-quality answer to the EXACT SAME QUESTION.

Do not answer a different question.

The better answer should be something the candidate could realistically say during an interview.

--------------------------------
FOLLOW-UP QUESTION
--------------------------------

Generate ONE relevant technical follow-up question based on:

1. The EXACT original question
2. The candidate's answer
3. Any weakness or missing depth

Do not introduce an unrelated topic.

--------------------------------
FINAL RULE
--------------------------------

Your evaluation must be based primarily on the candidate's actual answer.

Do not reward knowledge that was not demonstrated.

Return only JSON matching the provided schema.
`;

    const data = await callGemini(apiKey, prompt);

    const output = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!output) {
      console.error("Gemini response:", data);

      return NextResponse.json(
        {
          error: "Gemini returned an empty response.",
        },
        {
          status: 500,
        },
      );
    }

    let evaluation;

    try {
      evaluation = JSON.parse(output);
    } catch (error) {
      console.error("Invalid Gemini JSON:", output);

      return NextResponse.json(
        {
          error: "Gemini returned invalid JSON.",
        },
        {
          status: 500,
        },
      );
    }

    const scoreFields = [
      "score",
      "technicalAccuracy",
      "conceptUnderstanding",
      "depth",
      "communication",
    ];

    for (const field of scoreFields) {
      let value = Number(evaluation[field]);

      if (Number.isNaN(value)) {
        value = 0;
      }

      value = Math.max(0, Math.min(10, value));

      evaluation[field] = Number(value.toFixed(1));
    }

    evaluation.strengths = Array.isArray(evaluation.strengths)
      ? evaluation.strengths
      : [];

    evaluation.weaknesses = Array.isArray(evaluation.weaknesses)
      ? evaluation.weaknesses
      : [];

    evaluation.betterAnswer =
      typeof evaluation.betterAnswer === "string"
        ? evaluation.betterAnswer
        : "";

    evaluation.followUpQuestion =
      typeof evaluation.followUpQuestion === "string"
        ? evaluation.followUpQuestion
        : "";

    return NextResponse.json({
      success: true,
      ...evaluation,
    });
  } catch (error) {
    console.error("Gemini evaluation error:", error);

    const status = error?.status;
    const message = error?.data?.error?.message;

    if (status === 429) {
      return NextResponse.json(
        {
          error: "Gemini quota/rate limit exceeded. Please wait and try again.",
          code: "QUOTA_EXCEEDED",
        },
        {
          status: 429,
        },
      );
    }

    if (status === 404) {
      return NextResponse.json(
        {
          error: message || "Gemini model was not found.",
          code: "MODEL_NOT_FOUND",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        error: message || "Failed to evaluate answer.",
      },
      {
        status: 500,
      },
    );
  }
}
