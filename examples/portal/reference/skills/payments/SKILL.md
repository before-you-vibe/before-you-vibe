---
name: payments
description: "Use for real-money orders that need a hosted checkout and reconciliation. Run the chosen provider’s sandbox. The Checkout Session example applies to Stripe."
---

# Hosted checkout & order reconciliation

Use for real-money orders that need a hosted checkout and reconciliation. Run the chosen provider’s sandbox. The Checkout Session example applies to Stripe.

## Prepare

Create Checkout Sessions on the server from trusted price IDs and quantities. Store an internal order, amount, currency and unique payment reference. Keep the Stripe secret in the server environment. Display the pending order on the return page. For PayPal or Square, use the approved provider’s hosted flow and notification verifier from its linked guide. Run the same order, retry and refund checks in that sandbox.

## Implement

Verify each Stripe webhook signature with the raw request body and the endpoint’s signing secret. Match merchant, order, amount, currency and paid status to server records. For delayed or out-of-order events, reconcile Stripe’s current state. Save the event ID, order transition and uniquely keyed fulfillment job atomically before acknowledging. On retry, reuse that key for the downstream delivery. Restrict refunds and live credentials to authorized operators.

## Verify

Complete and cancel test checkouts. A pending or cancelled order grants no paid access. Send duplicate and out-of-order notifications and resume delivery after an interruption. Match the single fulfillment to the Stripe order. Test an approved refund against the agreed policy for access or delivery. Review taxes, refunds and market terms before taking live payments.

## Official references

- https://docs.stripe.com/checkout/fulfillment
- https://docs.stripe.com/webhooks/signature
- https://docs.stripe.com/webhooks
- https://developer.paypal.com/api/rest/webhooks/rest/
- https://developer.squareup.com/docs/webhooks/step3validate
