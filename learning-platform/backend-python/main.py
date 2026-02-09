from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import uvicorn
import logging
import json
import os
import asyncpg
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from root .env
load_dotenv(dotenv_path="../.env")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Gemini Client
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    logger.info("Gemini API configured.")
else:
    logger.warning("GEMINI_API_KEY not found. Embeddings will be disabled.")

app = FastAPI(title="AI Learning Platform API")

# Database Connection Pool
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
            port=5433
        )
        logger.info("Database connected.")
    except Exception as e:
        logger.error(f"Failed to connect to database: {e}")

@app.on_event("shutdown")
async def shutdown_event():
    global pool
    if pool:
        logger.info("Closing database connection...")
        await pool.close()

# CORS configuration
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

async def generate_embedding(text: str) -> List[float]:
    """Generates a vector embedding using Google Gemini."""
    if not os.getenv("GEMINI_API_KEY"):
        logger.error("Gemini API key missing.")
        return []
        
    try:
        # Use 'models/gemini-embedding-001' (3072 dims) as text-embedding-004 is unavailable
        result = genai.embed_content(
            model="models/gemini-embedding-001",
            content=text,
            task_type="retrieval_document"
        )
        return result['embedding']
    except Exception as e:
        logger.error(f"Embedding generation failed: {e}")
        return []
    except Exception as e:
        logger.error(f"Embedding generation failed: {e}")
        return []
    except Exception as e:
        logger.error(f"Embedding generation failed: {e}")
        return []

async def process_webhook_data(payload: N8nWebhookPayload):
    """
    Process webhook data: Generate embedding and save to Postgres.
    """
    logger.info(f"Processing event: {payload.event}")
    
    if not pool:
        logger.error("Database pool not initialized.")
        return

    try:
        # Extract content to embed
        # Assuming payload.data has a 'content' or 'text' field, otherwise dump json
        content = payload.data.get("content") or payload.data.get("text") or json.dumps(payload.data)
        topic = payload.data.get("topic", "General")
        
        # Generate Embedding
        logger.info("Generating embedding...")
        embedding = await generate_embedding(content)
        
        if not embedding:
            logger.warning("No embedding generated, skipping DB insert.")
            return

        # Insert into Database
        async with pool.acquire() as conn:
            await conn.execute(
                """
                INSERT INTO knowledge_base (topic, content, embedding)
                VALUES ($1, $2, $3)
                """,
                topic,
                content,
                str(embedding) # pgvector expects string representation or list
            )
            
        logger.info(f"Successfully saved knowledge for topic: {topic}")
        
    except Exception as e:
        logger.error(f"Error processing webhook data: {str(e)}")

@app.get("/")
async def root():
    return {"message": "AI Learning Platform API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected" if pool else "disconnected"}

@app.post("/webhook/n8n")
async def n8n_webhook(payload: N8nWebhookPayload, background_tasks: BackgroundTasks):
    """
    Webhook receiver for n8n workflow completion events
    """
    logger.info(f"Received n8n event: {payload.event}")
    
    # Process data in background to avoid blocking
    background_tasks.add_task(process_webhook_data, payload)
    
    return {"status": "received", "event": payload.event}

class QuizRequest(BaseModel):
    topic: str
    difficulty: str = "medium"

@app.post("/api/quiz/generate")
async def generate_quiz_endpoint(request: QuizRequest):
    """
    Generate a quiz based on knowledge base search results (RAG).
    """
    topic = request.topic
    logger.info(f"Generating quiz for topic: {topic}")

    if not pool:
        raise HTTPException(status_code=503, detail="Database not ready")
        
    embedding = await generate_embedding(topic)
    if not embedding:
         raise HTTPException(status_code=500, detail="Failed to generate embedding for topic")

    # Vector Search
    try:
        async with pool.acquire() as conn:
            # Cosine similarity search using <=> operator (distance)
            # Fetch top 3 most relevant chunks
            rows = await conn.fetch(
                """
                SELECT content, 1 - (embedding <=> $1) as similarity
                FROM knowledge_base
                ORDER BY embedding <=> $1
                LIMIT 3
                """,
                str(embedding)
            )
            
        context = "\n\n".join([r['content'] for r in rows])
        logger.info(f"Retrieved {len(rows)} context chunks.")
        
        if not context:
             # Fallback if no context found
             context = f"Topic: {topic}. General knowledge."

    except Exception as e:
        logger.error(f"Vector search failed: {e}")
        raise HTTPException(status_code=500, detail="Vector search failed")

    # Generate Quiz using Gemini
    try:
        model = genai.GenerativeModel('gemini-flash-latest')
        prompt = f"""
        You are an educational AI. Based strictly on the following context, generate a quiz with 3 multiple-choice questions.
        
        Context:
        {context}
        
        Output JSON format only:
        [
            {{
                "question": "Question text",
                "options": ["Option A", "Option B", "Option C", "Option D"],
                "correct_answer": 0  // Index of correct option (0-3)
            }}
        ]
        """
        
        response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
        quiz_data = json.loads(response.text)
        
        return {"topic": topic, "questions": quiz_data}

    except Exception as e:
        logger.error(f"Quiz generation failed: {e}")
        raise HTTPException(status_code=500, detail=f"Quiz generation failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
