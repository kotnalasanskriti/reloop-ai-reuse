import type { JourneyActionRow } from "@/lib/data";

export const journeyStatuses = ["saved", "planned", "completed"] as const;
export type JourneyStatus = (typeof journeyStatuses)[number];

export function summarizeJourney(actions: Pick<JourneyActionRow, "status">[]) {
  return actions.reduce(
    (counts, action) => {
      if (action.status === "planned") counts.planned += 1;
      if (action.status === "completed") counts.completed += 1;
      if (action.status === "saved") counts.saved += 1;
      counts.total += 1;
      return counts;
    },
    { saved: 0, planned: 0, completed: 0, total: 0 },
  );
}