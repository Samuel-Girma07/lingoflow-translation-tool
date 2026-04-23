# LingoFlow — Internship Submission Guide

Everything you need to submit, present, and defend your Language Translation Tool project for the CodeAlpha AI Internship.

---

## 1. GitHub Submission Assets

### Repository Name

```
CodeAlpha_LanguageTranslationTool
```

Follows the `CodeAlpha_ProjectName` convention. Clean, searchable, and immediately tells reviewers what the project is.

### Short Professional Repo Description

```
Full-stack language translation tool supporting 70+ languages with Microsoft Azure Translator API, AI-powered fallback, text-to-speech, translation history, and responsive design. Built with Next.js 16 and TypeScript.
```

### Polished Project Summary (for the top of README)

```
LingoFlow breaks language barriers instantly. It is a production-style web application
that translates text between 70+ languages using a dual-engine approach — Microsoft
Azure Translator as the primary API, with an AI-powered fallback that ensures the app
works even without an API key. Features include auto-detect language identification,
text-to-speech pronunciation, one-click copy, translation history, and a responsive
interface built with Next.js 16, TypeScript, and Tailwind CSS.
```

### Suggested Release Title

```
v1.0.0 — Initial Release: LingoFlow Language Translation Tool
```

### Release Notes

```
## LingoFlow v1.0.0 — Initial Release

A complete, production-style language translation web application built for the
CodeAlpha AI Internship.

### Features
- Translate text between 70+ languages
- Dual translation engine: Microsoft Azure Translator (primary) + AI fallback
- Auto-detect source language with detected-language badge
- Swap source and target languages with one click
- Copy translated text to clipboard with success feedback
- Text-to-speech pronunciation using browser Web Speech API
- Translation history panel (last 20 translations)
- Searchable language dropdowns with native script display
- Character and word counters with near-limit warning
- Keyboard shortcut (Ctrl+Enter) for quick translation
- Responsive layout for desktop and mobile
- Full ARIA accessibility and keyboard navigation
- Server-side input validation and multi-layer error handling
- Secure API key management via environment variables

### Tech Stack
- Next.js 16 (App Router) with TypeScript 5
- Tailwind CSS 4 + shadcn/ui component library
- Microsoft Azure Translator API v3
- z-ai-web-dev-sdk (LLM fallback engine)
- Browser Web Speech API (text-to-speech)
- Lucide React icons

### Getting Started
- Clone, run `bun install`, then `bun run dev`
- Works out of the box — no API key required
- See INSTALLATION.md for the full setup guide
- See API_SETUP.md to configure Microsoft Azure Translator (optional)
```

---

## 2. LinkedIn Content

### Full Professional Post

```
Excited to share my latest project built during my CodeAlpha AI/ML Internship! 🌐

LingoFlow is a full-stack language translation tool that translates text between
70+ languages. Here's what makes it stand out:

🔹 Dual-engine architecture — Microsoft Azure Translator as the primary API,
with an AI-powered fallback so the app works even without an API key
🔹 70+ languages with auto-detection — the engine identifies the input language
automatically and shows a detected-language badge
🔹 Text-to-speech — hear the pronunciation of any translation using the browser's
native speech synthesis
🔹 Practical utilities — one-click copy, language swap, translation history,
searchable language dropdowns, and keyboard shortcuts
🔹 Production-grade code — TypeScript throughout, server-side validation,
multi-layer error handling, accessible markup, and responsive design

Tech stack: Next.js 16 · TypeScript · Tailwind CSS · Azure Translator API

Building this gave me hands-on experience with REST API integration, fallback
patterns, browser APIs (Web Speech, Clipboard), and defensive programming —
skills I'll carry forward into every project.

Check it out on GitHub: [link]

#CodeAlpha #WebDevelopment #FullStack #Translation #NextJS
```

### Shorter Caption Version

```
Built LingoFlow for my CodeAlpha internship — a language translation tool
supporting 70+ languages with Microsoft Azure Translator, AI fallback,
text-to-speech, and a polished responsive UI. Full-stack with Next.js 16
and TypeScript. Proud of the dual-engine architecture that works with or
without an API key. 🔗 [link]

#CodeAlpha #FullStack #NextJS #Translation
```

### 5 Relevant Hashtags

1. `#CodeAlpha`
2. `#FullStackDevelopment`
3. `#NextJS`
4. `#LanguageTranslation`
5. `#TypeScript`

### Confident-but-Not-Exaggerated Version

```
During my CodeAlpha internship, I built LingoFlow — a translation web app
that supports 70+ languages. It uses Microsoft Azure Translator as its
primary engine and falls back to an AI-powered translator when the API
isn't configured, which means it works right out of the box. I focused on
making the UX practical: auto-detect, text-to-speech, copy, swap, and
translation history. The codebase is TypeScript throughout with proper
error handling and accessibility. Always learning, always improving. [link]

#CodeAlpha #WebDev #TypeScript
```

---

## 3. Video Explanation Assets

### 60–90 Second Speaking Script

```
Hi, I'm [your name], and this is LingoFlow — my language translation tool
built for the CodeAlpha AI Internship.

The problem is simple: language barriers make information inaccessible.
Most free translation tools are cluttered with ads or require accounts.
LingoFlow gives you a clean, fast translation experience the moment you
open it.

Let me show you. [DEMO: Type "Good morning, how are you?" in the source
area]

I type my text, select my languages — English to Spanish — and click
Translate. [DEMO: Click Translate, wait for result]

The translation appears instantly. I can copy it with one click, or
listen to the pronunciation. [DEMO: Click Speak button]

LingoFlow supports 70+ languages with auto-detection. If I set the
source to Auto Detect, it identifies the language for me. [DEMO: Show
the Auto Detect badge]

The backend uses Microsoft Azure Translator as the primary engine. If
that's unavailable, it automatically falls back to an AI-powered
translator — so the app always works, even without an API key.

The frontend is built with Next.js 16, TypeScript, and Tailwind CSS.
The backend validates all inputs, handles errors gracefully, and never
exposes API keys to the browser.

That's LingoFlow. Thank you for watching.
```

**Estimated time**: ~75 seconds at natural speaking pace.

---

### 2–3 Minute Detailed Explanation Script

```
Hi, I'm [your name], and today I want to walk you through LingoFlow, my
language translation tool built for the CodeAlpha AI Internship.

[INTRO — 15 seconds]
Language barriers are one of the biggest obstacles to information access
worldwide. I wanted to build something that makes translation as
frictionless as possible — a tool that works the moment you open it,
with no accounts, no ads, and no setup required.

[PROBLEM STATEMENT — 20 seconds]
Most people rely on browser-built translation or ad-heavy websites.
Students encounter foreign-language text they can't read. Professionals
need quick translations without opening multiple tabs. There's a gap
between what's available and what's actually pleasant to use.

[FEATURES — 40 seconds]
LingoFlow fills that gap. Here's what it does.

[DEMO: Point to the interface as you describe each feature]

The interface has two panels — source on the left, output on the right.
I type or paste text here. Above, I select my source and target
languages from a searchable dropdown with 70+ options.

When I click Translate, the text is sent to my backend API, which calls
Microsoft Azure Translator. The result appears here with a badge showing
which engine was used.

I can copy the translation with one click. I can listen to it using the
browser's built-in text-to-speech. I can swap the languages to translate
back. And every translation is saved to a history panel I can revisit.

[DEMO: Show each feature as you mention it — translate, copy, speak,
swap, history]

There's also auto-detect: if I set the source to Auto, the engine
identifies the input language and shows a "Detected: French" badge.

[TECH STACK — 40 seconds]
On the technical side, the app is built with Next.js 16 using the App
Router. The frontend is React with TypeScript. Styling uses Tailwind CSS
and shadcn/ui for accessible, professionally designed components.

The backend is a Next.js API route at POST /api/translate. It validates
all inputs on the server — checking for empty text, character limits,
and valid language codes. Then it calls the Azure Translator API with
proper authentication headers.

Here's the key architectural decision: if Azure is unavailable — either
because the API key isn't configured or the call fails — the server
automatically falls back to an AI-powered translation engine. This means
the app works out of the box with zero API configuration.

API keys are stored in environment variables on the server and are never
sent to the browser.

[ERROR HANDLING — 20 seconds]
Error handling is layered. The frontend validates before sending the
request. The backend validates again. If the primary API fails, the
fallback kicks in silently. If both fail, the user sees a clear error
message — never a blank screen or a cryptic code.

[DEMO — 20 seconds]
Let me do a quick end-to-end demo. [Type "The weather is beautiful
today", select English to French, click Translate, show result, click
Copy, click Speak, open History]

[CLOSING — 10 seconds]
That's LingoFlow — a complete, production-style translation tool built
with modern web technologies. Thank you for your time.
```

**Estimated time**: ~165 seconds (2 min 45 sec) at natural speaking pace.

---

### Demo Flow (What to Click and When)

Use this as your recording storyboard. Each step matches the scripts above.

| Timestamp | Action | What Appears | What You Say |
|-----------|--------|-------------|-------------|
| 0:00 | Show the app loaded with no text | Empty two-panel layout, "Auto Detect" source, "Spanish" target | "This is LingoFlow on first load" |
| 0:05 | Type "Good morning, how are you?" in source | Character count updates to "25/5000 chars, 5 words" | "I type my text in the source area" |
| 0:10 | Click the source language dropdown | Searchable language list with native names | "I can search through 70+ languages" |
| 0:15 | Click the Translate button | Loading spinner appears, then "¡Buenos días, cómo estás?" in output | "Click Translate, and the result appears" |
| 0:20 | Click the Copy icon | Checkmark icon, toast: "Copied!" | "One-click copy with confirmation" |
| 0:25 | Click the Speak icon | Browser reads the Spanish translation, badge says "Speaking..." | "I can listen to the pronunciation" |
| 0:30 | Click the Swap button | Languages swap to Spanish→English, text swaps too | "Swap languages to translate back" |
| 0:35 | Click the History icon in header | History panel opens showing the translation | "Every translation is saved to history" |
| 0:40 | Change source to "Auto Detect" | Globe icon and "AUTO" badge appear | "Auto Detect identifies the language" |
| 0:45 | Type "Bonjour le monde", click Translate | Translation appears with "Detected: French" badge | "It detected this is French" |
| 0:50 | Show the keyboard shortcut hint at bottom | "Ctrl + Enter to translate quickly" | "There's also a keyboard shortcut" |

---

## 4. Submission Checklist

### GitHub Repository Checklist

- [ ] Repository name follows `CodeAlpha_ProjectName` convention
- [ ] Repository description is set (Settings → General → Description)
- [ ] 5 topics/tags added (Settings → General → Topics)
- [ ] README.md is the first file visible on the repo page
- [ ] README has badges at the top (Next.js, TypeScript, Tailwind, etc.)
- [ ] README has a clear project summary in the first 5 lines
- [ ] Screenshots section exists (even with placeholder images)
- [ ] `.gitignore` is present and includes `.env`, `node_modules`, `.next`
- [ ] `.env.example` is present (never commit `.env`)
- [ ] No API keys, passwords, or secrets in any committed file
- [ ] No `console.log` debugging statements left in the code
- [ ] No `TODO` or `FIXME` comments left unresolved
- [ ] Repository has a clean commit history (or a single well-described commit)
- [ ] `package.json` has a meaningful description field
- [ ] License section or file is present
- [ ] `API_SETUP.md` and `INSTALLATION.md` are present and accurate

### Code Cleanup Checklist

- [ ] ESLint passes with zero errors (`bun run lint`)
- [ ] No TypeScript `any` types without justification
- [ ] All functions have descriptive names (not `func1`, `handleClick2`)
- [ ] No commented-out code blocks
- [ ] No placeholder text like "Lorem ipsum" or "Coming soon" in the UI
- [ ] All imports are used (no unused imports)
- [ ] Consistent code formatting (indentation, spacing, semicolons)
- [ ] Error boundaries or try/catch blocks on all async operations
- [ ] Loading states on every user-initiated async action
- [ ] All interactive elements have `aria-label` attributes
- [ ] `useCallback` used for handlers passed to child components or effects
- [ ] `useEffect` cleanup functions are present where needed
- [ ] Character limits enforced on both frontend and backend
- [ ] API returns proper HTTP status codes (200, 400, 500)

### README Checklist

- [ ] Project title and one-line description visible without scrolling
- [ ] Problem statement explains why this project exists
- [ ] Objective is specific and measurable
- [ ] Features listed with descriptions (not just names)
- [ ] Tech stack table with technology choices and rationale
- [ ] System architecture diagram or explanation
- [ ] How translation works (step-by-step data flow)
- [ ] How text-to-speech works
- [ ] Error handling approach documented
- [ ] Quick Start section (4 commands or fewer)
- [ ] Complete folder structure
- [ ] Environment variables table with required/optional flags
- [ ] API reference with request and response examples
- [ ] Supported languages mentioned
- [ ] Future enhancements listed as checkboxes
- [ ] Learning outcomes section
- [ ] Contribution guidelines
- [ ] Author and license sections
- [ ] No broken markdown links or images

### Demo Video Checklist

- [ ] Video is between 60 seconds and 3 minutes
- [ ] Face visible (or screen recording with clear voiceover)
- [ ] Audio is clear — no background noise, no music
- [ ] Introduction states your name and the project
- [ ] Problem statement explained in plain language
- [ ] Features demonstrated by clicking, not just described
- [ ] Translation is shown end-to-end (type → translate → result)
- [ ] At least 3 features demonstrated: copy, speak, swap, or history
- [ ] Auto-detect demonstrated with a non-English input
- [ ] Tech stack mentioned (not just listed — explain briefly why)
- [ ] Error handling mentioned or demonstrated
- [ ] Closing is confident and brief
- [ ] Video title includes project name and "CodeAlpha"
- [ ] Video description includes GitHub link and tech stack
- [ ] Video uploaded to YouTube or Google Drive with proper permissions

### Final Submission Form Checklist

- [ ] GitHub repository URL is correct and the repo is public
- [ ] Demo video link works and is accessible without login
- [ ] Project title matches the CodeAlpha task name
- [ ] Tech stack listed exactly as used (not aspirational)
- [ ] Brief description is 2–3 sentences, not a paragraph
- [ ] Your name and internship ID are included
- [ ] Submission is made before the deadline
- [ ] A copy of the submission confirmation is saved (screenshot or email)

---

## 5. Viva / Interview Preparation

### Question 1: Walk me through the architecture of your project.

**Answer**: LingoFlow is a full-stack Next.js 16 application using the App Router. The frontend is a single React page component that manages all translation state using hooks. The backend consists of two API routes — `POST /api/translate` and `POST /api/detect` — that handle all server-side logic. When a user clicks Translate, the frontend sends a POST request to the translate endpoint. The server validates the input, then routes the request to either Microsoft Azure Translator (if an API key is configured) or an AI-powered fallback engine. The response includes the translated text, an optional detected language code, and which engine was used. This architecture keeps API keys on the server, handles errors centrally, and ensures the app works with or without external credentials.

---

### Question 2: Why did you use Next.js API routes instead of a separate Express server?

**Answer**: Next.js API Routes give me the same capabilities as Express — request handling, JSON parsing, environment variable access, and middleware-style logic — but without the overhead of managing a separate server. Since the frontend and backend share the same origin, I don't need CORS configuration. I don't need to coordinate two separate deployment processes. And I can share TypeScript types and utilities between the frontend and backend. For a project of this scope, the separation of a standalone Express server would add complexity without meaningful benefit.

---

### Question 3: How does your dual-engine translation work?

**Answer**: The server checks whether `AZURE_TRANSLATOR_KEY` exists in the environment variables. If it does, it calls the Azure Translator API with the text, source language, and target language using the v3 endpoint with proper authentication headers (`Ocp-Apim-Subscription-Key` and `Ocp-Apim-Subscription-Region`). If the Azure call fails — due to a network error, an invalid key, or rate limiting — the server catches the error, logs a warning, and falls back to the LLM engine via the z-ai-web-dev-sdk. If the key isn't configured at all, it skips Azure entirely and goes straight to the LLM. The response always includes a `source` field (`"azure"` or `"llm"`) so the frontend can tell the user which engine was used.

---

### Question 4: How did you implement the text-to-speech feature?

**Answer**: I used the browser's native Web Speech API, specifically `window.speechSynthesis`. When the user clicks the Speak button, I create a `SpeechSynthesisUtterance` object, set its `text` to the translated output, set its `lang` property to the target language code (with special mapping for Chinese — `zh-Hans` becomes `zh-CN` and `zh-Hant` becomes `zh-TW`), and set the `rate` to 0.9 for slightly slower, clearer pronunciation. I attach `onend` and `onerror` handlers to reset the speaking state. If the user clicks the button while audio is playing, I call `window.speechSynthesis.cancel()` to stop it. The whole implementation is client-side with zero external dependencies.

---

### Question 5: How do you handle errors in your application?

**Answer**: I use a layered approach. On the frontend, I validate before sending — if the text is empty, I show a toast and don't make the API call. On the backend, I validate again: checking that text exists, is a string, isn't empty, doesn't exceed 5,000 characters, and that language codes are present. If validation fails, I return a 400 status with a specific error message. If the Azure API call fails, I catch the error and fall back to the LLM engine. If both engines fail, I return a 500 status with a descriptive message. Back on the frontend, I check `response.ok` and if it's false, I throw with the server's error message and show it in a destructive toast. The user always sees a clear, actionable message — never a blank screen or a raw stack trace.

---

### Question 6: What is CORS and did you need to configure it?

**Answer**: CORS stands for Cross-Origin Resource Sharing. It's a browser security mechanism that controls whether a web page can make requests to a different domain, port, or protocol than the one it was served from. In my project, I didn't need to configure CORS because the frontend and backend are served from the same Next.js server on the same origin. The API call from the React page to `/api/translate` is a same-origin request, so the browser doesn't enforce CORS restrictions. If I had used a separate Express server on a different port, I would have needed the `cors` middleware to allow the frontend to reach it.

---

### Question 7: Why do you use environment variables instead of hardcoding API keys?

**Answer**: Three reasons. First, security — if I hardcode an API key in source code and push it to GitHub, anyone can copy it and use my Azure subscription, potentially running up charges or hitting rate limits. Second, flexibility — environment variables let me use different keys for development, staging, and production without changing code. Third, collaboration — when someone clones my repo, they use their own `.env` file with their own keys. The `.env.example` file documents what variables are needed without containing actual values. In Next.js, only variables prefixed with `NEXT_PUBLIC_` are sent to the browser, so my `AZURE_TRANSLATOR_KEY` stays on the server by default.

---

### Question 8: What React hooks did you use and why?

**Answer**: I used `useState` for all mutable UI state — the source text, translated text, language selections, loading state, speaking state, copied state, and history. I used `useCallback` for all event handlers to prevent unnecessary re-renders and to stabilize the function references used as dependencies in `useEffect`. I used `useRef` for two things: a reference to the source textarea element (though I'm not currently using it for focus management, it's there for future use) and a reference to the `SpeechSynthesisUtterance` object. I used `useEffect` for one thing: registering a global keyboard event listener for the Ctrl+Enter shortcut, with a cleanup function that removes the listener on unmount.

---

### Question 9: How does the auto-detect language feature work?

**Answer**: When the user sets the source language to "auto", the frontend sends `sourceLang: "auto"` in the API request. On the backend, if Azure Translator is being used, I omit the `from` parameter in the API URL — Azure's v3 endpoint treats a missing `from` parameter as an auto-detect instruction. Azure then detects the language and returns it in a `detectedLanguage` object with a `language` code and a `score` (confidence). I pass this detected language code back to the frontend, which displays it as a badge like "Detected: French". If the LLM fallback is used instead, I prompt the LLM to auto-detect by telling it "translate from the language of the source text."

---

### Question 10: How did you make the app responsive?

**Answer**: I used Tailwind CSS's responsive prefixes. The main layout is a CSS grid that uses `grid-cols-1` on mobile (panels stack vertically) and `grid-cols-2` on `lg:` screens (panels sit side-by-side). The language selector bar uses `gap-2` on mobile and `gap-4` on larger screens. The header title uses `text-xl` on mobile and `text-2xl` on `sm:` and above. The textareas use `min-h-[160px]` on mobile and `min-h-[200px]` on `sm:` and above. The CodeAlpha badge in the header is hidden on mobile with `hidden sm:flex`. All buttons meet the 44px minimum touch target. The language selector popovers are capped at `w-72` width with a scroll area limited to `h-64` so they don't extend past the viewport on small screens.

---

### Question 11: What is the Web Speech API and what are its limitations?

**Answer**: The Web Speech API is a browser-native interface for speech synthesis and recognition. I use the `speechSynthesis` part — specifically `SpeechSynthesisUtterance` and `window.speechSynthesis.speak()`. It's available in all modern browsers (Chrome, Firefox, Safari, Edge). The main limitations are: the available voices depend on the browser and operating system, so the same language might sound different on different devices. Some languages may not have a voice installed at all. The API is asynchronous and doesn't return a promise, so I use event listeners (`onend`, `onerror`) instead. Also, on some mobile browsers, speech synthesis requires a user interaction to start — it can't be triggered automatically, which is why I tie it to a button click.

---

### Question 12: How do you validate input on the server side?

**Answer**: In the `POST /api/translate` route handler, I validate four things. First, I check that `text` exists, is a string, and isn't just whitespace — if not, I return 400 with "Text is required and cannot be empty." Second, I check that the text length doesn't exceed 5,000 characters — if it does, I return 400 with "Text exceeds maximum length of 5000 characters." Third, I check that `targetLang` exists and is a string. Fourth, I check that `sourceLang` exists and is a string. Additionally, I have a logical check: if `sourceLang` and `targetLang` are the same (and source isn't "auto"), I return the original text immediately with `source: "none"` instead of making an unnecessary API call.

---

### Question 13: What would you improve if you had more time?

**Answer**: Three things top my list. First, persistent history — right now translation history is stored in React state, so it's lost on page refresh. I'd use Prisma with SQLite to save history to a database so it survives across sessions. Second, a dark mode toggle — the CSS variables are already set up for it, I just need to add a theme switcher using next-themes. Third, document translation — letting users upload a .txt or .pdf file and translating the entire content, not just typed text. Beyond those, I'd add pronunciation guides (phonetic transliteration), a favorites system for bookmarking translations, and rate limiting on the API to prevent abuse.

---

### Question 14: How does the swap languages feature work?

**Answer**: The swap handler does three things simultaneously. It swaps the language codes: the source language becomes the target and vice versa. It swaps the text content: the source text becomes the previous translation and the translated text becomes the source. And it clears the detected language since it's no longer valid after swapping. There's a guard: if the source is set to "Auto Detect," the swap button is disabled and shows a tooltip explaining that you can't swap to an unknown language. This is handled both in the UI (the button has `disabled={sourceLang === "auto"}`) and with a toast notification if somehow triggered.

---

### Question 15: How do you ensure your API keys are never exposed to the browser?

**Answer**: Three mechanisms work together. First, in Next.js, environment variables that are NOT prefixed with `NEXT_PUBLIC_` are only accessible in server-side code (API routes, server components, middleware). They are never included in the JavaScript bundle sent to the browser. My `AZURE_TRANSLATOR_KEY` has no prefix, so it stays on the server. Second, all API calls to Azure Translator happen in the API route handler (`/api/translate/route.ts`), not in the React component. The frontend only calls my own API endpoint. Third, the `.env` file is listed in `.gitignore`, so it's never committed to the repository. The `.env.example` file documents the required variables without containing any actual values.

---

## 6. Resume / Project Section

### Resume-Ready Project Title

```
LingoFlow — AI-Powered Language Translation Tool
```

### 3 Polished Resume Bullet Points

```
• Built a full-stack translation web app supporting 70+ languages using
  Next.js 16, TypeScript, and Microsoft Azure Translator API, with an
  AI-powered fallback engine that ensures functionality without API
  configuration

• Implemented dual-engine architecture with automatic failover — primary
  calls to Azure Translator, seamless fallback to LLM-based translation
  — along with server-side input validation, environment-secured API
  keys, and layered error handling across frontend and backend

• Designed a responsive, accessible interface with text-to-speech
  pronunciation (Web Speech API), one-click copy (Clipboard API),
  language auto-detection, translation history, and keyboard navigation
```

### Short Portfolio Paragraph

```
LingoFlow is a production-style language translation tool that translates
text between 70+ languages using a dual-engine architecture — Microsoft
Azure Translator as the primary API with an AI-powered fallback. Built
with Next.js 16 and TypeScript, it features auto-detect language
identification, text-to-speech pronunciation, copy-to-clipboard,
translation history, and a responsive accessible interface. The backend
validates all inputs server-side, handles API failures gracefully with
automatic failover, and keeps credentials secure through environment
variables. Developed as a CodeAlpha AI Internship project demonstrating
full-stack competency from API integration to UX polish.
```

---

## Quick Reference Card

Keep this handy during your viva or demo:

| Topic | Key Point |
|-------|-----------|
| Framework | Next.js 16 with App Router |
| Language | TypeScript 5 throughout |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| Translation | Azure Translator v3 (primary) + z-ai-web-dev-sdk (fallback) |
| TTS | Browser Web Speech API (`SpeechSynthesisUtterance`) |
| API endpoint | `POST /api/translate` with `{ text, sourceLang, targetLang }` |
| Validation | Frontend (empty check) + Backend (type, length, presence) |
| CORS | Not needed — same-origin requests |
| Env vars | `AZURE_TRANSLATOR_KEY`, `AZURE_TRANSLATOR_REGION`, `AZURE_TRANSLATOR_ENDPOINT` |
| Char limit | 5,000 characters (enforced client + server) |
| History | Last 20 translations in React `useState` |
| Swap | Disabled when source is "Auto Detect" — can't swap to unknown |
| Accessibility | ARIA labels, keyboard nav, semantic HTML, focus-visible rings |
| Responsive | `grid-cols-1` mobile, `grid-cols-2` desktop (`lg:` breakpoint) |
