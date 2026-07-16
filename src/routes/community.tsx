import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Heart, MessageCircle, Plus, Clock, Gauge, Loader2 } from "lucide-react";
import { categories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { projectsQuery, type ProjectWithMeta } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { UploadProjectDialog } from "@/components/upload-project-dialog";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — ReLoop" },
      { name: "description", content: "Browse DIY reuse ideas, tutorials and before-and-after transformations from the ReLoop community." },
      { property: "og:title", content: "ReLoop Community — DIY Reuse & Upcycle Ideas" },
      { property: "og:description", content: "A hub of tutorials, transformations and makers turning everyday waste into keepsakes." },
      { property: "og:url", content: "https://reloop-ai-reuse.lovable.app/community" },
    ],
    links: [{ rel: "canonical", href: "https://reloop-ai-reuse.lovable.app/community" }],
  }),
  component: Community,
});

function Community() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [uploadOpen, setUploadOpen] = useState(false);
  const { user } = useAuth();
  const nav = useNavigate();
  const { data, isLoading } = useQuery(projectsQuery());

  const posts = useMemo(() => {
    const list = data ?? [];
    return list.filter((p) => {
      const q = query.toLowerCase();
      const matchQ = !q || p.title.toLowerCase().includes(q) || (p.creator?.display_name ?? "").toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      const matchC = cat === "All" || p.category === cat;
      return matchQ && matchC;
    });
  }, [data, query, cat]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Community Hub</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Ideas from people who keep things.</h1>
          <p className="mt-3 text-muted-foreground">Browse projects and transformations. Save what inspires you. Share your own.</p>
        </div>
        <button
          onClick={() => user ? setUploadOpen(true) : nav({ to: "/auth", search: { redirect: "/community" } })}
          className="self-start inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-3 text-sm font-medium hover:bg-forest/90"
        >
          <Plus className="h-4 w-4" /> Upload project
        </button>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search community projects"
            placeholder="Search by object, material, or category…"
            className="w-full rounded-full bg-card border border-border/60 pl-11 pr-4 py-3 text-sm outline-none focus:border-sage-deep/60 focus:bg-cream transition-colors"
          />
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
              cat === c
                ? "bg-forest text-cream shadow-[var(--shadow-soft)]"
                : "bg-card border border-border/60 text-muted-foreground hover:text-forest hover:border-sage-deep/40"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="mt-24 grid place-items-center text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-24 text-center">
          <p className="font-display text-2xl text-forest">No projects yet</p>
          <p className="mt-2 text-sm text-muted-foreground">Be the first to share something you made.</p>
          <button
            onClick={() => user ? setUploadOpen(true) : nav({ to: "/auth", search: { redirect: "/community" } })}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium"
          >
            <Plus className="h-4 w-4" /> Upload the first project
          </button>
        </div>
      ) : (
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 [column-fill:_balance]">
          {posts.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      )}

      <UploadProjectDialog open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  );
}

function PostCard({ post }: { post: ProjectWithMeta }) {
  return (
    <div className="mb-6 break-inside-avoid group overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500">
      <Link to="/community/$slug" params={{ slug: post.slug }} className="block relative overflow-hidden">
        <img src={post.before_image_url} alt={post.title} loading="lazy" className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full glass px-3 py-1 text-[11px] font-medium text-forest">{post.category}</span>
        </div>
      </Link>
      <div className="p-5">
        <Link to="/community/$slug" params={{ slug: post.slug }} className="font-display text-lg text-forest leading-snug hover:text-sage-deep transition-colors">
          {post.title}
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-sage text-cream text-[10px] font-medium">{post.creator?.avatar_initials ?? "RL"}</span>
          <span className="text-xs text-muted-foreground">by {post.creator?.display_name ?? "ReLoop maker"}</span>
        </div>
        <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Gauge className="h-3 w-3" /> {post.difficulty}</span>
          {post.time_required && <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.time_required}</span>}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Heart className="h-3.5 w-3.5" /> {post.like_count}</span>
          <span className="inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> {post.comment_count}</span>
          <Link to="/community/$slug" params={{ slug: post.slug }} className="font-medium text-forest hover:underline">Open</Link>
        </div>
      </div>
    </div>
  );
}
