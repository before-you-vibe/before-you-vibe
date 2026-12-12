# Neon and trusted server SQL

Use a pooled runtime URL for short requests and a direct connection for approved migrations. In transaction pooling, bind the verified user and requested workspace on one checked-out client for the duration of a transaction. Keep the connection pool within the database budget across all replicas. Run two requests on a one-connection pool with different users and the same document ID. Check the returned content after a commit and after a failed transaction.

[Neon](https://neon.com/docs/connect/connection-pooling)

[node-postgres](https://node-postgres.com/features/transactions)
