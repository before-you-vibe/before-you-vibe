---
name: files
description: "Use when the product accepts private uploads or serves files, previews or signed links."
---

# Private files

Linked requirements: REQ-13.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Identify the existing private file store and its size and retention limits.

## Implement

Authorize each upload, download and preview against the current owner or workspace. For direct uploads, scan a sealed copy or pinned version and serve those exact bytes. A signed URL may be reusable until expiry. For next-request revocation, use an authenticated download handler and control caching.

## Verify

Retrieve a harmless file as its owner, then revoke access and try the same preview and link. Check the agreed expiry or denial. Use the normal upload flow for two harmless revisions. Check that the downloaded bytes match the approved revision.

## Official references

- https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
