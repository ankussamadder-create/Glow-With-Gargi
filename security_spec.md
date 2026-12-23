# Security Specification — GlowWithGargi

## 1. Data Invariants
1. **Video Catalog (`/videos/{videoId}`):**
   - Publicly readable so visitors can browse and watch videos without login.
   - Only verified administrators (`isAdmin()`) may create, update, or delete videos.
   - Document IDs must satisfy `isValidId(videoId)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars).
   - Required fields: `title`, `youtubeId`, `duration`, `category`, `date`, `createdAt`. No shadow fields permitted.
   - `createdAt` must equal `request.time` on creation and remain immutable on update.
2. **Newsletter Subscribers (`/subscribers/{subscriberId}`):**
   - Contains PII (`email`).
   - Visitors may `create` a valid subscription without login; `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
   - Document IDs must satisfy `isValidId(subscriberId)`.
   - Exact allowed keys: `['email', 'source', 'createdAt']`.
3. **Contact Messages (`/messages/{messageId}`):**
   - Contains PII (`name`, `email`, `message`).
   - Visitors may `create` a valid inquiry with `status == 'new'` and `createdAt == request.time`.
   - `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
   - Admin updates can only transition `status` (`new` -> `reviewed` -> `archived`) and set `updatedAt == request.time`; sender fields are immutable.
4. **Admin Records (`/admins/{adminId}`):**
   - Client writes (`create`, `update`, `delete`) are denied (`false`) to prevent privilege escalation.
   - Readable only by the owner UID or an existing verified admin.

## 2. The "Dirty Dozen" Attack Payloads
1. Unauthenticated `create` on `/videos/v1` with valid video fields -> `PERMISSION_DENIED`.
2. Non-admin signed-in user `delete` on `/videos/v1` -> `PERMISSION_DENIED`.
3. Admin `create` on `/videos/bad id with spaces!` -> `PERMISSION_DENIED`.
4. Admin `create` on `/videos/v1` with extra shadow field `{ isVerified: true }` -> `PERMISSION_DENIED`.
5. Admin `create` on `/videos/v1` with spoofed client `createdAt` timestamp -> `PERMISSION_DENIED`.
6. Unauthenticated `list` on `/subscribers` -> `PERMISSION_DENIED`.
7. Signed-in non-admin `get` on `/subscribers/sub1` -> `PERMISSION_DENIED`.
8. Unauthenticated `create` on `/subscribers/sub1` with invalid email `"not-an-email"` -> `PERMISSION_DENIED`.
9. Unauthenticated `create` on `/messages/m1` with `status: "archived"` -> `PERMISSION_DENIED`.
10. Unauthenticated `create` on `/messages/m1` with 5000-character message body -> `PERMISSION_DENIED`.
11. Signed-in user with unverified email matching admin email attempting `list` on `/messages` -> `PERMISSION_DENIED`.
12. Signed-in user attempting to self-create `/admins/{uid}` with `{ role: "admin" }` -> `PERMISSION_DENIED`.
