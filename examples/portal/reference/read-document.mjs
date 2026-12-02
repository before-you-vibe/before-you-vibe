// Import in trusted server code only. Supply an authenticated session from your auth library.
export async function readDocument(pool, session, workspace, documentId) {
  if (!session?.user?.id) throw new Error("Sign-in required");
  const client = await pool.connect();
  let discard = false;
  try {
    await client.query("BEGIN");
    await client.query(
      "SELECT set_config('byv.subject', $1, true), set_config('byv.workspace', $2, true)",
      [session.user.id, workspace]
    );
    const result = await client.query(
      "SELECT title FROM byv.documents WHERE workspace = $1 AND document_id = $2",
      [workspace, documentId]
    );
    await client.query("COMMIT");
    return result.rows[0] ?? null;
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { discard = true; }
    throw error;
  } finally { client.release(discard); }
}
