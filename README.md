# DailyBrief

Mobile-first current-affairs reading and revision companion for UPSC and KAS preparation.

## Deploy
This is a static-first website with one serverless news endpoint. Import the repository into Vercel and use:
- Framework preset: Other
- Build command: leave blank
- Output directory: .
- Root directory: /

No environment variables or npm dependencies are required for the current version.

## Current features
- iPhone-first responsive interface with desktop support
- PWA install support, app icon and offline app shell
- Light and dark themes
- Live RSS-powered current-affairs feed
- Manual refresh button and last-updated/source availability status
- Automatic UPSC/KAS relevance scoring and priority labels (High, Medium, Standard)
- Suggested syllabus connections across GS-I, GS-II, GS-III, GS-IV and Karnataka-focused KAS topics
- Separate For UPSC/KAS relevance and Latest feed sorting
- Learn library with structured concept and Karnataka-focused notes
- Ask tab (Doubt Desk) that finds relevant material in the built-in learning library and current feed, stores questions locally, and tracks resolved/open doubts
- Refined responsive UI with refreshed cards, typography, spacing, colours and six-tab bottom navigation
- Flashcards with Again/Good/Easy ratings and spaced review scheduling
- Prelims practice with explanations and locally recorded accuracy
- Mains answer-writing prompts with saved local drafts and word counts
- Progress dashboard for lessons studied, flashcard reviews, quiz accuracy, Mains drafts, study days and syllabus coverage
- Category filters for National, Karnataka, International, Economy, Environment, Science & Tech and Agriculture
- Search across current stories and background notes
- Publisher, publication date and source link on each live story
- Short RSS excerpts with links to the publisher's original report
- Local saved stories, archive and multiple-choice quiz

## News sources
The API at `/api/news` attaches transparent heuristic exam-priority scores based on headline/excerpt keyword matches, topic categories and publisher feed. Scores are guidance, not editorial judgments or a guarantee of exam importance. Readers can switch to Latest sorting at any time.

The API fetches RSS feeds from the Press Information Bureau and The Hindu section feeds for India, Karnataka, Bengaluru, world affairs, economy, environment, science and agriculture. It deduplicates stories, keeps recent items, labels categories and returns the original publisher links.

Feed availability and story counts can vary by publisher. If one source is temporarily unavailable, the endpoint returns stories from the remaining sources and reports partial availability.

## Content and functionality boundaries
The feed displays publisher headlines and short RSS excerpts; it does not reproduce complete articles or yet generate AI explainers. Always open the linked source for full reporting and verify important facts against original government documents or official notifications. The Ask, Learn, Revise, Practice and Progress sections use browser local storage. The Ask tab is a local retrieval experience over available lessons and feed excerpts, not a generative AI tutor. Flashcard schedules, Mains drafts, quiz statistics, saved stories and syllabus checkmarks stay on the current device/browser and are not yet synced across devices or accounts. Prelims questions are a small starter set; Mains drafts are not AI-evaluated in this version.

## Local preview
Run `python -m http.server 8000` from this directory and open `http://localhost:8000`. The live news endpoint requires deployment on Vercel.
