const { extractTextFromPDF } = require("./pdfService");

function parseStructuredResume(text) {
  if (!text || typeof text !== "string") {
    throw new Error("Resume text is required");
  }

  const sections = {
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
  };

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  let currentSection = null;

  for (const line of lines) {
    const normalized = line.toLowerCase();

    if (
      normalized === "summary" ||
      normalized === "professional summary" ||
      normalized === "profile"
    ) {
      currentSection = "summary";
      continue;
    }

    if (
      normalized === "experience" ||
      normalized === "work experience" ||
      normalized === "professional experience"
    ) {
      currentSection = "experience";
      continue;
    }

    if (
      normalized === "education" ||
      normalized === "academic background"
    ) {
      currentSection = "education";
      continue;
    }

    if (normalized === "skills" || normalized === "technical skills") {
      currentSection = "skills";
      continue;
    }

    if (
      normalized === "projects" ||
      normalized === "academic projects" ||
      normalized === "personal projects"
    ) {
      currentSection = "projects";
      continue;
    }

    if (
      normalized === "certifications" ||
      normalized === "certificates"
    ) {
      currentSection = "certifications";
      continue;
    }

    if (!currentSection) {
      continue;
    }

    if (currentSection === "summary") {
      sections.summary += `${line} `;
    } else {
      sections[currentSection].push(line);
    }
  }

  sections.summary = sections.summary.trim();

  return sections;
}

async function parseResumePDF(filePath) {
  const text = await extractTextFromPDF(filePath);

  return {
    rawText: text,
    structured: parseStructuredResume(text),
  };
}

module.exports = {
  parseStructuredResume,
  parseResumePDF,
};

const { extractTextFromPDF } = require("./pdfService");

function buildPrompt(resumeText) {
  return `
You are an expert resume analyzer.

Analyze the following resume and extract the information into a structured JSON format.

Resume:
--------------------
${resumeText}
--------------------

Return ONLY valid JSON in this exact structure:

{
  "summary": "",
  "experience": [],
  "education": [],
  "skills": [],
  "projects": [],
  "certifications": []
}

Rules:
- Do not invent information.
- If a section is missing, return an empty string or empty array.
- Keep the extracted information concise.
- Return valid JSON only.
`;
}

async function parseResumePDF(filePath) {
  try {
    const text = await extractTextFromPDF(filePath);

    const prompt = buildPrompt(text);

    return {
      rawText: text,
      prompt,
    };
  } catch (error) {
    console.error("Structured parser error:", error);
    throw new Error("Failed to parse resume");
  }
}

module.exports = {
  buildPrompt,
  parseResumePDF,
};