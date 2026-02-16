"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnalyticsOverview,
  ServiceHealth,
  getAnalyticsOverview,
  getNodeHealth,
  getPythonHealth,
} from "@/lib/platformApi";
import { useSelectedUser } from "@/components/SelectedUserProvider";

const fallbackOverview: AnalyticsOverview = {
  users: 2,
  courses: 2,
  lessons: 6,
  completionRate: 40,
  quizAttempts: 0,
  averageQuizScore: 0,
  latestQuizScore: null,
  quizTrend: [],
  knowledgeBaseItems: 0,
  activeQuizSessions: 0,
  recentCourses: [
    { id: 1, title: "AI Fundamentals", lessons: 4, completed: 2 },
    { id: 2, title: "IT Compliance 101", lessons: 2, completed: 1 },
  ],
};

export default function Dashboard() {
  const [overview, setOverview] = useState<AnalyticsOverview>(fallbackOverview);
  const { selectedUserId, selectedUser } = useSelectedUser();
  const [nodeHealth, setNodeHealth] = useState<ServiceHealth | null>(null);
  const [pythonHealth, setPythonHealth] = useState<ServiceHealth | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOverview() {
      setLoading(true);
      try {
        const [overviewData, nodeData, pythonData] = await Promise.all([
          getAnalyticsOverview(selectedUserId),
          getNodeHealth(),
          getPythonHealth(),
        ]);
        setOverview(overviewData);
        setNodeHealth(nodeData);
        setPythonHealth(pythonData);
      } catch {
        setNodeHealth({ status: "unreachable" });
        setPythonHealth({ status: "unreachable" });
      } finally {
        setLoading(false);
      }
    }

    loadOverview();
  }, [selectedUserId]);

  return (
    <div className="w-full page-enter pb-24 md:pb-0 space-y-4">
      <section className="panel-strong rounded-3xl p-5 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-5 lg:gap-6 items-start">
          <div className="space-y-3 min-w-0">
            <p className="pill">Platform Overview</p>
            <h1 className="text-2xl md:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight leading-[1.1] max-w-[16ch]">
              Modern Learning Dashboard
            </h1>
            <p className="subtle text-base max-w-2xl">
              Revamped workspace connected to Node and Python services with live analytics from Postgres and Redis.
            </p>
          </div>

          <div className="flex flex-row lg:flex-col gap-2.5 w-full lg:w-auto">
            <Link href="/quiz" className="button-primary w-full lg:w-[150px]">Start AI Quiz</Link>
            <Link href="/discovery" className="button-secondary w-full lg:w-[150px]">Browse Library</Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
        <article className="panel rounded-2xl p-4 md:p-5 space-y-2.5">
          <p className="text-sm subtle">Users</p>
          <p className="text-3xl font-extrabold tracking-tight text-slate-900">{loading ? "..." : overview.users}</p>
          <p className="text-sm subtle">Live from analytics endpoint</p>
        </article>

        <article className="panel rounded-2xl p-4 md:p-5 space-y-2.5">
          <p className="text-sm subtle">Courses</p>
          <p className="text-3xl font-extrabold tracking-tight text-slate-900">{loading ? "..." : overview.courses}</p>
          <p className="text-sm subtle">Backed by Postgres</p>
        </article>

        <article className="panel rounded-2xl p-4 md:p-5 space-y-2.5">
          <p className="text-sm subtle">Completion Rate</p>
          <p className="text-3xl font-extrabold tracking-tight text-slate-900">{overview.completionRate}%</p>
          <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full bg-teal-700" style={{ width: `${overview.completionRate}%` }} />
          </div>
        </article>

        <article className="panel rounded-2xl p-4 md:p-5 space-y-3">
          <p className="text-sm subtle">Quiz Performance{selectedUser ? ` (${selectedUser.name})` : ""}</p>
          <div className="space-y-2 text-base">
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-700">Attempts</span>
              <span className="font-semibold text-teal-700">{overview.quizAttempts}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-700">Avg Score</span>
              <span className="font-semibold text-teal-700">{overview.averageQuizScore}%</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-700">Latest Score</span>
              <span className="font-semibold text-teal-700">
                {overview.latestQuizScore == null ? "-" : `${overview.latestQuizScore}%`}
              </span>
            </div>
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-2.5 items-start">
        <article className="panel rounded-2xl p-5 md:p-6 space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold tracking-tight">Recent Courses</h2>
            <Link href="/learning-path" className="text-sm font-semibold text-teal-800 whitespace-nowrap">View full path</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {overview.recentCourses.map((course) => (
              <div key={course.id} className="panel-strong rounded-xl p-4 md:p-5 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Course #{course.id}</p>
                <h3 className="text-lg md:text-xl font-bold tracking-tight leading-[1.2]">
                  {course.title}
                </h3>
                <p className="text-sm subtle">{course.lessons} lessons • {course.completed} completed</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel rounded-2xl p-5 md:p-6 space-y-3">
          <h2 className="text-xl font-extrabold tracking-tight">Backend Snapshot</h2>
          <ul className="space-y-2 text-base subtle">
            <li>Lessons indexed: {overview.lessons}</li>
            <li>Knowledge base items: {overview.knowledgeBaseItems}</li>
            <li>Active quiz sessions: {overview.activeQuizSessions}</li>
            <li>Node API: {nodeHealth?.status ?? "loading"}</li>
            <li>Python API: {pythonHealth?.status ?? "loading"}</li>
          </ul>
          <div className="panel-strong rounded-xl p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-700">User Score Trend</p>
              <span className="text-xs subtle">Last 5 attempts</span>
            </div>
            {overview.quizTrend.length === 0 ? (
              <p className="mt-2 text-sm subtle">No completed quiz attempts yet.</p>
            ) : (
              <div className="mt-2">
                <div className="grid grid-cols-5 gap-1.5 items-end h-20">
                  {overview.quizTrend.map((item) => (
                    <div
                      key={item.attemptId}
                      className="relative rounded-md bg-teal-600/90"
                      style={{ height: `${Math.max(8, item.score)}%` }}
                      title={`${item.score}% • ${item.topic}`}
                    />
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-5 gap-1.5 text-[11px] text-slate-500">
                  {overview.quizTrend.map((item) => (
                    <span key={`score-${item.attemptId}`} className="text-center font-semibold text-slate-700">
                      {item.score}%
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="rounded-xl bg-amber-100/70 border border-amber-200 px-4 py-3 text-base text-amber-900 leading-relaxed">
            If APIs are down, UI falls back to sample values to preserve usability.
          </div>
        </article>
      </section>
    </div>
  );
}
