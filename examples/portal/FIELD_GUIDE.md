# Decision field guide

## What do you want to make?

Describe the smallest useful product. A preset gives you a worked starting point. A custom idea lets you keep different assumptions. Compare the sample audience with the people you actually expect.

## Who takes part in the first workflow?

Include each participant in the first task. Extra roles bring extra access checks. Write what a learner, instructor or guest is allowed to see before designing a screen.

## What should that person accomplish on their first visit?

Choose one action with a visible finish. A small first release is easier to verify. Put useful secondary features in the deferred list so your agent can finish this path first.

## What outcomes will show that it works?

Describe something another person can observe. A success message is cheap to show. Reopening the same record in a fresh session also checks that the data was saved.

## What can wait until later?

Deferred features reduce the first release’s cost and data footprint. Keep the list so they can be reconsidered without becoming accidental requirements.

## What is the primary access boundary?

An account identifies a person. Authorization decides which record they may use. A personal device is a different boundary from a company workspace. Test with two unrelated identities when sharing is involved.

## Can a person belong to more than one workspace?

Membership ties a person to a workspace. Multiple memberships let a consultant serve several clients, but revoking one must leave the others intact.

## When should a removed member lose access?

Checking membership on each private request shortens the window after revocation. Long-lived cached permissions cost fewer lookups but can keep access active. Agree a time you can measure.

## Which responsibilities does each role have?

List operations such as read, edit, invite and remove for each role. Extra privileges increase damage from mistakes. Verify each operation at the server boundary with a fictional account.

## How will people identify themselves?

Email links reduce passwords but require dependable delivery and expiry. Passwords need reset and session handling. Test whether a consumed recovery link can be used a second time.

## What could interrupt the first workflow?

Pick the first realistic interruption: a duplicate submission, lost connection or removal. Start with an ordinary user action and compare the committed state before and after.

## What outcome should resolve that particular case?

Define the user's next safe action. Blind retries can create duplicates. Reusing one operation ID and returning the saved result makes retries predictable.

## Does your app keep records between visits?

A static page can deliver a lesson without storing visits. Keeping progress makes return visits useful, and introduces ownership, deletion and recovery work.

## Which records and personal details are necessary?

Give each field a purpose. Emails make recovery possible but introduce personal data. Use made-up examples and omit a field when the first workflow does not need it.

## Who may export or delete the data, and when?

Set who may export, who approves erasure, how long copies remain and what happens after restore. An export is itself a sensitive file.

## What should happen if a save fails or records are lost?

A backup is useful only if it restores. Define acceptable lost work and downtime, then time a restore into a separate environment. Check whether deleted records reappear.

## Will people store private files?

A private bucket keeps uploads away from public URLs. Check access before each download. Signed links reduce server work but may still work until expiry after a member is removed.

## How will the first release be used?

A local prototype, an internal service and a paid product have different availability and support needs. A public service also needs someone to act on failure alerts.

## Where will you offer the product?

Pick actual launch locations and identify relevant providers. Location affects privacy and consumer decisions. Leave this open until the owner knows the first market.

## Which interface languages must work?

Each supported language needs translated interface text, date formatting and tests. Start with languages you can maintain. Store stable identifiers separately from translated labels.

## Which task needs to work by keyboard and on a phone?

A keyboard, a small screen and a screen reader expose different problems. Choose checks a beginner can repeat, such as submitting a form and hearing the confirmation.

## What limits apply to hosting and recovery?

Write a currency, a ceiling and the owner's response at the limit. A free tier can stop serving requests. Decide how long users can wait and how much data can be lost.

## Is there already a stack to keep?

Keeping familiar tools reduces migration cost. Starting fresh gives more freedom but adds operational choices. Ask who will update dependencies and restore the app.

## Do records need relationships or shared queries?

Related tables and constraints help keep shared orders, memberships and balances consistent. A collection of independent records can instead use a key-value or document store.

## Technology trade-offs

### Next.js and TypeScript

Typed server and browser code can share models. TypeScript catches development mistakes; validate real requests at runtime and keep secrets in server-only modules.

### PostgreSQL, Neon and Drizzle

PostgreSQL constraints and transactions protect shared records. Neon hosts it and Drizzle helps version schema changes. Check plan limits, review migrations and rehearse rollback with old data.

### IndexedDB

Browser transactions and indexes are useful offline. Data is tied to the site and browser profile. Handle quota errors, version the schema and verify a backup on another profile.

### SQLite

A local SQL file gives transactions and simple deployment for a single-server demonstration. Durable hosting needs a persistent disk and independent backups. Multiple server replicas require a deliberate storage design.

### Better Auth and email

An identity library handles sessions, but product permissions still belong to your server. Email recovery introduces a delivery dependency. Test expiry and reuse with a test mailbox.

### Railway and GitHub

A hosted deploy and versioned source make rollback easier. Runtime secrets, database migrations, spending limits and recovery remain separate responsibilities.

### Private object storage and Stripe

Private buckets support large files and hosted checkout keeps card entry with the provider. Recheck download authorization and reconcile asynchronous payment events on the server.

### next-intl

Message keys and locale formatting simplify translation. Every supported locale adds content review, layout and keyboard tests.
