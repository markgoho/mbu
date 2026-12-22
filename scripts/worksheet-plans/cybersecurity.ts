import {
  box,
  grid,
  line,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const shared = tick("Shared what you learned with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    fields: [tick("Viewed the video, with parent or guardian's permission")],
  },
  "1.b": {
    prompt:
      "What could a stranger work out from a post, even if it doesn't give a name?",
    fields: [
      box("How to protect your digital footprint", 4),
      tick(
        "Showed how to set privacy settings to protect your personal information, including photos of yourself or your location",
      ),
    ],
  },
  "1.c": {
    prompt: "What does your body tell you after a long time on a device?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Eye strain", "Repetitive injuries", "Handling devices"],
        [
          ["Prevention", 1],
          ["First aid", 1],
        ],
        1.5,
      ),
      tick("Discussed first aid and prevention for potential injuries"),
      tick(
        "Discussed how to keep yourself physically safe while using a mobile device",
      ),
    ],
  },
  "2.a": {
    prompt:
      "Say the Scout Law slowly. Which points could you follow, or break, with a phone in your hand?",
    fields: [
      grid(
        "Three points of the Scout Law",
        n(3),
        [
          ["Point", 0.8],
          ["How it relates to things people do online or with devices", 2.4],
        ],
        1.6,
      ),
    ],
  },
  "2.b": {
    prompt:
      "If it were your device, password or website, what would you hope for?",
    fields: [
      split(
        [
          "Why these situations require good judgment",
          "How the Scout Law and personal values should guide you",
        ],
        3,
      ),
      tick(
        "Discussed examples of ethical and unethical behavior in cyberspace",
      ),
      tick(
        "Discussed how to act responsibly in situations like the ones above",
      ),
    ],
  },
  "3": { after: [tick("Discussed both with counselor")] },
  "3.a": {
    prompt:
      "What would stop working in a hospital or a store without computers?",
    fields: [
      grid(
        "Three types of computer systems",
        n(3),
        [
          ["Type of system", 1],
          ["Why it needs protecting", 2],
        ],
        1.7,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Picture your school grades on a computer. What could go wrong with them?",
    fields: [
      grid(
        'The "C.I.A. Triad"',
        ["Confidentiality", "Integrity", "Availability"],
        [["What it means", 1]],
        1.6,
      ),
      box("Why these three are fundamental to cybersecurity", 2),
    ],
  },
  "4": { after: [tick("Discussed each part of requirement 4 with counselor")] },
  "4.a": {
    prompt: "A burglar, a tool that opens a lock, a weak lock: which is which?",
    fields: [
      grid(
        "Three terms",
        ["Vulnerability", "Threat", "Exploit"],
        [
          ["What it means", 1],
          ["Example for a website or software you use", 1],
        ],
        1.7,
      ),
    ],
  },
  "4.b": {
    prompt: "How might it first get onto a device?",
    fields: [
      line("Type of malware"),
      split(["How it works", "What it does", "The harm it can cause"], 5),
    ],
  },
  "4.c": {
    prompt: "Who else could be using the same network?",
    fields: [
      grid(
        "Two risks of public Wi-Fi",
        n(2),
        [
          ["Risk", 1],
          ["How to reduce or avoid it", 1.4],
        ],
        2,
      ),
    ],
  },
  "4.d": {
    prompt:
      "What might a fake message want you to do, and how would it make you feel?",
    fields: [
      split(["Spoofing is", "Phishing is"], 2),
      split(
        [
          "How to recognize a message or website that might be a trick",
          "Steps to protect yourself and others",
        ],
        4,
      ),
    ],
  },
  "4.e.1": {
    prompt: "What did the attackers get, or stop from working?",
    fields: [
      line("Article or news report (4e1)"),
      split(
        [
          "How the incident happened",
          "Consequences to the victim, or possible ones",
        ],
        3,
      ),
    ],
  },
  "4.e.2": {
    prompt:
      "Which scene or chapter made you think, “Could that really happen?”",
    fields: [
      line("Movie or book (4e2)"),
      tick(
        "Watched the movie or read the book, with parent or guardian's permission",
      ),
      tick(
        "Discussed how cybersecurity was depicted and how realistic you think it was",
      ),
    ],
  },
  "4.f": {
    prompt:
      "Start with what is in your pocket or bag, then your home, then what you sign in to.",
    fields: [
      {
        kind: "grid",
        label:
          "Your cyber attack surface (keep private; no user names, network names, passwords or codes)",
        rows: 7,
        cols: [
          { name: "Account, app, device or network", w: 1 },
          { name: "How someone could try to get in", w: 1.4 },
        ],
        lines: 1.5,
      },
    ],
  },
  "5.a": {
    prompt: "If an attacker gets past one defense, what could stop them next?",
    fields: [
      grid(
        "Three technologies",
        n(3),
        [
          ["Technology", 1],
          ["How it defends a computer or network", 2],
        ],
        1.7,
      ),
    ],
  },
  "5.b.1": {
    prompt:
      "What might an attacker do after reading about a problem that an update fixes?",
    fields: [
      split(
        [
          "Why the latest updates are important and needed",
          "Problems they can prevent",
        ],
        3,
      ),
    ],
  },
  "5.b.2": {
    fields: [
      tick(
        "Demonstrated how to check for, download and install the latest updates (if you couldn't on your computer: with an online guide that has screenshots)",
      ),
      tick(
        "Showed how to verify that your computer or mobile device is up-to-date",
      ),
    ],
  },
  "5.c": {
    fields: [tick("Got parent or guardian's permission")],
    after: [tick("Discussed all three with counselor")],
  },
  "5.c.1": {
    prompt: "What would someone who knows you guess first?",
    fields: [
      box("What makes a good password, and why (don't write yours here)", 3),
      tick("Set or changed an account password to a strong one"),
    ],
  },
  "5.c.2": {
    prompt: "If someone learned a password, what else could stop them?",
    fields: [
      box("What MFA is, and how it can improve security", 3),
      tick(
        "Demonstrated how to use an authenticator app or other MFA function",
      ),
    ],
  },
  "5.c.3": {
    fields: [
      tick("Installed and set up a password manager"),
      tick("Demonstrated how it works, without showing your passwords"),
    ],
  },
  "5.c.4": {
    fields: [tick("Ran a virus scan"), tick("Showed the results to counselor")],
  },
  "5.c.5": {
    fields: [
      tick(
        "Used a command line or other built-in tool to see what programs or processes are running",
      ),
      tick("Discussed what you see and what surprises you"),
    ],
  },
  "5.c.6": {
    fields: [
      tick(
        "Used a command line interface to view your computer's open network connections",
      ),
      tick("Discussed the results"),
    ],
  },
  "5.c.7": {
    fields: [
      tick(
        "Demonstrated how to back up your data from a mobile device to a local computer or the cloud",
      ),
    ],
  },
  "5.c.8": {
    prompt: "What on a home network would you want to protect first?",
    fields: [
      grid(
        "Your checklist (5c8)",
        n(5),
        [["What you and your family can do", 1]],
        1.4,
      ),
    ],
  },
  "5.c.9": {
    prompt: "Which device has nobody thought about for a long time?",
    fields: [
      box(
        "Vulnerability or vulnerabilities you identified (5c9; keep private, no addresses or passwords)",
        2,
      ),
      tick("Discussed what you identified"),
      tick(
        "Took the necessary actions to fix it, with the system owner's permission",
      ),
    ],
  },
  "6.a": {
    prompt:
      "When would you want a message or a file to look like nonsense to everyone else?",
    fields: [
      grid(
        "Three situations where encryption is used",
        n(3),
        [
          ["Situation", 1],
          ["Kind of encryption", 1],
          ["Why it is important", 1.3],
        ],
        2.2,
      ),
    ],
  },
  "6.b": {
    fields: [
      tick(
        "Showed how you can know if your connection to a website is encrypted",
      ),
    ],
  },
  "6.c.1": {
    prompt: "If a friend found your secret message, what would they try first?",
    fields: [
      split(["Strengths of your code", "Weaknesses of your code"], 3),
      tick("Created your own encryption code"),
      tick("Demonstrated using it to encrypt and decrypt a message"),
    ],
  },
  "6.c.2": {
    prompt: "Who is at each “end”? Who is in between?",
    fields: [
      grid(
        "End-to-end encryption (6c2)",
        [
          "What it means",
          "How it works",
          "Why it is more secure than other forms of communication",
        ],
        [["Your explanation", 1]],
        2,
      ),
      tick(
        "Downloaded and set up an app that uses end-to-end encryption, from an official app store",
      ),
    ],
  },
  "6.c.3": {
    prompt:
      "Guess first: if one letter changes, how much of the checksum will change?",
    fields: [
      tick(
        "Used a hashing tool to create a checksum for a file, document or piece of text",
      ),
      tick("Had a fellow Scout or counselor make a change to it"),
      tick("Recreated the checksum and compared it to the original"),
    ],
  },
  "6.c.4": {
    fields: [
      tick("Created your own PGP email key (6c4)"),
      tick(
        "Shared your public key, never your private key, with counselor and others you know",
      ),
      tick("Got their public keys and added them to your computer's key ring"),
      tick("Sent a message that was digitally encrypted"),
    ],
  },
  "7": {
    prompt:
      "Look for things that talk to an app or answer a voice. What do they send, and to whom?",
    fields: [
      grid(
        "Four electronic devices",
        n(4),
        [
          ["Device", 0.8],
          ["Why connecting it can be useful", 1],
          ["Risks", 1],
          ["How it could be protected", 1],
        ],
        2.9,
      ),
    ],
  },
  "8.a": {
    prompt: "Would you rather compete, build something, or be taught?",
    fields: [
      line(
        "Competition, camp or other activity (8a)",
        "Type of activity",
        "Time commitment",
        "Age of participants",
      ),
      shared,
    ],
  },
  "8.b": {
    prompt: "What would each person on a team be good at?",
    fields: [
      line("Competition you designed, or existing platform you used (8b)"),
      tick(
        "Participated in a cybersecurity competition with members of your troop, school, or another group approved by counselor",
      ),
    ],
  },
  "8.c": {
    fields: [
      line("Topic (8c)"),
      tick(
        "Gave the presentation to your patrol, troop, or another group approved by counselor",
      ),
      tick("Included at least one demonstration or hands-on activity"),
    ],
  },
  "9.a": threeCareers(3, "9a"),
  "9.b": {
    prompt: "Who there would you like to swap places with for a day?",
    fields: [
      line("Business or organization you visited (9b)"),
      {
        kind: "grid",
        label: "Work roles (9b)",
        rows: 4,
        cols: [
          { name: "Role", w: 0.9 },
          { name: "What they do", w: 1.3 },
          { name: "How they learned it: degrees or certifications", w: 1.5 },
        ],
        lines: 2.4,
      },
      tick("Visited the business or organization"),
      shared,
    ],
  },
};
export default plan;
