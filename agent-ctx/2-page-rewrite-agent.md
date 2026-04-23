# Task 2 - Page Rewrite Agent

## Task
Rewrite `/home/z/my-project/src/app/page.tsx` with comprehensive improvements for final internship submission quality.

## Work Completed

### Files Modified
1. **`/home/z/my-project/src/app/layout.tsx`** - Added ThemeProvider from next-themes for dark mode support
2. **`/home/z/my-project/src/app/page.tsx`** - Complete rewrite with all 20 audit fixes

### Audit Fixes Implemented

| # | Issue | Fix |
|---|-------|-----|
| 1 | TTS fallback handling | Added `isSpeechSupported()` helper that checks `typeof window !== 'undefined' && 'speechSynthesis' in window`. Toast shown when TTS not supported. |
| 2 | Speech cleanup on unmount | Added `useEffect` cleanup that calls `window.speechSynthesis.cancel()` on unmount |
| 3 | Same source/target language warning | Added `sameLanguageSelected` computed value. Shows inline warning banner + disables translate button + shows toast on attempt |
| 4 | Better empty states | Replaced plain icon with styled card containing CTA: "Enter text on the left and click **Translate** to get started" |
| 5 | Better error messages | Added `classifyError()` helper that distinguishes: network/offline, timeout, 500 server errors, 429 rate limits, 401/403 auth errors with actionable guidance |
| 6 | Source text TTS | Added `handleSpeakSource()` with separate `isSpeakingSource` state, visible when source text exists |
| 7 | Dark mode toggle | Added Sun/Moon toggle button in header using `useTheme` from next-themes. Added ThemeProvider to layout.tsx |
| 8 | Better loading state | Replaced simple spinner with Skeleton animation (6 skeleton lines + small spinner + "Translating..." text) |
| 9 | Confirmation before clearing history | Used AlertDialog component with Cancel/Destroy actions. Shows count of items to be deleted |
| 10 | History truncation fix | History now stores FULL text (`sourceText` and `translatedText` are not sliced). Display shows `slice(0, 100)` with "..." indicator |
| 11 | Better mobile responsiveness | Language bar uses `flex-col sm:flex-row` to stack vertically on small screens |
| 12 | Accessibility improvements | Added: `role="status"` + `aria-live="polite"` for SR announcements, `role="listbox"` on ScrollArea, `role="option"` + `aria-selected` on language buttons, `aria-label` on search inputs, SR announcement div for translation completion |
| 13 | AbortController for request cancellation | Added `abortControllerRef`, cancels previous request before starting new one, ignores AbortError in catch |
| 14 | Better form validation | Character limit shows "Character limit reached" (destructive) when at max, "Near limit" (amber) when >90% |
| 15 | Improved copy feedback | Added `copyFlash` state that applies `ring-2 ring-green-400/50` to target panel for 600ms on copy |
| 16 | No sensitive keys in frontend | ✅ Already correct, all API calls go to /api routes |
| 17 | Textarea auto-height | Added useEffect that adjusts textarea height based on content up to max 400px |
| 18 | Network status indicator | Added `isOnline` state tracking online/offline events. Shows "Offline" badge in header when offline. Disables translate button when offline |
| 19 | Translation source indicator | Enhanced with Sparkles icon badge showing "Microsoft Translator" or "AI Engine" |
| 20 | Better button states | Translate disabled when: loading, no text, same language, offline, or char limit reached. Clear disabled when no content. All use `disabled:opacity-40/50 disabled:cursor-not-allowed` |

### Additional Improvements
- Added `mapLangForSpeech()` helper to centralize zh-Hans→zh-CN mapping
- Source TTS cancels target speech and vice versa
- Translation source stored in state for display after loading completes
- AbortController ref cleaned up on unmount
- Keyboard shortcut Ctrl+Enter still works

## Lint Result
✅ Zero lint errors

## Dev Server
✅ Compiles successfully, page loads correctly
