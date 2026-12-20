# Phase 0 decision record: zero-cost stack

**Checked:** 2026-12-20  
**Status:** Provisional provider selection; deployment and authentication acceptance tests are still outstanding.  
**Constraint:** No paid plan, card-backed pay-as-you-go service, paid domain, paid email, or vendor dependency that can silently create a bill.

## Decision

Use **React + TypeScript + Vite** for the PWA and **Cloudflare Pages Free** for static hosting. Use the Pages `*.pages.dev` address initially. Keep the site static: do not add Pages Functions, Workers, or other runtime code to the hosting project.

**Supabase Free is the preferred database/auth/storage candidate, not yet an unconditional production approval.** Its Postgres model fits the relational data model and database-enforced claim invariant in `PLAN.md`. Before production use, the operator must confirm that Supabase's current Terms of Service are appropriate for this independently operated community service, and complete the account/no-payment-method check. If either condition fails, do not upgrade or add a payment method; revisit the Cloudflare D1/R2 option below.

Use Supabase Auth with public registration. Google OAuth is the first social-login test candidate, using only `openid`, `email`, and `profile`. Do not request Google Drive, Contacts, or other sensitive/restricted scopes. Google's published-app and domain-ownership rules mean Google sign-in is not yet approved for production on provider subdomains. If that blocks public launch, evaluate GitHub OAuth (which requires users to have GitHub accounts) or email/password with email confirmation disabled. The latter avoids an email-sending dependency but does not provide email-based password recovery until a genuinely free SMTP path is validated.

This record is a provider decision and test plan; it is **not** evidence that an application has been deployed or that a live OAuth flow has passed.

## Selected services and current limits

| Layer | Selection | Free allowance / relevant terms | Operational decision |
|---|---|---|---|
| Frontend | React + TypeScript + Vite | Already the provisional choice in `PLAN.md`; no separate hosted runtime required | Build static assets to `dist/`; keep secrets out of the browser bundle |
| Static hosting | Cloudflare Pages Free | 500 builds/month; one concurrent build; 20-minute build timeout; 20,000 files/site; 25 MiB maximum asset; static-asset requests are free and unlimited | Use `pages.dev`; use GitHub integration; do not add Functions |
| Database | Supabase Postgres Free | Two active Free projects across organizations where the account is an owner/admin; 500 MB database per project; shared CPU (500 MB RAM) | Start with one project; keep schema in checked-in SQL migrations |
| Auth | Supabase Auth Free | 50,000 monthly active users; social OAuth providers included | Open signup; no college-domain restriction or email verification requirement |
| File storage | Supabase Storage Free | 1 GB storage; 5 GB uncached egress and 5 GB cached egress per billing cycle | Optional photos only; resize/re-encode before upload; keep private evidence in a private bucket with strict authorization |
| Supabase availability | Free-plan operational caveat | Low-activity projects can be paused after a seven-day window; a few requests a day may help but are not a guarantee | Show a maintenance/unavailable state; retain export and restore steps |
| Backups | Manual | Supabase Free has no automatic daily backups; database dumps do not include Storage object bytes | Export database and download object files separately; keep encrypted copies outside GitHub; test restore before pilot |

Supabase Free quotas are shared at organization level for egress and storage. The pricing page lists 5 GB uncached egress, 5 GB cached egress, and 1 GB file storage. Exceeding Free quotas does not create automatic paid overage while the organization remains on Free: Supabase provides a grace period, then may restrict API access (including HTTP 402) until usage drops or the plan changes. That is an availability failure, not a safe substitute for monitoring. Do not upgrade to clear a quota restriction.

Cloudflare Pages static assets are free and unlimited, but Pages Functions are billed as Workers. Workers Paid starts at US$5/month; the Free Workers allowance is 100,000 requests/day with 10 ms CPU per request. Avoid Functions entirely for the initial static site. If a future feature needs server-side logic, assess it explicitly before enabling it.

## Authentication and public signup

### Google OAuth candidate

1. Create an External OAuth consent configuration, not an Internal-only Workspace app.
2. Request only `openid`, `email`, and `profile`.
3. Register the site's exact HTTPS origin as an Authorized JavaScript origin.
4. Register the Supabase project's exact callback URL as the Authorized redirect URI, then enter the client ID and secret in Supabase Auth. Keep the client secret server-side in Supabase; never put it in Vite environment variables exposed to the browser.
5. Allow the `pages.dev` production origin and localhost only where needed; remove temporary origins before launch.
6. Test a new Google account that is not on the test-user allowlist, plus an existing account, sign-out, refresh, and return-to-app redirect.

Google's current OAuth overview says External apps in Testing normally restrict access to allowlisted test users, but there is an exception for apps requesting only the basic identity scopes above. In Testing, users still see a testing warning. A Published/External/Unverified app can be accessed by any Google account; its app name and logo are not shown. The 100-user cap applies to the unverified-app case when sensitive/restricted scopes are requested.

Important: Google's production verification guidance requires ownership verification for domains associated with the home page, privacy policy, terms, redirect URIs, and JavaScript origins. Supabase's standard callback is on a shared `supabase.co` domain. A provider subdomain therefore does not by itself prove that branded production Google OAuth is acceptable. Verify the exact consent-screen configuration before relying on Google login; do not buy a domain merely to satisfy this without a separate decision.

### No-email fallback

Supabase Auth supports email/password without requiring email confirmation. If Google OAuth is blocked by domain verification, a temporary fallback is public email/password registration with email confirmation disabled. This deliberately does **not** prove control of the entered email address. Do not label email as verified, do not use it as proof of PSIT affiliation or ownership, and do not expose it publicly. Password-reset mail remains unavailable until a free sender and quota have been verified. GitHub OAuth is another no-cost option but excludes users who do not have GitHub accounts.

## Commercial terms, eligibility, and payment risk

- **Supabase commercial/eligibility caveat:** the live Supabase Terms of Service describe the services as primarily for business and professional use, and state that the customer uses them for purposes relating to a trade, business, craft, or profession rather than as a consumer. The Free pricing page separately describes the plan as suitable for hobby projects. Because LautaDo is an independent community project, the operator should read the terms and obtain written clarification from Supabase if the use does not clearly fit the business/professional wording. Do not treat the pricing page alone as a legal determination.
- **Cloudflare terms:** the reviewed Self-Serve Subscription Agreement does not state a non-commercial-only restriction for Pages in the sections reviewed, but Free Services may be withdrawn at Cloudflare's discretion and are supplied without a service guarantee. The Acceptable Use Policy applies. This is not an SLA or a promise that the Free tier is permanent.
- **Card/account eligibility:** current pricing/docs establish that the selected plans have $0 tiers, but they do not conclusively establish that every new account in every region can complete signup without a payment method. That must be checked in the actual account setup. Stop if either provider requires a payment method for the intended free setup; do not enter one just to proceed. No education credit or trial credit is assumed.
- **No surprise bills:** keep Supabase organizations on Free and do not purchase add-ons. Do not enable Workers Paid, Pages Functions, Supabase custom domains, paid SMTP, or Firebase Blaze. A Free-tier quota breach should result in degraded service, not an automatic upgrade.
- **Commercial-use conclusion:** Cloudflare's Free service remains subject to its AUP and the right to withdraw Free Services. Supabase's business/professional-use wording is the material outstanding contract question. No legal advice is provided by this record.

## Alternatives considered

### Firebase Spark

Firebase Spark does not require payment information to start most Firebase features. Firestore's no-cost allowance includes 1 GiB stored data, 50,000 document reads/day, 20,000 writes/day, 20,000 deletes/day, and 10 GiB/month outbound transfer. However, Cloud Storage for Firebase now requires the pay-as-you-go Blaze plan to provision or use a default bucket. This fails the no-billing requirement for the planned listing-photo and private-evidence storage. Spark remains a possible **text-only** fallback if uploads are explicitly deferred; it is not selected for the current product scope.

### Cloudflare D1 + R2

This is the fallback to investigate if Supabase's terms are unsuitable. D1 Free includes 5 million rows read/day, 100,000 rows written/day, and 5 GB total storage. R2 Standard Free includes 10 GB-month storage, 1 million Class A operations/month, 10 million Class B operations/month, and free internet egress. D1/R2 remove the relational BaaS dependency, but the project would need to implement and maintain authentication, authorization, private-object delivery, data validation, and the image-processing pipeline itself. R2's `r2.dev` public URL is rate-limited and intended for development, not production. This is materially more engineering and security work for a solo maintainer, so it is not the first choice.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Supabase Free pauses after low activity over seven days | Document manual restore; do not promise uninterrupted availability; monitor actual usage |
| Quota exhaustion can restrict requests | Monitor usage; resize images; cap uploads; cache public content; degrade gracefully |
| No automatic database backups | Make periodic encrypted CLI dumps; export Storage object bytes separately; run a restore rehearsal |
| Provider lock-in | Keep SQL migrations, use standard Postgres, avoid Supabase-only features unless justified; document object-key mapping |
| Google OAuth domain verification | Use basic scopes only; test with a non-allowlisted account; do not treat Testing as production approval |
| No email sender | Keep email optional; no account activation, claim, or recovery flow may depend on email until a sender is tested |
| Free-tier legal/availability changes | Re-check provider terms and quotas before pilot and periodically; retain export/restore and migration notes |

## Acceptance-test status

| Acceptance criterion | Status as of 2026-12-20 |
|---|---|
| Provider decision and current free-tier limits documented | **Partially complete** — see this record; Supabase terms suitability and account eligibility still need operator confirmation |
| Test deployment without payment | **Not run** — repository currently has no application code or deployment configuration |
| Public signup and sign-in proven | **Not run** — no application, Supabase project, or OAuth client credentials are present |
| No paid API/domain/email/storage dependency | **Design decision only** — no live end-to-end test yet |
| Pausing, quota exhaustion, missing automatic backup, and exit risks documented | **Documented** — restore/export rehearsal remains outstanding |

### Required next steps to close Phase 0

1. Confirm the Supabase Terms of Service are suitable for the operator's intended use; otherwise stop and choose the Cloudflare D1/R2 route or a text-only Firebase Spark pilot.
2. Create the provider accounts while staying on Free and verify that no payment method is required. Do not add a card.
3. Build the smallest Vite PWA shell and deploy it to a `pages.dev` preview.
4. Create the Supabase project; configure public signup and the selected auth provider. Test with a non-allowlisted Google account if Google is chosen; record the consent-screen status and any warnings. Test a non-Google fallback if Google cannot be published.
5. Add one minimal test table and verify authorized/unauthorized reads and writes; verify private Storage objects are not public.
6. Export a database dump and a Storage-object archive; restore them into a separate Free project and record the elapsed steps and any gaps.

**Phase 0 is not complete until the live deployment, signup/sign-in, and backup/restore tests pass without a payment method.**
