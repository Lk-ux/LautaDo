# LautaDo — Project Plan

> **Status:** Planning  
> **Product direction:** Independent, student-run campus lost-and-found platform  
> **Hard constraint:** ₹0 operating budget; no paid services or mandatory spending  
> **Initial delivery:** Mobile-friendly website / installable PWA  
> **Builder:** One-person project

## 1. Product vision

LautaDo helps people in a college community reconnect lost belongings with their owners. It starts as an independent, unofficial service and must be useful without college endorsement, staff accounts, institutional SSO, or a college-operated lost-property desk.

The platform coordinates discovery, claims, communication, and handover. It does not take physical custody of items, guarantee ownership, or represent itself as an official college service.

### Product principles

1. Independent-first: no college staff or institutional integration is required for core workflows.
2. Zero-budget by design: do not introduce paid APIs, subscriptions, domains, or infrastructure as launch dependencies.
3. Privacy by default: public listings must not expose contact details, sensitive identifiers, or ownership-proof information.
4. Human-confirmed recovery: matching suggests candidates; it never proves ownership.
5. Finder-led custody: the finder (or a clearly identified voluntary custodian) retains responsibility until handover.
6. Solo-maintainable: prefer a small, boring architecture over distributed services and operational complexity.
7. Adoptable later: keep roles and campus configuration extensible so an institution can participate in the future without rebuilding the product.

## 2. Goals and non-goals

### Goals for the first usable release

- Let a person create a lost-item or found-item report.
- Let community members browse, search, and filter public reports.
- Suggest plausible lost/found matches using explainable rules.
- Let a potential owner submit a private claim.
- Let finder and claimant communicate without publishing personal contact details.
- Let the finder assess evidence and coordinate a safe handover.
- Record handover confirmation and report status changes.
- Provide in-app notifications and a notification architecture that can support email and WhatsApp later.
- Provide basic moderation, abuse reporting, and administrative controls for the solo operator.
- Work well on mobile browsers and be installable as a PWA where supported.

### Explicit non-goals for MVP

- Official college endorsement, college SSO, or student-record integration.
- A college-operated physical lost-property office.
- The platform taking possession of items or arranging transport.
- AI/image-recognition matching.
- Native Android/iOS applications.
- Multi-college federation or complex multi-campus administration.
- Automated WhatsApp Business API messaging.
- Paid maps, analytics, email, hosting, or storage services.

## 3. Users and roles

### Community member
A registered user who can report lost/found items, browse public listings, submit claims, and participate in claim conversations.

### Finder / current custodian
The person who found an item or is explicitly identified as currently holding it. They control coordination of the handover, subject to platform safety rules. A report must distinguish the original finder from the current custodian if custody changes.

### Moderator / platform operator
Initially the builder. Can review abuse reports, hide listings, suspend accounts, resolve platform misuse, and inspect audit events. Moderator access must not imply ownership of or unrestricted access to private claim evidence.

### Future institutional roles
Future optional roles may include campus staff, department moderators, or designated lost-property custodians. None is required for MVP.

### Identity language
Email or Google account verification proves control of an account, not current enrollment at a college. Do not display a "verified student" badge unless enrollment is independently verified through an approved institutional process. During the unofficial phase, college affiliation is self-declared.

## 4. Core user journeys

### A. Report a lost item

1. User signs in.
2. User submits item category, concise public description, colour/appearance, last-seen area, approximate date/time, and optional photo.
3. User may add private distinguishing details that are not shown publicly.
4. Report is published after basic validation and abuse checks.
5. Matching runs against active found reports.
6. The reporter receives an in-app notification and, when configured and available at zero cost, an email notification for plausible matches.
7. Reporter opens a potential match and submits a claim with private evidence.

### B. Report a found item

1. User signs in and submits category, public description, found area, approximate date/time, and optional photo.
2. User records the current custody state and a safe, general collection arrangement. Do not publish a home address or personal phone number.
3. User may record private identifying details to help distinguish the real owner.
4. Report is published and matched against active lost reports.
5. Potential claimants submit private ownership evidence.
6. Finder reviews evidence and communicates with the claimant.
7. Finder and claimant arrange a safe public handover.

### C. Claim and handover

1. Claimant selects a found report and submits evidence privately.
2. Finder receives a notification and reviews the claim.
3. Finder may ask follow-up questions through a claim-scoped private conversation.
4. Finder accepts or rejects the claim, recording a reason category. Rejection must not expose private evidence.
5. For an accepted claim, the parties coordinate a safe collection location and time.
6. The platform may generate a short-lived, one-time handover code. The code is an additional check, not proof of ownership by itself.
7. Both parties confirm the item was handed over. If only one party confirms, show the record as awaiting confirmation rather than completed.
8. The report is closed as returned. A dispute or incorrect status can be reported to moderation.

### D. Custody changes

A finder may voluntarily deposit an item at a public, authorized location or transfer it to another custodian. Record who currently holds the item and the general collection location. Do not imply that a location is officially affiliated with the college unless that is confirmed.

## 5. Reporting and listing requirements

### Lost report fields

- Item category (required)
- Short title (required)
- Public description (required)
- Colour / visible characteristics (optional)
- Last-seen campus area (required; choose from configured locations or "Other")
- Approximate date/time last seen (required, allow approximate/unknown)
- Photo (optional)
- Private distinguishing details (optional)
- Preferred contact method (platform conversation by default)
- Report status and timestamps

### Found report fields

- Item category (required)
- Short title (required)
- Public description (required)
- Colour / visible characteristics (optional)
- Found campus area (required)
- Approximate date/time found (required, allow approximate/unknown)
- Photo (optional)
- Private identifying details (optional)
- Current custodian (required)
- Custody status and safe, general collection arrangement (required)
- Report status and timestamps

### Privacy split

Public listing data and private verification data must be stored and authorized separately, or protected with equivalent strict access controls.

Never publish:
- Phone numbers, personal email addresses, home addresses, or live location.
- Student ID cards, government identity documents, payment cards, bank details, passwords, or account recovery information.
- Serial numbers, unique marks, contents, or other details deliberately reserved for ownership verification.
- Unredacted images containing sensitive personal data.

Images must be validated by actual file type, size-limited, and processed server-side before they are served. Normalize/re-encode images and strip EXIF and all other embedded metadata, including GPS coordinates and device information, from both listing photos and evidence images unless a documented, narrowly justified exception is approved. Serve only processed outputs; original uploads must never be publicly accessible through a storage URL. Private evidence must not be stored in a public bucket. Add an automated test that uploads an image containing EXIF GPS/device metadata and verifies that the publicly served processed image contains none of that metadata.

## 6. Matching

Start with deterministic, explainable matching; do not use AI in MVP.

Candidate signals:
- Category compatibility (strong signal)
- Text similarity between title and public description
- Colour / visible characteristics
- Campus-area proximity using a maintained location hierarchy
- Date/time proximity
- Optional compatible attributes

The matching service should:
1. Compare active lost reports with active found reports.
2. Exclude incompatible categories and closed/expired reports.
3. Calculate a weighted score with documented weights.
4. Return ranked candidates with a short explanation (e.g. category, area, and date align).
5. Avoid revealing private details in match cards or notifications.
6. Allow users to dismiss an irrelevant suggestion.
7. Never automatically approve a claim or mark an item as recovered.

Weights and thresholds are configuration, not hard-coded assumptions. Evaluate precision and missed matches during the pilot before tuning.

## 7. Claims, communication, and trust

- Claims are private to the claimant, finder/current custodian, and specifically authorized moderators when necessary.
- Claim evidence is private and should be minimized; ask for only what is needed.
- Support evidence such as a distinctive mark, original photo, receipt, serial number, or accurate description of private contents, depending on item type.
- Do not require a receipt for ordinary low-value belongings.
- Higher-value or sensitive items should prompt stronger evidence and a cautious in-person handover.
- A claim decision belongs to the finder/current custodian in the independent operating model. The platform provides guidance and records the decision; it does not adjudicate legal ownership.
- Provide claim-scoped text communication rather than exposing personal contact details or building a general-purpose chat system.
- Add rate limits, report/claim abuse controls, blocking or moderation tools, and an appeal/report path.
- Avoid public trust scores that could be gamed or unfairly stigmatize users.

### Claim lifecycle and competing claims

- Allow multiple pending claims for a found report, but permit at most one claim in the `accepted` state at any time.
- Enforce this invariant in PostgreSQL with a partial unique index on the found-report identifier for rows whose status is `accepted`; application-level checks alone are insufficient.
- Accept a claim in a database transaction that rechecks eligibility and updates the claim atomically. Concurrent attempts must result in exactly one success; the losing attempt receives a clear conflict response and leaves all claim/report state unchanged.
- Define and validate allowed transitions (for example: `pending` to `accepted`, `rejected`, or `withdrawn`; `accepted` to `withdrawn` only through an explicit, audited action when the handover will not proceed). Do not permit arbitrary status updates.
- When an accepted claim is withdrawn, record the actor, timestamp, and reason, then explicitly return the report/claim workflow to a state in which another pending claim may be reviewed. Preserve the audit history.
- Notify affected parties when a competing claim is no longer eligible for acceptance. Do not automatically reject pending claims merely because another claim was accepted; make their status and next steps clear to the finder.

## 8. Handover safety and custody

The platform does not guarantee the safety of an in-person exchange. Provide clear guidance:
- Prefer daytime handovers in busy, public campus locations.
- Do not ask users to meet at a private residence or share home addresses.
- Do not publish personal phone numbers.
- Encourage stronger proof for expensive electronics, keys, identity documents, and other sensitive property.
- Do not ask users to share passwords, PINs, OTPs, or account access.
- Both parties should inspect and confirm the item before completion.
- A handover code is supplementary and must not replace evidence or judgment.

Track:
- Current custodian and custody status.
- Accepted claim and decision timestamp.
- Handover location as a general public place, not a private address.
- Handover code issuance/expiry and redemption state, if implemented.
- Confirmation by each party and timestamps.
- Dispute or moderation flag.

## 9. Notifications

Build a provider-independent notification dispatcher around application events. Store user preferences and delivery outcomes. Avoid sending sensitive claim evidence or private descriptions in notification content.

### Channels

| Channel | MVP approach | Cost policy |
|---|---|---|
| In-app | Build first | Must remain free |
| Browser push | Optional after core workflows; permission-based | Use standards/browser capabilities; no paid push vendor |
| Email | Desired channel; add only with a working, verified sender and a genuinely free quota | No paid SMTP/domain dependency |
| WhatsApp | Provide voluntary share-to-WhatsApp links for public listings | No API charge |
| WhatsApp automated notifications | Defer | Not a zero-cost launch dependency; official platform eligibility and charges may apply |

Potential notification events:
- Plausible match found.
- New claim received.
- New claim conversation message.
- Claim accepted/rejected.
- Handover awaiting confirmation.
- Handover confirmed.
- Report expiring or archived.
- Moderation action affecting the user's report/account.

Use deduplication keys and retry-safe delivery. Notification failure must never block report submission, claim submission, or handover updates.

## 10. Zero-budget operating constraints

₹0/month is a hard target, not a promise of unlimited free capacity or uptime.

Rules:
- Do not require a paid domain; use a provider subdomain initially.
- Do not require a credit card or paid plan where avoidable.
- Do not use pay-as-you-go services that can create an unexpected bill.
- Verify current free-tier limits, inactivity/pause rules, quotas, commercial-use terms, and account eligibility before selecting providers.
- Add quota monitoring and graceful degradation.
- Compress and resize uploads; set conservative image limits.
- Keep database exports and a documented restore procedure. Do not assume free-tier automatic backups exist.
- If a provider's free tier changes, the system must be portable enough to migrate.
- Treat free-tier providers as replaceable adapters, not as product logic.
- Never claim a provider is permanently free.

### Provisional implementation stack

Choose the simplest stack after validating current free-tier terms:
- Frontend: React + TypeScript + Vite, mobile-first PWA.
- Data/auth/storage: Supabase Free (PostgreSQL, Auth, Storage), subject to current limits and public-user auth configuration.
- Hosting: Cloudflare Pages/Workers free offering or another verified static-hosting free tier.
- Source control: GitHub.
- Email: optional provider adapter; no email-dependent account activation until delivery is reliable at ₹0.
- WhatsApp: share links initially; official API later only if it can be operated within the zero-budget constraint.

Google OAuth is a candidate authentication method, but provider setup, OAuth consent configuration, and account eligibility must be tested. Do not assume that a provider's default test email service is suitable for public signups.

### Cost and reliability trade-off

If a free service pauses, reaches quota, or becomes unavailable:
- Keep browsing of already-cached/static information where practical.
- Show a clear service-unavailable message for affected operations.
- Do not silently lose reports or claim state.
- Do not fall back to a paid service.
- Preserve data exports and migration instructions.

## 11. Suggested data model

Keep the initial schema relational and modest. Exact columns and constraints will be finalized during implementation.

- **profiles:** user ID, display name, email/provider identity reference, self-declared campus affiliation, account status, created/updated timestamps.
- **campuses:** ID, name, status, configuration. Start with one configured campus if appropriate, but avoid hard-coding a college name.
- **locations:** ID, campus ID, name, parent location ID, active flag.
- **items:** ID, category, normalized attributes where useful, created timestamp.
- **reports:** ID, item ID, report type (lost/found), reporter ID, public title/description, location ID, approximate event time, status, current custodian ID for found reports, created/updated/expiry timestamps.
- **report_private_details:** report ID, owner/reporter ID, private distinguishing details; strict row-level access.
- **report_photos:** report ID, storage object key, visibility, uploader ID, metadata.
- **matches:** lost report ID, found report ID, score, explanation codes, dismissed/active state, generated timestamp.
- **claims:** report ID, claimant ID, status, evidence reference, decision actor, decision reason category, timestamps. Enforce at most one accepted claim per found report with a partial unique index; retain multiple pending claims and audit every state transition.
- **claim_messages:** claim ID, sender ID, body, created timestamp; participants only.
- **custody_events:** report ID, from/to custodian, event type, general location, actor, timestamp.
- **handover_records:** claim ID, code hash/expiry/redemption state if used, party confirmations, timestamps.
- **notifications:** recipient ID, event type, safe payload/reference, read state, created timestamp.
- **notification_preferences:** user ID, channel, event preference, consent timestamp, opt-out timestamp.
- **notification_deliveries:** notification ID, channel, provider message reference, state, attempt count, last error category, timestamps.
- **abuse_reports:** reporter ID, target type/ID, reason, status, moderator outcome, timestamps.
- **moderation_actions:** actor ID, target, action, reason, timestamp.
- **audit_events:** actor ID, action, entity type/ID, timestamp, minimal structured metadata.

Use database constraints and explicit status transitions. Avoid hard deletes for reports involved in claims or handovers; archive or redact according to a documented retention policy.

## 12. Security and privacy requirements

- Enforce authorization on the server/database, not only by hiding UI controls.
- Use row-level security for every exposed table and test both allowed and denied access paths.
- Never put service-role or secret keys in browser code.
- Keep claim evidence and private report details inaccessible to the public.
- Use short-lived signed URLs for private files where supported.
- Validate uploads by size and actual content type; re-encode images where feasible.
- Rate-limit report, claim, message, login, and abuse-report operations.
- Protect against spam, impersonation, enumeration, XSS, CSRF where relevant, and insecure direct-object references.
- Minimize personal data collection.
- Publish a plain-language privacy notice and independent-service disclaimer before public launch.
- Define and document retention and deletion rules for every data category before the public pilot, including account deletion, closed/expired/withdrawn reports, claim evidence, uploaded files, messages, and audit records. Specify durations, responsible owner, deletion mechanism, and justified exceptions.
- Provide a way to report impersonation, unsafe conduct, scams, and inappropriate content.
- Do not expose private evidence to moderators by default; use least privilege and record sensitive access.

## 13. Main application surfaces

### Public / signed-in member
- Home: search, report actions, recent public reports.
- Browse: lost/found tabs, filters, location and date.
- Report form: lost or found.
- Report detail: public information and safe actions.
- My reports: status and editing/closure.
- My claims: submitted claims and decisions.
- Claim workspace: private conversation and evidence.
- Notifications.
- Profile and notification preferences.
- Safety, privacy, terms, and report-abuse pages.

### Moderator
- Queue of abuse reports and flagged content.
- Report hide/restore actions.
- Account suspension/unsuspension.
- Audit trail.
- Basic operational overview (open reports, unresolved claims, stale reports).
- Moderation should not become mandatory approval for ordinary reports or claims.

## 14. Development phases

### Phase 0 — Validate assumptions
- Confirm initial campus/community scope.
- Choose registration policy (open verified-email, invite code, or college-domain restriction).
- Test Google OAuth or another free authentication path.
- Verify current free-tier limits and deployment eligibility.
- Define categories, campus locations, safety guidance, and retention policy.
- Write user stories and acceptance criteria.

**Exit criteria:** a documented MVP scope and a tested path to sign in and deploy without payment.

### Phase 1 — Foundation
- Create repository structure and development conventions.
- Set up Vite, React, TypeScript, linting, formatting, and basic tests.
- Configure database migrations and environment variables.
- Implement authentication and profile onboarding.
- Implement authorization policies and test fixtures.
- Build responsive navigation and design system.

**Exit criteria:** users can sign in, see their profile, and access only authorized data.

### Phase 2 — Reports and discovery
- Implement lost/found report creation and editing.
- Add safe image upload and private/public data separation.
- Implement report detail pages, browsing, search, and filters.
- Add report lifecycle and expiry/archive behavior.

**Exit criteria:** members can safely create, find, and manage reports.

### Phase 3 — Matching and claims
- Implement deterministic matching and explanations.
- Add private claim submission and evidence.
- Add claim-scoped messaging.
- Implement finder decisions and dispute/abuse reporting.

**Exit criteria:** a plausible owner can contact a finder and submit evidence without exposing private data.

### Phase 4 — Handover and notifications
- Add custody tracking and handover workflow.
- Add mutual handover confirmation and optional one-time code.
- Add in-app notification events and preferences.
- Add browser push if it works reliably on target mobile browsers.
- Add email provider adapter only after a verified zero-cost sending path is tested.
- Add WhatsApp share links; do not block release on official API messaging.

**Exit criteria:** a complete report-to-return journey works without staff or paid messaging.

### Phase 5 — Hardening and pilot
- Test authorization and privacy boundaries.
- Test abuse, duplicate reports, concurrent competing claim acceptance (including a database-level assertion that only one can succeed), and custody changes.
- Test image upload processing with EXIF GPS/device metadata and verify the publicly served output has all embedded metadata removed; verify original uploads are not publicly accessible.
- Verify retention/deletion jobs and user deletion/correction requests against the documented policy before the public pilot.
- Test quota exhaustion, provider downtime, export, and restore.
- Conduct accessibility and mobile usability checks.
- Pilot with a small, voluntary student community.
- Collect feedback and measure successful returns.

**Exit criteria:** no critical privacy/security defects; users can complete the core journey; recovery process is understandable.

### Phase 6 — Later improvements
Only prioritize based on pilot evidence:
- Better matching and duplicate detection.
- Additional languages.
- Optional institutional roles/SSO.
- Multiple campuses.
- Official WhatsApp notifications if eligibility and cost permit.
- Analytics and image-assisted matching.
- Additional moderation automation.

## 15. MVP acceptance criteria

The MVP is ready for a limited pilot when:

1. A user can register/sign in through the selected no-cost method.
2. A member can create, edit, and close a lost report.
3. A member can create and manage a found report with current custody information.
4. Public users cannot read private distinguishing details or claim evidence.
5. Users can browse and filter reports on a narrow mobile screen.
6. The system suggests candidate matches without claiming certainty.
7. A claimant can submit private evidence.
8. Only the claimant and finder/current custodian can access the claim conversation, except narrowly authorized moderation access.
9. A finder can accept or reject a claim with an auditable decision.
10. Both parties can confirm a handover; one-sided confirmation is not shown as completed.
11. No workflow requires college staff.
12. Users can report abuse and the operator can moderate.
13. Notification delivery failures do not block core workflows.
14. No paid service or credit-card-backed usage is required to complete the MVP journey.
15. Database export and restore steps are documented and tested.
16. At most one claim can be accepted per found report, including under concurrent acceptance attempts; valid state transitions and audited withdrawal/reopening are enforced.
17. A documented retention/deletion policy covering reports, evidence, photos, messages, accounts, and audit records is approved and implemented before the public pilot.
18. Listing and evidence images are processed to remove embedded metadata, and tests confirm public outputs contain no EXIF/GPS/device metadata and originals are not publicly accessible.
16. The product clearly states that it is independently operated and not an official college service.

## 16. Pilot metrics

Measure outcomes, not vanity metrics:
- Reports created by type.
- Percentage of found reports with a current custodian.
- Candidate matches opened and dismissed.
- Claims submitted, accepted, rejected, and disputed.
- Confirmed returns.
- Median time from found report to confirmed return.
- Stale/uncollected items.
- Abuse reports and moderation response time.
- Notification delivery success by channel.
- Free-tier usage and quota headroom.

Define denominators carefully. For example, a recovery rate should use eligible found reports in a fixed cohort, not all reports ever created.

## 17. Open decisions

These are intentionally unresolved until confirmed:

- Registration: open verified account, invite code, or college-domain restriction.
- Authentication: Google OAuth or another verified no-cost option.
- Initial campus scope and campus/location taxonomy.
- Whether non-students may browse, report, or claim.
- Whether phone verification is needed (avoid paid SMS).
- Report retention and archive durations must be decided and documented during Phase 0; they are not deferrable beyond the public pilot.
- Which categories require stronger proof or special handling.
- Whether browser push is worth its permission and platform limitations.
- Whether any email provider can reliably send to arbitrary users within a true ₹0 setup.
- Whether official WhatsApp API onboarding is available and affordable (not an MVP assumption).

## 18. Risks and mitigations

| Risk | Mitigation |
|---|---|
| No institutional trust | Clear independent-service disclaimer; transparent rules; community pilot |
| Fraudulent claims | Private evidence, finder judgment, safe handover guidance |
| Finder disappears or keeps item | Custody state, reminders where available, clear expectations; platform cannot enforce physical custody |
| Spam and fake reports | Rate limits, abuse reporting, moderation, account controls |
| Sensitive data exposure | Public/private split, RLS, private storage, minimal collection |
| Free-tier pause or quota exhaustion | Monitoring, graceful degradation, exports, migration path |
| Email/WhatsApp costs or onboarding barriers | Provider adapters; in-app first; WhatsApp share links; no paid dependency |
| Solo maintainer overload | Automate routine flows; narrow MVP; no mandatory manual approval queue |
| Low adoption | QR/shareable listing links, student-group outreach, simple reporting flow |
| Misrepresentation as official | Independent branding and explicit disclaimer |

## 19. Guiding decision

When choosing between a feature that increases convenience and one that adds cost, privacy risk, or ongoing maintenance, prefer the smallest safe solution that keeps the core recovery journey working at ₹0.

**The first milestone is not an advanced platform. It is one real person successfully returning one real item to its owner, with no staff involvement and no paid service.**
