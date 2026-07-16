import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { qk, slugify } from "@/lib/data";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { X, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { categories } from "@/lib/mock-data";

const schema = z.object({
  title: z.string().trim().min(3, "Title too short").max(100),
  description: z.string().trim().min(10, "Add a short description").max(2000),
  category: z.string().min(1),
  difficulty: z.enum(["Easy", "Medium", "Advanced"]),
  cost: z.string().trim().max(30).optional(),
  time_required: z.string().trim().max(30).optional(),
  materials: z.string().trim().max(500).optional(),
});

async function fileToDataUrl(file: File): Promise<string> {
  // Compress via canvas to keep under ~1 MB
  const img = new Image();
  const url = URL.createObjectURL(file);
  await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = rej; img.src = url; });
  const maxW = 1200;
  const scale = Math.min(1, maxW / img.width);
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function UploadProjectDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [before, setBefore] = useState<File | null>(null);
  const [after, setAfter] = useState<File | null>(null);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: categories[0] as string,
    difficulty: "Easy" as "Easy" | "Medium" | "Advanced",
    cost: "",
    time_required: "",
    materials: "",
  });

  if (!open) return null;

  function pick(setFile: (f: File | null) => void, setPrev: (s: string | null) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0] ?? null;
      setFile(f);
      setPrev(f ? URL.createObjectURL(f) : null);
    };
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return toast.error("Please sign in first");
    if (!before) return toast.error("A before image is required");
    try {
      const values = schema.parse(form);
      setBusy(true);
      const beforeUrl = await fileToDataUrl(before);
      const afterUrl = after ? await fileToDataUrl(after) : null;
      const materials = (values.materials ?? "").split(",").map((s) => s.trim()).filter(Boolean);
      const slug = `${slugify(values.title)}-${Math.random().toString(36).slice(2, 6)}`;
      const co2 = Math.round((2 + Math.random() * 4) * 10) / 10;
      const { error } = await supabase.from("projects").insert({
        user_id: user.id,
        slug,
        title: values.title,
        description: values.description,
        category: values.category,
        difficulty: values.difficulty,
        cost: values.cost || null,
        time_required: values.time_required || null,
        materials,
        before_image_url: beforeUrl,
        after_image_url: afterUrl,
        co2_saved: co2,
      });
      if (error) throw error;
      await supabase.from("activity").insert({ user_id: user.id, kind: "upload", meta: { title: values.title } });
      toast.success("Project shared with the community!");
      qc.invalidateQueries({ queryKey: qk.projects() });
      qc.invalidateQueries({ queryKey: qk.myProjects(user.id) });
      qc.invalidateQueries({ queryKey: qk.userStats(user.id) });
      onClose();
    } catch (err) {
      const msg = err instanceof z.ZodError ? err.issues[0].message : err instanceof Error ? err.message : "Upload failed";
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-forest/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-[2rem] bg-cream shadow-[var(--shadow-lift)] max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-border/60 bg-cream/95 backdrop-blur">
          <h2 className="font-display text-2xl text-forest">Share a project</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-accent">
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <ImageField label="Before *" preview={beforePreview} onChange={pick(setBefore, setBeforePreview)} />
            <ImageField label="After (optional)" preview={afterPreview} onChange={pick(setAfter, setAfterPreview)} />
          </div>

          <Input label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} placeholder="Denim tote from old jeans" />
          <TextArea label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} placeholder="What you made and how it turned out…" />

          <div className="grid sm:grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} options={[...categories]} />
            <Select label="Difficulty" value={form.difficulty} onChange={(v) => setForm({ ...form, difficulty: v as any })} options={["Easy", "Medium", "Advanced"]} />
            <Input label="Estimated cost" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} placeholder="$0–$5" />
            <Input label="Time required" value={form.time_required} onChange={(v) => setForm({ ...form, time_required: v })} placeholder="1 hour" />
          </div>

          <Input
            label="Materials used"
            value={form.materials}
            onChange={(v) => setForm({ ...form, materials: v })}
            placeholder="Old jeans, thread, scissors (comma separated)"
          />

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-full px-5 py-2.5 text-sm hover:bg-accent">Cancel</button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium hover:bg-forest/90 disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {busy ? "Publishing…" : "Publish project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-forest">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-sage-deep"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-forest">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-sage-deep resize-none"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-forest">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-sage-deep"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function ImageField({ label, preview, onChange }: { label: string; preview: string | null; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="block cursor-pointer">
      <span className="text-xs font-medium text-forest">{label}</span>
      <div className="mt-1 relative aspect-video overflow-hidden rounded-2xl border-2 border-dashed border-border bg-background grid place-items-center hover:border-sage-deep transition">
        {preview ? (
          <img src={preview} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="text-center text-muted-foreground text-xs flex flex-col items-center gap-1">
            <ImageIcon className="h-6 w-6" />
            Click to upload
          </div>
        )}
        <input type="file" accept="image/*" onChange={onChange} className="sr-only" />
      </div>
    </label>
  );
}
