import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Upload, Camera, ImagePlus, Sparkles, Clock, Wallet, Gauge, Leaf, RefreshCw, AlertTriangle, LogIn, BookmarkPlus, Loader2 } from "lucide-react";
import { analyzeObject, type ScanAnalysis } from "@/lib/scan.functions";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { qk } from "@/lib/data";
import { toast } from "sonner";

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

type State = "idle" | "analyzing" | "done" | "error";

const LOADING_STEPS = [
  "Uploading image…",
  "Identifying object…",
  "Detecting material…",
  "Assessing condition…",
  "Generating recommendations…",
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Could not read the image"));
    reader.readAsDataURL(file);
  });
}

function Scanner() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const analyze = useServerFn(analyzeObject);
  const [state, setState] = useState<State>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [result, setResult] = useState<ScanAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const saveAction = useMutation({
    mutationFn: async (recommendation: ScanAnalysis["recommendations"][number]) => {
      if (!user || !result) throw new Error("Sign in again before saving this action.");
      const { error } = await supabase.from("user_reloop_actions").insert({
        user_id: user.id,
        object_name: result.object,
        material: result.material,
        condition: result.condition,
        action_title: recommendation.title,
        action_category: recommendation.category,
        action_description: recommendation.description,
        difficulty: recommendation.difficulty,
        time_estimate: recommendation.time,
        cost_estimate: recommendation.cost,
        ai_co2_estimate: recommendation.co2Saved,
        sustainability_score: recommendation.sustainability,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      if (user) await queryClient.invalidateQueries({ queryKey: qk.journey(user.id) });
      toast.success("Action saved to My ReLoop Journey");
    },
    onError: () => toast.error("Couldn't save this action. Please try again."),
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const lastDataUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (state !== "analyzing") return;
    setStepIdx(0);
    const id = setInterval(() => {
      setStepIdx((i) => Math.min(i + 1, LOADING_STEPS.length - 1));
    }, 900);
    return () => clearInterval(id);
  }, [state]);

  const runAnalysis = async (dataUrl: string) => {
    setState("analyzing");
    setError(null);
    setResult(null);
    try {
      const analysis = await analyze({ data: { imageDataUrl: dataUrl } });
      setResult(analysis);
      setState("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong analyzing the image.");
      setState("error");
    }
  };

  const handleFile = async (file: File) => {
    try {
      const dataUrl = await fileToDataUrl(file);
      lastDataUrlRef.current = dataUrl;
      setPreview(dataUrl);
      await runAnalysis(dataUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read the image");
      setState("error");
    }
  };

  const retry = () => {
    if (lastDataUrlRef.current) runAnalysis(lastDataUrlRef.current);
  };

  const reset = () => {
    setPreview(null);
    setResult(null);
    setError(null);
    lastDataUrlRef.current = null;
    setState("idle");
  };

  if (loading) {
    return <div className="mx-auto max-w-7xl px-6 py-24 grid place-items-center text-muted-foreground">Loading…</div>;
  }
  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sage/40 text-forest">
          <Sparkles className="h-6 w-6" />
        </div>
        <h1 className="mt-5 font-display text-4xl text-forest">Sign in to scan an object</h1>
        <p className="mt-3 text-muted-foreground">
          The AI scanner is available to ReLoop members. Sign in to analyze images, save results, and track your impact.
        </p>
        <Link
          to="/auth"
          search={{ redirect: "/scanner" }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-6 py-3 text-sm font-medium hover:bg-forest/90"
        >
          <LogIn className="h-4 w-4" /> Sign in to continue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">AI Object Scanner</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">Show us the object. We'll show you the possibilities.</h1>
        <p className="mt-3 text-muted-foreground">Upload, drag-and-drop, or capture directly — we analyze material, condition, and reuse potential in real time.</p>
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
                  <div className="absolute inset-0 grid place-items-center bg-forest/75 backdrop-blur-sm">
                    <div className="text-center text-cream w-full max-w-xs px-6">
                      <div className="relative mx-auto h-16 w-16">
                        <span className="absolute inset-0 rounded-full border-2 border-cream/20" />
                        <span className="absolute inset-0 rounded-full border-2 border-cream border-t-transparent animate-spin" />
                        <Leaf className="absolute inset-0 m-auto h-6 w-6 animate-pulse" />
                      </div>
                      <p className="mt-4 font-display text-xl">{LOADING_STEPS[stepIdx]}</p>
                      <ul className="mt-4 space-y-1 text-left text-xs text-cream/80">
                        {LOADING_STEPS.map((s, i) => (
                          <li key={s} className={cn("flex items-center gap-2", i > stepIdx && "opacity-40")}>
                            <span className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              i < stepIdx ? "bg-cream" : i === stepIdx ? "bg-cream animate-pulse" : "bg-cream/40"
                            )} />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {(state === "done" || state === "error") && (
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
                  <h2 className="mt-5 font-display text-2xl text-forest">Drop an image here</h2>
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

          <p className="mt-6 text-xs text-muted-foreground">
            Tip: good lighting and a clean background help the AI identify materials more accurately.
          </p>
        </div>

        {/* Results */}
        <div className="rounded-[2rem] bg-cream border border-border/60 p-6 lg:p-8">
          {state === "idle" || state === "analyzing" ? (
            <div className="h-full min-h-[24rem] grid place-items-center text-center">
              <div>
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent/60 text-forest">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl text-forest">
                  {state === "analyzing" ? "Analyzing your object…" : "Your ideas will appear here"}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
                  AI-generated suggestions. Environmental figures are estimates, not measured savings.
                </p>
              </div>
            </div>
          ) : state === "error" ? (
            <div className="h-full min-h-[24rem] grid place-items-center text-center">
              <div className="max-w-sm">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-destructive/10 text-destructive">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl text-forest">We couldn't analyze that image</h2>
                <p className="mt-2 text-sm text-muted-foreground">{error}</p>
                <div className="mt-5 flex justify-center gap-3">
                  <button
                    onClick={retry}
                    disabled={!lastDataUrlRef.current}
                    className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium hover:bg-forest/90 disabled:opacity-50"
                  >
                    <RefreshCw className="h-4 w-4" /> Try again
                  </button>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-forest"
                  >
                    New image
                  </button>
                </div>
              </div>
            </div>
          ) : result ? (
            <div className="animate-fade-up">
              <div className="grid grid-cols-2 gap-3">
                <MetaCard label="Object" value={result.object} />
                <MetaCard label="Material" value={result.material} />
                <MetaCard label="Condition" value={result.condition} />
                <MetaCard label="Reuse Potential" value={result.reusePotential} accent />
              </div>

              <div className="mt-6">
                <h2 className="font-display text-2xl text-forest">Suggested actions</h2>
                <div className="mt-4 space-y-3">
                  {result.recommendations.map((s, i) => (
                    <article
                      key={`${s.title}-${i}`}
                      className="rounded-2xl border border-border/60 bg-background p-4 hover:border-sage-deep/40 hover:shadow-[var(--shadow-soft)] transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-cream text-[10px] font-medium">{i + 1}</span>
                            <h3 className="font-display text-lg text-forest">{s.title}</h3>
                          </div>
                          <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-sage/40 text-forest text-[10px] font-medium uppercase tracking-wider px-2.5 py-1">
                          {s.category}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <Chip icon={Gauge}>{s.difficulty}</Chip>
                        <Chip icon={Clock}>{s.time}</Chip>
                        <Chip icon={Wallet}>{s.cost}</Chip>
                        <Chip icon={Leaf}>AI estimate: {s.co2Saved}</Chip>
                        <div className="ml-auto flex items-center gap-2 min-w-[8rem]">
                          <Leaf className="h-3.5 w-3.5 text-sage-deep" />
                          <div className="relative h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-[var(--gradient-leaf)]"
                              style={{ width: `${s.sustainability}%` }}
                            />
                          </div>
                          <span className="text-forest font-medium" aria-label={`AI sustainability estimate ${s.sustainability} out of 100`}>{s.sustainability}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => saveAction.mutate(s)}
                        disabled={saveAction.isPending}
                        className="mt-4 inline-flex items-center gap-2 rounded-full border border-forest/20 px-4 py-2 text-xs font-medium text-forest transition-colors hover:bg-sage/30 disabled:opacity-50"
                      >
                        {saveAction.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                        Save to My ReLoop Journey
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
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
