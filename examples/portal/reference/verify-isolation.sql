-- psql -X -v ON_ERROR_STOP=1 -f reference/verify-isolation.sql "$DIRECT_DATABASE_URL"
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
