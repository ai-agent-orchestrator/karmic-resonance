[English](README.md) · **한국어**

<p align="center">
  <a href="docs/teaser/Karmic-Resonance-30s-EN.mp4"><img src="docs/teaser/Karmic-Resonance-30s-EN.gif" alt="Karmic Resonance" width="960"></a>
</p>

**[카드 3장 뽑고 결과 보기](https://ai-agent-orchestrator.github.io/karmic-resonance/tarot/)**

<table>
  <tr>
    <td align="center"><img src="docs/images/tarot/designed/hermit.svg" alt="The Hermit — Lumi and golden gears" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/designed/tower.svg" alt="The Tower — Lumi and golden gears" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/designed/star.svg" alt="The Star — Lumi and golden gears" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/back.png" alt="Card back — Lumi multi-agent orchestration" width="220" height="330"></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/tarot/designed/hierophant.svg" alt="V The Hierophant — 교황" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/designed/wheel-of-fortune.svg" alt="X Wheel of Fortune — 운명의 수레바퀴" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/designed/devil.svg" alt="XV The Devil — 악마" width="220" height="330"></td>
    <td align="center"><img src="docs/images/tarot/designed/world.svg" alt="XXI The World — 세계" width="220" height="330"></td>
  </tr>
</table>

**카드 갤러리:** [메이저 아르카나 22장](docs/TAROT_MAJOR_ARCANA_GALLERY.md) · [Wands · 완드 14장](docs/TAROT_WANDS_GALLERY.md) · [Cups · 컵 14장](docs/TAROT_CUPS_GALLERY.md) · [Swords · 소드 14장](docs/TAROT_SWORDS_GALLERY.md) · [Pentacles · 펜타클 14장](docs/TAROT_PENTACLES_GALLERY.md)



# Karmic Resonance

**Neo4j + PostgreSQL + Chroma의 DB 스키마를 설계하고 실습하는 프로젝트다.** MBTI·별자리(horoscope)·타로 리딩을 소재로, 관계는 그래프 DB에, 사용자·세션·뽑기 이력은 관계형 DB에, 해설 원문과 임베딩은 벡터 DB에 맞게 저장하고 조회한다.

하나의 리딩을 만들 때 세 DB가 서로 다른 질문에 답하도록 설계한다. **PostgreSQL은 “누가 무엇을 질문했고 어떤 카드를 뽑았는가”**, **Neo4j는 “선택한 MBTI·별자리·카드가 어떤 상징과 성향으로 연결되는가”**, **Chroma는 “그 연결을 설명할 원문 중 지금 질문에 가까운 것은 무엇인가”**를 맡는다. 같은 MBTI·별자리·카드 ID와 자료 판본을 사용해 세 저장소의 결과를 연결한다.

이 과정에서 관계형 스키마의 키·제약·트랜잭션, 그래프의 노드·관계·경로 조회, 벡터 DB의 청크·임베딩·메타데이터 필터를 각각 실습한다. LangGraph는 이 조회와 작성 단계를 이어 주고, React + FastAPI는 사용자 입력부터 진행 상태와 최종 리포트까지 연결한다. 아래 서버 모드의 학습 목표다.

<a href="https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma"><img src="frontend/public/celestial/lumi-golden.webp" alt="황금빛 루미 캐릭터" width="240"></a>

## Serverless · Google LiteRT-LM 설명

**1. 구현중인 단계 — 현재 공개 Beta를 바탕으로 브라우저 검색을 개선한다.**

현재 공개 Beta는 MBTI·별자리 해설·사례 600개를 탐색하는 정적 React 앱이다. Neo4j에서 구축한 공개 스냅샷과 브라우저의 Google LiteRT-LM 임베딩 검색을 사용한다. Lumi는 작은 안내 캐릭터다.

**[Lumi Dilemma에서 고민 탐색하기](https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma)** · [실행·빌드 안내](docs/STATIC_REACT_RAG.md) · [데이터 구성·출처](docs/INTERPRETATION_CORPUS.md) · [이전 버전 v1](https://github.com/ai-agent-orchestrator/karmic-resonance/tree/v1)

최신 Chrome·Edge에서 사용하며 첫 실제 검색에는 모델 다운로드가 필요하다. 저장소에는 별도로 켜서 실행하는 로컬 서버 리딩도 포함된다.

## 타로 + 3DB + LangGraph (1차 시험 설계)

**공개 사이트에서는 Lumi Dilemma와 브라우저 타로 3장 미리보기를 체험할 수 있다.** 선택형 로컬 서버 리딩은 **타로 78장과 정·역방향 의미 156개**를 PostgreSQL·Neo4j·Chroma·LangGraph로 연결한다.

| 구성 요소 | 담당 데이터와 역할 |
| --- | --- |
| **PostgreSQL** | 사용자 프로필 스냅샷, 질문, 세션·뽑기 이력, 3장 배열·방향·위치, 실행 상태·리포트. LangGraph 체크포인트로 중단 후 같은 세션을 재개한다. |
| **Neo4j** | MBTI·별자리·카드·원소·상징과 출처가 있는 편집 규칙. 2~3홉 관계를 조회해 해설에 쓸 키워드와 근거 경로를 반환한다. |
| **Chroma** | 정역방향·상황별 심층 해설 원문과 임베딩. 질문과 그래프 키워드로 검색하되 뽑힌 카드·방향·자료 판본을 필터로 지킨다. |
| **LangGraph** | 확정 뽑기 로드 → 관계 조회 → 의미 검색 → 초안 작성 → 검수 → 결과 저장의 상태 흐름과 제한된 재작성·재개를 제어한다. |
| **React + FastAPI** | 카드 순차 공개와 세션 API·진행 이벤트를 연결한다. 카드 선택 결과는 서버가 확정하고 화면은 동일한 3장을 공개한다. |

### 개발 현황과 다음 단계

- **개발 완료** · 선택형 서버 리딩에서 확정된 카드 3장을 재접속·재개 때 유지한다. PostgreSQL 근거 원장은 원문 780개를 판본별로 보관하고, Chroma 후보를 대조해 검증된 원문 위치와 해시를 리포트에 담는다.
- **로컬 검증** · 최신 Lumi Dilemma와 타로 미리보기는 서버 요청 없이 작동했다. 서버 리딩은 시험용 백엔드를 연결한 브라우저에서 중단 후 같은 카드로 재개했다.
- **다음 개발** · 실제 3DB·LLM 연결과 리포트 품질 평가, 검수된 해설 확장, 배포·모바일·보관 및 삭제 검증이 남아 있다.

[상세 개발 현황과 검증 기록](docs/TAROT_ADDITIONAL_DEVELOPMENT.md) · [로컬 리딩 실행 안내](docs/TAROT_RUNBOOK.md)
