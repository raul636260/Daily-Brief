# DailyBrief

Mobile-first public-facing current-affairs learning prototype for balanced UPSC and KAS preparation.

## Deploy
This is a static website. Import this repository into Vercel and set:
- Framework preset: Other
- Build command: leave blank
- Output directory: .
- Root directory: /

No environment variables are required for this frontend prototype.

## Local preview
Run `python -m http.server 8000` from this directory and open `http://localhost:8000`.

## Included in this MVP
- iPhone-first responsive layout with desktop support
- Light and dark themes
- News-topic category filters and search
- Article explainer view
- Local saved stories (stored in this browser)
- Archive section and multiple-choice quiz
- PWA manifest, service worker and app icon

## Content and functionality status
The included stories are evergreen educational learning notes, not live news reports. This version does not yet ingest RSS/news feeds, verify current reporting, generate AI summaries, provide user accounts, or sync saved items between devices. These are planned for the next milestone.

Before public launch, add a backend news pipeline with trusted source URLs, original publication timestamps, deduplication, provenance, syllabus tags and editorial review. Keep all API keys server-side.
