from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.core.dependencies import require_customer
from app.db.mongo import get_db
from app.schemas.cart import CartItemCreate, CartItemUpdate

router = APIRouter(prefix="/cart", tags=["Cart"])


def _get_cart(user_id):
    db = get_db()
    cart = db.carts.find_one({"userId": user_id})
    if cart is None:
        now = datetime.now(timezone.utc)
        result = db.carts.insert_one({"userId": user_id, "items": [], "createdAt": now, "updatedAt": now})
        cart = db.carts.find_one({"_id": result.inserted_id})
    return cart


@router.get("")
def get_cart(user=Depends(require_customer)):
    cart = _get_cart(user["_id"])
    items = []
    subtotal = 0.0
    for item in cart.get("items", []):
        product = get_db().products.find_one({"_id": item["productId"], "isActive": True})
        if not product:
            continue
        line_total = float(product["price"]) * int(item["quantity"])
        subtotal += line_total
        items.append({
            "productId": str(product["_id"]),
            "name": product["name"],
            "image": (product.get("images") or [None])[0],
            "price": product["price"],
            "unit": product.get("unit"),
            "quantity": item["quantity"],
            "lineTotal": round(line_total, 2),
        })
    return {"success": True, "items": items, "subtotal": round(subtotal, 2)}


@router.post("/items", status_code=201)
def add_cart_item(payload: CartItemCreate, user=Depends(require_customer)):
    if not ObjectId.is_valid(payload.productId):
        raise HTTPException(status_code=400, detail="Invalid product ID")
    db = get_db()
    product = db.products.find_one({"_id": ObjectId(payload.productId), "isActive": True})
    if not product:
        raise HTTPException(status_code=404, detail="Product not available")
    if product.get("stock", 0) < payload.quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")
    cart = _get_cart(user["_id"])
    items = cart.get("items", [])
    found = False
    for item in items:
        if item["productId"] == product["_id"]:
            new_quantity = item["quantity"] + payload.quantity
            if new_quantity > product.get("stock", 0):
                raise HTTPException(status_code=400, detail="Insufficient stock")
            item["quantity"] = new_quantity
            found = True
            break
    if not found:
        items.append({"productId": product["_id"], "quantity": payload.quantity})
    db.carts.update_one({"_id": cart["_id"]}, {"$set": {"items": items, "updatedAt": datetime.now(timezone.utc)}})
    return {"success": True, "message": "Item added to cart"}


@router.patch("/items/{product_id}")
def update_cart_item(product_id: str, payload: CartItemUpdate, user=Depends(require_customer)):
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product ID")
    db = get_db()
    product_oid = ObjectId(product_id)
    product = db.products.find_one({"_id": product_oid, "isActive": True})
    if not product or product.get("stock", 0) < payload.quantity:
        raise HTTPException(status_code=400, detail="Product unavailable or insufficient stock")
    cart = _get_cart(user["_id"])
    items = cart.get("items", [])
    found = False
    for item in items:
        if item["productId"] == product_oid:
            item["quantity"] = payload.quantity
            found = True
    if not found:
        raise HTTPException(status_code=404, detail="Cart item not found")
    db.carts.update_one({"_id": cart["_id"]}, {"$set": {"items": items, "updatedAt": datetime.now(timezone.utc)}})
    return {"success": True, "message": "Cart updated"}


@router.delete("/items/{product_id}")
def remove_cart_item(product_id: str, user=Depends(require_customer)):
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product ID")
    db = get_db()
    cart = _get_cart(user["_id"])
    result = db.carts.update_one(
        {"_id": cart["_id"]},
        {"$pull": {"items": {"productId": ObjectId(product_id)}}, "$set": {"updatedAt": datetime.now(timezone.utc)}}
    )
    return {"success": True, "message": "Cart item removed"}
