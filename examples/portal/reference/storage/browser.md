# One browser or IndexedDB

For a one-off calculation, keep input in memory. For an offline collection, migrate old records in onupgradeneeded, close the old connection on versionchange and show a reload prompt on blocked. Open the earlier version in a second tab, upgrade, then reopen a saved record. A malformed backup must leave existing data intact.

[IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)
