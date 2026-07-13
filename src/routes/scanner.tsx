import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, Camera, ImagePlus, Sparkles, Clock, Wallet, Gauge, Leaf, RefreshCw, Check } from "lucide-react";
import { scanResult } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/scanner")({
  head: () => ({
    meta: [
      { title: "AI Scanner — ReLoop" },
      { name: "description", content: "Upload or capture any object and get AI-powered reuse ideas in seconds." },
      { property: "og:title", content: "AI Object Scanner — Instant Reuse Ideas" },
      { property: "og:description", content: "Point ReLoop's AI at any everyday object and get ranked ways to repair, upcycle, donate, sell, or recycle it." },
      { property: "og:url", content: "https://reloop-ai-reuse.lovable.app/scanner" },
    ],
    links: [{ rel: "canonical", href: "https://reloop-ai-reuse.lovable.app/scanner" }],
  }),
  component: Scanner,
});

type State = "idle" | "analyzing" | "done";

function Scanner() {
  const [state, setState] = useState<State>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setState("analyzing");
    setTimeout(() => setState("done"), 2400);
  };

  const reset = () => {
    setPreview(null);
    setState("idle");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">AI Object Scanner</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Show us the object. We'll show you the possibilities.</h1>
        <p className="mt-3 text-muted-foreground">Upload, drag-and-drop, or capture directly — we analyze material, condition, and reuse potential.</p>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1.15fr_1fr] gap-8">
        {/* Uploader */}
        <div className="rounded-[2rem] bg-card border border-border/60 p-6 lg:p-8">
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              const f = e.dataTransfer.files?.[0];
              if (f) handleFile(f);
            }}
            className={cn(
              "relative rounded-[1.5rem] border-2 border-dashed transition-all duration-300 overflow-hidden",
              drag ? "border-sage-deep bg-sage/20" : "border-border bg-muted/40",
              preview ? "aspect-square lg:aspect-[4/3]" : "aspect-[4/3]"
            )}
          >
            {preview ? (
              <>
                <img src={preview} alt="Object scan preview" className="absolute inset-0 h-full w-full object-cover" />
                {state === "analyzing" && (
                  <div className="absolute inset-0 grid place-items-center bg-forest/70 backdrop-blur-sm">
                    <div className="text-center text-cream">
                      <div className="relative mx-auto h-16 w-16">
                        <span className="absolute inset-0 rounded-full border-2 border-cream/20" />
                        <span className="absolute inset-0 rounded-full border-2 border-cream border-t-transparent animate-spin" />
                        <Leaf className="absolute inset-0 m-auto h-6 w-6 animate-pulse" />
                      </div>
                      <p className="mt-4 font-display text-xl">Reading the material…</p>
                      <p className="mt-1 text-xs text-cream/70">Identifying shape, texture and reuse pathways</p>
                    </div>
                  </div>
                )}
                {state === "done" && (
                  <button onClick={reset} className="absolute top-4 right-4 rounded-full glass px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 shadow-[var(--shadow-soft)]">
                    <RefreshCw className="h-3 w-3" /> Scan again
                  </button>
                )}
              </>
            ) : (
              <div className="absolute inset-0 grid place-items-center p-8 text-center">
                <div>
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sage/40 text-forest">
                    <ImagePlus className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-forest">Drop an image here</h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
                    JPG, PNG or HEIC up to 10 MB. Or use one of the options below.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => inputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium hover:bg-forest/90"
                    >
                      <Upload className="h-4 w-4" /> Upload image
                    </button>
                    <button
                      onClick={() => inputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-forest"
                    >
                      <Camera className="h-4 w-4" /> Take a photo
                    </button>
                  </div>
                </div>
              </div>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              capture="environment"
              aria-label="Upload an image of an object to scan"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </div>

          {/* Example items */}
          <div className="mt-6">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Or try an example</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Plastic bottle", "Old jeans", "Glass jar", "Cardboard box", "Tin cans"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => { setPreview(null); setState("analyzing"); setTimeout(() => setState("done"), 1800); }}
                  className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium hover:bg-sage/30 hover:border-sage-deep/40 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="rounded-[2rem] bg-cream border border-border/60 p-6 lg:p-8">
          {state !== "done" ? (
            <div className="h-full min-h-[24rem] grid place-items-center text-center">
              <div>
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent/60 text-forest">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl text-forest">Your ideas will appear here</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
                  Ranked by difficulty, time, cost, and sustainability score.
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="grid grid-cols-2 gap-3">
                <MetaCard label="Object" value={scanResult.object} />
                <MetaCard label="Material" value={scanResult.material} />
                <MetaCard label="Condition" value={scanResult.condition} />
                <MetaCard label="Reuse Potential" value={scanResult.reusePotential} accent />
              </div>

              <div className="mt-6">
                <h2 className="font-display text-2xl text-forest">Suggested actions</h2>
                <div className="mt-4 space-y-3">
                  {scanResult.suggestions.map((s, i) => (
                    <Link
                      key={s.id}
                      to="/scanner/$id"
                      params={{ id: s.id }}
                      className="block group rounded-2xl border border-border/60 bg-background p-4 hover:border-sage-deep/40 hover:shadow-[var(--shadow-soft)] transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-cream text-[10px] font-medium">{i + 1}</span>
                            <h4 className="font-display text-lg text-forest">{s.title}</h4>
                          </div>
                          <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
                        </div>
                        <span className="shrink-0 grid h-9 w-9 place-items-center rounded-full bg-sage/40 text-forest opacity-0 group-hover:opacity-100 transition-opacity">
                          <Check className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <Chip icon={Gauge}>{s.difficulty}</Chip>
                        <Chip icon={Clock}>{s.time}</Chip>
                        <Chip icon={Wallet}>{s.cost}</Chip>
                        <div className="ml-auto flex items-center gap-2 min-w-[8rem]">
                          <Leaf className="h-3.5 w-3.5 text-sage-deep" />
                          <div className="relative h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-[var(--gradient-leaf)]"
                              style={{ width: `${s.sustainability}%` }}
                            />
                          </div>
                          <span className="text-forest font-medium">{s.sustainability}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetaCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={cn(
      "rounded-2xl p-4 border",
      accent ? "bg-forest text-cream border-forest" : "bg-background border-border/60"
    )}>
      <div className={cn("text-[11px] uppercase tracking-wider", accent ? "text-cream/70" : "text-muted-foreground")}>{label}</div>
      <div className={cn("mt-1 font-display text-xl", accent ? "text-cream" : "text-forest")}>{value}</div>
    </div>
  );
}

function Chip({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
      <Icon className="h-3 w-3" /> {children}
    </span>
  );
}
