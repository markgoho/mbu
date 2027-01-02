---
title: "Diagrams & Hardware"
layout: "guide"
group_title: "6. Radio Hardware"
req_number: "6"
req_path: "6"
prev: "/merit-badges/radio/guide/req5/"
prev_title: "Modulation & Data"
next: "/merit-badges/radio/guide/req7/"
next_title: "FCC, ITU & Call Signs"
---

{{< drg/requirement number="6" />}}

This requirement moves from theory to hardware. You'll learn the difference between block diagrams and schematics, draw a station block diagram, and draw how passive and active RFID systems work.

---

## Requirement 6a: Block Diagrams vs. Schematics

{{< drg/requirement number="6a" />}}

| Feature | Block Diagram | Schematic Diagram |
|---------|--------------|-------------------|
| **Purpose** | Shows the overall flow and organization of a system | Shows the exact electrical connections between individual components |
| **Level of detail** | High-level; each block represents a major functional stage | Component-level; shows every resistor, capacitor, transistor, and wire |
| **Symbols** | Simple labeled boxes connected by arrows | Standardized electronic symbols (zigzag for resistor, parallel lines for capacitor, etc.) |
| **Who uses it** | Anyone trying to understand how a system fits together | Engineers and technicians who need to build or repair the circuit |
| **Analogy** | A road map showing cities and highways | A street-by-street navigation guide showing every turn |

**For your counselor:** A block diagram is like describing a recipe by listing the steps ("chop vegetables, heat oil, stir-fry, plate"). A schematic is like listing every ingredient, measurement, temperature, and timing detail.

{{< drg/video
    title="How to Read a Schematic — RimstarOrg"
    url="https://www.youtube.com/watch?v=_HZ-EQ8Hc8E" >}}

---

## Requirement 6b: Radio Station Block Diagram

{{< drg/inherited-requirement number="6b" req_path="6.b" />}}

Here's what each component does:

| Component | Function |
|-----------|----------|
| **Microphone** | Converts sound waves (your voice) into an electrical audio signal |
| **Transmitter** | Takes the audio signal and modulates it onto a radio-frequency carrier wave |
| **Amplifier** | Boosts the modulated RF signal to a power level sufficient to reach distant receivers |
| **Feedline** | A cable (typically coaxial cable) that carries the amplified RF signal from the transmitter to the antenna with minimal loss |
| **Antenna** | Converts the electrical RF signal into electromagnetic waves that radiate into space |
| **Receiver** | Captures incoming radio waves via the antenna and demodulates them back into an audio signal |
| **Speaker** | Converts the electrical audio signal back into sound waves you can hear |
| **Transceiver** | A combined transmitter and receiver in one unit — most modern ham radios are transceivers |

### Drawing Your Diagram

1. Start with the **microphone** on the left.
2. Draw an arrow into the **transceiver** box (which contains both the transmitter and receiver).
3. From the transceiver, draw an arrow through an **amplifier** box.
4. From the amplifier, draw an arrow through the **feedline** to the **antenna**.
5. Show the return path: antenna → feedline → transceiver (receiver section) → **speaker**.
6. Label every box and every arrow showing signal flow direction.

{{< drg/image src="images/station-signal-paths.avif" alt="A radio station as blocks. Sending: mic, transmitter, amplifier, switch, feedline, antenna. Receiving: antenna, feedline, switch, receiver, speaker. The transmitter and the receiver are both inside a box marked transceiver." caption="The switch is set to send. It connects the one feedline and antenna to one path at a time." >}}

{{< drg/tip >}}
A transceiver contains both a transmitter and a receiver, but you should still draw the transmitter and receiver as separate blocks inside the transceiver box. This shows your counselor that you understand the transceiver is two functions in one chassis.
{{< /drg/tip >}}

---

## Requirement 6c: RFID Block Diagrams

{{< drg/requirement number="6c" />}}

Draw **two** diagrams: one for a passive system and one for an active system. Use boxes and arrows, just as you did for your radio station. Every RFID system has the same main parts:

- **Computer:** uses the information, such as a library's checkout system.
- **Reader:** sends and receives radio signals. It has its own antenna.
- **Tag:** has an antenna and a small chip that stores information.

The difference is where the tag gets its power.

**Passive system:** The tag has **no battery**.

1. Computer ↔ reader ↔ reader antenna
2. Reader antenna → tag antenna: a radio signal that carries **energy** and a request
3. Tag antenna → chip: the energy wakes up the chip
4. Chip → tag antenna → reader antenna: the tag's information comes back

**Active system:** The tag has a **battery** and its own transmitter.

1. Battery → chip and transmitter: the power is already inside the tag
2. Transmitter → tag antenna → reader antenna: the tag sends its information, either by itself every few seconds or when a reader asks
3. Reader antenna → reader → computer

Label every box and arrow. On your passive diagram, show that the energy comes from the reader. On your active diagram, show the battery.

{{< drg/tip >}}
Because an active tag powers its own signal, it can be read from much farther away. It also costs more, and the battery runs out someday. That is why library books have passive tags, while shipping containers often have active ones.
{{< /drg/tip >}}

---

You've now covered the hardware that makes radio practical. Next, you'll learn who controls the airwaves — and why that matters.

{{< drg/next-page
    text="Every radio service shares the same electromagnetic spectrum"
    teaser="Learn how the FCC and ITU keep the airwaves organized, how call signs work, and why the phonetic alphabet exists."
    url="/merit-badges/radio/guide/req7/" >}}
