import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bookmark, Heart, Share2, Clock, Gauge, Wallet, Check, MessageCircle, Send, UserPlus, Sparkles } from "lucide-react";
import { communityPosts, type CommunityPost } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/community/$slug")({
  loader: ({ params }): { post: CommunityPost } => {
    const post = communityPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — ReLoop Community` },
          { name: "description", content: loaderData.post.story },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.story },
          { property: "og:image", content: loaderData.post.image },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `https://reloop-ai-reuse.lovable.app/community/${params.slug}` },
        ]
      : [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
    links: loaderData
      ? [{ rel: "canonical", href: `https://reloop-ai-reuse.lovable.app/community/${params.slug}` }]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.post.title,
              description: loaderData.post.story,
              image: loaderData.post.image,
              author: { "@type": "Person", name: loaderData.post.creator },
              articleSection: loaderData.post.category,
            }),
          },
        ]
      : [],
  }),
  notFoundComponent: NotFound,
  component: PostDetail,
});

function NotFound() {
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

function PostDetail() {
  const { post } = Route.useLoaderData() as { post: CommunityPost };
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [following, setFollowing] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const related = communityPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);
  const progress = Object.values(done).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link to="/community" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-forest transition-colors">
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      {/* Header */}
      <div className="mt-6 grid lg:grid-cols-[1.15fr_1fr] gap-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-border/60 shadow-[var(--shadow-soft)]">
          <img src={post.image} alt={post.title} className="w-full h-auto" />
          <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-[11px] font-medium text-forest">{post.category}</span>
        </div>

        <div className="flex flex-col">
          <h1 className="font-display text-4xl sm:text-5xl text-forest leading-tight">{post.title}</h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">{post.story}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sage text-cream font-medium">{post.avatar}</span>
            <div className="flex-1">
              <div className="font-medium text-forest">{post.creator}</div>
              <div className="text-xs text-muted-foreground">Community creator · {(post.likes / 100).toFixed(1)}k followers</div>
            </div>
            <button
              onClick={() => setFollowing((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all",
                following ? "bg-sage/40 text-forest" : "bg-forest text-cream hover:bg-forest/90"
              )}
            >
              {following ? <Check className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              {following ? "Following" : "Follow"}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { icon: Gauge, label: "Difficulty", value: post.difficulty },
              { icon: Clock, label: "Time", value: post.time },
              { icon: Wallet, label: "Cost", value: post.cost },
            ].map((m) => (
              <div key={m.label} className="rounded-2xl bg-card border border-border/60 p-3">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                  <m.icon className="h-3 w-3" /> {m.label}
                </div>
                <div className="mt-1 font-display text-lg text-forest">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2">
            <button
              onClick={() => setLiked((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors border",
                liked ? "bg-clay/10 border-clay/30 text-clay" : "bg-card border-border text-muted-foreground hover:text-clay"
              )}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
              {(post.likes + (liked ? 1 : 0)).toLocaleString()}
            </button>
            <button
              onClick={() => setSaved((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors border",
                saved ? "bg-forest border-forest text-cream" : "bg-card border-border text-muted-foreground hover:text-forest"
              )}
            >
              <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
              {saved ? "Saved" : "Save"}
            </button>
            <button className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium bg-card border border-border text-muted-foreground hover:text-forest">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div>
          {/* Steps */}
          <section>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl text-forest">Step-by-step</h2>
              <span className="text-sm text-muted-foreground">{progress}/{post.steps.length} complete</span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-[var(--gradient-leaf)] transition-all duration-500"
                style={{ width: `${(progress / post.steps.length) * 100}%` }}
              />
            </div>

            <ol className="mt-8 space-y-4">
              {post.steps.map((s, i) => {
                const isDone = !!done[i];
                return (
                  <li
                    key={i}
                    className={cn(
                      "group rounded-3xl border p-6 transition-all",
                      isDone ? "bg-sage/20 border-sage-deep/30" : "bg-card border-border/60 hover:shadow-[var(--shadow-soft)]"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => setDone((d) => ({ ...d, [i]: !d[i] }))}
                        aria-label="Mark step complete"
                        className={cn(
                          "shrink-0 grid h-10 w-10 place-items-center rounded-full font-display text-sm transition-all",
                          isDone ? "bg-forest text-cream" : "bg-muted text-forest hover:bg-sage/40"
                        )}
                      >
                        {isDone ? <Check className="h-4 w-4" /> : i + 1}
                      </button>
                      <div className="min-w-0 flex-1">
                        <h3 className={cn("font-display text-xl text-forest", isDone && "line-through opacity-60")}>{s.title}</h3>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Tips */}
          <section className="mt-12">
            <h2 className="font-display text-3xl text-forest">Maker's tips</h2>
            <ul className="mt-5 space-y-2">
              {post.tips.map((t) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl bg-accent/30 border border-border/60 p-4">
                  <Sparkles className="h-4 w-4 text-sage-deep mt-0.5 shrink-0" />
                  <span className="text-sm text-forest">{t}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Comments */}
          <section className="mt-12">
            <h2 className="font-display text-3xl text-forest">Comments <span className="text-muted-foreground text-lg">({comments.length})</span></h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!comment.trim()) return;
                setComments((c) => [
                  { id: `n${Date.now()}`, author: "You", avatar: "YO", time: "just now", body: comment.trim() },
                  ...c,
                ]);
                setComment("");
              }}
              className="mt-5 flex items-start gap-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-cream text-xs font-medium shrink-0">YO</span>
              <div className="flex-1 rounded-2xl border border-border/60 bg-card focus-within:border-sage-deep/60 transition-colors">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={2}
                  aria-label="Write a comment on this project"
                  placeholder="Share your take, ask a question, or drop a variation…"
                  className="w-full resize-none bg-transparent p-3 text-sm outline-none"
                />
                <div className="flex items-center justify-end p-2 border-t border-border/60">
                  <button
                    type="submit"
                    disabled={!comment.trim()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest text-cream px-4 py-1.5 text-xs font-medium hover:bg-forest/90 disabled:opacity-40"
                  >
                    <Send className="h-3 w-3" /> Post
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sage text-cream text-xs font-medium shrink-0">{c.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-forest">{c.author}</span>
                      <span className="text-xs text-muted-foreground">· {c.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                    <button className="mt-2 text-xs text-muted-foreground hover:text-forest inline-flex items-center gap-1">
                      <MessageCircle className="h-3 w-3" /> Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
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
          <div className="rounded-3xl bg-card border border-border/60 p-6">
            <h3 className="font-display text-xl text-forest">Tools</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {post.tools.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-clay shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-forest">More in {post.category}</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.id}
                to="/community/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500"
              >
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="p-5">
                  <h3 className="font-display text-lg text-forest">{p.title}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">by {p.creator} · ♥ {p.likes.toLocaleString()}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
