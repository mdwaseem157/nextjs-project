from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uvicorn
import logging
import json
import os
import asyncio
import urllib.error
import urllib.request
import asyncpg
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from root .env
load_dotenv(dotenv_path="../.env")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    logger.info("Gemini API configured.")
else:
    logger.warning("GEMINI_API_KEY not found. Embeddings and generative features will be limited.")

app = FastAPI(title="AI Learning Platform API")
pool: Optional[asyncpg.Pool] = None


@app.on_event("startup")
async def startup_event():
    global pool
    logger.info("Connecting to database...")
    try:
        pool = await asyncpg.create_pool(
            user=os.getenv("POSTGRES_USER", "postgres"),
            password=os.getenv("POSTGRES_PASSWORD", "postgres"),
            database=os.getenv("POSTGRES_DB", "learning_platform"),
            host=os.getenv("POSTGRES_HOST", "localhost"),
            port=int(os.getenv("POSTGRES_PORT", "5433")),
        )
        async with pool.acquire() as conn:
            await conn.execute(
                """
                CREATE TABLE IF NOT EXISTS quiz_attempts (
                    id BIGSERIAL PRIMARY KEY,
                    user_id INTEGER,
                    topic TEXT NOT NULL,
                    difficulty TEXT NOT NULL,
                    questions_json JSONB NOT NULL,
                    answers_json JSONB NOT NULL DEFAULT '{}'::jsonb,
                    score INTEGER DEFAULT 0,
                    total INTEGER NOT NULL,
                    status TEXT NOT NULL DEFAULT 'in_progress',
                    feedback TEXT,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS quiz_attempt_answers (
                    attempt_id BIGINT NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
                    question_index INTEGER NOT NULL,
                    selected_option INTEGER NOT NULL,
                    is_correct BOOLEAN NOT NULL,
                    answered_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY (attempt_id, question_index)
                );
                """
            )
        logger.info("Database connected and quiz tables ready.")
    except Exception as error:
        logger.error(f"Failed to connect to database: {error}")


@app.on_event("shutdown")
async def shutdown_event():
    global pool
    if pool:
        logger.info("Closing database connection...")
        await pool.close()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class N8nWebhookPayload(BaseModel):
    event: str
    data: Dict[str, Any]
    timestamp: Optional[str] = None


class QuizRequest(BaseModel):
    topic: str
    difficulty: str = "medium"
    question_count: int = Field(default=3, ge=1, le=10)
    user_id: Optional[int] = 1


class QuizAnswerRequest(BaseModel):
    attempt_id: int
    question_index: int = Field(ge=0)
    selected_option: int = Field(ge=0, le=3)


class QuizSubmitRequest(BaseModel):
    attempt_id: int


async def generate_embedding(text: str) -> List[float]:
    if not os.getenv("GEMINI_API_KEY"):
        logger.error("Gemini API key missing.")
        return []

    try:
        result = genai.embed_content(
            model="models/gemini-embedding-001",
            content=text,
            task_type="retrieval_document",
        )
        return result["embedding"]
    except Exception as error:
        logger.error(f"Embedding generation failed: {error}")
        return []


def fallback_questions(topic: str, question_count: int) -> List[Dict[str, Any]]:
    base = [
        {
            "question": f"Which statement best describes {topic} in enterprise learning platforms?",
            "options": [
                "It replaces all governance controls",
                "It supports learning with policy constraints",
                "It only applies to frontend styling",
                "It removes the need for audit logs",
            ],
            "correct_answer": 1,
            "explanation": "Enterprise implementations should be policy-aware and auditable.",
        },
        {
            "question": f"What improves answer reliability for {topic} quizzes?",
            "options": [
                "Ignoring source context",
                "Retrieval-augmented grounding",
                "Random option shuffling only",
                "Skipping validation",
            ],
            "correct_answer": 1,
            "explanation": "Grounding with retrieved context reduces hallucinated responses.",
        },
        {
            "question": f"What should be stored for {topic} result transparency?",
            "options": [
                "Only final score",
                "Only question text",
                "Selected answers and correctness",
                "No data retention",
            ],
            "correct_answer": 2,
            "explanation": "Per-question answer capture allows robust result explanations.",
        },
    ]
    return base[:question_count]


def normalize_questions(raw_questions: Any, topic: str, question_count: int) -> List[Dict[str, Any]]:
    if not isinstance(raw_questions, list):
        return fallback_questions(topic, question_count)

    normalized: List[Dict[str, Any]] = []
    for item in raw_questions:
        if not isinstance(item, dict):
            continue
        question = str(item.get("question", "")).strip()
        options = item.get("options", [])
        correct = item.get("correct_answer", None)
        explanation = str(item.get("explanation", "")).strip()

        if not question or not isinstance(options, list) or len(options) != 4:
            continue

        try:
            correct_idx = int(correct)
        except Exception:
            continue

        if correct_idx < 0 or correct_idx > 3:
            continue

        normalized.append(
            {
                "question": question,
                "options": [str(opt) for opt in options],
                "correct_answer": correct_idx,
                "explanation": explanation or "",
            }
        )

    if not normalized:
        return fallback_questions(topic, question_count)

    return normalized[:question_count]


def decode_questions(raw_value: Any) -> List[Dict[str, Any]]:
    if isinstance(raw_value, list):
        return raw_value
    if isinstance(raw_value, str):
        try:
            parsed = json.loads(raw_value)
            if isinstance(parsed, list):
                return parsed
        except Exception:
            return []
    return []


async def generate_quiz_questions(topic: str, difficulty: str, question_count: int, context: str) -> tuple[List[Dict[str, Any]], str]:
    prompt = f"""
You are an educational AI assistant.
Generate exactly {question_count} multiple-choice questions for topic "{topic}" with difficulty "{difficulty}".
Use only the provided context.

Context:
{context}

Return ONLY valid JSON array in this format:
[
  {{
    "question": "...",
    "options": ["A", "B", "C", "D"],
    "correct_answer": 0,
    "explanation": "short explanation"
  }}
]
"""

    provider = os.getenv("QUIZ_LLM_PROVIDER", "ollama").strip().lower()
    ollama_model = os.getenv("OLLAMA_MODEL", "qwen2.5:3b").strip() or "qwen2.5:3b"
    ollama_url = os.getenv("OLLAMA_API_URL", "http://localhost:11434/api/generate")

    async def generate_with_gemini() -> List[Dict[str, Any]]:
        if not os.getenv("GEMINI_API_KEY"):
            raise RuntimeError("GEMINI_API_KEY is not set")
        model = genai.GenerativeModel("gemini-flash-latest")
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"},
        )
        parsed = json.loads(response.text)
        return normalize_questions(parsed, topic, question_count)

    async def generate_with_ollama() -> List[Dict[str, Any]]:
        payload = {
            "model": ollama_model,
            "prompt": prompt,
            "stream": False,
            "format": "json",
            "options": {
                "temperature": 0.3,
            },
        }

        def _request() -> str:
            req = urllib.request.Request(
                ollama_url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=45) as response:
                body = response.read().decode("utf-8")
            outer = json.loads(body)
            return outer.get("response", "")

        raw_response = await asyncio.to_thread(_request)
        if not raw_response:
            raise RuntimeError("Empty response from Ollama")

        parsed = json.loads(raw_response)
        return normalize_questions(parsed, topic, question_count)

    ordered_generators = [("ollama", generate_with_ollama), ("gemini", generate_with_gemini)]
    if provider not in {"ollama", "gemini"}:
        logger.warning(f"Unknown QUIZ_LLM_PROVIDER={provider}. Using default order: ollama -> gemini.")

    for generator_name, generator in ordered_generators:
        try:
            questions = await generator()
            logger.info(f"Quiz generation provider used: {generator_name}")
            return questions, generator_name
        except Exception as error:
            logger.warning(f"{generator_name} quiz generation failed, trying fallback: {error}")

    logger.error("All quiz generation providers failed, using static fallback questions.")
    return fallback_questions(topic, question_count), "fallback"


async def process_webhook_data(payload: N8nWebhookPayload):
    logger.info(f"Processing event: {payload.event}")

    if not pool:
        logger.error("Database pool not initialized.")
        return

    try:
        content = payload.data.get("content") or payload.data.get("text") or json.dumps(payload.data)
        topic = payload.data.get("topic", "General")
        embedding = await generate_embedding(content)

        if not embedding:
            logger.warning("No embedding generated, skipping DB insert.")
            return

        async with pool.acquire() as conn:
            await conn.execute(
                """
                INSERT INTO knowledge_base (topic, content, embedding)
                VALUES ($1, $2, $3)
                """,
                topic,
                content,
                str(embedding),
            )

        logger.info(f"Successfully saved knowledge for topic: {topic}")
    except Exception as error:
        logger.error(f"Error processing webhook data: {error}")


@app.get("/")
async def root():
    return {"message": "AI Learning Platform API", "version": "1.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected" if pool else "disconnected"}


@app.post("/webhook/n8n")
async def n8n_webhook(payload: N8nWebhookPayload, background_tasks: BackgroundTasks):
    logger.info(f"Received n8n event: {payload.event}")
    background_tasks.add_task(process_webhook_data, payload)
    return {"status": "received", "event": payload.event}


@app.post("/api/quiz/generate")
async def generate_quiz_endpoint(request: QuizRequest):
    topic = request.topic.strip()
    if not topic:
        raise HTTPException(status_code=400, detail="Topic is required")

    if not pool:
        raise HTTPException(status_code=503, detail="Database not ready")

    embedding = await generate_embedding(topic)

    try:
        async with pool.acquire() as conn:
            rows = []
            topic_match_rows = await conn.fetch(
                """
                SELECT content
                FROM knowledge_base
                WHERE topic ILIKE $1 OR content ILIKE $1
                ORDER BY created_at DESC
                LIMIT 8
                """,
                f"%{topic}%",
            )

            merged_contents = [row["content"] for row in topic_match_rows]

            if embedding:
                vector_rows = await conn.fetch(
                    """
                    SELECT content
                    FROM knowledge_base
                    WHERE embedding IS NOT NULL
                    ORDER BY embedding <=> $1
                    LIMIT 5
                    """,
                    str(embedding),
                )
                for row in vector_rows:
                    if row["content"] not in merged_contents:
                        merged_contents.append(row["content"])

            if not merged_contents:
                rows = await conn.fetch(
                    """
                    SELECT content
                    FROM knowledge_base
                    ORDER BY created_at DESC
                    LIMIT 5
                    """
                )
                merged_contents = [row["content"] for row in rows]

            context = "\n\n".join(merged_contents[:10])
            if not context:
                context = f"General topic context for {topic}."

            questions, provider_used = await generate_quiz_questions(topic, request.difficulty, request.question_count, context)

            attempt = await conn.fetchrow(
                """
                INSERT INTO quiz_attempts (user_id, topic, difficulty, questions_json, total)
                VALUES ($1, $2, $3, $4::jsonb, $5)
                RETURNING id, topic, difficulty, total, status, created_at
                """,
                request.user_id,
                topic,
                request.difficulty,
                json.dumps(questions),
                len(questions),
            )

        return {
            "attempt_id": attempt["id"],
            "topic": attempt["topic"],
            "difficulty": attempt["difficulty"],
            "llm_provider": provider_used,
            "status": attempt["status"],
            "total": attempt["total"],
            "questions": questions,
        }
    except HTTPException:
        raise
    except Exception as error:
        logger.error(f"Failed to generate quiz: {error}")
        raise HTTPException(status_code=500, detail="Quiz generation failed")


@app.post("/api/quiz/answer")
async def save_answer(request: QuizAnswerRequest):
    if not pool:
        raise HTTPException(status_code=503, detail="Database not ready")

    async with pool.acquire() as conn:
        attempt = await conn.fetchrow(
            "SELECT id, questions_json, status FROM quiz_attempts WHERE id = $1",
            request.attempt_id,
        )

        if not attempt:
            raise HTTPException(status_code=404, detail="Quiz attempt not found")

        if attempt["status"] == "completed":
            raise HTTPException(status_code=409, detail="Quiz attempt already submitted")

        questions = decode_questions(attempt["questions_json"])
        if request.question_index >= len(questions):
            raise HTTPException(status_code=400, detail="Question index out of range")

        correct_answer = int(questions[request.question_index]["correct_answer"])
        is_correct = request.selected_option == correct_answer

        await conn.execute(
            """
            INSERT INTO quiz_attempt_answers (attempt_id, question_index, selected_option, is_correct)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (attempt_id, question_index)
            DO UPDATE SET
              selected_option = EXCLUDED.selected_option,
              is_correct = EXCLUDED.is_correct,
              answered_at = CURRENT_TIMESTAMP
            """,
            request.attempt_id,
            request.question_index,
            request.selected_option,
            is_correct,
        )

        answers_rows = await conn.fetch(
            """
            SELECT question_index, selected_option
            FROM quiz_attempt_answers
            WHERE attempt_id = $1
            ORDER BY question_index ASC
            """,
            request.attempt_id,
        )

        answers_json = {str(row["question_index"]): row["selected_option"] for row in answers_rows}

        await conn.execute(
            """
            UPDATE quiz_attempts
            SET answers_json = $2::jsonb,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
            """,
            request.attempt_id,
            json.dumps(answers_json),
        )

        return {
            "attempt_id": request.attempt_id,
            "question_index": request.question_index,
            "selected_option": request.selected_option,
            "is_correct": is_correct,
            "answered_count": len(answers_rows),
            "total": len(questions),
        }


@app.post("/api/quiz/submit")
async def submit_quiz(request: QuizSubmitRequest):
    if not pool:
        raise HTTPException(status_code=503, detail="Database not ready")

    async with pool.acquire() as conn:
        attempt = await conn.fetchrow(
            "SELECT id, topic, difficulty, questions_json, status FROM quiz_attempts WHERE id = $1",
            request.attempt_id,
        )

        if not attempt:
            raise HTTPException(status_code=404, detail="Quiz attempt not found")

        questions = decode_questions(attempt["questions_json"])

        answers = await conn.fetch(
            """
            SELECT question_index, selected_option, is_correct
            FROM quiz_attempt_answers
            WHERE attempt_id = $1
            ORDER BY question_index ASC
            """,
            request.attempt_id,
        )

        answers_map = {row["question_index"]: row for row in answers}
        total_questions = len(questions)
        correct_count = sum(1 for row in answers if row["is_correct"])
        score = round((correct_count / total_questions) * 100) if total_questions else 0

        result_items = []
        for index, question in enumerate(questions):
            selected = answers_map.get(index)
            result_items.append(
                {
                    "question_index": index,
                    "question": question["question"],
                    "options": question["options"],
                    "selected_option": selected["selected_option"] if selected else None,
                    "correct_option": question["correct_answer"],
                    "is_correct": bool(selected and selected["is_correct"]),
                    "explanation": question.get("explanation", ""),
                }
            )

        feedback = ""
        feedback_timeout_seconds = int(os.getenv("QUIZ_FEEDBACK_TIMEOUT_SECONDS", "8"))
        feedback_provider = os.getenv("QUIZ_LLM_PROVIDER", "ollama").strip().lower()

        async def generate_feedback_with_gemini() -> str:
            if not os.getenv("GEMINI_API_KEY"):
                raise RuntimeError("GEMINI_API_KEY is not set")

            feedback_prompt = (
                "You are an educational coach. Give concise performance feedback in 3-4 bullet points "
                "based on this quiz result. Include 2 improvement suggestions.\n\n"
                f"Topic: {attempt['topic']}\n"
                f"Difficulty: {attempt['difficulty']}\n"
                f"Score: {score}% ({correct_count}/{total_questions})\n"
                f"Answers: {json.dumps(result_items)}"
            )
            model = genai.GenerativeModel("gemini-flash-latest")
            response = await asyncio.to_thread(model.generate_content, feedback_prompt)
            text = getattr(response, "text", "") or ""
            return text.strip()

        async def generate_feedback_with_ollama() -> str:
            ollama_model = os.getenv("OLLAMA_MODEL", "qwen2.5:3b").strip() or "qwen2.5:3b"
            ollama_url = os.getenv("OLLAMA_API_URL", "http://localhost:11434/api/generate")
            payload = {
                "model": ollama_model,
                "prompt": (
                    "You are an educational coach. Give concise performance feedback in 3-4 bullet points "
                    "based on this quiz result. Include 2 improvement suggestions.\n\n"
                    f"Topic: {attempt['topic']}\n"
                    f"Difficulty: {attempt['difficulty']}\n"
                    f"Score: {score}% ({correct_count}/{total_questions})\n"
                    f"Answers: {json.dumps(result_items)}"
                ),
                "stream": False,
                "options": {"temperature": 0.3},
            }

            def _request() -> str:
                req = urllib.request.Request(
                    ollama_url,
                    data=json.dumps(payload).encode("utf-8"),
                    headers={"Content-Type": "application/json"},
                    method="POST",
                )
                with urllib.request.urlopen(req, timeout=feedback_timeout_seconds) as response:
                    body = response.read().decode("utf-8")
                outer = json.loads(body)
                return (outer.get("response", "") or "").strip()

            return await asyncio.to_thread(_request)

        provider_order = [("ollama", generate_feedback_with_ollama), ("gemini", generate_feedback_with_gemini)]
        if feedback_provider not in {"ollama", "gemini"}:
            logger.warning(
                f"Unknown QUIZ_LLM_PROVIDER={feedback_provider}. Using default feedback order: ollama -> gemini."
            )

        for provider_name, provider_fn in provider_order:
            try:
                feedback = await asyncio.wait_for(provider_fn(), timeout=feedback_timeout_seconds)
                if feedback:
                    logger.info(f"Quiz feedback provider used: {provider_name}")
                    break
            except Exception as error:
                logger.warning(f"Feedback generation failed with {provider_name}: {error}")

        if not feedback:
            feedback = (
                f"You scored {score}% on {attempt['topic']}. Focus on missed questions and review explanations "
                "to improve accuracy in the next attempt."
            )

        await conn.execute(
            """
            UPDATE quiz_attempts
            SET score = $2,
                status = 'completed',
                feedback = $3,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
            """,
            request.attempt_id,
            score,
            feedback,
        )

        return {
            "attempt_id": request.attempt_id,
            "topic": attempt["topic"],
            "difficulty": attempt["difficulty"],
            "score": score,
            "correct": correct_count,
            "total": total_questions,
            "feedback": feedback,
            "results": result_items,
        }


@app.get("/api/quiz/attempt/{attempt_id}")
async def get_attempt(attempt_id: int):
    if not pool:
        raise HTTPException(status_code=503, detail="Database not ready")

    async with pool.acquire() as conn:
        attempt = await conn.fetchrow(
            """
            SELECT id, topic, difficulty, questions_json, answers_json, score, total, status, feedback, created_at, updated_at
            FROM quiz_attempts
            WHERE id = $1
            """,
            attempt_id,
        )

        if not attempt:
            raise HTTPException(status_code=404, detail="Quiz attempt not found")

        payload = dict(attempt)
        payload["questions_json"] = decode_questions(attempt["questions_json"])
        return payload


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
