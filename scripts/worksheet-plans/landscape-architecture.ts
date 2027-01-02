import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Who uses this place, and when? What do you notice first when you arrive?",
    fields: [
      line("Completed landscape project"),
      box("What you noticed there (optional)", 4),
      tick(
        "Before the visit: got a plan of the design from the landscape architect, or found that none was available",
      ),
      tick("Went to the project, which a landscape architect designed"),
    ],
  },
  "2": {
    after: [
      tick(
        "Discussed all of requirement 2 with counselor, after completing requirement 1",
      ),
    ],
  },
  "2.a": {
    prompt:
      "Walk through it again in your mind. Did you ever wonder which way to go?",
    fields: [
      grid(
        "Did the design have each one?",
        [
          "Separate spaces",
          "A defined point of entry",
          "A clear path system",
          "Sun and shade variety",
        ],
        [["Your answer", 1]],
        1.8,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What would change if one of these were moved to the other side of the site?",
    fields: [
      grid(
        "How any of these suited the overall design (optional)",
        ["Structures", "Seating areas", "Eating areas", "Parking areas"],
        [["Notes for your talk", 1]],
        1.8,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Imagine being there on a hot day, in the rain and after dark. What would help you?",
    fields: [
      grid(
        "How the design showed consideration for users",
        ["Comfort", "Shelter", "Security"],
        [["Your explanation", 1]],
        2.4,
      ),
    ],
  },
  "2.d": {
    prompt: "Picture the site with no plants at all. What would be missing?",
    fields: [
      grid(
        "What the plants contributed (optional)",
        ["Trees", "Shrubs", "Ground covers"],
        [
          ["To the appeal of the project", 1],
          ["To its function", 1],
        ],
        2.6,
      ),
    ],
  },
  "3": {
    prompt:
      "Look at plants from a distance and then up close. What makes two of them easy to tell apart? How big will each one get?",
    fields: [
      log(
        "Plants for a landscape",
        [
          "Shrub 1",
          "Shrub 2",
          "Shrub 3",
          "Shrub 4",
          "Shrub 5",
          "Tree 1",
          "Tree 2",
          "Tree 3",
          "Tree 4",
          "Tree 5",
          "Ground cover",
        ],
        [
          { name: "Name", w: 1.1 },
          { name: "Shape, size and texture", w: 1.3 },
          { name: "How you might use it in a design", w: 1.6 },
          { name: "Maintenance that would follow", w: 1.6 },
        ],
        2.1,
      ),
      tick(
        "Chose plants that will grow in your area, with the help of counselor or a local nursery",
      ),
      tick("Selected examples of different shapes, sizes and textures"),
      tick(
        "Brought pictures of them, or examples of their branches, leaves or flowers, to a group",
      ),
    ],
  },
  "4": {
    prompt:
      "Stand back from the traffic and watch for a few minutes. Which way do people walk? Where do they slow down or wait?",
    fields: [
      tick("Got permission from the appropriate authority first"),
      line(
        "Place of worship, school grounds or public building",
        "Where most people arrive by bus or car",
      ),
      tick("Looked at and studied the place"),
    ],
  },
  "4.a": {
    prompt:
      "How long is the longest distance you have to show? What scale lets it fit on your sheet? Where can you measure without standing in traffic?",
    fields: [
      line("Scale of your drawing, with units"),
      tick("Measured with a measuring tape"),
      tick(
        "Included the driveway, and the sidewalk or path that leads to the building's main entry",
      ),
      tick(
        "Indicated any sidewalks, structures, trees and plants, lights, drains, utilities or other site furnishings in the study area",
      ),
      tick("Made two copies of the plan and saved the original"),
      draw(
        ["4a: main site entry and its nearby area (here or on a larger sheet)"],
        340,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Which way does the ground slope? What marks does water leave behind after it dries?",
    fields: [
      tick(
        "On one copy: used directional arrows to show where the water drains across the site",
      ),
      tick(
        "On the same copy: indicated any ditches, and any places where water stands for a longer time",
      ),
    ],
  },
  "4.c": {
    prompt:
      "Imagine arriving in the rain, with a stroller or in a wheelchair. What would you want to be different?",
    fields: [
      split(
        [
          "How you can make the place safer (optional)",
          "How you can make it more comfortable (optional)",
        ],
        5,
      ),
      tick("Redesigned the area on the other copy of the plan"),
    ],
  },
  "5.a": careers(undefined, "5a"),
  "5.b": hobby(),
};
export default plan;
