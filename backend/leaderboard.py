from fastapi import APIRouter
from pydantic import BaseModel
import json, os

router = APIRouter()
SCORES_FILE = os.path.join(os.path.dirname(__file__), "scores.json")

class ScoreEntry(BaseModel):
    nickname: str
    email: str
    subject: str
    domain: str
    score: int
    total: int
    time_taken: int
    difficulty_breakdown: dict = {}

def read_scores():
    if not os.path.exists(SCORES_FILE):
        return {"scores": []}
    with open(SCORES_FILE) as f:
        return json.load(f)

def write_scores(data):
    with open(SCORES_FILE, "w") as f:
        json.dump(data, f, indent=2)

@router.post("/submit")
def submit_score(entry: ScoreEntry):
    data = read_scores()
    data["scores"].append(entry.dict())
    write_scores(data)
    return {"success": True}

@router.get("/leaderboard")
def get_leaderboard():
    data = read_scores()
    scores = data["scores"]
    best = {}
    for s in scores:
        nick = s["nickname"]
        pct = s["score"] / s["total"] if s["total"] else 0
        if nick not in best or pct > best[nick]["pct"]:
            best[nick] = {**s, "pct": round(pct * 100, 1)}
    ranked = sorted(best.values(), key=lambda x: -x["pct"])
    return {"leaderboard": ranked[:50]}

@router.get("/user/{email}")
def get_user_scores(email: str):
    data = read_scores()
    user_scores = [s for s in data["scores"] if s["email"] == email]
    return {"scores": user_scores}

@router.get("/stats")
def get_stats():
    data = read_scores()
    scores = data["scores"]
    if not scores:
        return {"total_attempts": 0, "avg_score": 0, "total_players": 0}
    avg = sum(s["score"]/s["total"] for s in scores) / len(scores)
    players = len(set(s["email"] for s in scores))
    return {
        "total_attempts": len(scores),
        "avg_score": round(avg * 100, 1),
        "total_players": players
    }