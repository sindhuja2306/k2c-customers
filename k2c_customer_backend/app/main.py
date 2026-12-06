from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config.settings import settings
from app.db.mongo import connect_to_mongo, close_mongo_connection
from app.routes import health, auth, customer, catalog, cart, orders, payments, qr, notifications


@asynccontextmanager
async def lifespan(app: FastAPI):
    connect_to_mongo()
    yield
    close_mongo_connection()


app = FastAPI(
    title=settings.app_name,
    description="Shared K2C API - customer module starter",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

prefix = settings.api_v1_prefix
app.include_router(health.router, prefix=prefix)
app.include_router(auth.router, prefix=prefix)
app.include_router(customer.router, prefix=prefix)
app.include_router(catalog.router, prefix=prefix)
app.include_router(cart.router, prefix=prefix)
app.include_router(orders.router, prefix=prefix)
app.include_router(payments.router, prefix=prefix)
app.include_router(qr.router, prefix=prefix)
app.include_router(notifications.router, prefix=prefix)


@app.get("/")
def root():
    return {"success": True, "message": "K2C backend is running"}
