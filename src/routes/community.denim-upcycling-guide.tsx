import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Scissors, Ruler, Sparkles, Leaf, Clock, Gauge, Wallet, Check } from "lucide-react";

const CANONICAL = "https://reloop-ai-reuse.lovable.app/community/denim-upcycling-guide";

const projects = [
  {
    id: "tote",
    title: "Denim Tote Bag from Old Jeans",
    keyword: "diy denim tote bag",
    time: "1–2 hours",
    difficulty: "Beginner",
    cost: "Free",
    intro:
      "The gateway denim upcycle. One pair of jeans yields a sturdy, washable tote that carries groceries, laundry, or a laptop with room to spare.",
    materials: ["1 pair of adult jeans", "Matching thread", "Optional lining fabric (~0.5 m)"],
    tools: ["Sewing machine or needle", "Fabric scissors", "Pins", "Ruler"],
    steps: [
      "Cut both legs off just below the crotch seam. The waistband and top become your bag opening.",
      "Turn the jeans inside out. Sew the crotch opening closed with a straight stitch, reinforcing twice.",
      "Cut two 60 cm × 6 cm strips from a leg for handles. Fold each in thirds, press, and top-stitch both long edges.",
      "Pin handles inside the waistband about 12 cm apart on each side. Sew a reinforced square-with-X pattern.",
      "Optional: cut a rectangle from the remaining leg for a lining and hand-stitch it around the top.",
    ],
    tip: "Pick jeans with contrast stitching — the yellow thread already reads as intentional detail.",
  },
  {
    id: "jacket",
    title: "Denim Jacket Revamp with Embroidery & Patches",
    keyword: "denim jacket upcycle",
    time: "3–5 hours",
    difficulty: "Intermediate",
    cost: "€5–15",
    intro:
      "A tired denim jacket becomes a one-of-one piece with hand embroidery, patchwork, and a bleach fade. Zero new fibers required.",
    materials: [
      "Denim jacket (yours or thrifted)",
      "Embroidery thread in 3–5 colors",
      "Fabric scraps for patches",
      "Iron-on interfacing (optional)",
    ],
    tools: ["Embroidery hoop", "Embroidery needles", "Fabric scissors", "Iron"],
    steps: [
      "Wash and dry the jacket. Sketch your design on tracing paper — florals along the collar or a bold back panel both work.",
      "Transfer the design with a water-soluble pen. Hoop one section at a time to keep tension even.",
      "Embroider using satin stitch for fills and back stitch for outlines. Aim for 6-strand thread on denim.",
      "Cut patches from scraps, back with interfacing, and appliqué onto pockets or elbows using a zig-zag stitch.",
      "For a faded panel, dilute bleach 1:4, brush on with a sponge, and rinse thoroughly after 3–5 minutes.",
    ],
    tip: "Embroider on removable segments (pocket flaps, sleeves) first while your hands learn the fabric weight.",
  },
  {
    id: "rug",
    title: "Braided Denim Rug",
    keyword: "denim rug diy",
    time: "Weekend project",
    difficulty: "Intermediate",
    cost: "Free",
    intro:
      "Three or four pairs of jeans turn into a hard-wearing 60 × 90 cm rug perfect for entryways and kitchens.",
    materials: ["3–4 pairs of jeans", "Heavy-duty thread", "Non-slip rug backing (optional)"],
    tools: ["Rotary cutter or scissors", "Ruler", "Large-eye needle"],
    steps: [
      "Cut jeans into 5 cm-wide continuous strips. Join strips end-to-end with a diagonal seam and press flat.",
      "Group strips into three long ropes. Anchor the top ends and braid tightly.",
      "Coil the braid into an oval, hand-stitching each new pass to the previous with heavy thread.",
      "When the rug reaches your target size, tuck the tail underneath and stitch down.",
      "Iron a rug backing to the underside for grip on hard floors.",
    ],
    tip: "Mix light and dark washes for a chevron effect — it hides wear better than a single tone.",
  },
  {
    id: "planter",
    title: "Denim Pocket Wall Planter",
    keyword: "denim wall planter",
    time: "45 minutes",
    difficulty: "Beginner",
    cost: "Free",
    intro:
      "The back pockets of a pair of jeans make instant vertical planters. Perfect for herbs, succulents, or a kids' bedroom garden.",
    materials: ["Back pockets from 2–3 pairs of jeans", "Waterproof canvas or plastic liner", "Wooden dowel"],
    tools: ["Scissors", "Sewing machine", "Staple gun or heavy needle"],
    steps: [
      "Cut each back pocket out with a 2 cm border of surrounding denim.",
      "Sew a rectangle of canvas inside each pocket to hold soil without staining walls.",
      "Attach the pockets to a length of denim waistband, spaced 10 cm apart.",
      "Fold the top edge over a wooden dowel and stitch to form a hanger.",
      "Fill with potting mix, plant, and hang somewhere with morning light.",
    ],
    tip: "Line pockets with plastic drop-cloth if you're hanging indoors — canvas alone will slowly wick moisture.",
  },
  {
    id: "coasters",
    title: "Denim Seam Coasters (Set of 6)",
    keyword: "diy denim coasters",
    time: "30 minutes",
    difficulty: "Beginner",
    cost: "Free",
    intro:
      "The chunkiest inseams and side seams of jeans coil into thirsty, thick coasters. A perfect first denim project.",
    materials: ["Inseams from 2 pairs of jeans", "Fabric glue or heavy thread"],
    tools: ["Seam ripper", "Scissors", "Needle"],
    steps: [
      "Rip out the inseams and side seams intact — you want long, tubular strips.",
      "Start coiling one strip tightly, gluing or stitching each pass to the last.",
      "Grow the coil until the coaster is roughly 10 cm across.",
      "Tuck the tail underneath and secure with a few blind stitches.",
      "Repeat five more times for a matched set.",
    ],
    tip: "The rougher the wash, the more absorbent the coaster — old, faded seams beat new denim every time.",
  },
] as const;

const faqs = [
  {
    q: "What kind of jeans work best for upcycling?",
    a: "Mid-weight (11–14 oz) 100 % cotton denim is easiest to sew by hand and holds shape well. Stretch denim is fine for softer projects like planters and pouches but avoid it for rugs and totes.",
  },
  {
    q: "Do I need a sewing machine to upcycle denim?",
    a: "For rugs, coasters, and simple patches: no — a heavy-duty needle and waxed thread handle everything. For totes and jackets, a basic machine (or a friend with one) saves hours.",
  },
  {
    q: "How do I fade denim without harsh chemicals?",
    a: "Sunlight, salt-water soaks, and lemon juice all lift indigo naturally over a few days. They're gentler on fibers than bleach and won't weaken structural seams.",
  },
  {
    q: "What can I do with tiny denim scraps?",
    a: "Save them in a jar. Once you have a handful, they become quilt squares, keychain tassels, pincushion filling, or applique patches for other denim projects.",
  },
];

export const Route = createFileRoute("/community/denim-upcycling-guide")({
  head: () => ({
    meta: [
      { title: "Denim Upcycling: The Complete Guide to DIY Denim Projects — ReLoop" },
      {
        name: "description",
        content:
          "Five step-by-step denim upcycling projects — tote bag, jacket revamp, braided rug, wall planter, coasters. Materials, tools, and pro tips for turning old jeans into keepsakes.",
      },
      { name: "keywords", content: "denim upcycling, diy denim projects, upcycle old jeans, denim tote bag diy, denim jacket revamp" },
      { property: "og:title", content: "Denim Upcycling — The Complete DIY Guide" },
      {
        property: "og:description",
        content:
          "Turn old jeans into a tote bag, an embroidered jacket, a braided rug, a wall planter, and coasters. Five beginner-to-weekend projects with materials and steps.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: CANONICAL },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Denim Upcycling: The Complete Guide to DIY Denim Projects",
          description:
            "Five denim upcycling projects — tote bag, jacket revamp, braided rug, wall planter, coasters — with full materials, tools, and step-by-step instructions.",
          author: { "@type": "Organization", name: "ReLoop" },
          publisher: { "@type": "Organization", name: "ReLoop" },
          about: ["Denim upcycling", "DIY denim projects", "Sustainable fashion"],
          mainEntityOfPage: CANONICAL,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          projects.map((p) => ({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: p.title,
            description: p.intro,
            totalTime: p.time,
            estimatedCost: p.cost,
            supply: p.materials.map((m) => ({ "@type": "HowToSupply", name: m })),
            tool: p.tools.map((t) => ({ "@type": "HowToTool", name: t })),
            step: p.steps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              text: s,
            })),
          })),
        ),
      },
    ],
  }),
  component: DenimGuide,
});

function DenimGuide() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12">
      <Link
        to="/community"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-forest transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to community
      </Link>

      {/* Hero */}
      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-forest">
          <Sparkles className="h-3.5 w-3.5" /> Featured guide · Textiles
        </div>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl text-forest leading-[1.05]">
          Denim Upcycling: The Complete Guide to DIY Denim Projects
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Old jeans are the most abundant, most durable material sitting in most closets. In this guide you'll turn
          them into five things worth keeping — a tote bag, an embroidered jacket, a braided rug, a wall planter, and
          a set of coasters — with clear steps, honest time estimates, and no new fibers required.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {["Denim upcycling", "DIY denim", "Sustainable fashion", "Zero-waste sewing"].map((t) => (
            <span key={t} className="rounded-full bg-sage/40 text-forest px-3 py-1">
              {t}
            </span>
          ))}
        </div>
      </header>

      {/* Why denim */}
      <section className="mt-14">
        <h2 className="font-display text-3xl text-forest">Why start with denim?</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          A single pair of jeans takes roughly 7,500 litres of water to produce and lasts decades if you sew it
          instead of tossing it. Denim is thick, structural, and forgiving — perfect for beginners because mistakes
          rarely show, and perfect for advanced makers because it holds elaborate embroidery, patchwork, and dye
          without warping.
        </p>
        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          {[
            { icon: Leaf, label: "≈ 33 kg CO₂ saved per pair reused" },
            { icon: Scissors, label: "Sews cleanly by hand or machine" },
            { icon: Ruler, label: "One pair = up to 3 finished items" },
          ].map((m) => (
            <div key={m.label} className="rounded-2xl bg-card border border-border/60 p-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-sage/40 text-forest">
                <m.icon className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm text-forest">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before you start */}
      <section className="mt-14">
        <h2 className="font-display text-3xl text-forest">Before you start</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li className="flex items-start gap-3">
            <Check className="h-4 w-4 text-sage-deep mt-1 shrink-0" />
            Wash and dry the jeans first. New fabric will shrink after; better it happens before you cut.
          </li>
          <li className="flex items-start gap-3">
            <Check className="h-4 w-4 text-sage-deep mt-1 shrink-0" />
            Use denim needles (size 90/14 or 100/16) — universal needles bend and skip stitches on thick seams.
          </li>
          <li className="flex items-start gap-3">
            <Check className="h-4 w-4 text-sage-deep mt-1 shrink-0" />
            Save every off-cut. Waistbands, back pockets, and inseams each have a second life below.
          </li>
        </ul>
      </section>

      {/* Table of contents */}
      <nav aria-label="Projects in this guide" className="mt-14 rounded-3xl border border-border/60 bg-accent/30 p-6">
        <h2 className="font-display text-xl text-forest">The five projects</h2>
        <ol className="mt-4 space-y-2 text-sm">
          {projects.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="inline-flex items-center gap-2 text-forest hover:text-sage-deep">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-cream text-[10px]">
                  {i + 1}
                </span>
                {p.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Projects */}
      {projects.map((p, i) => (
        <section key={p.id} id={p.id} className="mt-16 scroll-mt-28">
          <div className="text-[11px] uppercase tracking-[0.2em] text-sage-deep">Project {i + 1}</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest">{p.title}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{p.intro}</p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: Gauge, label: "Difficulty", value: p.difficulty },
              { icon: Clock, label: "Time", value: p.time },
              { icon: Wallet, label: "Cost", value: p.cost },
            ].map((m) => (
              <div key={m.label} className="rounded-2xl bg-card border border-border/60 p-3">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                  <m.icon className="h-3 w-3" /> {m.label}
                </div>
                <div className="mt-1 font-display text-base text-forest">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-card border border-border/60 p-5">
              <h3 className="font-display text-lg text-forest">Materials</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {p.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sage-deep shrink-0" /> {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-card border border-border/60 p-5">
              <h3 className="font-display text-lg text-forest">Tools</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {p.tools.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-clay shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mt-8 font-display text-xl text-forest">Steps</h3>
          <ol className="mt-4 space-y-3">
            {p.steps.map((s, si) => (
              <li key={si} className="flex items-start gap-4 rounded-2xl bg-background border border-border/60 p-4">
                <span className="shrink-0 grid h-8 w-8 place-items-center rounded-full bg-forest text-cream font-display text-sm">
                  {si + 1}
                </span>
                <p className="text-sm text-forest leading-relaxed">{s}</p>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-sage/20 border border-sage-deep/30 p-4">
            <Sparkles className="h-4 w-4 text-sage-deep mt-0.5 shrink-0" />
            <p className="text-sm text-forest">
              <span className="font-medium">Maker's tip:</span> {p.tip}
            </p>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="mt-16">
        <h2 className="font-display text-3xl text-forest">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-card border border-border/60 p-5 open:shadow-[var(--shadow-soft)]"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display text-lg text-forest">
                {f.q}
                <span className="text-sage-deep transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-16 rounded-[2rem] bg-forest text-cream p-8 lg:p-12 text-center relative overflow-hidden">
        <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl" />
        <h2 className="font-display text-3xl sm:text-4xl leading-tight relative">
          Got denim? Scan it to see every reuse route.
        </h2>
        <p className="mt-4 text-cream/80 max-w-xl mx-auto relative">
          ReLoop's AI reads the wash, weight, and condition of your jeans and ranks the ideas that fit them best.
        </p>
        <Link
          to="/scanner"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream text-forest px-6 py-3.5 text-sm font-medium hover:bg-cream/90 relative"
        >
          Scan your denim <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
}
