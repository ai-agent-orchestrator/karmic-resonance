# Tarot server · development and validation
# 타로 서버 개발·검증 기록

[English](#english) · [한국어](#한국어)

## English

The public site runs Lumi Dilemma and a three-card tarot preview in the browser. The opt-in server reading is available in a locally configured build with a separate FastAPI service. [Local setup and migration](TAROT_RUNBOOK.md)

### What is implemented

| Area | Implementation |
| --- | --- |
| Cards and sessions | The server confirms three distinct cards from 78 cards and 156 upright/reversed meanings. PostgreSQL stores the question, positions, orientations, events, and the report. An authenticated session can reconnect and resume with the same draw. |
| Evidence and retrieval | PostgreSQL holds the versioned source ledger with 780 source passages across the existing learning corpus and tarot. Neo4j supplies relationship paths. Chroma retrieves passages by card, orientation, and edition. The server checks candidate text and provenance against the ledger before drafting, review, and persistence. |
| Citations and reports | Exact quote checks return a source location only on an exact result. LangGraph checkpoints preserve the session, and review allows up to two rewrites. New reports record verified source addresses and SHA-256 hashes. |
| Browser integration | Configuring the API URL enables the server reading route. The client retrieves authenticated progress events, restores revealed cards, and rejects draw changes on reconnect. The public build keeps the existing preview and browser search. |

### What was verified

- **Latest integration** · 21 server tests passed, with seven live-service integration checks skipped. The frontend passed 14 tests, and 11 MBTI and shared-core regression tests passed.
- **PostgreSQL evidence** · PGlite ran the migrations and published the 780 passages twice with the same manifest. Tests checked rollback, version and scope separation, exact offsets, and rejection of altered candidates.
- **Browser flow** · At a 390 px Chrome viewport, Lumi Dilemma and the tarot preview issued zero reading API requests. The opt-in FastAPI browser test used the database ledger with simulated graph/vector retrieval and FakeLLM. It exercised an interrupted reading, authenticated SSE, refresh, resume, and a report with verified sources.
- **Earlier prototype** · The server branch documents live three-store and LiteRT integration with a mock model. [Earlier verification results](TAROT_IMPLEMENTATION_STATUS.md)

### Next steps and completion criteria

| Priority | Work | Completion criteria |
| --- | --- | --- |
| 1 | Live server integration | Start the deployed stack and verify three confirmed cards, ownership checks, SSE reconnect, and checkpoint resume against live PostgreSQL, Neo4j, and Chroma. |
| 2 | Real-model quality | Compare vector-only, graph-assisted, and graph-assisted with review on fixed questions and draws. Track relevance, missing citations, orientation errors, rewrite count, and latency. |
| 3 | Corpus growth | Add reviewed, versioned passages with traceable sources. The original target of 14,640–35,700 total passages calls for staged content review and retrieval measurement. |
| 4 | Operations | Verify Docker Compose, actual mobile devices, recovery, request and cost limits, and retention and deletion before public server operation. |

[Original architecture](TAROT_3DB_LANGGRAPH_PLAN.md) · [Reusable evidence ledger and future legal AI work](DB_EVIDENCE_PLAN.ko.md)

## 한국어

공개 사이트에서 Lumi Dilemma와 타로 3장 미리보기를 브라우저로 이용할 수 있다. 선택형 서버 리딩은 로컬 빌드에서 API 주소를 설정하고 FastAPI를 별도로 실행해 사용한다. [로컬 실행·마이그레이션 안내](TAROT_RUNBOOK.md)

### 개발 완료

| 영역 | 구현 내용 |
| --- | --- |
| 카드와 세션 | 타로 78장·정역방향 의미 156개를 지원한다. 서버가 중복 없는 3장을 확정하고, PostgreSQL에 질문·카드 위치 및 방향·이벤트·리포트를 기록한다. 인증된 세션은 같은 카드로 재접속·재개할 수 있다. |
| 근거 원장과 검색 | PostgreSQL에 기존 학습 자료와 타로 원문 780개를 판본별로 보관한다. Neo4j에서 관계 경로를 조회하고 Chroma에서 카드·방향·판본이 맞는 해설을 찾는다. 작성·검수·저장 전에 후보 본문과 출처를 원장과 대조한다. |
| 인용과 리포트 | 인용문이 정확히 일치했을 때 원문 위치를 반환한다. LangGraph 체크포인트로 세션을 이어가며 검수 후 최대 2회 재작성한다. 새 리포트에는 검증한 근거 주소와 SHA-256 해시를 저장한다. |
| 브라우저 통합 | API 주소를 설정한 빌드에서 서버 리딩을 선택할 수 있다. 인증된 진행 이벤트를 받고 공개한 카드를 복원하며, 재접속 시 다른 카드나 방향이 오면 응답을 거부한다. 공개 빌드에서는 기존 미리보기와 브라우저 검색을 이용할 수 있다. |

### 검증 완료

- **이번 통합** · 서버 테스트 21개, 프런트엔드 14개, 기존 MBTI·공통 코어 11개가 통과했다. 실제 저장소를 함께 연결하는 통합 테스트 7개는 이번 실행에서 건너뛰었다.
- **근거 원장** · PGlite에서 마이그레이션 후 780개 원문을 두 번 올려 같은 매니페스트를 확인했다. 부분 실패 롤백, 판본·범위 분리, 정확 일치 위치, 변조 후보 차단을 시험했다.
- **브라우저** · Chrome 390px 화면에서 공개 Lumi Dilemma와 타로 미리보기의 리딩 API 요청은 0건이었다. 서버 빌드는 FastAPI, DB 원장, 모의 그래프·벡터 조회, FakeLLM으로 시험했다. 인증 SSE, 중단 후 새로고침, 동일 카드 재개, 검증 근거가 붙은 리포트를 확인했다.
- **이전 서버 프로토타입** · 실제 3DB·LiteRT와 모의 LLM을 연결한 기록이 있다. [이전 검증 기록](TAROT_IMPLEMENTATION_STATUS.md)

### 다음 단계와 완료 기준

| 순서 | 작업 | 완료 기준 |
| --- | --- | --- |
| 1 | 실제 서버 통합 검증 | 실제 PostgreSQL·Neo4j·Chroma를 띄워 동일 카드 3장, 세션 소유권, SSE 재접속, 체크포인트 재개를 끝까지 확인한다. |
| 2 | 실제 LLM 품질 평가 | 고정 질문과 뽑기로 벡터 단독, 그래프 결합, 검수 추가를 비교한다. 관련성, 인용 누락, 방향 오류, 재작성 횟수와 지연을 기록한다. |
| 3 | 해설 확장 | 출처와 판본이 있는 자료를 검수해 추가한다. 원안의 총 14,640–35,700개 목표는 단계별 콘텐츠 검수와 검색 품질 측정이 필요하다. |
| 4 | 배포·운영 검증 | 공개 서버 운영 전에 Docker Compose, 실기기 모바일 성능, 장애 복구, 요청·비용 제한과 보관·삭제를 검증한다. |

[원래 3DB 설계](TAROT_3DB_LANGGRAPH_PLAN.md) · [재사용 가능한 근거 원장과 법률 AI 후속 개발안](DB_EVIDENCE_PLAN.ko.md)
