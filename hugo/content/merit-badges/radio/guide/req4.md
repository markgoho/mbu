---
title: "Wave Propagation"
layout: "guide"
group_title: "4. How Radio Waves Travel"
req_number: "4"
req_path: "4"
prev: "/merit-badges/radio/guide/req3/"
prev_title: "The Electromagnetic Spectrum"
next: "/merit-badges/radio/guide/req5/"
next_title: "Modulation & Data"
---

{{< drg/requirement number="4" />}}

Understanding propagation — how radio waves get from point A to point B — is the key to knowing why you can hear a station in Japan on a shortwave radio at midnight but not at noon. This requirement covers the three main propagation modes, the role of time-signal stations WWV and WWVH, and the difference between local and distant (DX) stations.

---

## Requirement 4a: Propagation Diagram

{{< drg/inherited-requirement number="4a" req_path="4.a" />}}

Your diagram should show three distinct propagation modes:

### Ground Wave

- **How it works:** The radio wave follows the curve of the Earth's surface, bending along the ground.
- **Frequencies:** Primarily MF (AM broadcast band, 300 kHz – 3 MHz).
- **Range:** Up to several hundred miles, depending on power and terrain. Range is greater over saltwater (which conducts well) than over dry land.
- **On your diagram:** Draw a curved line hugging the Earth's surface from a transmitter tower to a receiver.

### Sky Wave (Ionospheric Propagation)

- **How it works:** HF radio waves travel upward, hit the ionosphere (a layer of electrically charged particles 50–250 miles above the Earth), and are refracted (bent) back down to Earth. They can bounce between the ionosphere and the ground multiple times, crossing thousands of miles.
- **Frequencies:** Primarily HF (3 – 30 MHz). The exact frequencies that propagate depend on solar activity, time of day, and season.
- **Range:** Regional to worldwide — a low-power HF transmitter can reach the other side of the planet under the right conditions.
- **On your diagram:** Draw a wave going up from the transmitter, bouncing off a labeled "ionosphere" layer, and coming back down to a distant receiver. Show at least one "hop."

### Line of Sight

- **How it works:** VHF and UHF waves travel in straight lines. They pass through the atmosphere without bending significantly, so they can only reach receivers that have a clear, unobstructed path to the transmitter.
- **Frequencies:** VHF (30 – 300 MHz), UHF (300 MHz – 3 GHz), and microwave.
- **Range:** Typically limited by the horizon — about 30–50 miles for a tower-mounted antenna, much less for a handheld radio on flat ground. Tall buildings, mountains, and the curvature of the Earth itself block these signals.
- **On your diagram:** Draw a straight dashed line from a transmitter on a hill or tower to a receiver, with the Earth's curve shown below. Optionally show a blocked path where terrain interrupts the signal.

{{< drg/image src="images/three-signal-paths.avif" alt="A radio tower on the curved Earth and three paths. Ground wave: follows the curve of the ground to a nearby radio. Line of sight: a straight dashed line to a radio with nothing in the way. Sky wave: goes up to the ionosphere and comes back down to a radio far around the curve." caption="Not to scale. The ionosphere is much higher and the distances are much longer." >}}

{{< drg/tip >}}
Your diagram should clearly show the Earth's curved surface, the ionosphere as a layer above it, and all three propagation paths labeled. Use different colors or line styles (solid, dashed, dotted) to distinguish the three modes.
{{< /drg/tip >}}

---

## Requirement 4b: WWV and WWVH

{{< drg/requirement number="4b" />}}

**WWV** (Fort Collins, Colorado) and **WWVH** (Kauai, Hawaii) are time-and-frequency stations operated by the National Institute of Standards and Technology (NIST). They broadcast continuously. Both use 2.5, 5, 10, and 15 MHz, and WWV also uses 20 MHz. WWV sends an experimental signal on 25 MHz too, which NIST can turn off without notice.

### What They Broadcast

- **Precise time announcements** (voice and tones) synchronized to the U.S. atomic clock.
- **Solar and geophysical alerts** — reports on solar activity, geomagnetic conditions, and radio propagation forecasts, updated every few hours.

### How They Help Shortwave Listeners

1. **Propagation check:** If you can hear WWV clearly on 10 MHz but not on 20 MHz, you know the ionosphere is supporting propagation at 10 MHz but not at the higher frequency right now. This tells you which shortwave bands are likely to be active.
2. **Solar reports:** The solar flux index and geomagnetic activity numbers broadcast by WWV directly predict HF propagation conditions. High solar flux generally means better long-distance HF conditions; disturbed geomagnetic conditions mean poor propagation.
3. **Baseline reference:** Because WWV's power and frequency are precisely known, the strength and quality of its signal give you a quick read on current band conditions without needing to search for other stations.

{{< drg/external-link
    title="WWV and WWVH — NIST Time & Frequency Stations"
    url="https://www.nist.gov/pml/time-and-frequency-division/time-distribution/radio-station-wwv"
    description="Official NIST page describing the WWV and WWVH broadcast services, frequencies, and format." >}}

{{< drg/video
    title="Radio Propagation 101 — Dan Vanevenhoven"
    url="https://www.youtube.com/watch?v=yShlAl2kMZw" >}}

---

## Requirement 4c: DX vs. Local

{{< drg/requirement number="4c" />}}

- **Local station:** A station close enough that its signal reaches you via ground wave or direct line of sight. You can usually hear it reliably any time of day with a strong, clear signal. Your local AM and FM stations are local.

- **DX (distant) station:** A station far enough away that its signal reaches you via sky wave propagation — bouncing off the ionosphere. "DX" comes from the telegraphic shorthand for "distance." DX signals are often weaker, subject to fading, and may only be receivable under certain conditions (typically at night for MF, and depending on solar conditions for HF).

### Why the Distinction Matters

Hearing a local FM station isn't remarkable — the signal is designed to reach you. Hearing a shortwave broadcast from Australia or a medium-wave AM station from 1,000 miles away is an achievement that depends on understanding propagation, timing, and band conditions. Much of the excitement in radio hobbying comes from "working DX" — making contact with or receiving signals from distant, unexpected sources.

{{< drg/did-you-know >}}
The term "DX" has been used by radio operators since the earliest days of wireless telegraphy. "DXing" — deliberately hunting for distant stations — is one of the oldest and most popular activities in amateur radio. Some hams have made confirmed contacts with stations in over 300 separate countries and territories.
{{< /drg/did-you-know >}}

---

Now you understand how waves travel and how to predict what you'll hear. Next, you'll learn how those waves actually carry information — from Morse code to 5G.

{{< drg/next-page
    text="You know how radio waves travel"
    teaser="Learn how information rides on those waves — from Morse code and AM to Wi-Fi, Bluetooth, and 5G."
    url="/merit-badges/radio/guide/req5/" >}}
