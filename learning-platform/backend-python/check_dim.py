import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="../.env")

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = "models/gemini-embedding-001"
text = "Hello world"
result = genai.embed_content(model=model, content=text, task_type="retrieval_document")
embedding = result['embedding']
print(f"Model: {model}")
print(f"Dimension: {len(embedding)}")
