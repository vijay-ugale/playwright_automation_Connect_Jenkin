
import os
import requests
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env
ROOT = Path(__file__).resolve().parent
load_dotenv(ROOT / ".env")

# Read Groq API key
api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    print("ERROR: GROQ_API_KEY not found in .env")

else:
    url = "https://api.groq.com/openai/v1/models"

    headers = {
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "RAG-Assistant/1.0"
    }

    try:
        response = requests.get(
            url,
            headers=headers,
            timeout=30
        )

        print("Status Code:", response.status_code)
        print("Response:", response.text[:1000])

    except requests.RequestException as error:
        print("Connection Error:", error)
