import type { Work } from "@/content/work";

// Work that isn't public yet lives in /held, which git ignores.
// next.config.ts swaps this empty version for the real one when that folder exists.
export type HeldRows = {
  changes: Record<string, Partial<Work>>;
  more: Work[];
  researchLine?: string;
  notes: Record<string, string>;
};

const held: HeldRows = { changes: {}, more: [], notes: {} };
export default held;
