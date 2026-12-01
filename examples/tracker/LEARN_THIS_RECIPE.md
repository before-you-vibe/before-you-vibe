# Learn the recipe

Personal reading log

## Principle

Give each entry a stable ID so tapping Save twice keeps one book entry.

## Trade-off

IndexedDB stores keyed objects in the browser and works without an account. Clearing the profile can erase the only copy. Export a versioned backup.

## Try it

Add one fictional title, reload, export, then import twice in a clean profile. Exactly one entry with its original date should appear.

## Storage choice

A single reader on one device can choose IndexedDB. Sync, shared devices and account recovery change the decision.
