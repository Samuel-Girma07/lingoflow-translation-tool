# Testing Checklist — LingoFlow

Comprehensive manual testing checklist for the LingoFlow Language Translation Tool. Work through each section before submitting or deploying the application.

---

## 1. Pre-Testing Setup

Complete these items before beginning any functional testing.

| # | Item | Done |
|---|------|------|
| 1 | Dev server is running (`bun run dev`) and the app loads at `http://localhost:3000` without errors | ☐ |
| 2 | Browser developer console (F12 → Console tab) is open and free of JavaScript errors or React warnings | ☐ |
| 3 | Network tab (F12 → Network tab) is open to monitor API requests during translation | ☐ |
| 4 | `.env` file is configured — either with a valid Azure Translator key or left blank (LLM fallback) | ☐ |
| 5 | Browser window is at full width (1280px+) to start — you will resize during responsive tests | ☐ |

---

## 2. Core Functionality Tests

### Translation

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 1 | Empty input | Leave source text empty, click Translate | Toast: "Empty input — Please enter some text to translate." No API call made. | ☐ |
| 2 | Short text | Type "Hello", select English → Spanish, click Translate | Translation appears in output panel. Toast confirms "Translation complete" with engine name. | ☐ |
| 3 | Long text (multi-paragraph) | Paste 500+ words of text, click Translate | Full translation appears without truncation. Word counts update for both panels. | ☐ |
| 4 | Special characters | Type "Hello! @#$%^&*() 你好 🌍", click Translate | Special characters, emoji, and CJK characters are preserved in the translation. | ☐ |
| 5 | Same language | Set source = English, target = English, click Translate | Warning banner appears. Toast: "Same language — Source and target languages are the same." Server returns original text with `source: "none"`. | ☐ |
| 6 | Auto-detect | Set source to "Auto Detect", type French text "Bonjour le monde", target = English, click Translate | Translation appears. A "Detected: French" badge shows above the output panel. | ☐ |

### Copy

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 7 | Click copy button | After translating, click the copy icon on the output panel | Toast: "Copied! Translation copied to clipboard." Icon briefly changes to a green checkmark. | ☐ |
| 8 | Verify clipboard content | Click copy, then paste into a text editor | Pasted text matches the translation output exactly, including line breaks and special characters. | ☐ |
| 9 | Copy feedback animation | Click copy and observe the output card | A brief green ring flash appears around the output card, then fades after ~600ms. | ☐ |

### Text-to-Speech (TTS)

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 10 | Listen to source | Click the speaker icon on the source panel | Browser reads the source text aloud. Icon changes to a muted speaker (stop indicator). | ☐ |
| 11 | Listen to translation | Click the speaker icon on the output panel | Browser reads the translated text aloud in the target language. Icon changes to stop indicator. | ☐ |
| 12 | Stop speaking | While TTS is active, click the speaker icon again | Speech stops immediately. Icon reverts to the volume icon. | ☐ |
| 13 | Unsupported browser fallback | (If possible) test in a browser without Web Speech API support | Toast: "Text-to-speech not supported — Your browser does not support speech synthesis. Try Chrome or Edge." | ☐ |

### Swap

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 14 | Swap with specific language | Set source = English, target = Spanish, type "Hello", translate, then click the swap button | Source becomes Spanish, target becomes English. Source text becomes the translation, output becomes "Hello". | ☐ |
| 15 | Swap disabled with auto-detect | Set source to "Auto Detect" | Swap button is visually disabled (greyed out, reduced opacity). Clicking shows tooltip: "Select a specific source language to swap". Toast: "Cannot swap when source is set to auto-detect." | ☐ |

### Clear and Reset

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 16 | Clear text only | After translating, click the "Clear" button on the source panel | Source text and translated text are cleared. Detected language badge disappears. Language selections remain unchanged. Any active speech is stopped. | ☐ |
| 17 | Reset all including history | Click the "Reset" button (circular arrow icon) | Source text, translation, detected language, and language selections all reset to defaults (source: Auto Detect, target: Spanish). Translation history is cleared. Any active speech is stopped. | ☐ |

---

## 3. Language Selection Tests

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 1 | Open source dropdown | Click the source language selector button | Popover opens showing a search bar and scrollable list of languages starting with "Auto Detect". | ☐ |
| 2 | Close source dropdown | Click outside the popover or press Escape | Popover closes. Selected language remains unchanged. | ☐ |
| 3 | Search for a language (source) | Open source dropdown, type "Jap" in the search field | List filters to show "Japanese 日本語". Other languages are hidden. | ☐ |
| 4 | Select a source language | Click "Japanese 日本語" in the filtered list | Popover closes. Button label updates to "Source (Japanese)". Search field is cleared. | ☐ |
| 5 | Open target dropdown | Click the target language selector button | Popover opens showing a search bar and scrollable list of languages. "Auto Detect" is NOT present. | ☐ |
| 6 | Close target dropdown | Click outside the popover or press Escape | Popover closes. Selected language remains unchanged. | ☐ |
| 7 | Search for a language (target) | Open target dropdown, type "Kor" in the search field | List filters to show "Korean 한국어". | ☐ |
| 8 | Select a target language | Click "Korean 한국어" in the filtered list | Popover closes. Button label updates to "Korean". Search field is cleared. | ☐ |

### Language Code Verification

| # | Language | Code | Present in List | Done |
|---|----------|------|-----------------|------|
| 1 | Chinese (Simplified) | `zh-Hans` | ☐ |
| 2 | Chinese (Traditional) | `zh-Hant` | ☐ |
| 3 | Portuguese | `pt` | ☐ |
| 4 | Serbian | `sr` | ☐ |
| 5 | Auto Detect (source only) | `auto` | ☐ |

> **Note**: `auto` must appear in the source language list but must NOT appear in the target language list. The API rejects `auto` as a target language with a 400 error.

---

## 4. UI/UX Tests

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 1 | Dark mode toggle | Click the moon/sun icon in the header | Theme switches between light and dark. Background, cards, text, and all components update. Preference persists on reload. | ☐ |
| 2 | Mobile responsive — 375px | Resize browser to 375px wide (iPhone SE) | Language selectors stack vertically. Swap button centers between them. Cards stack vertically. Text areas remain usable. No horizontal scroll. | ☐ |
| 3 | Mobile responsive — 768px | Resize browser to 768px wide (iPad Mini) | Layout adapts: language selectors may be side-by-side or stacked. Content is readable and tappable. | ☐ |
| 4 | Mobile responsive — 1024px | Resize browser to 1024px wide (iPad Pro / small laptop) | Two-panel layout is visible. Language selectors are side-by-side with swap between them. | ☐ |
| 5 | Keyboard shortcut Ctrl+Enter | Type text in the source area, then press Ctrl+Enter (or Cmd+Enter on Mac) | Translation triggers without clicking the button. Same result as clicking "Translate". | ☐ |
| 6 | Character counter updates | Type text in the source area | Counter updates in real time (e.g., "24/5000 chars"). Word count also updates. | ☐ |
| 7 | Character limit reached warning | Paste or type until character count reaches 5000 | Counter turns red. "Character limit reached" warning appears with a red exclamation icon. Further typing is blocked. | ☐ |
| 8 | Near limit warning | Type until character count is between 4501–4999 | "Near limit" warning appears in amber below the counter. | ☐ |
| 9 | Same language warning | Set source and target to the same language (not auto) | An amber warning banner appears: "Source and target languages are the same. Select a different target language to translate." | ☐ |
| 10 | Offline indicator | Disconnect from the internet (toggle offline in DevTools → Network → Offline) | A red "Offline" badge appears in the header next to the theme toggle. Tooltip: "You are offline. Translation requires internet." | ☐ |
| 11 | History panel opens/closes | Click the history icon (clock) in the header | History panel slides in above the translation panels. Clicking the X or the history icon again closes it. | ☐ |
| 12 | History items load correctly | Perform 2–3 translations, open history, click a history item | Source text, translated text, and language selections all populate from the selected history entry. History panel closes. | ☐ |
| 13 | Clear history confirmation dialog | Open history panel with items, click "Clear All" | An alert dialog appears: "Clear all history?" with Cancel and "Clear All" (destructive red) buttons. Clicking Cancel dismisses. Clicking Clear All empties the list. | ☐ |
| 14 | Loading skeleton during translation | Enter text and click Translate | While the API request is in flight, the output panel shows a loading skeleton animation. The Translate button shows a spinning loader. | ☐ |

---

## 5. Error Handling Tests

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 1 | Translate with no internet (offline) | Enable offline mode in DevTools, click Translate | Toast: "No internet connection — Translation requires an active internet connection. Please check your network." (destructive variant). No API call is attempted. | ☐ |
| 2 | Server returns 500 error | Temporarily modify the API route to return 500, then translate | Toast: "Server error — The translation service is experiencing issues. Please try again in a moment." (destructive variant). | ☐ |
| 3 | Rate limited (429) | Trigger rapid successive translations to hit Azure rate limit | Toast: "Rate limited — Too many requests. Please wait a moment before trying again." (destructive variant). | ☐ |
| 4 | Invalid API key error | Set `AZURE_TRANSLATOR_KEY` to an invalid value, restart server, translate | App falls back to LLM engine. If LLM also fails, toast shows "Authentication error — The translation API key is missing or invalid." | ☐ |
| 5 | Timeout error | Simulate a slow network in DevTools (e.g., "Slow 3G"), translate long text | Toast: "Request timed out — The translation took too long. Try again with shorter text or check your connection." | ☐ |
| 6 | Empty text submission | Leave source blank, click Translate | Toast: "Empty input — Please enter some text to translate." No network request is sent. | ☐ |
| 7 | Text exceeds 5000 chars | Paste text longer than 5000 characters | Typing is blocked at 5000 characters. If bypassed via API, server returns 400: "Text exceeds maximum length of 5000 characters." | ☐ |
| 8 | Unsupported language code | Send a POST to `/api/translate` with `targetLang: "xx"` using browser DevTools or curl | Server returns 400: `Unsupported target language: "xx".` with `code: "INVALID_TARGET_LANG"` and a list of supported codes in the details. | ☐ |

---

## 6. Accessibility Tests

| # | Test | Steps | Expected Result | Done |
|---|------|-------|-----------------|------|
| 1 | Tab navigation | Press Tab repeatedly from the top of the page | Focus moves through: theme toggle → history button → source language selector → swap button → target language selector → source textarea → translate button → copy button → TTS button → clear button → reset button. All interactive elements are reachable. | ☐ |
| 2 | Screen reader announcements | With a screen reader (NVDA/VoiceOver) active, perform a translation | Screen reader announces "Translation complete. Powered by [Microsoft Translator/AI Engine]." via the `aria-live="polite"` region. | ☐ |
| 3 | ARIA labels on buttons | Inspect buttons with developer tools | All icon buttons have descriptive `aria-label` attributes: "Switch to dark mode", "Translation history", "Swap languages", "Copy translation", "Listen to translation", "Stop speaking", "Clear source text", etc. | ☐ |
| 4 | Focus visible states | Tab to each interactive element | Each element shows a visible focus ring (amber-tinted outline). Focus ring is not clipped or invisible. | ☐ |
| 5 | Color contrast ratios | Use a contrast checker (e.g., axe DevTools, WebAIM) on key text | All text meets WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text. Amber accent text on white/dark backgrounds passes. | ☐ |
| 6 | Keyboard-only operation | Complete a full translation workflow using only the keyboard | Open language selector (Enter), search (type), select language (Enter), type source text, translate (Ctrl+Enter), copy (Tab to copy button, Enter), close dropdown (Escape). All actions work without a mouse. | ☐ |
| 7 | Skip to content | Check if a skip-to-content link exists on page load | (If implemented) Pressing Tab from the top reveals a "Skip to content" link that jumps focus to the main translation area. | ☐ |
| 8 | Language list keyboard navigation | Open a language dropdown, use arrow keys or Tab to navigate the list | Focus moves through language options. Pressing Enter selects the focused language and closes the dropdown. Pressing Escape closes without selecting. | ☐ |

---

## 7. Sample Test Cases Table

| Test ID | Description | Steps | Expected Result | Priority |
|---------|-------------|-------|-----------------|----------|
| TC-001 | Basic English-to-Spanish translation | 1. Set source: English, target: Spanish. 2. Type "Good morning". 3. Click Translate. | Output shows "Buenos días" (or equivalent). Toast: "Translation complete". History entry created. | High |
| TC-002 | Auto-detect language | 1. Set source: Auto Detect, target: English. 2. Type "Guten Tag". 3. Click Translate. | Output shows English translation. "Detected: German" badge appears above output. | High |
| TC-003 | Swap languages and text | 1. Translate "Hello" from English to French. 2. Click the swap button. | Source becomes French, target becomes English. Source text shows the French translation. Output shows "Hello". | High |
| TC-004 | Text-to-speech for translation | 1. Translate "Thank you" from English to Japanese. 2. Click the speaker icon on the output panel. | Browser speaks the Japanese translation. Icon toggles to stop. Clicking again stops speech. | Medium |
| TC-005 | Copy translation to clipboard | 1. Translate any text. 2. Click the copy icon. 3. Paste into a text editor. | Toast confirms copy. Pasted text matches output exactly. Green checkmark appears briefly. | Medium |
| TC-006 | Translation history management | 1. Perform 3 different translations. 2. Open history panel. 3. Click the second entry. | History shows 3 entries with timestamps. Clicking the second entry loads that translation into the panels. History panel closes. | Medium |
| TC-007 | Dark mode persistence | 1. Click the dark mode toggle. 2. Reload the page. | Page loads in dark mode. All components render correctly with dark theme. | Medium |
| TC-008 | Mobile layout at 375px | 1. Resize viewport to 375px width. 2. Perform a translation. | Language selectors stack vertically. Cards stack. Text is readable. Buttons are tappable (44px min). No horizontal overflow. | High |
| TC-009 | Error handling — offline translation | 1. Enable offline in DevTools Network tab. 2. Click Translate. | Toast: "No internet connection". Red "Offline" badge appears in header. No API request is made. | High |
| TC-010 | Keyboard shortcut translation | 1. Type "How are you?" in the source area. 2. Press Ctrl+Enter (Cmd+Enter on Mac). | Translation triggers immediately without clicking the button. Same result as button click. | Medium |

---

## Test Summary Template

After completing all tests, record the results below:

| Section | Total Tests | Passed | Failed | Blocked | Notes |
|---------|-------------|--------|--------|---------|-------|
| 1. Pre-Testing Setup | 5 | | | | |
| 2. Core Functionality | 17 | | | | |
| 3. Language Selection | 13 | | | | |
| 4. UI/UX | 14 | | | | |
| 5. Error Handling | 8 | | | | |
| 6. Accessibility | 8 | | | | |
| 7. Sample Test Cases | 10 | | | | |
| **Total** | **75** | | | | |

### Sign-Off

| Field | Value |
|-------|-------|
| Tester Name | |
| Date | |
| Environment | (Browser + Version, OS) |
| Overall Result | Pass / Fail / Conditional Pass |
| Critical Issues | |
| Notes | |
