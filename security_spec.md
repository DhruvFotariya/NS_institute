# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Private User Profiles (`/users/{userId}`)**: A user profile contains PII (`email`, `displayName`) and an RBAC `role` field. Only the verified owner (`request.auth.uid == userId`) or a verified administrator may read a profile, and self-registration must strictly lock `role == 'student'` so users cannot escalate themselves to `'admin'`.
2. **Admissions (`/admissions/{admissionId}`)**: An admission application belongs strictly to `ownerId == request.auth.uid`. New applications must start with `status == 'submitted'`, use server timestamps (`createdAt == request.time`, `updatedAt == request.time`), and enforce exact field lengths/patterns matching `firebase-blueprint.json`. Once an application reaches `'enrolled'` or `'withdrawn'` (terminal states), the applicant cannot modify it further.
3. **Contact Inquiries (`/inquiries/{inquiryId}`)**: Inquiries belong to `ownerId == request.auth.uid`, must start with `status == 'new'`, and cannot be forged under another user's UID or listed across other users.
4. **Editable Layered SVG Projects (`/svgProjects/{projectId}`)**: Saved layered SVG projects belong to `ownerId == request.auth.uid`, must keep `svgMarkup` under `120000` characters, and cannot be listed or overwritten by other users.

## 2. The "Dirty Dozen" Attack Payloads (Expected: `PERMISSION_DENIED`)
1. **Privilege Escalation on User Create**: `POST /users/{uid}` with `{ role: 'admin', ... }`.
2. **Shadow Field Injection on Admission Create**: `POST /admissions/{id}` with all required keys plus extra key `approvedByAdmin: true`.
3. **Identity Spoofing on Admission Create**: `POST /admissions/{id}` where `ownerId != request.auth.uid`.
4. **Blanket List Scraping on Admissions**: `LIST /admissions` without `where('ownerId', '==', uid)`.
5. **Unverified Email Bypass**: Admin or standard write when `request.auth.token.email_verified == false`.
6. **ID Poisoning**: Document creation at `/admissions/a...` with a 200-character or invalid-character ID (`id$bad`).
7. **Timestamp Forgery**: Admission create with backdated client `createdAt != request.time`.
8. **Immortal Field Mutation**: Admission update attempting to change `ownerId` or `createdAt`.
9. **State Shortcutting**: Student updating an admission `status` directly from `'submitted'` to `'enrolled'`.
10. **Terminal State Mutation**: Student updating an admission whose existing `status` is `'enrolled'` or `'withdrawn'`.
11. **Value Poisoning / Size Exhaustion**: Updating `goals` with a 5,000-character string exceeding `maxLength: 600` or `svgMarkup` > 120,000 chars.
12. **Cross-User PII Read**: Non-admin authenticated user executing `GET /users/{otherUid}` or `GET /inquiries/{otherId}`.
