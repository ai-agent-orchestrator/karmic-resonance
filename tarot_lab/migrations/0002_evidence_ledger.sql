CREATE TABLE lumi.evidence_releases (
    scope_id text NOT NULL CHECK (scope_id <> ''),
    dataset_version text NOT NULL CHECK (dataset_version <> ''),
    manifest_sha256 text NOT NULL CHECK (manifest_sha256 ~ '^[0-9a-f]{64}$'),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (scope_id, dataset_version)
);

CREATE TABLE lumi.evidence_spans (
    scope_id text NOT NULL,
    dataset_version text NOT NULL,
    span_id text NOT NULL CHECK (span_id <> ''),
    source_id text NOT NULL CHECK (source_id <> ''),
    locator jsonb NOT NULL CHECK (jsonb_typeof(locator) = 'object' AND locator <> '{}'),
    start_offset integer NOT NULL CHECK (start_offset >= 0),
    body text NOT NULL CHECK (body <> ''),
    metadata jsonb NOT NULL CHECK (jsonb_typeof(metadata) = 'object'),
    text_sha256 text NOT NULL CHECK (text_sha256 ~ '^[0-9a-f]{64}$'),
    PRIMARY KEY (scope_id, dataset_version, span_id),
    FOREIGN KEY (scope_id, dataset_version)
        REFERENCES lumi.evidence_releases (scope_id, dataset_version)
        ON DELETE CASCADE
);

CREATE FUNCTION lumi.prevent_evidence_update() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    RAISE EXCEPTION 'Published evidence must use a new dataset version'
        USING ERRCODE = 'check_violation';
END;
$$;

CREATE TRIGGER evidence_release_no_update
BEFORE UPDATE ON lumi.evidence_releases
FOR EACH ROW EXECUTE FUNCTION lumi.prevent_evidence_update();

CREATE TRIGGER evidence_span_no_update
BEFORE UPDATE ON lumi.evidence_spans
FOR EACH ROW EXECUTE FUNCTION lumi.prevent_evidence_update();
