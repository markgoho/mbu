---
title: "How Locomotives Make Power"
layout: "guide"
group_title: "1. Choose Three Rail Foundations"
req_number: "1d"
req_path: "1.d"
prev: "/merit-badges/railroading/guide/req1c/"
prev_title: "Freight and Passenger Cars"
next: "/merit-badges/railroading/guide/req2/"
next_title: "Passenger Rail in America"
---

{{< drg/requirement number="1d" />}}

Modern locomotives are engineering marvels — not purely mechanical machines but hybrid electrical systems that convert fuel or grid power into precise traction. This requirement covers three distinct concepts: the diesel-electric drive system, dynamic braking, and radial steering trucks. Learn all three.

## How a Diesel-Electric Locomotive Develops Power

Despite the name, a diesel locomotive does not connect its engine directly to the wheels. It is actually a diesel-electric: the diesel engine drives a generator (or alternator), which produces electricity, which powers electric traction motors mounted on each axle. Here is the sequence:

{{< drg/image src="images/diesel-electric-power-path.avif" alt="Side view of a locomotive with numbered parts: 1 diesel engine, 2 alternator, 3 inverters, 4 traction motors on the axles. Arrows show power moving from 1 to 4." caption="The engine never turns the wheels directly. It makes electricity, and motors on the axles do the pulling. This one has AC motors, so a rectifier and inverters shape the power." >}}

1. **Diesel engine** — A large turbocharged diesel engine (typically 3,000–5,000 horsepower) burns fuel and produces mechanical rotation.
2. **Main alternator** — The spinning diesel engine shaft turns a large alternator, converting mechanical energy into three-phase AC electricity.
3. **Rectifier / inverter** — Electronic equipment converts and conditions the power for the traction motors.
4. **Traction motors** — An AC or DC traction motor drives each powered axle. They receive electrical power and convert it back into rotational force — torque — which spins the wheels.
5. **Wheelset** — The traction motor's torque is applied to the wheel through a gear reduction, giving the locomotive the ability to move enormous weight at low speed.

**Why diesel-electric instead of direct mechanical drive?** Electric motors deliver maximum torque at zero speed — exactly what you need to start a 15,000-ton train. A direct mechanical drivetrain would require an impossibly complex gearbox and clutch system. The diesel-electric arrangement elegantly solves the starting torque problem with off-the-shelf electrical components.

{{< drg/video
    title="How a Diesel-Electric Locomotive Works — Animagraffs"
    url="https://www.youtube.com/watch?v=cIQ0yIZgQeE" >}}

{{< drg/did-you-know >}}
Modern GE and EMD locomotives use AC traction motors controlled by computers that can vary the current to each axle independently. This allows each wheel to spin at the optimum speed for the rail conditions, dramatically improving traction on hills and in bad weather.
{{< /drg/did-you-know >}}

## How an Electric Locomotive Develops Power

Electric locomotives work similarly to diesel-electrics, but skip the diesel engine entirely:
- They draw electricity from an overhead wire (catenary) or a third rail.
- Onboard transformers and inverters condition the voltage for the traction motors.
- The same AC traction motors drive the axles.

Electric locomotives produce no exhaust and can regenerate energy during braking (see dynamic braking below). They are common in high-speed and commuter rail in the U.S. Northeast Corridor, and dominant in European and Asian rail systems.

## Dynamic Braking

**Dynamic braking** is a method of slowing a train by using the traction motors as generators. Here is how it works:

When the engineer selects dynamic braking, the traction motors are switched from motor mode to generator mode. The spinning wheels drive the motors, which now generate electricity. That electricity is routed to large resistor grids (banks of resistors mounted on the locomotive roof) where it is converted to heat and dissipated into the air. This braking force slows the train.

**Why does this matter?**
- **Saves brake shoes and wheel treads.** Friction brakes on each car wear out over time. Dynamic braking reduces how much the friction brakes are used, especially on long mountain descents.
- **Controls speed on grades.** On long downhill grades like the Rockies, a heavy loaded coal train needs continuous braking for miles. Dynamic braking can hold the train at a steady speed without overheating the brake shoes.
- **Electric locomotives** can feed this energy back into the overhead wire for other trains to use (regenerative braking) rather than wasting it as heat. A diesel-electric has no wire to send it to, so it turns the energy into heat.

{{< drg/tip >}}
A simple way to explain dynamic braking to your counselor: "The turning wheels spin the motors — the motors act like generators and create resistance, which slows the train. The electricity is burned off as heat in the resistors on top of the locomotive."
{{< /drg/tip >}}

## Radial Steering Trucks

A **truck** is the wheeled frame assembly under a rail car or locomotive — it carries the weight and transmits traction or braking to the rails. Most locomotives and cars have two trucks, one at each end.

A **radial steering truck** is a truck designed so the wheelsets can pivot slightly inward relative to each other as the truck enters a curve. This allows the wheels to follow the curve more naturally rather than being forced through it at a fixed angle.

**Why it matters:**
- Standard trucks with rigid wheelset spacing experience significant lateral force — called flange force — as the wheels are pushed through curves. This causes wear on both the wheel flanges and the rail.
- Radial steering trucks reduce this lateral force, which means:
  - Less wear on wheels and rail
  - Lower maintenance costs
  - Better stability at speed
  - The locomotive can navigate tighter curves more smoothly

Modern locomotives from GE (now Wabtec) and EMD (now Progress Rail) have been built with radial steering trucks. Not every locomotive has them.

{{< drg/checklist title="Req 1d Key Concepts Checklist" >}}
- [ ] Can explain diesel-electric drive in simple terms (engine → alternator → traction motors → wheels)
- [ ] Can describe why diesel-electric is used instead of direct mechanical drive
- [ ] Can define dynamic braking and explain what happens to the energy
- [ ] Can explain why dynamic braking is important on mountain grades
- [ ] Can define a truck (the wheel assembly under a locomotive)
- [ ] Can explain what radial steering trucks do differently from standard trucks and why that matters
{{< /drg/checklist >}}

{{< drg/next-page
    text="All done with Req 1? Requirement 2 is next — no more choosing, both parts are required."
    teaser="Req 2 covers Amtrak's history and how to plan a real rail trip, plus an overview of public transit rail systems."
    url="/merit-badges/railroading/guide/req2/" >}}
