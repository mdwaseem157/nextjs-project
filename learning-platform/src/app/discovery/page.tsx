"use client";

import { useState } from "react";
import {
  LearningResource,
  LearningResourceSearchResponse,
  searchLearningResources,
} from "@/lib/platformApi";
import { useSelectedUser } from "@/components/SelectedUserProvider";

const NODE_BASE = process.env.NEXT_PUBLIC_NODE_API_URL ?? "http://localhost:3001";

export default function ContentDiscovery() {
  const [query, setQuery] = useState("kubernetes ai security");
  const { selectedUserId, selectedUser } = useSelectedUser();
  const [results, setResults] = useState<LearningResourceSearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<"video" | "paper" | "book">("video");
  const [activeResource, setActiveResource] = useState<LearningResource | null>(null);

  async function handleSearch() {
    if (!query.trim()) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const payload = await searchLearningResources(query.trim(), selectedUserId);
      setResults(payload);

      const firstVideo = payload.videos[0];
      const firstPaper = payload.papers[0];
      const firstBook = payload.books[0];
      if (firstVideo) {
        setActiveType("video");
        setActiveResource(firstVideo);
      } else if (firstPaper) {
        setActiveType("paper");
        setActiveResource(firstPaper);
      } else if (firstBook) {
        setActiveType("book");
        setActiveResource(firstBook);
      } else {
        setActiveResource(null);
      }
    } catch {
      setError("Unable to fetch resources right now. Check Node API health and try again.");
    } finally {
      setLoading(false);
    }
  }

  function selectResource(type: "video" | "paper" | "book", resource: LearningResource) {
    setActiveType(type);
    setActiveResource(resource);
  }

  return (
    <div className="w-full space-y-5 page-enter pb-24 md:pb-0">
      <section className="panel-strong rounded-3xl p-6 md:p-8">
        <p className="pill">Discovery</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">Search Any Topic and Learn In-Platform</h1>
        <p className="subtle mt-2 max-w-2xl">
          Find videos, papers, and books from public sources. Play videos and read paper PDFs directly in this workspace.
        </p>
        <p className="subtle mt-1 text-sm">
          Active learner: {selectedUser?.name ?? `User ${selectedUserId}`} (change in Profile).
        </p>

        <div className="mt-5 flex flex-col md:flex-row gap-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white text-sm"
            style={{ paddingLeft: "16px", paddingRight: "16px", paddingTop: "12px", paddingBottom: "12px" }}
            placeholder="Search by topic, e.g., SOC2 for AI apps"
          />
          <button onClick={handleSearch} className="button-primary md:min-w-[140px]" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-rose-700">{error}</p>}
      </section>

      {results && (
        <section className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-4">
          <article className="panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Resource Results</h2>
              <span className="text-xs subtle">Query: {results.query}</span>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">Videos ({results.videos.length})</p>
              <div className="space-y-2">
                {results.videos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => selectResource("video", video)}
                    className={`w-full text-left rounded-xl border px-3 py-3 transition ${
                      activeType === "video" && activeResource?.id === video.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{video.title}</p>
                    <p className="text-xs subtle mt-1">{video.source}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">Papers ({results.papers.length})</p>
              <div className="space-y-2">
                {results.papers.map((paper) => (
                  <button
                    key={paper.id}
                    onClick={() => selectResource("paper", paper)}
                    className={`w-full text-left rounded-xl border px-3 py-3 transition ${
                      activeType === "paper" && activeResource?.id === paper.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{paper.title}</p>
                    <p className="text-xs subtle mt-1">{paper.source}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">Books ({results.books.length})</p>
              <div className="space-y-2">
                {results.books.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => selectResource("book", book)}
                    className={`w-full text-left rounded-xl border px-3 py-3 transition ${
                      activeType === "book" && activeResource?.id === book.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{book.title}</p>
                    <p className="text-xs subtle mt-1">{book.source}</p>
                  </button>
                ))}
              </div>
            </div>
          </article>

          <article className="panel rounded-2xl p-5 space-y-3">
            <h2 className="text-lg font-bold">Preview</h2>
            {!activeResource && <p className="subtle text-sm">Select a resource to preview it here.</p>}

            {activeResource && activeType === "video" && activeResource.embedUrl && (
              <div className="space-y-3">
                <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-black">
                  <iframe
                    title={activeResource.title}
                    src={activeResource.embedUrl}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="text-sm font-semibold text-slate-900">{activeResource.title}</p>
                <a href={activeResource.url} target="_blank" rel="noreferrer" className="text-sm text-teal-700 font-semibold">
                  Open on YouTube
                </a>
              </div>
            )}

            {activeResource && activeType === "paper" && activeResource.readUrl && (
              <div className="space-y-3">
                <div className="h-[540px] overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <iframe
                    title={activeResource.title}
                    src={`${NODE_BASE}/api/resources/paper?url=${encodeURIComponent(activeResource.readUrl)}`}
                    className="h-full w-full"
                  />
                </div>
                <p className="text-sm font-semibold text-slate-900">{activeResource.title}</p>
                <p className="text-xs subtle">{activeResource.source}</p>
                {activeResource.summary && <p className="text-sm subtle">{activeResource.summary}</p>}
                <a href={activeResource.url} target="_blank" rel="noreferrer" className="text-sm text-teal-700 font-semibold">
                  Open source page
                </a>
              </div>
            )}

            {activeResource && activeType === "book" && (
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                  <p className="text-base font-semibold text-slate-900">{activeResource.title}</p>
                  <p className="text-sm subtle">{activeResource.source}</p>
                  {activeResource.summary && <p className="text-sm subtle">{activeResource.summary}</p>}
                </div>
                <a href={activeResource.url} target="_blank" rel="noreferrer" className="text-sm text-teal-700 font-semibold">
                  Open book details
                </a>
                {activeResource.readUrl && (
                  <a href={activeResource.readUrl} target="_blank" rel="noreferrer" className="text-sm text-teal-700 font-semibold">
                    Read on Archive.org
                  </a>
                )}
              </div>
            )}
          </article>
        </section>
      )}

      {!results && (
        <section className="panel rounded-2xl p-6 md:p-7">
          <h3 className="text-lg font-bold">Start with a search</h3>
          <p className="subtle mt-2 text-sm">
            Enter a topic and we will fetch videos, papers, and books so you can learn without leaving this platform.
          </p>
        </section>
      )}
    </div>
  );
}
