import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Bookmark, Heart, MessageCircle, Plus, Clock, Gauge } from "lucide-react";
import { categories, communityPosts, type CommunityPost } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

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
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const posts = useMemo(() => {
    return communityPosts.filter((p) => {
      const q = query.toLowerCase();
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.creator.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      const matchC = cat === "All" || p.category === cat;
      return matchQ && matchC;
    });
  }, [query, cat]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Community Hub</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Ideas from people who keep things.</h1>
          <p className="mt-3 text-muted-foreground">Browse tutorials and transformations. Save what inspires you. Follow the makers.</p>
        </div>
        <button className="self-start inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-3 text-sm font-medium hover:bg-forest/90">
          <Plus className="h-4 w-4" /> Upload project
        </button>
      </div>

      {/* Search */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search community projects by object, material, or category"
            placeholder="Search by object, material, or category — plastic bottle, denim, glass jar…"
            className="w-full rounded-full bg-card border border-border/60 pl-11 pr-4 py-3 text-sm outline-none focus:border-sage-deep/60 focus:bg-cream transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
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

      {/* Grid */}
      <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 [column-fill:_balance]">
        {posts.map((p) => (
          <PostCard
            key={p.id}
            post={p}
            saved={!!saved[p.id]}
            liked={!!liked[p.id]}
            onSave={() => setSaved((s) => ({ ...s, [p.id]: !s[p.id] }))}
            onLike={() => setLiked((s) => ({ ...s, [p.id]: !s[p.id] }))}
          />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="mt-16 text-center text-muted-foreground">No ideas found — try a different search.</div>
      )}
    </div>
  );
}

function PostCard({
  post, saved, liked, onSave, onLike,
}: {
  post: CommunityPost; saved: boolean; liked: boolean; onSave: () => void; onLike: () => void;
}) {
  return (
    <div className="mb-6 break-inside-avoid group overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500">
      <Link to="/community/$slug" params={{ slug: post.slug }} className="block relative overflow-hidden">
        <img src={post.image} alt={post.title} loading="lazy" className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full glass px-3 py-1 text-[11px] font-medium text-forest">{post.category}</span>
        </div>
        <button
          onClick={(e) => { e.preventDefault(); onSave(); }}
          aria-label="Save"
          className={cn(
            "absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full transition-all",
            saved ? "bg-forest text-cream" : "glass text-forest hover:bg-cream"
          )}
        >
          <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
        </button>
      </Link>
      <div className="p-5">
        <Link to="/community/$slug" params={{ slug: post.slug }} className="font-display text-lg text-forest leading-snug hover:text-sage-deep transition-colors">
          {post.title}
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-sage text-cream text-[10px] font-medium">{post.avatar}</span>
          <span className="text-xs text-muted-foreground">by {post.creator}</span>
        </div>
        <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Gauge className="h-3 w-3" /> {post.difficulty}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.time}</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
          <button
            onClick={onLike}
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-medium transition-colors",
              liked ? "text-clay" : "text-muted-foreground hover:text-clay"
            )}
          >
            <Heart className={cn("h-4 w-4", liked && "fill-current")} />
            {(post.likes + (liked ? 1 : 0)).toLocaleString()}
          </button>
          <button className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-forest">
            <MessageCircle className="h-4 w-4" /> Comment
          </button>
          <button className="text-xs font-medium text-forest hover:underline">Follow</button>
        </div>
      </div>
    </div>
  );
}
