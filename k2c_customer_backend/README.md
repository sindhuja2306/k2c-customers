# K2C Customer Backend (FastAPI + MongoDB)

A customer-feature module for the shared K2C backend. It uses the shared MongoDB database `k2c`.
It is a starter implementation; configure an SMS OTP provider, payment gateway, production CORS,
rate limiting, logging, backups and deployment settings before going live.

## 1. Setup (Windows PowerShell)

Use Python 3.12 for these pinned dependencies.
If `py -3.12` reports that no matching runtime is installed, install it with `py install 3.12`.

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env` and set `MONGO_URI`, `MONGO_DATABASE=k2c`, and a long random `JWT_SECRET`.
For local development only, `OTP_DEV_MODE=true` returns the OTP in the API response.
Never use that setting in production. Set `OTP_DEV_MODE=false` after connecting a real SMS provider.

## 2. Run

```powershell
python -m uvicorn app.main:app --reload
```

Open:
- http://127.0.0.1:8000/
- http://127.0.0.1:8000/docs

## 3. Existing K2C backend integration

Do not create another MongoDB database if the Farmer App already uses one.
Use the same `MONGO_URI` and `MONGO_DATABASE=k2c`. Integrate these routers into the existing
FastAPI application and reuse the existing database connection and common `users` collection.
Check your existing `users` schema before running migrations or changing role values.

## 4. Important API flow

1. `POST /api/v1/auth/send-otp`
2. `POST /api/v1/auth/verify-otp`
3. Copy the returned access token and use `Authorization: Bearer <token>`
4. Browse `GET /api/v1/categories` and `GET /api/v1/products`
5. Add cart items with `POST /api/v1/cart/items`
6. Add an address with `POST /api/v1/addresses`
7. Create an order with `POST /api/v1/orders`

The order endpoint checks current product price and stock on the server. It reserves stock
atomically per product, but production checkout should use MongoDB transactions when your
Atlas deployment supports them and should be paired with payment idempotency.

## 5. Admin-managed data

This starter intentionally does not expose product creation or price-edit endpoints to customers.
Seed products/categories through your existing Admin Portal or a separately protected admin API.

Example product document:
```json
{
  "name": "Banginapalli Mango",
  "description": "Fresh mangoes",
  "categoryId": "REPLACE_WITH_CATEGORY_OBJECT_ID",
  "price": 250,
  "unit": "kg",
  "images": [],
  "stock": 100,
  "isActive": true
}
```

## 6. QR codes

Store only a SHA-256 hash of each opaque QR token in `qrCodes`; never encode private farmer details
directly in the QR. The verification response only returns fields explicitly approved for public display.

## 7. Payments and SMS

The payment endpoints return a clear `501` until a gateway is configured. Implement provider-side
signature verification and webhook handling before accepting paid orders. Never trust a client
payment-success flag. `OTP_DEV_MODE` is for local testing only; connect an SMS gateway for real OTP.

## 8. Security checklist before production

- Set `ENVIRONMENT=production`, `OTP_DEV_MODE=false`, and exact CORS origins.
- Add SMS provider integration, OTP rate limiting and abuse monitoring.
- Add payment gateway create/verify/webhook integration and idempotency.
- Use HTTPS and a strong secret manager; rotate JWT secrets when required.
- Add ownership checks to every customer resource (implemented in this starter).
- Add MongoDB indexes, backups, monitoring and audit logs.
- Review the shared `users` model and role policy with the Farmer/Admin backend.
- Validate all product, address, order and QR data with your business team.
