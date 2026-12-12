# NoSQL

Identify the engine and model first. List reads and writes before designing keys. Choose distribution by tenant and load, avoid hot partitions, define consistency per action and the atomic unit. Use conditional updates or revisions to prevent lost writes. Bound item size and fan-out. Validate shape and version.

Simulate uneven tenants, stale reads and simultaneous writers. Measure scanned versus returned items, latency, request cost and index maintenance. Prefer bounded queries to scans. Reconcile duplicated data and demonstrate restore.

https://www.mongodb.com/docs/manual/data-modeling/best-practices/

https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html
