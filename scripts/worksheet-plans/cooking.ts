import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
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
const sharedPlan = tick("Shared and discussed with counselor");

/** "After each meal, have those you served evaluate the meal …" */
const evaluation = (
  meals: string[],
  served: string,
  success: string,
  lines = 2.4,
): PlanEntry => ({
  prompt: "What did people want more of, and what did they leave?",
  fields: [
    {
      kind: "grid",
      label: "Evaluations",
      rows: meals,
      groups: [
        [served, 2],
        ["You", 2],
      ],
      cols: ["Presentation", "Taste", "Presentation", "Taste"].map(name => ({
        name,
        w: 1,
      })),
      lines,
    },
    talk(
      "what you learned, and adjustments that could have improved your meals",
    ),
    box(success, 4),
  ],
});

/** Food and amount, twice across the page. */
const shoppingList = (rows: number): PlanField => ({
  kind: "grid",
  label: "Shopping list",
  rows,
  cols: [
    { name: "Food", w: 2.2 },
    { name: "Amount", w: 1, short: true },
    { name: "Food", w: 2.2 },
    { name: "Amount", w: 1, short: true },
  ],
  lines: 1.3,
});

const needsAndSafety = split(
  [
    "Special needs, such as food allergies",
    "How you keep the food safe and free from cross-contamination",
  ],
  4,
);
const equipment = box(
  "Equipment and utensils to prepare and serve the meals",
  5,
);

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture the last meal you helped cook. When was someone closest to getting hurt?",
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
    prompt: "For each one, what would you do in the first ten seconds?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        ["Burns and scalds", "Cuts", "Choking", "Allergic reactions", ""],
        [
          ["First aid", 1.3],
          ["How to prevent it", 1],
        ],
        2.6,
      ),
      tick("Showed counselor"),
    ],
  },
  "1.c": {
    prompt:
      "Follow one of these from the store to your plate. Where could it get too warm or touch something it shouldn't?",
    fields: [
      grid(
        "Safe food handling",
        [
          "Meat",
          "Fish",
          "Chicken",
          "Eggs",
          "Dairy products",
          "Fresh vegetables",
        ],
        [
          ["Stored", 1],
          ["Transported", 1],
          ["Prepared for cooking", 1],
        ],
        3,
      ),
      box("How to prevent cross-contamination", 4),
    ],
  },
  "1.d": {
    prompt: 'If a guest said "I can\'t eat that," what would you want to ask?',
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Food allergies",
          "Food intolerance",
          "Food-related illnesses and diseases",
        ],
        [["What you want to say", 1]],
        2.6,
      ),
      discussed,
      box(
        "Why someone who handles or prepares food needs to be aware of these",
        4,
      ),
    ],
  },
  "1.e": {
    prompt:
      "Read the label on a packaged food at home. What did you not expect to find in it?",
    fields: [
      talk("why reading food labels is important", 3),
      box("How to identify major allergen groups", 4),
    ],
  },
  "2.a": {
    prompt:
      "Sort what you ate yesterday into these groups. Which group is the emptiest?",
    fields: [
      line("Your estimated caloric needs (optional)"),
      grid(
        "Food groups",
        [
          "Fruits",
          "Vegetables",
          "Whole grains",
          "Protein foods",
          "Dairy, or fortified dairy alternatives",
        ],
        [
          ["Five examples", 1.8],
          ["Recommended daily amount for you", 1],
          ["Examples of serving sizes", 1],
        ],
        3,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Where do fats and sugars turn up in food that you didn't add yourself?",
    fields: [
      box("The role of dietary fats in a healthy eating pattern", 3),
      split(["Why limit saturated fat", "Why limit added sugars"], 4),
      box("The difference between naturally occurring and added sugars", 3),
    ],
  },
  "2.c": {
    prompt:
      "Which day this week are you the most active? Would you need the same food as on a quiet day?",
    fields: [
      grid(
        "Five-day record",
        ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
        [["Your physical activity", 1]],
        1.6,
      ),
      line("Your estimated daily caloric needs"),
      grid(
        "One day of meals and snacks",
        ["Breakfast", "Lunch", "Dinner", "Snacks"],
        [["What you would eat", 1]],
        1.8,
      ),
      talk("how your plan meets your nutritional needs", 3),
    ],
  },
  "2.d": {
    prompt: "What do you eat when no one else is choosing?",
    fields: [
      split(
        ["Your current eating habits (optional)", "Changes you could make"],
        5,
      ),
      discussed,
    ],
  },
  "2.e": {
    prompt:
      "Find these words on a real label. Which numbers would change if you ate twice as much?",
    fields: [
      grid(
        "Food label terms: notes for your talk (optional)",
        [
          "Calorie",
          "Total fat",
          "Saturated fat",
          "Trans fat",
          "Cholesterol",
          "Sodium",
          "Total carbohydrate",
          "Dietary fiber",
          "Total sugars",
          "Added sugars",
          "Protein",
        ],
        [["What it means", 1]],
        1.7,
      ),
      discussed,
      split(
        [
          "How to calculate the calories in two servings",
          "How to calculate the nutrients in two servings",
        ],
        5,
      ),
    ],
  },
  "3.a": {
    prompt:
      "Think of a potato. How would it turn out with each of these methods?",
    fields: [
      log(
        "Cooking methods",
        [
          "Baking",
          "Boiling",
          "Broiling",
          "Pan frying",
          "Simmering",
          "Microwaving",
          "Air frying",
          "Grilling",
          "Foil cooking",
          "Dutch oven",
        ],
        [
          { name: "Equipment needed", w: 1.2 },
          { name: "How temperature control is maintained", w: 1.5 },
          { name: "At least one food", w: 0.9 },
        ],
        2,
      ),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "It is raining and everyone is hungry. Which would you rather have, and why?",
    fields: [
      talk("benefits of a camp stove compared with a charcoal or wood fire", 5),
    ],
  },
  "3.c": {
    prompt:
      "In a meal you know, which part takes the longest? Which part gets cold the fastest?",
    fields: [box("How to manage your time", 6)],
  },
  "3.d": {
    prompt: "What happens to your favorite food when you have a stuffy nose?",
    fields: [
      grid(
        "How each impacts what we eat",
        ["Taste", "Texture", "Smell"],
        [
          ["How it impacts what we eat", 1.3],
          ["Examples", 1],
        ],
        2.8,
      ),
    ],
  },
  "4.a": {
    prompt:
      "What does your family already like to eat? Which of those meals could you cook?",
    fields: [
      line("People you will feed"),
      log(
        "Home menu",
        [
          "Day 1 breakfast",
          "Day 1 lunch",
          "Day 1 dinner",
          "Day 2 breakfast",
          "Day 2 lunch",
          "Day 2 dinner",
          "Day 3 breakfast",
          "Day 3 lunch",
          "Day 3 dinner",
          "Dessert",
        ],
        [
          { name: "Menu", w: 1.4 },
          { name: "Recipe, or where to find it", w: 2.4 },
          { name: "Cost of the meal", w: 0.7, short: true },
        ],
        4.8,
      ),
      needsAndSafety,
      equipment,
    ],
  },
  "4.b": {
    prompt:
      "What do you already have in the kitchen? What do two of your meals share?",
    fields: [{ kind: "see", id: "Home menu" }, shoppingList(18)],
  },
  "4.c": { fields: [sharedPlan] },
  "4.d": {
    fields: [
      grid(
        "What you cooked (optional record)",
        ["Breakfast", "Lunch", "Dinner", "Dessert"],
        [
          ["Food", 1.6],
          ["Cooking methods used", 1.3],
          ["Adult you served", 1],
        ],
        1.8,
      ),
      tick("Used at least five of the 10 cooking methods"),
      tick(
        "Prepared and served breakfast, lunch, dinner and dessert to at least one adult",
      ),
    ],
  },
  "4.e": {
    prompt:
      "Start from the time you want to eat and count back. When does each part have to begin?",
    fields: [
      grid(
        "Your timing (optional record)",
        ["Breakfast", "Lunch", "Dinner"],
        [
          ["When to start each part", 2.4],
          ["Time to serve", 1],
        ],
        2.4,
      ),
      tick("Had each meal ready at the proper time"),
      tick("An adult verified the preparation to counselor"),
    ],
  },
  "4.f": evaluation(
    ["Breakfast", "Lunch", "Dinner", "Dessert (optional)"],
    "A person you served",
    "How planning and preparation help ensure a successful meal",
  ),
  "5.a": {
    prompt:
      "What will the weather and the day's plans be like? Which meal has to be quick?",
    fields: [
      line("People you will feed (up to eight)"),
      box(
        "How your menu meets the group's nutritional needs for the planned activities",
        4,
      ),
      log(
        "Camp menu",
        ["Breakfast 1", "Breakfast 2", "Lunch", "Dinner", "Snack", "Dessert"],
        [
          { name: "Menu", w: 1.2 },
          { name: "Recipe, adjusted for the number to be served", w: 2.8 },
        ],
        8,
      ),
      needsAndSafety,
      equipment,
    ],
  },
  "5.b": {
    prompt:
      "If a recipe serves four and you are feeding seven, what do you multiply by?",
    fields: [
      { kind: "see", id: "Camp menu" },
      {
        kind: "grid",
        label: "Shopping list and budget",
        rows: 10,
        cols: [
          { name: "Food", w: 2 },
          { name: "Amount", w: 1, short: true },
          { name: "Cost", w: 0.8, short: true },
          { name: "Food", w: 2 },
          { name: "Amount", w: 1, short: true },
          { name: "Cost", w: 0.8, short: true },
        ],
        lines: 1.3,
      },
      line("Total cost", "Number of people", "Cost per person"),
    ],
  },
  "5.c": { fields: [sharedPlan] },
  "5.d": {
    prompt:
      "Which of your four meals suits coals, and which suits a foil pack or skewer?",
    fields: [
      grid(
        "Meals you cooked (optional record)",
        [
          "First meal: stove",
          "Second meal: stove",
          "Third meal: skillet or Dutch oven",
          "Fourth meal: foil pack or skewer",
        ],
        [
          ["What you cooked", 1.8],
          ["Date", 0.7],
        ],
        1.8,
      ),
      tick("Cooked two meals on a camp stove or backpacking stove"),
      tick(
        "Cooked the third meal in a skillet or Dutch oven over campfire coals",
      ),
      tick("Cooked the fourth meal in a foil pack or on a skewer"),
      tick("Served all of these meals to your patrol or a group of youth"),
    ],
  },
  "5.e": {
    fields: [
      tick("Prepared and served one snack outdoors"),
      tick("Prepared and served one dessert outdoors"),
    ],
  },
  "5.f": evaluation(
    ["Breakfast 1", "Breakfast 2", "Lunch", "Dinner"],
    "Those you served",
    "How planning and preparation help ensure successful outdoor cooking",
    3.5,
  ),
  "5.g": {
    fields: [
      tick(
        "Led the clean-up of equipment, utensils and the cooking site after each meal",
      ),
      tick(
        "Stored or disposed of ingredients, leftovers, dishwater and garbage properly",
      ),
    ],
  },
  "5.h": {
    prompt: "What would the next group to use your cooking site have noticed?",
    fields: [
      split(
        [
          "Leave No Trace Seven Principles (optional)",
          "Outdoor Code (optional)",
        ],
        6,
      ),
      discussed,
    ],
  },
  "6.a": {
    prompt:
      "Pick up a can of food and a packet of dry food. Which would you carry all day?",
    fields: [
      line("People you will feed (three to five)"),
      box(
        "How your menu meets the group's nutritional needs for the planned activity",
        4,
      ),
      grid(
        "Trail menu",
        ["Breakfast", "Lunch", "Dinner", "Snack"],
        [
          ["Menu", 1.4],
          ["Weight, and why it needs no refrigeration (optional)", 1.2],
        ],
        3,
      ),
      equipment,
    ],
  },
  "6.b": {
    prompt: "How much does one hungry hiker eat at each meal?",
    fields: [
      {
        kind: "grid",
        label: "Shopping list",
        rows: 14,
        cols: [
          { name: "Food", w: 2.6 },
          { name: "Amount", w: 1, short: true },
          { name: "For which meal", w: 1.2, short: true },
        ],
        lines: 1.2,
      },
      {
        kind: "grid",
        label: "Cost for each meal",
        rows: 1,
        cols: ["Breakfast", "Lunch", "Dinner", "Snack"].map(name => ({
          name,
          w: 1,
          short: true,
        })),
        lines: 1.2,
      },
    ],
  },
  "6.c": {
    prompt: "What in the package is not food?",
    fields: [
      box("How to repackage the food to cut bulk, weight and garbage", 5),
      sharedPlan,
    ],
  },
  "6.d": {
    fields: [
      grid(
        "What you prepared on the trail (optional record)",
        ["Meal 1", "Meal 2", "Snack"],
        [
          ["Food", 1.8],
          ["Fire or trail stove, if cooked", 1],
        ],
        1.6,
      ),
      tick("Prepared and served two meals and a snack"),
      tick(
        "Cooked at least one of the meals over a fire or an approved trail stove, with proper supervision",
      ),
    ],
  },
  "6.e": evaluation(
    ["Meal 1", "Meal 2", "Snack (optional)"],
    "Those you served",
    "How planning and preparation help ensure successful trail hiking or backpacking meals",
  ),
  "6.f": {
    prompt: "Everyone is not the same size. What would make the load fair?",
    fields: [
      box("How to divide the food and cooking supplies among the patrol", 4),
      split(
        [
          "How to clean the cooking area (optional)",
          "How to store food to protect it from animals (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
