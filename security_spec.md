# Dewata Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. Every document in `/users/{userId}` and all nested subcollections (`visitedSpots`, `customSpots`, `itineraryDays`, `savedTranslations`) belongs strictly to the authenticated member whose `request.auth.uid == userId` (verified account or Firebase Email/Password member).
2. Subcollection documents cannot be read, listed, created, updated, or deleted unless the parent `/users/{userId}` document exists and its `ownerId == request.auth.uid` (Master Gate).
3. All document IDs (`userId`, `spotId`, `dayId`, `translationId`) must match `^[a-zA-Z0-9_\-]+$` with maximum length 128.
4. No shadow/ghost fields are accepted on `create` or `update`; every string (`displayName`, `travelBio`, `notes`, etc.) and bounded array (`savedSpotIds`, `favoriteSpotIds`, `stops`) has explicit length/size caps.
5. `ownerId`, document ID fields, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal server `request.time`.
6. `/users` collection listing is strictly denied (`allow list: if false`) to prevent enumeration.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)

1. **Identity Spoofing on User Create**: Authenticated as `userA`, attempt `create` on `/users/userB` with `{ "ownerId": "userB", ... }`.
2. **Owner Field Tampering on Subcollection Create**: Authenticated as `userA`, attempt `create` on `/users/userA/visitedSpots/uluwatu-temple` with `{ "ownerId": "userB", ... }`.
3. **Anonymous / Unauthenticated Write**: Unauthenticated or anonymous caller attempts `create` on `/users/userA`.
4. **Shadow / Ghost Field Injection**: Attempt `create` on `/users/userA/visitedSpots/tanah-lot-temple` with extra field `{ "isAdmin": true }`.
5. **Orphaned Subcollection Write (Master Gate Bypass)**: Attempt `create` on `/users/userA/itineraryDays/day-1` when `/users/userA` does not exist yet.
6. **ID Poisoning**: Attempt `create` on `/users/userA/visitedSpots/invalid..id$$$` or a 200-char ID.
7. **Denial-of-Wallet Oversized String**: Attempt `update` on `/users/userA/visitedSpots/tanah-lot-temple` with `notes` of 5,000 characters (exceeding 1,000 max), or `travelBio` exceeding 240 chars.
8. **Array Overflow**: Attempt `update` on `/users/userA` with `favoriteSpotIds` or `savedSpotIds` containing 250 items (exceeding 200 max).
9. **Value Poisoning on Update**: Attempt `update` on `/users/userA/visitedSpots/tanah-lot-temple` setting `rating: "five"` (wrong type) or `rating: 99` (out of 0..5 bounds).
10. **Immutable Field Mutation**: Attempt `update` on `/users/userA/itineraryDays/day-1` changing `createdAt` or `ownerId`.
11. **Client Timestamp Forgery**: Attempt `create` on `/users/userA/savedTranslations/tr-1` with a client-supplied past timestamp instead of `request.time`.
12. **Cross-User Read / Enumeration**: Authenticated as `userB`, attempt `get` or `list` on `/users/userA` or `/users/userA/visitedSpots`.
