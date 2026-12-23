---
title: "Electrical System Diagrams"
layout: guide
group_title: "8. Ignition & Electrical"
req_number: "8a"
prev: "/merit-badges/automotive-maintenance/guide/req7/"
prev_title: "Air, Fuel & Injection"
next: "/merit-badges/automotive-maintenance/guide/req8b/"
next_title: "Firing Order & Spark Gap"
---

{{< drg/requirement number="8a" children="true" />}}

For this requirement, you will choose **one** of the three electrical systems listed, diagram its components, and explain how they work together. Below is an overview of all three options to help you decide which one interests you most — and to prepare you for your counselor discussion.

### Option 1: Starting/Charging System

The starting and charging system is responsible for starting the engine and keeping the battery charged while the vehicle is running.

**Key components:**

- **Battery** — Stores electrical energy as chemical energy. Provides the initial burst of power to start the engine and powers accessories when the engine is off.
- **Starter motor** — A powerful electric motor that spins the engine's flywheel to start the combustion process. It only runs for a few seconds during starting.
- **Ignition switch / Start button** — Sends the signal to engage the starter motor.
- **Solenoid** — An electromagnetic switch mounted on the starter motor. When activated by the ignition switch, it pushes a small gear (the pinion) into contact with the flywheel and connects the battery's power to the starter motor.
- **Alternator** — A generator driven by the serpentine belt. Once the engine is running, the alternator produces alternating current (AC) electricity, converts it to direct current (DC) through internal diodes, and sends it to the battery to recharge it and to the vehicle's electrical systems.
- **Voltage regulator** — Controls the alternator's output to maintain a consistent voltage (typically 13.5 to 14.5 volts). Prevents overcharging the battery.

**How they work together:**
You turn the key → the solenoid engages → the starter motor spins the flywheel → the engine starts combustion → the alternator takes over, generating electricity to recharge the battery and power all electrical systems.

{{< drg/video title="Automotive Starting and Charging System" url="https://youtu.be/IixqxkWpT5M?si=iTXN07OTcbwFCpzB" >}}

### Option 2: Hybrid or Electric Vehicle Inverter

The inverter is a critical component in hybrid and electric vehicles that converts electricity between two forms.

**Key components:**

- **High-voltage battery pack** — Stores energy as direct current (DC). Operates at 200 to 800 volts.
- **Inverter** — Converts DC from the battery into three-phase alternating current (AC) that the electric motor needs to operate. During regenerative braking, it reverses the process — converting AC from the motor (now acting as a generator) back to DC to recharge the battery.
- **Electric motor** — Uses AC electricity to produce rotational force (torque) that drives the wheels. Most EVs use permanent magnet or induction motors.
- **DC-DC converter** — Steps down the high-voltage DC to 12 volts to power the vehicle's traditional electrical systems (lights, radio, windows).
- **Motor controller** — Works with the inverter to regulate speed and torque based on accelerator pedal input.

**How they work together:**
You press the accelerator → the motor controller signals the inverter → the inverter converts DC battery power to AC → the electric motor spins → you lift off the accelerator or brake → the motor becomes a generator → the inverter converts AC back to DC → energy returns to the battery.

{{< drg/video title="The Role of Inverters for EV Propulsion Systems" url="https://youtu.be/wbfOoQgg7Tk?si=CK1dIlvuJJDSXKlC" >}}

### Option 3: Lighting System

The lighting system provides visibility for the driver and makes the vehicle visible to others on the road.

**Key components:**

- **Headlights** — Provide forward illumination. Modern vehicles use halogen, HID (High-Intensity Discharge), or LED bulbs. Most have both low-beam and high-beam settings.
- **Taillights / Brake lights** — Red lights at the rear. Taillights illuminate when headlights are on; brake lights illuminate brighter when the brake pedal is pressed.
- **Turn signals** — Amber or yellow blinking lights on the front, rear, and sides that indicate the driver's intention to turn or change lanes. Controlled by a **flasher relay** that creates the blinking pattern.
- **Lighting switch** — Dashboard control that turns headlights, parking lights, and instrument lights on and off. Many modern vehicles have automatic headlights that use a light sensor.
- **Dimmer switch** — Toggles between low and high beams (usually a stalk on the steering column).
- **Fuses and relays** — Protect and control the lighting circuits. Each lighting circuit has its own fuse.
- **Wiring harness** — The network of wires connecting the battery, switches, fuses, and light assemblies.

**How they work together:**
You flip the headlight switch → current flows from the battery through the fuse box → through the headlight relay → through the wiring harness → to the headlight bulbs → current returns to the battery through the ground circuit, completing the loop.

{{< drg/video title="Automotive Lighting Circuits" url="https://youtu.be/ST5nz8M9Lcg?si=yIgLMjiU5VL_Gu1_" >}}

---

{{< drg/tip >}}
When creating your diagram, label every component clearly and draw arrows showing the direction of electrical current or energy flow. Use different colors for power lines and ground/return lines if possible. Your counselor will want to see that you understand how the components connect and why each one is necessary.
{{< /drg/tip >}}

{{< drg/image src="images/starting-and-charging.avif" alt="Two circuits. Starting: current flows from the battery's plus post through the ignition switch to the solenoid, which closes and lets a large current flow from the battery to the starter and to ground. Charging: the engine turns the alternator, and current flows from it back into the battery's plus post. The battery's minus post, the starter and the alternator all connect to ground." caption="The ground symbols are the metal body of the car, which carries the current back." >}}

{{< drg/image src="images/headlight-circuit.avif" alt="A headlight circuit with the low beams on. Current flows from the battery through a fuse, the closed relay and the dimmer switch to the left and right low beams, then to ground. The headlight switch feeds the coil that closes the relay. The high beams get no current because the dimmer is set to low." caption="Thick red is the current for the lights and thin red is the small current for the relay coil. The arc is a wire that crosses another without touching it." >}}

{{< drg/video title="Car Electrical System Explained" url="https://youtu.be/XO-3nCYHeFQ?si=eNmJgO9ya1a2jzJP" >}}

{{< drg/external-link title="How Stuff Works — Car Electrical System" url="https://auto.howstuffworks.com/car-electrical-system.htm" description="Comprehensive overview of how a vehicle's electrical system works, with diagrams." >}}

{{< drg/next-page text="You have explored the three electrical system options and are ready to diagram one for your counselor." teaser="Learn about engine firing order and why the spark plug gap matters." url="/merit-badges/automotive-maintenance/guide/req8b/" >}}
