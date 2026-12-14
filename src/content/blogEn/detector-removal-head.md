---
title: "A 3D-Printed Removal Head That Works Better"
description: "Smoke-and-heat detectors mean constant ladder work in FAS maintenance; the OEM removal head was bad and damaged equipment. Three iterations, rebuilt with 3D printing — better than the original."
pubDate: "Jul 01 2022"
heroImage: "/detector-removal-head-fit.webp"
tags: ["ops", "FAS"]
translation: "/blog/detector-removal-head"
---

## Why Write About Something This Small

I maintain the ISCS (Integrated Supervision and Control System) of a metro line, and the FAS (fire alarm system) within it is my responsibility. Among FAS field devices, smoke-and-heat detectors are by far the most numerous — they're everywhere on the ceilings of concourses, platforms and equipment rooms.

Cleaning them, replacing them, handling the faults they report — that's the highest-frequency work in day-to-day maintenance.

What does that work hinge on? Not high technology. A removal head.

## The Pain Point: Ladder Work and a Bad OEM Head

Detectors sit on ceilings. To remove one, you hoist an insulated operating pole (a fiberglass pole for working at height), align its head with the detector, push and twist, and the detector comes off.

The removal head the maintenance team had was a plastic bayonet ring (Figure 1). The bayonet is a twist-lock fastening structure, like a camera lens mount — insert, twist, locked; the ring's teeth engage with the detector's bayonet. After years of service, the plastic teeth had worn smooth. The fit was sloppy and the push-twist action had no bite.

![The team's original removal head: plastic bayonet teeth worn smooth](/detector-removal-head-original.webp)

Three consequences: no bite, so you had to align it several times; it slipped easily, and a misdirected force could damage the detector; and it damaged the detector's bayonet — the part that holds the detector in place. Damage it and the detector won't seat firmly, which at the serious end is a safety hazard.

## Iteration: From "Fits Over" to "Engages"

The first modification (Figure 2) changed the head to a cone, fixed to the pole with a clamp (a hose-clamp-style locking ring), with a rubber sealing ring in between. This generation solved "reaches and holds": the conical surface touches the detector first, so even a misaligned approach pushes in and engages.

![First generation: conical head clamped to the pole](/detector-removal-head-gen1.webp)

After several more iterations, the third generation (Figure 3) cut a ring of radial slots into the head (slots arranged like spokes around the center), engaging the detector's bayonet teeth one by one: push in to bite, twist to release, and the whole detector comes down with the pole.

![Third generation engaging a detector: radial slots biting the bayonet](/detector-removal-head-fit.webp)

The iteration loop was closed: measure on site → model in SolidWorks (mechanical CAD) → print → verify on site. Doesn't fit? Revise the model and print again.

## Modeling and Fabrication

![The removal head assembly model in SolidWorks](/detector-removal-head-model.webp)

Once the model was final, fabrication was 3D printing, produced by an industrial print shop. Resin was a pragmatic choice: tough enough not to snap, soft enough not to scratch the detector surface.

## Wrap-Up

In hindsight the method is five steps: pain point → measure → model → rapid prototyping → field verification.

The maintenance person's edge is knowing where the pain points are. Big systems are kept alive by people, people are propped up by tools — and tools can be made by yourself.
