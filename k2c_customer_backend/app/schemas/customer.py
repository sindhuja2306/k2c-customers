from pydantic import BaseModel, Field, EmailStr


class CustomerProfileUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=100)
    email: EmailStr | None = None


class AddressCreate(BaseModel):
    fullName: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=10, max_length=16)
    house: str = Field(min_length=1, max_length=150)
    street: str = Field(min_length=1, max_length=150)
    villageOrCity: str = Field(min_length=1, max_length=100)
    mandalOrLocality: str | None = Field(default=None, max_length=100)
    district: str = Field(min_length=1, max_length=100)
    state: str = Field(min_length=1, max_length=100)
    pincode: str = Field(min_length=5, max_length=10)
    addressType: str = "HOME"
    isDefault: bool = False


class AddressUpdate(BaseModel):
    fullName: str | None = Field(default=None, min_length=2, max_length=100)
    phone: str | None = None
    house: str | None = None
    street: str | None = None
    villageOrCity: str | None = None
    mandalOrLocality: str | None = None
    district: str | None = None
    state: str | None = None
    pincode: str | None = None
    addressType: str | None = None
    isDefault: bool | None = None
