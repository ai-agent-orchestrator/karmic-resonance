from contextlib import nullcontext
from dataclasses import replace
import os
from types import SimpleNamespace
import unittest
from unittest.mock import Mock
from uuid import uuid4

from lumi_core.corpus.evidence import EvidenceLedger, ReleaseConflict, SourceSpan, quote_verdict
from tarot_lab.repositories.evidence import EvidenceMismatch, TarotEvidenceRepository, source_span
from tarot_lab.workflow.nodes import generate, persist_report, validate


class QuoteTests(unittest.TestCase):
    def test_quote_uses_original_unicode_offsets(self):
        span = SourceSpan('s', 'p', {'page': 9}, 30, '별🟡 별빛', {})
        hit = quote_verdict(span, '별빛')
        self.assertEqual((hit['verdict'], hit['start'], hit['end']), ('exact', 33, 35))
        self.assertEqual(quote_verdict(span, '별')['verdict'], 'ambiguous')
        self.assertEqual(quote_verdict(span, '별', start=33)['verdict'], 'exact')
        self.assertEqual(quote_verdict(span, '별', start=32)['verdict'], 'mismatch')
        self.assertEqual(quote_verdict(span, '별 빛')['verdict'], 'mismatch')
        self.assertEqual(quote_verdict(None, '별빛')['verdict'], 'not_found')
        with self.assertRaises(ValueError):
            quote_verdict(span, ' ')

    def test_all_resumable_output_stages_stop_before_side_effects(self):
        evidence = Mock()
        evidence.verify.side_effect = EvidenceMismatch()
        services = SimpleNamespace(evidence=evidence, llm=Mock(), repo=Mock())
        state = {'dataset_version': 'v1', 'chunks': [{'id': 'a'}]}
        for node in (generate, validate, persist_report):
            with self.subTest(node=node.__name__), self.assertRaises(EvidenceMismatch):
                node(state, services=services)
        self.assertEqual(services.llm.mock_calls, [])
        self.assertEqual(services.repo.mock_calls, [])


@unittest.skipUnless(os.getenv('LUMI_EVIDENCE_TEST_DSN'), 'LUMI_EVIDENCE_TEST_DSN not set')
class EvidenceLedgerTests(unittest.TestCase):
    def setUp(self):
        import psycopg
        from psycopg.rows import dict_row

        # The same tests can run behind a transaction-pooling PostgreSQL proxy.
        self.connection = psycopg.connect(os.environ['LUMI_EVIDENCE_TEST_DSN'],
                                          row_factory=dict_row, prepare_threshold=None)
        self.addCleanup(self.connection.close)
        self.addCleanup(self.connection.rollback)
        self.scope = 'test-' + str(uuid4())
        self.version = 'v-' + str(uuid4())

    def test_publish_is_idempotent_and_keeps_scope_and_version_separate(self):
        ledger = EvidenceLedger(self.connection, self.scope, self.version)
        a = SourceSpan('s', 'doc', {'volume': 2, 'page': 5}, 3, '근거 원문', {})
        b = replace(a, span_id='other')
        self.assertEqual(ledger.publish([a, b]), ledger.publish([b, a]))
        with self.assertRaises(ReleaseConflict):
            ledger.publish([replace(a, body='다른 원문'), b])
        from psycopg.errors import CheckViolation
        with self.assertRaises(CheckViolation), self.connection.transaction():
            self.connection.execute(
                'UPDATE lumi.evidence_spans SET body=%s WHERE scope_id=%s AND dataset_version=%s',
                ('변조', self.scope, self.version))
        self.assertEqual(ledger.verify_quote('s', '원문')['start'], 6)
        other = EvidenceLedger(self.connection, self.scope + '-other', self.version)
        later = EvidenceLedger(self.connection, self.scope, self.version + '-next')
        for separate in (other, later):
            self.assertEqual(separate.verify_quote('s', '원문')['verdict'], 'not_found')
            separate.publish([replace(a, body='다른 원문')])
        self.assertEqual(ledger.get_spans(['s'])['s'].body, a.body)

    def test_invalid_release_rolls_back_and_candidates_must_match(self):
        from psycopg import IntegrityError
        from tarot_lab.repositories.evidence import PUBLIC_TAROT_SCOPE

        row = {'id': 'card-text', 'text': '원문', 'title': '예제', 'document_id': 'doc',
               'source_url': 'https://example.org', 'orientation': 'upright',
               'dataset_version': self.version}
        good = source_span(row)
        ledger = EvidenceLedger(self.connection, PUBLIC_TAROT_SCOPE, self.version)
        with self.assertRaises(IntegrityError):
            ledger.publish([good, replace(good, span_id='z', start_offset=-1)])
        self.assertEqual(ledger.get_spans([good.span_id]), {})
        ledger.publish([good])
        pool = SimpleNamespace(connection=lambda: nullcontext(self.connection))
        repository = TarotEvidenceRepository(pool)
        address = repository.verify(self.version, [row])[0]['evidence_address']
        self.assertEqual((address['span_id'], address['end']), (good.span_id, 2))
        self.assertEqual(address['text_sha256'], good.text_sha256)
        for change in ({'id': 'absent'}, {'title': '다른 제목'}, {'text': '변조'},
                       {'dataset_version': 'wrong'}, {'orientation': 'reversed'},
                       {'source_url': 'https://example.com'}):
            with self.subTest(change=change), self.assertRaises(EvidenceMismatch):
                repository.verify(self.version, [row | change])
