import json
import os
import random
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("[WARNING] GEMINI_API_KEY not found in .env")

genai.configure(api_key=api_key)
model = genai.GenerativeModel("gemini-2.0-flash")

# Smart short-term cache
_cache = {}

DOMAIN_SUBJECT_MAP = {
    "programming": ["Python", "JavaScript", "React", "SQL", "Git"],
    "science": ["Physics", "Chemistry", "Biology", "Astronomy", "Neuroscience"],
    "maths": ["Algebra", "Geometry", "Statistics", "Calculus", "Number Theory"],
    "business": ["Marketing", "Finance", "Entrepreneurship", "Economics", "Leadership"],
    "social": ["History", "Geography", "Psychology", "Philosophy", "Sociology"],
    "fun": ["Movies", "Music", "Sports", "Gaming", "Technology"],
}


async def generate_questions(domain: str, subject: str, count: int = 20) -> list:
    # random seed prevents same repeated cache every request
    cache_key = f"{domain}:{subject}:{count}:{random.randint(1, 100000)}"

    if cache_key in _cache:
        return _cache[cache_key]

    prompt = f"""
Generate exactly {count} UNIQUE multiple-choice quiz questions about {subject}
under the {domain} domain.

STRICT RULES:
- Return ONLY a valid JSON array
- No markdown
- No code fences
- No repeated questions
- No repeated concepts
- Each question must test a different idea
- Use a balanced mix of easy, medium, and hard
- "answer" MUST be only the 0-based index number
- Every question must have exactly 4 options
- Keep explanations short and clear

JSON format:
[
  {{
    "id": 1,
    "question": "Question text",
    "options": ["A", "B", "C", "D"],
    "answer": 0,
    "explanation": "Short explanation",
    "difficulty": "easy"
  }}
]
"""

    try:
        response = model.generate_content(prompt)
        raw = response.text.strip()

        # remove accidental markdown
        raw = raw.replace("```json", "").replace("```", "").strip()

        questions = json.loads(raw)

        # normalize answer to int always
        for q in questions:
            q["answer"] = int(q["answer"])

        _cache[cache_key] = questions
        return questions

    except Exception as e:
        print(f"[ERROR] Gemini generation failed: {e}")
        raise e


def get_all_subjects():
    return DOMAIN_SUBJECT_MAP