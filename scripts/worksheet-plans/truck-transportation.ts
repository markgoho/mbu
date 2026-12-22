import {
  box,
  careers,
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which company names have you seen on trucks and trailers in your town?",
    fields: [
      {
        kind: "grid",
        label: "Major truck lines serving your town",
        rows: 6,
        cols: [{ name: "Truck line", w: 1 }],
        lines: 1.4,
      },
    ],
  },
  "2.a": {
    prompt: "If no trucks came for a week, what would you notice first?",
    fields: [
      box(
        "The role of trucks in the movement of goods, funds and information",
        6,
      ),
    ],
  },
  "2.b": {
    prompt: "What comes to the company by truck? What leaves by truck?",
    fields: [
      line("Company, or kind of company"),
      box("How trucks fit into its supply chain", 6),
    ],
  },
  "2.c": {
    prompt:
      "Find something nearby that was made overseas. Where would its trip start, and where would it change from one kind of transport to another?",
    fields: [
      draw(["From the overseas factory to a retailer in this country"], 300),
    ],
  },
  "3": {
    prompt: "What makes the fuel start to burn in each engine?",
    fields: [
      box("The difference between the two engines", 5),
      split(
        [
          "Advantages of the gasoline engine",
          "Advantages of the diesel engine",
        ],
        5,
      ),
    ],
  },
  "4": {
    prompt:
      "Before you go: what would you most like to see or ask about at a truck terminal?",
    fields: [
      line("Truck terminal or company"),
      tick("Visited the truck terminal"),
    ],
    after: [tick("After the visit, shared what you learned with counselor")],
  },
  "4.a": {
    prompt: "Which parts of a truck get checked, and how often?",
    fields: [
      box(
        "Kind of maintenance program, and how it helps keep fleet, drivers and roadway safe",
        6,
      ),
    ],
  },
  "4.b": {
    prompt:
      "How can a dispatcher send a message without taking the driver's attention off the road?",
    fields: [box("How dispatchers maintain communication with drivers", 5)],
  },
  "4.c": {
    prompt: "What can a car do that a loaded truck can't?",
    fields: [
      tick("Talked with a professional truck driver about safety"),
      grid(
        "Safe-driving rules every professional truck driver must follow",
        n(5),
        [["Rule", 1]],
        1.6,
      ),
    ],
  },
  "4.d": {
    prompt: "What could an inspector find out from the log?",
    fields: [
      tick("Reviewed the driver's log"),
      box(
        "Kind of information it contains (not the driver's own name or details)",
        5,
      ),
    ],
  },
  "4.e": {
    prompt:
      "What about a truck, its driver or its load could put other people in danger?",
    fields: [
      {
        kind: "grid",
        label: "Important federal regulations (4e)",
        rows: 5,
        cols: [
          { name: "What the regulation is about", w: 1 },
          { name: "How it helps ensure public safety", w: 1.4 },
        ],
        lines: 1.7,
      },
    ],
  },
  "5.a": {
    prompt:
      "A customer calls with a load. Which parts of the company have work to do before it is delivered and paid for?",
    fields: [
      box("Outline of the company's organization", 6),
      {
        kind: "grid",
        label: "What each department does (5a)",
        rows: 6,
        cols: [
          { name: "Department", w: 1 },
          { name: "What it does", w: 2.2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "5.b": {
    prompt: "Which of these jobs would take you on the road, and which not?",
    fields: [
      grid(
        "Five positions with trucking companies",
        n(5),
        [
          ["Position", 1],
          ["Description", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "6": {
    prompt: "Who might have the power to stop a truck, and for what reason?",
    fields: [
      grid(
        "Five government agencies",
        n(5),
        [
          ["Agency", 1],
          ["Its role with the trucking industry", 2],
        ],
        2.2,
      ),
    ],
  },
  "7": {
    prompt:
      "Think of very different loads. What would each one need from the truck that carries it?",
    fields: [
      grid(
        "Five kinds of trucks",
        n(5),
        [
          ["Kind of truck", 1],
          ["Service it provides", 2],
        ],
        1.9,
      ),
    ],
  },
  "8": {
    fields: [
      line("Goods you will ship (optional)", "Town 500 miles away (optional)"),
    ],
  },
  "8.a": {
    prompt:
      "What could happen to your goods on the way? What will the people who handle them need to know?",
    fields: [box("Your explanation (8a)", 7)],
  },
  "8.b": {
    prompt:
      "What would each carrier need to know before it could give a price?",
    fields: [box("Your explanation (8b)", 8)],
  },
  "8.c": {
    prompt: "When might the lowest rate not be the best choice?",
    fields: [box("Your explanation (8c)", 7)],
  },
  "8.d": {
    prompt:
      "If the goods arrived broken, who would pay, and how would you show what they were worth?",
    fields: [box("Your explanation (8d)", 7)],
  },
  "9": {
    prompt:
      "Which of these terms name a person or company? Which name a paper or record? Which are left?",
    fields: [
      grid(
        "What each term means",
        [
          "Bill of lading",
          "ETA",
          "Logbook",
          "Intermodal",
          "Containers",
          "Tariff",
          "Shippers",
          "Carrier",
          "Consignee",
          "Drayage",
          "Cartage",
        ],
        [["Your explanation", 1]],
        2.2,
      ),
    ],
  },
  "10": careers(),
};
export default plan;
