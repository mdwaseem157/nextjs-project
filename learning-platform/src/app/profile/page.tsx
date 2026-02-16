"use client";

import { useEffect, useState } from "react";
import { ServiceHealth, getNodeHealth, getPythonHealth } from "@/lib/platformApi";
import { useSelectedUser } from "@/components/SelectedUserProvider";

export default function Profile() {
  const { users, selectedUser, selectedUserId, setSelectedUserId } = useSelectedUser();
  const [node, setNode] = useState<ServiceHealth | null>(null);
  const [python, setPython] = useState<ServiceHealth | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [n, p] = await Promise.all([getNodeHealth(), getPythonHealth()]);
        setNode(n);
        setPython(p);
      } catch {
        setNode({ status: "unreachable" });
        setPython({ status: "unreachable" });
      }
    }
    load();
  }, []);

  const primaryUser = selectedUser ?? users[0] ?? { name: "Alex Rivera", role: "employee" };

  function handleChangeUser(value: string) {
    const next = Number.parseInt(value, 10);
    if (Number.isNaN(next) || next <= 0) {
      return;
    }
    setSelectedUserId(next);
  }

  return (
    <div className="w-full space-y-5 page-enter pb-24 md:pb-0">
      <section className="panel-strong rounded-3xl p-6 md:p-8">
        <p className="pill">User Profile</p>
        <div className="mt-3 max-w-[280px]">
          <label className="text-xs uppercase tracking-wide subtle">Active User</label>
          <select
            value={selectedUserId}
            onChange={(event) => handleChangeUser(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">{primaryUser.name}</h1>
        <p className="subtle mt-2">Role: {primaryUser.role}</p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <article className="panel rounded-2xl p-6 md:p-7 lg:col-span-2">
          <h2 className="text-xl font-bold">Verified Skills</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "Prompt Engineering",
              "Policy Mapping",
              "Secure SDLC",
              "AI Incident Triage",
              "Knowledge Retrieval",
              "Evaluation Design",
            ].map((skill) => (
              <div key={skill} className="panel-strong rounded-xl px-4 py-3">
                <p className="font-semibold">{skill}</p>
                <p className="text-xs subtle mt-1">Validated by course completion</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel rounded-2xl p-6 md:p-7">
          <h2 className="text-xl font-bold">Backend Connections</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="subtle">Node.js API</span>
              <span className="font-bold text-teal-700">{node?.status ?? "loading"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="subtle">Python API</span>
              <span className="font-bold text-teal-700">{python?.status ?? "loading"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="subtle">Team users</span>
              <span className="font-bold text-slate-900">{users.length || "-"}</span>
            </div>
          </div>
        </article>
      </section>

      <section className="panel rounded-2xl p-6 md:p-7">
        <h2 className="text-xl font-bold">Growth Plan</h2>
        <div className="mt-4 h-3 rounded-full bg-slate-200 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-teal-700 to-sky-600" style={{ width: "68%" }} />
        </div>
        <p className="subtle mt-3 text-sm">68% toward your target proficiency for this quarter.</p>
      </section>
    </div>
  );
}
