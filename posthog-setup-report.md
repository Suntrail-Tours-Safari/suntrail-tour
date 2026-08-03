# PostHog setup report

PostHog product analytics was initialized for the Next.js App Router, with anonymous lead-form conversion events, global client exception autocapture, and a starter dashboard.

## Installed and initialized

- Installed `posthog-js` (`^1.409.4`) and `posthog-node` (`^5.47.2`) with npm; both are recorded in `package.json` and `package-lock.json`.
- Browser initialization lives in `instrumentation-client.ts` and reads `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` from the environment. The configured values are present in `.env`, and the variable names are documented in `.env.example`.
- Initialization keeps the SDK defaults and enables `capture_exceptions: true`. Missing configuration is handled as a development error and a production no-op.
- No server-side event instrumentation was added: successful client submissions were selected as the source of truth to avoid duplicates.
- No CSP directives or reverse proxy were configured.

## Events instrumented

These are the events defined in `.posthog-wizard-cache/.posthog-events.json` and added after successful form responses. The run did not observe events arriving in PostHog, so capture is instrumented but unconfirmed.

| Event | What it measures | File |
|---|---|---|
| `contact_form_submitted` | A visitor successfully submits the general contact form. | `components/forms/ContactForm.tsx` |
| `quote_request_submitted` | A visitor successfully submits a personalized travel quote request. | `components/forms/DevisForm.tsx` |
| `availability_request_submitted` | A visitor successfully submits a circuit availability request. | `components/forms/AvailabilityForm.tsx` |

The event properties are non-PII and product-oriented. All three events remain anonymous/personless because the site has no authenticated user lifecycle or stable user ID. Names and email addresses from lead forms were not used as distinct IDs or event properties.

## User identification

Identification was skipped. Review found no login, registration, session, logout, authenticated user model, or stable user identifier. Do not identify visitors from lead-form names or email addresses.

## Error tracking

Global uncaught client exception tracking is enabled through `capture_exceptions: true` in `instrumentation-client.ts`. No additional error boundary or scattered `captureException` calls were added. The run did not observe an exception event arriving in PostHog, so error delivery remains unconfirmed.

## Dashboard

[Open the Analytics basics (wizard) dashboard](https://eu.posthog.com/project/237738/dashboard/864708)

The dashboard contains five wizard-tagged insights: lead submissions over time, contact submissions by destination, quote requests by destination, availability requests by circuit, and a lead-form journey funnel. The insights use a rolling 30-day range and may initially be empty until events arrive.

## What the run verified—and did not verify

### Verified by the run

- npm installation completed and both SDK packages are present in the manifest and lockfile.
- The configured PostHog environment keys are present.
- The source contains one successful-submit capture for each planned lead-form event.
- The initialization and event changes were reviewed for minimal scope, browser-only SDK usage, non-PII properties, and the Next.js App Router pattern.
- Dashboard creation and attachment of all five insights succeeded. One transient insight creation failure was retried successfully.
- The application compiled successfully during the build before TypeScript checking reached the unrelated generated declaration failure.

### Not verified by the run

- No live browser or PostHog ingestion verification was performed; no event was observed arriving in PostHog.
- No successful production build completed end-to-end because TypeScript checking was blocked by the malformed generated declaration described below.
- No lint run completed, and no test suite run was recorded.

## Build and tooling conflicts

`npm run build` compiled successfully twice after the review fix, but TypeScript checking failed while parsing the pre-existing generated file `.next/dev/types/routes.d.ts`, which contains an invalid `sx` token. This is reported as unrelated to the PostHog changes.

`npm run lint` failed before linting because the existing obsolete `next lint` script is interpreted as a directory by Next.js 16. npm also reported six dependency audit vulnerabilities; they were not addressed because they are outside this integration.

## Issues to follow up

1. **Generated route declaration blocks type checking.** Remove/regenerate or otherwise resolve the invalid `sx` token in `.next/dev/types/routes.d.ts`; until then, a complete production type-check/build result cannot be established.
2. **Event and error delivery are unconfirmed.** The run verified source instrumentation only, not ingestion. If events do not arrive, investigate the browser runtime, environment values, ad blockers, and deployment configuration.
3. **Lint command is incompatible with Next.js 16.** Replace or update the existing lint script before relying on lint results.
4. **No stable attribution exists.** This is intentional for the current public marketing site, but the three anonymous events cannot be tied to authenticated users unless a stable, non-PII user identifier is introduced later.

## Before you merge

- [ ] Run a full production build and resolve any lint or type errors introduced by generated code or the integration; specifically inspect `.next/dev/types/routes.d.ts` for the invalid `sx` token.
- [ ] Run the test suite and update mocks or fixtures if the instrumented successful-submit handlers require it; inspect `components/forms/ContactForm.tsx`, `components/forms/DevisForm.tsx`, and `components/forms/AvailabilityForm.tsx`.
- [ ] Set `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` in every deployment environment, not only local `.env`; confirm the exact names in `.env.example` and `instrumentation-client.ts`.
- [ ] Submit each lead form in a deployed/browser session and confirm `contact_form_submitted`, `quote_request_submitted`, and `availability_request_submitted` appear in PostHog; review the capture calls in the three form files.
- [ ] Trigger a representative client exception and confirm error tracking receives it; preserve `capture_exceptions: true` in `instrumentation-client.ts`.
