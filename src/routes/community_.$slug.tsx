import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Bookmark, Heart, Share2, Clock, Gauge, Wallet, MessageCircle, Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchComments, fetchMyLikeAndSave, fetchProjectBySlug, fetchProjects, qk, type ProjectWithMeta } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/community_/$slug")({
  loader: async ({ params }) => {
    const project = await fetchProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    const p = loaderData?.project;
    const url = `https://reloop-ai-reuse.lovable.app/community/${params.slug}`;
    const rawTitle = p?.title ?? "Community project";
    const title = `${rawTitle} — ReLoop`.slice(0, 60);
    const rawDesc = (p?.description ?? "A community upcycling project shared on ReLoop.").replace(/\s+/g, " ").trim();
    const description = rawDesc.length > 155 ? rawDesc.slice(0, 152).trimEnd() + "…" : rawDesc;
    const image = p?.before_image_url;
    const meta: Array<Record<string, string>> = [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    ];
    if (image) {
      meta.push({ property: "og:image", content: image });
      meta.push({ name: "twitter:image", content: image });
    }
    const scripts = p
      ? [{
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description,
            image: image ? [image] : undefined,
            author: { "@type": "Person", name: p.creator?.display_name ?? "ReLoop maker" },
            publisher: { "@type": "Organization", name: "ReLoop" },
            datePublished: p.created_at,
            mainEntityOfPage: url,
            articleSection: p.category,
          }),
        }]
      : undefined;
    return {
      meta,
      links: [{ rel: "canonical", href: url }],
      scripts,
    };
  },
  component: PostDetail,
});


function PostDetail() {
  const { slug } = Route.useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: post, isLoading } = useQuery({
    queryKey: qk.project(slug),
    queryFn: () => fetchProjectBySlug(slug),
  });

  const { data: comments } = useQuery({
    queryKey: qk.projectComments(post?.id ?? ""),
    queryFn: () => fetchComments(post!.id),
    enabled: !!post,
  });

  const { data: ls } = useQuery({
    queryKey: qk.myLikeSave(post?.id ?? "", user?.id ?? ""),
    queryFn: () => fetchMyLikeAndSave(post!.id, user!.id),
    enabled: !!post && !!user,
  });

  const { data: all } = useQuery({ queryKey: qk.projects(), queryFn: fetchProjects });
  const related = (all ?? []).filter((p) => p.id !== post?.id && p.category === post?.category).slice(0, 3);

  const [commentText, setCommentText] = useState("");

  const likeMut = useMutation({
    mutationFn: async () => {
      if (!user || !post) throw new Error("Sign in required");
      if (ls?.liked) {
        await supabase.from("likes").delete().eq("project_id", post.id).eq("user_id", user.id);
      } else {
        await supabase.from("likes").insert({ project_id: post.id, user_id: user.id });
        await supabase.from("activity").insert({ user_id: user.id, kind: "like", project_id: post.id });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.project(slug) });
      qc.invalidateQueries({ queryKey: qk.projects() });
      if (user && post) qc.invalidateQueries({ queryKey: qk.myLikeSave(post.id, user.id) });
    },
  });

  const saveMut = useMutation({
    mutationFn: async () => {
      if (!user || !post) throw new Error("Sign in required");
      if (ls?.saved) {
        await supabase.from("saves").delete().eq("project_id", post.id).eq("user_id", user.id);
      } else {
        await supabase.from("saves").insert({ project_id: post.id, user_id: user.id });
        await supabase.from("activity").insert({ user_id: user.id, kind: "save", project_id: post.id });
      }
    },
    onSuccess: () => {
      if (user && post) {
        qc.invalidateQueries({ queryKey: qk.myLikeSave(post.id, user.id) });
        qc.invalidateQueries({ queryKey: qk.mySaved(user.id) });
        qc.invalidateQueries({ queryKey: qk.userStats(user.id) });
      }
    },
  });

  const commentMut = useMutation({
    mutationFn: async () => {
      if (!user || !post) throw new Error("Sign in required");
      const body = commentText.trim();
      if (!body) throw new Error("Write something first");
      const { error } = await supabase.from("comments").insert({ project_id: post.id, user_id: user.id, body });
      if (error) throw error;
      await supabase.from("activity").insert({ user_id: user.id, kind: "comment", project_id: post.id });
    },
    onSuccess: () => {
      setCommentText("");
      if (post) {
        qc.invalidateQueries({ queryKey: qk.projectComments(post.id) });
        qc.invalidateQueries({ queryKey: qk.projects() });
      }
    },
    onError: (e: Error) => toast.error(e.message),
  });

  function requireAuthThen(fn: () => void) {
    if (!user) {
      nav({ to: "/auth", search: { redirect: `/community/${slug}` } });
      return;
    }
    fn();
  }

  function share() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => toast.success("Link copied"));
  }

  if (isLoading) {
    return <div className="mx-auto max-w-6xl px-6 py-24 grid place-items-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }
  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-forest">Project not found</h1>
        <p className="mt-3 text-muted-foreground">This project may have been removed by its creator.</p>
        <Link to="/community" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm">
          <ArrowLeft className="h-4 w-4" /> Back to community
        </Link>
      </div>
    );
  }

  const liked = !!ls?.liked;
  const saved = !!ls?.saved;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link to="/community" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-forest transition-colors">
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      <div className="mt-6 grid lg:grid-cols-[1.15fr_1fr] gap-8">
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/60 shadow-[var(--shadow-soft)]">
            <img src={post.before_image_url} alt={`${post.title} — before`} className="w-full h-auto" />
            <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-[11px] font-medium text-forest">{post.category}</span>
            {post.after_image_url && <span className="absolute bottom-4 left-4 rounded-full bg-forest text-cream px-3 py-1 text-[11px] font-medium">Before</span>}
          </div>
          {post.after_image_url && (
            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 shadow-[var(--shadow-soft)]">
              <img src={post.after_image_url} alt={`${post.title} — after`} className="w-full h-auto" />
              <span className="absolute bottom-4 left-4 rounded-full bg-sage-deep text-cream px-3 py-1 text-[11px] font-medium">After</span>
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <h1 className="font-display text-4xl sm:text-5xl text-forest leading-tight">{post.title}</h1>
          <p className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-wrap">{post.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sage text-cream font-medium">{post.creator?.avatar_initials ?? "RL"}</span>
            <div className="flex-1">
              <div className="font-medium text-forest">{post.creator?.display_name ?? "ReLoop maker"}</div>
              <div className="text-xs text-muted-foreground">Community creator</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <MetricCard icon={Gauge} label="Difficulty" value={post.difficulty} />
            <MetricCard icon={Clock} label="Time" value={post.time_required ?? "—"} />
            <MetricCard icon={Wallet} label="Cost" value={post.cost ?? "—"} />
          </div>

          <div className="mt-4 rounded-2xl bg-accent/40 border border-border/60 p-4 text-sm text-forest">
            <span className="font-medium">Sustainability impact:</span>{" "}
            {post.impact_verified
              ? `≈ ${post.co2_saved.toFixed(1)} kg CO₂ avoided vs. landfill`
              : "This impact estimate has not been verified yet."}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => requireAuthThen(() => likeMut.mutate())}
              className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors border",
                liked ? "bg-clay/10 border-clay/30 text-clay" : "bg-card border-border text-muted-foreground hover:text-clay")}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
              {post.like_count + (liked && !ls ? 1 : 0)}
            </button>
            <button
              onClick={() => requireAuthThen(() => saveMut.mutate())}
              className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors border",
                saved ? "bg-forest border-forest text-cream" : "bg-card border-border text-muted-foreground hover:text-forest")}
            >
              <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
              {saved ? "Saved" : "Save"}
            </button>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium bg-card border border-border text-muted-foreground hover:text-forest">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div>
          <section>
            <h2 className="font-display text-3xl text-forest">Comments <span className="text-muted-foreground text-lg">({comments?.length ?? 0})</span></h2>
            {user ? (
              <form
                onSubmit={(e) => { e.preventDefault(); commentMut.mutate(); }}
                className="mt-5 flex items-start gap-3"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-cream text-xs font-medium shrink-0">
                  {(user.user_metadata?.display_name ?? user.email ?? "YO").slice(0, 2).toUpperCase()}
                </span>
                <div className="flex-1 rounded-2xl border border-border/60 bg-card focus-within:border-sage-deep/60 transition-colors">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    rows={2}
                    placeholder="Share your take, ask a question, or drop a variation…"
                    className="w-full resize-none bg-transparent p-3 text-sm outline-none"
                  />
                  <div className="flex items-center justify-end p-2 border-t border-border/60">
                    <button type="submit" disabled={commentMut.isPending || !commentText.trim()} className="inline-flex items-center gap-1.5 rounded-full bg-forest text-cream px-4 py-1.5 text-xs font-medium hover:bg-forest/90 disabled:opacity-40">
                      <Send className="h-3 w-3" /> Post
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="mt-5 rounded-2xl border border-border/60 bg-accent/30 p-4 text-sm text-muted-foreground">
                <Link to="/auth" search={{ redirect: `/community/${slug}` }} className="text-forest font-medium hover:underline">Sign in</Link> to leave a comment.
              </div>
            )}

            <div className="mt-6 space-y-4">
              {(comments ?? []).map((c: any) => (
                <div key={c.id} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sage text-cream text-xs font-medium shrink-0">{c.author?.avatar_initials ?? "RL"}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-forest">{c.author?.display_name ?? "ReLoop maker"}</span>
                      <span className="text-xs text-muted-foreground">· {new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{c.body}</p>
                  </div>
                </div>
              ))}
              {comments && comments.length === 0 && (
                <p className="text-sm text-muted-foreground">No comments yet — be the first.</p>
              )}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
          {post.materials.length > 0 && (
            <div className="rounded-3xl bg-card border border-border/60 p-6">
              <h3 className="font-display text-xl text-forest">Materials</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {post.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sage-deep shrink-0" /> {m}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-forest">More in {post.category}</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.id}
                to="/community/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all"
              >
                <img src={p.before_image_url} alt={p.title} loading="lazy" className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="p-5">
                  <h3 className="font-display text-lg text-forest">{p.title}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">by {p.creator?.display_name ?? "ReLoop maker"} · ♥ {p.like_count}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border/60 p-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div className="mt-1 font-display text-lg text-forest">{value}</div>
    </div>
  );
}
