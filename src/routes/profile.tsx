
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Award,
  Bookmark,
  Image as ImageIcon,
  MapPin,
  Settings,
  LogIn,
  Loader2,
  Plus,
} from "lucide-react";

import { useAuth } from "@/lib/auth";
import {
  fetchMyProjects,
  fetchMySavedProjects,
  fetchProfile,
  fetchUserStats,
  qk,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { UploadProjectDialog } from "@/components/upload-project-dialog";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — ReLoop" },
      {
        name: "description",
        content: "Your saved ideas, uploaded projects, badges, and eco impact.",
      },
      { property: "og:title", content: "Your ReLoop Profile" },
      {
        property: "og:description",
        content: "Everything you've built, saved and loved.",
      },
      {
        property: "og:url",
        content: "https://reloop-ai-reuse.lovable.app/profile",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://reloop-ai-reuse.lovable.app/profile",
      },
    ],
  }),
  component: Profile,
});

const tabs = ["Uploads", "Saved", "Badges"] as const;
type Tab = (typeof tabs)[number];

function Profile() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-forest">
          Your ReLoop profile
        </h1>
        <p className="mt-3 text-muted-foreground">
          Sign in to view your uploaded projects, saved ideas and badges.
        </p>

        <Link
          to="/auth"
          search={{ redirect: "/profile" }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-6 py-3 text-sm font-medium hover:bg-forest/90"
        >
          <LogIn className="h-4 w-4" />
          Sign in
        </Link>
      </div>
    );
  }

  return <ProfileContent uid={user.id} />;
}

function ProfileContent({ uid }: { uid: string }) {
  const [tab, setTab] = useState<Tab>("Uploads");
  const [uploadOpen, setUploadOpen] = useState(false);

  const { data: profile } = useQuery({
    queryKey: qk.profile(uid),
    queryFn: () => fetchProfile(uid),
  });

  const {
    data: stats,
    error: statsError,
    isLoading: statsLoading,
    isFetching: statsFetching,
  } = useQuery({
    queryKey: qk.userStats(uid),
    queryFn: () => fetchUserStats(uid),
    retry: false,
  });

  const { data: uploads } = useQuery({
    queryKey: qk.myProjects(uid),
    queryFn: () => fetchMyProjects(uid),
  });

  const { data: saved } = useQuery({
    queryKey: qk.mySaved(uid),
    queryFn: () => fetchMySavedProjects(uid),
  });

  const badges = [
    {
      name: "First loop",
      desc: "Upload your first Community project",
      earned: (stats?.projectsUploaded ?? 0) >= 1,
    },
    {
      name: "Scanner",
      desc: "Complete 5 scanner sessions",
      earned: (stats?.scanCount ?? 0) >= 5,
    },
    {
      name: "Curator",
      desc: "Save 10 Community ideas",
      earned: (stats?.savedCount ?? 0) >= 10,
    },
    {
      name: "Climate keeper",
      desc: "Reach 10 kg estimated CO₂ savings through completed actions",
      earned: (stats?.estimatedCo2Saved ?? 0) >= 10,
    },
    {
      name: "Community voice",
      desc: "Post 3 comments",
      earned: (stats?.commentCount ?? 0) >= 3,
    },
    {
      name: "Prolific maker",
      desc: "Upload 10 Community projects",
      earned: (stats?.projectsUploaded ?? 0) >= 10,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      {/* Temporary statistics debugging */}
      {statsError && (
  <div className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
    <strong>Profile statistics failed to load.</strong>

    <pre className="mt-2 whitespace-pre-wrap break-words text-xs">
      {JSON.stringify(
        statsError,
        Object.getOwnPropertyNames(statsError),
        2
      )}
    </pre>
  </div>
)}

      {statsLoading && (
        <p className="mb-4 text-sm text-muted-foreground">
          Loading your ReLoop statistics...
        </p>
      )}

      <div className="mb-4 rounded-lg border border-border/60 bg-card p-3 text-xs text-muted-foreground">
        Debug: User {uid} | Projects:{" "}
        {stats ? stats.projectsUploaded : "not loaded"} | Fetching:{" "}
        {String(statsFetching)}
      </div>

      {/* Profile header */}
      <div className="rounded-[2rem] overflow-hidden border border-border/60 bg-card">
        <div className="h-40 bg-[var(--gradient-hero)] relative">
          <div className="absolute inset-0 grain-bg opacity-70" />
        </div>

        <div className="px-6 lg:px-10 pb-8 -mt-14 flex flex-col sm:flex-row sm:items-end gap-6">
          <div className="grid h-28 w-28 place-items-center rounded-3xl bg-forest text-cream font-display text-4xl border-4 border-cream shadow-[var(--shadow-lift)]">
            {profile?.avatar_initials ?? "RL"}
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="font-display text-3xl sm:text-4xl text-forest">
              {profile?.display_name ?? "ReLoop maker"}
            </h1>

            <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {profile?.location ?? "Somewhere on Earth"} · Member since{" "}
              {profile
                ? new Date(profile.created_at).toLocaleDateString()
                : "—"}
            </p>

            <div className="mt-4 flex gap-6 text-sm">
              <div>
                <span className="font-display text-xl text-forest">
                  {stats?.projectsUploaded ?? 0}
                </span>{" "}
                <span className="text-muted-foreground">projects</span>
              </div>

              <div>
                <span className="font-display text-xl text-forest">
                  {stats?.savedCount ?? 0}
                </span>{" "}
                <span className="text-muted-foreground">saved</span>
              </div>

              <div>
                <span className="font-display text-xl text-forest">
                  {stats?.ecoScore ?? 0}
                </span>{" "}
                <span className="text-muted-foreground">eco score</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 self-start sm:self-end">
            <button
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium hover:bg-forest/90"
            >
              <Plus className="h-4 w-4" />
              Upload
            </button>

            <button className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-forest">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* Impact statistics */}
      <h2 className="sr-only">Your impact at a glance</h2>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Items reused", value: stats?.itemsReused ?? 0 },
          {
            label: "CO₂ saved (kg)",
            value: (stats?.co2Saved ?? 0).toFixed(1),
          },
          { label: "Waste diverted (kg)", value: "—" },
          { label: "Eco score", value: stats?.ecoScore ?? 0 },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-accent/40 border border-border/60 p-4"
          >
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-1 font-display text-2xl text-forest">
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        Verified impact and estimated Journey impact are tracked separately.
        Estimated CO₂ is based on completed ReLoop actions and is not
        independently verified.
      </p>

      {/* Profile tabs */}
      <div className="mt-10 border-b border-border/60 flex gap-6 overflow-x-auto">
        {tabs.map((t) => {
          const Icon = {
            Uploads: ImageIcon,
            Saved: Bookmark,
            Badges: Award,
          }[t];

          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative pb-4 text-sm font-medium inline-flex items-center gap-2 transition-colors",
                tab === t
                  ? "text-forest"
                  : "text-muted-foreground hover:text-forest",
              )}
            >
              <Icon className="h-4 w-4" />
              {t}

              {tab === t && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="mt-8">
        <h2 className="sr-only">{tab}</h2>

        {tab === "Badges" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((b) => (
              <div
                key={b.name}
                className={cn(
                  "rounded-3xl p-6 border transition-all",
                  b.earned
                    ? "bg-card border-sage-deep/30 shadow-[var(--shadow-soft)]"
                    : "bg-muted/40 border-border/60 opacity-60",
                )}
              >
                <div
                  className={cn(
                    "grid h-14 w-14 place-items-center rounded-2xl",
                    b.earned
                      ? "bg-[var(--gradient-leaf)] text-cream"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <Award className="h-6 w-6" />
                </div>

                <h3 className="mt-4 font-display text-xl text-forest">
                  {b.name}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {b.desc}
                </p>

                <div className="mt-4 text-[11px] uppercase tracking-wider">
                  {b.earned ? (
                    <span className="text-sage-deep">Earned</span>
                  ) : (
                    <span className="text-muted-foreground">Locked</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ProjectGrid
            items={(tab === "Uploads" ? uploads : saved) ?? []}
            emptyLabel={
              tab === "Uploads"
                ? "You haven't uploaded a project yet."
                : "You haven't saved any projects yet."
            }
            emptyCta={
              tab === "Uploads"
                ? {
                    label: "Upload your first project",
                    onClick: () => setUploadOpen(true),
                  }
                : undefined
            }
          />
        )}
      </div>

      <UploadProjectDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
    </div>
  );
}

function ProjectGrid({
  items,
  emptyLabel,
  emptyCta,
}: {
  items: any[];
  emptyLabel: string;
  emptyCta?: { label: string; onClick: () => void };
}) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border/60 rounded-3xl">
        <p className="text-muted-foreground">{emptyLabel}</p>

        {emptyCta && (
          <button
            onClick={emptyCta.onClick}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 text-sm font-medium"
          >
            <Plus className="h-4 w-4" />
            {emptyCta.label}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
      {items.map((p) => (
        <Link
          key={p.id}
          to="/community/$slug"
          params={{ slug: p.slug }}
          className="mb-6 break-inside-avoid block overflow-hidden rounded-3xl bg-card border border-border/60 hover:shadow-[var(--shadow-lift)] transition-all"
        >
          <img
            src={p.before_image_url}
            alt={p.title}
            loading="lazy"
            className="w-full h-auto"
          />

          <div className="p-4">
            <h3 className="font-display text-base text-forest">
              {p.title}
            </h3>
            <div className="mt-1 text-xs text-muted-foreground">
              {p.category}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}