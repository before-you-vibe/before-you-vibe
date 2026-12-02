// Files shipped verbatim in both the full starter and tailored kits.
export const recipes = {
  "reference/schema.sql": `-- Run once in an empty PostgreSQL 16+ development database as its migration owner with CREATEROLE.
BEGIN;
CREATE ROLE byv_runtime NOLOGIN NOSUPERUSER NOBYPASSRLS;
GRANT byv_runtime TO CURRENT_USER WITH INHERIT FALSE, SET TRUE;
CREATE SCHEMA byv;
REVOKE ALL ON SCHEMA byv FROM PUBLIC;
GRANT USAGE ON SCHEMA byv TO byv_runtime;

-- Only the migration/provisioning identity manages workspace IDs.
CREATE TABLE byv.workspaces (
  workspace text PRIMARY KEY CHECK (workspace <> '')
);
CREATE TABLE byv.memberships (
  subject text NOT NULL CHECK (subject <> ''),
  workspace text NOT NULL REFERENCES byv.workspaces,
  permission text NOT NULL CHECK (permission IN ('reader', 'editor')),
  PRIMARY KEY (subject, workspace)
);
CREATE TABLE byv.documents (
  workspace text NOT NULL REFERENCES byv.workspaces,
  document_id text NOT NULL,
  title text NOT NULL,
  PRIMARY KEY (workspace, document_id)
);
ALTER TABLE byv.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE byv.memberships FORCE ROW LEVEL SECURITY;
ALTER TABLE byv.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE byv.documents FORCE ROW LEVEL SECURITY;

-- The migration owner manages fixtures. The application login must never inherit it.
CREATE POLICY provision_memberships ON byv.memberships TO CURRENT_USER
  USING (true) WITH CHECK (true);
CREATE POLICY provision_documents ON byv.documents TO CURRENT_USER
  USING (true) WITH CHECK (true);
GRANT SELECT ON byv.memberships TO byv_runtime;
GRANT SELECT, INSERT, DELETE, UPDATE (title) ON byv.documents TO byv_runtime;
CREATE POLICY own_memberships ON byv.memberships FOR SELECT TO byv_runtime
  USING (subject = nullif(current_setting('byv.subject', true), '')
     AND workspace = nullif(current_setting('byv.workspace', true), ''));
-- These predicates read memberships under the runtime role and its policy above.
CREATE POLICY member_reads ON byv.documents FOR SELECT TO byv_runtime
  USING (EXISTS (SELECT 1 FROM byv.memberships m WHERE m.workspace = documents.workspace));
CREATE POLICY editor_inserts ON byv.documents FOR INSERT TO byv_runtime
  WITH CHECK (EXISTS (SELECT 1 FROM byv.memberships m WHERE m.workspace = documents.workspace AND m.permission = 'editor'));
CREATE POLICY editor_updates ON byv.documents FOR UPDATE TO byv_runtime
  USING (EXISTS (SELECT 1 FROM byv.memberships m WHERE m.workspace = documents.workspace AND m.permission = 'editor'))
  WITH CHECK (EXISTS (SELECT 1 FROM byv.memberships m WHERE m.workspace = documents.workspace AND m.permission = 'editor'));
CREATE POLICY editor_deletes ON byv.documents FOR DELETE TO byv_runtime
  USING (EXISTS (SELECT 1 FROM byv.memberships m WHERE m.workspace = documents.workspace AND m.permission = 'editor'));
COMMIT;
`,
  "reference/verify-isolation.sql": `-- psql -X -v ON_ERROR_STOP=1 -f reference/verify-isolation.sql "$DIRECT_DATABASE_URL"
-- Use the same disposable DB and migration owner as schema.sql. Test data rolls back.
BEGIN;
INSERT INTO byv.workspaces VALUES ('acme'),('birch');
INSERT INTO byv.memberships VALUES ('alex','acme','reader'),('alex','birch','editor'),('bea','acme','editor');
INSERT INTO byv.documents VALUES ('acme','brief','Acme record'),('birch','brief','Birch record');
SET LOCAL ROLE byv_runtime;
DO $$ BEGIN
 IF EXISTS (SELECT FROM byv.documents) THEN RAISE EXCEPTION 'Unidentified user saw records'; END IF;
END $$;
SELECT set_config('byv.subject','alex',true);
DO $$ BEGIN
 IF EXISTS (SELECT FROM byv.documents) THEN RAISE EXCEPTION 'Missing workspace exposed documents'; END IF;
END $$;
SELECT set_config('byv.workspace','acme',true);
DO $$ BEGIN
 IF (SELECT count(*) FROM byv.documents) <> 1 OR NOT EXISTS
    (SELECT FROM byv.documents WHERE workspace='acme' AND document_id='brief')
 THEN RAISE EXCEPTION 'Expected only the active workspace'; END IF;
 UPDATE byv.documents SET title='changed' WHERE workspace='acme';
 IF FOUND THEN RAISE EXCEPTION 'Reader updated a record'; END IF;
 DELETE FROM byv.documents WHERE workspace='acme';
 IF FOUND THEN RAISE EXCEPTION 'Reader deleted a record'; END IF;
 BEGIN
  INSERT INTO byv.documents VALUES ('acme','unauthorized','example');
  RAISE EXCEPTION 'Reader inserted a record';
 EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
SELECT set_config('byv.workspace','birch',true);
DO $$ BEGIN
 INSERT INTO byv.documents VALUES ('birch','draft','Draft');
 UPDATE byv.documents SET title='Revised' WHERE workspace='birch' AND document_id='draft';
 IF NOT FOUND THEN RAISE EXCEPTION 'Editor could not update'; END IF;
 DELETE FROM byv.documents WHERE workspace='birch' AND document_id='draft';
 IF NOT FOUND THEN RAISE EXCEPTION 'Editor could not delete'; END IF;
END $$;
SELECT set_config('byv.subject','bea',true);
DO $$ BEGIN
 IF EXISTS (SELECT FROM byv.documents) THEN RAISE EXCEPTION 'Non-member read the active workspace'; END IF;
END $$;
RESET ROLE;
DELETE FROM byv.memberships WHERE subject='alex' AND workspace='acme';
SET LOCAL ROLE byv_runtime;
SELECT set_config('byv.subject','alex',true), set_config('byv.workspace','acme',true);
DO $$ BEGIN
 IF EXISTS (SELECT FROM byv.documents) THEN RAISE EXCEPTION 'Revoked access persisted'; END IF;
END $$;
SELECT set_config('byv.workspace','birch',true);
DO $$ BEGIN
 IF (SELECT count(*) FROM byv.documents WHERE workspace='birch') <> 1 THEN RAISE EXCEPTION 'Other membership lost'; END IF;
END $$;
ROLLBACK;
-- A fresh request reusing this connection must have no previous request context.
DO $$ BEGIN
 IF nullif(current_setting('byv.subject', true), '') IS NOT NULL OR
    nullif(current_setting('byv.workspace', true), '') IS NOT NULL
 THEN RAISE EXCEPTION 'Request context survived rollback'; END IF;
END $$;
`,
  "reference/read-document.mjs": `// Import in trusted server code only. Supply an authenticated session from your auth library.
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
`,
  "reference/railway.toml": `# Legacy deployments only. Railway documents a 2027-01-01 cutoff for this format.
# For new services use the dashboard or Railway Infrastructure as Code: https://docs.railway.com/config-as-code
[deploy]
healthcheckPath = "/health"
healthcheckTimeout = 60
restartPolicyType = "ON_FAILURE"
restartPolicyMaxRetries = 3
`,
};
