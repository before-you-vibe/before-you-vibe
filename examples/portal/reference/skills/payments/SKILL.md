---
name: payments
description: "Use when connecting an order or entitlement to a payment with the approved checkout provider."
---

# Hosted checkout

## Prepare

Use the project's approved payment provider and sandbox with separate credentials.

## Implement

Use the chosen provider’s signature verification with its required inputs. PayPal uses the registered webhook ID and transmission headers. Square uses the configured notification URL and raw body. Stripe uses the endpoint secret and raw body. Match the provider’s current payment, merchant, amount and currency to the stored order. Record the transition and a uniquely keyed delivery task atomically before acknowledging. Fulfill from that task, reusing its key on retry.

## Verify

Deliver a duplicate and an older notification in the sandbox. Interrupt and resume delivery. Verify a single fulfillment against the seller’s order, pending payments grant no paid access, and a refund applies the agreed entitlement rule.

## Official references

- https://developer.paypal.com/api/rest/webhooks/rest/
- https://developer.squareup.com/docs/webhooks/step3validate
- https://docs.stripe.com/webhooks
