# LingoFlow — AI-Powered Language Translation Tool

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-New_York-black)](https://ui.shadcn.com/)
[![Azure](https://img.shields.io/badge/Azure_Translator-API-0078d4?logo=microsoftazure)](https://azure.microsoft.com/en-us/services/cognitive-services/translator/)

**Break language barriers instantly.** LingoFlow is a polished, production-style web application that translates text between 70+ languages using Microsoft Azure Translator and an AI-powered fallback engine — built as a CodeAlpha AI Internship project.

[Features](#features) · [Screenshots](#screenshots) · [Quick Start](#quick-start) · [API Setup](./API_SETUP.md) · [Full Installation Guide](./INSTALLATION.md) · [Project Overview](./PROJECT_OVERVIEW.md)

</div>

---

## The Problem

Language is the single largest barrier to information access worldwide. Over 7,000 languages are spoken globally, and the vast majority of online content exists in just a handful of them. Casual users, students, and professionals frequently encounter text they cannot read — and existing translation tools are either buried inside browser menus, overloaded with ads, or require paid subscriptions for basic use.

There is a need for a **clean, fast, and accessible** translation tool that works the moment you open it, supports a wide range of languages, and gives users helpful features like pronunciation (text-to-speech), history tracking, and clipboard support — all without friction.

## The Objective

Build a complete, professional-grade language translation web application that:

- Translates text accurately between **70+ languages** using a real translation API
- Works **out of the box** with zero mandatory API key configuration (AI fallback engine)
- Provides a **polished, responsive UI** that feels like a finished product, not a prototype
- Includes **practical utilities** — copy, speak, swap, history, search — that make translation genuinely useful
- Follows **production-level code standards** — TypeScript, proper error handling, input validation, accessible markup
- Serves as a **strong internship submission** demonstrating full-stack competency

---

## Features

### Core Translation

| Feature | Description |
|---------|-------------|
| Multi-language translation | Translate between 70+ languages including CJK, RTL, and Indic scripts |
| Dual translation engine | Microsoft Azure Translator (primary) with automatic AI fallback |
| Auto-detect source language | Set source to "Auto Detect" and the engine identifies the language |
| Swap languages | One-click swap of source ↔ target languages along with their text |
| Same-language guard | If source and target match, the original text is returned immediately |

### User Experience

| Feature | Description |
|---------|-------------|
| Copy to clipboard | One-click copy with a visual checkmark and toast confirmation |
| Text-to-speech | Listen to the translated text using the browser's Web Speech API |
| Translation history | Last 20 translations stored in React state, loadable with one click |
| Language search | Filter through 70+ languages by name, native name, or code |
| Keyboard shortcut | Press `Ctrl + Enter` to translate without touching the mouse |
| Clear & Reset | Clear text fields only, or reset everything to defaults |
| Character & word count | Real-time counters for both source and translated text |
| Near-limit warning | Visual alert when source text approaches the 5,000-character cap |

### Interface & Accessibility

| Feature | Description |
|---------|-------------|
| Responsive layout | Optimized for desktop (side-by-side panels) and mobile (stacked) |
| Loading states | Spinner animation with disabled controls during API calls |
| Toast notifications | Success and error feedback for every user action |
| ARIA labels | All interactive elements have descriptive `aria-label` attributes |
| Keyboard navigation | Full tab order, focus-visible rings, semantic HTML structure |
| Detected language badge | When auto-detect is used, the detected language appears as a badge |
| Swap button tooltip | Explains why swap is disabled when source is set to "Auto Detect" |

---

## Screenshots

> Replace the placeholders below with actual screenshots after running the project.

### Desktop — Empty State

![Desktop Empty State](./screenshots/desktop-empty-state.png)
*The app on first load. Source set to Auto Detect, target defaults to Spanish. Clean two-panel layout with language selectors above.*

### Desktop — Translation in Progress

![Desktop Translation](./screenshots/desktop-translation.png)
*After clicking Translate. The output panel shows a loading spinner while the API processes the request.*

### Desktop — Completed Translation

![Desktop Result](./screenshots/desktop-result.png)
*Translation result displayed in the output panel. Copy and Speak buttons appear. The "Detected: English" badge shows when auto-detect was used.*

### Desktop — History Panel

![Desktop History](./screenshots/desktop-history.png)
*The history panel open, showing recent translations. Each entry is clickable to reload that translation pair.*

### Mobile — Full View

![Mobile View](./screenshots/mobile-view.png)
*Responsive stacked layout on mobile. All features remain accessible. Touch-friendly button sizes.*

---

## Tech Stack

| Layer | Technology | Why This Choice |
|-------|-----------|----------------|
| **Framework** | Next.js 16 (App Router) | Server-side rendering, API routes, file-based routing |
| **Language** | TypeScript 5 | Type safety, better IDE support, fewer runtime bugs |
| **Styling** | Tailwind CSS 4 | Utility-first, consistent design tokens, no CSS file bloat |
| **UI Components** | shadcn/ui (New York) | Accessible Radix primitives, composable, professionally designed |
| **Translation API** | Microsoft Azure Translator v3 | Industry-grade accuracy, 70+ languages, 2M chars/month free |
| **Fallback Engine** | z-ai-web-dev-sdk (LLM) | Works without API key, provides translation when Azure is unavailable |
| **Text-to-Speech** | Browser Web Speech API | Zero dependencies, native browser support, no external service needed |
| **Icons** | Lucide React | Tree-shakeable, consistent stroke width, MIT licensed |
| **State Management** | React Hooks | No external library needed — `useState`, `useCallback`, `useRef` |
| **Notifications** | shadcn/ui Toast | Built on Radix, accessible, customizable |

---

## System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        BROWSER                               │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │              React Frontend (page.tsx)                │    │
│  │                                                      │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐ │    │
│  │  │ Source Text  │  │ Language    │  │ Web Speech   │ │    │
│  │  │ Input Area   │  │ Selectors   │  │ API (TTS)    │ │    │
│  │  └──────┬───────┘  └──────┬──────┘  └──────────────┘ │    │
│  │         │                 │                           │    │
│  │         └────────┬────────┘                           │    │
│  │                  │                                    │    │
│  │         ┌────────▼────────┐                           │    │
│  │         │  fetch POST     │                           │    │
│  │         │  /api/translate │                           │    │
│  │         └────────┬────────┘                           │    │
│  └──────────────────┼───────────────────────────────────┘    │
│                     │                                        │
│              JSON Request/Response                           │
│                     │                                        │
└─────────────────────┼────────────────────────────────────────┘
                      │
┌─────────────────────┼────────────────────────────────────────┐
│              NEXT.JS SERVER (API Routes)                     │
│                     │                                        │
│         ┌───────────▼───────────┐                            │
│         │   POST /api/translate │                            │
│         │                       │                            │
│         │  1. Validate input    │                            │
│         │  2. Check same-lang   │                            │
│         │  3. Route to engine   │                            │
│         └───────┬───────┬───────┘                            │
│                 │       │                                    │
│     ┌───────────▼──┐  ┌─▼──────────────┐                    │
│     │  Azure       │  │  LLM Fallback  │                    │
│     │  Translator  │  │  (z-ai-sdk)    │                    │
│     │  (primary)   │  │  (automatic)   │                    │
│     └──────┬───────┘  └──────┬─────────┘                    │
│            │                 │                               │
│            │   On failure    │                               │
│            └────────┬────────┘                               │
│                     │                                        │
│         ┌───────────▼───────────┐                            │
│         │  Return JSON response │                            │
│         │  { translatedText,    │                            │
│         │    detectedLanguage,  │                            │
│         │    source }           │                            │
│         └───────────────────────┘                            │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### How Translation Works

1. The user types text, selects languages, and clicks **Translate** (or presses `Ctrl+Enter`)
2. The frontend sends a `POST /api/translate` request with `{ text, sourceLang, targetLang }`
3. The API route validates the input (non-empty, within 5,000-char limit, valid language codes)
4. If source and target are the same, the original text is returned immediately
5. If `AZURE_TRANSLATOR_KEY` is configured in `.env`, the server calls **Microsoft Azure Translator v3**
6. If Azure fails or is not configured, the server falls back to the **LLM engine** (z-ai-web-dev-sdk)
7. The response includes the translated text, an optional detected language code, and the engine source used
8. The frontend displays the result and adds the translation to history

### How Text-to-Speech Works

1. The user clicks the **speaker icon** on the output panel
2. The frontend creates a `SpeechSynthesisUtterance` with the translated text
3. The `lang` property is set to the target language code (e.g., `es`, `fr`, `zh-CN`)
4. The browser's native `window.speechSynthesis.speak()` is called
5. While speaking, the icon changes to a "stop" icon and a "Speaking..." badge appears
6. The user can click again to cancel speech at any time

### Error Handling Approach

| Scenario | Where | Behavior |
|----------|-------|----------|
| Empty text input | Frontend + Backend | Toast: "Please enter some text to translate." / 400 error |
| Text exceeds 5,000 chars | Frontend + Backend | Counter turns red, "Near limit" warning / 400 error |
| Same source and target language | Backend | Returns original text unchanged with `source: "none"` |
| Azure API key missing | Backend | Silently falls back to LLM engine |
| Azure API call fails | Backend | Logs warning, falls back to LLM engine |
| Both engines fail | Backend | Returns 500 with descriptive error message |
| Network request fails | Frontend | Toast: "Translation error: [message]" |
| Copy to clipboard fails | Frontend | Toast: "Could not copy to clipboard." |
| Speech synthesis fails | Frontend | Icon reverts to speaker, speaking state resets |

---

## Quick Start

The fastest way to get LingoFlow running:

```bash
# Clone the repository
git clone https://github.com/your-username/lingoflow-translation-tool.git
cd lingoflow-translation-tool

# Install dependencies
bun install

# Create environment file (works without API keys!)
cp .env.example .env

# Start the development server
bun run dev
```

Open **http://localhost:3000** in your browser. The app works immediately using the AI fallback engine — no API keys required.

> For the full step-by-step guide with troubleshooting, see [INSTALLATION.md](./INSTALLATION.md).

---

## Folder Structure

```
lingoflow-translation-tool/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── translate/
│   │   │   │   └── route.ts          # POST /api/translate — dual-engine translation
│   │   │   └── detect/
│   │   │       └── route.ts          # POST /api/detect — language identification
│   │   │
│   │   ├── globals.css               # Tailwind imports + custom scrollbar, focus rings
│   │   ├── layout.tsx                # Root layout — fonts, metadata, Toaster
│   │   └── page.tsx                  # Main translation page — all UI & logic
│   │
│   ├── components/
│   │   └── ui/                       # shadcn/ui components (Button, Card, Badge, etc.)
│   │
│   ├── hooks/
│   │   ├── use-toast.ts              # Toast notification hook
│   │   └── use-mobile.ts             # Responsive breakpoint hook
│   │
│   └── lib/
│       ├── languages.ts              # 70+ language definitions with codes & native names
│       ├── db.ts                     # Prisma database client
│       └── utils.ts                  # cn() utility for class merging
│
├── prisma/
│   └── schema.prisma                 # Database schema (SQLite)
│
├── public/                           # Static assets (logo, robots.txt)
│
├── .env.example                      # Environment variable template
├── .gitignore                        # Git ignore rules
│
├── API_SETUP.md                      # Azure Translator API configuration guide
├── INSTALLATION.md                   # Detailed installation & troubleshooting
├── PROJECT_OVERVIEW.md               # Architecture & design decisions
├── README.md                         # This file
│
├── package.json                      # Dependencies & scripts
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── postcss.config.mjs                # PostCSS configuration
└── components.json                   # shadcn/ui configuration
```

---

## Environment Variables

All configuration is done through environment variables. Copy `.env.example` to `.env` and fill in values:

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `AZURE_TRANSLATOR_KEY` | No | — | Microsoft Azure Translator API key. If omitted, the AI fallback engine is used. |
| `AZURE_TRANSLATOR_REGION` | No | `eastus` | Azure region for the Translator resource. |
| `AZURE_TRANSLATOR_ENDPOINT` | No | `https://api.cognitive.microsofttranslator.com` | Azure Translator endpoint URL. |
| `DATABASE_URL` | No | `file:./db/custom.db` | Prisma database connection string (SQLite). |

> The app is fully functional without any Azure credentials. The LLM fallback engine handles translation automatically.

---

## API Reference

### `POST /api/translate`

Translate text from a source language to a target language.

**Request:**

```json
{
  "text": "Hello, how are you?",
  "sourceLang": "en",
  "targetLang": "es"
}
```

**Success Response (200):**

```json
{
  "translatedText": "¡Hola, cómo estás?",
  "detectedLanguage": null,
  "source": "llm"
}
```

The `source` field indicates which engine was used: `"azure"` or `"llm"`. When source and target are the same language, `source` is `"none"`.

**Auto-detect Request:**

```json
{
  "text": "Bonjour le monde",
  "sourceLang": "auto",
  "targetLang": "en"
}
```

**Auto-detect Response (200):**

```json
{
  "translatedText": "Hello world",
  "detectedLanguage": "fr",
  "source": "azure"
}
```

When `sourceLang` is `"auto"`, the `detectedLanguage` field contains the ISO code of the detected language.

**Validation Errors (400):**

```json
{ "error": "Text is required and cannot be empty" }
{ "error": "Text exceeds maximum length of 5000 characters" }
{ "error": "Target language is required" }
```

**Server Errors (500):**

```json
{ "error": "Translation failed: Azure Translator API error (401): Access denied" }
```

### `POST /api/detect`

Identify the language of a given text.

**Request:**

```json
{
  "text": "Wie geht es Ihnen?"
}
```

**Response (200):**

```json
{
  "language": "de",
  "score": 0.95
}
```

---

## Supported Languages

70+ languages are supported, including all major world languages and many regional ones:

| Group | Languages |
|-------|----------|
| **European** | English, French, German, Spanish, Italian, Portuguese, Dutch, Russian, Polish, Romanian, Czech, Swedish, Norwegian, Danish, Finnish, Hungarian, Greek, Bulgarian, Croatian, Slovak, Slovenian, Estonian, Latvian, Lithuanian, Ukrainian, Serbian, Albanian, Macedonian, Irish, Welsh, Maltese, Icelandic, Catalan, Bosnian, Georgian, Armenian |
| **Asian** | Chinese (Simplified & Traditional), Japanese, Korean, Hindi, Bengali, Thai, Vietnamese, Indonesian, Malay, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Punjabi, Urdu, Kazakh, Uzbek, Mongolian, Nepali, Sinhala, Burmese, Azerbaijani |
| **Middle Eastern** | Arabic, Hebrew, Persian, Turkish, Kurdish |
| **African** | Swahili, Somali, Zulu, Afrikaans, Amharic, Haitian Creole |
| **Other** | Tagalog |

> Use "Auto Detect" as the source language to let the engine identify the input language automatically.

---

## Future Enhancements

- [ ] **Persistent history** — Store translation history in Prisma/SQLite so it survives page refreshes
- [ ] **Dark mode toggle** — Full light/dark theme switcher using next-themes
- [ ] **Document translation** — Upload .txt, .docx, or .pdf files for bulk translation
- [ ] **Pronunciation guide** — Display phonetic transliteration alongside translations
- [ ] **Favorite translations** — Bookmark frequently used translation pairs
- [ ] **Batch translation** — Translate multiple separate texts in one request
- [ ] **Language popularity ranking** — Surface most-used languages at the top of the dropdown
- [ ] **Offline mode** — Cache recent translations in localStorage for offline access
- [ ] **Share translations** — Generate shareable URLs for specific translations
- [ ] **Browser extension** — Chrome/Firefox extension for in-page translation
- [ ] **Real-time collaborative translation** — WebSocket-powered shared translation sessions
- [ ] **Translation quality score** — Confidence rating displayed for each translation
- [ ] **Rate limiting** — Server-side rate limiting to prevent API abuse

---

## Learning Outcomes

This project demonstrates competency in the following areas:

1. **Full-stack development** — Building both the frontend UI and backend API within a single Next.js application
2. **API integration** — Connecting to a third-party REST API (Microsoft Azure Translator) with proper authentication headers, error handling, and fallback logic
3. **TypeScript proficiency** — Strong typing throughout — interfaces for API bodies, language data, and component state
4. **React patterns** — Functional components, hooks (`useState`, `useCallback`, `useRef`, `useEffect`), memoization, and controlled form inputs
5. **Responsive design** — Mobile-first Tailwind CSS with breakpoint-aware layouts and touch-friendly controls
6. **Accessibility** — Semantic HTML, ARIA attributes, keyboard navigation, focus management
7. **Error handling** — Multi-layer validation (client + server), graceful degradation, user-facing error messages
8. **Browser APIs** — Web Speech API for text-to-speech, Clipboard API for copy functionality
9. **Environment configuration** — Secure secret management with `.env` files and defensive defaults
10. **Professional code quality** — Clean folder structure, consistent naming, ESLint compliance, no placeholder code

---

## Contribution Note

This project was built as part of the **CodeAlpha AI/ML Internship Program**. While it is primarily an internship submission, suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Please ensure all contributions maintain the existing code style (TypeScript, Tailwind, shadcn/ui conventions) and include appropriate error handling.

---

## License

This project is created for educational purposes as part of the CodeAlpha AI Internship program. It is intended to demonstrate full-stack web development skills and is not licensed for commercial distribution.

---

<div align="center">

**Built for CodeAlpha AI Internship**

LingoFlow — because language should never be a barrier.

</div>
