# Task 3-b: Improve Language Detection API Route

**Agent**: Detect Route Improver  
**Status**: Completed

## Changes Made to `/src/app/api/detect/route.ts`

### 1. Better Error Messages
- Added `getAzureErrorMessage()` helper that maps HTTP status codes to actionable messages:
  - 401 → "Azure Translator authentication failed. Please check your AZURE_TRANSLATOR_KEY."
  - 403 → "Azure Translator access denied..."
  - 429 → "Azure Translator rate limit exceeded..."
  - 503 → "Azure Translator service is temporarily unavailable..."
  - Default → includes truncated response body
- Added `getAzureErrorCode()` for programmatic error code handling (AUTH_INVALID_KEY, ACCESS_DENIED, RATE_LIMITED, SERVICE_UNAVAILABLE, AZURE_ERROR)
- Azure error body is now read with `.text().catch(() => "")` for resilience

### 2. Timeout Handling
- Added `AbortController` with configurable timeouts:
  - `AZURE_TIMEOUT_MS = 10000` (10s)
  - `LLM_TIMEOUT_MS = 30000` (30s)
- Timeout errors are caught and re-thrown with clear messages and `code: "TIMEOUT"`
- `clearTimeout()` called in `finally` blocks to prevent memory leaks

### 3. Input Validation
- Added `MAX_TEXT_LENGTH = 10000` constant for detection
- Validates `typeof text !== "string"` with `code: "INVALID_TYPE"`
- Validates empty/whitespace-only text with `code: "EMPTY_TEXT"`
- Validates text length with `code: "TEXT_TOO_LONG"`
- Added JSON parse error handling with `code: "INVALID_BODY"`

### 4. Better LLM Prompt
- Uses `role: "system"` instead of `role: "assistant"` for the system message (correct OpenAI convention)
- Handles short text (< 3 chars) with explicit instruction about Unicode/character patterns
- Handles mixed language text with `isMixed` field instruction
- Lists specific ISO 639-1 codes including zh-Hans/zh-Hant for Chinese
- Instructs LLM to use lower confidence (0.1-0.4) for ambiguous text
- Increased text sample from 500 to 1000 chars
- Strips markdown code fences from LLM output (```json blocks)
- Validates parsed fields: checks `language` is non-empty string, `score` is number in [0,1]

### 5. Confidence Threshold
- Added `LOW_CONFIDENCE_THRESHOLD = 0.3`
- If `score < 0.3`, adds `warning` field: "Low confidence detection result..."
- If text is < 3 chars but score ≥ 0.3, adds warning: "Detection based on very short text..."
- `warning` is an optional field in the `DetectResult` interface, preserving API contract

### 6. Error Response Consistency
- All error responses now use `{ error: string, code?: string }` format matching the translate route
- Error codes: INVALID_BODY, INVALID_TYPE, EMPTY_TEXT, TEXT_TOO_LONG, TIMEOUT, AUTH_INVALID_KEY, ACCESS_DENIED, RATE_LIMITED, SERVICE_UNAVAILABLE, AZURE_ERROR
- Catch-all 500 errors include `Detection failed:` prefix like translate route uses `Translation failed:`

### 7. Security Headers
- Added `withSecurityHeaders()` helper that sets `X-Content-Type-Options: nosniff`
- Applied to all response paths (success, validation errors, server errors)

### 8. Rate Limiting Comment
- Added TODO comment at top of file with specific recommendations: per-IP sliding window, next-rate-limit, Redis-backed counter, or middleware

## Preserved
- Dual-engine architecture (Azure primary, LLM fallback)
- `z-ai-web-dev-sdk` dynamic import pattern
- Original validation (empty text check)
- Same response shape (`{ language, score }`) with optional `warning` addition
- API contract: POST with `{ text: string }`, returns `{ language, score, warning? }`
