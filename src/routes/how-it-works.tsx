import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Sparkles, Recycle, ScanLine, ArrowRight, CheckCircle2, Leaf } from "lucide-react";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How ReLoop Works — Scan, Analyze, ReLoop" },
      { name: "description", content: "See how ReLoop turns a photo of any object into ranked reuse, repair, upcycle, donate, sell, and recycle ideas in under 10 seconds." },
      { property: "og:title", content: "How ReLoop Works — Scan, Analyze, ReLoop" },
      { property: "og:description", content: "A three-step, AI-powered flow that turns a photo into ranked reuse ideas." },
    ],
  }),
  component: HowPage,
});

const steps = [
  { n: "01", icon: Camera, title: "Capture", body: "Snap a photo, upload from your library, or drag-and-drop from your desktop.", detail: ["Works with any lighting", "iOS, Android, desktop", "No account needed to try"] },
  { n: "02", icon: Sparkles, title: "Analyze", body: "Our vision model identifies the object, material class, and physical condition in seconds.", detail: ["40+ material categories", "Confidence scoring", "Reuse-potential index"] },
  { n: "03", icon: Recycle, title: "ReLoop", body: "Get ranked suggestions to repair, reuse, upcycle, donate, sell, or recycle — with step-by-step guides.", detail: ["Difficulty and time", "Estimated CO₂ saved", "Community remixes"] },
];

function HowPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-16 text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-forest">
          <ScanLine className="h-3.5 w-3.5" /> Under 10 seconds
        </span>
        <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-forest">
          From <span className="italic text-sage-deep">clutter</span> to <span className="italic text-sage-deep">craft</span>, in three steps.
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
          One photo is all it takes. ReLoop's AI does the heavy lifting so you can focus on the making.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 space-y-6">
        {steps.map((s, i) => (
          <div key={s.n} className={`grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start rounded-[2rem] p-8 md:p-10 border border-border/60 ${i % 2 === 0 ? "bg-card" : "bg-accent/40"}`}>
            <div className="flex md:flex-col items-center md:items-start gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-[var(--gradient-leaf)] text-cream">
                <s.icon className="h-6 w-6" />
              </span>
              <span className="font-display text-5xl text-sage-deep/70">{s.n}</span>
            </div>
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-forest">{s.title}</h2>
              <p className="mt-3 text-muted-foreground max-w-2xl">{s.body}</p>
              <ul className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
                {s.detail.map((d) => (
                  <li key={d} className="flex items-center gap-2 rounded-2xl bg-cream/60 px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-sage-deep" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-[2rem] bg-forest text-cream p-10 md:p-14 relative overflow-hidden">
          <Leaf className="absolute top-8 left-8 h-8 w-8 opacity-20" />
          <Leaf className="absolute bottom-8 right-8 h-12 w-12 opacity-20" />
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { k: "6", v: "Loop paths per item" },
              { k: "AI", v: "Vision-based analysis" },
              { k: "Prototype", v: "Accuracy still being tested" },
            ].map((x) => (

              <div key={x.v}>
                <div className="font-display text-5xl">{x.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-cream/60">{x.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link to="/scanner" className="inline-flex items-center gap-2 rounded-full bg-cream text-forest px-6 py-3.5 text-sm font-medium hover:bg-cream/90">
              Try it now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
