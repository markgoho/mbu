import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    after: [
      split(
        [
          "Why the procedures in 1 are important: traditional design and construction",
          "Why the procedures in 1 are important: computer-assisted design and construction",
        ],
        5,
      ),
      tick(
        "Discussed all safety procedures with counselor before beginning your modelmaking project",
      ),
    ],
  },
  "1.a": {
    prompt:
      "Pick one hand tool. If it slipped, where would it go? What would be in its way?",
    fields: [
      box(
        "Requirements for personal safety when using modelmaking hand tools",
        5,
      ),
      box("When to use proper protective equipment", 4),
    ],
  },
  "1.b": {
    prompt:
      "What might a design program or website ask you to share or download? Which parts of a fabrication machine move, get hot or give off fumes?",
    fields: [
      split(
        [
          "Best practices: computer design software",
          "Best practices: digital fabrication tools",
        ],
        7,
      ),
    ],
  },
  "1.c": {
    prompt:
      "Read the warnings on a can of paint or a tube of glue without opening it. What do they tell you about flames, air and skin?",
    fields: [box("Precautions with flammable or hazardous materials", 6)],
  },
  "2.a": {
    prompt:
      "Who would want to look at each model before the real thing is built? What could they find out from it?",
    fields: [
      grid(
        "What each type of model is used for",
        ["Architectural", "Structural", "Process", "Mechanical", "Industrial"],
        [["Uses", 1]],
        2.2,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What can you do with paper, a pencil and a ruler? What is easier to change on a screen?",
    fields: [
      grid(
        "How traditional or computer design tools (or both) can be used",
        [
          "To create plans",
          "To simulate function",
          "To visualize models",
          "To assist in constructing or fabricating parts",
        ],
        [["Your explanation", 1]],
        2.2,
      ),
    ],
  },
  "2.c": {
    prompt:
      "What could you build with from around the house? What does a machine or a computer need to do the same job?",
    fields: [
      grid(
        "For making these models (include physical and digital)",
        ["Materials", "Fabrication methods"],
        [
          ["Traditional", 1],
          ["Modern", 1],
        ],
        5,
      ),
    ],
  },
  "3": {
    prompt:
      "Which model in requirement 4 could you finish with the time, space and tools you can get?",
    fields: [
      line("Subject you selected from requirement 4"),
      tick("Selected it with counselor's advice"),
      tick("Did not use a pre-made kit: the project is your original design"),
    ],
  },
  "3.a": {
    prompt:
      "How long is the longest part in real life? How long will it be at your scale?",
    fields: [
      line("Scale of your plans"),
      draw(
        [
          "Rough sketch for your plans (optional; keep private if it shows a real home)",
        ],
        240,
      ),
      tick("Prepared the necessary plans to the proper scale"),
    ],
  },
  "3.b": {
    prompt: "Go over your plans part by part. What will each part be made of?",
    fields: [
      {
        kind: "grid",
        label: "Materials",
        rows: 10,
        cols: [
          { name: "Material", w: 1.6 },
          { name: "Amount (optional)", w: 0.8 },
          { name: "Part it is for (optional)", w: 1.4 },
        ],
        lines: 1.5,
      },
    ],
  },
  "3.c": {
    prompt: "What will you need to measure, cut, join and finish your parts?",
    fields: [
      {
        kind: "grid",
        label: "Required tools",
        rows: 8,
        cols: [
          { name: "Tool", w: 1 },
          { name: "What you need it for (optional)", w: 1.4 },
        ],
        lines: 1.5,
      },
    ],
  },
  "3.d": {
    prompt: "What made you stop at this subject and not another one?",
    fields: [
      box("Why you selected this subject", 4),
      tick("The model is your own original work"),
    ],
  },
  "3.e": {
    prompt: "Which part of your project would be hard to draw or make by hand?",
    fields: [talk("whether you plan to use computer design tools", 3)],
  },
  "4": {
    prompt:
      "What could go wrong when you put it together? In what order will you build?",
    fields: [
      tick(
        "Before beginning: discussed your approach with counselor, including the possible use of computer design software",
      ),
    ],
    after: [
      tick(
        "Requirement 4: presented your plans and completed model to counselor",
      ),
    ],
  },
  "4.a": {
    fields: [
      tick("Began by creating floor plans and elevations"),
      talk(
        "materials, amount of detail, outside treatment and colors",
        4,
        "4a",
      ),
      tick(
        "Designed and built the house model to a scale of 1/4 inch = 1 foot (1:48)",
      ),
      tick("Included windows, doors and structural elements"),
      tick(
        "Presented both the design and the final model to counselor for evaluation",
      ),
    ],
  },
  "4.b": {
    fields: [
      tick(
        "Began with a structural layout showing the parts of the floor and wall frames",
      ),
      tick(
        "Used your plans to build a physical model of the corner of a wood-frame building, with cardboard, foam board or wood",
      ),
      tick("Built it to a scale of 1 1/2 inches = 1 foot (1:8)"),
      tick("Reviewed the parts of the structure with counselor"),
      talk(
        "challenges in designing, building, gathering materials and supporting the structure",
        4,
        "4b",
      ),
    ],
  },
  "4.c": {
    fields: [
      tick(
        "Created your plan for the plumbing system of your house (share it only with your counselor)",
      ),
      tick(
        "Showed hot-water and cold-water supply, all waste returns, and venting",
      ),
      line("Scale: 3/4 inch = 1 foot (1:16), or the one you agreed on"),
      tick(
        "Before building: talked with counselor about how to begin, and presented the scale and materials",
      ),
      tick("Built the model to that scale, using appropriate materials"),
      talk("any problems you had building the model", 4, "4c"),
    ],
  },
  "4.d": {
    fields: [
      line("Mechanical device (4d)", "Simple machines in it (at least two)"),
      tick("Got counselor's approval of the design before building"),
      tick(
        "Built a working physical model that uses at least two of the six simple machines",
      ),
      talk("materials used, the machine's function, and challenges", 4, "4d"),
    ],
  },
  "4.e": {
    prompt:
      "Where can you measure the vehicle while it is parked, switched off and away from traffic, with the owner's OK?",
    fields: [
      line("Passenger-carrying vehicle (4e)", "Scale: 1:12 or 1:24"),
      tick("Began by measuring a real vehicle"),
      tick(
        "Drew or modeled it from multiple views: top, front, rear and sides",
      ),
      tick(
        "From your plans, built a physical model, or used digital rendering or 3D printing for the final version",
      ),
      talk("which parts were most challenging", 3, "4e"),
    ],
  },
  "5": {
    prompt:
      "Who or what travels in your spacecraft? How big would it be next to a person?",
    fields: [
      line("Scale of your spacecraft model"),
      tick(
        "Designed and built a fantasy spacecraft model suitable for a science-fiction film",
      ),
    ],
  },
  "5.a": {
    prompt: "What shape is each one, and what does that shape help it do?",
    fields: [
      grid(
        "Research for design inspiration",
        ["Aircraft", "Submarines", "Naval ships"],
        [["What you found", 1]],
        2.6,
      ),
    ],
  },
  "5.b": {
    prompt:
      "What does the crew need on a long trip? Which parts have to be next to each other?",
    fields: [
      {
        kind: "grid",
        label: "Individual components of your spacecraft",
        rows: 6,
        cols: [
          { name: "Component", w: 1 },
          { name: "Your design for it", w: 2.2 },
        ],
        lines: 2,
      },
    ],
  },
  "5.c": {
    prompt:
      "Which side would the film show first? What can't be seen from there?",
    fields: [
      draw(
        [
          "One angle (sketch, or attach image)",
          "Another angle (sketch, or attach image)",
        ],
        230,
      ),
      tick(
        "Produced a final sketch or rendered image of the complete model from multiple angles",
      ),
    ],
  },
  "5.d": {
    prompt: "What would you do differently if you built it again?",
    fields: [
      split(
        [
          "Materials you used, physical or digital",
          "How you engineered your model",
        ],
        6,
      ),
      split(
        [
          "Design process and scale choices (optional)",
          "Difficulties, and what you learned (optional)",
        ],
        6,
      ),
      tick(
        "Discussed your design process, scale choices, any difficulties and what you learned with counselor",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
