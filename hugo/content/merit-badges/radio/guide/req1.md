---
title: "Radio Safety"
layout: "guide"
group_title: "1. Radio Safety"
req_number: "1"
req_path: "1"
prev: "/merit-badges/radio/guide/"
prev_title: "Introduction & Overview"
next: "/merit-badges/radio/guide/req2/"
next_title: "Radio Basics"
---

{{< drg/requirement number="1" />}}

Radio equipment runs on electricity, connects to outdoor antennas, and increasingly uses lithium-ion batteries — three things that can hurt you if handled carelessly. Before you build your first circuit or raise your first antenna, you need to understand the hazards and how to manage them. This requirement covers grounding, electrical burns, and battery safety.

---

## Requirement 1a: Grounding

{{< drg/inherited-requirement number="1a" req_path="1.a" />}}

**Grounding** means providing a safe path for unwanted electrical current to flow harmlessly into the earth instead of through equipment — or through you.

### Why Grounding Matters

Every electrical circuit needs a return path. In a properly grounded system, stray current follows a low-resistance wire to the earth rather than looking for an alternative path (like your body). Without grounding, a fault in your power supply or a lightning strike on your antenna could send lethal voltage through your radio equipment and anyone touching it.

### Types of Grounding

| Type | Purpose | How It Works |
|------|---------|--------------|
| **AC safety ground** | Protects against faults in household wiring | The third prong on a plug connects the metal chassis to earth ground via your home's grounding system |
| **DC circuit ground** | Provides a common reference point in low-voltage circuits | One terminal of the power supply connects to the chassis and to earth |
| **Antenna/RF ground** | Reduces interference and improves antenna performance | A wire or ground rod connects the antenna system to the earth |
| **Lightning ground** | Diverts lightning energy away from equipment and people | A heavy conductor runs from the antenna mast to a ground rod driven into the soil |

### Key Rules

- **Never defeat the ground.** Don't remove the third prong from a power cord or use an adapter that bypasses it.
- **Use a dedicated ground rod** for your antenna system, bonded to your home's electrical ground system. Two separate, unbonded ground systems can create dangerous voltage differences.
- **Disconnect antennas during thunderstorms.** Even with proper grounding, a direct lightning strike can overwhelm any protection system. The safest move is to physically disconnect the antenna feedline and ground it before the storm arrives.
- **Inspect ground connections regularly.** Corrosion increases resistance and defeats the purpose of the ground.

{{< drg/safety-first >}}
Lightning kills about 20 people per year in the United States. An outdoor antenna is essentially a lightning rod. Always disconnect your antenna feedline and power down your station when thunderstorms are approaching. No contact is worth the risk.
{{< /drg/safety-first >}}

---

## Requirement 1b: Electrical Burns

{{< drg/inherited-requirement number="1b" req_path="1.b" />}}

Electrical burns happen when current passes through body tissue. They can occur from household AC power, high-voltage DC supplies, or even relatively low voltages if the skin is wet or broken.

### Prevention

- **Power down and unplug** before working on any circuit. Don't just flip the switch — disconnect the power source.
- **Use one hand when possible** when working near energized equipment. This reduces the risk of current flowing across your chest (hand to hand through the heart).
- **Keep your workspace dry.** Water dramatically reduces skin resistance, making even low voltages dangerous.
- **Respect capacitors.** Large capacitors in power supplies and transmitters can store lethal charges even after the equipment is unplugged. Discharge them properly before servicing.
- **Wear insulated shoes** and work on a dry, non-conductive surface.

### Treatment

If someone receives an electrical burn:

1. **Ensure the scene is safe.** Do not touch the victim if they are still in contact with the electrical source. Turn off the power at the plug or the breaker first. If you cannot, stay back, call 911, and wait for help.
2. **Call 911** for any electrical burn. Current can cause internal injuries that aren't visible on the surface.
3. **Check breathing and pulse.** Electrical shock can cause cardiac arrest. Be prepared to perform CPR.
4. **Cool the burn** with clean, cool running water once the power is off, if the person is awake and breathing normally. Then **cover it** with a sterile, non-adhesive dressing. Do not apply ice, butter, or ointments.
5. **Watch for shock.** Lay the victim flat, keep them warm, and monitor their condition until help arrives.

{{< drg/did-you-know >}}
It takes very little current to be dangerous. As little as 100 milliamps (0.1 amps) flowing across the heart can cause ventricular fibrillation — and household circuits can deliver far more than that. Voltage pushes current through resistance; wet skin has much lower resistance than dry skin, which is why working around water is so hazardous.
{{< /drg/did-you-know >}}

---

## Requirement 1c: Lithium-Ion Battery Safety

{{< drg/inherited-requirement number="1c" req_path="1.c" />}}

Lithium-ion (Li-ion) batteries power nearly every portable electronic device: phones, tablets, laptops, handheld radios, and portable power banks. They store a tremendous amount of energy in a small package — and that's both their greatest strength and their biggest hazard.

### How Battery Fires Start

Li-ion batteries can enter **thermal runaway** — a self-sustaining chain reaction where the battery overheats, vents flammable gases, and ignites. Common causes include:

- **Physical damage** — dropping, puncturing, or crushing a device can breach the thin separator inside the battery, causing an internal short circuit.
- **Overcharging** — using a damaged or non-certified charger can push voltage beyond safe limits.
- **Overheating** — leaving a device in direct sunlight, on a car dashboard, or next to a heat source.
- **Manufacturing defects** — rare, but occasionally a batch of batteries has internal flaws.

### Prevention Rules

- **Use only manufacturer-approved chargers and cables.** Cheap knockoff chargers may lack proper voltage regulation.
- **Don't charge devices on soft surfaces** (beds, couches, pillows) that trap heat.
- **Stop using a battery that is swelling, hot, or smells unusual.** Move it to a non-flammable surface away from anything combustible.
- **Don't leave devices charging unattended overnight** in confined spaces.
- **Store spare batteries in a cool, dry place** and never carry them loose in a pocket where metal objects (keys, coins) could short the terminals.
- **Recycle damaged batteries properly.** Never throw a Li-ion battery in regular trash — take it to a battery recycling drop-off.

### If a Battery Catches Fire

1. **Get everyone out.** These fires grow very fast and can shoot out flames. Do not try to put the fire out.
2. **Do not pick up or move the device.** Close the door behind you as you leave.
3. **Call 911** from outside.
4. **Stay out of the smoke.** Li-ion fires produce toxic fumes.
5. **Stay out** until firefighters say it is safe. A damaged battery can catch fire again.

---

Now that you understand the safety fundamentals, you're ready to dive into the science of radio itself — starting with the electromagnetic spectrum.

{{< drg/next-page
    text="You know how to work safely around radios, antennas, and batteries."
    teaser="Now find out what radio actually is, and how broadcast, hobby, and weather radio differ."
    url="/merit-badges/radio/guide/req2/" >}}
