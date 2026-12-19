"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  async function handleAnalyze() {
    if (!file) {
      setError("Please select your resume PDF first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const uploadResponse = await fetch(
        "http://localhost:5000/api/resume/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadData.error || "Resume upload failed.");
      }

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
        throw new Error(analyzeData.error || "Analysis failed.");
      }

      setAnalysis(
        analyzeData.analysis || JSON.stringify(analyzeData, null, 2)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-xl font-bold">AI Career Copilot</h1>

        <button
          onClick={() => scrollToSection("analyzer")}
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-700"
        >
          Get Started
        </button>
      </nav>

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          AI-Powered Career Assistant
        </div>

        <h2 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
          Build your career with
          <span className="text-blue-500"> AI</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Analyze your resume, match yourself with jobs, improve your
          applications, and practice interviews with your personal AI career
          assistant.
        </p>

        <div className="mt-10 flex gap-4">
          <button
            onClick={() => scrollToSection("analyzer")}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
          >
            Analyze My Resume
          </button>

          <button
            onClick={() => scrollToSection("features")}
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:bg-slate-900"
          >
            Explore Features
          </button>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3"
      >
        <Feature
          title="Resume Analysis"
          description="Get AI-powered feedback on your resume and discover areas for improvement."
          onClick={() => scrollToSection("analyzer")}
        />

        <Feature
          title="Job Matching"
          description="Compare your resume with job descriptions and understand your match score."
          onClick={() => alert("Job Matching feature is coming soon!")}
        />

        <Feature
          title="AI Interview"
          description="Practice realistic interview questions and receive instant feedback."
          onClick={() => alert("AI Interview feature is coming soon!")}
        />
      </section>

      <section
        id="analyzer"
        className="mx-auto max-w-3xl px-6 pb-24"
      >
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-center text-3xl font-bold">
            Resume Analyzer
          </h2>

          <p className="mt-3 text-center text-slate-400">
            Upload your resume and let AI analyze your career profile.
          </p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-8 block w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-white"
          />

          {file && (
            <p className="mt-3 text-sm text-green-400">
              Selected: {file.name}
            </p>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Analyzing Resume..." : "Analyze Resume"}
          </button>

          {error && (
            <p className="mt-5 rounded-lg bg-red-500/10 p-4 text-red-400">
              {error}
            </p>
          )}

          {analysis && (
            <div className="mt-8 rounded-lg border border-slate-700 bg-slate-950 p-6">
              <h3 className="mb-4 text-xl font-bold text-blue-400">
                Your Resume Analysis
              </h3>

              <div className="whitespace-pre-wrap leading-7 text-slate-300">
                {analysis}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function Feature({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:border-blue-500"
    >
      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="mt-3 leading-7 text-slate-400">{description}</p>
    </button>
  );
}