import {
  box,
  grid,
  line,
  n,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const approved = tick("Got counselor's approval");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which moment do you remember best? What did the writer or the actors do to make it stick?",
    fields: [
      tick(
        "Saw or read three full-length plays (none on television, on video, or as a movie)",
      ),
      ...[1, 2, 3].flatMap(i => [
        line(`Title of play ${i} (requirement 1)`),
        box(`Your review of play ${i}, here or on your own paper`, 8),
      ]),
      grid(
        "For each play you watched: your comments",
        ["Play 1", "Play 2", "Play 3"],
        [
          ["Acting", 1],
          ["Staging", 1],
        ],
        3,
      ),
      talk("the plot or story of each play", 4),
    ],
  },
  "2": {
    prompt: "What does your main character want? What gets in the way?",
    fields: [
      grid(
        "Plan for your play (optional)",
        ["Main character", "Conflict", "Climax"],
        [["Ideas", 1]],
        2.5,
      ),
      tick("Wrote a one-act play that takes at least 10 minutes to perform"),
      tick("Gave it a main character, conflict, and a climax"),
    ],
  },
  "3": {
    prompt:
      "Picture a stage while a set is being changed. What is overhead, underfoot, moving or hard to see?",
    fields: [talk("safety precautions that protect the cast and crew", 6)],
  },
  "3.a": {
    prompt:
      "What does your character want? How would they move and speak to get it?",
    fields: [
      line("Play or plays, and your part in each (optional)"),
      tick(
        "Acted a major part in a full-length play, or a part in three one-act plays",
      ),
    ],
  },
  "3.b": {
    prompt: "What should the audience feel at the end? What leads up to it?",
    fields: [
      line("Play (optional)"),
      tick("Cast the play"),
      tick("Rehearsed it"),
      tick("Directed and staged it, at least 10 minutes long"),
    ],
  },
  "3.c": {
    prompt:
      "Where does the story happen? What do the actors need to walk through, sit on or hide behind?",
    fields: [
      tick("Designed the set for a play or a theatrical production"),
      tick("Made a model of it"),
    ],
  },
  "3.d": {
    prompt:
      "What could someone in the last row learn about a character from the clothes alone?",
    fields: [
      line("Historical time of the production"),
      grid(
        "Notes for your costume designs (3d, optional)",
        n(5),
        [
          ["Character", 1],
          ["Costume", 2.2],
        ],
        2,
      ),
      tick(
        "Designed the costumes for five characters in a production set in that time",
      ),
    ],
  },
  "3.e": {
    prompt:
      "What do the labels say about skin, eyes, allergies and how to take the makeup off?",
    fields: [
      tick("Showed skill in hair and makeup design"),
      tick(
        "Made up yourself or a friend as a historical figure, a clown, an extraterrestrial, or a monster, as directed",
      ),
    ],
  },
  "3.f": {
    prompt:
      "Which tools or paints will you use? Who will show you how to use them safely?",
    fields: [
      approved,
      tick("Helped with the building of the scenery"),
      tick("Helped with the painting of the scenery"),
    ],
  },
  "3.g": {
    prompt:
      "Pick one scene. What time of day is it, and where should people look?",
    fields: [
      approved,
      tick(
        "Designed the lighting for a play; or helped install, focus, color, program, and operate it for a production",
      ),
    ],
  },
  "3.h": {
    prompt:
      "Sit in the back row, then the front. What sounds different from each seat?",
    fields: [
      approved,
      tick(
        "Helped install, focus, equalize, program, and operate the sound for a theatrical production",
      ),
    ],
  },
  "3.i": {
    prompt:
      "If you were sick on opening night, what would someone need to read to run the show?",
    fields: [
      tick("Served as the stage manager for a theatrical production"),
      tick("Documented all cues and stage setups in your calling script"),
    ],
  },
  "3.j": {
    fields: [
      tick("Served as musical director for a musical theater production"),
    ],
  },
  "4": {
    list: true,
    prompt:
      "What is around you in this scene? How could your face, hands and body show it without a word?",
    fields: [tick("Mimed or pantomimed the one your counselor chose")],
  },
  "5": {
    prompt:
      "Sort them first: which are places, things or people? Which are none of these?",
    fields: [
      grid(
        "Theater terms",
        [
          "Proscenium arch",
          "Central or arena staging",
          "Center stage",
          "Stage right",
          "Stage left",
          "Downstage",
          "Upstage",
          "Stage crew",
          "Flies",
          "Portal",
          "Cyclorama",
          "Stage brace",
          "Spotlight",
          "Floodlight",
          "Lighting control board",
          "Sound mixing desk",
          "Thrust staging",
          "Ground plans",
          "Sightlines",
        ],
        [["What it is", 1]],
        1.6,
      ),
    ],
  },
};
export default plan;
