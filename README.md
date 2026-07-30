# MemoryVerse AI '26 — Digital Evidence Workspace

## Problem

Students accumulate certificates, resumes, internship letters, project reports, and portfolio links across disconnected systems. This makes it difficult to understand their growth story or retrieve evidence when an opportunity appears.

## Solution

MemoryVerse is a hackathon MVP that turns those records into a navigable digital journey: upload evidence, extract local metadata, explore categories and relationships, follow a timeline, and retrieve documents with natural-language-style queries.

## Features

- **AI data ingestion:** validates PDF, DOCX, PNG, JPG, and JPEG files (15 MB max), preserves originals in browser IndexedDB, and shows processing history.
- **Intelligent categorization:** derives category, skills, organization, dates, and text using local rules. The richer extraction screen is clearly marked **Sample AI Output**.
- **Relationship engine:** demonstrates a certificate → skill → project → internship pathway with an interactive sample graph.
- **Digital journey timeline:** filterable chronological milestone view, clearly marked as a prototype preview until live document mapping is connected.
- **Smart retrieval:** searches actual locally extracted metadata and text. The UI is intentionally ready for a future semantic search provider.
- **Document library and details:** browse stored evidence, statuses, metadata, and extracted text.

## Tech stack

React 19, Vite, React Router, IndexedDB, PDF.js, Mammoth, and Tesseract.js.

## Run locally

=======

# Digital Identity System

AI-powered Digital Identity System built for the MemoryVerse AI '26 Hackathon.

## Features

- Document Upload
- AI Categorization
- Relationship Engine
- Digital Journey Timeline
- Smart Search

## Tech Stack

- React
- Node.js
- Express
- MongoDB

## Run

> > > > > > > 088907045f128888925eee2ef0a22fbd1c54aade

```bash
npm install
npm run dev
<<<<<<< HEAD
```

## Quality checks

```bash
npm run lint
npm run build
```

## Prototype scope and transparency

Files are retained locally in the current browser using IndexedDB; there is no server, account system, cloud storage, or external AI call. PDF/DOCX/OCR text extraction and metadata search are real local features. Rule-based categorization is deliberately identified as local extraction. The graph, timeline samples, and showcase categorization are explicitly labelled **Prototype Preview** or **Sample AI Output** and do not claim to be live AI responses.

## Future AI enhancements

- Embedding-based semantic search for queries such as “Show AI projects” and “Latest resume”.
- LLM-assisted structured extraction with provenance and confidence signals.
- Relationship inference across uploaded documents.
- Live timeline generation that links every milestone to its source document.
- # Secure cloud object storage, authentication, sharing, and reviewer-ready export.

# digital-identity-system

AI-powered Digital Identity System for MemoryVerse AI '26 Hackathon
