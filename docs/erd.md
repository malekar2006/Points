# ERD Overview

## Main Entities
- `users`
- `customers`
- `membership_tiers`
- `customer_memberships`
- `subscriptions`
- `loyalty_accounts`
- `loyalty_transactions`
- `rewards`
- `coupons`
- `cashback_accounts`
- `cashback_transactions`
- `referrals`
- `payments`
- `invoices`
- `digital_cards`
- `notifications`
- `stores`
- `store_visits`
- `ai_predictions`
- `audit_logs`
- `roles`
- `permissions`

## Relationships
- A `customer` belongs to one `user`
- A `customer` can have many `subscriptions`
- A `customer` has one `loyalty_account`
- A `customer` can receive many `rewards`
- `payments` belong to `subscriptions` or `orders`
- `digital_cards` belong to `customer_memberships`
- `notifications` are sent to `users`
- `audit_logs` track all sensitive changes
