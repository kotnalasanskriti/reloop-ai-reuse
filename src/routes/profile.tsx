import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Award, Bookmark, Heart, Image as ImageIcon, MapPin, Settings } from "lucide-react";
import { badges, communityPosts, impactStats } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — ReLoop" },
      { name: "description", content: "Your saved ideas, uploaded projects, badges, and eco impact." },
      { property: "og:title", content: "Your ReLoop Profile — Projects, Badges & Impact" },
      { property: "og:description", content: "A personal maker page: everything you've built, saved and loved, plus badges you've earned." },
      { property: "og:url", content: "https://reloop-ai-reuse.lovable.app/profile" },
    ],
    links: [{ rel: "canonical", href: "https://reloop-ai-reuse.lovable.app/profile" }],
  }),
  component: Profile,
});

const tabs = ["Uploads", "Saved", "Favorites", "Badges"] as const;
type Tab = (typeof tabs)[number];

function Profile() {
  const [tab, setTab] = useState<Tab>("Uploads");

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="rounded-[2rem] overflow-hidden border border-border/60 bg-card">
        <div className="h-40 bg-[var(--gradient-hero)] relative">
          <div className="absolute inset-0 grain-bg opacity-70" />
        </div>
        <div className="px-6 lg:px-10 pb-8 -mt-14 flex flex-col sm:flex-row sm:items-end gap-6">
          <div className="grid h-28 w-28 place-items-center rounded-3xl bg-forest text-cream font-display text-4xl border-4 border-cream shadow-[var(--shadow-lift)]">
            EM
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-3xl sm:text-4xl text-forest">Ellis Moreau</h1>
            <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Lisbon, Portugal · Circular home tinkerer
            </p>
            <div className="mt-4 flex gap-6 text-sm">
              <div><span className="font-display text-xl text-forest">47</span> <span className="text-muted-foreground">projects</span></div>
              <div><span className="font-display text-xl text-forest">1.2k</span> <span className="text-muted-foreground">followers</span></div>
              <div><span className="font-display text-xl text-forest">340</span> <span className="text-muted-foreground">following</span></div>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-forest self-start sm:self-end">
            <Settings className="h-4 w-4" /> Edit profile
          </button>
        </div>
      </div>

      {/* Impact strip */}
      <h2 className="sr-only">Your impact at a glance</h2>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {impactStats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-accent/40 border border-border/60 p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="mt-1 font-display text-2xl text-forest">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-10 border-b border-border/60 flex gap-6 overflow-x-auto">
        {tabs.map((t) => {
          const icon = { Uploads: ImageIcon, Saved: Bookmark, Favorites: Heart, Badges: Award }[t];
          const Icon = icon;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative pb-4 text-sm font-medium inline-flex items-center gap-2 transition-colors",
                tab === t ? "text-forest" : "text-muted-foreground hover:text-forest"
              )}
            >
              <Icon className="h-4 w-4" /> {t}
              {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-8">
        <h2 className="sr-only">{tab}</h2>
        {tab === "Badges" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((b) => (
              <div
                key={b.name}
                className={cn(
                  "rounded-3xl p-6 border transition-all",
                  b.earned
                    ? "bg-card border-sage-deep/30 shadow-[var(--shadow-soft)]"
                    : "bg-muted/40 border-border/60 opacity-60"
                )}
              >
                <div className={cn(
                  "grid h-14 w-14 place-items-center rounded-2xl",
                  b.earned ? "bg-[var(--gradient-leaf)] text-cream" : "bg-muted text-muted-foreground"
                )}>
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl text-forest">{b.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
                <div className="mt-4 text-[11px] uppercase tracking-wider">
                  {b.earned ? <span className="text-sage-deep">Earned</span> : <span className="text-muted-foreground">Locked</span>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {communityPosts.map((p) => (
              <Link
                key={p.id}
                to="/community/$slug"
                params={{ slug: p.slug }}
                className="mb-6 break-inside-avoid block overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all"
              >
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-auto" />
                <div className="p-4">
                  <h3 className="font-display text-base text-forest">{p.title}</h3>
                  <div className="mt-1 text-xs text-muted-foreground">{p.category} · ♥ {p.likes.toLocaleString()}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
