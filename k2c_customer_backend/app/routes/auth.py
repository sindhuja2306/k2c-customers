from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from app.config.settings import settings
from app.db.mongo import get_db
from app.schemas.auth import SendOTPRequest, VerifyOTPRequest
from app.services.otp_service import create_otp, verify_otp
from app.core.security import create_access_token
from app.utils.serialization import serialize_doc

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/send-otp")
def send_otp(payload: SendOTPRequest):
    otp = create_otp(payload.phone)
    response = {"success": True, "message": "OTP request processed"}
    if settings.otp_dev_mode and settings.environment != "production":
        response["development_otp"] = otp
    return response


@router.post("/verify-otp")
def verify_customer_otp(payload: VerifyOTPRequest):
    verify_otp(payload.phone, payload.otp)
    db = get_db()
    now = datetime.now(timezone.utc)

    user = db.users.find_one({"phone": payload.phone})
    if user and user.get("role") not in ("CUSTOMER",):
        raise HTTPException(status_code=403, detail="This phone number is registered under another account type")

    if user is None:
        user_doc = {
            "phone": payload.phone,
            "name": payload.name,
            "role": "CUSTOMER",
            "isVerified": True,
            "isActive": True,
            "createdAt": now,
            "updatedAt": now,
        }
        result = db.users.insert_one(user_doc)
        user = db.users.find_one({"_id": result.inserted_id})
    else:
        updates = {"isVerified": True, "updatedAt": now}
        if payload.name:
            updates["name"] = payload.name
        db.users.update_one({"_id": user["_id"]}, {"$set": updates})
        user = db.users.find_one({"_id": user["_id"]})

    token = create_access_token(str(user["_id"]), user["role"])
    return {
        "success": True,
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": str(user["_id"]),
            "name": user.get("name"),
            "phone": user["phone"],
            "role": user["role"],
        },
    }
