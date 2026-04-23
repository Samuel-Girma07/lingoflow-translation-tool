# 🌐 LingoFlow — AI-Powered Language Translation Tool

<div align="center">

**A professional, production-style language translation web application built for the CodeAlpha AI Internship.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-New_York-black)](https://ui.shadcn.com/)

</div>

---

## 📸 Screenshots

<!-- Add your screenshots here after running the project -->

| Desktop View | Mobile View |
|:---:|:---:|
| *Coming soon* | *Coming soon* |

| Translation in Action | History Panel |
|:---:|:---:|
| *Coming soon* | *Coming soon* |

---

## ✨ Features

### Core Translation
- 🔄 **Real-time translation** between 70+ languages
- 🤖 **Dual translation engine** — Microsoft Translator API (primary) with AI-powered LLM fallback
- 🔍 **Auto-detect source language** — let the engine figure out the input language
- ↔️ **Swap languages** — instantly swap source and target with one click

### User Experience
- 📋 **Copy to clipboard** — one-click copy with success feedback
- 🔊 **Text-to-speech** — listen to translated text using browser Web Speech API
- 📜 **Translation history** — recent translations stored in React state
- 🔎 **Language search** — search through 70+ languages in dropdowns
- ⌨️ **Keyboard shortcuts** — Ctrl+Enter to translate quickly
- 🧹 **Clear & Reset** — clear text or reset everything to defaults

### UI/UX Polish
- 📱 **Fully responsive** — optimized for desktop, tablet, and mobile
- 🎨 **Professional design** — warm amber/orange accent theme with gradient backgrounds
- ⏳ **Loading states** — spinner during translation with disabled controls
- 🛡️ **Error handling** — graceful error messages for network failures, empty input, and API errors
- ♿ **Accessible** — ARIA labels, keyboard navigation, semantic HTML
- 📊 **Character counter** — real-time character and word count with limit warning

### Technical
- 🔒 **Secure API keys** — all secrets stored in environment variables
- 🏗️ **Clean architecture** — separation of concerns, reusable components
- 🌐 **CORS-enabled** — backend properly configured for cross-origin requests
- 📝 **Type-safe** — full TypeScript throughout
- 🎯 **Input validation** — server-side validation for all API inputs

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + shadcn/ui |
| **Translation API** | Microsoft Azure Translator (primary) + z-ai-web-dev-sdk LLM (fallback) |
| **Text-to-Speech** | Browser Web Speech API |
| **UI Components** | Radix UI + shadcn/ui (New York style) |
| **Icons** | Lucide React |
| **State Management** | React Hooks (useState, useCallback, useRef) |
| **Toasts** | shadcn/ui Toast |

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** 18+ or **Bun** runtime
- **npm** or **bun** package manager
- Microsoft Azure account (for Translator API — optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/lingoflow-translation-tool.git
cd lingoflow-translation-tool
```

### Step 2: Install Dependencies

```bash
bun install
# or
npm install
```

### Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your Azure Translator API key (optional — the app works with the AI fallback engine without it):

```env
# Microsoft Azure Translator API (Optional — AI fallback is used if not set)
AZURE_TRANSLATOR_KEY=your_azure_translator_key_here
AZURE_TRANSLATOR_REGION=eastus
AZURE_TRANSLATOR_ENDPOINT=https://api.cognitive.microsofttranslator.com

# Database
DATABASE_URL=file:./db/custom.db
```

### Step 4: Run the Development Server

```bash
bun run dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 How to Get API Keys

### Microsoft Azure Translator (Optional)

The app works out-of-the-box with the AI-powered fallback translation engine. To use Microsoft Translator:

1. Go to [Azure Portal](https://portal.azure.com/)
2. Create a **Cognitive Services** resource → **Translator**
3. Select a pricing tier (Free tier: 2M characters/month)
4. Copy the **Key 1** or **Key 2** from the resource's Keys and Endpoint page
5. Note the **Region** (e.g., `eastus`)
6. Add these to your `.env` file

> 💡 **Tip**: The free tier is more than enough for development and internship submission!

---

## 📁 Project Structure

```
lingoflow/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── translate/
│   │   │   │   └── route.ts          # Translation API endpoint
│   │   │   └── detect/
│   │   │       └── route.ts          # Language detection endpoint
│   │   ├── globals.css               # Global styles + custom CSS
│   │   ├── layout.tsx                # Root layout with metadata
│   │   └── page.tsx                  # Main translation page
│   ├── components/
│   │   └── ui/                       # shadcn/ui components
│   ├── hooks/
│   │   ├── use-toast.ts              # Toast notification hook
│   │   └── use-mobile.ts             # Mobile detection hook
│   └── lib/
│       ├── languages.ts              # Language definitions (70+)
│       ├── db.ts                     # Prisma database client
│       └── utils.ts                  # Utility functions
├── prisma/
│   └── schema.prisma                 # Database schema
├── public/                           # Static assets
├── .env.example                      # Environment variables template
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # TypeScript configuration
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
└── README.md                         # This file
```

---

## 📡 API Reference

### POST `/api/translate`

Translate text from one language to another.

**Request Body:**

```json
{
  "text": "Hello, how are you?",
  "sourceLang": "en",
  "targetLang": "es"
}
```

**Response (200):**

```json
{
  "translatedText": "¡Hola, cómo estás?",
  "detectedLanguage": null,
  "source": "llm"
}
```

**Auto-detect example:**

```json
{
  "text": "Bonjour le monde",
  "sourceLang": "auto",
  "targetLang": "en"
}
```

**Response with detection:**

```json
{
  "translatedText": "Hello world",
  "detectedLanguage": "fr",
  "source": "azure"
}
```

**Error Response (400):**

```json
{
  "error": "Text is required and cannot be empty"
}
```

**Error Response (500):**

```json
{
  "error": "Translation failed: Azure Translator API error (401): Access denied"
}
```

### POST `/api/detect`

Detect the language of a given text.

**Request Body:**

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

## 🎯 Supported Languages

The tool supports **70+ languages** including:

Arabic, Bengali, Chinese (Simplified & Traditional), Czech, Danish, Dutch, English, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Malay, Norwegian, Persian, Polish, Portuguese, Romanian, Russian, Spanish, Swahili, Swedish, Tamil, Thai, Turkish, Ukrainian, Urdu, Vietnamese, Welsh, Zulu, and many more.

---

## 🔮 Future Improvements

- [ ] **Persistent history** — Save translation history to database (Prisma/SQLite)
- [ ] **Document translation** — Support .txt, .docx, .pdf file uploads
- [ ] **Batch translation** — Translate multiple texts at once
- [ ] **Pronunciation guide** — Show phonetic pronunciation for translations
- [ ] **Dark mode toggle** — Full dark/light theme switcher
- [ ] **Favorite translations** — Bookmark frequently used translations
- [ ] **Language popularity** — Show most-used languages at the top
- [ ] **Offline mode** — Cache recent translations for offline access
- [ ] **Share translations** — Generate shareable links for translations
- [ ] **Browser extension** — Chrome/Firefox extension for quick translation
- [ ] **Real-time collaborative translation** — WebSocket-powered shared sessions
- [ ] **Translation quality score** — Confidence rating for translations

---

## 👤 Author

**CodeAlpha AI Intern**

- Internship: CodeAlpha AI/ML Program
- Project: Language Translation Tool
- Tech Stack: Next.js, TypeScript, Tailwind CSS, Microsoft Translator API

---

## 📄 License

This project is created for educational purposes as part of the CodeAlpha AI Internship program.

---

<div align="center">

**Built with ❤️ for CodeAlpha AI Internship**

</div>
