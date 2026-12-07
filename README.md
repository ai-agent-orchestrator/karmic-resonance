**English** · [한국어](README.ko.md)

<p align="center">
  <a href="docs/teaser/Karmic-Resonance-30s-EN.mp4"><img src="docs/teaser/Karmic-Resonance-30s-EN.gif" alt="Karmic Resonance" width="960"></a>
</p>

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

**Card galleries:** [Major Arcana · 22](docs/TAROT_MAJOR_ARCANA_GALLERY.md) · [Wands · 14](docs/TAROT_WANDS_GALLERY.md) · [Cups · 14](docs/TAROT_CUPS_GALLERY.md) · [Swords · 14](docs/TAROT_SWORDS_GALLERY.md) · [Pentacles · 14](docs/TAROT_PENTACLES_GALLERY.md)

22 Major Arcana fronts, a shared back, and four 14-card Minor Arcana sheets uploaded. The separate card UI branch also includes individual Minor Arcana files.

**Reflection → change → renewal.** Seven custom Lumi cards and a shared orchestration-themed back. A preview of the tarot card draw. **[Draw three cards and see your reading](https://ai-agent-orchestrator.github.io/karmic-resonance/tarot/?lang=en)**

# Karmic Resonance

**A database schema practice project using Neo4j + PostgreSQL + Chroma.** Model MBTI, horoscopes, and tarot readings in the database suited to each responsibility: graph relationships, relational profiles and reading sessions, and interpretation texts with vector embeddings.

<a href="https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma"><img src="frontend/public/celestial/lumi-golden.webp" alt="Golden Lumi character" width="240"></a>

## Serverless · Google LiteRT-LM explained

**1. Implementation in progress — improving browser search from the current public Beta.**

The current Beta is a static React app for exploring 600 MBTI and zodiac interpretations and scenarios. It uses a public snapshot built in Neo4j and Google LiteRT-LM embedding search in the browser. Lumi is a small guide character.

**[Open Lumi Dilemma](https://ai-agent-orchestrator.github.io/karmic-resonance/#lumi-dilemma)** · [Run and build instructions](docs/STATIC_REACT_RAG.md) · [Corpus and sources](docs/INTERPRETATION_CORPUS.md) · [Previous version v1](https://github.com/ai-agent-orchestrator/karmic-resonance/tree/v1)

Use a current Chrome or Edge browser; the first real search downloads a model. Server reading is being developed on a separate branch.

## Tarot + three databases + LangGraph (initial trial design)

**The public Beta offers a browser-based three-card tarot preview and Lumi Dilemma.** A separate prototype branch has PostgreSQL, Neo4j, Chroma, and LangGraph and has been tested with real databases and a mock LLM. Integration with the current public app and real-LLM validation remain. Extend the MBTI and horoscope model with **78 tarot cards × upright/reversed = 156 meanings**, separating relationships, interpretations, and sessions.

| Component | Data and responsibility |
| --- | --- |
| **PostgreSQL** | Profile snapshots, questions, sessions and draw history, three-card positions and orientations, execution status and reports. PostgreSQL-backed LangGraph checkpoints resume the same session after interruption. |
| **Neo4j** | MBTI, zodiac signs, cards, elements, symbols, and source-backed editorial rules. Bounded 2–3-hop queries return interpretation keywords and evidence paths. |
| **Chroma** | Original interpretation texts and embeddings by orientation and context. Search with the question and graph keywords while filtering by drawn card, orientation, and dataset edition. |
| **LangGraph** | Load confirmed draws → graph lookup → semantic retrieval → draft → validation → save, with bounded rewrites and resume. |
| **React + FastAPI** | Card shuffle/flip presentation, session APIs, and progress events. The server confirms the draw and the UI reveals those same three cards. |

### Remaining development

| Work | Completion criteria |
| --- | --- |
| Verify the integrated reading with live services | The current UI and opt-in server reading were exercised together with a test backend. Repeat the draw, report, reconnect, and resume checks with the configured PostgreSQL, Neo4j, Chroma, and real model. |
| Validate a real LLM and report quality | Test generation, semantic review, citations, and the rewrite limit with a real model. Compare vector-only retrieval, graph-assisted retrieval, and graph-assisted retrieval with review using fixed questions and draws. Record relevance, missing citations, orientation errors, and latency. |
| Expand the interpretation corpus | Build on the 780 Chroma entries used for the initial integration trial. Add reviewed, source-linked, versioned passages across spread positions, topics, and facets. The original long-term target is 14,640–35,700 total entries, including the existing corpus. |
| Verify deployment and operations | Verify Docker Compose startup and performance on real mobile devices. Before public server release, set up authentication, request and cost limits, retention and deletion, and process recovery. |

[Development plan and branch validation notes](docs/TAROT_ADDITIONAL_DEVELOPMENT.md) · [Local reading setup](docs/TAROT_RUNBOOK.md)

PostgreSQL stores the confirmed draw and question. LangGraph uses Neo4j evidence paths and Chroma passages to draft and validate the report, then resumes the same session if interrupted.

[Detailed trial design](docs/TAROT_3DB_LANGGRAPH_PLAN.md) · [Local Neo4j lab](mbti_lab/README.md)
