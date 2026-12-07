"""Domain-neutral PostgreSQL source spans and deterministic quote checks."""
from dataclasses import asdict, dataclass
import hashlib
import json


class ReleaseConflict(ValueError):
    """A published version already has a different manifest."""


@dataclass(frozen=True)
class SourceSpan:
    span_id: str
    source_id: str
    locator: dict
    start_offset: int
    body: str
    metadata: dict

    @property
    def text_sha256(self):
        return hashlib.sha256(self.body.encode('utf-8')).hexdigest()


def quote_verdict(span, quote, *, start=None):
    """Offsets are zero-based Unicode code points, with an exclusive end."""
    if not quote or not quote.strip():
        raise ValueError('Quote must contain text')
    if span is None:
        return {'verdict': 'not_found'}
    if start is None:
        offset = span.body.find(quote)
        if offset < 0:
            return {'verdict': 'mismatch'}
        if span.body.find(quote, offset + 1) >= 0:
            return {'verdict': 'ambiguous'}
        start = span.start_offset + offset
    else:
        offset = start - span.start_offset
        if offset < 0 or not span.body.startswith(quote, offset):
            return {'verdict': 'mismatch'}
    return {'verdict': 'exact', 'source_id': span.source_id,
            'span_id': span.span_id, 'locator': span.locator,
            'start': start, 'end': start + len(quote), 'text_sha256': span.text_sha256}


class EvidenceLedger:
    """A transaction-scoped repository. The caller owns the connection."""

    def __init__(self, connection, scope_id, dataset_version):
        if not scope_id or not dataset_version:
            raise ValueError('Evidence scope and version are required')
        self.connection = connection
        self.scope_id = scope_id
        self.dataset_version = dataset_version

    def publish(self, spans):
        from psycopg.rows import tuple_row
        from psycopg.types.json import Jsonb

        spans = sorted(spans, key=lambda span: span.span_id)
        if not spans or len({span.span_id for span in spans}) != len(spans):
            raise ValueError('A release needs non-empty, unique spans')
        canonical = json.dumps([asdict(span) for span in spans], ensure_ascii=False,
                               sort_keys=True, separators=(',', ':'), allow_nan=False)
        manifest = hashlib.sha256(canonical.encode('utf-8')).hexdigest()
        key = (self.scope_id, self.dataset_version)
        with self.connection.transaction(), self.connection.cursor(row_factory=tuple_row) as cursor:
            cursor.execute(
                """INSERT INTO lumi.evidence_releases VALUES (%s, %s, %s, DEFAULT)
                   ON CONFLICT DO NOTHING RETURNING manifest_sha256""", (*key, manifest))
            if cursor.fetchone() is None:
                cursor.execute(
                    """SELECT manifest_sha256 FROM lumi.evidence_releases
                       WHERE scope_id=%s AND dataset_version=%s""", key)
                if cursor.fetchone() != (manifest,):
                    raise ReleaseConflict('Publish changed content under a new dataset version')
                return manifest
            cursor.execute(
                """INSERT INTO lumi.evidence_spans
                   (scope_id, dataset_version, span_id, source_id, locator,
                    start_offset, body, metadata, text_sha256)
                   SELECT %s, %s, span_id, source_id, locator,
                          start_offset, body, metadata, text_sha256
                   FROM jsonb_to_recordset(%s) AS span(
                       span_id text, source_id text, locator jsonb, start_offset integer,
                       body text, metadata jsonb, text_sha256 text)""",
                (*key, Jsonb([asdict(span) | {'text_sha256': span.text_sha256} for span in spans])))
        return manifest

    def get_spans(self, span_ids):
        from psycopg.rows import tuple_row

        if not span_ids:
            return {}
        with self.connection.cursor(row_factory=tuple_row) as cursor:
            cursor.execute(
                """SELECT span_id, source_id, locator, start_offset, body, metadata, text_sha256
                   FROM lumi.evidence_spans WHERE scope_id=%s AND dataset_version=%s
                   AND span_id=ANY(%s)""", (self.scope_id, self.dataset_version, list(span_ids)))
            spans = {}
            for *fields, digest in cursor.fetchall():
                span = SourceSpan(*fields)
                if span.text_sha256 != digest:
                    raise ValueError('Stored evidence text hash mismatch')
                spans[span.span_id] = span
        return spans

    def verify_quote(self, span_id, quote, *, start=None):
        result = quote_verdict(self.get_spans([span_id]).get(span_id), quote, start=start)
        return result | {'scope_id': self.scope_id, 'dataset_version': self.dataset_version}
