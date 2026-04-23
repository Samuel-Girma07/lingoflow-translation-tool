# GitHub Repository Metadata

This file contains all the metadata and content you need to configure your GitHub repository for a professional internship submission.

---

## Repository Description

Paste this into your GitHub repository's **About → Description** field:

```
AI-powered language translation tool supporting 70+ languages. Built with Next.js 16, TypeScript, Tailwind CSS, and Microsoft Azure Translator API. Features text-to-speech, translation history, language auto-detection, and responsive design. CodeAlpha AI Internship Project.
```

---

## GitHub Topics / Tags

Add these 5 topics to your repository (Settings → General → Topics):

1. `translation-tool`
2. `nextjs`
3. `microsoft-translator`
4. `codealpha`
5. `typescript`

Optional additional topics you can add for more visibility:

- `language-translation`
- `tailwindcss`
- `text-to-speech`
- `ai-translation`
- `react`
- `shadcn-ui`

---

## About Section

Paste this into the **About** section on your repository's main page:

**Website** (if deploying): Link to your deployed app

**Topics**: See above

**Description**: See above

Check these boxes:
- ✅ Releases
- ✅ Packages
- ✅ Deployments

---

## Commit Message Plan

A professional commit history tells the story of how the project was built. Here is a recommended commit plan that demonstrates structured development:

### Phase 1: Project Setup

```
feat: initialize Next.js 16 project with TypeScript and Tailwind CSS

- Set up Next.js 16 with App Router
- Configure TypeScript strict mode
- Install and configure Tailwind CSS 4
- Add shadcn/ui component library (New York style)
- Set up ESLint configuration
```

### Phase 2: Core Data Layer

```
feat: add language definitions for 70+ languages

- Create src/lib/languages.ts with Language interface
- Define 70+ languages with code, name, and nativeName
- Export targetLanguages (excludes auto-detect)
- Add getLanguageByCode helper function
```

### Phase 3: Backend API

```
feat: implement POST /api/translate endpoint with dual-engine support

- Add Azure Translator API integration with authentication headers
- Add LLM fallback engine using z-ai-web-dev-sdk
- Implement input validation (type, length, language codes)
- Add same-language short circuit
- Return detected language for auto-detect mode
- Include engine source indicator in response
```

```
feat: add POST /api/detect endpoint for language identification

- Implement Azure-based language detection
- Add LLM fallback for detection
- Return language code and confidence score
```

### Phase 4: Frontend UI

```
feat: build main translation page with all UI components

- Add text input area with character/word counter
- Implement source and target language selectors with search
- Add swap languages button with tooltip
- Create translate button with loading state
- Build output panel with copy and speak buttons
- Add translation history panel
- Implement clear and reset buttons
- Add keyboard shortcut (Ctrl+Enter)
- Display detected language badge
```

### Phase 5: Styling and UX Polish

```
feat: add responsive design, custom CSS, and accessibility

- Implement mobile-first responsive layout
- Add custom scrollbar styling
- Add focus-visible rings for keyboard navigation
- Add popover fade-in animation
- Add selection color theming
- Ensure all interactive elements have ARIA labels
- Add near-limit character warning
- Add toast notifications for all user actions
```

### Phase 6: Configuration and Documentation

```
feat: add environment configuration and comprehensive documentation

- Create .env.example with detailed comments
- Create .gitignore with all necessary exclusions
- Add metadata to root layout (title, description, keywords)
- Create API_SETUP.md for Azure Translator configuration
- Create INSTALLATION.md with step-by-step setup guide
- Create PROJECT_OVERVIEW.md with architecture documentation
- Write comprehensive README.md
```

### Phase 7: Final Polish

```
fix: improve swap button UX with contextual tooltip

- Show "Select a specific source language to swap" when source is Auto Detect
- Show "Swap source and target languages" when swap is available
- Add TooltipProvider and Tooltip components
```

```
chore: final QA pass and lint cleanup

- Run ESLint with zero errors
- Verify all API endpoints respond correctly
- Test responsive layout on mobile viewport
- Confirm text-to-speech works across browsers
- Verify copy-to-clipboard functionality
```

---

## How to Use This Commit Plan

If you already committed everything at once, you can use `git rebase -i` to rewrite your history into these logical commits. However, for an internship submission, a clean history is nice to have but not required — reviewers are more interested in the final code quality.

**Alternative**: Simply use this plan as a reference for what the project covers, and add a single clean commit going forward:

```
feat: complete LingoFlow translation tool for CodeAlpha submission

Dual-engine translation (Azure + AI fallback), 70+ languages,
text-to-speech, copy-to-clipboard, translation history,
language auto-detection, responsive design, full accessibility,
comprehensive documentation.
```
