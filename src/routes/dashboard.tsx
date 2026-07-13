import { createFileRoute } from "@tanstack/react-router";
import { Leaf, TrendingUp, Recycle, Users, Trash2, Sparkles } from "lucide-react";
import { impactStats, communityPosts } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Impact Dashboard — ReLoop" },
      { name: "description", content: "Track items reused, CO₂ saved, waste diverted from landfill, and your weekly impact." },
      { property: "og:title", content: "Your Sustainability Dashboard — ReLoop" },
      { property: "og:description", content: "See the real-world footprint of every loop you close: items reused, CO₂ avoided, waste diverted." },
      { property: "og:url", content: "https://reloop-ai-reuse.lovable.app/dashboard" },
    ],
    links: [{ rel: "canonical", href: "https://reloop-ai-reuse.lovable.app/dashboard" }],
  }),
  component: Dashboard,
});

const icons = [Recycle, Leaf, Trash2, Users];
const weekly = [3, 5, 2, 6, 4, 7, 6];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const max = Math.max(...weekly);

function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Sustainability Dashboard</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Small loops, meaningful numbers.</h1>
        </div>
        <div className="rounded-full glass px-4 py-2 text-xs text-forest flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5" /> Updated just now
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {impactStats.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.label} className="rounded-3xl bg-card border border-border/60 p-6 hover:shadow-[var(--shadow-lift)] transition-shadow">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/40 text-forest">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sage-deep">
                  <TrendingUp className="h-3 w-3" /> {s.trend}
                </span>
              </div>
              <div className="mt-5 font-display text-4xl text-forest">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Chart + summary */}
      <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="rounded-3xl bg-card border border-border/60 p-6 lg:p-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-forest">Weekly loops</h2>
              <p className="text-sm text-muted-foreground">Items ReLooped in the last 7 days</p>
            </div>
            <span className="font-display text-2xl text-forest">{weekly.reduce((a, b) => a + b, 0)}</span>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-3 items-end h-48">
            {weekly.map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-2 h-full">
                <div className="relative flex-1 w-full flex items-end">
                  <div
                    className="w-full rounded-t-2xl bg-[var(--gradient-leaf)] transition-all duration-500 hover:opacity-90"
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">{days[i]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-forest text-cream p-6 lg:p-8 relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl" />
          <h2 className="font-display text-2xl">Weekly impact summary</h2>
          <p className="mt-1 text-cream/70 text-sm">Your effort translated to real-world outcomes.</p>
          <ul className="mt-6 space-y-4 text-sm">
            {[
              { k: "3 planters", v: "made from PET bottles" },
              { k: "2 tote bags", v: "sewn from denim scraps" },
              { k: "5 jars", v: "donated to a local pantry" },
              { k: "14 kg CO₂", v: "avoided vs. landfill" },
            ].map((row) => (
              <li key={row.k} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-cream/10">
                  <Leaf className="h-3 w-3" />
                </span>
                <span><span className="text-cream font-medium">{row.k}</span> <span className="text-cream/70">{row.v}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent contributions */}
      <div className="mt-10">
        <h2 className="font-display text-2xl text-forest">Recent community contributions</h2>
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {communityPosts.slice(0, 3).map((p) => (
            <div key={p.id} className="flex gap-4 rounded-2xl bg-card border border-border/60 p-3 hover:shadow-[var(--shadow-soft)] transition-shadow">
              <img src={p.image} alt={p.title} loading="lazy" className="h-20 w-20 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-sage-deep">{p.category}</div>
                <div className="mt-0.5 font-display text-base text-forest truncate">{p.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">by {p.creator} · ♥ {p.likes.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
