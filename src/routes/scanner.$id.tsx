import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bookmark, Share2, Clock, Gauge, Wallet, Check, Leaf, Sparkles, Recycle, Droplets } from "lucide-react";
import { scanResult, type Suggestion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/scanner/$id")({
  loader: ({ params }): { suggestion: Suggestion } => {
    const suggestion = scanResult.suggestions.find((s) => s.id === params.id);
    if (!suggestion) throw notFound();
    return { suggestion };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.suggestion.title} — ReLoop Idea` },
          { name: "description", content: loaderData.suggestion.overview },
          { property: "og:title", content: loaderData.suggestion.title },
          { property: "og:description", content: loaderData.suggestion.overview },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `https://reloop-ai-reuse.lovable.app/scanner/${params.id}` },
        ]
      : [{ title: "Idea not found" }, { name: "robots", content: "noindex" }],
    links: loaderData
      ? [{ rel: "canonical", href: `https://reloop-ai-reuse.lovable.app/scanner/${params.id}` }]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: loaderData.suggestion.title,
              description: loaderData.suggestion.overview,
              totalTime: loaderData.suggestion.time,
              estimatedCost: loaderData.suggestion.cost,
              supply: loaderData.suggestion.materials.map((m) => ({ "@type": "HowToSupply", name: m })),
              tool: loaderData.suggestion.tools.map((t) => ({ "@type": "HowToTool", name: t })),
              step: loaderData.suggestion.steps.map((s, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                name: s.title,
                text: s.body,
              })),
            }),
          },
        ]
      : [],
  }),
  notFoundComponent: NotFound,
  component: SuggestionDetail,
});

function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-4xl text-forest">Idea not found</h1>
      <Link to="/scanner" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm">
        <ArrowLeft className="h-4 w-4" /> Back to scanner
      </Link>
    </div>
  );
}

function SuggestionDetail() {
  const { suggestion: s } = Route.useLoaderData() as { suggestion: Suggestion };
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);
  const progress = Object.values(done).filter(Boolean).length;
  const related = scanResult.suggestions.filter((r) => r.id !== s.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Link to="/scanner" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-forest transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to scan results
      </Link>

      {/* Header card */}
      <div className="mt-6 relative overflow-hidden rounded-[2rem] bg-forest text-cream p-8 lg:p-12">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs text-cream/70">
            <Recycle className="h-3.5 w-3.5" /> Reuse idea for {scanResult.object} · {scanResult.material}
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">{s.title}</h1>
          <p className="mt-4 max-w-2xl text-cream/80 leading-relaxed">{s.overview}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Metric icon={Gauge} label="Difficulty" value={s.difficulty} />
            <Metric icon={Clock} label="Time" value={s.time} />
            <Metric icon={Wallet} label="Cost" value={s.cost} />
            <div className="flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-xs">
              <Leaf className="h-3.5 w-3.5" />
              <div className="w-24 h-1.5 rounded-full bg-cream/20 overflow-hidden">
                <div className="h-full bg-sage" style={{ width: `${s.sustainability}%` }} />
              </div>
              <span className="font-medium">{s.sustainability}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            <button
              onClick={() => setSaved((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                saved ? "bg-cream text-forest" : "bg-cream/10 text-cream hover:bg-cream/20"
              )}
            >
              <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
              {saved ? "Saved to plan" : "Save this plan"}
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-cream/10 text-cream px-5 py-2.5 text-sm font-medium hover:bg-cream/20">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Impact */}
      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        {[
          { icon: Leaf, label: "CO₂ avoided", value: s.impact.co2 },
          { icon: Recycle, label: "Waste diverted", value: s.impact.waste },
          { icon: Droplets, label: "Water", value: s.impact.water },
        ].map((m) => (
          <div key={m.label} className="rounded-2xl bg-card border border-border/60 p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sage/40 text-forest">
              <m.icon className="h-4 w-4" />
            </span>
            <div className="mt-4 text-[11px] uppercase tracking-wider text-muted-foreground">{m.label}</div>
            <div className="mt-1 font-display text-2xl text-forest">{m.value}</div>
          </div>
        ))}
      </div>

      {/* Steps + materials */}
      <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl text-forest">Action plan</h2>
            <span className="text-sm text-muted-foreground">{progress}/{s.steps.length} complete</span>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-[var(--gradient-leaf)] transition-all duration-500" style={{ width: `${(progress / s.steps.length) * 100}%` }} />
          </div>

          <ol className="mt-8 space-y-4">
            {s.steps.map((step, i) => {
              const isDone = !!done[i];
              return (
                <li
                  key={i}
                  className={cn(
                    "rounded-3xl border p-6 transition-all",
                    isDone ? "bg-sage/20 border-sage-deep/30" : "bg-card border-border/60"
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
                      <h3 className={cn("font-display text-xl text-forest", isDone && "line-through opacity-60")}>{step.title}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {progress === s.steps.length && (
            <div className="mt-6 rounded-3xl bg-[var(--gradient-leaf)] text-cream p-6 flex items-center gap-4 animate-fade-up">
              <Sparkles className="h-6 w-6" />
              <div>
                <div className="font-display text-xl">You closed another loop.</div>
                <div className="text-sm text-cream/80">This project has been added to your impact dashboard.</div>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
          <div className="rounded-3xl bg-card border border-border/60 p-6">
            <h3 className="font-display text-xl text-forest">You'll need</h3>
            <div className="mt-4">
              <div className="text-[11px] uppercase tracking-wider text-sage-deep">Materials</div>
              <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                {s.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sage-deep shrink-0" /> {m}
                  </li>
                ))}
              </ul>
            </div>
            {s.tools.length > 0 && (
              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-clay">Tools</div>
                <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                  {s.tools.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-clay shrink-0" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Related suggestions */}
      <section className="mt-16">
        <h2 className="font-display text-3xl text-forest">Other ideas for this item</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link
              key={r.id}
              to="/scanner/$id"
              params={{ id: r.id }}
              className="group rounded-3xl bg-card border border-border/60 p-5 hover:shadow-[var(--shadow-lift)] hover:border-sage-deep/40 transition-all"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-sage-deep">
                <Leaf className="h-3 w-3" /> {r.sustainability} sustainability
              </div>
              <h3 className="mt-2 font-display text-xl text-forest">{r.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{r.description}</p>
              <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {r.time}</span>
                <span className="inline-flex items-center gap-1"><Wallet className="h-3 w-3" /> {r.cost}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1.5 text-xs">
      <Icon className="h-3.5 w-3.5" />
      <span className="text-cream/70">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
