from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.core.dependencies import require_customer
from app.db.mongo import get_db
from app.schemas.customer import CustomerProfileUpdate, AddressCreate, AddressUpdate
from app.utils.serialization import serialize_doc

router = APIRouter(tags=["Customer"])


@router.get("/users/me")
def get_profile(user=Depends(require_customer)):
    return {"success": True, "user": {
        "id": str(user["_id"]), "name": user.get("name"),
        "phone": user.get("phone"), "email": user.get("email"),
        "role": user.get("role")
    }}


@router.patch("/users/me")
def update_profile(payload: CustomerProfileUpdate, user=Depends(require_customer)):
    updates = payload.model_dump(exclude_unset=True)
    updates["updatedAt"] = datetime.now(timezone.utc)
    get_db().users.update_one({"_id": user["_id"]}, {"$set": updates})
    updated = get_db().users.find_one({"_id": user["_id"]})
    return {"success": True, "user": {
        "id": str(updated["_id"]), "name": updated.get("name"),
        "phone": updated.get("phone"), "email": updated.get("email")
    }}


@router.get("/addresses")
def list_addresses(user=Depends(require_customer)):
    docs = get_db().addresses.find({"userId": user["_id"]}).sort("createdAt", -1)
    return {"success": True, "addresses": [serialize_doc(x) for x in docs]}


@router.post("/addresses", status_code=201)
def create_address(payload: AddressCreate, user=Depends(require_customer)):
    db = get_db()
    now = datetime.now(timezone.utc)
    data = payload.model_dump()
    if data["isDefault"]:
        db.addresses.update_many({"userId": user["_id"]}, {"$set": {"isDefault": False}})
    elif db.addresses.count_documents({"userId": user["_id"]}) == 0:
        data["isDefault"] = True
    data.update({"userId": user["_id"], "createdAt": now, "updatedAt": now})
    result = db.addresses.insert_one(data)
    return {"success": True, "address": serialize_doc(db.addresses.find_one({"_id": result.inserted_id}))}


@router.patch("/addresses/{address_id}")
def update_address(address_id: str, payload: AddressUpdate, user=Depends(require_customer)):
    if not ObjectId.is_valid(address_id):
        raise HTTPException(status_code=400, detail="Invalid address ID")
    db = get_db()
    address_oid = ObjectId(address_id)
    existing = db.addresses.find_one({"_id": address_oid, "userId": user["_id"]})
    if not existing:
        raise HTTPException(status_code=404, detail="Address not found")
    updates = payload.model_dump(exclude_unset=True)
    if updates.get("isDefault") is True:
        db.addresses.update_many({"userId": user["_id"]}, {"$set": {"isDefault": False}})
    updates["updatedAt"] = datetime.now(timezone.utc)
    db.addresses.update_one({"_id": address_oid, "userId": user["_id"]}, {"$set": updates})
    return {"success": True, "address": serialize_doc(db.addresses.find_one({"_id": address_oid}))}


@router.delete("/addresses/{address_id}")
def delete_address(address_id: str, user=Depends(require_customer)):
    if not ObjectId.is_valid(address_id):
        raise HTTPException(status_code=400, detail="Invalid address ID")
    result = get_db().addresses.delete_one({"_id": ObjectId(address_id), "userId": user["_id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Address not found")
    return {"success": True, "message": "Address deleted"}
