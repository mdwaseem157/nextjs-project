import asyncpg
import asyncio
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="../.env")

async def verify():
    conn = await asyncpg.connect(
        user=os.getenv("POSTGRES_USER", "postgres"),
        password=os.getenv("POSTGRES_PASSWORD", "postgres"),
        database=os.getenv("POSTGRES_DB", "learning_platform"),
        host=os.getenv("POSTGRES_HOST", "localhost"),
        port=5433
    )
    
    row = await conn.fetchrow("SELECT topic, embedding FROM knowledge_base ORDER BY created_at DESC LIMIT 1")
    if row:
        print(f"Topic: {row['topic']}")
        # pgvector returns a string representation like '[0.1, 0.2, ...]' by default via asyncpg unless casted or using a decoder
        # But wait, asyncpg with pgvector extension might return a string or a list?
        # Let's inspect the type.
        embedding_str = row['embedding']
        # It's likely a string representation in asyncpg if no type codec is registered
        # A quick way to check dimension is to strip brackets and split by comma
        dim = len(embedding_str.strip("[]").split(","))
        print(f"Embedding Dimension: {dim}")
    else:
        print("No rows found")
        
    await conn.close()

asyncio.run(verify())
