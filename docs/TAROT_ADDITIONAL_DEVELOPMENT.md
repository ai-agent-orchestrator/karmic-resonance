# 타로 서버 추가개발안 / Tarot Server Development Plan

## 한국어

공개 사이트는 정적 앱입니다. 서버 리딩은 별도 브랜치에서 질문과 확정된 3장·방향·위치를 PostgreSQL에 저장하고, Neo4j의 근거 경로와 Chroma의 해설 청크를 조회한 뒤, LangGraph에서 초안 작성·검수·최대 2회 재작성·저장·재개를 처리합니다.

- **서버 프로토타입**에는 78장·156개 정역방향 의미, 트랜잭션 기반 뽑기, 판본을 고정한 근거 검색, LangGraph 체크포인트, FastAPI, SSE 진행 이벤트와 React 세션 복구가 구현돼 있습니다. 브랜치 검증 기록에는 실제 3개 DB와 LiteRT를 연결하고 작성·검수에 FakeLLM을 사용한 시험이 있습니다. [구현·검증 기록](https://github.com/ai-agent-orchestrator/karmic-resonance/blob/feat/tarot-refactor/docs/TAROT_IMPLEMENTATION_STATUS.md) · [실행 가이드](https://github.com/ai-agent-orchestrator/karmic-resonance/blob/feat/tarot-refactor/docs/TAROT_RUNBOOK.md)
- **별도 카드 UI 브랜치**에는 78장 셔플·뒤집기, 진행 및 리포트 화면, 계약 검증용 모의 API가 있습니다. [카드 UI 구현](https://github.com/ai-agent-orchestrator/karmic-resonance/tree/feat/tarot-card-ui)

### 남은 개발

| 작업 | 완료 기준 |
| --- | --- |
| 최신 메인과 서버 리딩 통합 | 카드 UI의 API 계약과 세션 소유권 처리를 맞추고, 뽑기 → 진행 이벤트 → 리포트 → 재접속·재개를 현재 화면에서 검증합니다. 공개 Lumi Dilemma와 타로 미리보기의 회귀도 확인합니다. |
| 실제 LLM과 리포트 품질 검증 | 실제 모델로 생성·의미 검수·근거 인용·재작성 상한을 확인합니다. 같은 질문과 카드로 벡터 단독, 그래프 결합, 검수 추가를 비교하고 관련성·인용 누락·방향 오류·지연을 기록합니다. |
| 해설 코퍼스 확장 | 현재 연결 시험에서 사용한 Chroma 780개를 바탕으로 출처와 판본을 검수한 위치·주제·관점별 해설을 확장합니다. 원래 계획의 장기 목표는 기존 자료 포함 총 14,640~35,700개입니다. |
| 배포·운영 검증 | Docker Compose 기동과 실제 모바일 성능을 확인하고, 서버 공개 전 인증·요청 및 비용 제한·보관과 삭제·프로세스 복구를 마련합니다. |

[원래 3DB·LangGraph 설계](TAROT_3DB_LANGGRAPH_PLAN.md) · [구현 인계서](CLAUDE_TAROT_IMPLEMENTATION.md)

## English

The public site is a static app. In the server reading branches, PostgreSQL stores the question and three confirmed cards with their orientations and positions. Neo4j finds evidence paths, Chroma retrieves passages, and LangGraph drafts, validates, revises up to twice, saves, and resumes the reading.

- **Server prototype** includes 78 cards and 156 upright and reversed meanings, transactional draws, versioned evidence retrieval, LangGraph checkpoints, FastAPI, SSE progress, and React session recovery. The branch records integration tests using all three databases and LiteRT, with FakeLLM for drafting and review. [Implementation and validation](https://github.com/ai-agent-orchestrator/karmic-resonance/blob/feat/tarot-refactor/docs/TAROT_IMPLEMENTATION_STATUS.md) · [Runbook](https://github.com/ai-agent-orchestrator/karmic-resonance/blob/feat/tarot-refactor/docs/TAROT_RUNBOOK.md)
- **Separate card UI branch** has the 78-card shuffle and reveal, progress and report screens, and a mock API for testing the contract. [Card UI implementation](https://github.com/ai-agent-orchestrator/karmic-resonance/tree/feat/tarot-card-ui)

### Remaining development

| Work | Completion criteria |
| --- | --- |
| Integrate server readings with current main | Align the card UI with the API contract and session ownership flow. Verify the confirmed draw, progress, report, reconnection, and resume in the current UI, with regression checks for public Lumi Dilemma and the tarot preview. |
| Validate a real LLM and report quality | Test generation, semantic review, citations, and the rewrite limit with a real model. Compare vector-only retrieval, graph-assisted retrieval, and graph-assisted retrieval with review using fixed questions and draws. Record relevance, missing citations, orientation errors, and latency. |
| Expand the interpretation corpus | Build on the 780 Chroma entries used for the initial integration trial. Add reviewed, source-linked, versioned passages across spread positions, topics, and facets. The original long-term target is 14,640–35,700 total entries, including the existing corpus. |
| Verify deployment and operations | Verify Docker Compose startup and performance on real mobile devices. Before public server release, set up authentication, request and cost limits, retention and deletion, and process recovery. |

[Original three-database and LangGraph design](TAROT_3DB_LANGGRAPH_PLAN.md) · [Implementation handoff](CLAUDE_TAROT_IMPLEMENTATION.md)
