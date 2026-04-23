# Task 3-a: Improve Translation API Route

## Agent: translate-route-improver

## Task
Improve the translation API route at `/src/app/api/translate/route.ts` with 10 specific enhancements.

## Work Completed

All 10 improvements implemented in a single rewrite of the route file:

1. **Better error messages** — Added `mapAzureError()` that maps HTTP status codes (401→invalid key, 403→access denied, 429→rate limited, 404→wrong endpoint, 503→unavailable) to actionable messages with `code` and `details` fields.

2. **Timeout handling** — Both `translateWithAzure` (10s) and `translateWithLLM` (30s) use `AbortController` with `setTimeout`. Timeout errors include specific codes (`AZURE_TIMEOUT`, `LLM_TIMEOUT`).

3. **Input sanitization** — Language codes are trimmed and lowercased. Both `sourceLang` and `targetLang` are validated against the `SUPPORTED_LANG_CODES` Set built from `@/lib/languages`. "auto" is rejected as a target language.

4. **Better same-language handling** — When `sourceLang === targetLang` (and not "auto"), the response now includes a `message` field: "Source and target languages are identical; translation was skipped."

5. **Rate limiting comment** — Added a comprehensive block comment above the route explaining three approaches: upstream (Cloudflare/Nginx), application-level (rate-limiter-flexible with Redis), and per-user (NextAuth).

6. **Response header security** — Added `withSecurityHeaders()` helper that sets: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cache-Control: no-store`. Applied to every response.

7. **Better LLM prompt** — Context-aware prompt generation detects: short text (≤5 chars), long text (>2000 chars), code snippets (regex for code fences and keywords), and auto-detect mode. Each edge case adds specific instructions. Special characters/HTML/placeholders/emoji preservation is explicitly instructed.

8. **Error response consistency** — All error responses use `errorResponse()` helper returning `{ error: string, code?: string, details?: string }`. Every error path uses this format.

9. **Request size limit** — Checks `Content-Length` header first (100 KB limit), then falls back to reading body as text and checking its length. Rejects oversized requests with 413 and `REQUEST_TOO_LARGE` code.

10. **Detect language with LLM** — When `sourceLang === "auto"`, the LLM prompt instructs the model to append `DETECTED_LANG:<code>` at the end. The route extracts this marker, parses the language code, removes it from the translated text, and returns it as `detectedLanguage`.

## Additional Improvements Beyond Requirements

- **Dual-engine failure handling**: When Azure fails AND LLM also fails, returns a combined error (502) with details from both engines instead of a generic 500.
- **LLM-only failure handling**: When Azure is not configured and LLM fails, returns a specific error (502) rather than falling through to the generic catch.
- **Invalid JSON body**: Gracefully handles malformed JSON with a clear error message and `INVALID_JSON` code.
- **Body read error**: Catches failures when reading the request body text.
- Error objects use `Object.assign` with `code` property for structured error propagation.

## Verification

- ESLint passes with zero errors
- Dev server compiles successfully (no compilation errors)
- Existing API contract preserved (same request/response shape)
- `MAX_TEXT_LENGTH = 5000` retained
- Dual-engine architecture (Azure primary, LLM fallback) preserved
- `z-ai-web-dev-sdk` import pattern preserved: `const ZAI = (await import("z-ai-web-dev-sdk")).default;`
