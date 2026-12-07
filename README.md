# Karmic Resonance

**한국어** · [English](README.en.md)

[![Karmic Resonance 16초 애니메이션. 은둔자의 등불, 탑, 별빛](docs/teaser/Karmic-Resonance-First-Journey.gif)](https://ai-agent-orchestrator.github.io/karmic-resonance/)

[공개 사이트](https://ai-agent-orchestrator.github.io/karmic-resonance/) · [Lumi Dilemma에서 고민 탐색하기](https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma) · [타로 카드 3장 뽑기](https://ai-agent-orchestrator.github.io/karmic-resonance/tarot/?lang=ko)

Karmic Resonance는 MBTI·별자리·타로를 소재로 일상의 고민을 돌아보고 작은 행동을 찾아보는 프로젝트입니다. 같은 소재를 활용해 관계를 찾는 Neo4j, 세션과 뽑기를 기록하는 PostgreSQL, 관련 해설을 검색하는 Chroma의 스키마와 역할을 실습합니다.

## 지금 체험할 수 있는 기능

- **Lumi Dilemma**에서 MBTI와 별자리를 고르고 일상의 고민을 입력하면, 600개의 해설과 사례에서 관련 근거를 찾아 연결 경로와 작은 행동을 보여줍니다. React 앱은 공개 Neo4j 스냅샷과 Google LiteRT-LM 임베딩 검색을 브라우저에서 실행합니다. 질문은 기기에 남으며 첫 검색에는 약 165MB 모델을 내려받습니다. 최신 Chrome 또는 Edge가 필요합니다. [실행·빌드 안내](docs/STATIC_REACT_RAG.md) · [데이터와 출처](docs/INTERPRETATION_CORPUS.md)
- **타로 미리보기**에서는 메이저 아르카나 22장 중 3장을 뽑고 정·역방향의 짧은 성찰 문구를 읽을 수 있습니다. 뽑기와 해설은 브라우저에서 처리됩니다. [메이저 22장](docs/TAROT_MAJOR_ARCANA_GALLERY.md) · [완드 14장](docs/TAROT_WANDS_GALLERY.md) · [컵 14장](docs/TAROT_CUPS_GALLERY.md) · [소드 14장](docs/TAROT_SWORDS_GALLERY.md) · [펜타클 14장](docs/TAROT_PENTACLES_GALLERY.md)
- **로컬 Neo4j 실습**에서는 MBTI와 12별자리가 어떤 공통 성향으로 연결되는지 조회할 수 있습니다. [로컬 설치·검증](mbti_lab/README.md) · [별자리 그래프 실습](docs/ASTROLOGY_LAB.md)
- **30초 티저**는 별도로 볼 수 있습니다. [영문 영상](docs/teaser/Karmic-Resonance-30s-EN.mp4)

## 서버 리딩 개발 현황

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

[원래 3DB·LangGraph 설계](docs/TAROT_3DB_LANGGRAPH_PLAN.md) · [구현 인계서](docs/CLAUDE_TAROT_IMPLEMENTATION.md)
