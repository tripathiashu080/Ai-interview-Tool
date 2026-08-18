import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = "gemini-3.6-flash";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function buildResumeContext(resumeAnalysis) {
  if (!resumeAnalysis) {
    return `
No resume analysis is available.

Generate the interview based only on:
- candidate department
- candidate role
- candidate experience
- selected topics
- difficulty
`;
  }

  const interviewFocus = resumeAnalysis?.interviewFocus || {};

  const projects = safeArray(resumeAnalysis?.projects);

  return `
RESUME PERSONALIZATION DATA

Candidate:
${resumeAnalysis?.candidateName || "Candidate"}

Current / Most Recent Role:
${resumeAnalysis?.currentRole || "Not specified"}

Resume Experience:
${resumeAnalysis?.experience || "Not specified"}

Resume Summary:
${resumeAnalysis?.summary || "Not specified"}

Technical Skills:
${safeArray(resumeAnalysis?.skills).join(", ")}

Resume Strengths:
${safeArray(resumeAnalysis?.strengths).join("\n- ")}

Resume Improvements:
${safeArray(resumeAnalysis?.improvements).join("\n- ")}

Projects:
${projects
  .map(
    (project) => `
Project: ${project?.name || ""}
Description: ${project?.description || ""}
Technologies: ${safeArray(project?.technologies).join(", ")}
`,
  )
  .join("\n")}

AI Resume Interview Focus

Skills to Question:
${safeArray(interviewFocus?.skillsToQuestion).join("\n- ")}

Projects to Question:
${safeArray(interviewFocus?.projectsToQuestion).join("\n- ")}

Experience Areas:
${safeArray(interviewFocus?.experienceAreas).join("\n- ")}

Potential Weak Areas:
${safeArray(interviewFocus?.potentialWeakAreas).join("\n- ")}

Recommended Topics:
${safeArray(interviewFocus?.recommendedTopics).join("\n- ")}
`;
}

async function callGemini(apiKey, prompt) {
  const maxRetries = 2;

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
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],

          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.3,
            maxOutputTokens: 5000,
          },
        }),
      },
    );

    const data = await response.json();

    if (response.ok) {
      return data;
    }

    if (response.status === 429) {
      throw {
        status: 429,
        data,
      };
    }

    if (
      (response.status === 500 || response.status === 503) &&
      attempt < maxRetries
    ) {
      const delay = Math.pow(2, attempt) * 1500;

      await sleep(delay);

      continue;
    }

    throw {
      status: response.status,
      data,
    };
  }
}

function generateFallbackQuestions({
  department,
  role,
  difficulty,
  topics,
  questionCount,
}) {
  const topicList = safeArray(topics).length ? topics : ["General Knowledge"];

  const questions = [];

  const templates = {
    Engineering: [
      `Explain how you would approach a real-world problem involving {topic} in your role as a ${role}.`,
      `What are the most important considerations when implementing {topic} in a production application?`,
      `Describe a difficult problem you might face with {topic} and explain how you would debug and solve it.`,
      `How would you improve the performance, reliability, or maintainability of a system involving {topic}?`,
      `Give an example of a scenario where choosing the wrong approach to {topic} could cause a production issue. How would you prevent it?`,
    ],

    "QA & Testing": [
      `As a ${role}, how would you create a complete test strategy for a feature involving {topic}?`,
      `Suppose you find a defect related to {topic}. How would you reproduce it, document it, and work with the development team to resolve it?`,
      `How would you decide which test cases are most important when testing {topic} in a production application?`,
      `Describe how you would automate or improve testing for a feature involving {topic}.`,
      `A test involving {topic} passes locally but fails in CI. How would you investigate the problem?`,
    ],

    Data: [
      `As a ${role}, how would you use {topic} to investigate a real business problem?`,
      `Suppose your data contains unexpected values related to {topic}. How would you identify and handle the problem?`,
      `How would you validate the accuracy of an analysis involving {topic}?`,
      `Describe a practical scenario where {topic} could affect an important business decision.`,
      `How would you improve the reliability and performance of a data workflow involving {topic}?`,
    ],

    "DevOps & Cloud": [
      `As a ${role}, how would you design a reliable production workflow involving {topic}?`,
      `Suppose a production system involving {topic} suddenly becomes unavailable. How would you investigate it?`,
      `What monitoring and alerting would you implement for a system using {topic}?`,
      `How would you improve scalability and reliability for infrastructure involving {topic}?`,
      `Describe a real-world failure scenario involving {topic} and explain how you would prevent it.`,
    ],

    "UI/UX & Design": [
      `As a ${role}, how would you approach a design problem involving {topic}?`,
      `How would you use {topic} to improve the user experience of a product?`,
      `Describe how you would validate a design decision involving {topic}.`,
      `Suppose users are struggling with a feature related to {topic}. How would you investigate and improve the experience?`,
      `How would you balance business requirements, usability, and visual design when working with {topic}?`,
    ],

    "Teaching & Education": [
      `As a ${role}, how would you teach or explain {topic} to students with different levels of understanding?`,
      `How would you design a lesson plan around {topic}?`,
      `Suppose students are struggling with {topic}. How would you identify the problem and change your teaching approach?`,
      `How would you assess whether students have actually understood {topic}?`,
      `Describe a classroom scenario involving {topic} and explain how you would handle it.`,
    ],
  };

  const departmentTemplates = templates[department] || templates.Engineering;

  for (let index = 0; index < questionCount; index++) {
    const template = departmentTemplates[index % departmentTemplates.length];

    const topic = topicList[index % topicList.length];

    questions.push({
      id: `fallback-${Date.now()}-${index}`,

      question: template.replace("{topic}", topic),

      topic,

      difficulty,

      personalized: false,

      source:
        "Fallback question generated locally because Gemini quota was unavailable.",
    });
  }

  return questions;
}

function normalizeQuestions(
  questions,
  selectedTopics,
  difficulty,
  questionCount,
) {
  return questions.slice(0, questionCount).map((item, index) => ({
    id: item?.id || `q-${index + 1}`,

    question:
      typeof item?.question === "string" && item.question.trim()
        ? item.question.trim()
        : `Explain ${selectedTopics[index % selectedTopics.length]} in detail.`,

    topic:
      typeof item?.topic === "string" && item.topic.trim()
        ? item.topic.trim()
        : selectedTopics[index % selectedTopics.length],

    difficulty:
      typeof item?.difficulty === "string" && item.difficulty.trim()
        ? item.difficulty.trim()
        : difficulty,

    personalized: Boolean(item?.personalized),

    source:
      typeof item?.source === "string" ? item.source : "Technical knowledge",
  }));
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

    const {
      department,
      role,
      experience,
      difficulty,
      topics,
      resumeAnalysis,
      questionCount,
      resumePersonalization,
      mode,
      practiceTopic,
    } = body;

    if (!role) {
      return NextResponse.json(
        {
          error: "Role is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!experience) {
      return NextResponse.json(
        {
          error: "Experience is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (!difficulty) {
      return NextResponse.json(
        {
          error: "Difficulty is required.",
        },
        {
          status: 400,
        },
      );
    }

    const selectedTopics = safeArray(topics).filter(
      (topic) => typeof topic === "string" && topic.trim(),
    );

    if (!selectedTopics.length) {
      return NextResponse.json(
        {
          error: "At least one interview topic is required.",
        },
        {
          status: 400,
        },
      );
    }

    const normalizedDepartment =
      typeof department === "string" && department.trim()
        ? department.trim()
        : "Engineering";

    const isPracticeMode = mode === "practice";

    const requestedQuestionCount = isPracticeMode
      ? 5
      : Number(questionCount) || 5;

    const allowedQuestionCounts = [5, 7, 10];

    const finalQuestionCount = allowedQuestionCounts.includes(
      requestedQuestionCount,
    )
      ? requestedQuestionCount
      : 5;

    const shouldPersonalize = resumePersonalization !== false;

    const usableResumeAnalysis = shouldPersonalize ? resumeAnalysis : null;

    const resumeContext = buildResumeContext(usableResumeAnalysis);

    const hasResume = Boolean(usableResumeAnalysis);

    const prompt = `
You are an expert professional interviewer.

You are conducting an interview for the following candidate.

Department:
${normalizedDepartment}

Role:
${role}

Experience:
${experience}

Difficulty:
${difficulty}

Selected Topics:
${selectedTopics.join(", ")}

Interview Mode:
${isPracticeMode ? "Practice Mode" : "Normal Interview"}

Practice Topic:
${practiceTopic || "None"}

${resumeContext}

IMPORTANT RULES:

1. The interview must match the department.

2. The interview must match the candidate's role.

3. Do not assume that every candidate is a software developer.

4. Ask realistic professional questions.

5. Test practical understanding.

6. Include scenario-based questions.

7. If resume information is available, personalize questions using the resume.

8. Never invent companies, projects, technologies, responsibilities,
   achievements, or experience.

9. For QA interviews, focus on testing, defects, automation,
   test strategy, API testing, regression and quality engineering.

10. For Teaching interviews, focus on teaching methodology,
    lesson planning, classroom management, assessment and
    student engagement.

11. For Data interviews, focus on data analysis, SQL,
    statistics, data quality and business problems.

12. For DevOps interviews, focus on cloud, infrastructure,
    CI/CD, containers, monitoring and reliability.

13. For Design interviews, focus on UX, UI, research,
    usability, accessibility and product design.

14. For Engineering interviews, focus on programming,
    architecture, debugging, performance and system design.

Generate exactly ${finalQuestionCount} questions.

Return ONLY JSON.

Structure:

{
  "questions": [
    {
      "question": "",
      "topic": "",
      "difficulty": "",
      "personalized": false,
      "source": ""
    }
  ]
}

Rules:

- Exactly ${finalQuestionCount} questions.
- No markdown.
- No explanation outside JSON.
- topic should be one of the selected topics.
- difficulty should be "${difficulty}".
`;

    let data;

    try {
      data = await callGemini(apiKey, prompt);
    } catch (geminiError) {
      console.warn(
        "Gemini unavailable. Using fallback questions.",
        geminiError?.status,
      );

      const fallbackQuestions = generateFallbackQuestions({
        department: normalizedDepartment,

        role,

        difficulty,

        topics: selectedTopics,

        questionCount: finalQuestionCount,
      });

      return NextResponse.json({
        success: true,

        personalized: false,

        fallback: true,

        reason: "Gemini quota/rate limit exceeded.",

        questionCount: finalQuestionCount,

        mode: isPracticeMode ? "practice" : "interview",

        questions: fallbackQuestions,
      });
    }

    const output = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!output) {
      throw new Error("Gemini returned an empty response.");
    }

    let parsed;

    try {
      parsed = JSON.parse(output);
    } catch (error) {
      console.error("Invalid Gemini interview JSON:", output);

      const fallbackQuestions = generateFallbackQuestions({
        department: normalizedDepartment,

        role,

        difficulty,

        topics: selectedTopics,

        questionCount: finalQuestionCount,
      });

      return NextResponse.json({
        success: true,

        personalized: false,

        fallback: true,

        reason: "Gemini returned invalid JSON.",

        questionCount: finalQuestionCount,

        mode: isPracticeMode ? "practice" : "interview",

        questions: fallbackQuestions,
      });
    }

    if (!Array.isArray(parsed?.questions)) {
      throw new Error("Gemini did not return a questions array.");
    }

    if (parsed.questions.length < finalQuestionCount) {
      throw new Error(
        `Gemini generated fewer than ${finalQuestionCount} questions.`,
      );
    }

    const questions = normalizeQuestions(
      parsed.questions,

      selectedTopics,

      difficulty,

      finalQuestionCount,
    );

    return NextResponse.json({
      success: true,

      personalized: hasResume,

      fallback: false,

      questionCount: finalQuestionCount,

      mode: isPracticeMode ? "practice" : "interview",

      department: normalizedDepartment,

      role,

      questions,
    });
  } catch (error) {
    console.error("Generate interview error:", error);

    return NextResponse.json(
      {
        error: error?.message || "Failed to generate interview.",
      },
      {
        status: 500,
      },
    );
  }
}
