"use client";

import { ReactNode, useMemo, useState } from "react";
import {
  GeneratedQuizQuestion,
  QuizSubmitResponse,
  createQuizSession,
  generateQuiz,
  saveQuizAnswer,
  submitQuizAttempt,
} from "@/lib/platformApi";
import { useSelectedUser } from "@/components/SelectedUserProvider";

const difficultyOptions = ["easy", "medium", "hard"] as const;

function renderFormattedFeedback(feedback: string) {
  const lines = feedback.split(/\r?\n/);
  const nodes: ReactNode[] = [];
  let bulletItems: string[] = [];
  let numberedItems: string[] = [];
  let sequence = 0;

  const cleanInlineMarkdown = (value: string) => value.replace(/\*\*(.*?)\*\*/g, "$1").trim();
  const flushLists = () => {
    if (bulletItems.length > 0) {
      nodes.push(
        <ul key={`ul-${sequence++}`} className="list-inside list-disc pl-1 space-y-1">
          {bulletItems.map((item, index) => (
            <li key={`ul-item-${index}`} className="break-words [overflow-wrap:anywhere]">
              {cleanInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      bulletItems = [];
    }

    if (numberedItems.length > 0) {
      nodes.push(
        <ol key={`ol-${sequence++}`} className="list-inside list-decimal pl-1 space-y-1">
          {numberedItems.map((item, index) => (
            <li key={`ol-item-${index}`} className="break-words [overflow-wrap:anywhere]">
              {cleanInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      );
      numberedItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushLists();
      continue;
    }

    const bulletMatch = line.match(/^\*\s+(.*)$/);
    if (bulletMatch) {
      bulletItems.push(bulletMatch[1]);
      continue;
    }

    const numberedMatch = line.match(/^\d+\.\s+(.*)$/);
    if (numberedMatch) {
      numberedItems.push(numberedMatch[1]);
      continue;
    }

    flushLists();

    if (/^\*\*.*\*\*$/.test(line)) {
      nodes.push(
        <h4 key={`h4-${sequence++}`} className="text-sm font-bold text-slate-800 mt-1">
          {cleanInlineMarkdown(line)}
        </h4>
      );
      continue;
    }

      nodes.push(
        <p key={`p-${sequence++}`} className="text-sm leading-relaxed text-slate-700 break-words [overflow-wrap:anywhere]">
          {cleanInlineMarkdown(line)}
        </p>
      );
  }

  flushLists();

  return <div className="space-y-2">{nodes}</div>;
}

export default function Quiz() {
  const [topic, setTopic] = useState("AI compliance");
  const [difficulty, setDifficulty] = useState<(typeof difficultyOptions)[number]>("medium");
  const { selectedUserId, selectedUser } = useSelectedUser();
  const [questions, setQuestions] = useState<GeneratedQuizQuestion[]>([]);
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [sessionKey, setSessionKey] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [result, setResult] = useState<QuizSubmitResponse | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const current = questions[activeIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const canSubmit = questions.length > 0 && answeredCount === questions.length;

  async function handleGenerate() {
    setLoadingGenerate(true);
    setErrorMessage(null);
    setStatusMessage(null);
    setResult(null);
    setAnswers({});
    setActiveIndex(0);

    try {
      const quizResponse = await generateQuiz(topic, difficulty, 5, selectedUserId);
      setAttemptId(quizResponse.attempt_id);
      setQuestions(quizResponse.questions);

      try {
        const sessionResponse = await createQuizSession(selectedUserId, `topic-${topic.toLowerCase().replace(/\s+/g, "-")}`);
        setSessionKey(sessionResponse.sessionKey);
      } catch {
        setSessionKey(null);
      }

      setStatusMessage("Quiz generated. Answers are saved in real time.");
    } catch {
      setErrorMessage("Failed to generate quiz. Check backend health and try again.");
    } finally {
      setLoadingGenerate(false);
    }
  }

  async function handleSelectOption(optionIndex: number) {
    if (attemptId == null) {
      setErrorMessage("Generate a quiz first.");
      return;
    }

    setErrorMessage(null);

    try {
      await saveQuizAnswer(attemptId, activeIndex, optionIndex);
      setAnswers((prev) => ({ ...prev, [activeIndex]: optionIndex }));
      setStatusMessage(`Answer saved for Question ${activeIndex + 1}.`);
    } catch {
      setErrorMessage("Could not save answer in real time. Please retry.");
    }
  }

  async function handleSubmit() {
    if (attemptId == null || !canSubmit) {
      return;
    }

    setLoadingSubmit(true);
    setErrorMessage(null);

    try {
      const response = await submitQuizAttempt(attemptId);
      setResult(response);
      setStatusMessage("Result generated and stored successfully.");
    } catch {
      setErrorMessage("Failed to submit quiz result.");
    } finally {
      setLoadingSubmit(false);
    }
  }

  return (
    <div className="w-full space-y-5 page-enter pb-24 md:pb-0">
      <section className="panel-strong rounded-3xl p-6 md:p-8">
        <p className="pill">Interactive Quiz</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">Real-time Gemini Quiz</h1>
        <p className="subtle mt-2 max-w-2xl">
          Generate questions with Gemini, save each answer instantly, and compute final results from database-backed attempts.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto] gap-3">
          <input
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
            placeholder="Enter a topic, e.g., SOC2 controls"
          />

          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value as (typeof difficultyOptions)[number])}
            className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm"
          >
            {difficultyOptions.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>

          <button onClick={handleGenerate} disabled={loadingGenerate} className="button-primary min-w-[170px] disabled:opacity-70">
            {loadingGenerate ? "Generating..." : "Generate Quiz"}
          </button>
        </div>

        {(sessionKey || attemptId) && (
          <p className="text-xs mt-3 subtle">
            User: {selectedUser?.name ?? selectedUserId} | Session: {sessionKey ?? "-"} | Attempt ID: {attemptId ?? "-"}
          </p>
        )}

        {statusMessage && <p className="mt-3 text-sm text-emerald-700">{statusMessage}</p>}
        {errorMessage && <p className="mt-3 text-sm text-rose-700">{errorMessage}</p>}
      </section>

      {questions.length > 0 && !result && (
        <section className="panel rounded-2xl p-6 md:p-7">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-bold">Question {activeIndex + 1} of {questions.length}</h2>
            <p className="text-sm subtle">Answered: {answeredCount}/{questions.length}</p>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-lg leading-relaxed">{current.question}</p>
          </div>

          <div className="mt-4 space-y-3">
            {current.options.map((option, index) => {
              const selected = answers[activeIndex] === index;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelectOption(index)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    selected
                      ? "bg-teal-50 border-teal-300"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span className="font-semibold">{String.fromCharCode(65 + index)}.</span> {option}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(prev - 1, 0))}
              disabled={activeIndex === 0}
              className="button-secondary disabled:opacity-60"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.min(prev + 1, questions.length - 1))}
              disabled={activeIndex === questions.length - 1}
              className="button-secondary disabled:opacity-60"
            >
              Next
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || loadingSubmit}
              className="button-primary disabled:opacity-60"
            >
              {loadingSubmit ? "Submitting..." : "Submit Quiz"}
            </button>
          </div>
        </section>
      )}

      {result && (
        <section className="panel rounded-2xl p-6 md:p-7 space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Quiz Result</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="panel-strong rounded-xl p-4">
              <p className="text-xs uppercase font-semibold text-slate-500">Score</p>
              <p className="text-3xl font-extrabold mt-2">{result.score}%</p>
            </div>
            <div className="panel-strong rounded-xl p-4">
              <p className="text-xs uppercase font-semibold text-slate-500">Correct</p>
              <p className="text-3xl font-extrabold mt-2">{result.correct}/{result.total}</p>
            </div>
            <div className="panel-strong rounded-xl p-4">
              <p className="text-xs uppercase font-semibold text-slate-500">Topic</p>
              <p className="text-lg font-bold mt-2">{result.topic}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 overflow-hidden space-y-2">
            <p className="text-sm font-semibold text-slate-600">AI Feedback</p>
            {renderFormattedFeedback(result.feedback)}
          </div>

          <div className="space-y-4">
            {result.results.map((item) => (
              <div key={item.question_index} className="rounded-xl border p-4 bg-white space-y-2">
                <p className="font-semibold text-slate-900 leading-snug">Q{item.question_index + 1}. {item.question}</p>
                <p className={`text-sm ${item.is_correct ? "text-emerald-700" : "text-rose-700"}`}>
                  Your answer: {item.selected_option !== null ? String.fromCharCode(65 + item.selected_option) : "Not answered"} |
                  Correct: {String.fromCharCode(65 + item.correct_option)}
                </p>
                {item.explanation && (
                  <p className="text-sm subtle">{item.explanation}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
