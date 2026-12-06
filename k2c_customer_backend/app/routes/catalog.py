from fastapi import APIRouter, HTTPException, Query
from bson import ObjectId
from app.db.mongo import get_db
from app.utils.serialization import serialize_doc

router = APIRouter(tags=["Catalogue"])


@router.get("/categories")
def get_categories():
    docs = get_db().categories.find({"isActive": {"$ne": False}}).sort("name", 1)
    return {"success": True, "categories": [serialize_doc(x) for x in docs]}


@router.get("/categories/{category_id}")
def get_category(category_id: str):
    if not ObjectId.is_valid(category_id):
        raise HTTPException(status_code=400, detail="Invalid category ID")
    doc = get_db().categories.find_one({"_id": ObjectId(category_id), "isActive": {"$ne": False}})
    if not doc:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"success": True, "category": serialize_doc(doc)}


@router.get("/products")
def get_products(
    category_id: str | None = None,
    search: str | None = None,
    min_price: float | None = Query(default=None, ge=0),
    max_price: float | None = Query(default=None, ge=0),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
):
    query = {"isActive": True, "stock": {"$gt": 0}}
    if category_id:
        if not ObjectId.is_valid(category_id):
            raise HTTPException(status_code=400, detail="Invalid category ID")
        query["categoryId"] = ObjectId(category_id)
    if search:
        query["name"] = {"$regex": search, "$options": "i"}
    price_filter = {}
    if min_price is not None:
        price_filter["$gte"] = min_price
    if max_price is not None:
        price_filter["$lte"] = max_price
    if price_filter:
        query["price"] = price_filter

    db = get_db()
    total = db.products.count_documents(query)
    docs = db.products.find(query).sort("createdAt", -1).skip((page - 1) * limit).limit(limit)
    return {
        "success": True, "page": page, "limit": limit, "total": total,
        "products": [serialize_doc(x) for x in docs]
    }


@router.get("/products/search")
def search_products(q: str = Query(min_length=1, max_length=100)):
    docs = get_db().products.find({
        "isActive": True, "stock": {"$gt": 0},
        "name": {"$regex": q, "$options": "i"}
    }).limit(30)
    return {"success": True, "products": [serialize_doc(x) for x in docs]}


@router.get("/products/{product_id}")
def get_product(product_id: str):
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product ID")
    doc = get_db().products.find_one({"_id": ObjectId(product_id), "isActive": True})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"success": True, "product": serialize_doc(doc)}
