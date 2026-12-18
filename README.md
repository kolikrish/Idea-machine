# Idea Machine

Idea Machine turns a song, film, or video concept into a YouTube release kit. Enter a prompt, add lyrics or other notes if useful, and the app asks Google Gemini for title options, a description, hashtags, and Studio tags. You can edit the description, pick a title, refine the kit, save it, and copy or share the result.

## Run it locally

You’ll need Node.js and npm, plus a Gemini API key from [Google AI Studio](https://aistudio.google.com/).

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Then start the app:

```bash
npm run dev
```

Vite prints the local address, usually `http://localhost:5173`. The API key is read by the browser app through Vite’s `VITE_` environment variable support. Don’t use a production key in a publicly accessible client build: this app has no server-side proxy to keep the key secret.

## Using the studio

On Studio Home, enter a topic and choose Auto, Song, or Film. Auto uses a small keyword-based guess as the fallback media type; Gemini also returns its own detected type for the kit. Pick a writing style, and optionally add lyrics, a synopsis, credits, or other context. Context can be pasted or read from a `.txt`, `.md`, `.srt`, or `.lrc` file; uploaded text is capped at 3,500 characters.

The SEO Chapters switch asks Gemini for timestamp chapters, a pinned-comment prompt, and a thumbnail hook in addition to the standard kit. Submit with the arrow button or Enter (Shift+Enter inserts a line break).

The kit page shows five title options, a description, hashtags, Studio tags, and the optional SEO extras. Selecting a title updates the YouTube-style preview. The description is editable in the page. Save a kit with the bookmark button, or use the refine controls to request a new angle or a specific change. Refining replaces the kit content for that saved idea.

Recent Ideas contains generated kits, Saved Kits filters to bookmarked ones, and Song Releases / Film & Video filter by the resolved media type. Use Ctrl+K (Cmd+K on Mac) to open Recent Ideas. Sharing can open email, WhatsApp, Telegram, or X; use the native share sheet where supported, copy the kit text, or download a Markdown file.

## How generation works

`src/App.tsx` owns the current prompt and settings, the list of idea threads, and the handlers that connect pages to services. When a generation starts, `src/services/aiService.ts` builds a system instruction from the media choice, writing style, and SEO setting, then sends the prompt and optional context to Gemini using `@google/genai` Interactions and a JSON schema. The response is parsed and normalized into the app’s `YouTubeKitResult` shape before it is stored as a new thread.

The selected model is tried first. If it fails with a transient overload or rate-limit error (such as 503 or 429), the service waits briefly and tries fallback models, up to three candidates total. Other errors are reported immediately. The model list and fallback order live in `src/services/aiService.ts`.

There is no application server or database. `src/services/storageService.ts` saves threads and preferences in this browser’s `localStorage`; the theme is stored separately under `theme`. Clearing browser storage removes those records. The API key is not stored with a thread. Since the Gemini request comes from the client, the key is included in the client environment and should be treated accordingly.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Prompt composer and starter examples |
| `/kit/:id` | Generated kit, preview, editing, refining, and sharing |
| `/recent` | Searchable history of generated kits |
| `/saved` | Kits marked with the bookmark button |
| `/songs` | Kits whose resolved media type is song |
| `/films` | Kits whose resolved media type is film |

## Project layout

```text
src/
  App.tsx                    App state, routes, and cross-page actions
  main.tsx                   React, theme, and router entry point
  components/                Composer, kit workspace, navigation, dialogs, and UI
  context/                   Theme context
  data/                      Writing styles and starter prompts
  pages/                     Route-level screens
  services/                  Gemini generation and browser storage
  types/                     Media, settings, and release-kit types
  utils/                     Share text and Markdown formatting
```

## Commands

```bash
npm run dev      # Start the Vite development server
npm run build    # Type-check and build the production assets
npm run preview  # Serve the production build locally
npm run lint     # Run Oxlint
```

See [ARCH.md](ARCH.md) for the component boundaries and request flow.
