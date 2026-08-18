import { createFileRoute, Link } from "@tanstack/react-router";
import { ScanLine, Sparkles, Leaf, Recycle, Users, ArrowRight, Camera, Upload, MousePointerClick } from "lucide-react";
import heroImg from "@/assets/hero-reloop.jpg";
import { communityPosts, impactStats } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReLoop — AI Reuse Ideas for Everyday Objects" },
      { name: "description", content: "Scan any everyday object and ReLoop's AI recommends the best second life: reuse, repair, upcycle, donate, sell, or recycle. A circular economy prototype." },
      { property: "og:title", content: "ReLoop — AI Reuse Ideas for Everyday Objects" },
      { property: "og:description", content: "Snap it, scan it, ReLoop it. AI-ranked second-life options for the objects you already own." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});


function Landing() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-forest">
              <Sparkles className="h-3.5 w-3.5" /> Powered by circular AI
            </span>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-forest">
              Every object<br />
              deserves a <span className="italic text-sage-deep">second life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Snap it. Scan it. ReLoop it. Our AI turns anything in your home into
              ranked ideas to reuse, repair, upcycle, donate, sell, or recycle —
              with real CO₂ savings behind every step.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/scanner"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:bg-forest/90 transition-all"
              >
                <ScanLine className="h-4 w-4" />
                Scan an object
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-medium text-forest hover:bg-sage/30 transition-colors"
              >
                See how it works
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { k: "6", v: "Loop paths per item" },
                { k: "AI", v: "Vision-based analysis" },
                { k: "Prototype", v: "Early access build" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl text-forest">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>

          </div>

          <div className="relative animate-blur-in">
            <div className="absolute -inset-6 rounded-[3rem] bg-[var(--gradient-hero)] blur-2xl opacity-70" />
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-lift)] border border-border/60">
              <img
                src={heroImg}
                alt="Beautifully arranged upcycled objects, plants and leaves"
                width={1400}
                height={1200}
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-[var(--shadow-soft)] w-56 animate-float">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-sage-deep animate-pulse" /> Analyzing…
              </div>
              <p className="mt-1 font-display text-lg text-forest leading-tight">Glass Jar → 5 ideas</p>
            </div>
            <div className="absolute -top-4 -right-4 glass rounded-full px-4 py-2 flex items-center gap-2 shadow-[var(--shadow-soft)] animate-float" style={{ animationDelay: "-2s" }}>
              <Leaf className="h-4 w-4 text-sage-deep" />
              <span className="text-xs font-medium text-forest">High reuse potential</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">How it works</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Three steps to close the loop.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { icon: Camera, title: "Capture", body: "Snap a photo, upload, or drag-and-drop any everyday object.", n: "01" },
            { icon: Sparkles, title: "Analyze", body: "Our AI identifies material, condition, and reuse potential in seconds.", n: "02" },
            { icon: Recycle, title: "ReLoop", body: "Follow tailored ideas to repair, upcycle, donate, sell, or recycle.", n: "03" },
          ].map((step) => (
            <div key={step.title} className="group relative overflow-hidden rounded-3xl bg-card p-8 border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500">
              <span className="absolute top-6 right-6 font-display text-6xl text-sage/40">{step.n}</span>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sage/40 text-forest">
                <step.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-forest">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="sr-only">Features: scanner, community and impact dashboard</h2>
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-[2rem] bg-forest text-cream p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
            <span className="inline-flex items-center gap-2 rounded-full bg-sage/20 px-3 py-1 text-xs">
              <ScanLine className="h-3 w-3" /> AI Object Scanner
            </span>
            <h3 className="mt-5 font-display text-4xl lg:text-5xl leading-tight">See any object as a possibility.</h3>
            <p className="mt-4 text-cream/80 max-w-md">
              Instant material and condition insights with ranked ideas — from a
              5-minute recycle to a weekend upcycle.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { i: Upload, t: "Upload image or drag & drop" },
                { i: Camera, t: "Snap directly from your camera" },
                { i: MousePointerClick, t: "One-tap suggestion library" },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-3 text-sm">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-cream/10">
                    <f.i className="h-4 w-4" />
                  </span>
                  {f.t}
                </div>
              ))}
            </div>
            <Link to="/scanner" className="mt-10 inline-flex items-center gap-2 rounded-full bg-cream text-forest px-5 py-3 text-sm font-medium hover:bg-cream/90">
              Try the scanner <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-rows-2 gap-8">
            <div className="rounded-[2rem] bg-card p-8 border border-border/60 relative overflow-hidden">
              <span className="inline-flex items-center gap-2 rounded-full bg-sage/40 px-3 py-1 text-xs text-forest">
                <Users className="h-3 w-3" /> Community Hub
              </span>
              <h3 className="mt-4 font-display text-3xl text-forest">A shared space for people who keep things.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Save, remix, and revisit ideas for giving objects a second life. Community sharing is live in this prototype.</p>
              <div className="mt-5 flex -space-x-3">
                {communityPosts.slice(0, 4).map((p) => (
                  <img key={p.id} src={p.image} alt="" className="h-12 w-12 rounded-full object-cover border-2 border-cream" loading="lazy" />
                ))}
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sage text-cream text-[10px] font-medium border-2 border-cream">Demo</span>
              </div>

            </div>
            <div className="rounded-[2rem] bg-accent/50 p-8 border border-border/60 relative overflow-hidden">
              <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs text-forest">
                <Leaf className="h-3 w-3" /> Impact Dashboard · Sample view
              </span>
              <h3 className="mt-4 font-display text-3xl text-forest">Watch your own loops add up.</h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {impactStats.slice(0, 4).map((s) => (
                  <div key={s.label} className="rounded-2xl bg-cream/70 p-3">
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="font-display text-xl text-forest">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Example projects · Prototype</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Ideas to show what ReLoop can do.</h2>

          </div>
          <Link to="/community" className="text-sm font-medium text-forest inline-flex items-center gap-1 hover:gap-2 transition-all">
            Explore all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {communityPosts.map((p) => (
            <Link
              key={p.id}
              to="/community/$slug"
              params={{ slug: p.slug }}
              className="mb-6 break-inside-avoid group block overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-3 left-3 rounded-full glass px-3 py-1 text-[11px] font-medium text-forest">{p.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-forest leading-snug">{p.title}</h3>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Example project</span>
                  <span>Step-by-step guide</span>
                </div>
              </div>

            </Link>
          ))}
        </div>
      </section>

      {/* WHY RELOOP */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Why ReLoop</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Sustainability, made practical.</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { q: "Most items are thrown away simply because the better option isn't obvious in the moment.", n: "The problem", r: "Everyday waste" },
            { q: "ReLoop uses AI vision to identify an object and rank what to do with it — reuse, repair, upcycle, donate, sell, or recycle.", n: "The approach", r: "AI recommendations" },
            { q: "A prototype built to test whether clearer guidance leads to fewer discarded objects at home.", n: "The status", r: "Prototype build" },
          ].map((t) => (
            <figure key={t.n} className="rounded-3xl bg-card border border-border/60 p-7 hover:shadow-[var(--shadow-lift)] transition-all">
              <div className="text-sage-deep font-display text-3xl leading-none">·</div>
              <blockquote className="mt-2 text-sm text-foreground leading-relaxed">{t.q}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream font-display">{t.n.charAt(4)}</span>
                <div>
                  <div className="text-sm font-medium text-forest">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--gradient-leaf)] p-10 md:p-16 text-cream text-center">
          <Leaf className="absolute top-8 left-8 h-8 w-8 opacity-20" />
          <Leaf className="absolute bottom-8 right-8 h-12 w-12 opacity-20" />
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">One object today. A quieter planet tomorrow.</h2>
          <p className="mt-4 text-cream/85 max-w-xl mx-auto">Try the prototype — scan an item and see its second-life options.</p>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/scanner" className="inline-flex items-center gap-2 rounded-full bg-cream text-forest px-6 py-3.5 text-sm font-medium hover:bg-cream/90">
              Start scanning <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3.5 text-sm font-medium hover:bg-cream/10">
              About ReLoop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
