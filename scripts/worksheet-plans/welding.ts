import {
  box,
  draw,
  grid,
  line,
  pickedCareer,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a weld from setup to cleanup. What could hurt the welder, or someone standing nearby?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 6,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate or lessen", w: 1.6 },
        ],
        lines: 2.6,
      },
    ],
  },
  "1.b": {
    prompt:
      "Which of these might you not feel until later? Which need emergency help right away?",
    fields: [
      grid(
        "Injuries and illnesses (optional)",
        [
          "Electrical shock",
          "Eye injuries",
          "Burns",
          "Fume inhalation",
          "Dizziness",
          "Skin irritation",
          "Hazardous chemicals, filler metals and welding gases",
        ],
        [
          ["First aid", 1],
          ["Prevention", 1],
        ],
        2.6,
      ),
      tick("Showed that you know first aid for all of these"),
      tick("Showed that you know how to prevent them"),
    ],
  },
  "2.a": {
    prompt:
      "Find the SDS for one welding product. Which section would you want first in an emergency?",
    fields: [
      talk("general safety precautions, and SDS related to welding", 5),
      box("Why the SDS is important", 3),
    ],
  },
  "2.b": {
    prompt:
      "Where could a spark land and get stuck? What would a synthetic shirt do near heat?",
    fields: [
      split(["Safety gear that must be worn", "Clothing that must be worn"], 6),
      tick(
        "Presented yourself properly dressed: protective equipment, clothing and footwear",
      ),
    ],
  },
  "2.c": {
    prompt: "What could water, oil or a hole do to each of these?",
    fields: [
      grid(
        "Care and storage",
        [
          "Welding equipment",
          "Tools",
          "Protective clothing",
          "Protective footwear",
        ],
        [
          ["Proper care", 1],
          ["Proper storage", 1],
        ],
        2.4,
      ),
      tick("Demonstrated proper care and storage of all of these"),
    ],
  },
  "3": {
    prompt:
      "How is joining two pieces of metal by welding different from gluing them?",
    fields: [
      grid(
        "Terms",
        ["Welding", "Electrode", "Slag", "Oxidation"],
        [["What it means", 1]],
        1.9,
      ),
      box("The welding process", 5),
      grid(
        "The welding process: heat, metal and protection",
        [
          "How heat is generated",
          "Kind of filler metal added (if any)",
          "What protects the molten metal from the atmosphere",
        ],
        [["Your description", 1]],
        2.4,
      ),
    ],
  },
  "4": {
    prompt: "How might you cut a thin sheet? A thick steel plate?",
    fields: [
      split(["Mechanical cutting methods", "Thermal cutting methods"], 6),
      line("The method you chose"),
      box("How to use the process", 6),
      split(["One advantage (optional)", "One limitation (optional)"], 3),
      tick("Discussed one advantage and one limitation with counselor"),
    ],
  },
  "5.a": {
    prompt:
      "Start where the power or gas comes from and work toward the weld. What do you need along the way?",
    fields: [
      line("First process", "Second process"),
      split(
        [
          "Equipment components: first process",
          "Equipment components: second process",
        ],
        8,
      ),
      grid(
        "Notes for your talk (optional)",
        ["First process", "Second process"],
        [
          ["One advantage", 1],
          ["One limitation", 1],
        ],
        2.6,
      ),
      tick("Discussed one advantage and one limitation of each with counselor"),
    ],
  },
  "5.b": {
    prompt:
      "What in the area could burn? Where will the fumes go? Who else could see the light?",
    fields: [
      line("Welding process you chose", "Equipment settings (optional)"),
      tick(
        "Set up the process, with any gas regulators, work clamps, cables and filler materials it uses",
      ),
      tick("Set the equipment settings"),
      tick("Had counselor inspect and approve the area"),
    ],
  },
  "6": {
    prompt:
      "Before every weld: is your protective gear on? Is everyone nearby protected from the light? How will you mark metal that is still hot?",
    fields: [
      tick("Completed requirements 1 through 5 before starting"),
      tick("Used the equipment you prepared in 5b"),
    ],
  },
  "6.a": {
    fields: [
      draw(["Practice sketch of your initial (optional)"], 130),
      tick(
        "Sketched your initial onto the plate with a metal scribe or soapstone",
      ),
      tick("Welded a bead on the plate, following the pattern"),
    ],
  },
  "6.b": {
    fields: [
      tick(
        'Covered a small plate (about 3" x 3" x 1/4") with weld beads side by side',
      ),
    ],
  },
  "6.c": {
    fields: [tick("Tacked two plates together in a square groove butt joint")],
  },
  "6.d": { fields: [tick("Welded both sides")] },
  "6.e": {
    fields: [
      tick("Tacked two plates together in a T joint"),
      tick("Had counselor inspect it before welding"),
      tick("Welded the T joint with a fillet weld on both sides"),
    ],
  },
  "6.f": {
    fields: [
      tick("Tacked two plates together in a lap joint"),
      tick("Had counselor inspect it before welding"),
      tick("Welded the lap joint with a fillet weld on both sides"),
    ],
  },
  "7.a": pickedCareer(),
  "7.b": {
    prompt:
      "Look at the society's website. Who is it for, and what does it offer them?",
    fields: [
      talk("what the American Welding Society does for the profession", 5),
    ],
  },
};
export default plan;
