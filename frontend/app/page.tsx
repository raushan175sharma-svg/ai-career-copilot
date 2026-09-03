export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-xl font-bold">
          AI Career Copilot
        </h1>

        <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-700">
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
          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700">
            Analyze My Resume
          </button>

          <button className="rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:bg-slate-900">
            Explore Features
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        <Feature
          title="Resume Analysis"
          description="Get AI-powered feedback on your resume and discover areas for improvement."
        />

        <Feature
          title="Job Matching"
          description="Compare your resume with job descriptions and understand your match score."
        />

        <Feature
          title="AI Interview"
          description="Practice realistic interview questions and receive instant feedback."
        />
      </section>
    </main>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="mt-3 leading-7 text-slate-400">
        {description}
      </p>
    </div>
  );
}