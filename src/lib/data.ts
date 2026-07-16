import { supabase } from "@/integrations/supabase/client";
import { queryOptions } from "@tanstack/react-query";

export type ProjectRow = {
  id: string;
  user_id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  cost: string | null;
  time_required: string | null;
  materials: string[];
  before_image_url: string;
  after_image_url: string | null;
  co2_saved: number;
  created_at: string;
};

export type ProfileRow = {
  id: string;
  display_name: string;
  location: string | null;
  bio: string | null;
  avatar_initials: string;
  created_at: string;
};

export type CommentRow = {
  id: string;
  project_id: string;
  user_id: string;
  body: string;
  created_at: string;
};

export type ProjectWithMeta = ProjectRow & {
  creator: ProfileRow | null;
  like_count: number;
  comment_count: number;
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export async function fetchProjects(): Promise<ProjectWithMeta[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*, creator:profiles!projects_user_id_fkey(*), likes(count), comments(count)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((p: any) => ({
    ...p,
    like_count: p.likes?.[0]?.count ?? 0,
    comment_count: p.comments?.[0]?.count ?? 0,
  }));
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectWithMeta | null> {
  const { data, error } = await supabase
    .from("projects")
    .select("*, creator:profiles!projects_user_id_fkey(*), likes(count), comments(count)")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    ...(data as any),
    like_count: (data as any).likes?.[0]?.count ?? 0,
    comment_count: (data as any).comments?.[0]?.count ?? 0,
  };
}

export async function fetchComments(projectId: string) {
  const { data, error } = await supabase
    .from("comments")
    .select("*, author:profiles!comments_user_id_fkey(display_name, avatar_initials)")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchMyLikeAndSave(projectId: string, userId: string) {
  const [likeRes, saveRes] = await Promise.all([
    supabase.from("likes").select("user_id").eq("project_id", projectId).eq("user_id", userId).maybeSingle(),
    supabase.from("saves").select("user_id").eq("project_id", projectId).eq("user_id", userId).maybeSingle(),
  ]);
  return { liked: !!likeRes.data, saved: !!saveRes.data };
}

// User dashboard/profile aggregates
export async function fetchUserStats(userId: string) {
  const [projects, scans, saves, activity] = await Promise.all([
    supabase.from("projects").select("id, co2_saved, created_at").eq("user_id", userId),
    supabase.from("scans").select("id, co2_saved, created_at").eq("user_id", userId),
    supabase.from("saves").select("project_id").eq("user_id", userId),
    supabase.from("activity").select("kind, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(200),
  ]);
  const projectRows = projects.data ?? [];
  const scanRows = scans.data ?? [];
  const activityRows = activity.data ?? [];
  const co2 = [...projectRows, ...scanRows].reduce((sum, r: any) => sum + Number(r.co2_saved ?? 0), 0);
  const itemsReused = projectRows.length + scanRows.length;
  const wasteKg = itemsReused * 0.8;
  const ecoScore = projectRows.length * 25 + scanRows.length * 5 + (saves.data?.length ?? 0) * 2;
  return {
    projectsUploaded: projectRows.length,
    itemsReused,
    co2Saved: co2,
    wasteKg,
    ecoScore,
    savedCount: saves.data?.length ?? 0,
    activity: activityRows,
  };
}

export async function fetchMyProjects(userId: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchMySavedProjects(userId: string) {
  const { data, error } = await supabase
    .from("saves")
    .select("project:projects(*, creator:profiles!projects_user_id_fkey(display_name, avatar_initials))")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r: any) => r.project).filter(Boolean);
}

export async function fetchProfile(userId: string): Promise<ProfileRow | null> {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) throw error;
  return data;
}

// Query keys
export const qk = {
  projects: () => ["projects"] as const,
  project: (slug: string) => ["project", slug] as const,
  projectComments: (id: string) => ["project", id, "comments"] as const,
  myLikeSave: (id: string, uid: string) => ["ls", id, uid] as const,
  userStats: (uid: string) => ["stats", uid] as const,
  myProjects: (uid: string) => ["my-projects", uid] as const,
  mySaved: (uid: string) => ["my-saved", uid] as const,
  profile: (uid: string) => ["profile", uid] as const,
};

export const projectsQuery = () => queryOptions({ queryKey: qk.projects(), queryFn: fetchProjects });
