import type { Diagram } from "./draw";
import { escapePlan } from "./emergency-preparedness";

export const diagrams: Record<string, () => Diagram> = {
  "home-escape-routes": escapePlan,
};
