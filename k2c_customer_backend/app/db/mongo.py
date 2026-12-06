from pymongo import MongoClient
from pymongo.database import Database
from app.config.settings import settings

_client: MongoClient | None = None
_database: Database | None = None


def connect_to_mongo() -> None:
    global _client, _database
    _client = MongoClient(settings.mongo_uri, serverSelectionTimeoutMS=10000, tz_aware=True)
    _client.admin.command("ping")
    _database = _client[settings.mongo_database]
    create_indexes()


def close_mongo_connection() -> None:
    global _client, _database
    if _client is not None:
        _client.close()
    _client = None
    _database = None


def get_db() -> Database:
    if _database is None:
        raise RuntimeError("MongoDB is not connected")
    return _database


def create_indexes() -> None:
    db = _database
    if db is None:
        return
    db.users.create_index("phone", unique=True)
    db.products.create_index([("isActive", 1), ("categoryId", 1)])
    db.categories.create_index("name")
    db.carts.create_index("userId", unique=True)
    db.addresses.create_index([("userId", 1), ("isDefault", 1)])
    db.orders.create_index([("userId", 1), ("createdAt", -1)])
    db.otpChallenges.create_index("expiresAt", expireAfterSeconds=0)
    db.notifications.create_index([("userId", 1), ("createdAt", -1)])
    db.qrCodes.create_index("tokenHash", unique=True)
