# Thunder Client test guide

Base URL: `http://127.0.0.1:8000/api/v1`

## 1. Health
GET `{{baseUrl}}/health`

## 2. Send OTP
POST `{{baseUrl}}/auth/send-otp`
```json
{ "phone": "+919876543210" }
```
In local development with `OTP_DEV_MODE=true`, copy `development_otp` from the response.

## 3. Verify OTP
POST `{{baseUrl}}/auth/verify-otp`
```json
{
  "phone": "+919876543210",
  "otp": "COPY_OTP_HERE",
  "name": "Test Customer"
}
```
Copy `access_token`.

For protected requests add:
`Authorization: Bearer YOUR_ACCESS_TOKEN`

## 4. Profile
GET `{{baseUrl}}/users/me`

## 5. Categories and products
GET `{{baseUrl}}/categories`
GET `{{baseUrl}}/products`
GET `{{baseUrl}}/products?search=mango`

These endpoints return data only after Admin has inserted active products/categories.

## 6. Add address
POST `{{baseUrl}}/addresses`
```json
{
  "fullName": "Test Customer",
  "phone": "+919876543210",
  "house": "12-4",
  "street": "Main Road",
  "villageOrCity": "Chittoor",
  "mandalOrLocality": "Chittoor",
  "district": "Chittoor",
  "state": "Andhra Pradesh",
  "pincode": "517001",
  "addressType": "HOME",
  "isDefault": true
}
```

## 7. Add cart item
POST `{{baseUrl}}/cart/items`
```json
{
  "productId": "PRODUCT_OBJECT_ID_FROM_GET_PRODUCTS",
  "quantity": 2
}
```

## 8. View cart
GET `{{baseUrl}}/cart`

## 9. Place order
POST `{{baseUrl}}/orders`
```json
{
  "addressId": "ADDRESS_OBJECT_ID_FROM_ADD_ADDRESS",
  "paymentMethod": "COD",
  "notes": "Please call before delivery"
}
```

Use COD only if your business has enabled it. Online payment endpoints intentionally return 501 until a real gateway is integrated.
