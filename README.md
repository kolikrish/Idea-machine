# Idea Machine — Song & Film YouTube Release Kit

**Idea Machine** is an AI-powered YouTube packaging studio built for musicians, filmmakers, and creators. Given any **song or film concept** (plus optional lyrics, synopsis, or script notes), it uses the **Google Gemini API** (`@google/genai` Interactions API with structured JSON output) to generate a complete, ready-to-publish YouTube Release Kit:

- **5 Ranked YouTube Title Concepts** — across distinct audience angles (Curiosity Hook, Emotional/Mood, Search/SEO, Cinematic/Story, Minimalist) with live character counters (`Fits mobile` vs `May truncate`).
- **Copy-Ready & Editable YouTube Description** — structured with an above-the-fold hook, story/context body, and creator credit placeholders.
- **Hashtags & YouTube Studio Tags** — 8–12 curated `#hashtags` (highlighting the top 3 featured above YouTube titles) plus comma-ready Studio keyword tags.
- **SEO Chapters Toggle** — optionally includes timestamp chapters, a suggested pinned comment CTA, and a thumbnail hook line.
- **Live YouTube Preview** — interactive Watch Card preview that updates as you click between generated title options.
- **Quick Refine & Iterate** — refine any generated kit with 1-click chips or custom follow-up prompts.
- **Multi-Channel Share & Export** — share directly via **Email**, **WhatsApp**, **Telegram**, **X (Twitter)**, native system share, Markdown (`.md`) download, or clipboard copy.

---

## Features & Routes

- `/` — **Studio Home:** Prompt composer with `Attach` (paste notes or upload `.txt` / `.md` / `.srt` / `.lrc`), `Auto / Song / Film` selector, `Writing Styles`, `SEO Chapters` toggle, and starter examples.
- `/kit/:id` — **Release Kit Workspace:** Full 2-column kit editor, live YouTube preview, refine panel, save/star, regenerate, and share actions.
- `/recent` — **Recent Ideas (`Ctrl/Cmd + K`):** Searchable history of past generated kits persisted in `localStorage`.
- `/saved` — **Saved Kits:** Bookmarked release kits.
- `/songs` & `/films` — **Song Releases & Film Studio:** Filtered views for music vs. film/video kits with quick composer mode switching.
- **Responsive Design:** Collapsible sidebar rail on desktop (`64px` / `228px`) and slide-over drawer navigation on mobile.
- **Resilient Gemini Fallback:** Automatically cascades across current Gemini models (`gemini-4-hydrogen`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-4-neon`) on transient `503` / `429` spikes.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Routing:** `react-router-dom`
- **AI SDK:** `@google/genai` (Google Gemini Interactions API with JSON Schema `response_format`)
- **Icons & Tooling:** `lucide-react`, `oxlint`

---

## Project Structure

```text
src/
├── assets/font/         # Display & UI fonts
├── components/          # PromptComposer, ReleaseKitView, SidebarRail, TopHeader, ShareModal, etc.
├── data/                # Writing styles & starter prompt presets
├── pages/               # HomePage, KitDetailPage, RecentIdeasPage, SavedKitsPage, MediaStudioPage
├── services/            # aiService.ts (Gemini integration) & storageService.ts (localStorage)
├── types/               # TypeScript domain types
└── utils/               # Share & Markdown kit formatters
```

---

## How to Run Locally

### 1. Prerequisites
- **Node.js** (v18 or newer) and **npm**
- A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root (already ignored by `.gitignore`) and add your Gemini API key:

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

### 4. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 5. Build & Lint
```bash
npm run build   # Type-check with tsc -b and build production bundle with Vite
npm run lint    # Run Oxlint checks
```
