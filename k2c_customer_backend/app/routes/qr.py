from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from datetime import datetime, timezone
from app.db.mongo import get_db
from app.core.security import hash_secret

router = APIRouter(prefix="/qr", tags=["QR Verification"])


class QRVerifyRequest(BaseModel):
    qrToken: str = Field(min_length=16, max_length=300)


@router.post("/verify")
def verify_qr(payload: QRVerifyRequest):
    db = get_db()
    record = db.qrCodes.find_one({
        "tokenHash": hash_secret(payload.qrToken),
        "isActive": True,
    })
    if not record:
        raise HTTPException(status_code=404, detail="QR code is invalid or inactive")
    if record.get("expiresAt") and record["expiresAt"] <= datetime.now(timezone.utc):
        raise HTTPException(status_code=410, detail="QR code has expired")

    response = {
        "success": True,
        "valid": True,
        "type": record.get("type", "PRODUCT"),
        "message": "Product verification successful",
    }
    # Only return fields that K2C has explicitly approved for public display.
    public_data = record.get("publicData", {})
    response["product"] = public_data.get("product")
    response["batch"] = public_data.get("batch")
    response["farmer"] = public_data.get("farmer")
    db.qrCodes.update_one({"_id": record["_id"]}, {"$set": {"lastVerifiedAt": datetime.now(timezone.utc)},
                                                  "$inc": {"verificationCount": 1}})
    return response
