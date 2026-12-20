# LautaDo Item Taxonomy, Safety and Data-Retention Policy

> **Status:** Draft — proposed for project-operator approval  
> **Prepared:** 20 December 2026  
> **Applies to:** The initial, independently operated PSIT Kanpur community  
> **Decision owner:** Project Operator  
> **Launch rule:** This policy is not approved merely by being merged. The retention schedule must be explicitly approved and its deletion controls implemented and tested before a public pilot.

This document turns the product principles in [`PLAN.md`](../../PLAN.md) into operating rules. It is a product and engineering policy, not legal advice and not a claim that LautaDo has institutional approval.

## 1. Operating principles and eligibility

1. **Eligibility is not a closed item catalogue.** Any kind of lost or found item may be reported when it meets either PSIT connection route in `PLAN.md`: a genuine person-based PSIT connection, wherever the item was lost/found, or a direct PSIT-context connection to the incident. The location alone does not create eligibility merely because it is somewhere in Kanpur.
2. **Category controls handling and disclosure, not eligibility.** A sensitive category may have a category-only public listing, no photo, stronger evidence guidance, or referral to an issuer/authority. A dangerous or unlawful object must not be handled as an ordinary listing or handover.
3. **Finder-led custody.** The finder or named voluntary custodian keeps physical custody until a voluntary handover. LautaDo does not collect, store, transport, inspect, authenticate, or guarantee items.
4. **Privacy by default.** Public reports contain only enough information to help a genuine owner recognise a possible match. Details that distinguish the true owner remain private.
5. **No legal ownership decision.** A match, account, email address, student status, receipt, or one-time handover code does not by itself prove legal ownership. The finder/current custodian makes the practical claim decision using proportionate evidence.

## 2. Item taxonomy

Use the following stable category identifiers in forms, filters, analytics, and moderation. Keep “Other / unknown” available. The labels are deliberately broad; add a new category only when repeated real usage makes it useful.

| Category ID | Display label | Examples | Default publication and claim handling |
|---|---|---|---|
| `bags_luggage` | Bags and luggage | Backpacks, handbags, lunch bags, suitcases | A concise description and general area are normally suitable. Do not publish contents, name tags, travel documents, or address labels. |
| `clothing_accessories` | Clothing, footwear and accessories | Jackets, shoes, caps, umbrellas, spectacles, non-medical accessories | Ordinary listing. Keep distinctive marks or contents private where they could be used to impersonate the owner. |
| `books_stationery` | Books and stationery | Textbooks, notebooks, calculators, stationery | Ordinary listing. Do not expose names, phone numbers, grades, roll numbers, exam answers, or personal notes in photos. |
| `electronics` | Electronics and accessories | Phones, laptops, tablets, headphones, chargers, watches, storage devices | Sensitive by default. Never publish IMEI/serial numbers, unlock screens, notifications, account names, device contents, or recovery details. Ask for a private device-specific detail or original proof; never ask for a password or device unlock code. |
| `keys_access` | Keys and access items | Keys, keyrings, access cards, entry tokens | Restricted listing. Do not show key cuts, access-card numbers, tag codes, attached addresses, or a clue linking keys to a residence. Prefer return of institutional access cards/tokens to the issuing office or an authorised campus contact, without claiming that LautaDo is that office. |
| `identity_documents` | Identity and official documents | Student/employee ID cards, government IDs, passports, licences, certificates | Highly restricted. Do not publish or request a photo/scan of the document, full name plus identifier, barcode, QR code, date of birth, address, or document number. Prefer a safe return through the issuing authority or appropriate official channel. |
| `wallets_financial` | Wallets, cash and payment instruments | Wallets, cash, debit/credit cards, cheque books | Highly restricted. Do not publish card images, account numbers, CVV, PIN, signatures, bank details, or wallet contents. Refer a found payment card to its issuer/bank; never ask a claimant to prove ownership by sharing a PIN, OTP, or account access. |
| `valuables` | Jewellery, watches and valuables | Rings, chains, watches, collectibles, high-value accessories | Restricted listing and stronger proof. Keep brand/model, exact value, serial/engraving and unique marks private. Seek at least two independent, item-specific details, with at least one withheld from the listing. Arrange a cautious public handover. |
| `mobility` | Cycles and mobility accessories | Bicycles, helmets, cycle lights, locks, mobility accessories | General listing may show broad make/type and general area. Keep frame/serial numbers, lock combinations, keys and identifying registration details private. |
| `medical_assistive` | Medical and assistive items | Mobility aids, hearing aids, medical devices, labelled personal-care items | Restricted listing. Do not expose a person's diagnosis, prescription, patient name, dosage, medical record, or identifiable labels. Do not list prescription medicines or medical waste as ordinary found property; refer them to an appropriate responsible authority. |
| `other_unknown` | Other / unknown | Items that do not fit the above | Moderator/operator reviews publication risk and chooses a safe general description. Do not force a sensitive item into a less restrictive category. |

### 2.1 Restricted and prohibited handling

The following must not enter the ordinary claim-and-handover flow:

- Firearms, ammunition, explosives, weapons, suspected ordnance, hazardous chemicals, unknown powders/liquids, biohazards, or other items that may be dangerous or unlawful.
- Illegal drugs, controlled substances, or suspected contraband.
- Perishable, contaminated, or unsafe food, biological samples, or medical waste.
- Live animals. LautaDo is a belongings-recovery service, not an animal rescue or tracking service.

For a potentially dangerous or unlawful find, do not touch, move, open, test, transport, or arrange a private handover. Move away, keep others away where safe, and contact appropriate campus safety personnel or local emergency/competent authorities. Do not publish a precise location, handling instructions, or a photograph that invites others to approach. The platform operator may remove or restrict the report and preserve only the minimum moderation record needed to document the intervention.

A report describing a prohibited item is not an invitation to investigate it. Do not ask a user to provide more details that could facilitate handling, possession, concealment, or transfer.

## 3. Configured campus locations

The initial configured community is **PSIT Kanpur only**. Keep the location catalogue data-driven; do not hard-code a campus-wide list into application logic.

### 3.1 Location types to configure

Seed location *types* rather than claiming that unverified building names exist:

- Campus-wide / not sure
- Academic blocks and classrooms
- Library and study areas
- Laboratories and workshops
- Administration and student services
- Dining and canteen areas
- Sports facilities and grounds
- Auditorium and event spaces
- Parking and cycle stands
- Gates and entrances
- Shared spaces, corridors and common areas
- Transit / approach areas directly connected to campus
- Other / unknown

The Project Operator must verify the actual public-facing label of each named PSIT location before enabling it. Do not invent block names, room numbers, floor labels, landmarks, official collection desks, or institutional affiliations. A location may be retired without deleting historical references; mark it inactive and prevent new selections.

### 3.2 Location data and display rules

Each configured location should have: stable ID, display label, location type, optional parent ID, active/inactive state, verification date, and the operator who verified it. Parent-child relationships are optional. The form must also accept safe free text and “Other / unknown” for off-campus or unconfigured places, consistent with the person-based eligibility route.

- Store and display a broad area, not a home address, live location, room-level rendezvous, or precise coordinates.
- Generalise sensitive locations before publication. Keep any exact location needed for a claim private and disclose it only to the participants who need it.
- Do not treat a location as an official handover desk unless that status has been independently confirmed and authorised.
- Do not use GPS tracking or require users to share their live location.

## 4. Public information, private evidence and prohibited data

Keep public listing fields separate from private report details, claims, and claim messages, using separate storage or equivalent strict server-side authorization.

| Public listing (minimum necessary) | Private / restricted (participants only) |
|---|---|
| Category; short sanitised title; brief non-identifying description; general area; approximate date/time; safe custody/collection guidance; processed image only when safe | Distinguishing marks; serial/IMEI or document reference; exact contents; exact find location; claimant's answers and evidence; redacted purchase proof; private photos; claim messages; optional participant-disclosed contact details shared only in claim-scoped coordination; handover coordination |
Never publish, request, or place in notifications:

- Never require or solicit a personal phone number or personal email address as a condition of browsing, reporting, claiming, or arranging a handover. Keep any email or other identifier required by the chosen authentication provider private and separate from claim evidence; it is not proof of ownership. Default to claim-scoped in-app messaging. A participant may independently choose to share a contact detail with the other participant in that private conversation, but LautaDo must not require it or add a public/profile contact field. Never publish contact details, home addresses, live locations, or private meeting locations.
- Passwords, PINs, OTPs, recovery codes, account credentials, device unlock codes, payment credentials, or requests to pay a fee/deposit to claim an item.
- Full government or student identity documents, card numbers, bank details, CVV, signatures, QR/barcodes, or other sensitive identifiers.
- Ownership-proof details deliberately withheld from public view.
- Unredacted images showing identity, financial, medical, academic, or other sensitive personal data.

Do not use a public profile, trust score, student-status badge, email verification, or institutional affiliation as an ownership signal. Strip EXIF and all other embedded metadata (including GPS/device metadata) from every served image. Keep originals private and inaccessible through public storage URLs; do not enable uploads until the server-side validation, re-encoding, metadata removal and access-control tests in `PLAN.md` pass.

## 5. Minimum claim-evidence guidance

Request the least evidence that can reasonably distinguish the claimant from someone who merely saw the public listing.

- **Ordinary, low-value item:** ask for one relevant detail not shown publicly (for example, a distinctive mark, a specific item inside, or an accurate private description). A receipt is not mandatory. A second corroborating detail may be requested when the first is easy to guess.
- **Electronics, keys/access items, identity/financial items, or valuables:** ask for at least two independent item-specific details or proofs, with at least one detail withheld from the public listing. Use redacted purchase proof or an original photo when available. Never require a claimant to reveal a password, PIN, OTP, full ID document, account login, or sensitive financial data.
- **Medical/assistive items:** do not ask for diagnoses or medical records. If the item can be safely returned, use a non-medical identifying feature and, where practical, the issuing provider/manufacturer or authorised service route.
- **Competing claims:** keep each claim private, allow multiple pending claims, and permit no more than one accepted claim per found report. The database constraint and transaction requirements in `PLAN.md` remain mandatory.
- **Insufficient or inconsistent evidence:** the finder may ask a limited follow-up question or decline the claim. Do not publish the evidence or rejection explanation. Escalate suspected fraud, coercion, or threats to moderation.

A handover code, if implemented, is supplementary: store only a hash, make it single-use and short-lived, and never treat it as ownership proof.

## 6. Safe handover and custody

- Prefer a daytime handover in a busy, publicly accessible place. Where appropriate, choose a staffed public venue; do not imply PSIT endorsement or an official desk without confirmation.
- Never require a home visit, private residence, isolated location, or disclosure of a personal phone number.
- Do not expose precise meeting details publicly. Share necessary coordination only in the claim-scoped private conversation.
- Users should tell someone they trust about the handover. A user who feels unsafe should stop the arrangement and report it; no item is worth a risky meeting.
- Do not pay a finder, courier, or claimant fee through LautaDo. Do not follow payment links, share OTPs, or provide account access to “release” an item.
- For high-value items, both parties should inspect the item in a public place and confirm the handover in the platform. The code is not a substitute for inspection or evidence.
- Record the current custodian whenever custody changes. The platform does not take custody or promise that a finder will keep an item safe.
- If a participant is under 18, recommend involving a parent/guardian or trusted responsible adult; do not encourage a private or solo meeting.

## 7. Proposed retention and deletion schedule

**Every period below is a proposed product default, not yet an approved policy or a statement of statutory retention.** The Project Operator is the accountable owner for every category. Approval must be recorded before public-pilot launch. The mechanism must be automated where practical, monitored, and tested; merely hiding a record in the UI is not deletion.

| Data category | Proposed duration and trigger | Owner | Deletion / archive mechanism and justified exception |
|---|---|---|---|
| Public report and searchable listing | Active for up to 90 days from creation or last meaningful owner/custodian confirmation. Send a reminder about 7 days before expiry. | Project Operator | At expiry, remove from public search immediately and mark archived. Delete or irreversibly anonymise public fields within 30 days after closure/expiry. An active claim or documented dispute may keep only the necessary private case record until it is resolved. |
| Private report details and withheld ownership clues | Until the report is closed/expired and all related claims are final, then 30 days. | Project Operator | Delete the private row/fields and unlink them from the report. Keep only a minimal, non-revealing audit event if needed. A documented legal hold may delay deletion for the scoped fields only. |
| Public listing photos and other report attachments | While the listing is active; delete within 30 days after closure/expiry. | Project Operator | Delete storage objects and database references, not just the visible link. If a file is required as claim evidence, move it to the private evidence lifecycle and apply that shorter access policy. |
| Claim evidence and claimant-uploaded files | Until the claim is finally resolved/withdrawn, then 30 days. A pending claim with no participant activity for 90 days may be closed after a reminder. | Project Operator | Delete private objects and references; revoke signed URLs immediately on closure where supported. Retain longer only for a documented, scoped dispute, security incident, or legal obligation. |
| Claim metadata and decision record | 12 months after the claim becomes final. | Project Operator | Retain only claim/report IDs, state transitions, decision actor reference, reason category and timestamps; then delete or irreversibly anonymise. Do not retain evidence in this record. |
| Claim conversation messages | 90 days after the claim becomes final. | Project Operator | Permanently delete message bodies and attachments; retain only minimal event metadata if needed for the 12-month audit record. A scoped legal hold is the only routine exception. |
| Handover codes | Until redemption or expiry; code expiry should be no more than 15 minutes after issue. | Project Operator | Store a hash only. Delete the hash on redemption or promptly after expiry; retain the handover outcome, not the code. |
| Handover confirmation and custody history | 12 months after confirmed handover or final closure. | Project Operator | Retain actor references, event type, broad location and timestamps; then anonymise or delete. Never retain a private address or live location. |
| Account/profile and authentication linkage | While the account is active. On a deletion request, begin deletion immediately; delete data not needed for an open claim within 30 days. A routine open-claim exception may last no more than 90 days from the request, with review every 30 days. Delete accounts inactive for 24 months after a 30-day warning. | Project Operator | Immediately revoke sessions/disable sign-in and remove the profile from public surfaces. Within 30 days, delete account credentials, auth-provider identity and email/authentication identifiers where the provider permits, profile and contact fields, notification preferences, unrelated reports/content, and all other personal data not needed for an open claim; document any provider-side deletion limit. For each genuinely open claim, retain only its claim/report IDs, status and timestamps, current handover state, the minimum item-specific evidence or claim-message content strictly necessary to resolve or safely transfer that claim, and a pseudonymous actor reference. Restrict retained material to the other claim participant and an authorised operator. Delete unnecessary attachments, copied identifiers and contact details within 30 days. Close or transfer the claim by day 90 from the request at the latest; delete remaining claim evidence/messages and delete or irreversibly anonymise remaining personal fields by that deadline. This deletion-request deadline overrides the ordinary claim-evidence duration for the requesting user's identifiable data. No general account access may continue. Any exceptional legal hold must be separately scoped and documented under Section 7.1. |
| Notifications and delivery records | 90 days after creation or final delivery/failure state, whichever is later. | Project Operator | Delete notification payloads, provider responses and message references. Retain no claim evidence or private description in notification text. |
| Security/access logs and audit events | 12 months from the event as a proposed product retention period. | Project Operator | Restrict access, protect integrity, and record only actor/reference, action, timestamp, target and minimal security metadata. Do not log passwords, tokens, message bodies, evidence or full identifiers. This 12-month product schedule does not by itself satisfy any separate CERT-In requirement for ICT-system logging, retention, or location; see Section 8.1. |
| Abuse reports and moderation case material | 12 months after case closure. | Project Operator | Delete submitted attachments and unnecessary narrative; retain a minimal outcome/action record. Extend only for an active appeal, investigation, security incident or documented legal hold, with a review date. |
| Temporary uploads, abandoned drafts and failed-upload objects | 24 hours from creation or last processing attempt. | Project Operator | Scheduled cleanup of temporary storage and database rows. No public URL; delete abandoned multipart/chunked uploads as well. |
| Encrypted database and object backups | Rolling maximum of 35 days from backup creation. | Project Operator | Where backups are operated, encrypt them, restrict access, keep no more than five weekly copies, and purge expired copies. A restored backup must have deletion requests and expired records re-applied before the service is reopened. Do not assume provider backups include object bytes. |
| Configured item categories and campus-location catalogue | While active; inactive entries remain only while needed to interpret retained reports. | Project Operator | Disable retired labels for new reports. Delete once no retained report or audit record references them; otherwise keep a non-personal tombstone label until those references expire. |
| Privacy/support requests and deletion-request records | 12 months after the request is completed. | Project Operator | Retain request type, completion date and minimal action proof; remove unnecessary correspondence and attachments. Extend only for an active dispute or legal requirement. |

### 7.1 Retention rules that apply across the schedule

- A closure, withdrawal, return, moderation removal or expiry removes a report from public discovery immediately; the post-closure windows above are not permission to keep it public.
- A legal hold must state the record categories, exact scope, reason/legal basis, approving operator, start date and review date. Restrict the hold to necessary records, review it at least every 90 days, and delete held data promptly when the reason ends. Do not use “possible future need” as a hold.
- Any other non-routine extension of a normal deletion date for an active dispute, appeal, investigation or security incident must be approved by the Project Operator and documented with the exact data/fields retained, the reason and necessity, access restrictions, approving owner, start date, next review date and an end condition. Reassess at least every 90 days; at each review, narrow or delete data that is no longer necessary, and record why any continued retention remains proportionate. Delete the retained material promptly when the reason ends. This exception does not extend the 90-day account-deletion deadline for identifiable claim data; only a separately documented legal hold based on an actual legal obligation may do so.
- A user's deletion request must not be blocked by a desire to preserve analytics or convenience. Pseudonymise only where a specific operational/audit need remains and the retained record can no longer reasonably identify the person.
- For an account-deletion request, the 90-day open-claim period is a maximum routine exception measured from the request, not an open-ended pause. Review the necessity every 30 days, document the outcome, and close or transfer the claim by day 90. The only case material that may remain during that period is the claim/report reference, status, timestamps, handover state, minimum item-specific evidence or message content needed to resolve/transfer the claim, and a pseudonymous actor reference; delete credentials, profile/contact data, unrelated content and unnecessary attachments within 30 days. Delete the remaining claim evidence/messages and irreversibly anonymise or delete remaining personal fields by day 90. Only a separately documented legal hold based on an actual legal obligation may extend retention, limited to required records and reviewed at least every 90 days.
- Deletion must cover database rows, object storage, derived thumbnails, caches under the operator's control, search indexes, notification payloads and temporary exports. Document provider-side backup/replica limits honestly; expire those copies on the documented cycle and re-apply deletions after restore.
- Third-party processors must be reviewed for their own retention, deletion and backup practices. The operator must not promise immediate erasure from systems whose documented deletion cycle is longer.
- Use aggregated, non-identifying pilot metrics where possible. Do not retain raw personal data merely to calculate product metrics.

## 8. Legal and provider review

This schedule is a privacy-by-default product baseline. It is not a legal opinion and must be checked against the law and provider terms applicable on the actual launch date.

The Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 have phased commencement provisions. The one-year tranche in G.S.R. 843(E) and G.S.R. 846(E) took effect on **13 November 2026**: section 6(9) of the Act (registration of Consent Managers), section 27(1)(d) (the Board's function concerning breach of a Consent Manager's registration conditions), and Rule 4 (Consent Manager registration and obligations). These provisions do not, by themselves, bring the Act's general Data Fiduciary duties into force; the current LautaDo product plan does not describe LautaDo as a Consent Manager, but that role should be checked if the service model changes. The separate 18-month tranche—including the Act's core processing and Data Fiduciary provisions listed in clause (c) of G.S.R. 843(E), and Rules 3, 5–16, 22 and 23 under Rule 1(4) of G.S.R. 846(E)—is scheduled for **13 May 2027**. Re-check the Gazette for amendments before launch; do not infer that all substantive obligations are already in force.

- [Official Gazette: DPDP Act commencement notification, G.S.R. 843(E), 13 November 2025](https://egazette.gov.in/WriteReadData/2025/267647.pdf)
- [MeitY / Official Gazette: Digital Personal Data Protection Rules, 2025, G.S.R. 846(E), 13 November 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Official Gazette: Corrigendum to the Digital Personal Data Protection Rules, 2025, G.S.R. 892(E), 10 December 2025 (published 11 December 2025)](https://egazette.gov.in/WriteReadData/2025/268455.pdf) — read together with G.S.R. 846(E); among other textual corrections, it changes Rule 1(3) and 1(4) to refer to publication in the Official Gazette and does not change the commencement dates.
- [PLAN.md provider and zero-cost decision record](../decisions/0001-zero-cost-stack.md) — recheck provider retention, backups, and storage deletion behavior before deployment.

### 8.1 CERT-In logging applicability

Paragraph 4(iv) of the CERT-In Directions dated 28 April 2022 says that service providers, intermediaries, data centres, body corporates and Government organisations must enable logs for all ICT systems and maintain them securely for a rolling 180 days within Indian jurisdiction. CERT-In's FAQ says individual citizens are not covered, while its explanation of “body corporate” includes a sole proprietorship or association of individuals engaged in commercial or professional activities. The FAQ says that logs may be stored outside India if the obligation to produce them to CERT-In within a reasonable time is met (Q35). It separately says that service providers offering services to users in India need to enable and maintain logs and financial-transaction records in Indian jurisdiction (Q36). These answers should be read together and assessed against the operator's actual role and systems, not treated as a blanket conclusion that all log copies must always be in India or that offshore storage is automatically sufficient. The FAQ also gives non-exhaustive examples of relevant sources, including firewall, intrusion-prevention, SIEM, web, database, proxy, application and critical-system event logs (Q37).

LautaDo is described as an independently operated community service, but this PR does not establish the operator's legal form, whether the activity is commercial/professional, whether the operator is acting as a service provider or intermediary, or which hosting and infrastructure providers will be used. Therefore this policy does **not** conclude that the directions either apply or do not apply. Before a public pilot, the Project Operator must record a reasoned applicability assessment, including the operator's legal/operating structure and the role of relevant processors and infrastructure providers; obtain legal advice where needed; and re-check current CERT-In directions and FAQs.

If paragraph 4(iv) applies, inventory the ICT systems used to operate the service and ensure their relevant logs are enabled, protected against unauthorised access or alteration, and retained for at least the required rolling 180-day period. The inventory should consider, where present and under the operator's responsibility/control, hosting and control-plane, edge/reverse-proxy/firewall, application/API, authentication, database, object-storage, administrative-access, monitoring and security-event logs. Confirm each provider's log availability, retention, location/replica arrangements, and ability to provide records to CERT-In within the required time. Treat Indian-jurisdiction storage as the conservative implementation baseline unless a documented legal assessment confirms how the FAQ's Q35 clarification applies to the selected architecture. The proposed 12-month application security/audit retention is a separate product choice; it is not a substitute for identifying the relevant ICT-system logs or satisfying an applicable location and 180-day requirement.

- [CERT-In Directions under section 70B(6), 28 April 2022 (paragraph 4)](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)
- [CERT-In FAQs on the Cyber Security Directions, May 2022 (Q7, Q25, Q35–Q37)](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)

Before a public pilot, the Project Operator must verify whether a qualified legal review is needed, confirm the service's legal role and applicable obligations, publish a plain-language privacy notice, and check the current legal commencement position. Do not represent this document as proof of statutory compliance.

## 9. Implementation and launch checklist

- [ ] Project Operator approves or edits the proposed retention periods and exceptions in Section 7.
- [ ] Verify and approve actual PSIT campus location labels before seeding them; do not seed unverified building/room names.
- [ ] Implement active-report expiry, pre-expiry reminders, immediate public unlisting, and archive cleanup.
- [ ] Implement account deletion/deactivation, profile pseudonymisation, and user-request handling.
- [ ] Implement scheduled cleanup for report details, claim evidence, photos, messages, notifications, temporary uploads, abuse material and expired handover-code hashes.
- [ ] Implement and test backup expiry, restore-time deletion replay, and separate deletion of database and object-storage bytes.
- [ ] Add audit entries for privileged evidence access, moderation, export, deletion and legal holds; do not log sensitive content.
- [ ] Test that public users cannot access private details/evidence and that deleted storage objects cannot be retrieved through old URLs.
- [ ] Test that each retention timer is based on the documented event/trigger and that legal holds are scoped, reviewable and reversible.
- [ ] Re-check current law and provider terms immediately before the public pilot.
- [ ] Publish the user-facing safety guidance and privacy notice before accepting real reports.

Until the checklist is implemented and the proposed schedule is explicitly approved, the service must not launch a public pilot.