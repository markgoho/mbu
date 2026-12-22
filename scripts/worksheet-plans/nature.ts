import {
  box,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

/** Species identified, with where and when as an optional record. */
const species = (label: string, count: number, kind: string): PlanField =>
  grid(
    label,
    n(count),
    [
      [kind, 1.2],
      ["Where and when (optional)", 1],
    ],
    1.5,
  );

const plan: WorksheetPlan = {
  "1": {
    prompt: "Picture one wild animal's day. When does it use a plant?",
    fields: [
      grid(
        "Three ways plants are important to animals",
        n(3),
        [["Plants are important because", 1]],
        1.4,
      ),
      line("Protected plant in your state or region"),
      box("Why it is at risk", 2.4),
    ],
  },
  "2": {
    prompt: "What can an animal do that a plant rooted in one place can't?",
    fields: [
      grid(
        "Three ways animals are important to plants",
        n(3),
        [["Animals are important because", 1]],
        1.4,
      ),
      line("Protected animal in your state or region"),
      box("Why it is at risk", 2.4),
    ],
  },
  "3": {
    prompt: "Pick a hungry animal. What does it eat, and what did that eat?",
    fields: [
      box("A food chain is", 3),
      grid(
        "Your two food chains",
        ["Step 1", "Step 2", "Step 3", "Step 4"],
        [
          ["On land", 1],
          ["In water", 1],
        ],
        1.6,
      ),
    ],
  },

  // Birds
  "4.a.1": {
    prompt: "Before you reach for a field guide: what shape is its beak?",
    fields: [
      species("Eight species of birds", 8, "Bird"),
      tick("Identified all eight in the field"),
    ],
  },
  "4.a.2": {
    prompt: "Where could birds feel safe using it, and where could you watch?",
    fields: [
      line("Birdhouse, feeding station or birdbath?"),
      tick("Made it and set it out"),
      {
        kind: "grid",
        label: "Birds that used it during one month",
        rows: 6,
        cols: [
          { name: "Bird", w: 1.2 },
          { name: "Dates or notes (optional)", w: 1 },
        ],
        lines: 1.5,
      },
    ],
  },

  // Mammals
  "4.b.1": {
    prompt: "What time of day are wild mammals easiest to see near you?",
    fields: [
      species("Three species of wild mammals", 3, "Mammal"),
      tick("Identified all three in the field"),
    ],
  },
  "4.b.2": {
    prompt: "Where is the ground soft enough to hold a clear track?",
    fields: [
      line("Wild mammal (optional)"),
      tick("Made plaster casts of its tracks"),
    ],
  },

  // Reptiles and Amphibians
  "4.c.1": {
    prompt:
      "What could you look for in a picture, or from a safe distance, without going closer?",
    fields: [
      {
        kind: "grid",
        label: "Venomous snakes in your area (optional record)",
        rows: 4,
        cols: [
          { name: "Snake", w: 1 },
          { name: "How to recognize it", w: 1.8 },
        ],
        lines: 1.8,
      },
      tick("Showed that you can recognize the venomous snakes in your area"),
    ],
  },
  "4.c.2": {
    prompt:
      "Where would a reptile or amphibian go to warm up, cool off or stay damp?",
    fields: [
      species(
        "Three species of reptiles or amphibians",
        3,
        "Reptile or amphibian",
      ),
      tick("Identified all three in the field"),
    ],
  },
  "4.c.3": {
    prompt: "What could tell you an animal is there when you can't see it?",
    fields: [
      line("Species", "Voice or sign you knew it by"),
      tick(
        "Recognized a toad or frog by voice, or identified a reptile or amphibian by a sign",
      ),
    ],
  },

  // Insects and Spiders
  "4.d.1": {
    prompt: "Count the legs. What else sets one apart from the next?",
    fields: [
      grid(
        "Ten species of insects or spiders",
        n(10),
        [
          ["Insect or spider", 1.2],
          ["Where you found it or its photo (optional)", 1],
        ],
        1.5,
      ),
      tick("Collected and identified all 10, in the field or through photos"),
    ],
  },
  "4.d.2": {
    prompt: "What does it need around it, and what could disturb it?",
    fields: [
      line("Insect (optional)"),
      box("What you did and saw (optional record)", 3),
      tick(
        "Hatched an insect from its pupa or cocoon, hatched adults from nymphs, kept larvae until they formed pupae or cocoons, or kept a colony through one season",
      ),
    ],
  },

  // Fish
  "4.e.1": {
    prompt: "What shape are its body, mouth and tail?",
    fields: [species("Two species of native fish", 2, "Fish")],
  },
  "4.e.2": {
    prompt: "If you were a small fish, where would you look for a meal?",
    fields: [
      grid(
        "Four kinds of animal food",
        n(4),
        [
          ["Animal food", 1.2],
          ["Where you collected it (optional)", 1],
        ],
        1.5,
      ),
      tick("Collected all four"),
    ],
  },

  // Mollusks and Crustaceans
  "4.f.1": {
    prompt: "Does it have legs with joints, or a soft body?",
    fields: [
      grid(
        "Five species of mollusks and crustaceans",
        n(5),
        [
          ["Species", 1.2],
          ["Mollusk or crustacean? (optional)", 1],
        ],
        1.5,
      ),
    ],
  },
  "4.f.2": {
    prompt: "Before you pick up a shell: is anything still living in it?",
    fields: [
      grid(
        "Your shells (optional record)",
        n(6),
        [
          ["Shell", 1.2],
          ["Where and when you found it", 1],
        ],
        1.5,
      ),
      tick("Collected, mounted and labeled all six"),
    ],
  },

  // Plants
  "4.g.1": {
    prompt: "What can you tell about a plant by looking, before you touch it?",
    fields: [
      log("Wild plants you identified", n(15), [
        { name: "Wild plant", w: 1.4 },
        { name: "How you recognized it (optional)", w: 1.8 },
        { name: "Where and when (optional)", w: 1.2 },
      ]),
      tick("Identified all 15 in the field"),
    ],
  },
  "4.g.2.a": {
    fields: [
      line("Seeds or leaves?"),
      tick("Collected and labeled the seeds of six plants or leaves of 12"),
    ],
  },
  "4.g.2.b": {
    fields: [
      line("Seeds or leaves?"),
      tick("Photographed the seeds of six plants or leaves of 12"),
      tick("Created a catalog of your photos"),
    ],
  },

  // Soils and Rocks
  "4.h.1": {
    prompt: "Rub a damp pinch between your fingers. What does it feel like?",
    fields: [
      grid(
        "Three types of soil",
        ["High in sand", "High in clay", "High in humus"],
        [
          ["How you identified it (optional)", 1.3],
          ["Where you collected it (optional)", 1],
        ],
        1.8,
      ),
      tick("Collected and identified all three"),
    ],
  },
  "4.h.2": {
    prompt: "Can you see grains, crystals or layers?",
    fields: [
      grid(
        "Five types of rocks from your area",
        n(5),
        [
          ["Rock", 1.2],
          ["Where you collected it (optional)", 1],
        ],
        1.5,
      ),
      tick("Collected and identified all five"),
    ],
  },

  "5": {
    prompt:
      "What would a natural area look like if every visitor took one thing home?",
    fields: [
      split(
        [
          "Importance of the Leave No Trace Seven Principles, and how they relate to nature (optional)",
          "Importance of the Outdoor Code, and how it relates to nature (optional)",
        ],
        5,
      ),
      discussed,
      grid(
        "How you have followed them in natural areas",
        ["Field observation", "Specimen collection", "Identification"],
        [
          ["Leave No Trace Seven Principles", 1],
          ["Outdoor Code", 1],
        ],
        3.5,
      ),
    ],
  },
  "6.a": {
    prompt: "What would happen to a lawn if nobody ever mowed it again?",
    fields: [box("Succession is", 4)],
  },
  "6.b": {
    prompt:
      "Which living things look as if they have been here longest? What is just moving in?",
    fields: [
      line("Natural area you visited"),
      split(["Stage of succession: plants", "Stage of succession: animals"], 5),
      split(
        [
          "Stages that may have been there before (optional)",
          "Stages that may replace what you see now (optional)",
        ],
        4,
      ),
      split(
        [
          "Past disturbances or changes that created this landscape (optional)",
          "Changes that may occur in the future (optional)",
        ],
        4,
      ),
      tick("Visited the natural area"),
      discussed,
    ],
  },
  "7.a": threeCareers(3, "7a"),
  "7.b": hobby("Personal hobby", "Additional training"),
};
export default plan;
