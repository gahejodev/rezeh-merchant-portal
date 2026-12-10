# Rezeh Merchant Portal

Responsive merchant-operations preview for the Rezeh multi-vendor marketplace.

## Included in this preview
- Merchant dashboard with sales, order review and catalogue summaries.
- Order workflow: **Needs review → Confirmed → Preparing → Out for delivery → Delivered**.
- Merchant decisions: accept all, accept with changes (awaits customer approval), or reject.
- Product catalogue: add, edit, pause/activate and delete products.
- Account statement with gross delivered sales, illustrative platform commission and merchant net.
- CSV export of the delivered-order preview ledger.
- Responsive navigation for mobile and desktop.

## Important: preview mode only
This is a front-end prototype. It stores seeded sample records and edits in this browser's `localStorage`. It is **not connected** to the Rezeh customer app, Firebase, live merchant accounts, payment gateways, riders, or real settlement rails. All figures are illustrative and must not be treated as financial records. Do not use this build to accept real customer orders or initiate payouts.

The illustrative commission is 8% in the preview code only. The actual commercial rate must be configured centrally in the production backend and agreed with each merchant.

## Agreed Rezeh operating model
- Merchants own stock, preparation, packaging, their own riders, and delivery operations.
- Multi-shop carts are split into separate merchant orders.
- Merchants can accept all items, propose substitutions/removals for customer approval, or reject.
- Rezeh platform fees, delivery/service fees, commission and subscriptions are calculated by the platform backend.
- Merchant balances are reconciled and settled weekly after delivery and refund/adjustment checks.
- No separate Rezeh rider portal is in the initial operating model.

## Production integration still required
1. Provision/confirm the Rezeh Firebase project and register web app configuration.
2. Implement Firebase Authentication, merchant onboarding, verified merchant membership and role-based access.
3. Define shared Firestore collections and document contracts for merchants, products, orders, order events, commissions, refunds and settlement ledger.
4. Enforce all permissions in Firestore Security Rules and trusted server-side functions; never trust client-side role flags or price/commission calculations.
5. Connect this portal and the Flutter customer app to the same backend; replace the archived Windows JSON file approach.
6. Implement server-side order splitting, inventory reservation, customer substitution approval, immutable order history, reconciliation and weekly payout integration.
7. Add emulator/security-rule tests, payment-provider sandbox tests, audit logging, privacy review and real-device QA before launch.

## Run locally
Open `index.html` in a modern browser, or serve this folder using any static HTTP server. Demo data is stored per browser origin. Use **Reset demo data** on the Orders page to restore the initial sample records.

## Validation
The repository CI checks JavaScript syntax. Passing that check does not establish production readiness or backend integration.
