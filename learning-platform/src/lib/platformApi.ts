export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export interface User {
  id: number;
  name: string;
  role: string;
}

export interface Course {
  id: number;
  title: string;
  duration?: string;
  description?: string;
}

export interface ServiceHealth {
  status: string;
  service?: string;
  database?: string;
}

export interface AnalyticsOverview {
  users: number;
  courses: number;
  lessons: number;
  completionRate: number;
  quizAttempts: number;
  averageQuizScore: number;
  latestQuizScore: number | null;
  quizTrend: Array<{
    attemptId: number;
    topic: string;
    score: number;
    updatedAt: string;
  }>;
  knowledgeBaseItems: number;
  activeQuizSessions: number;
  recentCourses: Array<{
    id: number;
    title: string;
    lessons: number;
    completed: number;
  }>;
}

export interface GeneratedQuizQuestion {
  question: string;
  options: string[];
  correct_answer: number;
  explanation?: string;
}

export interface GeneratedQuizResponse {
  attempt_id: number;
  topic: string;
  difficulty: string;
  status: string;
  total: number;
  questions: GeneratedQuizQuestion[];
}

export interface SavedAnswerResponse {
  attempt_id: number;
  question_index: number;
  selected_option: number;
  is_correct: boolean;
  answered_count: number;
  total: number;
}

export interface QuizResultItem {
  question_index: number;
  question: string;
  options: string[];
  selected_option: number | null;
  correct_option: number;
  is_correct: boolean;
  explanation: string;
}

export interface QuizSubmitResponse {
  attempt_id: number;
  topic: string;
  difficulty: string;
  score: number;
  correct: number;
  total: number;
  feedback: string;
  results: QuizResultItem[];
}

export interface LearningResource {
  id: string;
  title: string;
  source: string;
  url: string;
  readUrl?: string | null;
  embedUrl?: string;
  summary?: string;
  description?: string;
  publishedAt?: string;
}

export interface LearningResourceSearchResponse {
  query: string;
  userId: number | null;
  videos: LearningResource[];
  papers: LearningResource[];
  books: LearningResource[];
  sources: {
    youtube: boolean;
    arxiv: boolean;
    openLibrary: boolean;
  };
}

const NODE_BASE = process.env.NEXT_PUBLIC_NODE_API_URL ?? "http://localhost:3001";
const PYTHON_BASE = process.env.NEXT_PUBLIC_PYTHON_API_URL ?? "http://localhost:8000";

async function safeRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

export function getNodeHealth() {
  return safeRequest<ServiceHealth>(`${NODE_BASE}/health`);
}

export function getPythonHealth() {
  return safeRequest<ServiceHealth>(`${PYTHON_BASE}/health`);
}

export function getUsers() {
  return safeRequest<User[]>(`${NODE_BASE}/api/users`);
}

export function getCourses() {
  return safeRequest<Course[]>(`${NODE_BASE}/api/courses`);
}

export function getAnalyticsOverview(userId?: number) {
  const query = userId ? `?userId=${userId}` : "";
  return safeRequest<AnalyticsOverview>(`${NODE_BASE}/api/analytics/overview${query}`);
}

export async function createQuizSession(userId: number, quizId: string) {
  return safeRequest<{ sessionKey: string; message: string }>(
    `${NODE_BASE}/api/quiz/session`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, quizId }),
    }
  );
}

export async function generateQuiz(
  topic: string,
  difficulty = "medium",
  questionCount = 5,
  userId = 1
) {
  return safeRequest<GeneratedQuizResponse>(
    `${PYTHON_BASE}/api/quiz/generate`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        difficulty,
        question_count: questionCount,
        user_id: userId,
      }),
    }
  );
}

export async function saveQuizAnswer(attemptId: number, questionIndex: number, selectedOption: number) {
  return safeRequest<SavedAnswerResponse>(
    `${PYTHON_BASE}/api/quiz/answer`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        attempt_id: attemptId,
        question_index: questionIndex,
        selected_option: selectedOption,
      }),
    }
  );
}

export async function submitQuizAttempt(attemptId: number) {
  return safeRequest<QuizSubmitResponse>(
    `${PYTHON_BASE}/api/quiz/submit`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attempt_id: attemptId }),
    }
  );
}

export function searchLearningResources(query: string, userId?: number) {
  const endpoint = new URL(`${NODE_BASE}/api/resources/search`);
  endpoint.searchParams.set("query", query);
  if (userId) {
    endpoint.searchParams.set("userId", String(userId));
  }

  return safeRequest<LearningResourceSearchResponse>(endpoint.toString());
}
