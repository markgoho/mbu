---
title: "Reading & Drawing Schematics"
layout: guide
group_title: "2. Schematic Diagrams"
req_number: "2"
prev: "/merit-badges/electronics/guide/req1/"
prev_title: "Safety Precautions"
next: "/merit-badges/electronics/guide/req3/"
next_title: "Soldering Techniques"
---

{{< drg/requirement number="2" />}}

This requirement covers two related tasks:

- **Req 2a** — Draw a simple schematic diagram with resistors, capacitors, and transistors or integrated circuits, using correct symbols and labels.
- **Req 2b** — Explain the purpose of each part in your schematic.

## Requirement 2a: Drawing Your Schematic Diagram

### What Is a Schematic Diagram?

A schematic diagram is the blueprint of an electronic circuit. Instead of showing what a circuit physically looks like, it uses standardized symbols to show how components are connected electrically. Every engineer, technician, and hobbyist in the world reads the same symbols — a schematic drawn in Tokyo can be understood in Texas without translation.

Think of a schematic the way you think of a road map. A road map does not show every tree and building — it shows the routes and intersections you need to navigate. A schematic does the same thing for electrical pathways.

## Essential Component Symbols

Before you can draw a schematic, you need to know the symbols. Here are the components you will use:

### Resistors

**Symbol:** A zigzag line (US standard) or a rectangle (international standard).

**Purpose:** A resistor limits the flow of electrical current. It is like a narrow section of a water pipe — it slows things down. Resistors protect components from receiving too much current and divide voltage within a circuit. Resistance is measured in **ohms** (the symbol looks like the Greek letter omega). You will learn much more about resistors and how to read their color-coded values in [Req 5c](/merit-badges/electronics/guide/req5c/).

### Capacitors

**Symbol:** Two parallel lines (for non-polarized) or one straight line and one curved line (for polarized/electrolytic).

**Purpose:** A capacitor stores electrical energy temporarily, like a tiny rechargeable battery that charges and discharges very quickly. Capacitors smooth out voltage fluctuations, filter signals, and provide bursts of energy when needed. Capacitance is measured in **farads**, though most capacitors you will work with are measured in microfarads (uF) or picofarads (pF).

{{< drg/did-you-know >}}
A camera flash uses a capacitor to store energy from the battery over several seconds, then releases it all at once in a fraction of a second to create that bright burst of light. The capacitor can deliver far more instantaneous power than the battery alone.
{{< /drg/did-you-know >}}

### Transistors

**Symbol:** A circle with three leads labeled Base (B), Collector (C), and Emitter (E). An arrow on the emitter indicates current direction (pointing outward for NPN, inward for PNP).

**Purpose:** A transistor is the fundamental building block of modern electronics. It works as both a **switch** (turning current on and off) and an **amplifier** (making weak signals stronger). A small current at the base controls a much larger current flowing between the collector and emitter. Billions of transistors working together inside a microprocessor make computing possible.

### Integrated Circuits (ICs)

**Symbol:** A rectangle with numbered pins along the sides.

**Purpose:** An integrated circuit is a miniature circuit — sometimes containing millions of components — manufactured on a single chip of silicon. Instead of wiring up hundreds of individual transistors and resistors, you can use one IC that does the same job. Common ICs include the 555 timer (used in countless hobby projects), operational amplifiers, and microcontrollers.

{{< drg/image src="images/schematic-symbol-chart.avif" alt="Nine symbols. Resistor: a zigzag. Capacitors: two straight plates, or one straight and one curved with a plus sign by the straight one. Transistor: a circle with leads B, C and E and an arrow pointing out at E. Integrated circuit: a box with pins on two sides. Battery: a long thin line for plus and a short thick line for minus. Ground: three lines, each shorter than the last. LED: a diode with two arrows leaving it. Diode: a triangle pointing at a bar. Switch: an open arm between two contacts." caption="The transistor shown is an NPN. On a PNP, the arrow points in." >}}

## Additional Symbols You Should Know

Your schematic will also need these basic symbols:

- **Battery/Power Source** — Long and short parallel lines (long = positive, short = negative).
- **Ground** — Three horizontal lines of decreasing length, or a downward-pointing triangle. Ground is the reference point for all voltages in a circuit.
- **Wires** — Straight lines connecting components. A dot at an intersection means the wires are connected; a small arc or bridge means they cross without connecting.
- **Switch** — An open gap in a line with a movable contact.

## How to Draw a Schematic

{{< drg/checklist title="Schematic Drawing Steps" subtitle="Follow these steps to create a clean, readable schematic" >}}
- Start with the power source: Place the battery or power supply at the top left, with positive voltage at the top and ground at the bottom.
- Draw current flow left to right: Arrange components so the signal or current flows from left to right across the page, like reading a sentence.
- Use straight lines: Connect components with horizontal and vertical lines only — no diagonal wires.
- Label every component: Use standard designators — R1, R2 for resistors, C1, C2 for capacitors, Q1, Q2 for transistors, U1, U2 for ICs.
- Add values: Write the value next to each component — 470 ohm, 10uF, 2N2222 (a common transistor part number).
- Mark polarity: Show the positive and negative leads of polarized components (electrolytic capacitors, LEDs, diodes).
- Keep it neat: A good schematic is easy to read. Spacing, alignment, and clear labeling matter.
{{< /drg/checklist >}}

{{< drg/tip >}}
Professional engineers use software like KiCad (free and open source), Fritzing, or Tinkercad to draw schematics digitally. For this requirement, a hand-drawn schematic on paper is perfectly acceptable — just make sure your symbols are correct and your labels are legible.
{{< /drg/tip >}}

## Requirement 2b: Explaining Your Circuit

After you draw your schematic, you need to explain what each part does. Do not just name the components — describe their role in **your specific circuit**. For example, for the circuit in the drawing below:

- "R2 (470 ohm resistor) limits the current flowing through the LED so it does not burn out."
- "C1 (100uF capacitor) stores charge while the switch is closed. That charge keeps the LED on for a moment after the switch opens."
- "Q1 (NPN transistor) acts as a switch. When a small current flows into its base through R1, Q1 turns on and lets a larger current flow through the LED."

The key is connecting the general purpose of each component to its specific job in the circuit you drew.

{{< drg/image src="images/led-hold-schematic.avif" alt="A schematic. The plus side of B1, a 9-volt battery, feeds two branches. In the first, switch S1 leads to a junction with C1, a 100 microfarad capacitor whose other side goes to battery minus, and with R1, 10 kilohms, which leads to the base of transistor Q1, a 2N2222. In the second, R2, 470 ohms, leads to LED D1 and then to the collector of Q1. The emitter of Q1 goes to battery minus." caption="Close S1 and the LED lights. Open it and the LED stays on for a moment, because C1 keeps feeding the transistor." >}}

{{< drg/external-link
    title="KiCad — Free Schematic & PCB Design Software"
    url="https://www.kicad.org/"
    description="Open-source electronics design software used by professionals and hobbyists. Great for learning to draw schematics digitally." >}}

{{< drg/next-page
    text="You have a schematic on paper — now it is time to bring it to life"
    teaser="by learning to solder components onto a real circuit board."
    url="/merit-badges/electronics/guide/req3/" >}}
