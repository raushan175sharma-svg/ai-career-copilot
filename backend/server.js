require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { PDFParse } = require("pdf-parse");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
});

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "AI Career Copilot backend is running!",
  });
});

// Resume upload + PDF text extraction
app.post("/api/resume/upload", upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "No resume uploaded",
    });
  }

  try {
    const parser = new PDFParse({
      data: req.file.buffer,
    });

    const result = await parser.getText();

    await parser.destroy();

    console.log("Resume text extracted successfully");
    console.log("Sending resume to Ollama...");

    res.json({
      message: "Resume uploaded and read successfully",
      filename: req.file.originalname,
      size: req.file.size,
      text: result.text,
    });
  } catch (error) {
    console.error("PDF parsing error:", error);

    res.status(500).json({
      message: "Could not read the PDF",
      error: String(error),
    });
  }
});

// Resume AI analysis using Ollama + Gemma
app.post("/api/resume/analyze", async (req, res) => {
  const { resumeText } = req.body;

  console.log("Analyze request received");

  if (!resumeText) {
    return res.status(400).json({
      message: "Resume text is required",
    });
  }

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
  signal: AbortSignal.timeout(120000),
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gemma3:4b",
         prompt: `You are an expert technical recruiter and career advisor.

Analyze this resume for a final-year Computer Science student who wants a high-paying web development job.

Give a practical and honest analysis.

Use EXACTLY these sections:

RESUME SCORE:
Give a score out of 100 and briefly explain the score.

STRENGTHS:
Give 3 to 5 strong points.

WEAKNESSES:
Give 3 to 5 weaknesses or problems.

TECHNICAL SKILLS:
List the technical skills found in the resume.

MISSING SKILLS:
List important skills the candidate should learn for modern web development jobs.

PROJECT FEEDBACK:
Review the projects and explain how they can be improved.

ACTION PLAN:
Give exactly 5 practical steps the candidate should take next.

Keep the response concise, clear and easy to read.

Resume:
${resumeText}`,
          stream: false,
        }),
      }
    );
    console.log("Ollama responded");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Ollama request failed");
    }

    console.log("AI analysis completed successfully");

    res.json({
      message: "Resume analyzed successfully",
      analysis: data.response,
    });
  } catch (error) {
    console.error("Ollama analysis error:", error);

    res.status(500).json({
      message: error.message || "AI analysis failed",
    });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("Server error:", error);
});