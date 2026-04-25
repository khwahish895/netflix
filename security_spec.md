# Security Specification: Netflix Clone

## 1. Data Invariants
- Users can ONLY read and write their own profile, watchlist, and history.
- `userId` in paths MUST match the authenticated user's `uid`.
- Document IDs must be valid (alphanumeric, limited length).
- Timestamps must be server-generated (`request.time`).
- Mandatory fields (movieId, title) must be present on creation.

## 2. The "Dirty Dozen" Payloads (Testing Denials)

### User Profile
1. **Identity Spoofing**: Attempt to create a user profile with a `uid` that doesn't match `request.auth.uid`.
2. **Resource Poisoning**: Attempt to use an extremely long `uid` ( > 128 chars).
3. **Invalid Type**: Attempt to set `email` as a boolean.

### Watchlist
4. **Cross-User Write**: User A tries to add a movie to User B's watchlist.
5. **Missing Fields**: Attempt to add a movie without `movieId`.
6. **Immutable Field Attack**: Attempt to update `addedAt` on an existing watchlist item.
7. **Shadow Field**: Attempt to add `isPremium: true` to a watchlist item (not in schema).

### History
8. **Unauthorized Read**: User A tries to read User B's watch history.
9. **Progress Poisoning**: Attempt to set `progress` to `-500` or `1000000`.
10. **ID Poisoning**: Attempt to use a document ID containing special characters like `../`.

### Global
11. **Unauthenticated Write**: Trying to create any resource without being signed in.
12. **Blanket Read**: Trying to list ALL watchlists across ALL users.

## 3. Test Runner (Draft)
These payloads will be verified against the rules to ensure they return `PERMISSION_DENIED`.
