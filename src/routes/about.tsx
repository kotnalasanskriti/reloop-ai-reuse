import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Recycle, Sparkles, Globe2, HeartHandshake, Target, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ReLoop — Our Circular Mission" },
      { name: "description", content: "ReLoop is on a mission to keep everyday objects out of landfills using AI-powered reuse ideas, a maker community, and measurable impact." },
      { property: "og:title", content: "About ReLoop — Our Circular Mission" },
      { property: "og:description", content: "Meet the team, the mission, and the science behind ReLoop's circular economy platform." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Recycle, title: "Circular by default", body: "Every feature is designed to extend an object's life, not shorten it." },
  { icon: Sparkles, title: "AI that empowers", body: "We use AI to inspire creativity, never to replace human craft." },
  { icon: HeartHandshake, title: "Community first", body: "Real makers, real stories, real second lives — shared openly." },
  { icon: Globe2, title: "Planet accountable", body: "Every scan tracks CO₂, water, and landfill saved. Numbers over vibes." },
];

const team = [
  { name: "Aarav Mehta", role: "Founder & CEO", initials: "AM", bio: "Ex-materials engineer turned circular-economy nerd." },
  { name: "Lena Okafor", role: "Head of AI", initials: "LO", bio: "Built vision systems for waste-sorting robotics." },
  { name: "Sofia Ricci", role: "Design Lead", initials: "SR", bio: "Believes good design makes reuse feel joyful." },
  { name: "Kenji Watanabe", role: "Community", initials: "KW", bio: "Runs makerspaces, tells great repair stories." },
];

const milestones = [
  { year: "2023", title: "The first loop", body: "Born from a Tokyo repair café where a broken kettle became a planter." },
  { year: "2024", title: "AI Scanner v1", body: "Trained on 2M annotated objects across 40 material classes." },
  { year: "2025", title: "10k creators", body: "Community crossed ten thousand active makers in 62 countries." },
  { year: "2026", title: "Measured impact", body: "Verified 42 tonnes of CO₂ diverted and counting." },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-16 text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-forest">
          <Leaf className="h-3.5 w-3.5" /> Our story
        </span>
        <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-forest">
          We're building a world<br /> that <span className="italic text-sage-deep">throws less away.</span>
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
          ReLoop is a circular-economy platform where AI helps every household see the
          potential in what they already own — before it becomes waste.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-[2rem] bg-forest text-cream p-10 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
          <Target className="h-8 w-8 text-sage" />
          <h2 className="mt-5 font-display text-3xl">Our mission</h2>
          <p className="mt-3 text-cream/85 leading-relaxed">
            Divert one billion everyday objects from landfills by 2030 — by making
            reuse the easiest, most delightful choice a person can make at home.
          </p>
        </div>
        <div className="rounded-[2rem] bg-accent/50 p-10 border border-border/60 relative overflow-hidden">
          <Sparkles className="h-8 w-8 text-forest" />
          <h2 className="mt-5 font-display text-3xl text-forest">How we got here</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            A broken electric kettle. A weekend at a Tokyo repair café. A prototype
            scribbled on the back of a receipt. Three years later, ReLoop lives in the
            pockets of makers across 62 countries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">What we believe</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Values that shape every pixel.</h2>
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
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Milestones</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Small loops. Big momentum.</h2>
        </div>
        <ol className="mt-12 relative border-l-2 border-sage/40 ml-4 space-y-10">
          {milestones.map((m) => (
            <li key={m.year} className="pl-8 relative">
              <span className="absolute -left-[11px] top-1 grid h-5 w-5 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream text-[10px]">
                <Leaf className="h-2.5 w-2.5" />
              </span>
              <div className="font-display text-2xl text-forest">{m.year} — {m.title}</div>
              <p className="mt-1 text-sm text-muted-foreground max-w-xl">{m.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">The team</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Humans behind the loops.</h2>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((t) => (
            <div key={t.name} className="rounded-3xl bg-card p-6 border border-border/60 text-center hover:shadow-[var(--shadow-lift)] transition-all">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream font-display text-2xl">
                {t.initials}
              </div>
              <h3 className="mt-4 font-display text-lg text-forest">{t.name}</h3>
              <p className="text-xs uppercase tracking-wider text-sage-deep">{t.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--gradient-leaf)] p-10 md:p-14 text-cream text-center">
          <Leaf className="absolute top-8 left-8 h-8 w-8 opacity-20" />
          <Leaf className="absolute bottom-8 right-8 h-12 w-12 opacity-20" />
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">Be part of the next loop.</h2>
          <p className="mt-4 text-cream/85 max-w-xl mx-auto">Whether you scan, share, or just save an idea — every action counts.</p>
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
