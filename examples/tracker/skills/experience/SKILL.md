---
name: experience
description: "Use for language selection, localized routes, number/date formatting and accessible core tasks."
---

# Internationalization & accessibility

Use for language selection, localized routes, number/date formatting and accessible core tasks.

Linked requirements: REQ-20.

## Prepare

On Next.js App Router use next-intl. Define supported locales and a default, create messages/en.json and a catalog for each supported locale, configure request locale loading, and wrap the appropriate subtree with NextIntlClientProvider. Use keys such as booking.confirmed and ICU plural messages. Set the page lang attribute from the selected locale.

## Implement

Route or persist an explicit language choice and preserve it after sign-in and reload. Use Intl.DateTimeFormat(locale, { timeZone }) and Intl.NumberFormat(locale, {style: 'currency', currency}) with stored instants and currency codes. Keep stable API values separate from translated text. Give each field a programmatic label, group related choices in a fieldset, convey recommendations with text and keep navigation usable at 200 percent zoom. Use the same stable record ID when changing locales.

## Verify

Switch between English and Italian on the same record. Verify the amount, date, plural form, fallback for unsupported locales and a long translation. Complete the workflow at a phone width using only the keyboard, with visible focus and understandable errors. Check focus order, error announcements and text wrapping with long translations. Test keyboard-only and screen-reader completion as well as an automated WCAG scan. Record device, browser and locale.

## Official references

- https://next-intl.dev/docs/getting-started/app-router
- https://www.w3.org/WAI/WCAG22/quickref/
- https://www.w3.org/WAI/test-evaluate/easy-checks/
