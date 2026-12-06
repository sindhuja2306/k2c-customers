from datetime import datetime, timedelta, timezone
import hashlib
import jwt
from pwdlib import PasswordHash
from app.config.settings import settings

_password_hash = PasswordHash.recommended()


def create_access_token(user_id: str, role: str) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": user_id,
        "role": role,
        "iat": now,
        "exp": now + timedelta(minutes=settings.access_token_expire_minutes),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def decode_access_token(token: str) -> dict:
    return jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])


def hash_secret(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def hash_password(value: str) -> str:
    return _password_hash.hash(value)


def verify_password(value: str, hashed: str) -> bool:
    return _password_hash.verify(value, hashed)
