-- BE-002 — ledger schema. architecture.md §4.2.
--
-- The application already refuses an unbalanced entry. This file refuses it
-- again, because the application is one bug away from being wrong and the
-- database is the last line of defence. Anything that can reach this table
-- through psql, a migration, or a future service goes through these rules.
--
-- NOT YET EXECUTED: Docker is not installed on the development machine, so
-- this has been written but never run. It must be applied and tested against
-- a real Postgres before anyone relies on it.

BEGIN;

CREATE TYPE account_type AS ENUM ('ASSET', 'LIABILITY', 'REVENUE', 'EXPENSE');

CREATE TABLE ledger_account (
  id          bigserial PRIMARY KEY,
  code        text        NOT NULL,
  type        account_type NOT NULL,
  owner_id    uuid,
  created_at  timestamptz NOT NULL DEFAULT now(),
  -- One account per code per owner. A shared account would hide exactly the
  -- per-rider and per-cook discrepancies settlement exists to surface.
  CONSTRAINT ledger_account_unique UNIQUE NULLS NOT DISTINCT (code, owner_id)
);

CREATE TABLE journal_entry (
  id               uuid PRIMARY KEY,
  type             text        NOT NULL,
  occurred_at      timestamptz NOT NULL,
  recorded_at      timestamptz NOT NULL DEFAULT now(),
  reference        text        NOT NULL,
  -- Makes posting safe to retry. A replayed gateway webhook or a resynced
  -- rider event cannot post twice.
  idempotency_key  text        NOT NULL UNIQUE
);

CREATE TABLE posting (
  id            bigserial PRIMARY KEY,
  entry_id      uuid   NOT NULL REFERENCES journal_entry(id),
  account_id    bigint NOT NULL REFERENCES ledger_account(id),
  -- Integer minor units. Debit positive, credit negative. Never float.
  amount_minor  bigint NOT NULL,
  CONSTRAINT posting_nonzero CHECK (amount_minor <> 0),
  CONSTRAINT posting_one_per_account UNIQUE (entry_id, account_id)
);

CREATE INDEX posting_account_idx ON posting (account_id);
CREATE INDEX posting_entry_idx   ON posting (entry_id);
CREATE INDEX journal_entry_reference_idx ON journal_entry (reference);
CREATE INDEX journal_entry_occurred_idx  ON journal_entry (occurred_at);

-- The invariant, enforced by the database itself.
--
-- Deferred to COMMIT so the postings of one entry can be inserted in any
-- order within a transaction, but no transaction can end with an entry that
-- does not balance.
CREATE OR REPLACE FUNCTION assert_entry_balances() RETURNS trigger AS $$
DECLARE
  out_of_balance bigint;
  posting_count  int;
BEGIN
  SELECT COALESCE(SUM(amount_minor), 0), COUNT(*)
    INTO out_of_balance, posting_count
    FROM posting WHERE entry_id = NEW.entry_id;

  IF posting_count < 2 THEN
    RAISE EXCEPTION 'Journal entry % has % posting(s); at least two are required',
      NEW.entry_id, posting_count;
  END IF;

  IF out_of_balance <> 0 THEN
    RAISE EXCEPTION 'Journal entry % does not balance: postings sum to %',
      NEW.entry_id, out_of_balance;
  END IF;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE CONSTRAINT TRIGGER posting_balances
  AFTER INSERT ON posting
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION assert_entry_balances();

-- Append-only. A correction is a reversing entry, never an edit. Without this
-- the audit trail is a suggestion.
CREATE RULE posting_no_update AS ON UPDATE TO posting DO INSTEAD NOTHING;
CREATE RULE posting_no_delete AS ON DELETE TO posting DO INSTEAD NOTHING;
CREATE RULE journal_entry_no_update AS ON UPDATE TO journal_entry DO INSTEAD NOTHING;
CREATE RULE journal_entry_no_delete AS ON DELETE TO journal_entry DO INSTEAD NOTHING;

-- The report that did not exist during the pilot.
CREATE VIEW trial_balance AS
  SELECT a.code,
         a.owner_id,
         a.type,
         SUM(p.amount_minor) AS raw_balance_minor,
         CASE WHEN a.type IN ('ASSET', 'EXPENSE')
              THEN  SUM(p.amount_minor)
              ELSE -SUM(p.amount_minor)
         END AS balance_minor
    FROM ledger_account a
    JOIN posting p ON p.account_id = a.id
   GROUP BY a.id, a.code, a.owner_id, a.type;

COMMIT;
