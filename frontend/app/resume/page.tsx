"use client";

import { useState } from "react";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [score, setScore] = useState<number | null>(null);

  const [strengths, setStrengths] = useState("");
  const [weaknesses, setWeaknesses] = useState("");
  const [skills, setSkills] = useState("");
  const [missingSkills, setMissingSkills] = useState("");
  const [projectFeedback, setProjectFeedback] = useState("");
  const [actionPlan, setActionPlan] = useState("");

  const [loading, setLoading] = useState(false);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setAnalysis("");
      setScore(null);
      setStrengths("");
      setWeaknesses("");
      setSkills("");
      setMissingSkills("");
      setProjectFeedback("");
      setActionPlan("");
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      // Step 1: Upload PDF and extract text
      const uploadResponse = await fetch(
        "http://localhost:5000/api/resume/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          uploadData.message || "Resume upload failed"
        );
      }

      // Step 2: Send extracted text to AI
      const analyzeResponse = await fetch(
        "http://localhost:5000/api/resume/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText: uploadData.text,
          }),
        }
      );

      const analyzeData = await analyzeResponse.json();

      if (!analyzeResponse.ok) {
        throw new Error(
          analyzeData.message || "AI analysis failed"
        );
      }

      const aiText = analyzeData.analysis;

      setAnalysis(aiText);

      // Extract score
      const scoreMatch = aiText.match(
        /RESUME SCORE:\s*(\d+)\s*(?:\/\s*100)?/i
      );

      if (scoreMatch) {
        setScore(Number(scoreMatch[1]));
      }

      // Extract individual sections
      const getSection = (start: string, end: string) => {
        const startIndex = aiText.indexOf(start);
        const endIndex = aiText.indexOf(end);

        if (startIndex === -1) return "";

        return aiText
          .substring(
            startIndex + start.length,
            endIndex === -1 ? aiText.length : endIndex
          )
          .trim();
      };

      setStrengths(
        getSection("STRENGTHS:", "WEAKNESSES:")
      );

      setWeaknesses(
        getSection("WEAKNESSES:", "TECHNICAL SKILLS:")
      );

      setSkills(
        getSection("TECHNICAL SKILLS:", "MISSING SKILLS:")
      );

      setMissingSkills(
        getSection("MISSING SKILLS:", "PROJECT FEEDBACK:")
      );

      setProjectFeedback(
        getSection("PROJECT FEEDBACK:", "ACTION PLAN:")
      );

      setActionPlan(
        getSection("ACTION PLAN:", "")
      );
    } catch (error) {
      console.error(error);

      alert(
        "Something went wrong. Make sure the backend and Ollama are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            AI Career Copilot
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Resume Analyzer
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Upload your resume and get practical AI-powered feedback
            to improve your chances of landing a great job.
          </p>
        </div>

        {/* Upload Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8">

          <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 px-6 text-center">

            <div className="text-6xl">
              📄
            </div>

            <h2 className="mt-5 text-xl font-semibold">
              {file ? file.name : "Upload your resume"}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {file
                ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                : "PDF files are recommended"}
            </p>

            <label className="mt-6 cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700">
              Choose Resume

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "🤖 Analyzing Resume..." : "Analyze Resume"}
          </button>

          {loading && (
            <p className="mt-4 text-center text-sm text-slate-400">
              Your local AI is reviewing your resume. This may take
              a little while.
            </p>
          )}
        </div>

        {/* Results */}
        {analysis && !loading && (
          <div className="mt-10 space-y-6">

            {/* Score */}
            {score !== null && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
                      Resume Score
                    </p>

                    <p className="mt-2 text-slate-400">
                      Overall evaluation
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-5xl font-bold text-blue-400">
                      {score}
                    </span>

                    <span className="text-lg text-slate-500">
                      /100
                    </span>
                  </div>
                </div>

                <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-700"
                    style={{
                      width: `${Math.min(score, 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Strengths */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-green-400">
                💪 Strengths
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {strengths || "No strengths section was generated."}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-red-400">
                ⚠️ Weaknesses
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {weaknesses || "No weaknesses section was generated."}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-blue-400">
                🛠️ Technical Skills
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {skills || "No technical skills section was generated."}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-yellow-400">
                📚 Missing Skills
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {missingSkills || "No missing skills section was generated."}
              </div>
            </div>

            {/* Project Feedback */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-purple-400">
                🚀 Project Feedback
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {projectFeedback || "No project feedback was generated."}
              </div>
            </div>

            {/* Action Plan */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-cyan-400">
                📋 Action Plan
              </h2>

              <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {actionPlan || "No action plan was generated."}
              </div>
            </div>

          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pb-6 text-center">
          <p className="text-xs text-slate-600">
            Powered by Next.js, Node.js, Ollama & Gemma
          </p>
        </div>

      </div>
    </main>
  );
}