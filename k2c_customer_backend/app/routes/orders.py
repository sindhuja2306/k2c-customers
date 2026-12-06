from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.core.dependencies import require_customer
from app.db.mongo import get_db
from app.schemas.order import OrderCreate
from app.utils.serialization import serialize_doc

router = APIRouter(prefix="/orders", tags=["Orders"])


@router.post("", status_code=201)
def create_order(payload: OrderCreate, user=Depends(require_customer)):
    db = get_db()
    if not ObjectId.is_valid(payload.addressId):
        raise HTTPException(status_code=400, detail="Invalid address ID")
    address = db.addresses.find_one({"_id": ObjectId(payload.addressId), "userId": user["_id"]})
    if not address:
        raise HTTPException(status_code=404, detail="Delivery address not found")

    cart = db.carts.find_one({"userId": user["_id"]})
    if not cart or not cart.get("items"):
        raise HTTPException(status_code=400, detail="Your cart is empty")

    order_items = []
    subtotal = 0.0
    # Re-read prices and stock on the server; never accept client-supplied prices.
    for cart_item in cart["items"]:
        product = db.products.find_one({
            "_id": cart_item["productId"], "isActive": True,
            "stock": {"$gte": cart_item["quantity"]}
        })
        if not product:
            raise HTTPException(status_code=409, detail="A product is unavailable or stock changed")
        price = float(product["price"])
        quantity = int(cart_item["quantity"])
        line_total = round(price * quantity, 2)
        subtotal += line_total
        order_items.append({
            "productId": product["_id"],
            "productName": product["name"],
            "image": (product.get("images") or [None])[0],
            "unit": product.get("unit"),
            "unitPrice": price,
            "quantity": quantity,
            "lineTotal": line_total,
        })

    delivery_charge = 0.0  # Replace with K2C delivery pricing rules.
    total = round(subtotal + delivery_charge, 2)
    now = datetime.now(timezone.utc)
    order_doc = {
        "userId": user["_id"],
        "items": order_items,
        "addressSnapshot": {k: address.get(k) for k in [
            "fullName", "phone", "house", "street", "villageOrCity",
            "mandalOrLocality", "district", "state", "pincode"
        ]},
        "subtotal": round(subtotal, 2),
        "deliveryCharge": delivery_charge,
        "discount": 0,
        "total": total,
        "paymentMethod": payload.paymentMethod,
        "paymentStatus": "PENDING" if payload.paymentMethod == "ONLINE" else "COD_PENDING",
        "status": "PLACED",
        "notes": payload.notes,
        "statusHistory": [{"status": "PLACED", "at": now}],
        "createdAt": now,
        "updatedAt": now,
    }

    # Stock reservation is atomic per product. Use transactions for multi-item
    # atomicity in production when MongoDB replica-set transactions are available.
    reserved = []
    for item in order_items:
        result = db.products.update_one(
            {"_id": item["productId"], "isActive": True, "stock": {"$gte": item["quantity"]}},
            {"$inc": {"stock": -item["quantity"]}}
        )
        if result.modified_count != 1:
            for product_id, quantity in reserved:
                db.products.update_one({"_id": product_id}, {"$inc": {"stock": quantity}})
            raise HTTPException(status_code=409, detail="Stock changed during checkout; please try again")
        reserved.append((item["productId"], item["quantity"]))

    try:
        inserted = db.orders.insert_one(order_doc)
    except Exception:
        for product_id, quantity in reserved:
            db.products.update_one({"_id": product_id}, {"$inc": {"stock": quantity}})
        raise

    db.carts.update_one({"_id": cart["_id"]}, {"$set": {"items": [], "updatedAt": now}})
    return {"success": True, "message": "Order created", "orderId": str(inserted.inserted_id), "total": total,
            "paymentStatus": order_doc["paymentStatus"]}


@router.get("")
def list_orders(user=Depends(require_customer), page: int = 1, limit: int = 20):
    page = max(page, 1)
    limit = min(max(limit, 1), 100)
    docs = get_db().orders.find({"userId": user["_id"]}).sort("createdAt", -1).skip((page - 1) * limit).limit(limit)
    return {"success": True, "orders": [serialize_doc(x) for x in docs], "page": page, "limit": limit}


@router.get("/{order_id}")
def get_order(order_id: str, user=Depends(require_customer)):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(status_code=400, detail="Invalid order ID")
    order = get_db().orders.find_one({"_id": ObjectId(order_id), "userId": user["_id"]})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"success": True, "order": serialize_doc(order)}


@router.post("/{order_id}/cancel")
def cancel_order(order_id: str, user=Depends(require_customer)):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(status_code=400, detail="Invalid order ID")
    db = get_db()
    order = db.orders.find_one({"_id": ObjectId(order_id), "userId": user["_id"]})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.get("status") not in ("PLACED", "CONFIRMED"):
        raise HTTPException(status_code=400, detail="This order can no longer be cancelled through the app")
    now = datetime.now(timezone.utc)
    result = db.orders.update_one(
        {"_id": order["_id"], "userId": user["_id"], "status": order["status"]},
        {"$set": {"status": "CANCELLED", "updatedAt": now},
         "$push": {"statusHistory": {"status": "CANCELLED", "at": now}}}
    )
    if result.modified_count != 1:
        raise HTTPException(status_code=409, detail="Order status changed; refresh and try again")
    # Restock only once after successful cancellation.
    for item in order.get("items", []):
        db.products.update_one({"_id": item["productId"]}, {"$inc": {"stock": item["quantity"]}})
    return {"success": True, "message": "Order cancelled"}
