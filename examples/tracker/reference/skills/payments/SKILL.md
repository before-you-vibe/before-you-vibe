---
name: payments
description: "Use when the product takes a payment. Start in Stripe test mode."
---

# Hosted checkout & order reconciliation

Use when the product takes a payment. Start in Stripe test mode.

## Prepare

Create Checkout Sessions on the server from trusted price IDs and quantities. Store an internal order, amount, currency and unique payment reference. Keep the Stripe secret in the server environment. Display the pending order on the return page.

## Implement

Verify webhook signatures against the raw request body and endpoint secret. Map the event to the existing order, check payment status, amount and currency, and update it in a transaction. Use a unique event ID and an order-level fulfillment guard so repeated or different events cannot fulfill twice. Include asynchronous payment outcomes if enabled. Keep payment data in hosted checkout. Limit who can activate live mode or refund orders. Keep order metadata free of unnecessary learner data. Confirm distinct sandbox and live signing secrets, and reconcile paid orders against provider records after downtime.

## Verify

Use a test order and Stripe test tools to complete, cancel, and replay a successful event. One paid order should produce one fulfillment; a cancelled or pending session should not ship. Review refunds, taxes and terms for the target market before accepting live payments. Process a delayed payment result, a duplicate notification and an approved refund in the sandbox. The ledger records each logical transition once and grants or removes course access according to the documented refund rule.

## Official references

- https://docs.stripe.com/checkout/fulfillment
- https://docs.stripe.com/webhooks/signature
