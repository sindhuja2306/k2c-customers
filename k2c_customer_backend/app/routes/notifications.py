from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.core.dependencies import require_customer
from app.db.mongo import get_db
from app.utils.serialization import serialize_doc

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("")
def list_notifications(user=Depends(require_customer), page: int = 1, limit: int = 30):
    page = max(page, 1)
    limit = min(max(limit, 1), 100)
    docs = get_db().notifications.find({"userId": user["_id"]}).sort("createdAt", -1).skip((page - 1) * limit).limit(limit)
    return {"success": True, "notifications": [serialize_doc(x) for x in docs]}


@router.patch("/{notification_id}/read")
def mark_notification_read(notification_id: str, user=Depends(require_customer)):
    if not ObjectId.is_valid(notification_id):
        raise HTTPException(status_code=400, detail="Invalid notification ID")
    result = get_db().notifications.update_one(
        {"_id": ObjectId(notification_id), "userId": user["_id"]},
        {"$set": {"isRead": True}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"success": True, "message": "Notification marked as read"}
