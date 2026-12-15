ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS impact_verified BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.scans
  ADD COLUMN IF NOT EXISTS impact_verified BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.projects
  ALTER COLUMN co2_saved SET DEFAULT 0;

REVOKE INSERT, UPDATE ON public.projects FROM anon, authenticated;
GRANT INSERT (
  user_id,
  slug,
  title,
  description,
  category,
  difficulty,
  cost,
  time_required,
  materials,
  before_image_url,
  after_image_url
) ON public.projects TO authenticated;

REVOKE INSERT ON public.scans FROM anon, authenticated;
DROP POLICY IF EXISTS "users insert own scans" ON public.scans;

DROP POLICY IF EXISTS "profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "users read own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()));
REVOKE SELECT ON public.profiles FROM anon;

DROP POLICY IF EXISTS "likes viewable by everyone" ON public.likes;
CREATE POLICY "users read own likes"
  ON public.likes FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));
REVOKE SELECT ON public.likes FROM anon;

DROP POLICY IF EXISTS "comments viewable by everyone" ON public.comments;
CREATE POLICY "users read own comments"
  ON public.comments FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));
REVOKE SELECT ON public.comments FROM anon;

CREATE OR REPLACE VIEW public.community_profiles
WITH (security_barrier = TRUE)
AS
SELECT id, display_name, avatar_initials
FROM public.profiles;

CREATE OR REPLACE VIEW public.community_comments
WITH (security_barrier = TRUE)
AS
SELECT
  c.id,
  c.project_id,
  c.body,
  c.created_at,
  COALESCE(p.display_name, 'ReLoop maker') AS author_display_name,
  COALESCE(p.avatar_initials, 'RL') AS author_avatar_initials
FROM public.comments AS c
LEFT JOIN public.profiles AS p ON p.id = c.user_id;

CREATE OR REPLACE VIEW public.community_project_metrics
WITH (security_barrier = TRUE)
AS
SELECT
  p.id AS project_id,
  COALESCE(l.like_count, 0)::INTEGER AS like_count,
  COALESCE(c.comment_count, 0)::INTEGER AS comment_count
FROM public.projects AS p
LEFT JOIN (
  SELECT project_id, COUNT(*) AS like_count
  FROM public.likes
  GROUP BY project_id
) AS l ON l.project_id = p.id
LEFT JOIN (
  SELECT project_id, COUNT(*) AS comment_count
  FROM public.comments
  GROUP BY project_id
) AS c ON c.project_id = p.id;

GRANT SELECT ON public.community_profiles TO anon, authenticated;
GRANT SELECT ON public.community_comments TO anon, authenticated;
GRANT SELECT ON public.community_project_metrics TO anon, authenticated;