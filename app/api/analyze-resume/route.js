import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = "gemini-3.6-flash";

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

    const formData = await request.formData();

    const resume = formData.get("resume");

    const jobDescription = formData.get("jobDescription") || "";

    if (!resume) {
      return NextResponse.json(
        {
          error: "Resume file is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (typeof resume === "string" || !resume.arrayBuffer) {
      return NextResponse.json(
        {
          error: "Invalid resume file.",
        },
        {
          status: 400,
        },
      );
    }

    const maxSize = 5 * 1024 * 1024;

    if (resume.size > maxSize) {
      return NextResponse.json(
        {
          error: "Resume must be smaller than 5 MB.",
        },
        {
          status: 400,
        },
      );
    }

    const allowedMimeTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    const allowedExtensions = [".pdf", ".docx", ".txt"];

    const fileName = resume.name || "";

    const extension = fileName.toLowerCase().slice(fileName.lastIndexOf("."));

    const mimeType = resume.type || "application/pdf";

    const validMimeType = allowedMimeTypes.includes(mimeType);

    const validExtension = allowedExtensions.includes(extension);

    if (!validMimeType && !validExtension) {
      return NextResponse.json(
        {
          error: "Only PDF, DOCX and TXT resume files are supported.",
        },
        {
          status: 400,
        },
      );
    }

    const arrayBuffer = await resume.arrayBuffer();

    const buffer = Buffer.from(arrayBuffer);

    const base64 = buffer.toString("base64");

    const jobDescriptionContext = jobDescription.trim()
      ? `
JOB DESCRIPTION:

${jobDescription}

Use this job description to:

- identify matching skills
- identify missing skills
- identify ATS keywords
- identify relevant experience
- identify useful interview topics
- identify areas that should be technically verified
- give role-specific recommendations
`
      : `
No job description was provided.

Analyze the resume independently and focus on:

- technical skills
- experience
- projects
- resume quality
- ATS readiness
- frontend engineering relevance
- technical interview preparation
`;

    const prompt = `
You are an expert technical recruiter,
resume reviewer, ATS optimization specialist,
and senior technical interviewer.

Analyze the candidate's resume carefully.

IMPORTANT:

Do NOT invent information.

Only mention skills, projects, companies,
technologies, responsibilities or experience
that are actually present in the resume.

${jobDescriptionContext}

Your response will be used by an AI interview
application.

Therefore, the interviewFocus section is extremely
important.

Return ONLY valid JSON.

Use EXACTLY this structure:

{
  "overallScore": 0,
  "candidateName": "",
  "currentRole": "",
  "experience": "",
  "summary": "",

  "skills": [],
  "missingSkills": [],

  "strengths": [],
  "improvements": [],

  "atsKeywords": [],
  "recommendations": [],

  "projects": [
    {
      "name": "",
      "description": "",
      "technologies": []
    }
  ],

  "interviewFocus": {
    "skillsToQuestion": [],
    "projectsToQuestion": [],
    "experienceAreas": [],
    "potentialWeakAreas": [],
    "recommendedTopics": []
  }
}

RULES:

1. overallScore must be a number from 0 to 100.

2. candidateName must be taken from the resume.
If unavailable, use "".

3. currentRole must reflect the candidate's
actual current or most recent role.
Do not invent a role.

4. experience must reflect the experience
stated or clearly supported by the resume.

5. summary should be concise but useful.

6. skills should contain technical skills
actually found in the resume.

7. missingSkills should contain skills that
would strengthen the resume for the supplied
job description.

If there is no job description, provide
reasonable recommendations based only on
the resume and candidate profile.

8. strengths should identify genuine strengths
visible in the resume.

9. improvements should identify concrete
problems such as:

- weak bullet points
- missing metrics
- unclear impact
- poor structure
- missing keywords
- weak project descriptions
- unnecessary information

10. atsKeywords should contain useful technical
keywords already present or strongly justified
by the job description.

Do not fabricate experience.

11. recommendations should be actionable.

12. projects should contain ONLY projects
actually mentioned in the resume.

13. Keep the JSON valid.

14. Do not wrap JSON in markdown.

15. Do not include additional top-level fields.

16. interviewFocus.skillsToQuestion must contain
important technical skills ACTUALLY PRESENT in
the resume that should be tested during an interview.

Example:

[
  "React",
  "Next.js",
  "JavaScript",
  "REST API integration"
]

Do not add a technology that is not supported
by the resume.

17. interviewFocus.projectsToQuestion must contain
project names ACTUALLY PRESENT in the resume that
can be used to create project-specific interview
questions.

Do not invent project names.

18. interviewFocus.experienceAreas must identify
real work areas, responsibilities or technologies
mentioned in the candidate's professional experience.

Examples:

[
  "Next.js SSR",
  "API integration",
  "frontend performance optimization",
  "responsive UI development"
]

Only include areas supported by the resume.

19. interviewFocus.potentialWeakAreas should identify
areas where the resume is vague, lacks measurable
impact, or where the candidate's technical depth
should be verified.

Examples:

[
  "Performance improvements are mentioned without
   measurable metrics",
  "Limited detail about testing strategy"
]

Do not claim the candidate lacks a skill unless
the resume provides reasonable evidence for that.

20. interviewFocus.recommendedTopics should contain
technical interview topics strongly supported by
the candidate's resume.

For example, if the resume contains React,
Next.js, SSR and API integration, appropriate
topics could include:

[
  "React performance",
  "Next.js SSR",
  "API integration",
  "JavaScript",
  "frontend architecture"
]

21. Do not generate interviewFocus topics based
only on generic frontend knowledge.

Use the actual resume as the primary source.

22. Do not invent companies, projects,
technologies, achievements or responsibilities.

23. Keep interviewFocus concise and useful
for a technical interviewer.

24. If a project exists in the resume, use its
actual name and technologies.

25. The goal is to help a technical interviewer
ask personalized questions based on what the
candidate actually claims.
`;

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
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64,
                  },
                },
              ],
            },
          ],

          generationConfig: {
            responseMimeType: "application/json",

            temperature: 0.2,

            maxOutputTokens: 4000,
          },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini resume analysis error:", data);

      const message = data?.error?.message || "Failed to analyze resume.";

      if (response.status === 429 || message.toLowerCase().includes("quota")) {
        return NextResponse.json(
          {
            error:
              "Gemini API quota has been exceeded. Please wait for the quota to reset and try again.",
            code: "QUOTA_EXCEEDED",
          },
          {
            status: 429,
          },
        );
      }

      return NextResponse.json(
        {
          error: message,
        },
        {
          status: response.status || 500,
        },
      );
    }

    const output = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!output) {
      return NextResponse.json(
        {
          error: "Gemini returned an empty response.",
        },
        {
          status: 500,
        },
      );
    }

    let analysis;

    try {
      analysis = JSON.parse(output);
    } catch (error) {
      console.error("Invalid Gemini resume JSON:", output);

      return NextResponse.json(
        {
          error: "Gemini returned invalid resume analysis JSON.",
        },
        {
          status: 500,
        },
      );
    }

    const rawInterviewFocus = analysis?.interviewFocus || {};

    const interviewFocus = {
      skillsToQuestion: Array.isArray(rawInterviewFocus.skillsToQuestion)
        ? rawInterviewFocus.skillsToQuestion
        : [],

      projectsToQuestion: Array.isArray(rawInterviewFocus.projectsToQuestion)
        ? rawInterviewFocus.projectsToQuestion
        : [],

      experienceAreas: Array.isArray(rawInterviewFocus.experienceAreas)
        ? rawInterviewFocus.experienceAreas
        : [],

      potentialWeakAreas: Array.isArray(rawInterviewFocus.potentialWeakAreas)
        ? rawInterviewFocus.potentialWeakAreas
        : [],

      recommendedTopics: Array.isArray(rawInterviewFocus.recommendedTopics)
        ? rawInterviewFocus.recommendedTopics
        : [],
    };

    const normalizedAnalysis = {
      overallScore: Math.max(
        0,
        Math.min(100, Number(analysis?.overallScore) || 0),
      ),

      candidateName: analysis?.candidateName || "",

      currentRole: analysis?.currentRole || "",

      experience: analysis?.experience || "",

      summary: analysis?.summary || "",

      skills: Array.isArray(analysis?.skills) ? analysis.skills : [],

      missingSkills: Array.isArray(analysis?.missingSkills)
        ? analysis.missingSkills
        : [],

      strengths: Array.isArray(analysis?.strengths) ? analysis.strengths : [],

      improvements: Array.isArray(analysis?.improvements)
        ? analysis.improvements
        : [],

      atsKeywords: Array.isArray(analysis?.atsKeywords)
        ? analysis.atsKeywords
        : [],

      recommendations: Array.isArray(analysis?.recommendations)
        ? analysis.recommendations
        : [],

      projects: Array.isArray(analysis?.projects)
        ? analysis.projects.map((project) => ({
            name: project?.name || "",

            description: project?.description || "",

            technologies: Array.isArray(project?.technologies)
              ? project.technologies
              : [],
          }))
        : [],

      interviewFocus,
    };

    return NextResponse.json({
      success: true,

      analysis: normalizedAnalysis,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);

    return NextResponse.json(
      {
        error: error?.message || "Failed to analyze resume.",
      },
      {
        status: 500,
      },
    );
  }
}
