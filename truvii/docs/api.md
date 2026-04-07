# TruVii API v1

Base URL: `http://localhost:4000/api/v1`

## Auth
- `POST /auth/request-otp` `{ phone, name?, role? }`
- `POST /auth/verify-otp` `{ phone, otp }`

## Vendors
- `POST /vendors` (vendor)
- `GET /vendors?category=restaurant|grocery`
- `GET /vendors/:vendorId/products`
- `POST /vendors/:vendorId/products` (vendor/admin)
- `PUT /vendors/:vendorId/products/:productId` (vendor/admin)

## Orders
- `POST /orders` (customer)
- `PATCH /orders/:orderId/status` (vendor/rider/admin)
- `GET /orders/me` (customer/vendor/rider)
- `POST /orders/:orderId/refund` (admin)

## Riders
- `PATCH /riders/status` (rider)
- `POST /riders/assign/:orderId` (admin)

## Admin
- `GET /admin/dashboard` (admin)
- `PATCH /admin/vendors/:vendorId/approval` (admin)

## Socket events
- Client emits: `joinOrder(orderId)`, `riderLocation({orderId,lat,lng})`
- Server emits: `orderStatusUpdated`, `riderLocationUpdated`
