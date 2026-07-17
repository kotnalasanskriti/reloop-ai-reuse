import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const RATE_LIMIT_PER_MINUTE = 5;
const RATE_LIMIT_PER_DAY = 50;

type ScanInput = { imageDataUrl: string };

export type ScanRecommendation = {
  title: string;
  category: string;
  difficulty: string;
  time: string;
  cost: string;
  co2Saved: string;
  sustainability: number;
  description: string;
};

export type ScanAnalysis = {
  object: string;
  material: string;
  condition: string;
  reusePotential: string;
  recommendations: ScanRecommendation[];
};

const SYSTEM_PROMPT = `You are ReLoop, an AI that identifies everyday objects and proposes circular-economy next lives for them. Always respond with a single JSON object matching the requested schema. No prose, no markdown fences.`;

const USER_PROMPT = `Identify the primary object in this image. Determine its material and approximate condition. Suggest the four most sustainable next-life options prioritizing reuse, repair, donation, upcycling, and recycling. Return structured JSON with this exact shape:
{
  "object": string,
  "material": string,
  "condition": string,           // e.g. "Excellent", "Good", "Fair", "Poor"
  "reusePotential": string,      // e.g. "High", "Medium", "Low"
  "recommendations": [
    {
      "title": string,           // short, concrete project name
      "category": string,        // one of: Upcycle | Reuse | Repair | Donate | Sell | Recycle
      "difficulty": string,      // Easy | Medium | Hard
      "time": string,            // e.g. "30 min", "2 hrs"
      "cost": string,            // e.g. "Free", "$", "$$"
      "co2Saved": string,        // e.g. "0.8 kg CO₂"
      "sustainability": number,  // 0-100
      "description": string      // 1-2 sentence how-to summary
    }
  ]
}
Return exactly 4 recommendations, ordered from most to least sustainable. Tailor them to the object shown — never return generic bottle ideas unless the object truly is a bottle. If the image is unclear, still make your best guess based on shape, material, and context.`;

function stripFences(text: string): string {
  return text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
}

function extractJson(text: string): unknown {
  const cleaned = stripFences(text);
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Model did not return valid JSON");
  }
}

function normalize(raw: unknown): ScanAnalysis {
  const r = raw as Partial<ScanAnalysis> & { recommendations?: Partial<ScanRecommendation>[] };
  if (!r || typeof r !== "object") throw new Error("Empty analysis");
  const recs = Array.isArray(r.recommendations) ? r.recommendations : [];
  return {
    object: String(r.object ?? "Unknown object"),
    material: String(r.material ?? "Unknown"),
    condition: String(r.condition ?? "Unknown"),
    reusePotential: String(r.reusePotential ?? "Medium"),
    recommendations: recs.slice(0, 4).map((s, i) => ({
      title: String(s.title ?? `Idea ${i + 1}`),
      category: String(s.category ?? "Upcycle"),
      difficulty: String(s.difficulty ?? "Medium"),
      time: String(s.time ?? "1 hr"),
      cost: String(s.cost ?? "$"),
      co2Saved: String(s.co2Saved ?? "—"),
      sustainability:
        typeof s.sustainability === "number"
          ? Math.max(0, Math.min(100, Math.round(s.sustainability)))
          : 75 - i * 10,
      description: String(s.description ?? ""),
    })),
  };
}

export const analyzeObject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown): ScanInput => {
    const i = input as ScanInput;
    if (!i || typeof i.imageDataUrl !== "string" || !i.imageDataUrl.startsWith("data:image/")) {
      throw new Error("imageDataUrl must be a data:image/* URL");
    }
    return { imageDataUrl: i.imageDataUrl };
  })
  .handler(async ({ data, context }): Promise<ScanAnalysis> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("AI service is not configured");

    // Per-user rate limit — count recent scans by this user (RLS-scoped).
    const nowMs = Date.now();
    const minuteAgo = new Date(nowMs - 60_000).toISOString();
    const dayAgo = new Date(nowMs - 86_400_000).toISOString();

    const [{ count: perMinute }, { count: perDay }] = await Promise.all([
      context.supabase
        .from("scans")
        .select("id", { count: "exact", head: true })
        .eq("user_id", context.userId)
        .gte("created_at", minuteAgo),
      context.supabase
        .from("scans")
        .select("id", { count: "exact", head: true })
        .eq("user_id", context.userId)
        .gte("created_at", dayAgo),
    ]);

    if ((perMinute ?? 0) >= RATE_LIMIT_PER_MINUTE) {
      throw new Error("You're scanning too fast. Please wait a moment and try again.");
    }
    if ((perDay ?? 0) >= RATE_LIMIT_PER_DAY) {
      throw new Error(`Daily scan limit of ${RATE_LIMIT_PER_DAY} reached. Try again tomorrow.`);
    }

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: [
              { type: "text", text: USER_PROMPT },
              { type: "image_url", image_url: { url: data.imageDataUrl } },
            ],
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      if (res.status === 429) throw new Error("Rate limit reached. Please try again in a moment.");
      if (res.status === 402) throw new Error("AI credits exhausted. Please add credits to continue.");
      throw new Error(`AI request failed (${res.status}): ${body.slice(0, 200)}`);
    }

    const payload = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = payload.choices?.[0]?.message?.content ?? "";
    if (!content) throw new Error("AI returned an empty response");

    return normalize(extractJson(content));
  });
