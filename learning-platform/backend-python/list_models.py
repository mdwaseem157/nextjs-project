import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="../.env")

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

print("Listing ALL available models...")
for m in genai.list_models():
    print(f"Name: {m.name}")
    print(f"Methods: {m.supported_generation_methods}")
    print("-" * 20)
