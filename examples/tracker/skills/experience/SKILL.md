---
name: experience
description: "Use for language selection, localized routes, number/date formatting and accessible core tasks."
---

# Internationalization & accessibility

Use for language selection, localized routes, number/date formatting and accessible core tasks.

Linked requirements: REQ-20, REQ-41.

[International dates, amounts and text](../../reference/international-values.md)

For a web interface, open the menu at 320 and 390 CSS pixels. Check both edges and activate the first and last links. With the menu closed, tap the visible download or primary action and inspect the file or destination it opens. Use the keyboard to open and dismiss the menu, then check where focus returns. In the accessibility tree read the name and destination of any link whose text disappears on mobile. Record each observed result and mark any untested device or screen reader as not run.

[W3C · Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [W3C · Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

## Prepare

List the interface languages requested in PRODUCT_SPEC.md, the default and fallback, and which user-authored content needs translation. Start with one message catalog even for a single language. In a new Next.js App Router project using next-intl, load the request locale and use NextIntlClientProvider where client components need messages.

## Implement

Use complete ICU messages with stable keys, named values and plural forms for labels, validation, accessible names and outgoing messages. Preserve the explicit language choice, record ID and original user text. Set HTML lang, dir and logical CSS for each script. Format values with Intl using the field’s currency or time zone. Derive the applicable market from product facts such as where it is offered.

## Verify

Run the actual task in each requested language. If there is only one, try expanded sample strings. Test missing keys and unsupported locales, a plural, a long label and, for scheduled events, a date near midnight in two zones. Complete success and error paths by keyboard and with a screen reader. Check visible focus, named fields, error announcements, 200% text resize and reflow at 320 CSS pixels. Record device, browser, locale and any blocked step.

## Official references

- https://next-intl.dev/docs/getting-started/app-router
- https://www.w3.org/WAI/WCAG22/quickref/
- https://www.w3.org/WAI/test-evaluate/easy-checks/
- https://www.w3.org/International/questions/qa-html-dir
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
