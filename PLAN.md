# LautaDo — Project Plan

> **Status:** Planning  
> **Product direction:** Independent, community-operated lost-and-found service for the PSIT community  
> **Hard constraint:** ₹0 operating budget; no paid services or mandatory spending  
> **Initial delivery:** Mobile-friendly website / installable PWA  
> **Builder:** One-person project

## 1. Product vision

LautaDo helps people reconnect lost belongings through incidents that have a reasonable connection to PSIT Kanpur. A report may qualify because the owner has a genuine connection to PSIT, regardless of where the item was lost or found, or because the loss or discovery happened on campus or in circumstances directly connected to visiting, using, or participating in PSIT activities. This also allows a visitor or other non-PSIT person to recover an item lost in a PSIT-related context. LautaDo is not a general Kanpur lost-and-found board: an unrelated item does not qualify merely because it was lost or found somewhere in Kanpur.

The platform starts as an independent, unofficial service and must be useful without college endorsement, staff accounts, institutional SSO, or a college-operated lost-property desk. It coordinates discovery, claims, communication, and handover. It does not take physical custody of items, guarantee ownership, or represent itself as an official college service.

### Initial eligibility and community scope

- Start with one community: PSIT Kanpur. Do not build multi-college administration for the MVP.
- A lost or found report is eligible when it has a reasonable PSIT connection through either the person involved or the circumstances of the incident:
  1. **Person-based connection:** There is a reasonable, good-faith basis to believe the owner has a genuine connection to PSIT. The item may have been lost or found anywhere; no campus, commute, city, or other geographic boundary applies to this route.
  2. **Context-based connection:** The item was lost or found on PSIT premises, during a PSIT-related event or activity, or in the immediate vicinity in circumstances directly connected to visiting, accessing, leaving, or using the campus. Under this route, the owner does not need to be associated with PSIT.
- The context-based route includes visitors, parents, event attendees, transport passengers, and other non-PSIT people whose belongings are lost or found in a PSIT-related context. “Immediate vicinity” is assessed by the circumstances and direct connection to the campus, not by an arbitrary kilometre radius. Being somewhere in Kanpur, by itself, is not enough.
- Any kind of item may be reported under either route; there is no closed item-category eligibility list. Category-specific safety, privacy, and ownership-evidence safeguards still apply.
- Anyone may submit an eligible report, including on behalf of another person. Do not require the reporter, finder, or potential owner to be a student, or require institutional proof merely to submit a report or claim.
- Ownership is assessed separately for each claim using relevant, private, item-specific evidence. Authentication, email verification, and institutional affiliation are not proof of ownership.
- Where the PSIT connection is not apparent, the platform may ask for a brief, non-sensitive explanation of the person-based connection or incident circumstances. Do not ask users to publish private identity details or sensitive ownership evidence.
- Reports with neither a reasonable person-based nor context-based PSIT connection are outside the MVP scope, even if they were lost or found in Kanpur.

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
A registered user who can submit eligible lost/found reports, browse public listings, submit ownership claims, and participate in claim conversations. Report eligibility depends on the PSIT connection of the owner or the incident context, not on the reporter's student status.

### Finder / current custodian
The person who found an item or is explicitly identified as currently holding it. They control coordination of the handover, subject to platform safety rules. A report must distinguish the original finder from the current custodian if custody changes.

### Moderator / platform operator
Initially the builder. Can review abuse reports, hide listings, suspend accounts, resolve platform misuse, and inspect audit events. Moderator access must not imply ownership of or unrestricted access to private claim evidence.

### Future institutional roles
Future optional roles may include campus staff, department moderators, or designated lost-property custodians. None is required for MVP.

### Identity and verification language

- Authentication establishes that a person can access an account through the configured sign-in provider. It does not establish control of a separately entered email address unless that address is verified.
- Email verification establishes control of an email address; it does not establish PSIT enrollment, institutional affiliation, trustworthiness, or ownership of an item.
- No student-enrollment verification process is approved for the MVP. College affiliation may be self-declared but must not be presented as independently verified.
- Do not display public identity, student-status, or trust badges in the MVP.
- Ownership is assessed separately for each claim using relevant evidence. Account or email verification is never a substitute for ownership evidence.

## 4. Core user journeys

### A. Report a lost item

1. User signs in.
2. User submits item category, concise public description, colour/appearance, last-seen place or area, approximate date/time, and optional photo. The location may be on or off campus, may be entered as free text, and may be marked “Other / Unknown” when unavailable.
3. The report qualifies when either the owner has a genuine PSIT connection, regardless of where the item was lost, or the loss occurred in a context directly connected to PSIT, such as a campus visit, PSIT activity, or the immediate campus vicinity. The owner does not need to be a PSIT member under the context-based route.
4. User may add private distinguishing details that are not shown publicly.
5. Report is published after basic validation, eligibility, and abuse checks.
6. Matching runs against active found reports.
7. The reporter receives an in-app notification and, when configured and available at zero cost, an email notification for plausible matches.
8. Reporter opens a potential match and submits a claim with private evidence.

### B. Report a found item

1. User signs in and submits category, public description, found place or area, approximate date/time, and optional photo. The location may be on or off campus, may be entered as free text, and may be marked “Other / Unknown” when unavailable.
2. The report qualifies when either there is a reasonable basis to believe the owner has a genuine PSIT connection, regardless of where the item was lost or found, or the loss or discovery occurred in a context directly connected to PSIT, such as on campus, during a PSIT activity, or in the immediate campus vicinity. For example, a visitor's item lost near campus may be reported even if a PSIT member finds it later elsewhere. The owner does not need to be a PSIT member under the context-based route.
3. User records the current custody state and a safe, general collection arrangement. Do not publish a home address or personal phone number.
4. User may record private identifying details to help distinguish the real owner.
5. Report is published and matched against active lost reports after basic validation and abuse checks.
6. Potential claimants submit private ownership evidence.
7. Finder reviews evidence and communicates with the claimant.
8. Finder and claimant arrange a safe public handover.

### C. Claim and handover

1. Any person, including a visitor or someone acting on the owner's behalf, may select a found report and submit relevant ownership evidence privately. The claimant does not need a PSIT affiliation; the report must be eligible and the claim is assessed on its evidence.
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
- Last-seen place or area (required when known; allow free-text locations inside or outside PSIT and “Other / Unknown” when unavailable)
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
- Found place or area (required when known; allow free-text locations inside or outside PSIT and “Other / Unknown” when unavailable)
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
- Location proximity or context when meaningful; location may help establish context-based PSIT eligibility, but is not a universal geographic boundary or proof of ownership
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

- **profiles:** user ID, display name, email/provider identity reference, optional self-declared PSIT connection, account status, created/updated timestamps. Self-declared affiliation is not verification.
- **campuses:** ID, name, status, configuration. Configure PSIT Kanpur as the initial community; keep the model extensible without building multi-college administration for the MVP.
- **locations:** ID, optional campus ID, category, name/description, optional parent location ID, active flag. Support standalone locations and places outside campus; a strict campus/building/floor/room hierarchy is not required.
- **items:** ID, category, normalized attributes where useful, created timestamp.
- **reports:** ID, item ID, report type (lost/found), reporter ID, public title/description, optional configured location ID plus a safe free-text/normalized location description, approximate event time, status, current custodian ID for found reports, created/updated/expiry timestamps.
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
- Adopt the two-route PSIT connection rule for both lost and found reports: an item qualifies when its owner has a genuine PSIT connection, regardless of where it was lost or found, or when the loss/finding occurred on campus, during a PSIT-related event or activity, or in the immediate vicinity in circumstances directly connected to visiting, accessing, leaving, or using campus. The context-based route includes non-PSIT owners such as visitors and parents. No arbitrary kilometre radius or closed item-category eligibility list applies; category-specific safety, privacy, and ownership-evidence safeguards still apply.
- Use open registration. Anyone may browse public reports and create an account; sign-in is required to report or claim. Do not require email verification, invite codes, or a college-domain address for the MVP.
- Allow anyone, including non-students and people reporting on someone else's behalf, to browse, submit eligible reports, and claim items using private, item-specific ownership evidence. A claimant's PSIT affiliation is not required.
- Do not display public identity, student-status, or trust badges. Clearly distinguish authentication, email verification, institutional affiliation, and item ownership.
- Keep two account roles for the MVP: Community Member and Moderator / Platform Operator. Finder and current custodian are report-level responsibilities, not account roles.
- Use flexible locations: configured categories and standalone places, optional parent-child relationships, free-text locations inside or outside campus, and Other / Unknown. Do not require a campus-only location hierarchy.
- Test Google OAuth or another free authentication path.
- Verify current free-tier limits and deployment eligibility.
- Adopt the item taxonomy, configured-location rules, claim evidence guidance, safe-handover rules, and proposed retention schedule in [the Item Taxonomy, Safety and Data-Retention Policy](docs/policies/item-safety-privacy-retention.md). The Project Operator must explicitly approve the retention periods, and deletion controls must be implemented and tested before the public pilot.
- Write user stories and acceptance criteria.

**Exit criteria:** the decisions above are documented, public wording clearly states the independent operating model and verification limits, and there is a tested path to sign in and deploy without payment.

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

1. A user can register/sign in through the selected no-cost method; email verification is not mandatory.
2. Anyone can browse public reports without an account.
3. A signed-in community member can create, edit, and close a lost report.
4. A signed-in community member can create and manage a found report with current custody information.
5. Any kind of found item may be reported when either the owner has a genuine PSIT connection, regardless of where the item was lost or found, or the loss or discovery occurred in a context directly connected to PSIT, including campus premises, PSIT activities, or the immediate campus vicinity; the owner need not be a PSIT member under the context-based route. For example, a visitor's item lost near campus may be reported even if a PSIT member finds it later elsewhere.
6. Any kind of lost item may be reported when either the owner has a genuine PSIT connection, regardless of loss location, or the loss occurred in a context directly connected to PSIT, including campus premises, PSIT activities, or the immediate campus vicinity; a visitor or other non-PSIT owner may therefore report and claim an item lost in a PSIT-related context.
7. Reports with neither a reasonable person-based nor context-based PSIT connection are outside the MVP scope, even if the incident occurred somewhere in Kanpur.
8. Anyone, including non-students and people reporting on someone else's behalf, can browse, submit eligible reports, and claim items using relevant private ownership evidence; student status or email verification is not proof of ownership.
9. Public users cannot read private distinguishing details or claim evidence.
10. Users can browse and filter reports on a narrow mobile screen, including reports with free-text or unknown locations.
11. The system suggests candidate matches without claiming certainty or treating location as proof of ownership.
12. A claimant can submit private evidence.
13. Only the claimant and finder/current custodian can access the claim conversation, except narrowly authorized moderation access.
14. A finder can accept or reject a claim with an auditable decision.
15. Both parties can confirm a handover; one-sided confirmation is not shown as completed.
16. No workflow requires college staff, institutional SSO, or college endorsement.
17. Users can report abuse and the operator can moderate.
18. The product does not display public identity, student-status, or trust badges.
19. Notification delivery failures do not block report submission, claim submission, or handover updates.
20. No paid service or credit-card-backed usage is required to complete the MVP journey.
21. Database export and restore steps are documented and tested.
22. At most one claim can be accepted per found report, including under concurrent acceptance attempts; valid state transitions and audited withdrawal/reopening are enforced.
23. The retention/deletion schedule in [the Item Taxonomy, Safety and Data-Retention Policy](docs/policies/item-safety-privacy-retention.md) is explicitly approved by the Project Operator and implemented/tested for reports, evidence, photos, messages, accounts, backups, and audit records before the public pilot.
24. Listing and evidence images are processed to remove embedded metadata, and tests confirm public outputs contain no EXIF/GPS/device metadata and originals are not publicly accessible.
25. The product clearly states that it is independently operated and not an official PSIT service.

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

## 17. Deferred decisions and remaining open decisions

A deferred decision is not automatically a future task. Keep the simpler MVP approach unless the stated trigger occurs. Deferred items must not postpone security, privacy, moderation, or retention safeguards required before the public pilot.

| Decision | MVP approach | Why it is deferred | Revisit / decision point | Owner |
|---|---|---|---|---|
| Mandatory email verification | Do not require it | Adds signup friction and is not needed for the core in-app recovery journey | Revisit if account abuse, recovery, or communication problems demonstrate a concrete need | Project operator |
| Phone verification | Do not require it | Avoids unnecessary collection and paid SMS dependency | Revisit only if a demonstrated abuse or account-security problem cannot be handled more simply | Project operator |
| Student or institutional verification | No verification process or public student-status badge | No approved enrollment-check process or institutional relationship exists | Revisit if a formal institutional relationship or clearly justified need emerges | Project operator |
| Multi-college administration | Configure one PSIT community | No second community is ready to use the service | Revisit when another community is ready to pilot LautaDo | Project operator |
| Advanced moderation and fraud detection | Basic report hiding, abuse reporting, and account suspension | Complex systems add maintenance before abuse patterns are known | Revisit when actual abuse exceeds what the operator can reasonably handle | Project operator |
| Reputation scores and public trust badges | Do not display them | Account and email verification do not establish trustworthiness or ownership | Revisit only if evidence shows a genuine need and a fair, defensible design is available | Project operator |
| Detailed location hierarchy and exhaustive catalogue | Categories, standalone locations, optional parent-child relationships, free-text locations, and Other / Unknown | A strict campus hierarchy does not fit all real-world places and is not needed to test the core journey | Revisit if users repeatedly struggle to describe or find locations | Project operator |
| Additional notification channels and automation | Build only the in-app functionality needed for the core journey | External channels add cost, consent, deliverability, and maintenance concerns | Revisit after the core report-to-return workflow is working and users demonstrate a need | Project operator |
| Special workflows for particular item categories | General claim and handover process, with stronger evidence and cautious handling for valuable or sensitive items | Separate workflows should be driven by observed risks | Review category safeguards before the public pilot; add dedicated workflows only where the risk justifies them | Project operator |
| More sophisticated matching | Deterministic, explainable matching | Real usage is needed to evaluate missed and irrelevant matches | Revisit after pilot data is sufficient to assess precision and missed matches | Project operator |
| Authentication provider | Select and test a no-cost provider; do not make email verification a product requirement | Provider setup, eligibility, and operational reliability need validation | Decide before Phase 1 authentication implementation | Project operator |
| Report, evidence, and account retention periods | Document and implement a retention/deletion policy before the public pilot | Exact periods depend on the data categories and operational needs | Decide before the public pilot; this is a release requirement, not an optional future enhancement | Project operator |
| Browser push | In-app notifications first | Browser support and permission prompts may not justify the added work | Revisit after the core notification flow is tested on target mobile browsers | Project operator |
| Email delivery provider | No email-dependent workflow; use in-app notifications first | A reliable sender and genuinely free quota are not yet validated | Decide before implementing email notifications in Phase 4 | Project operator |
| Official WhatsApp API | Voluntary share links only | Eligibility, onboarding, and ongoing charges are not MVP assumptions | Revisit only if an affordable, eligible path and user demand are established | Project operator |

The following decisions are settled for the MVP and must not remain listed as open alternatives: one initial PSIT community; eligibility through either a person-based PSIT connection or a PSIT-related incident context; no arbitrary geographic radius for the context-based route; open registration without mandatory email verification; non-student access; no public identity/trust badges; and the two-role account model.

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
