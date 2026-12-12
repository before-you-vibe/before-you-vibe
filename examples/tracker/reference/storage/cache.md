# Cache and Redis

Identify the source of truth. Include tenant, authorization scope, locale and version in keys where relevant. Set expiration, memory bound and eviction policy. Invalidate after writes and revocation. For durable use verify persistence and failover separately.

Simulate cache loss, simultaneous misses, permission changes and a backend outage. Check no private data crosses users, recovery is bounded and stale results meet the stated policy.

https://redis.io/docs/latest/develop/reference/eviction/

https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
