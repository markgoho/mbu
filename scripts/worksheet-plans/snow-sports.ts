import {
  box,
  grid,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type {
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

/** A table with unnumbered rows, where the text sets no count. */
const table = (
  label: string,
  rows: number,
  cols: [name: string, w: number][],
  lines: number,
): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: cols.map(([name, w]) => ({ name, w })),
  lines,
});

const lifts = (riders: string): PlanEntry => ({
  prompt: "Watch people get on and off a lift, or a video. When do they move?",
  fields: [
    tick("Demonstrated how to ride one kind of lift"),
    grid(
      `Two other lifts for ${riders}`,
      n(2),
      [
        ["Kind of lift", 1],
        ["How to ride it", 2.4],
      ],
      2.5,
    ),
  ],
});

const organizations = (kind: string): PlanEntry => ({
  prompt:
    "Whose name or logo have you seen on a lesson card, a sign or a safety poster?",
  fields: [
    table(
      `Major U.S. ${kind} organizations`,
      5,
      [
        ["Organization", 1],
        ["Its functions", 1.6],
      ],
      2,
    ),
  ],
});

const mapAndCompass = tick(
  "Demonstrated the proper use of a topographic map and compass",
);
const averageConditions = tick(
  "Coped with an average variety of snow conditions",
);
const balance = tick("Kept your balance and ability to turn");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a snowy slope or trail. What could change between morning and afternoon?",
    fields: [
      table(
        "Most likely hazards",
        5,
        [
          ["Hazard", 1],
          ["Anticipate and help prevent", 1.6],
          ["Mitigate and respond", 1.6],
        ],
        3,
      ),
    ],
  },
  "1.b": {
    prompt: "Which of these could start before you notice anything wrong?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Hypothermia",
          "Frostbite",
          "Shock",
          "Dehydration",
          "Sunburn",
          "Concussion",
          "Fractures",
          "Bruises",
          "Sprains",
          "Strains",
        ],
        [
          ["Prevention", 1],
          ["First aid", 1.2],
        ],
        2,
      ),
      discussed,
      box("How to apply splints", 4),
    ],
  },
  "2.a": {
    prompt:
      "Someone falls far from any building. What happens in the first few minutes?",
    fields: [box("Why everyone should be prepared", 4)],
  },
  "2.b": {
    prompt: "What would a rescuer need to know before setting out?",
    fields: [box("How to report an accident", 4)],
  },
  "3": {
    prompt: "Look at a trail map. Which shapes and colors repeat?",
    fields: [
      table(
        "Trail markings",
        5,
        [
          ["Marking", 1],
          ["What it tells you", 2],
        ],
        1.7,
      ),
    ],
  },
  "4": {
    prompt: "After a long, active day, which parts of you get tired first?",
    fields: [
      split(
        [
          "Why strength matters (optional)",
          "Why endurance matters (optional)",
          "Why flexibility matters (optional)",
        ],
        4,
      ),
      discussed,
      box("Exercises and activities you will show (optional)", 3),
      tick("Demonstrated exercises and activities to get fit for your option"),
    ],
  },
  "5": {
    prompt:
      "You work up a sweat, then stop to rest in the wind. What do you want to be wearing?",
    fields: [
      tick("Presented yourself properly clothed and equipped for your option"),
      split(
        [
          "How your clothing keeps you warm (optional)",
          "How your clothing protects you (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "6.a": {
    prompt:
      "Picture a crowded slope or trail. What does each person need to know about the others?",
    fields: [
      table(
        "Your Responsibility Code",
        10,
        [
          ["Element", 1],
          ["What it means", 1.2],
        ],
        1.6,
      ),
      box("Why each person must follow it", 3),
    ],
  },
  "6.b": {
    prompt: "What would you want to find out before you tried a jump?",
    fields: [
      grid(
        "SMART Style",
        Array<string>(5).fill(""),
        [
          ["Element", 1],
          ["What it means", 2],
        ],
        1.6,
      ),
      split(
        [
          "Why SMART Style is important",
          "How SMART Style applies at parks and pipes",
        ],
        3,
      ),
    ],
  },
  "6.c": {
    prompt:
      "If one person goes past a closed sign, who else could be in danger?",
    fields: [
      split(
        ["Avalanche safety precautions", "Each individual's responsibility"],
        5,
      ),
    ],
  },

  "7": { optionPages: true },
  // Option A: Downhill (Alpine) Skiing
  "7.a.1": {
    prompt: "When should a ski come off your boot, and when should it stay on?",
    fields: [
      tick("Showed how to wax your skis"),
      tick("Showed how to maintain your skis"),
      tick("Showed how to use/maintain your release bindings"),
      split(
        ["What the DIN standard is", "What the DIN standard means to skiers"],
        4,
      ),
    ],
  },
  "7.a.2": {
    prompt: "Think of a skill you learned in steps. What had to come first?",
    fields: [
      split(
        ["The American Teaching System", "A basic snowskiing progression"],
        5,
      ),
    ],
  },
  "7.a.3": {
    prompt:
      "Compare two pairs of Alpine skis, or pictures of them. What is different?",
    fields: [
      table(
        "Types of Alpine skis: notes for your talk (optional)",
        5,
        [
          ["Type of ski", 1],
          ["How it differs from the others", 2],
        ],
        1.7,
      ),
      discussed,
      tick("Demonstrated two ways to carry skis and poles safely and easily"),
    ],
  },
  "7.a.4": lifts("skiers"),
  "7.a.5": {
    fields: [
      tick("Straight run"),
      tick("Gliding wedge"),
      tick("Wedge stop"),
      tick("Sidestep"),
      tick("Herringbone"),
      tick("Did them all on Alpine skis on a gentle slope"),
    ],
  },
  "7.a.6": {
    fields: [tick("Showed linked wedge turns on slightly steeper terrain")],
  },
  "7.a.7": {
    fields: [
      tick(
        "Demonstrated five to 10 christies on Alpine skis on a moderate slope",
      ),
    ],
  },
  "7.a.8": {
    fields: [tick("Made a controlled run down an intermediate slope")],
  },
  "7.a.9": {
    fields: [
      tick("Skied through changes in pitch"),
      tick("Skied through changes in snow conditions"),
      balance,
    ],
  },
  "7.a.10": organizations("ski"),

  // Option B: Cross-Country (Nordic) Skiing
  "7.b.1": {
    fields: [
      tick("Showed that you can select equipment for safety and comfort"),
      tick("Showed that you can use it in safety and comfort"),
      tick("Showed that you can maintain it for safety and comfort"),
    ],
  },
  "7.b.2": {
    prompt: "You come around a bend on skis. What would you not want to meet?",
    fields: [
      grid(
        "Rules for ski trails",
        [
          "No walking on ski trails",
          "One-way ski direction",
          "No pets",
          "No skiing on snowmobile trails",
        ],
        [["Reason for the rule", 1]],
        1.8,
      ),
    ],
  },
  "7.b.3": {
    prompt:
      "Compare pictures of two of these. Which looks made for speed? For deep snow?",
    fields: [
      grid(
        "Cross-country skis: notes for your talk (optional)",
        ["Classic", "Skating", "Touring", "Telemark"],
        [["What it is like and how it is used", 1]],
        1.8,
      ),
      discussed,
    ],
  },
  "7.b.4": {
    prompt: "When do you want a ski to slide, and when do you want it to grip?",
    fields: [talk("waxing for cross-country ski touring", 4)],
  },
  "7.b.5": {
    prompt: "Who goes up under their own power, and where do they ski?",
    fields: [
      grid(
        "Kinds of skiing: notes for your talk (optional)",
        [
          "Cross-country",
          "Backcountry/ski touring",
          "Ski mountaineering",
          "Downhill/telemark",
        ],
        [["How it differs from the others", 1]],
        1.8,
      ),
      discussed,
    ],
  },
  "7.b.6": {
    prompt:
      "What would you want with you if the tour took longer than planned?",
    fields: [box("Items for a one-day ski tour", 5)],
  },
  "7.b.7": { fields: [mapAndCompass] },
  "7.b.8": {
    fields: [
      tick("Straight run"),
      tick("Traverse"),
      tick("Side slip"),
      tick("Step turn"),
      tick("Wedge stop"),
      tick("Wedge turn"),
      tick("Did them all on cross-country skis on a gentle, packed slope"),
    ],
  },
  "7.b.9": {
    fields: [
      tick("Showed proper weight transfer from ski to ski"),
      tick("Showed proper pole timing"),
      tick("Showed proper rhythm, flow and glide"),
      tick("Did it all on a cross-country trail"),
    ],
  },
  "7.b.10": {
    fields: [
      tick(
        "Completed a 4-mile ski tour, or 1 mile as an adaptive skier with prior approval",
      ),
      averageConditions,
    ],
  },
  "7.b.11": {
    fields: [
      tick("Traverses, uphill and downhill"),
      tick("Kick turns, uphill and downhill"),
      tick("Sidesteps"),
      tick("Pole drag"),
    ],
  },

  // Option C: Snowboarding
  "7.c.1": {
    prompt:
      "You tip forward with both feet fastened to a board. What would you do without thinking?",
    fields: [talk("forward-fall injuries in snowboarding", 4)],
  },
  "7.c.2": {
    fields: [
      tick("Showed that you can select the correct snowboarding equipment"),
      tick("Showed that you can use it for safety and comfort"),
    ],
  },
  "7.c.3": {
    prompt: "What could a loose snowboard do on a busy slope?",
    fields: [
      tick("Showed how to use your own bindings"),
      tick("Showed how to maintain your own bindings"),
      split(
        [
          "How different snowboard binding methods are used",
          "Why leashes are needed",
        ],
        5,
      ),
    ],
  },
  "7.c.4": {
    prompt:
      "Compare two snowboards, or pictures of them. How do the ends and widths differ?",
    fields: [
      grid(
        "Four types of snowboards: notes for your talk (optional)",
        n(4),
        [
          ["Type of snowboard", 1],
          ["How it differs from the others", 2],
        ],
        1.8,
      ),
      discussed,
      tick("Demonstrated how to carry a snowboard easily and safely"),
    ],
  },
  "7.c.5": lifts("snowboarders"),
  "7.c.6": {
    fields: [tick("Demonstrated the basic principles of waxing a snowboard")],
  },
  "7.c.7.a": {
    fields: [
      tick("Showed basic ways to control speed"),
      tick("Showed basic ways to control direction"),
      tick("Showed sideslipping"),
      tick("Did it all on a gentle slope"),
    ],
  },
  "7.c.7.b": {
    fields: [tick("Showed traversing on slightly steeper terrain")],
  },
  "7.c.8": {
    fields: [
      tick("Demonstrated an ollie"),
      tick("Demonstrated a nose-end grab"),
      tick("Demonstrated a wheelie"),
      tick("Did all three on a moderate slope"),
    ],
  },
  "7.c.9": {
    fields: [tick("Made a controlled run down an intermediate slope")],
  },
  "7.c.10": {
    fields: [
      tick("Rode through changes in pitch"),
      tick("Rode through changes in snow conditions"),
      tick("Rode through moguls"),
      balance,
    ],
  },
  "7.c.11": organizations("snowboarding"),

  // Option D: Snowshoeing
  "7.d.1": {
    prompt:
      "Look at a snowshoe, or a picture of one. What touches your boot? What touches the snow?",
    fields: [box("Parts of a snowshoe", 3)],
  },
  "7.d.2": {
    prompt: "Why might two people on the same hike need different snowshoes?",
    fields: [box("Choosing the correct size of snowshoe", 4)],
  },
  "7.d.3": {
    prompt:
      "Would you want the same snowshoe on a packed trail and a steep hill?",
    fields: [
      table(
        "Types of snowshoes",
        4,
        [
          ["Type of snowshoe", 1],
          ["Description", 1.3],
          ["Specialized use", 1.3],
        ],
        2,
      ),
      box("Factors to consider when choosing a snowshoe (optional)", 3),
      tick("Discussed the factors with counselor"),
    ],
  },
  "7.d.4": {
    prompt: "What could rocks, water and months of storage do to a snowshoe?",
    fields: [box("Caring for and maintaining snowshoes", 4)],
  },
  "7.d.5": {
    prompt:
      "What would you want with you if the hike took longer than planned?",
    fields: [box("Items for a one-day snowshoe hike", 5)],
  },
  "7.d.6": {
    prompt: "What would be different with no marked trail and nobody nearby?",
    fields: [
      box("Areas that are best for snowshoeing", 3),
      split(
        [
          "Backcountry snowshoeing: advantages (optional)",
          "Backcountry snowshoeing: dangers (optional)",
        ],
        4,
      ),
      tick("Discussed the advantages and dangers with counselor"),
    ],
  },
  "7.d.7": {
    prompt: "What might someone who doesn't ski like about it?",
    fields: [talk("the benefits of snowshoeing", 4)],
  },
  "7.d.8": {
    fields: [
      tick("Demonstrated the most efficient way to break trail"),
      tick("Demonstrated the most efficient way to climb uphill"),
      tick("Demonstrated the most efficient way to travel downhill"),
      tick("Demonstrated the most efficient way to traverse a slope"),
    ],
  },
  "7.d.9": {
    fields: [
      tick(
        "Completed a 2-mile snowshoe hike, or 1 mile as an adaptive snowshoer with prior approval",
      ),
      averageConditions,
    ],
  },
  "7.d.10": { fields: [mapAndCompass] },
};
export default plan;
