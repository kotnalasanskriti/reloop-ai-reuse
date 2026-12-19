import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ScanLine, Sparkles, Leaf, Recycle, Users, ArrowRight, Camera, Upload, MousePointerClick, BookmarkCheck, HeartHandshake } from "lucide-react";
import heroImg from "@/assets/hero-reloop.jpg";
import { projectsQuery } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReLoop — AI Reuse Ideas for Everyday Objects" },
      { name: "description", content: "Scan everyday objects for AI-generated reuse, repair, donation, upcycling, and recycling ideas, then track the actions you choose." },
      { property: "og:title", content: "ReLoop — AI Reuse Ideas for Everyday Objects" },
      { property: "og:description", content: "Snap it, scan it, ReLoop it. AI-ranked second-life options for the objects you already own." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});


function Landing() {
  const { data: projects, isLoading: projectsLoading, isError: projectsError } = useQuery(projectsQuery());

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
              practical ideas to reuse, repair, upcycle, donate, or recycle. Choose an option
              and keep track of what you actually do.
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
            <div className="absolute -bottom-5 -left-5 glass rounded-2xl px-5 py-4 shadow-[var(--shadow-soft)]">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">From ideas to action</p>
              <p className="mt-1 font-display text-lg text-forest">Scan · Choose · Track</p>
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
              <p className="mt-2 text-sm text-muted-foreground">Browse projects shared by ReLoop members. The feed only shows real submissions.</p>
              <Link to="/community" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
                Browse community projects <ArrowRight className="h-4 w-4" />
              </Link>

            </div>
            <div className="rounded-[2rem] bg-accent/50 p-8 border border-border/60 relative overflow-hidden">
              <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs text-forest">
                <BookmarkCheck className="h-3 w-3" /> My ReLoop Journey
              </span>
              <h3 className="mt-4 font-display text-3xl text-forest">Keep the actions you choose in one place.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Save an AI suggestion, mark it planned, then record it when completed. Your counts come from your own activity.</p>
              <Link to="/journey" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
                Open your journey <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Community projects</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Ideas shared by ReLoop members.</h2>
            <p className="mt-3 text-muted-foreground">Only member-submitted projects appear here. When there are no submissions, the community page will say so.</p>

          </div>
          <Link to="/community" className="text-sm font-medium text-forest inline-flex items-center gap-1 hover:gap-2 transition-all">
            Explore all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 rounded-[2rem] border border-border/60 bg-card p-8 sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage/40 text-forest"><HeartHandshake className="h-5 w-5" /></span>
              <div>
                <h3 className="font-display text-2xl text-forest">A feed built from real projects.</h3>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Member uploads, comments, and reactions are kept separate from ReLoop’s editorial how-to guides.</p>
              </div>
            </div>
            <Link to="/community" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream hover:bg-forest/90">
              Open community <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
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
