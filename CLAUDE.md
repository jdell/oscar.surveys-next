# CLAUDE.md — oscar.surveys-next

> Token-based survey delivery app. No login required.
> Participants land on `/s/{token}` from an emailed/texted link, complete the
> survey, and submit. Mobile-first.

## ⚠️ This is Next.js 16

The Next.js installed here has breaking changes from earlier major versions. Before writing routing/middleware/server code, check `node_modules/next/dist/docs/`. Notable differences:

- `middleware.ts` is renamed to **`proxy.ts`** (exported as `proxy`). Lives at `src/proxy.ts`.
- `cookies()` from `next/headers` is **async**.
- Page props `params` and `searchParams` are **Promises** in App Router. Always `await` them.
- React 19.

## Stack

- Next.js 16 (App Router, `src/` layout)
- React 19, TypeScript 5
- Tailwind CSS v4
- shadcn/ui (on `@base-ui/react`)
- `react-hook-form` + `zod` for the submit-route schema
- `sonner` for toasts
- `lucide-react` for icons

## Architecture

```
src/
  proxy.ts                     — security headers (CSP-lite); no auth
  app/
    layout.tsx                 — branded shell (centered, sky-blue header, footer)
    page.tsx                   — landing ("Enter your survey link")
    not-found.tsx              — 404 ("Survey not found")
    s/[token]/
      page.tsx                 — loads survey via api.getSurveyByToken; handles
                                 not-found / completed (HTTP 409) / error states
      complete/page.tsx        — thank-you page (reads ?lang= for translation)
    api/submit/
      route.ts                 — POST proxy → oscar.apii /survey-responses
  components/
    survey/
      survey-runner.tsx        — main client component: progress, answers state,
                                 localStorage resume, submit
      question-renderer.tsx    — dispatches to the right question component
      radio-question.tsx       — single-choice radio group
      checkbox-question.tsx    — multi-choice checkbox list
      text-question.tsx        — free-text Textarea
      info-question.tsx        — informational block (no input)
      progress-bar.tsx         — "Question N of M" + percent + Progress
      survey-navigation.tsx    — Previous / Next / Submit
      language-switcher.tsx    — EN / ES toggle
    ui/                        — shadcn components
  lib/
    api.ts                     — fetch wrapper, ApiError, getSurveyByToken,
                                 submitSurveyResponse
    types.ts                   — Survey, SurveyQuestion, SurveyAnswer,
                                 SurveySubmission, QuestionType enum
    i18n.ts                    — small EN/ES translations table for UI chrome
    token.ts                   — UUID-format guard
    utils.ts                   — cn() helper
```

## Survey flow

1. User opens `/s/{uuid-token}` on phone.
2. `src/app/s/[token]/page.tsx` (server component) validates the token format
   (UUID) and calls `getSurveyByToken(token)`.
   - 404 → render not-found page
   - 409 → render "already completed" panel
   - 200 → pass survey to `<SurveyRunner>` (client)
3. `SurveyRunner` shows one question at a time with a progress bar.
   - Answer state is kept in component state.
   - On every change, state is persisted to `localStorage` under
     `oscar.survey:{token}` so the user can resume on the same device.
   - When resuming, an `<Alert>` is shown with a "Start over" button.
4. On Submit, `POST /api/submit` (Next route handler) forwards the
   `{ token, selectedAnswerIds, textResponses }` payload to the oscar.apii
   `/survey-responses` endpoint. On success the localStorage entry is cleared
   and the user is redirected to `/s/{token}/complete?lang=...`.

## Question types (from oscar.apii)

| Code | Type     | UI                           |
| ---- | -------- | ---------------------------- |
| 0    | Single   | RadioGroup                   |
| 1    | Multiple | Checkbox list                |
| 2    | Text     | Textarea (optional)          |
| 3    | Info     | Informational panel, no input |

Single and Multiple questions are required to proceed; Text is optional; Info
shows no helper badge and never blocks.

## Commands

```bash
npm run dev           # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Environment

Copy `.env.local.example` → `.env.local`:

```
API_BASE_URL=https://cpc-oscar-api-staging.azurewebsites.net
NEXT_PUBLIC_APP_NAME=Oscar Surveys
```

`API_BASE_URL` is server-only — survey loads happen in the server component;
submissions go through `/api/submit` which calls the API server-side. The
client never sees the API URL.

## Related projects

- `../oscar.apii` — .NET API. Endpoints: `GET /surveys/link/{token}`,
  `POST /survey-responses`.
- `../oscar.cloud/apps/oscar-surveys` — the Angular implementation this app
  replaces.
- `../oscar.portal` — org-admin Next.js app (shares UI patterns).
- `../oscar.admin` — super-admin Next.js app.
