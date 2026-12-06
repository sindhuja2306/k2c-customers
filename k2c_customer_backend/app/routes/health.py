from fastapi import APIRouter
from app.db.mongo import get_db

router = APIRouter(tags=["Health"])


@router.get("/health")
def health():
    get_db().command("ping")
    return {"success": True, "message": "K2C API and MongoDB are healthy"}
