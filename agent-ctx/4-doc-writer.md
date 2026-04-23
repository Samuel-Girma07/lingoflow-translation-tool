---
Task ID: 4
Agent: Documentation Writer
Task: Create TESTING_CHECKLIST.md and DEPLOYMENT.md for LingoFlow

Work Log:
- Read worklog.md to understand full project context (3 previous tasks: app build, documentation, submission materials)
- Reviewed source code: page.tsx (full component), languages.ts (70+ languages), api/translate/route.ts (dual-engine)
- Reviewed existing documentation: .env.example, INSTALLATION.md for consistency
- Created TESTING_CHECKLIST.md with 7 sections:
  1. Pre-Testing Setup (5 items) - dev server, console, network tab, env config, viewport
  2. Core Functionality Tests (17 items) - translation (6), copy (3), TTS (4), swap (2), clear/reset (2)
  3. Language Selection Tests (13 items) - source/target dropdowns (8), language code verification (5)
  4. UI/UX Tests (14 items) - dark mode, responsive (3 breakpoints), keyboard shortcut, char counter, limit warnings, same language warning, offline indicator, history (3), loading skeleton
  5. Error Handling Tests (8 items) - offline, 500, 429, invalid key, timeout, empty text, over-limit, unsupported lang code
  6. Accessibility Tests (8 items) - tab navigation, screen reader, ARIA labels, focus states, contrast, keyboard-only, skip-to-content, list navigation
  7. Sample Test Cases Table (10 rows) - TC-001 through TC-010 covering basic translation, auto-detect, swap, TTS, copy, history, dark mode, mobile, error, keyboard
  - Also includes test summary template and sign-off section
- Created DEPLOYMENT.md with 7 sections:
  1. Prerequisites - Node.js 18+, Bun (optional), Git, Azure key (optional)
  2. Local Deployment Steps (6 steps) - clone, install, env config, dev server, verify, production build
  3. Free Deployment Options - Vercel (7 steps), Netlify (8 steps), Railway (6 steps), Render (5 steps)
  4. Environment Variables for Production - table with 6 variables, required/optional status, descriptions, examples
  5. Verification Steps (8 items) - page load, translation, auto-detect, TTS, dark mode, responsive, history, error handling
  6. Troubleshooting Deployment Issues (6 items) - build fails, 404 routes, env vars not loading, CORS, cold starts, OOM
  7. Security Checklist (8 items) - API keys in env, security headers, no console.log, HTTPS, rate limiting, input validation, no info leaks, dependency audit
  - Also includes platform comparison table and next steps section

Stage Summary:
- TESTING_CHECKLIST.md: ~75 individual test items across 7 sections with detailed steps and expected results
- DEPLOYMENT.md: complete deployment guide with 4 free hosting platforms, troubleshooting, and security checklist
- All content is specific to LingoFlow's implementation (references actual component behavior, API error codes, env var names, UI features)
- Cross-references to existing docs (API_SETUP.md, INSTALLATION.md, PROJECT_OVERVIEW.md) are consistent
