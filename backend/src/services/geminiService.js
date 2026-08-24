const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/**
 * Analyze a resume against a job description using Gemini.
 *
 * @param {string} resumeText
 * @param {string} jobDescription
 * @returns {Promise<Object>}
 */
async function analyzeResume(resumeText, jobDescription) {
  if (!resumeText || !resumeText.trim()) {
    throw new Error("Resume text is required");
  }

  if (!jobDescription || !jobDescription.trim()) {
    throw new Error("Job description is required");
  }

  const prompt = `
You are an expert ATS resume analyzer and technical recruiter.

Analyze the following resume against the given job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON in exactly this structure:

{
  "matchScore": 0,
  "atsScore": 0,
  "matchedSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "keywords": [],
  "summary": ""
}

Rules:
- matchScore must be a number from 0 to 100.
- atsScore must be a number from 0 to 100.
- matchedSkills should contain skills present in both the resume and job description.
- missingSkills should contain important job requirements missing from the resume.
- strengths should contain specific strengths of the candidate.
- weaknesses should contain specific weaknesses or gaps.
- suggestions should contain practical improvements to increase the match.
- keywords should contain important ATS keywords from the job description.
- summary should be a concise overall assessment.
- Do not include markdown.
- Do not wrap the JSON in code fences.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw new Error("Failed to analyze resume with Gemini");
  }
}

module.exports = {
  analyzeResume,
};