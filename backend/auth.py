from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import random

router = APIRouter()
otp_store: dict[str, str] = {}

class EmailRequest(BaseModel):
    email: str

class VerifyRequest(BaseModel):
    email: str
    otp: str
    nickname: str

@router.post("/send-otp")
def send_otp(req: EmailRequest):
    otp = str(random.randint(1000, 9999))
    otp_store[req.email] = otp
    print(f"[OTP] {req.email} → {otp}")
    return {"message": "OTP sent", "demo_otp": otp}

@router.post("/verify-otp")
def verify_otp(req: VerifyRequest):
    stored = otp_store.get(req.email)
    if not stored or stored != req.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")
    del otp_store[req.email]
    return {"success": True, "user": {"email": req.email, "nickname": req.nickname}}