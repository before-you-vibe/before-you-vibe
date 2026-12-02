# International dates, amounts and text

Choose the cases your product supports. Enter each fixture through its normal input or import flow. Compare the value after save and reload with what the user sees. If a currency or format is outside the input contract, expect a clear rejection and verify that the existing record stays intact.

## Currency and decimal input

Declare the input locale or file format before parsing. If the convention is unknown, ask how to interpret 1,234 before saving. Round-trip the EUR amount through export and import. A mixed JPY/KWD report must keep separate totals unless the product defines an explicit conversion. Check the currency scale and rounding required by the payment provider for the actual operation.

    en-US "1,234.56" EUR = it-IT "1.234,56" EUR = 123456 × 10^-2 EUR
    1234 × 10^0 JPY = 1234 JPY
    1234 × 10^-3 KWD = 1.234 KWD

[Unicode CLDR](https://www.unicode.org/cldr/charts/latest/supplemental/detailed_territory_currency_information.html) · [Stripe](https://docs.stripe.com/currencies)

## Calendar date and timestamp

Use the first value as an invoice date and the second as its submission time. Open the record in both zones. The invoice stays in the March group. Its submission belongs to February in New York when grouped by the viewer’s local month. Check numeric date components across locales.

    2026-03-01 (DATE) → Europe/Rome = 2026-03-01, America/New_York = 2026-03-01
    2026-03-01T00:30:00Z → Europe/Rome = 2026-03-01 01:30, America/New_York = 2026-02-28 19:30

[PostgreSQL](https://www.postgresql.org/docs/current/datatype-datetime.html)

## Nonexistent and repeated times

For an app accepting appointments in local time, enter both slots below. The number is the count of corresponding instants. Apply the agreed policy for a missing or ambiguous time and show the choice to the user. When a recurring appointment must follow the local clock, store its local time, recurrence rule and IANA zone. Save and reopen the resolved occurrence.

    Europe/Rome 2026-03-29 02:30 → 0
    Europe/Rome 2026-10-25 02:30 → 2 (2026-10-25T00:30Z, 2026-10-25T01:30Z)

[TC39 Temporal](https://tc39.es/proposal-temporal/docs/timezone.html)

## Language switching and user content

Open the fixture, choose another supported language, then reload. The record ID, original name, currency, time zone and chosen market keep their values. Check an unsupported language and a missing message against the documented fallback. Check the cardinal plural for the UI language unless the product supplies an explicit zero message. Display the Arabic name next to the record number with directional isolation and inspect the order at phone width.

    id = INV-42, name = "ليلى", currency = JPY, zone = America/New_York
    CLDR cardinal (0, 1, 2): en → other, one, other | fr → one, one, other

[W3C · Accept-Language](https://www.w3.org/International/questions/qa-accept-lang-locales) · [W3C · Bidi](https://www.w3.org/International/articles/inline-bidi-markup/) · [CLDR](https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html)
