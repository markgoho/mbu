import type { Diagram } from "./draw";
import { feetfirstDive, headfirstDive } from "./lifesaving";

export const diagrams: Record<string, () => Diagram> = {
  "feetfirst-dive-steps": feetfirstDive,
  "pike-dive-steps": headfirstDive,
};
