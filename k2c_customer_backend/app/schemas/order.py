from pydantic import BaseModel, Field


class OrderCreate(BaseModel):
    addressId: str
    paymentMethod: str = Field(pattern="^(ONLINE|COD)$")
    notes: str | None = Field(default=None, max_length=500)
