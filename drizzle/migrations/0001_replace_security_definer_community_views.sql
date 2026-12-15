DROP VIEW IF EXISTS public.community_profiles;
DROP VIEW IF EXISTS public.community_comments;
DROP VIEW IF EXISTS public.community_project_metrics;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS creator_display_name TEXT NOT NULL DEFAULT 'ReLoop maker',
  ADD COLUMN IF NOT EXISTS creator_avatar_initials TEXT NOT NULL DEFAULT 'RL';
ALTER TABLE public.comments
  ADD COLUMN IF NOT EXISTS author_display_name TEXT NOT NULL DEFAULT 'ReLoop maker',
  ADD COLUMN IF NOT EXISTS author_avatar_initials TEXT NOT NULL DEFAULT 'RL';

UPDATE public.projects AS project
SET creator_display_name = COALESCE(profile.display_name, 'ReLoop maker'),
    creator_avatar_initials = COALESCE(profile.avatar_initials, 'RL')
FROM public.profiles AS profile
WHERE profile.id = project.user_id;
UPDATE public.comments AS comment
SET author_display_name = COALESCE(profile.display_name, 'ReLoop maker'),
    author_avatar_initials = COALESCE(profile.avatar_initials, 'RL')
FROM public.profiles AS profile
WHERE profile.id = comment.user_id;

CREATE TABLE public.project_engagement_counts (
  project_id UUID PRIMARY KEY REFERENCES public.projects(id) ON DELETE CASCADE,
  like_count INTEGER NOT NULL DEFAULT 0,
  comment_count INTEGER NOT NULL DEFAULT 0
);
GRANT SELECT ON public.project_engagement_counts TO anon, authenticated;
GRANT ALL ON public.project_engagement_counts TO service_role;
ALTER TABLE public.project_engagement_counts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public engagement counts follow public projects"
  ON public.project_engagement_counts FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.projects AS project
    WHERE project.id = project_engagement_counts.project_id
  ));

INSERT INTO public.project_engagement_counts (project_id, like_count, comment_count)
SELECT
  project.id,
  COALESCE(likes.like_count, 0)::INTEGER,
  COALESCE(comments.comment_count, 0)::INTEGER
FROM public.projects AS project
LEFT JOIN (
  SELECT project_id, COUNT(*) AS like_count
  FROM public.likes
  GROUP BY project_id
) AS likes ON likes.project_id = project.id
LEFT JOIN (
  SELECT project_id, COUNT(*) AS comment_count
  FROM public.comments
  GROUP BY project_id
) AS comments ON comments.project_id = project.id;

CREATE OR REPLACE FUNCTION public.stamp_project_community_author()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  SELECT COALESCE(profile.display_name, 'ReLoop maker'),
         COALESCE(profile.avatar_initials, 'RL')
    INTO NEW.creator_display_name, NEW.creator_avatar_initials
    FROM public.profiles AS profile
   WHERE profile.id = NEW.user_id;
  IF NOT FOUND THEN
    NEW.creator_display_name := 'ReLoop maker';
    NEW.creator_avatar_initials := 'RL';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.stamp_project_community_author() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER stamp_project_community_author
  BEFORE INSERT ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.stamp_project_community_author();

CREATE OR REPLACE FUNCTION public.stamp_comment_community_author()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  SELECT COALESCE(profile.display_name, 'ReLoop maker'),
         COALESCE(profile.avatar_initials, 'RL')
    INTO NEW.author_display_name, NEW.author_avatar_initials
    FROM public.profiles AS profile
   WHERE profile.id = NEW.user_id;
  IF NOT FOUND THEN
    NEW.author_display_name := 'ReLoop maker';
    NEW.author_avatar_initials := 'RL';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.stamp_comment_community_author() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER stamp_comment_community_author
  BEFORE INSERT ON public.comments
  FOR EACH ROW EXECUTE FUNCTION public.stamp_comment_community_author();

REVOKE SELECT ON public.comments FROM anon, authenticated;
GRANT SELECT (id, project_id, body, created_at, author_display_name, author_avatar_initials)
  ON public.comments TO anon, authenticated;
REVOKE INSERT ON public.comments FROM anon, authenticated;
GRANT INSERT (project_id, user_id, body) ON public.comments TO authenticated;
DROP POLICY IF EXISTS "users read own comments" ON public.comments;
CREATE POLICY "comments on public projects are viewable"
  ON public.comments FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.projects AS project
    WHERE project.id = comments.project_id
  ));

REVOKE SELECT ON public.likes FROM anon, authenticated;
GRANT SELECT (project_id, user_id) ON public.likes TO authenticated;

CREATE OR REPLACE FUNCTION public.initialize_project_engagement_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  INSERT INTO public.project_engagement_counts (project_id)
  VALUES (NEW.id)
  ON CONFLICT (project_id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.initialize_project_engagement_count() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER initialize_project_engagement_count
  AFTER INSERT ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.initialize_project_engagement_count();

CREATE OR REPLACE FUNCTION public.update_like_engagement_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.project_engagement_counts (project_id, like_count)
    VALUES (NEW.project_id, 1)
    ON CONFLICT (project_id) DO UPDATE
      SET like_count = public.project_engagement_counts.like_count + 1;
    RETURN NEW;
  END IF;
  UPDATE public.project_engagement_counts
     SET like_count = GREATEST(like_count - 1, 0)
   WHERE project_id = OLD.project_id;
  RETURN OLD;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.update_like_engagement_count() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER update_like_engagement_count
  AFTER INSERT OR DELETE ON public.likes
  FOR EACH ROW EXECUTE FUNCTION public.update_like_engagement_count();

CREATE OR REPLACE FUNCTION public.update_comment_engagement_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.project_engagement_counts (project_id, comment_count)
    VALUES (NEW.project_id, 1)
    ON CONFLICT (project_id) DO UPDATE
      SET comment_count = public.project_engagement_counts.comment_count + 1;
    RETURN NEW;
  END IF;
  UPDATE public.project_engagement_counts
     SET comment_count = GREATEST(comment_count - 1, 0)
   WHERE project_id = OLD.project_id;
  RETURN OLD;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.update_comment_engagement_count() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER update_comment_engagement_count
  AFTER INSERT OR DELETE ON public.comments
  FOR EACH ROW EXECUTE FUNCTION public.update_comment_engagement_count();