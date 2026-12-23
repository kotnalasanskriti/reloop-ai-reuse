
import { supabase } from "@/integrations/supabase/client";
import { queryOptions } from "@tanstack/react-query";
import { summarizeVerifiedImpact } from "@/lib/impact-metrics";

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
  impact_verified: boolean;
  creator_display_name: string;
  creator_avatar_initials: string;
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
  creator: Pick<ProfileRow, "id" | "display_name" | "avatar_initials"> | null;
  like_count: number;
  comment_count: number;
};

export type PublicComment = {
  id: string;
  project_id: string;
  body: string;
  created_at: string;
  author: Pick<ProfileRow, "display_name" | "avatar_initials">;
};

export type JourneyActionRow =
  import("@/integrations/supabase/types").Database["public"]["Tables"]["user_reloop_actions"]["Row"];

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

async function addPublicProjectData(
  rows: ProjectRow[],
): Promise<ProjectWithMeta[]> {
  if (rows.length === 0) return [];

  const projectIds = rows.map((project) => project.id);

  const metricsResult = await supabase
    .from("project_engagement_counts")
    .select("project_id, like_count, comment_count")
    .in("project_id", projectIds);

  if (metricsResult.error) throw metricsResult.error;

  const metrics = new Map<
    string,
    { like_count: number; comment_count: number }
  >();

  for (const row of metricsResult.data ?? []) {
    if (row.project_id) {
      metrics.set(row.project_id, {
        like_count: row.like_count ?? 0,
        comment_count: row.comment_count ?? 0,
      });
    }
  }

  return rows.map((project) => ({
    ...project,
    creator: {
      id: project.user_id,
      display_name: project.creator_display_name,
      avatar_initials: project.creator_avatar_initials,
    },
    like_count: metrics.get(project.id)?.like_count ?? 0,
    comment_count: metrics.get(project.id)?.comment_count ?? 0,
  }));
}

export async function fetchProjects(): Promise<ProjectWithMeta[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return addPublicProjectData(data ?? []);
}

export async function fetchProjectBySlug(
  slug: string,
): Promise<ProjectWithMeta | null> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const [project] = await addPublicProjectData([data]);

  return project ?? null;
}

export async function fetchComments(
  projectId: string,
): Promise<PublicComment[]> {
  const { data, error } = await supabase
    .from("comments")
    .select(
      "id, project_id, body, created_at, author_display_name, author_avatar_initials",
    )
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((comment) => ({
    id: comment.id,
    project_id: comment.project_id,
    body: comment.body,
    created_at: comment.created_at,
    author: {
      display_name: comment.author_display_name,
      avatar_initials: comment.author_avatar_initials,
    },
  }));
}

export async function fetchMyLikeAndSave(
  projectId: string,
  userId: string,
) {
  const [likeRes, saveRes] = await Promise.all([
    supabase
      .from("likes")
      .select("user_id")
      .eq("project_id", projectId)
      .eq("user_id", userId)
      .maybeSingle(),

    supabase
      .from("saves")
      .select("user_id")
      .eq("project_id", projectId)
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  return {
    liked: !!likeRes.data,
    saved: !!saveRes.data,
  };
}

// User dashboard/profile aggregates

function parseCo2Estimate(value: string | null): number {
  if (!value) return 0;

  const match = value.match(/-?\d+(?:\.\d+)?/);
  if (!match) return 0;

  const amount = Number(match[0]);

  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}

export async function fetchUserStats(userId: string) {
  const [
    projects,
    scans,
    saves,
    comments,
    journeyActions,
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("id, co2_saved, impact_verified, created_at")
      .eq("user_id", userId),

    supabase
      .from("scans")
      .select("id, co2_saved, impact_verified, created_at")
      .eq("user_id", userId),

    supabase
      .from("saves")
      .select("project_id")
      .eq("user_id", userId),

    supabase
      .from("comments")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId),

    supabase
      .from("user_reloop_actions")
      .select("id, status, ai_co2_estimate, completed_at, created_at")
      .eq("user_id", userId),
  ]);

  // Log individual failures without blocking other calculations.
  if (projects.error) console.error("Projects stats:", projects.error);
  if (scans.error) console.error("Scans stats:", scans.error);
  if (saves.error) console.error("Saves stats:", saves.error);
  if (comments.error) console.error("Comments stats:", comments.error);
  if (journeyActions.error) {
    console.error("Journey stats:", journeyActions.error);
  }

  const projectRows = projects.data ?? [];
  const scanRows = scans.data ?? [];
  const actionRows = journeyActions.data ?? [];

  const impact = summarizeVerifiedImpact(projectRows, scanRows);

  const completedActions = actionRows.filter(
    (action) => action.status === "completed" && action.completed_at,
  );

  const estimatedCo2Saved = completedActions.reduce(
    (total, action) =>
      total + parseCo2Estimate(action.ai_co2_estimate),
    0,
  );

  // Build activity from actual database timestamps.
  const activity = [
    ...projectRows.map((row) => ({
      created_at: row.created_at,
      kind: "project",
    })),
    ...scanRows.map((row) => ({
      created_at: row.created_at,
      kind: "scan",
    })),
    ...completedActions.map((row) => ({
      created_at: row.completed_at!,
      kind: "journey",
    })),
  ];

  return {
    projectsUploaded: projectRows.length,
    ...impact,
    savedCount: saves.data?.length ?? 0,
    commentCount: comments.count ?? 0,
    scanCount: scanRows.length,
    completedActionCount: completedActions.length,
    estimatedCo2Saved,
    activity,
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
    .select("project:projects(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const projects = (data ?? [])
    .map((row) => row.project)
    .filter(
      (project): project is ProjectRow => project !== null,
    );

  return addPublicProjectData(projects);
}

export async function fetchProfile(
  userId: string,
): Promise<ProfileRow | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function fetchJourneyActions(
  userId: string,
): Promise<JourneyActionRow[]> {
  const pageSize = 500;
  const rows: JourneyActionRow[] = [];

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase
      .from("user_reloop_actions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + pageSize - 1);

    if (error) throw error;

    rows.push(...(data ?? []));

    if (!data || data.length < pageSize) return rows;
  }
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
  journey: (uid: string) => ["journey", uid] as const,
};

export const projectsQuery = () =>
  queryOptions({
    queryKey: qk.projects(),
    queryFn: fetchProjects,
  });
