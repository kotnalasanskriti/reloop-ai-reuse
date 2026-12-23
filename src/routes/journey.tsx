
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    Bookmark,
    CalendarDays,
    CheckCircle2,
    Clock,
    Leaf,
    Loader2,
    LogIn,
    Trash2,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/lib/auth";
import {
    fetchJourneyActions,
    fetchMySavedProjects,
    qk,
    type JourneyActionRow,
} from "@/lib/data";
import {
    journeyStatuses,
    summarizeJourney,
    type JourneyStatus,
} from "@/lib/reloop-journey";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/journey")({
    head: () => ({
        meta: [
            { title: "My ReLoop Journey" },
            {
                name: "description",
                content: "Track your saved, planned and completed reuse actions.",
            },
        ],
    }),
    component: Journey,
});

const statusDetails: Record<
    JourneyStatus,
    { label: string; description: string }
> = {
    saved: {
        label: "Saved",
        description: "Ideas you've bookmarked for later.",
    },
    planned: {
        label: "Planned",
        description: "Actions you're preparing to take.",
    },
    completed: {
        label: "Completed",
        description: "Actions you've successfully carried out.",
    },
};

function Journey() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="grid min-h-[60vh] place-items-center">
                <Loader2 className="h-7 w-7 animate-spin text-forest" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="mx-auto max-w-lg px-6 py-24 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent text-forest">
                    <Leaf className="h-8 w-8" />
                </div>
                <h1 className="mt-6 font-display text-4xl text-forest">
                    Your ReLoop Journey
                </h1>
                <p className="mt-3 text-muted-foreground">
                    Sign in to see the reuse ideas you've saved and track your progress
                    towards giving everyday objects a second life.
                </p>
                <Link
                    to="/auth"
                    search={{ redirect: "/journey" }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-cream hover:bg-forest/90"
                >
                    <LogIn className="h-4 w-4" />
                    Sign in to continue
                </Link>
            </div>
        );
    }

    return <JourneyContent userId={user.id} />;
}

function JourneyContent({ userId }: { userId: string }) {
    const queryClient = useQueryClient();

    const {
        data: actions = [],
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: qk.journey(userId),
        queryFn: () => fetchJourneyActions(userId),
    });

    // Fetch bookmarked Community projects separately from AI Scanner actions.
    const {
        data: savedProjects = [],
        isLoading: savedProjectsLoading,
        isError: savedProjectsError,
    } = useQuery({
        queryKey: qk.mySaved(userId),
        queryFn: () => fetchMySavedProjects(userId),
    });

    const updateAction = useMutation({
        mutationFn: async ({
            id,
            status,
        }: {
            id: string;
            status: JourneyStatus;
        }) => {
            const { error } = await supabase
                .from("user_reloop_actions")
                .update({
                    status,
                    updated_at: new Date().toISOString(),
                    completed_at:
                        status === "completed" ? new Date().toISOString() : null,
                })
                .eq("id", id)
                .eq("user_id", userId);

            if (error) throw error;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: qk.journey(userId),
            });
            toast.success("Your journey has been updated.");
        },
        onError: () => {
            toast.error("Couldn't update this action. Please try again.");
        },
    });

    const deleteAction = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from("user_reloop_actions")
                .delete()
                .eq("id", id)
                .eq("user_id", userId);

            if (error) throw error;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: qk.journey(userId),
            });
            toast.success("Action removed from your journey.");
        },
        onError: () => {
            toast.error("Couldn't remove this action. Please try again.");
        },
    });

    // Remove the bookmark from the same saves table used by Community.
    const removeSavedProject = useMutation({
        mutationFn: async (projectId: string) => {
            const { error } = await supabase
                .from("saves")
                .delete()
                .eq("project_id", projectId)
                .eq("user_id", userId);

            if (error) throw error;
        },
        onSuccess: async (_, projectId) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: qk.mySaved(userId),
                }),
                queryClient.invalidateQueries({
                    queryKey: qk.myLikeSave(projectId, userId),
                }),
                queryClient.invalidateQueries({
                    queryKey: qk.userStats(userId),
                }),
            ]);

            toast.success("Bookmark removed.");
        },
        onError: () => {
            toast.error("Couldn't remove this bookmark. Please try again.");
        },
    });

    const summary = summarizeJourney(actions);

    return (
        <main className="mx-auto max-w-7xl px-6 py-12">
            <section className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card p-7 sm:p-10">
                <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-accent/60 blur-3xl" />

                <div className="relative max-w-2xl">
                    <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sage-deep">
                        <Sparkles className="h-4 w-4" />
                        Your sustainability story
                    </p>

                    <h1 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
                        My ReLoop Journey
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                        Every small action counts. Keep track of the ideas you save,
                        the changes you plan, and the objects you've given a second life.
                    </p>

                    <Link
                        to="/scanner"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest/90"
                    >
                        Find your next reuse idea
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            <section className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <SummaryCard label="Total actions" value={summary.total} />
                <SummaryCard label="Saved" value={summary.saved} />
                <SummaryCard label="Planned" value={summary.planned} />
                <SummaryCard label="Completed" value={summary.completed} />
            </section>

            {/* AI Scanner Actions */}
            <div className="mt-10">
                <div>
                    <h2 className="font-display text-2xl text-forest sm:text-3xl">
                        Your saved actions
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage your ideas as they move from inspiration to action.
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid min-h-64 place-items-center">
                        <Loader2 className="h-7 w-7 animate-spin text-forest" />
                    </div>
                ) : isError ? (
                    <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
                        <p className="font-medium text-foreground">
                            We couldn't load your journey.
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {error instanceof Error
                                ? error.message
                                : "Please refresh the page and try again."}
                        </p>
                    </div>
                ) : actions.length === 0 ? (
                    <div className="mt-6 rounded-3xl border border-dashed border-border/70 px-6 py-16 text-center">
                        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent text-forest">
                            <Bookmark className="h-7 w-7" />
                        </div>
                        <h3 className="mt-5 font-display text-2xl text-forest">
                            Your journey starts here
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                            Scan an everyday object and save a reuse recommendation.
                            It will appear here.
                        </p>
                        <Link
                            to="/scanner"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream hover:bg-forest/90"
                        >
                            Open AI Scanner
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="mt-7 space-y-10">
                        {journeyStatuses.map((status) => {
                            const group = actions.filter(
                                (action) => action.status === status,
                            );

                            return (
                                <section key={status}>
                                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                                        <div>
                                            <h3 className="font-display text-xl text-forest">
                                                {statusDetails[status].label}
                                            </h3>
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {statusDetails[status].description}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-forest">
                                            {group.length} {group.length === 1 ? "action" : "actions"}
                                        </span>
                                    </div>

                                    {group.length === 0 ? (
                                        <p className="rounded-2xl border border-dashed border-border/60 p-5 text-sm text-muted-foreground">
                                            No {statusDetails[status].label.toLowerCase()} actions yet.
                                        </p>
                                    ) : (
                                        <div className="grid gap-4 md:grid-cols-2">
                                            {group.map((action) => (
                                                <ActionCard
                                                    key={action.id}
                                                    action={action}
                                                    busy={
                                                        updateAction.isPending || deleteAction.isPending
                                                    }
                                                    onStatusChange={(nextStatus) =>
                                                        updateAction.mutate({
                                                            id: action.id,
                                                            status: nextStatus,
                                                        })
                                                    }
                                                    onDelete={() => {
                                                        const confirmed = window.confirm(
                                                            "Remove this action from your ReLoop Journey?",
                                                        );
                                                        if (confirmed) deleteAction.mutate(action.id);
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </section>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Saved Community Ideas */}
            <section className="mt-14">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-sage-deep">
                        Community collection
                    </p>

                    <h2 className="mt-2 font-display text-2xl text-forest sm:text-3xl">
                        Saved Community Ideas
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Projects from the ReLoop community that you want to explore.
                    </p>
                </div>

                {savedProjectsLoading ? (
                    <div className="grid min-h-40 place-items-center">
                        <Loader2 className="h-7 w-7 animate-spin text-forest" />
                    </div>
                ) : savedProjectsError ? (
                    <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-5">
                        <p className="text-sm text-muted-foreground">
                            Couldn't load your saved community ideas. Please refresh and try again.
                        </p>
                    </div>
                ) : savedProjects.length === 0 ? (
                    <div className="mt-6 rounded-3xl border border-dashed border-border/70 px-6 py-12 text-center">
                        <Bookmark className="mx-auto h-8 w-8 text-forest" />

                        <h3 className="mt-4 font-display text-xl text-forest">
                            Your collection is waiting
                        </h3>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Save interesting projects from the Community and they will appear here.
                        </p>

                        <Link
                            to="/community"
                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream hover:bg-forest/90"
                        >
                            Explore Community
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {savedProjects.map((project) => (
                            <article
                                key={project.id}
                                className="overflow-hidden rounded-3xl border border-border/60 bg-card"
                            >
                                {project.before_image_url && (
                                    <img
                                        src={project.before_image_url}
                                        alt={project.title}
                                        className="h-48 w-full object-cover"
                                    />
                                )}

                                <div className="p-5">
                                    <p className="text-xs font-medium uppercase tracking-wider text-sage-deep">
                                        {project.category}
                                    </p>

                                    <h3 className="mt-2 font-display text-xl text-forest">
                                        {project.title}
                                    </h3>

                                    <p className="mt-2 text-xs text-muted-foreground">
                                        By {project.creator?.display_name ?? "ReLoop Community"}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                                        <span>{project.difficulty}</span>
                                        <span>{project.time_required}</span>
                                        <span>{project.cost}</span>
                                    </div>

                                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                                        <span>{project.like_count} likes</span>
                                        <span>{project.comment_count} comments</span>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                                        <Link
                                            to="/community/$slug"
                                            params={{ slug: project.slug }}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
                                        >
                                            View project
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>

                                        <button
                                            type="button"
                                            disabled={removeSavedProject.isPending}
                                            onClick={() => removeSavedProject.mutate(project.id)}
                                            className="rounded-full px-3 py-2 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

function SummaryCard({
    label,
    value,
}: {
    label: string;
    value: number;
}) {
    return (
        <div className="rounded-2xl border border-border/60 bg-card p-4 sm:p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {label}
            </p>
            <p className="mt-2 font-display text-3xl text-forest">{value}</p>
        </div>
    );
}

function ActionCard({
    action,
    busy,
    onStatusChange,
    onDelete,
}: {
    action: JourneyActionRow;
    busy: boolean;
    onStatusChange: (status: JourneyStatus) => void;
    onDelete: () => void;
}) {
    const currentStatus = journeyStatuses.includes(
        action.status as JourneyStatus,
    )
        ? (action.status as JourneyStatus)
        : "saved";

    const nextStatus: Partial<Record<JourneyStatus, JourneyStatus>> = {
        saved: "planned",
        planned: "completed",
    };

    return (
        <article className="rounded-3xl border border-border/60 bg-card p-5 transition-shadow hover:shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-sage-deep">
                        {action.action_category}
                    </p>
                    <h4 className="mt-2 font-display text-xl text-forest">
                        {action.action_title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {action.object_name}
                        {action.material ? ` · ${action.material}` : ""}
                    </p>
                </div>

                <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-medium capitalize text-forest">
                    {currentStatus}
                </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {action.action_description}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {action.time_estimate}
                </span>
                <span>{action.difficulty}</span>
                <span>{action.cost_estimate}</span>
            </div>

            {action.ai_co2_estimate && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-accent/50 px-3 py-2 text-xs text-forest">
                    <Leaf className="h-4 w-4 shrink-0" />
                    <span>
                        AI-estimated CO₂ benefit: {action.ai_co2_estimate}
                    </span>
                </div>
            )}

            {action.completed_at && (
                <p className="mt-3 flex items-center gap-2 text-xs text-sage-deep">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Completed {new Date(action.completed_at).toLocaleDateString()}
                </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                {nextStatus[currentStatus] && (
                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => onStatusChange(nextStatus[currentStatus]!)}
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-medium text-cream hover:bg-forest/90 disabled:opacity-50"
                    >
                        {currentStatus === "saved" ? (
                            <CalendarDays className="h-3.5 w-3.5" />
                        ) : (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                        {currentStatus === "saved" ? "Plan this action" : "Mark completed"}
                    </button>
                )}

                {currentStatus !== "saved" && (
                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => onStatusChange("saved")}
                        className="rounded-full border border-border px-4 py-2 text-xs font-medium text-forest hover:bg-accent disabled:opacity-50"
                    >
                        Move to saved
                    </button>
                )}

                <button
                    type="button"
                    disabled={busy}
                    onClick={onDelete}
                    aria-label={`Delete ${action.action_title}`}
                    className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                </button>
            </div>
        </article>
    );
}
