# Karmic Resonance

[한국어](README.md) · **English**

[![Karmic Resonance 16-second animation. The Hermit's lantern, the Tower, and starlight](docs/teaser/Karmic-Resonance-First-Journey.gif)](https://ai-agent-orchestrator.github.io/karmic-resonance/)

[Live site](https://ai-agent-orchestrator.github.io/karmic-resonance/) · [Explore a question with Lumi Dilemma](https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma) · [Draw three tarot cards in English](https://ai-agent-orchestrator.github.io/karmic-resonance/tarot/?lang=en)

Karmic Resonance uses MBTI, zodiac signs, and tarot as prompts to reflect on everyday choices and find one small action. It also serves as a database design lab. Neo4j connects symbols and traits, PostgreSQL records sessions and confirmed draws, and Chroma retrieves relevant passages.

## Available now

- **Lumi Dilemma** lets you choose an MBTI type and zodiac sign, enter a question, and explore related passages, graph connections, and a small action. The React app searches 600 interpretations and scenarios using a public Neo4j snapshot and Google LiteRT-LM embeddings in the browser. Questions stay on your device. The first search downloads a model of about 165 MB and requires a recent version of Chrome or Edge. [Run and build guide](docs/STATIC_REACT_RAG.md) · [Corpus and sources](docs/INTERPRETATION_CORPUS.md)
- **Tarot preview** draws three cards from the 22 Major Arcana and shows short reflection prompts for upright or reversed cards. The draw and prompts run in the browser. [22 Major Arcana](docs/TAROT_MAJOR_ARCANA_GALLERY.md) · [14 Wands](docs/TAROT_WANDS_GALLERY.md) · [14 Cups](docs/TAROT_CUPS_GALLERY.md) · [14 Swords](docs/TAROT_SWORDS_GALLERY.md) · [14 Pentacles](docs/TAROT_PENTACLES_GALLERY.md)
- **Local Neo4j lab** lets you query the shared traits connecting MBTI types and 12 zodiac signs. [Local setup and checks](mbti_lab/README.md) · [Zodiac graph lab](docs/ASTROLOGY_LAB.md)
- **30-second teaser** is also available. [English video](docs/teaser/Karmic-Resonance-30s-EN.mp4)

## Server reading status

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

[Original three-database and LangGraph design](docs/TAROT_3DB_LANGGRAPH_PLAN.md) · [Implementation handoff](docs/CLAUDE_TAROT_IMPLEMENTATION.md)
