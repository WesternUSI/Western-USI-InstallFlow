import { api } from "@usi-installer/backend/convex/_generated/api";
import { useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";

export type EquipmentCheckItem = FunctionReturnType<typeof api.equipment.mine>[number];

export type EquipmentUrgency = "overdue" | "due-soon" | "upcoming";

/**
 * How soon a check is due. Read defensively: a backend that doesn't send
 * `urgency` yet still gives the old `status`, so the app keeps working.
 */
export function equipmentUrgency(item: { status: string; urgency?: string | null }): EquipmentUrgency {
  if (item.urgency === "overdue" || item.urgency === "due-soon" || item.urgency === "upcoming") return item.urgency;
  return item.status === "overdue" ? "overdue" : "upcoming";
}

/** The equipment checks assigned to the signed-in person and not done yet. `items` is undefined while loading. */
export function useEquipmentChecks() {
  const items = useQuery(api.equipment.mine);
  return { items, isLoading: items === undefined };
}
