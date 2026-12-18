# Architecture

Idea Machine is a single-page React application. Vite serves the app and bundles the client; there is no application server, API route, or remote database in this repository. The browser talks to Gemini directly and keeps generated kits and preferences in local storage.

## Runtime shape

```text
index.html
  └─ src/main.tsx
       ├─ ThemeProvider
       └─ BrowserRouter
            └─ App
                 ├─ SidebarRail / TopHeader
                 ├─ Routes → pages → shared components
                 ├─ services/aiService.ts → Gemini Interactions API
                 └─ services/storageService.ts → browser localStorage
```

`src/main.tsx` mounts React in `#root`, loads the global stylesheet, and wraps the app with the theme provider and router. `src/App.tsx` is the state and orchestration layer. It owns settings, idea threads, the in-progress composer fields, loading/error state, and modal state. It passes data and callbacks to the route components rather than having each page access storage or the AI service itself.

## Routes and page responsibilities

| Route | Page | Responsibility |
| --- | --- | --- |
| `/` | `HomePage` | Prompt entry, context attachment, generation options, starter examples |
| `/kit/:id` | `KitDetailPage` | Find a thread by route ID and render its release kit workspace |
| `/recent` | `RecentIdeasPage` | Search and browse every generated thread |
| `/saved` | `SavedKitsPage` | Show only starred threads |
| `/songs` | `MediaStudioPage` | Show threads resolved as songs and link to Song composer mode |
| `/films` | `MediaStudioPage` | Show threads resolved as films and link to Film composer mode |

The shared `HistoryView` handles the list UI for recent, saved, and media-filtered collections. `SidebarRail` and `TopHeader` provide navigation and global actions. The kit route renders `ReleaseKitView`, which handles title selection, editing, refine requests, preview, and kit actions. Modals for help, preferences, and sharing are mounted by `App`.

## Generation flow

1. The composer collects a topic, optional attached text, media mode, writing style, and SEO setting. Text attachments are read in the browser; the file input accepts `.txt`, `.md`, `.srt`, and `.lrc`, and the reader keeps at most 3,500 characters.
2. `App.runGeneration` calls `generateYouTubeKit` with these values and current settings. Example cards use the same handler with preset overrides.
3. `aiService.ts` reads `VITE_GEMINI_API_KEY`, constructs a `GoogleGenAI` client, and sends an Interactions request. The system instruction describes the desired writing behavior; the user input includes the topic, context, and (for refinements) the prior titles and refinement instruction.
4. The request uses a JSON schema for detected media type, five title choices, description, hashtags, tags, and optional chapters, pinned comment, and thumbnail hook. The response text is parsed as JSON and normalized before it leaves the service.
5. `App` creates an `IdeaThread`, prepends it to in-memory state, and navigates to `/kit/:id`. A React effect persists the updated thread list.

### Model selection and retry behavior

The model selector is stored as a preference and its selected model is tried first. On transient overload or rate-limit errors, the service waits 1.5 seconds between attempts and checks the fallback order, stopping after three candidate models. It does not retry other classes of errors. The SDK retry count is constrained to avoid multiplying retries with the app’s own fallback attempts. The model options, schema, prompts, response normalization, and error mapping are all in `src/services/aiService.ts`.

Auto mode is a request to Gemini to determine the format. The client also has `inferMediaType`, a keyword-count heuristic, used as the fallback media type when a response does not provide a valid type. The final detected type is stored on the result and used to filter Song and Film collections.

## State and persistence

All app-wide state lives in `App` for the lifetime of the page. The thread array is initialized with `loadThreads()` and saved with `saveThreads()` whenever it changes. Preferences use the same load/save pattern. `storageService.ts` stores JSON under:

- `ideamachine_threads_v1` — generated threads, including the editable description and selected title index
- `ideamachine_settings_v1` — creator display name and selected model

`ThemeProvider` stores `light` or `dark` separately under `theme`, applies the `dark` class to the document root, and falls back to the operating system preference when there is no saved choice. The small inline script in `index.html` applies the saved dark class before React mounts to reduce a theme flash.

This persistence is local to the browser profile. There is no synchronization between browsers or users. Storage read, parse, and quota failures are handled by falling back to defaults or ignoring failed writes.

## Sharing and formatting

`src/utils/kitFormatters.ts` formats threads as share text or Markdown. `ShareModal` uses those formatters for clipboard copy, a downloadable `.md` file, email and social share links, and the Web Share API when the browser supports it. These actions are client-side; the app does not publish content to YouTube or upload files to a sharing service.

## Configuration and build

Vite loads `VITE_GEMINI_API_KEY` from the root `.env` file and exposes it to client code because it uses the `VITE_` prefix. This means a built client can expose the configured key; production deployments that need to keep the key private should put Gemini calls behind a server-side endpoint. No such endpoint is part of this project.

The build command runs `tsc -b` followed by `vite build`. `vite.config.ts` enables the React and Tailwind CSS Vite plugins and maps `@` to `src`. The path alias is also declared in `tsconfig.app.json`.

## Source map

```text
src/
  App.tsx                    State, route composition, and application actions
  main.tsx                   Browser entry point and top-level providers
  components/                Reusable screens, navigation, dialogs, and controls
  context/ThemeContext.ts    Theme context contract
  data/presets.ts            Writing styles and sample ideas
  pages/                     Route-level screens
  services/aiService.ts      Gemini prompt, schema, request, fallback, normalization
  services/storageService.ts Thread and preference localStorage access
  types/idea.ts              Core domain types
  utils/kitFormatters.ts     Share text and Markdown output
```

