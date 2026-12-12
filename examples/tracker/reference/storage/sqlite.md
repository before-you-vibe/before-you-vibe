# SQLite

Check persistent disk and permissions including sidecar files. Enable and verify foreign keys on each connection before transactions. Allow for one writer at a time. Keep writes short with bounded busy waits. Consider WAL only for compatible local storage and monitor checkpoints.

Inspect EXPLAIN QUERY PLAN. Test concurrent access, a busy writer, interrupted migration and restart. Use a consistent native backup of a live database. Restore separately and verify integrity and foreign keys. Do not copy just the main file during WAL writes.

https://sqlite.org/foreignkeys.html

https://sqlite.org/wal.html

https://www.sqlite.org/backup.html

https://www.sqlite.org/eqp.html
