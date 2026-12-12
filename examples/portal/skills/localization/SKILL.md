---
name: localization
description: "For multilingual content, regional formats or time zones."
---

# Internationalization and localization

Linked requirements: REQ-52.

[International dates, amounts and text](../../reference/international-values.md)

## Prepare

Identify supported languages, fallback, market, currency, calendar, time zone and what must remain untranslated. Keep original values independent of display.

## Implement

Use Unicode throughout, complete messages, named variables and locale plural rules. Cover notifications, errors and accessible names. Preserve state when switching locale. Use logical layout and text direction for mixed scripts. Check key parity and placeholders in CI.

## Verify

Test zero, one and many, missing keys, long and right-to-left labels, monetary rounding, civil dates and a time-zone transition. Switching locale keeps record identity, value and permissions.

## Official references

- https://www.w3.org/International/quicktips/
- https://www.w3.org/International/questions/qa-html-dir
