# TruVii Platform

Production-ready multi-vendor hyperlocal delivery platform for food and grocery.

## Monorepo layout

- `backend`: Express + MongoDB + Redis + Socket.io API.
- `frontend/admin-web`: React admin dashboard.
- `frontend/vendor-web`: React vendor dashboard.
- `frontend/customer-app`: Expo React Native customer app.
- `frontend/rider-app`: Expo React Native rider app.
- `docs`: architecture and API documentation.
- `deployment`: click-by-click deployment playbooks.

## Quick start

1. Copy env templates from each module.
2. Start MongoDB + Redis.
3. Run backend with `npm run dev` inside `backend`.
4. Run web apps with `npm run dev` in each web app.
5. Run mobile apps with `npm run start` in each mobile app.

