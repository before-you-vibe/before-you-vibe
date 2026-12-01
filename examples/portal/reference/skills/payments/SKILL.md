---
name: payments
description: "Use when the product takes a payment. Start in Stripe test mode."
---

# Hosted checkout & order reconciliation

Use when the product takes a payment. Start in Stripe test mode.

## Prepare

Create Checkout Sessions on the server from trusted price IDs and quantities. Store an internal order, amount, currency and unique payment reference. Keep the Stripe secret in the server environment. Display the pending order on the return page.

## Implement

Verify webhook signatures against the raw request body and endpoint secret. Map the event to the existing order, check payment status, amount and currency, and update it in a transaction. Use a unique event ID and an order-level fulfillment guard so repeated or different events cannot fulfill twice. Include asynchronous payment outcomes if enabled.

## Verify

Use a test order and Stripe test tools to complete, cancel, and replay a successful event. One paid order should produce one fulfillment; a cancelled or pending session should not ship. Review refunds, taxes and terms for the target market before accepting live payments.

## Official references

- https://docs.stripe.com/checkout/fulfillment
- https://docs.stripe.com/webhooks/signature
