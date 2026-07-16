## Turn ReLoop into a real interactive app

This is a large change: add authentication, a real database, per-user data, and interactive uploads/likes/comments/saves. I'll enable Lovable Cloud (managed backend) and rebuild the data layer so nothing is hardcoded per user.

### 1. Backend (Lovable Cloud)

Enable Cloud and create these tables (all with RLS + grants):

- `profiles` — id (auth user), display_name, location, bio, avatar_initials, created_at
- `projects` — id, user_id, title, slug, description, category, difficulty, cost, time_required, materials (text[]), before_image_url, after_image_url, co2_saved, created_at
- `comments` — id, project_id, user_id, body, created_at
- `likes` — (project_id, user_id) unique
- `saves` — (project_id, user_id) unique
- `scans` — id, user_id, object, material, condition, result_json, image_url, created_at
- `activity` — id, user_id, kind (upload/save/like/scan/comment), project_id?, created_at

Storage bucket `project-images` (public read, authenticated write) for uploaded before/after photos.

Dashboard stats are **derived** from these tables (counts + sums), not stored separately — always accurate.

### 2. Authentication

- Email/password + Google sign-in via Lovable Cloud
- `/auth` page (sign in / sign up)
- New route layout `/_authenticated/*` for protected pages (profile, dashboard, upload)
- Trigger to auto-create `profiles` row on signup with all stats at 0
- Nav shows Sign in when logged out, avatar menu (Profile / Dashboard / Sign out) when logged in

Public pages stay public: `/`, `/community`, `/community/$slug`, `/community/denim-upcycling-guide`, `/scanner`. Liking/saving/commenting on those routes shows a "Sign in to X" CTA when logged out.

### 3. Upload Project

Replace the static "Upload project" button with a modal:
- Fields: title, description, category, difficulty, cost, time, materials (comma list), before image (required), after image (optional)
- Zod validation, upload images to storage, insert `projects` row, insert `activity` row
- On success: invalidate community + profile queries so the new card appears instantly

### 4. Community

- `/community` reads real projects from DB (newest first), keeps search + category filter
- `/community/$slug` becomes a real details page fed by DB: images, all metadata, materials, creator, like/save/share buttons, comments list + composer, "Similar projects" (same category)
- Like / save / comment are optimistic mutations; counts update instantly

### 5. Profile & Dashboard

- `/profile` shows the signed-in user only: real uploads, saves, likes, badges derived from thresholds, stats at 0 for new accounts
- `/dashboard` shows real counts for the signed-in user: projects uploaded, items reused (scans + uploads), CO₂ saved (sum), waste diverted, weekly loops from `activity` grouped by day
- Public profile viewing is out of scope for this pass (own profile only)

### 6. Scanner

Existing AI scanner keeps working. When signed in, each analysis writes a `scans` row + `activity` row so it feeds the dashboard. Signed-out users can still scan but results aren't persisted.

### 7. Demo data

Remove all hardcoded `communityPosts`, `impactStats`, `badges` from user-visible surfaces after auth. Keep the mock file only as seed for the denim guide (already static content). The `/scanner/$id` demo deep link is removed.

### Technical notes

- Server functions in `src/lib/*.functions.ts` using `requireSupabaseAuth` for writes and user-scoped reads
- Public community list uses a server publishable client with a narrow `TO anon` SELECT policy on `projects`
- TanStack Query for all reads; mutations invalidate relevant query keys for real-time UI updates
- `_authenticated/route.tsx` is integration-managed — I won't author it
- Google OAuth configured via `supabase--configure_social_auth`

### Scope confirmation

Do you want me to proceed with **email/password + Google sign-in** as the auth methods (Lovable default)? And is it OK that viewing other users' public profiles is not included in this pass (only their projects appear in the community feed with creator name)?
