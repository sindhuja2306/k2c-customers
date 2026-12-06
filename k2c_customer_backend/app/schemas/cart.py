from pydantic import BaseModel, Field
from bson import ObjectId


class CartItemCreate(BaseModel):
    productId: str
    quantity: int = Field(ge=1, le=100)


class CartItemUpdate(BaseModel):
    quantity: int = Field(ge=1, le=100)
