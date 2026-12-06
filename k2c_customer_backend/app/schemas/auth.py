from pydantic import BaseModel, Field, field_validator
import re


class SendOTPRequest(BaseModel):
    phone: str = Field(min_length=10, max_length=16)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        cleaned = re.sub(r"[\s-]", "", value)
        if not re.fullmatch(r"\+?[0-9]{10,15}", cleaned):
            raise ValueError("Enter a valid phone number with country code if needed")
        return cleaned


class VerifyOTPRequest(BaseModel):
    phone: str = Field(min_length=10, max_length=16)
    otp: str = Field(min_length=4, max_length=8)
    name: str | None = Field(default=None, max_length=100)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict
