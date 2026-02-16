"use client";

const modules = [
  { title: "Foundations: AI + Compliance", status: "completed", effort: "45 min" },
  { title: "Prompt Craft for Internal Tools", status: "completed", effort: "60 min" },
  { title: "RAG and Policy-safe Answers", status: "in_progress", effort: "75 min" },
  { title: "Auditing AI Output", status: "upcoming", effort: "55 min" },
  { title: "Operational Readiness", status: "upcoming", effort: "50 min" },
];

const statusStyles: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  in_progress: "bg-amber-100 text-amber-900 border-amber-200",
  upcoming: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function LearningPath() {
  return (
    <div className="w-full space-y-5 page-enter pb-24 md:pb-0">
      <section className="panel-strong rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-5 md:items-end md:justify-between">
        <div>
          <p className="pill">Structured Plan</p>
          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">AI Enablement Track</h1>
          <p className="subtle mt-2 max-w-2xl">
            Sequenced learning path adapted for employees handling product, support, and compliance workflows.
          </p>
        </div>
        <div className="panel rounded-2xl px-4 py-3 min-w-[180px]">
          <p className="text-sm subtle">Overall Completion</p>
          <p className="metric mt-2">40%</p>
        </div>
      </section>

      <section className="panel rounded-2xl p-6 md:p-7">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Module Timeline</h2>
          <span className="text-sm subtle">5 modules</span>
        </div>
        <ol className="mt-4 space-y-3">
          {modules.map((module, index) => (
            <li key={module.title} className="panel-strong rounded-xl p-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Module {index + 1}</p>
                <h3 className="text-lg font-bold mt-1">{module.title}</h3>
                <p className="text-sm subtle mt-2">Estimated time: {module.effort}</p>
              </div>
              <span className={`text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full border ${statusStyles[module.status]}`}>
                {module.status.replace("_", " ")}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="panel rounded-2xl p-6 md:p-7">
          <h3 className="text-lg font-bold">Skills You Gain</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Policy-grounded prompting",
              "Vector search basics",
              "Quiz evaluation",
              "Incident response",
              "Secure rollouts",
            ].map((skill) => (
              <span key={skill} className="text-sm px-3 py-1.5 rounded-full bg-teal-100 text-teal-900 border border-teal-200">
                {skill}
              </span>
            ))}
          </div>
        </article>
        <article className="panel rounded-2xl p-6 md:p-7">
          <h3 className="text-lg font-bold">Instructor Note</h3>
          <p className="subtle mt-3">
            Current focus should be module 3. It directly maps to your Python backend flow that performs vector retrieval
            and quiz generation.
          </p>
          <button className="button-primary mt-5">Resume Module 3</button>
        </article>
      </section>
    </div>
  );
}
