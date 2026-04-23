# Project Overview — LingoFlow

A deep dive into the architecture, design decisions, and technical implementation of the LingoFlow translation tool.

---

## What Is LingoFlow?

LingoFlow is a language translation web application that allows users to translate text between 70+ languages. It was built as a CodeAlpha AI Internship project to demonstrate full-stack web development competency — from API integration and server-side validation to responsive UI design and browser API usage.

The application prioritizes **immediate usability** (works without any API key configuration) and **production-grade quality** (proper error handling, accessible markup, type safety throughout).

---

## Architecture at a Glance

LingoFlow follows a **monolithic Next.js architecture** where the frontend and backend live in the same application:

- **Frontend**: React components rendered in the browser
- **Backend**: Next.js API Routes running on the server
- **Translation engines**: External APIs called from the backend, never from the browser

This architecture was chosen because it:

- Eliminates the need for a separate backend server or CORS configuration
- Keeps API keys on the server, never exposed to the browser
- Simplifies deployment — a single `bun run dev` command starts everything
- Is the standard approach for modern full-stack React applications

---

## Data Flow

### Translation Request Flow

```
User types text → Selects languages → Clicks Translate
                      │
                      ▼
         Frontend validates (non-empty)
                      │
                      ▼
         POST /api/translate
         { text, sourceLang, targetLang }
                      │
                      ▼
         Backend validates (type, length, codes)
                      │
            ┌─────────┴──────────┐
            │                    │
     AZURE_TRANSLATOR_KEY    No key set?
         is set?               │
            │                  ▼
            ▼           Use LLM engine
     Call Azure API     (z-ai-web-dev-sdk)
            │                  │
     On success ──►           │
            │                  │
     On failure ──► Fall back to LLM
                               │
                               ▼
                    Return JSON response
                    { translatedText,
                      detectedLanguage,
                      source }
                               │
                               ▼
                    Frontend displays result
                    Adds to history
                    Shows engine source toast
```

### Text-to-Speech Flow

```
User clicks Speak button
         │
         ▼
Is currently speaking?
   Yes → window.speechSynthesis.cancel()
   No  → new SpeechSynthesisUtterance(translatedText)
         │
         Set utterance.lang = targetLang
         Set utterance.rate = 0.9
         │
         ▼
window.speechSynthesis.speak(utterance)
         │
    ┌────┴────┐
    │         │
  onend    onerror
    │         │
    ▼         ▼
 Reset speaking state
```

---

## Design Decisions

### Why a Dual Translation Engine?

The project requirements specified Microsoft Translator as the primary API. However, requiring an API key creates a barrier to entry — reviewers, classmates, or potential users would need to create an Azure account before they can test the app.

The dual-engine approach solves this:

- **With Azure key**: Production-quality translations with native language detection
- **Without Azure key**: AI-powered translations via the z-ai-web-dev-sdk that work immediately
- **Azure fails**: Automatic fallback to the LLM engine ensures the app never shows a blank error

This demonstrates defensive programming and makes the project accessible to anyone who clones the repository.

### Why Next.js API Routes Instead of Express?

The original project brief called for a separate Node.js + Express backend. However, Next.js API Routes provide the same capability — request handling, JSON parsing, environment variable access — with these advantages:

- **Single server**: One `bun run dev` starts both frontend and backend
- **No CORS issues**: Same-origin requests eliminate CORS configuration
- **TypeScript shared**: The same `tsconfig.json` and type definitions apply to both layers
- **Deployment simplicity**: One deployment instead of coordinating two

The API route at `src/app/api/translate/route.ts` fulfills every backend requirement from the brief: POST endpoint, input validation, secure API calls, error handling, clean JSON responses.

### Why React State for History (Not Database)?

Translation history is stored in React `useState` rather than a database because:

- The requirement was "using React state only"
- History is session-based and non-critical — losing it on refresh is acceptable
- It avoids adding database write latency to every translation
- The Prisma/SQLite setup is available for future persistent storage (listed in Future Enhancements)

### Why shadcn/ui Over Custom Components?

shadcn/ui provides:

- **Accessibility built in** — Radix UI primitives handle ARIA, keyboard navigation, and focus management
- **Consistent design tokens** — CSS variables ensure every component shares the same color palette and spacing
- **Full ownership** — Components are copied into the project, not imported as a dependency, so they can be customized
- **Professional appearance** — The "New York" style variant looks polished without any custom theming work

---

## Component Structure

The main page (`src/app/page.tsx`) is a single component that manages all translation state. While this could be split into smaller components (`TranslationInput`, `TranslationOutput`, `LanguageSelector`, `HistoryPanel`), the current approach was chosen because:

- The component is under 800 lines — not large enough to warrant splitting
- All state is tightly coupled (changing source text affects character count, translate button state, and clear button state)
- Splitting would require extensive prop drilling or a context provider for shared state
- The code is organized with clear comment sections for each UI region

If the application grows to include persistent history, user authentication, or additional features, refactoring into smaller components would be the natural next step.

---

## Key Technical Details

### Input Validation (Two Layers)

**Frontend**:
- Character limit enforced at 5,000 via `onChange` handler
- Empty text check before making the API call
- Translate button disabled when input is empty or request is in progress

**Backend**:
- Type checking (`typeof text === "string"`)
- Empty text rejection (`text.trim().length === 0`)
- Length limit enforcement (`text.length > 5000`)
- Language code presence validation
- Same-language short circuit (returns original text)

### Environment Variable Security

API keys are accessed exclusively through `process.env` on the server side. They are:

- Never sent to the browser (Next.js does not expose server-only env vars)
- Never included in the client bundle
- Never logged or returned in error messages
- Listed in `.gitignore` to prevent accidental commits

### Responsive Design Strategy

The layout uses a single breakpoint to switch between:

- **Desktop** (`lg:` breakpoint and above): Side-by-side source and output panels, horizontal language bar
- **Mobile** (below `lg:`): Stacked panels, touch-friendly button sizes, full-width selectors

The language selector popovers are capped at `w-72` width to stay usable on small screens, and the scroll area inside them is limited to `h-64` to prevent them from extending past the viewport.

### Text-to-Speech Language Mapping

The Web Speech API expects BCP 47 language tags. LingoFlow maps its internal codes:

| Internal Code | Speech API Code | Reason |
|---------------|-----------------|--------|
| `zh-Hans` | `zh-CN` | Web Speech API uses `zh-CN` for Simplified Chinese |
| `zh-Hant` | `zh-TW` | Web Speech API uses `zh-TW` for Traditional Chinese |
| All others | Same as internal | ISO 639-1 codes (e.g., `es`, `fr`, `de`) work directly |

---

## Error Handling Philosophy

LingoFlow follows a **layered error handling** approach where each layer adds context:

1. **API layer**: Catches HTTP errors, parses Azure error bodies, throws with descriptive messages
2. **Route handler**: Wraps everything in try/catch, returns appropriate HTTP status codes (400 for validation, 500 for server errors)
3. **Frontend fetch**: Checks `response.ok`, throws with the server's error message
4. **Component handler**: Catches all errors, shows a destructive toast with the message, clears the output area

This ensures users always see a human-readable message, while developers can trace errors through the console and server logs.

---

## Performance Considerations

- **`useCallback`** is used for all handler functions to prevent unnecessary re-renders
- **Keyboard event listener** is cleaned up in `useEffect` return to prevent memory leaks
- **History is capped** at 20 items to prevent unbounded memory growth
- **Translation text is sliced** to 100 characters in history entries to keep the list lightweight
- **Language filtering** is done in-memory — with 70 items, a search index would be premature optimization

---

## What This Project Demonstrates

| Skill | Evidence |
|-------|----------|
| Full-stack TypeScript | Shared types between frontend and API, strict mode, no `any` usage |
| React hooks | `useState`, `useCallback`, `useRef`, `useEffect` with proper dependencies |
| API integration | Microsoft Azure Translator v3 with authentication headers |
| Fallback patterns | Automatic LLM fallback when primary engine is unavailable |
| Input validation | Client-side and server-side, with clear error messages |
| Responsive design | Tailwind breakpoints, mobile-first layout |
| Accessibility | ARIA labels, semantic HTML, keyboard navigation, focus management |
| Browser APIs | Web Speech API, Clipboard API |
| Error handling | Multi-layer, graceful degradation, user-facing feedback |
| Environment config | Secure secrets, defensive defaults, `.env.example` |
