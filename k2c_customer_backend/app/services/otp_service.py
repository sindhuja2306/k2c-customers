from datetime import datetime, timedelta, timezone
import secrets
from fastapi import HTTPException
from app.config.settings import settings
from app.core.security import hash_secret
from app.db.mongo import get_db


def create_otp(phone: str) -> str:
    db = get_db()
    now = datetime.now(timezone.utc)
    db.otpChallenges.delete_many({"phone": phone, "used": False})
    otp = "".join(str(secrets.randbelow(10)) for _ in range(settings.otp_length))
    db.otpChallenges.insert_one({
        "phone": phone,
        "otpHash": hash_secret(otp),
        "attempts": 0,
        "used": False,
        "createdAt": now,
        "expiresAt": now + timedelta(minutes=settings.otp_expire_minutes),
    })
    # Connect an SMS provider here. Development mode returns OTP only for local testing.
    return otp


def verify_otp(phone: str, otp: str) -> bool:
    db = get_db()
    now = datetime.now(timezone.utc)
    challenge = db.otpChallenges.find_one({
        "phone": phone,
        "used": False,
        "expiresAt": {"$gt": now},
    }, sort=[("createdAt", -1)])

    if not challenge:
        raise HTTPException(status_code=400, detail="OTP expired or not requested")

    if challenge.get("attempts", 0) >= settings.otp_max_attempts:
        raise HTTPException(status_code=429, detail="Too many incorrect OTP attempts")

    if hash_secret(otp) != challenge["otpHash"]:
        db.otpChallenges.update_one({"_id": challenge["_id"]}, {"$inc": {"attempts": 1}})
        raise HTTPException(status_code=400, detail="Incorrect OTP")

    db.otpChallenges.update_one({"_id": challenge["_id"]}, {"$set": {"used": True}})
    return True
