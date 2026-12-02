-- Run once in an empty PostgreSQL 16+ development database as its migration owner with CREATEROLE.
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
