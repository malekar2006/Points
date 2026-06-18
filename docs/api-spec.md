# API Specifications

## Authentication
- POST `/auth/register`
- POST `/auth/login`
- POST `/auth/refresh`
- POST `/auth/logout`
- POST `/auth/verify-mfa`

## Customers
- GET `/customers`
- GET `/customers/:id`
- POST `/customers`
- PATCH `/customers/:id`

## Memberships
- GET `/memberships/tiers`
- POST `/memberships/subscribe`
- PATCH `/memberships/:id/upgrade`
- PATCH `/memberships/:id/cancel`
- PATCH `/memberships/:id/pause`
- PATCH `/memberships/:id/reactivate`

## Loyalty
- GET `/loyalty/:customerId`
- POST `/loyalty/points/earn`
- POST `/loyalty/points/redeem`
- POST `/loyalty/points/transfer`
- POST `/loyalty/points/buy`

## Rewards & Coupons
- GET `/rewards`
- POST `/rewards/redeem`
- GET `/coupons`
- POST `/coupons/validate`

## Payments
- POST `/payments/create`
- POST `/payments/confirm`
- POST `/payments/refund`
- GET `/payments/:id`

## Notifications
- GET `/notifications`
- POST `/notifications/send`

## Admin
- GET `/admin/dashboard`
- GET `/admin/analytics`
- GET `/admin/customers`
- GET `/admin/reports`
