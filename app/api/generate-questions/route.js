import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey,
});

export async function POST(request) {
  try {
    if (!apiKey) {
      return Response.json(
        {
          error: "GEMINI_API_KEY is missing from .env.local",
        },
        {
          status: 500,
        },
      );
    }

    const body = await request.json();

    const { role, experience, difficulty, topics } = body;

    if (!role || !difficulty || !topics?.length) {
      return Response.json(
        {
          error: "Role, difficulty and topics are required.",
        },
        {
          status: 400,
        },
      );
    }

    const prompt = `
You are an expert technical interviewer.

Create a technical interview for the following candidate.

Candidate role:
${role}

Candidate experience:
${experience || "Not specified"}

Interview difficulty:
${difficulty}

Topics:
${topics.join(", ")}

Generate exactly 5 interview questions.

Requirements:

1. Questions must match the candidate's experience level.
2. Questions must match the selected difficulty.
3. Cover the selected topics.
4. Questions should be suitable for a real technical interview.
5. Avoid duplicate questions.
6. Start with a fundamental question and gradually increase difficulty.
7. Include practical/scenario-based questions.
8. At least one question should test real-world problem solving.
9. Do not provide answers.
10. Do not provide explanations.

Return ONLY valid JSON.

Use exactly this structure:

{
  "questions": [
    {
      "question": "",
      "topic": "",
      "difficulty": ""
    }
  ]
}

There must be exactly 5 objects inside questions.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const output = response.text;

    console.log("Generated questions:", output);

    if (!output) {
      return Response.json(
        {
          error: "Gemini returned an empty response.",
        },
        {
          status: 500,
        },
      );
    }

    let cleanedOutput = output.trim();

    if (cleanedOutput.startsWith("```json")) {
      cleanedOutput = cleanedOutput
        .replace(/^```json/, "")
        .replace(/```$/, "")
        .trim();
    }

    if (cleanedOutput.startsWith("```")) {
      cleanedOutput = cleanedOutput
        .replace(/^```/, "")
        .replace(/```$/, "")
        .trim();
    }

    let result;

    try {
      result = JSON.parse(cleanedOutput);
    } catch (error) {
      console.error("Question JSON parsing failed:", error);

      console.error("Gemini output:", output);

      return Response.json(
        {
          error: "Gemini returned invalid question data.",
        },
        {
          status: 500,
        },
      );
    }

    if (!result.questions || !Array.isArray(result.questions)) {
      return Response.json(
        {
          error: "Invalid question response from Gemini.",
        },
        {
          status: 500,
        },
      );
    }

    return Response.json(result);
  } catch (error) {
    console.error("Generate questions error:", error);

    return Response.json(
      {
        error: error?.message || "Failed to generate interview questions.",
      },
      {
        status: 500,
      },
    );
  }
}
