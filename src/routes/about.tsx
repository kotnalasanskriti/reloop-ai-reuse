import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Recycle, Sparkles, Globe2, HeartHandshake, Target, ArrowRight, Code2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ReLoop — AI Circular Economy Prototype" },
      { name: "description", content: "ReLoop is an AI-powered circular economy prototype that identifies everyday objects and recommends the best second-life action: reuse, repair, donate, upcycle, or recycle." },
      { property: "og:title", content: "About ReLoop — AI Circular Economy Prototype" },
      { property: "og:description", content: "Learn about ReLoop, a prototype platform making sustainable decisions simple, practical, and accessible with AI." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Recycle, title: "Circular by default", body: "Every feature is designed to extend an object's life, not shorten it." },
  { icon: Sparkles, title: "AI that empowers", body: "AI is used to inspire practical action, never to replace human craft." },
  { icon: HeartHandshake, title: "Simple and accessible", body: "Sustainable choices should take seconds, not research." },
  { icon: Globe2, title: "Honest about scope", body: "This is a working prototype — no inflated claims, only what it actually does." },
];

const capabilities = [
  { title: "Identify", body: "Upload or snap a photo and an AI vision model recognises the object, its likely material, and its condition." },
  { title: "Recommend", body: "ReLoop ranks the most suitable next action: reuse, repair, donation, upcycling, selling, or recycling." },
  { title: "Guide", body: "Each recommendation comes with step-by-step actions so the suggested option is easy to follow through on." },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-16 text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-forest">
          <Leaf className="h-3.5 w-3.5" /> About the project
        </span>
        <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-forest">
          Giving every object<br /> a <span className="italic text-sage-deep">second life.</span>
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
          ReLoop is an AI-powered circular economy platform developed as a prototype to encourage
          sustainable decision-making. The platform helps users identify everyday objects through AI
          and recommends the most suitable action — reuse, repair, donation, upcycling, or recycling.
          ReLoop aims to reduce unnecessary waste by making sustainability simple, practical, and accessible.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-[2rem] bg-forest text-cream p-10 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
          <Target className="h-8 w-8 text-sage" />
          <h2 className="mt-5 font-display text-3xl">Mission</h2>
          <p className="mt-3 text-cream/85 leading-relaxed">
            Empower people to make smarter sustainability decisions by giving every object a second
            life through AI-powered recommendations.
          </p>
        </div>
        <div className="rounded-[2rem] bg-accent/50 p-10 border border-border/60 relative overflow-hidden">
          <Sparkles className="h-8 w-8 text-forest" />
          <h2 className="mt-5 font-display text-3xl text-forest">Vision</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            To build a future where AI makes sustainable living simple, accessible, and part of
            everyday life.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">What we believe</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Principles that shape every pixel.</h2>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl bg-card p-6 border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all duration-500">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/40 text-forest">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl text-forest">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">What the prototype does</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">From photo to practical action.</h2>
        </div>
        <ol className="mt-12 relative border-l-2 border-sage/40 ml-4 space-y-10">
          {capabilities.map((m) => (
            <li key={m.title} className="pl-8 relative">
              <span className="absolute -left-[11px] top-1 grid h-5 w-5 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream text-[10px]">
                <Leaf className="h-2.5 w-2.5" />
              </span>
              <div className="font-display text-2xl text-forest">{m.title}</div>
              <p className="mt-1 text-sm text-muted-foreground max-w-xl">{m.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Founder</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Built by one developer.</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-[auto_1fr] gap-8 items-center rounded-[2rem] bg-card p-8 sm:p-10 border border-border/60">
          <div className="mx-auto md:mx-0 grid h-24 w-24 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream font-display text-3xl">
            SK
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-forest">Sanskriti Kotnala</h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-sage-deep">Developer &amp; Project Creator</p>
            <p className="mt-3 text-sm text-muted-foreground max-w-xl">
              ReLoop is designed and built as a solo project, exploring how AI can turn everyday
              disposal decisions into sustainable ones.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-sage/30 px-3 py-1 text-xs text-forest">
              <Code2 className="h-3 w-3" /> Prototype build
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--gradient-leaf)] p-10 md:p-14 text-cream text-center">
          <Leaf className="absolute top-8 left-8 h-8 w-8 opacity-20" />
          <Leaf className="absolute bottom-8 right-8 h-12 w-12 opacity-20" />
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">Try the next loop.</h2>
          <p className="mt-4 text-cream/85 max-w-xl mx-auto">Scan an object and see what it could become instead of waste.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/scanner" className="inline-flex items-center gap-2 rounded-full bg-cream text-forest px-6 py-3.5 text-sm font-medium hover:bg-cream/90">
              Try the scanner <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3.5 text-sm font-medium hover:bg-cream/10">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
