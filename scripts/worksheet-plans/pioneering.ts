import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const builtWhat = line("What you built (optional)");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a group lifting a long, heavy pole. What could go wrong before it is in place?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.6,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could happen before you even start to build?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Rope splinters",
          "Rope burns",
          "Cuts",
          "Scratches",
          "Insect bites and stings",
          "Hypothermia",
          "Dehydration",
          "Heat exhaustion",
          "Heatstroke",
          "Sunburn",
          "Falls",
        ],
        [
          ["Prevention", 1],
          ["First-aid treatment", 1.3],
        ],
        2,
      ),
      discussed,
    ],
  },
  "2.a": { fields: [tick("Demonstrated")] },
  "2.b": {
    fields: [
      tick("Demonstrated a rope tackle"),
      tick("Demonstrated a clove hitch formed as two half hitches"),
      tick("Demonstrated a clove hitch on a bight"),
      tick("Demonstrated a butterfly knot"),
      tick("Demonstrated a roundturn with two half hitches"),
      tick("Demonstrated a rolling hitch"),
    ],
  },
  "2.c": {
    prompt:
      "Picture a camp table or a tower. What is each joint holding up or holding still?",
    fields: [
      grid(
        "When to use each lashing",
        ["Square", "Diagonal", "Round", "Shear", "Tripod", "Floor"],
        [["When to use it", 1]],
        1.8,
      ),
      tick("Demonstrated square lashing"),
      tick("Demonstrated diagonal lashing"),
      tick("Demonstrated round lashing"),
      tick("Demonstrated shear lashing"),
      tick("Demonstrated tripod lashing"),
      tick("Demonstrated floor lashing"),
    ],
  },
  "3.a": {
    fields: [
      builtWhat,
      tick(
        "Built the wash station, or your own design with counselor's permission",
      ),
      tick("Used square and tripod lashings"),
    ],
  },
  "3.b": {
    fields: [
      builtWhat,
      tick(
        "Built the 15-foot flagpole, or your own design with counselor's permission",
      ),
      tick("Used rolling hitches or roundturns with two half hitches"),
      tick("Used round lashings"),
    ],
  },
  "3.c": {
    fields: [
      builtWhat,
      tick(
        "Built the camp table, or your own design with counselor's permission",
      ),
      tick("Used shear, square and floor lashings"),
      tick("Used clove hitches on a bight"),
      tick("Used rope tackles"),
    ],
  },
  "4": {
    prompt:
      "Look closely at two different ropes. How do they feel, and what do the ends look like?",
    fields: [
      split(
        [
          "How synthetic ropes are different",
          "How natural-fiber ropes are different",
        ],
        4,
      ),
      grid(
        "Notes for your talk (optional)",
        [
          "Suitable types of rope, and why",
          "Breaking strength",
          "Safe working loads",
          "Care of rope",
          "Storage of rope",
        ],
        [["What you want to say", 1]],
        1.6,
      ),
      discussed,
    ],
  },
  "5": {
    prompt: "Why might someone splice a rope instead of tying a knot in it?",
    fields: [
      grid(
        "Splices",
        ["Back splice", "Eye splice", "Short splice"],
        [["Uses", 1]],
        2,
      ),
      tick("Viewed a demonstration of forming a back splice"),
      tick("Viewed a demonstration of forming an eye splice"),
      tick("Viewed a demonstration of forming a short splice"),
    ],
  },
  "6": {
    fields: [
      tick(
        "Made a rope at least 6 feet long, using a rope-making device or machine",
      ),
      tick("Made it of three strands, each having three yarns"),
      tick("Whipped the ends"),
    ],
  },
  "7": {
    prompt:
      "When you pull a tent line tight, which way does the stake want to move?",
    fields: [
      box("Why effective anchoring is important", 3),
      split(["3-2-1 anchoring system", "Log-and-stake anchoring system"], 7),
    ],
  },
  "8": {
    prompt:
      "Imagine pushing sideways on a frame made of four poles. What would it do?",
    fields: [
      split(["Lashings used in a trestle", "How the poles are positioned"], 5),
      box("How X braces add to the structural integrity", 3),
    ],
  },
  "9": {
    prompt: "Which part has to be in place before anything else can go up?",
    fields: [
      line("Design you picked"),
      box("Your plan for the project (optional)", 6),
      {
        kind: "grid",
        label: "Materials (optional)",
        rows: 12,
        cols: [
          { name: "Material", w: 2.2 },
          { name: "Size", w: 1.2 },
          { name: "How many", w: 0.8, short: true },
        ],
        lines: 1.6,
      },
      tick(
        "If you picked a structure that isn't in the pamphlet: got counselor's approval in advance",
      ),
      tick("Carefully planned the project"),
      tick("Assembled and organized all the materials"),
      tick("Reviewed the Safe Pioneering guidelines"),
      tick(
        "Complied with the height restrictions in the Guide to Safe Scouting",
      ),
      tick(
        "Built the full-size structure in a group, or individually with counselor's help",
      ),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
