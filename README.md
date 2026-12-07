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

Use a current Chrome or Edge browser; the first real search downloads a model. The repository also includes an opt-in local server reading.

## Tarot + three databases + LangGraph (initial trial design)

**The public site offers Lumi Dilemma and a browser-based three-card preview.** The optional local server reading covers **78 cards and 156 upright and reversed meanings** with PostgreSQL, Neo4j, Chroma, and LangGraph.

| Component | Data and responsibility |
| --- | --- |
| **PostgreSQL** | Profile snapshots, questions, sessions and draw history, three-card positions and orientations, execution status and reports. PostgreSQL-backed LangGraph checkpoints resume the same session after interruption. |
| **Neo4j** | MBTI, zodiac signs, cards, elements, symbols, and source-backed editorial rules. Bounded 2–3-hop queries return interpretation keywords and evidence paths. |
| **Chroma** | Original interpretation texts and embeddings by orientation and context. Search with the question and graph keywords while filtering by drawn card, orientation, and dataset edition. |
| **LangGraph** | Load confirmed draws → graph lookup → semantic retrieval → draft → validation → save, with bounded rewrites and resume. |
| **React + FastAPI** | Sequential card reveal, session APIs, and progress events. The server confirms the draw and the UI reveals those same three cards. |

### Development status and next steps

- **Built** · The opt-in server preserves the same three cards through reconnect and resume. A versioned PostgreSQL evidence ledger checks 780 source passages against Chroma and records verified source locations and hashes in reports.
- **Verified locally** · The latest Lumi Dilemma and tarot preview work without server calls. The server reading completed an interrupted and resumed browser session using the test backend.
- **Next** · Run the integrated flow with live databases and a real LLM, evaluate report quality, expand the reviewed corpus, and verify deployment, mobile performance, and data retention.

[Detailed development and validation](docs/TAROT_ADDITIONAL_DEVELOPMENT.md) · [Local reading setup](docs/TAROT_RUNBOOK.md)
