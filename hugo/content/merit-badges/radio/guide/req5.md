---
title: "Modulation & Data"
layout: "guide"
group_title: "5. Information by Radio"
req_number: "5"
req_path: "5"
prev: "/merit-badges/radio/guide/req4/"
prev_title: "Wave Propagation"
next: "/merit-badges/radio/guide/req6/"
next_title: "Diagrams & Hardware"
---

{{< drg/requirement number="5" />}}

A raw radio wave by itself carries no information — it's just a steady oscillation. To send a voice, a song, or a data file, you have to modify ("modulate") the wave in a way that encodes the information. This requirement covers the classic analog methods, modern digital standards, the relationship between encoding and range, and how wireless compares to wired connections.

---

## Requirement 5a: Modulation Methods

{{< drg/inherited-requirement number="5a" req_path="5.a" />}}

### Continuous Wave (CW) — Morse Code

The simplest method: the transmitter is turned on and off in patterns of short and long bursts (dots and dashes) to spell out characters in Morse code. No voice, no music — just the presence or absence of a signal. CW is extremely efficient and can be decoded even when signals are very weak, which is why it remains popular with amateur radio operators for long-distance contacts.

### Amplitude Modulation (AM)

The **amplitude** (strength) of the carrier wave is varied to match the shape of the audio signal. When the announcer's voice gets louder, the carrier wave gets taller; when the voice gets quieter, the carrier shrinks. AM is simple and requires relatively narrow bandwidth, but it's vulnerable to electrical noise (lightning, motors, power lines) because noise also changes signal amplitude.

### Frequency Modulation (FM)

The **frequency** of the carrier wave is varied to match the audio signal. The amplitude stays constant. Because most electrical noise affects amplitude rather than frequency, FM is much more resistant to static and interference than AM. This is why FM radio sounds cleaner than AM. The trade-off: FM requires more bandwidth per channel.

### Single Sideband (SSB)

AM actually generates three parts: a carrier wave and two mirror-image "sidebands" that contain the actual information. SSB strips away the carrier and one sideband, transmitting only the remaining sideband. This saves power and bandwidth — roughly half the bandwidth and less than one-sixth the power of full AM for the same voice quality. SSB is the workhorse mode for long-distance voice communication on HF amateur and marine radio.

### Frequency Hopping

Instead of staying on one frequency, the transmitter rapidly jumps between many frequencies in a pattern known to both the transmitter and receiver. This makes the signal extremely difficult to intercept or jam and reduces interference. Modern Bluetooth and some military systems use frequency hopping. The concept was co-invented by actress Hedy Lamarr and composer George Antheil during World War II.

{{< drg/video
    title="All Modulation Types Explained in 3 Minutes — Wireless Explained"
    url="https://www.youtube.com/watch?v=c3eMoHuPRy0" >}}

{{< drg/did-you-know >}}
Hedy Lamarr — the 1940s Hollywood star — co-patented frequency-hopping spread spectrum technology in 1942 to help the Navy guide torpedoes without enemy jamming. Her idea was ahead of its time and wasn't widely adopted until decades later, but it's now foundational to Bluetooth, Wi-Fi, and military radio.
{{< /drg/did-you-know >}}

---

## Requirement 5b: Digital vs. Analog

{{< drg/inherited-requirement number="5b" req_path="5.b" />}}

Analog systems (AM, FM) transmit a continuous signal that degrades gradually with distance and interference — the farther you are, the noisier the signal gets. Digital systems convert information into binary data (1s and 0s) before transmission and add **error correction** — extra data bits that let the receiver detect and fix errors caused by noise and interference.

### Why Digital Is More Reliable

- **Error correction:** If a few bits are corrupted in transit, the receiver can reconstruct the original data perfectly. Analog signals have no equivalent — noise is permanent.
- **Compression:** Digital signals can be compressed, allowing more information to fit in the same bandwidth.
- **Encryption:** Digital signals can be encrypted for privacy — far harder to achieve with analog.
- **Graceful vs. harsh degradation:** An analog signal gets progressively noisier. A digital signal stays perfect until the error rate exceeds what correction can handle — then it drops out entirely ("cliff effect"). For most practical purposes, this means digital is either clear or silent, with no middle ground of static.

**Bluetooth** uses frequency hopping spread spectrum in the 2.4 GHz band for short-range connections (headphones, speakers, keyboards). **Wi-Fi** uses sophisticated modulation schemes (OFDM) in the 2.4 GHz and 5 GHz bands for high-speed data. **5G** uses advanced encoding across multiple frequency bands (including millimeter wave) for extremely high data rates over cellular networks.

---

## Requirement 5c: Encoding and Range

{{< drg/inherited-requirement number="5c" req_path="5.c" />}}

There's a fundamental trade-off in radio: **data rate vs. range**. The more information you try to push through a signal, the shorter the effective range — because higher data rates require wider bandwidth and are more sensitive to noise.

| Method | Typical Range | Data Rate | Why |
|--------|--------------|-----------|-----|
| **CW (Morse)** | Worldwide (HF) | ~50 bits/sec | Extremely narrow bandwidth; can be decoded in heavy noise |
| **SSB voice** | Worldwide (HF) | ~2,400 bits/sec equivalent | Narrow bandwidth, efficient power use |
| **FM voice** | 30–50 miles (VHF) | ~64 kbits/sec equivalent | Wider bandwidth, line-of-sight required |
| **Bluetooth** | 30–300 feet | 1–3 Mbits/sec | Very low power, designed for short range |
| **Wi-Fi** | 100–300 feet indoors | 50–1,000+ Mbits/sec | High bandwidth, but signals attenuate quickly through walls |
| **5G mmWave** | 500–1,500 feet | 1–10+ Gbits/sec | Extremely high frequency; blocked by buildings, trees, even rain |

The pattern: simpler, narrower signals travel farther; faster, wider signals are limited to shorter ranges.

---

## Requirement 5d: Wi-Fi vs. Wired/Fiber

{{< drg/inherited-requirement number="5d" req_path="5.d" />}}

| Connection Type | Typical Max Data Rate | Latency | Reliability |
|----------------|----------------------|---------|-------------|
| **Wi-Fi 6 (802.11ax)** | ~1–2 Gbps (shared among devices) | 5–20 ms | Subject to interference, walls, distance |
| **Ethernet (Cat 7a)** | 10 Gbps (dedicated) | <1 ms | Very reliable; physical connection required |
| **Fiber optic** | 10–100+ Gbps | <1 ms | Extremely reliable; immune to RF interference |

**Key points for your counselor discussion:**

- Wi-Fi is convenient but shares bandwidth among all connected devices and is affected by interference from other Wi-Fi networks, Bluetooth, and microwave ovens.
- Ethernet and fiber provide dedicated, consistent bandwidth with almost no latency.
- Fiber optic is the fastest because light travels through glass with virtually no loss — and light waves have a frequency tens of thousands of times higher than Wi-Fi's radio waves, which leaves room for enormous data rates.
- For most home and office use, Wi-Fi is "good enough." For applications demanding maximum speed and minimum latency (gaming, video editing, data centers), wired connections are superior.

---

## Requirement 5e: Consumer Radio Devices

{{< drg/requirement number="5e" />}}

You interact with radio-based devices far more often than you probably realize. Here's a starter list — aim for at least 10 items in your counselor discussion:

**Analog or mixed:**
- AM/FM car radio
- Garage door opener
- Baby monitor (some models)
- Walkie-talkies (FRS/GMRS)
- NOAA Weather Radio (an analog FM voice, with short digital bursts that carry the alert codes)

**Digital:**
- Smartphone (cellular, Wi-Fi, Bluetooth, GPS, NFC)
- Laptop (Wi-Fi, Bluetooth)
- Smart TV (Wi-Fi)
- Wireless earbuds/headphones (Bluetooth)
- Smartwatch/fitness tracker (Bluetooth, sometimes cellular)
- Wi-Fi router
- Video game controller (Bluetooth or proprietary wireless)
- Keyless car entry / push-button start (RFID/low-power radio)
- Contactless payment (NFC)
- Drone controller (2.4 GHz or 5.8 GHz radio)
- Home security system (wireless sensors)
- Smart home devices (Wi-Fi, Zigbee, Z-Wave)
- GPS navigation unit
- Satellite radio receiver (SiriusXM)

---

## Requirement 5f: RFID

{{< drg/requirement number="5f" />}}

**RFID (Radio-Frequency Identification)** uses radio waves to read information from a small electronic tag attached to an object or embedded in a card.

### How It Works

1. An **RFID reader** emits a radio signal.
2. An **RFID tag** (a tiny chip plus an antenna) receives the signal.
3. **Passive tags** (no battery) use the energy from the reader's signal to power up and transmit their stored data back. **Active tags** (with a battery) can transmit over longer ranges.
4. The reader captures the tag's response and processes the data.

### Everyday Uses

- **Contactless payment** (tap-to-pay credit cards, Apple Pay, Google Pay — these use NFC, a form of RFID)
- **Building access cards** (keycard entry to offices, hotels, dorm rooms)
- **Retail inventory tracking** (tags on clothing and merchandise)
- **Library book checkout** (self-checkout stations read RFID tags embedded in books)
- **Pet microchips** (a passive RFID tag injected under the skin, readable by a vet's scanner)
- **Toll collection** (E-ZPass and similar systems in your car's windshield)
- **Luggage tracking** (airlines increasingly use RFID tags on checked bags)
- **Passport chips** (the small gold symbol on the cover of modern U.S. passports indicates an embedded RFID chip)

{{< drg/did-you-know >}}
The RFID chip in a U.S. passport stores a digital copy of your photo, name, and other data from the data page. It can be read from about 4 inches away — which is why modern passport covers include a thin metallic layer to prevent unauthorized scanning when the passport is closed.
{{< /drg/did-you-know >}}

---

You now understand how information rides on radio waves. Next, you'll look at the actual hardware — the physical equipment that makes a radio station work.

{{< drg/next-page
    text="Information needs hardware to move"
    teaser="Learn the components of a radio station — from microphone to antenna — and draw how RFID works."
    url="/merit-badges/radio/guide/req6/" >}}
