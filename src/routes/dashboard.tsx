
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Leaf,
  TrendingUp,
  Recycle,
  Users,
  Trash2,
  Sparkles,
  LogIn,
  Loader2,
  ClipboardCheck,
  Cloud,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { fetchUserStats, qk } from "@/lib/data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Impact Dashboard — ReLoop" },
      {
        name: "description",
        content:
          "Track items reused, CO₂ saved, waste diverted from landfill, and your weekly impact.",
      },
      {
        property: "og:title",
        content: "Your Sustainability Dashboard — ReLoop",
      },
      {
        property: "og:description",
        content: "See the real-world footprint of every loop you close.",
      },
      {
        property: "og:url",
        content: "https://reloop-ai-reuse.lovable.app/dashboard",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://reloop-ai-reuse.lovable.app/dashboard",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) return <SignInPrompt />;

  return <DashboardContent uid={user.id} />;
}

function SignInPrompt() {
  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="font-display text-4xl text-forest">
        Your impact dashboard
      </h1>

      <p className="mt-3 text-muted-foreground">
        Sign in to track items reused, CO₂ saved and every loop you close.
      </p>

      <Link
        to="/auth"
        search={{ redirect: "/dashboard" }}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-6 py-3 text-sm font-medium hover:bg-forest/90"
      >
        <LogIn className="h-4 w-4" /> Sign in
      </Link>
    </div>
  );
}

function DashboardContent({ uid }: { uid: string }) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: qk.userStats(uid),
    queryFn: () => fetchUserStats(uid),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-forest">
          Dashboard unavailable
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We couldn't load your impact data. Please try again.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-6 rounded-full bg-forest px-6 py-3 text-sm text-cream"
        >
          Try again
        </button>
      </div>
    );
  }

  const stats = data ?? {
    projectsUploaded: 0,
    verifiedProjectCount: 0,
    verifiedScanCount: 0,
    itemsReused: 0,
    co2Saved: 0,
    wasteKg: null,
    ecoScore: 0,
    savedCount: 0,
    completedActionCount: 0,
    estimatedCo2Saved: 0,
    activity: [],
  };

  const cards = [
    { icon: Recycle, label: "Items reused", value: stats.itemsReused },
    {
      icon: Leaf,
      label: "CO₂ saved (kg)",
      value: stats.co2Saved.toFixed(1),
    },
    {
      icon: Trash2,
      label: "Waste diverted (kg)",
      value: stats.wasteKg ?? "—",
    },
    { icon: Users, label: "Eco score", value: stats.ecoScore },
  ];

  // Last seven calendar days, including today.
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(today);
  start.setDate(today.getDate() - 6);

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  });

  const weekly = new Array(7).fill(0);

  for (const activity of stats.activity as {
    created_at: string;
    kind: string;
  }[]) {
    const date = new Date(activity.created_at);

    if (Number.isNaN(date.getTime())) continue;

    date.setHours(0, 0, 0, 0);

    const index = Math.floor(
      (date.getTime() - start.getTime()) / 86400000,
    );

    if (index >= 0 && index < 7) {
      weekly[index]++;
    }
  }

  const max = Math.max(...weekly, 1);

  const estimateCards = [
    {
      icon: ClipboardCheck,
      label: "Completed Journey actions",
      value: stats.completedActionCount,
      description: "Actions marked as completed",
    },
    {
      icon: Cloud,
      label: "Estimated CO₂ savings",
      value: `${stats.estimatedCo2Saved.toFixed(2)} kg`,
      description: "AI estimates from completed Journey actions",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">
            Sustainability Dashboard
          </p>

          <h1 className="mt-3 font-display text-4xl sm:text-5xl text-forest">
            Small loops, meaningful numbers.
          </h1>
        </div>

        <div className="rounded-full glass px-4 py-2 text-xs text-forest flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5" /> Updated just now
        </div>
      </div>

      {/* Verified impact */}
      <section className="mt-10">
        <div className="mb-4">
          <h2 className="font-display text-2xl text-forest">
            Verified impact
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Environmental impact confirmed by ReLoop.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((s) => {
            const Icon = s.icon;

            return (
              <div
                key={s.label}
                className="rounded-3xl bg-card border border-border/60 p-6 hover:shadow-[var(--shadow-lift)] transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/40 text-forest">
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sage-deep">
                    <TrendingUp className="h-3 w-3" /> live
                  </span>
                </div>

                <div className="mt-5 font-display text-4xl text-forest">
                  {s.value}
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Only ReLoop-verified projects and scans contribute to these totals.
          Unverified activity is excluded.
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Waste diverted is not yet calculated because material weight is not
          currently tracked.
        </p>
      </section>

      {/* Journey estimates */}
      <section className="mt-10">
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-sage-deep" />
            <h2 className="font-display text-2xl text-forest">
              Your Journey estimates
            </h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Progress from actions completed in My Journey.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {estimateCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-3xl border border-sage/40 bg-sage/10 p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/30 text-forest">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div>
                    <p className="text-sm font-medium text-forest">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 font-display text-4xl text-forest">
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          These are AI-generated estimates from completed Journey actions,
          not independently verified environmental impact.
        </p>
      </section>

      {/* Weekly activity and breakdown */}
      <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="rounded-3xl bg-card border border-border/60 p-6 lg:p-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-forest">
                Weekly loops
              </h2>
              <p className="text-sm text-muted-foreground">
                Actions in the last 7 days
              </p>
            </div>

            <span className="font-display text-2xl text-forest">
              {weekly.reduce((a, b) => a + b, 0)}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-7 gap-3 items-end h-48">
            {weekly.map((v, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 h-full"
              >
                <div className="relative flex-1 w-full flex items-end">
                  <div
                    className="w-full rounded-t-2xl bg-[var(--gradient-leaf)] transition-all duration-500"
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                </div>

                <div className="text-xs text-muted-foreground">
                  {days[i]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-forest text-cream p-6 lg:p-8 relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl" />

          <h2 className="font-display text-2xl">
            Your ReLoop breakdown
          </h2>

          <p className="mt-1 text-cream/70 text-sm">
            Every loop you closed so far.
          </p>

          <ul className="mt-6 space-y-4 text-sm">
            <BreakdownRow
              k={`${stats.projectsUploaded} project${stats.projectsUploaded === 1 ? "" : "s"}`}
              v="shared with the community"
            />

            <BreakdownRow
              k={`${stats.itemsReused} item${stats.itemsReused === 1 ? "" : "s"}`}
              v="given a second life"
            />

            <BreakdownRow
              k={`${stats.co2Saved.toFixed(1)} kg CO₂`}
              v="verified savings"
            />

            <BreakdownRow
              k={`${stats.savedCount} idea${stats.savedCount === 1 ? "" : "s"}`}
              v="saved for later"
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

function BreakdownRow({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-cream/10">
        <Leaf className="h-3 w-3" />
      </span>

      <span>
        <span className="text-cream font-medium">{k}</span>{" "}
        <span className="text-cream/70">{v}</span>
      </span>
    </li>
  );
}
