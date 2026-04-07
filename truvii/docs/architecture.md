# TruVii System Architecture

## 1) High-level modules

- API Gateway (Express app) exposing `/api/v1`.
- Auth Service: OTP + JWT issuance, role claims.
- Vendor Service: vendor onboarding, approvals, catalog/inventory.
- Order Service: cart-to-order pipeline, status lifecycle, live events.
- Rider Service: online state, assignment, delivery updates.
- Payment Service: Razorpay order creation, verification path, refunds.
- Notification Service: FCM events (stub provided, adapter-ready).
- Realtime Service: Socket.io channels per order (`order:{id}`).

## 2) Data model (MongoDB)

- `users`: customer/vendor/rider/admin profiles and auth metadata.
- `vendors`: business info, category, delivery fee, commission.
- `products`: unit-based grocery/food catalog with stock.
- `orders`: line items, totals, payment details, status, live location.
- `reviews`: rating and comment per delivered order.

## 3) Grocery support details

- Unit enum: `kg`, `litre`, `piece`.
- Variable price by unit and unit size.
- Stock decrement hooks can be attached to order accept step.
- Store-specific delivery fee in `vendors.deliveryFee`.
- Bulk quantity supported via `items.qty`.

## 4) Security posture

- JWT auth middleware + role-based access checks.
- Joi payload validation for auth endpoints.
- `helmet`, CORS, and rate limiting enabled.
- Centralized API versioning with `/api/v1`.

## 5) Scalability path

- Promote services into microservices behind API gateway.
- Move async workflows (dispatch, notifications) into BullMQ workers.
- Add Mongo indexes and Redis caching for high read endpoints.
- Partition real-time by region and socket namespaces.
