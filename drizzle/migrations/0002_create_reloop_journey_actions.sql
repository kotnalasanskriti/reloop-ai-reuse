CREATE TABLE public.user_reloop_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  object_name TEXT NOT NULL,
  material TEXT,
  condition TEXT,
  action_title TEXT NOT NULL,
  action_category TEXT NOT NULL,
  action_description TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  time_estimate TEXT NOT NULL,
  cost_estimate TEXT NOT NULL,
  ai_co2_estimate TEXT,
  sustainability_score INTEGER,
  status TEXT NOT NULL DEFAULT 'saved' CHECK (status IN ('saved', 'planned', 'completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX user_reloop_actions_user_created_idx
  ON public.user_reloop_actions (user_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_reloop_actions TO authenticated;
GRANT ALL ON public.user_reloop_actions TO service_role;
ALTER TABLE public.user_reloop_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own ReLoop actions"
  ON public.user_reloop_actions FOR SELECT TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Users insert own ReLoop actions"
  ON public.user_reloop_actions FOR INSERT TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Users update own ReLoop actions"
  ON public.user_reloop_actions FOR UPDATE TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Users delete own ReLoop actions"
  ON public.user_reloop_actions FOR DELETE TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.set_reloop_action_timestamps()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at := now();
  IF TG_OP = 'INSERT' THEN
    IF NEW.status = 'completed' THEN
      NEW.completed_at := now();
    ELSE
      NEW.completed_at := NULL;
    END IF;
  ELSIF NEW.status = 'completed' AND OLD.status IS DISTINCT FROM 'completed' THEN
    NEW.completed_at := now();
  ELSIF NEW.status <> 'completed' THEN
    NEW.completed_at := NULL;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.set_reloop_action_timestamps() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER set_reloop_action_timestamps
  BEFORE INSERT OR UPDATE ON public.user_reloop_actions
  FOR EACH ROW EXECUTE FUNCTION public.set_reloop_action_timestamps();