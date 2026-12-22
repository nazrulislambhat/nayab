import { estimatorGroups } from "./content";

type Groups = typeof estimatorGroups;

export type EstimateSelection = {
  service: Groups["service"][number];
  space: Groups["space"][number];
  size: Groups["size"][number];
  finish: Groups["finish"][number];
};

export type EstimateRange = { min: number; max: number; currency: "INR" };

export const defaultSelection: EstimateSelection = {
  service: "Interiors",
  space: "Villa",
  size: "1,500–3,000 sq ft",
  finish: "Luxury",
};

/**
 * Indicative budget range for a selection.
 * TODO: add the studio's real rates. Returns null until then, and the UI shows "₹ [MIN] — ₹ [MAX]".
 */
export function getEstimateRange(selection: EstimateSelection): EstimateRange | null {
  void selection;
  return null;
}
