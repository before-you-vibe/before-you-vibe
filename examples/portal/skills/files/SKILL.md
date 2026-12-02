---
name: files
description: "Use when an app handles customer uploads or private downloads."
---

# Private file storage & delivery

Use when an app handles customer uploads or private downloads.

Linked requirements: REQ-13.

## Prepare

Use a private S3-compatible bucket and store metadata (tenant, object key, media type, size, owner) in the database. Generate opaque object keys on the server. Limit upload size, acceptable file types and retention. Verify uploaded bytes before marking a file ready.

## Implement

For a download, authorize access to the metadata row for the requesting user first. A short-lived presigned URL remains usable until it expires. If revocation must take effect on the very next request, stream via an authenticated download handler that rechecks membership and controls caching. Keep uploads quarantined until size, allowed format and content checks finish. Use malware scanning where appropriate. Serve untrusted downloads with safe content disposition and isolated origins as needed. Delete derivatives, unfinished uploads and old object versions under the retention policy. For direct uploads, validate a sealed copy or a pinned object version and serve those exact bytes. A signed upload URL may be reused until expiry. Keep the writable staging key separate from the published object.

## Verify

Upload a fictional file, retrieve it from the owning workspace, revoke the reader, and repeat with the same file link. Compare observed behavior to the required timing; confirm an unrelated workspace’s original file is still available. Use harmless fixtures for an unsupported format, an oversized file and a normal document. Only the valid file becomes available. Check cached previews and old links after a membership change. Use the normal upload flow for two harmless revisions. Check that the downloaded bytes match the approved revision.

## Official references

- https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
