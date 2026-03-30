from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from auth import router as auth_router
from leaderboard import router as leaderboard_router
from questions import generate_questions, get_all_subjects
from dotenv import load_dotenv
import json
import os

load_dotenv()

app = FastAPI(title="QuizApp API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(leaderboard_router, prefix="/scores", tags=["scores"])


@app.get("/")
def root():
    return {"status": "QuizApp API v2 running 🚀"}


@app.get("/domains")
def get_domains():
    return get_all_subjects()


@app.get("/questions/{domain}/{subject}")
async def get_questions(domain: str, subject: str, count: int = 20):
    domains = get_all_subjects()

    if domain not in domains:
        raise HTTPException(status_code=404, detail=f"Domain '{domain}' not found")

    subjects_lower = {s.lower(): s for s in domains.get(domain, [])}

    if subject.lower() not in subjects_lower:
        raise HTTPException(
            status_code=404,
            detail=f"Subject '{subject}' not found in domain '{domain}'"
        )

    canonical_subject = subjects_lower[subject.lower()]

    try:
        questions = await generate_questions(domain, canonical_subject, count)
        return {
            "source": "ai",
            "questions": questions,
            "subject": canonical_subject,
            "domain": domain
        }

    except Exception as e:
        print("AI failed, loading fallback:", e)

        try:
            with open("questions.json", "r") as f:
                fallback_questions = json.load(f)

            return {
                "source": "fallback",
                "questions": fallback_questions[:count],
                "subject": canonical_subject,
                "domain": domain
            }

        except FileNotFoundError:
            raise HTTPException(
                status_code=500,
                detail="AI failed and fallback questions.json not found"
            )