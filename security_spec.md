# Security Specification — Dementia Compass Cloud Backup

## Data Invariants
1. **Default Deny**: Every unmatched path is denied (`allow read, write: if false`).
2. **Verified Identity Ownership**: Only authenticated users with `email_verified == true` and `request.auth.uid == userId` can read, create, update, or delete their own `/users/{userId}` document or `/users/{userId}/journalEntries/{entryId}` documents.
3. **No User Enumeration / Blanket Reads**: `allow list` on `/users` is forbidden; `allow get` on `/users/{userId}` is strictly restricted to the owning user (`email` PII isolated to owner).
4. **Master Gate on Subcollections**: Creating or updating a `JournalEntry` requires the parent `/users/{userId}` profile document to exist (`exists(/databases/$(database)/documents/users/$(userId))`).
5. **Immutable Ownership & Creation Timestamps**: `uid` / `userId` and `createdAt` cannot change after creation; `createdAt` and `updatedAt` must match server `request.time`.
6. **Strict Schema & Bounds**: Unknown/shadow keys are rejected (`hasOnly`), strings obey `maxLength` (`text <= 2000`, `tag <= 60`, `displayName <= 120`, `email <= 254`), and `completedDecoders` is bounded (`size() <= 20`).

## Dirty Dozen Attack Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated read/write**: Read `/users/userA` or `/users/userA/journalEntries/n1` with `auth == null`.
2. **Unverified email write**: Create `/users/userA` with `auth.token.email_verified == false`.
3. **Cross-user profile read (PII leak)**: User B (`uid: "userB"`) attempts `get(/users/userA)`.
4. **User directory scraping**: Signed-in user attempts `list(/users)`.
5. **Identity spoofing on profile create**: User B writes `/users/userB` with `{ uid: "userA", ... }`.
6. **Shadow field injection ("Ghost Field")**: User A creates `/users/userA` with extra key `isAdmin: true`.
7. **Unbounded array poisoning**: User A updates `/users/userA` with `completedDecoders` containing 21+ items or non-string element `[123]`.
8. **Path ID poisoning**: User A writes `/users/userA/journalEntries/bad$id` with invalid characters or >128 chars.
9. **Cross-user journal list scraping**: User B queries `list(/users/userA/journalEntries)`.
10. **Journal entry without parent profile**: User A creates `/users/userA/journalEntries/n1` before `/users/userA` exists.
11. **Client timestamp forgery**: User A creates journal entry with `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time`.
12. **Immutable field tampering / payload bloat**: User A updates `/users/userA/journalEntries/n1` attempting to mutate `userId`, `createdAt`, or set `text` length > 2000.
