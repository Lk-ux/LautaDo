# Phase 0 decision record: zero-cost stack

**Checked:** 2026-12-20  
**Status:** Provisional provider selection; deployment and authentication acceptance tests are still outstanding.  
**Constraint:** No paid plan, card-backed pay-as-you-go service, paid domain, paid email, or vendor dependency that can silently create a bill.

## Decision

Use **React + TypeScript + Vite** for the PWA and **Cloudflare Pages Free** for static hosting. Use the Pages `*.pages.dev` address initially. Keep the site static: do not add Pages Functions, Workers, or other runtime code to the hosting project.

**Supabase Free remains the preferred database/auth/storage candidate.** Its Postgres model fits the relational data model and database-enforced claim invariant in `PLAN.md`. Supabase explicitly markets Free for hobby projects and experiments, and its Knowledge Base recommends Free for hosted Postgres side projects. That means a personal project is not, on its face, excluded from the Free plan. There is, however, wording to clarify: Section 3(e) of the current Terms of Service describes the service as primarily for business/professional use and asks customers to represent that their use relates to a trade, business, craft, or profession rather than as a consumer. Those official statements are difficult to reconcile for a purely personal or volunteer-run public community service. This is an ambiguity, not evidence that Supabase prohibits all personal projects. Continue to treat Supabase Free as the preferred candidate; for LautaDo's public non-commercial use, seek written clarification from Supabase before public launch if practical. Do not switch providers solely because of the generic wording, and do not upgrade or add a payment method to resolve the question.

Use Supabase Auth with public registration. Google OAuth is the first social-login candidate, using only `openid`, `email`, and `profile`. Do not request Google Drive, Contacts, or scopes beyond basic identity. With an External app left in Testing, Google's basic-identity exception allows any Google account to authorize these scopes without being added to the test-user list; the usual tester warning and seven-day authorization expiry do not apply. This makes the basic-scope flow viable for public evaluation while the app is in Testing, although Google Workspace administrator policies or account-level restrictions can still block access. For a branded production app, determine whether Google requires Brand Verification for the intended consent-screen presentation. If verification is required, Google requires ownership verification for domains associated with the app home page, privacy policy, terms, OAuth redirect URIs, and JavaScript origins. A `pages.dev` site and Supabase's shared `supabase.co` callback may be domains LautaDo cannot independently verify; confirm the exact configuration before selecting Google as the launch sign-in method. If those constraints prevent a viable setup, evaluate GitHub OAuth (which requires users to have GitHub accounts) or email/password with email confirmation disabled. The latter avoids an email-sending dependency but does not provide email-based password recovery until a genuinely free SMTP path is validated.

This record is a provider decision and test plan; it is **not** evidence that an application has been deployed or that a live OAuth flow has passed.

## Selected services and current limits

| Layer | Selection | Free allowance / relevant terms | Operational decision |
|---|---|---|---|
| Frontend | React + TypeScript + Vite | Already the provisional choice in `PLAN.md`; no separate hosted runtime required | Build static assets to `dist/`; keep secrets out of the browser bundle |
| Static hosting | Cloudflare Pages Free | 500 builds/month; one concurrent build; 20-minute build timeout; 20,000 files/site; 25 MiB maximum asset; static-asset requests are free and unlimited | Use `pages.dev`; use GitHub integration; do not add Functions |
| Database | Supabase Postgres Free | Two Free projects total (one can be used for development and one for production); 500 MB database per project; shared CPU (500 MB RAM) | Start with one project; keep schema in checked-in SQL migrations |
| Database region | Supabase region selected at project creation | Mumbai (`ap-south-1`) is the preferred region for the initial PSIT/Kanpur audience; project region cannot be changed in place | Select deliberately before creating the production project; a later region change requires a new project and data migration |
| Auth | Supabase Auth Free | 50,000 monthly active users; social OAuth providers included | Open signup; no college-domain restriction or email verification requirement |
| File storage | Supabase Storage Free | 1 GB storage; 50 MB maximum file size; 5 GB uncached egress and 5 GB cached egress per billing cycle | Optional photos only; resize/re-encode before upload; keep private evidence in a private bucket with strict authorization |

| Supabase availability | Free-plan operational caveat | Low-activity projects can be paused after a seven-day window; a few requests a day may help but are not a guarantee | Show a maintenance/unavailable state; retain export and restore steps |
| Backups | Manual | Supabase Free has no automatic daily backups; database dumps do not include Storage object bytes | Export database and download object files separately; keep encrypted copies outside GitHub; test restore before pilot |

Do not assume Supabase Free includes managed image transformations. Treat image processing as an application responsibility: keep uploads disabled until a server-side validation/re-encoding path and private-object access controls are implemented and tested. For the first development slice, text-only reports and claim evidence are acceptable.

Supabase Free usage is tracked at the organization level for relevant quotas. The pricing page lists 5 GB uncached egress, 5 GB cached egress, and 1 GB file storage. If a Free organization exceeds a quota, Supabase provides a grace period and may then restrict service (including API requests returning HTTP 402) rather than bill Free-plan overages automatically. Restrictions can affect the projects in the organization. This is an availability failure, not a safe substitute for monitoring. Do not upgrade to clear a quota restriction.

Cloudflare Pages static assets are free and unlimited, but Pages Functions are billed as Workers. Workers Paid starts at US$5/month; the Free Workers allowance is 100,000 requests/day with 10 ms CPU per request. Avoid Functions entirely for the initial static site. If a future feature needs server-side logic, assess it explicitly before enabling it.

## Authentication and public signup

### Google OAuth candidate

1. Create an External OAuth consent configuration, not an Internal-only Workspace app.
2. Request only `openid`, `email`, and `profile`.
3. Register the site's exact HTTPS origin as an Authorized JavaScript origin.
4. Register the Supabase project's exact callback URL as the Authorized redirect URI, then enter the client ID and secret in Supabase Auth. Keep the client secret server-side in Supabase; never put it in Vite environment variables exposed to the browser.
5. Allow the `pages.dev` production origin and localhost only where needed; remove temporary origins before launch.
6. Test a new Google account that is not on the test-user allowlist, plus an existing account, sign-out, refresh, and return-to-app redirect.

For External apps in Testing, the default behavior is a 100-test-user allowlist, tester warning, and seven-day authorization expiry (including refresh tokens). Google documents an explicit exception when the app requests only the basic identity scopes `openid`, `email`, and `profile` (also represented by `userinfo.email` and `userinfo.profile`): any Google account can authorize without being on the allowlist, users do not see the tester warning, and authorizations do not expire after seven days. This exception also applies when using Sign in with Google for authentication. It stops applying as soon as the app requests any additional OAuth scope. Google Workspace administrators and account-level security settings can still prevent authorization.

For wider public production distribution, an External app can be published; basic identity scopes do not require sensitive/restricted-scope verification. Brand Verification is separate: Google says it is required for an External, Published app that wants to display a logo or display name on the consent screen. When Brand Verification is required, Google requires ownership verification of the domains associated with the app home page, privacy policy, terms, OAuth redirect URIs, and JavaScript origins. Do not infer that the basic-scope exception waives production branding/domain requirements. In LautaDo's proposed configuration, confirm whether the `pages.dev` app origin and the Supabase `supabase.co` callback can meet Google's exact authorized-domain verification requirements before relying on branded Google sign-in. An app published without verified branding may still be accessible with basic scopes, but its verified app name/logo will not be displayed; confirm the actual console status before launch.

### No-email fallback

Supabase Auth supports email/password without requiring email confirmation. If Google OAuth is blocked by domain verification, a temporary fallback is public email/password registration with email confirmation disabled. This deliberately does **not** prove control of the entered email address. Do not label email as verified, do not use it as proof of PSIT affiliation or ownership, and do not expose it publicly. Password-reset mail remains unavailable until a free sender and quota have been verified. GitHub OAuth is another no-cost option but excludes users who do not have GitHub accounts.

## Commercial terms, eligibility, and payment risk

- **Supabase personal/side-project guidance versus Terms wording:** Supabase's pricing page calls Free suitable for hobby projects/experiments and passion projects/simple websites, and its Knowledge Base explicitly recommends Free for hosted Postgres side projects. Section 3(e) of the current Terms of Service nevertheless describes the platform as primarily for business/professional use and contains a customer representation that use is for a trade, business, craft, or profession, not as a consumer. Read together, the official materials are inconsistent or at least unclear for a volunteer-run public community service such as LautaDo. This should not be summarized as 'personal projects cannot use Supabase Free'; Supabase expressly promotes Free for personal-style hobby and side projects. For LautaDo, obtain written clarification if practical before public launch, but do not treat the Terms wording alone as a confirmed prohibition or switch providers solely on that basis.
- **Cloudflare terms:** the reviewed Self-Serve Subscription Agreement does not state a non-commercial-only restriction for Pages in the sections reviewed, but Free Services may be withdrawn at Cloudflare's discretion and are supplied without a service guarantee. The Acceptable Use Policy applies. This is not an SLA or a promise that the Free tier is permanent.
- **Card/account eligibility:** current pricing/docs establish that the selected plans have $0 tiers, but they do not conclusively establish that every new account in every region can complete signup without a payment method. That must be checked in the actual account setup. Stop if either provider requires a payment method for the intended free setup; do not enter one just to proceed. No education credit or trial credit is assumed.
- **No surprise bills:** keep Supabase organizations on Free and do not purchase add-ons. Do not enable Workers Paid, Pages Functions, Supabase custom domains, paid SMTP, or Firebase Blaze. A Free-tier quota breach should result in degraded service, not an automatic upgrade.
- **Commercial-use conclusion:** Cloudflare's Free service remains subject to its AUP and the right to withdraw Free Services. Supabase's hobby/side-project guidance and Section 3(e) wording should both be considered; the mismatch warrants clarification for LautaDo but does not establish that personal projects are forbidden. No legal advice is provided by this record.

## Alternatives considered

### Firebase Spark

Firebase Spark does not require payment information to start most Firebase features. Firestore's no-cost allowance includes 1 GiB stored data, 50,000 document reads/day, 20,000 writes/day, 20,000 deletes/day, and 10 GiB/month outbound transfer. However, Cloud Storage for Firebase now requires the pay-as-you-go Blaze plan to provision or use a default bucket. This fails the no-billing requirement for the planned listing-photo and private-evidence storage. Spark remains a possible **text-only** fallback if uploads are explicitly deferred; it is not selected for the current product scope.

### Cloudflare D1 + R2

This is the fallback to investigate if Supabase's terms are unsuitable. D1 Free includes 5 million rows read/day, 100,000 rows written/day, 5 GB total storage, and 10 databases; the Workers Free runtime has a 100,000 requests/day quota. R2 Standard Free includes 10 GB-month storage, 1 million Class A operations/month, 10 million Class B operations/month, and free internet egress. R2 is metered beyond its free allowances, so this is not approved until payment-method eligibility and a hard no-charge operating process are verified in the account; do not assume R2 overages are automatically blocked. D1/R2 remove the relational BaaS dependency, but the project would need to implement and maintain authentication, authorization, private-object delivery, data validation, and the image-processing pipeline itself. R2's r2.dev public URL is rate-limited and intended for development, not production; a production custom domain would also conflict with the no-paid-domain target unless a domain were already available. This is materially more engineering and security work for a solo maintainer, so it is not the first choice.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Supabase Free pauses after low activity over seven days | Document manual restore; do not promise uninterrupted availability; monitor actual usage |
| Quota exhaustion can restrict requests | Monitor usage; resize images; cap uploads; cache public content; degrade gracefully |
| No automatic database backups | Make periodic encrypted CLI dumps; export Storage object bytes separately; run a restore rehearsal |
| Provider lock-in | Keep SQL migrations, use standard Postgres, avoid Supabase-only features unless justified; document object-key mapping |
| Google OAuth production approval | Use basic scopes only; complete brand/domain verification; test a non-allowlisted account after publishing; do not treat Testing as production approval |
| No email sender | Keep email optional; no account activation, claim, or recovery flow may depend on email until a sender is tested |
| Supabase hobby-project guidance and Terms wording are not fully aligned | Treat Free as suitable for hobby/side projects per Supabase's pricing/KB; request clarification for LautaDo's public volunteer use if practical; retain export/restore and migration notes |

## Acceptance-test status

| Acceptance criterion | Status as of 2026-12-20 |
|---|---|
| Provider decision and current free-tier limits documented | **Documented** — Supabase Free is explicitly positioned for hobby/side projects; its broader Terms wording is flagged for clarification for LautaDo's public non-commercial use |
| Test deployment without payment | **Not run** — repository currently has no application code or deployment configuration |
| Public signup and sign-in proven | **Not run** — no application, Supabase project, or OAuth client credentials are present |
| No paid API/domain/email/storage dependency | **Design decision only** — no live end-to-end test yet |
| Pausing, quota exhaustion, missing automatic backup, and exit risks documented | **Documented** — restore/export rehearsal remains outstanding |

### Phase 0 exit gate — implementation unblocked

Phase 0 should establish that the chosen direction can be implemented without violating the ₹0 constraint. It should not require a complete disaster-recovery rehearsal before application development begins.

1. Continue with Supabase Free as the preferred candidate. For LautaDo's public volunteer-run use, request written clarification about the interaction between the Free-plan hobby/side-project guidance and Terms of Service Section 3(e) before public launch. Do not infer that personal projects are prohibited or switch providers solely because of the broad wording.
2. Create the provider accounts while staying on Free and verify that no payment method is required. Do not add a card.
3. Build the smallest Vite PWA shell and deploy it to a `pages.dev` preview.
4. Create the Supabase project in the selected region; configure public signup and the selected auth provider. Test with a non-allowlisted Google account if Google is chosen; record the consent-screen status and any warnings. Test a non-Google fallback if Google cannot be published.
5. Add a minimal test table and verify authorized and unauthorized reads/writes, including that private Storage objects are not publicly accessible if Storage is enabled.

**Phase 0 is complete when the provider accounts, static deployment, and at least one viable sign-in path have been demonstrated without a payment method, and the key product/security decisions in `PLAN.md` are documented.** This unblocks Phase 1; it does not authorize a public pilot.

### Public-pilot readiness gate — required before real users depend on the service

- Obtain written clarification from Supabase about LautaDo's public volunteer-run use, or select and validate an alternative provider if the answer is unsuitable.
- Implement and test database authorization for all exposed tables and private object access.
- Prove the one-accepted-claim-per-found-report invariant under concurrent attempts.
- Define and implement retention, deletion, abuse reporting, moderation, and safe-handover procedures.
- Keep uploads disabled until server-side validation, re-encoding/metadata removal, and private-original access controls pass tests.
- Export a database dump and Storage-object archive; restore both into a separate Free project and document the procedure and gaps.
- Verify quota, pause, downtime, and recovery behavior; retain a tested no-cost operating path.

**A successful Phase 0 proof is not production approval. Do not invite a public pilot until the public-pilot readiness gate and the MVP acceptance criteria in `PLAN.md` are satisfied.**


## Primary-source references

Provider limits and terms were checked on 2026-12-20. Re-check them before launch because free tiers and contractual terms can change.

- [Supabase pricing](https://supabase.com/pricing) — project count, database, MAU, egress, storage, backups, pause period.
- [Supabase free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) — inactivity and restore behavior.
- [Supabase Free-plan backups FAQ](https://supabase.com/kb/faqs/platform/free-plan-backups) — manual CLI backup guidance.
- [Supabase egress usage and quota handling](https://supabase.com/docs/guides/platform/manage-your-usage/egress) — free quotas, grace period, restriction behavior.
- [Supabase Terms of Service, Section 3(e)](https://supabase.com/terms) — broad business/professional-use and non-consumer representation; read alongside the Free-plan hobby/side-project guidance.
- [Supabase KB: free hosted Postgres for a side project](https://supabase.com/kb/faqs/platform/free-postgres-for-side-projects) — Supabase explicitly recommends Free for side projects.
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/) — builds, deployment retention, file count, and asset size.
- [Cloudflare Pages Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/) — static requests versus Functions billing.
- [Cloudflare Workers pricing and limits](https://developers.cloudflare.com/workers/platform/pricing/) — Free and Paid plan distinction.
- [Google OAuth app state overview](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview) — Testing versus Published behavior and the basic-identity-scope exception.
- [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) — test-user, warning-screen, and seven-day-expiry exception for basic identity scopes.
- [Google OAuth production policy compliance](https://developers.google.com/identity/protocols/oauth2/production-readiness/policy-compliance) — scope review, domain ownership, and production homepage requirements.
- [Google brand verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification) — when verification applies and which associated domains must be verified.
- [Google sensitive-scope verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification) — sensitive/restricted-scope review requirements.
- [Firebase Spark and Blaze plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) — no-payment-information claim, quota shutoff, and billing-plan behavior.
- [Cloud Storage for Firebase billing requirements](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024) — Blaze requirement for default-bucket access.
- [Cloud Firestore free quota](https://firebase.google.com/docs/firestore/pricing) — storage, read/write/delete, and egress allowances.
- [Cloudflare D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) — Free request and storage quotas.
- [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/) — free storage/operation quotas and pay-as-you-go rates.
- [Cloudflare R2 public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/) — public r2.dev is for non-production use.
