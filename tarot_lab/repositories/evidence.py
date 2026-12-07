"""Adapt the public learning corpus to the shared evidence ledger."""
from lumi_core.corpus.evidence import EvidenceLedger, SourceSpan
from lumi_core.versions import DATASET_VERSION
from tarot_lab.errors import LumiError

PUBLIC_TAROT_SCOPE = 'karmic-resonance-public'
METADATA_FIELDS = ('title', 'document_id', 'source', 'source_url', 'card_id', 'orientation')


class EvidenceMismatch(LumiError):
    code = 'evidence_mismatch'


def source_span(chunk):
    return SourceSpan(
        span_id=chunk['id'], source_id=chunk['document_id'],
        locator={'kind': 'published_chunk', 'chunk_id': chunk['id']},
        start_offset=0, body=chunk['text'],
        metadata={key: chunk.get(key) or '' for key in METADATA_FIELDS},
    )


class TarotEvidenceRepository:
    def __init__(self, pool):
        self.pool = pool

    def ping(self):
        with self.pool.connection() as connection:
            if connection.execute(
                """SELECT 1 FROM lumi.evidence_releases
                   WHERE scope_id=%s AND dataset_version=%s""",
                (PUBLIC_TAROT_SCOPE, DATASET_VERSION),
            ).fetchone() is None:
                raise EvidenceMismatch('Seed the PostgreSQL evidence release')

    def verify(self, dataset_version, chunks):
        with self.pool.connection() as connection:
            ledger = EvidenceLedger(connection, PUBLIC_TAROT_SCOPE, dataset_version)
            try:
                spans = ledger.get_spans({chunk['id'] for chunk in chunks})
            except ValueError as exc:
                raise EvidenceMismatch('Stored evidence is inconsistent') from exc
        results = []
        for candidate in chunks:
            span = spans.get(candidate['id'])
            if (span is None or candidate.get('dataset_version') != dataset_version
                    or span.body != candidate.get('text')
                    or any(span.metadata[key] != (candidate.get(key) or '')
                           for key in METADATA_FIELDS)):
                raise EvidenceMismatch('Search result did not match the evidence ledger')
            results.append(dict(span.metadata, id=span.span_id, text=span.body, evidence_address={
                'scope_id': PUBLIC_TAROT_SCOPE,
                'dataset_version': dataset_version,
                'source_id': span.source_id,
                'span_id': span.span_id,
                'locator': span.locator,
                'start': span.start_offset,
                'end': span.start_offset + len(span.body),
                'text_sha256': span.text_sha256,
            }))
        return results
