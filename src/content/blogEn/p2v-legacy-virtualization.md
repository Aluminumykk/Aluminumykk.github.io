---
title: "The Equipment I Maintain Is a Decade Old: P2V Migration"
description: "P2V (Physical-to-Virtual) moves a whole running system into a virtual machine. For equipment reaching its teens — capacitors bulging, disks rattling, spares discontinued — it's a viable upgrade path. Includes a real project: migrating a fiber-optic temperature sensing host."
pubDate: "Jul 01 2023"
heroImage: "/fiber-host-architecture.webp"
tags: ["ops", "virtualization"]
translation: "/blog/p2v-legacy-virtualization"
---

## The Problem in One Sentence

The equipment you maintain reaches fifteen or twenty years old: mainboard capacitors bulging, disks rattling, spare parts discontinued — but the software running on it still recognizes only that one machine. New hardware means reinstalling the OS, and that software may be long unpurchaseable, its configuration long irreproducible.

## What P2V Is

P2V (Physical-to-Virtual) skips the reinstall: it moves the entire running system — OS, applications, data, configuration — into a virtual machine, as-is. The software never knows it changed machines.

## Why It Can Move a Running System

Both VMware and Microsoft provide live disk capture technology:

- VMware vCenter Converter can hot-clone a running physical machine
- Microsoft Disk2vhd uses VSS (Volume Shadow Copy) to take a consistent disk snapshot of a running system and produce a VHD

During conversion, virtual drivers are injected: physical storage and NICs are abstracted into virtual devices — the system booting in the VM no longer expects the original physical hardware, so it can run on any virtualization platform.

## What It Solves

- **Hardware refresh**: the old chassis retires, the system runs on generic servers; hardware becomes replaceable
- **Snapshots and backups**: snapshot before and after migration, roll back when things go wrong
- **Resource utilization**: consolidate multiple old systems onto one platform instead of one machine each

## Boundaries and Pitfalls

- Software bound to USB dongles or hardware serial numbers may not run in a VM
- Devices attached to proprietary hardware interfaces (acquisition cards, serial expansion cards) may not virtualize cleanly
- Some OS/software licenses are hardware-bound — check license terms before migrating
- Take a full backup of the original machine before migrating; verify the VM boots and the business runs before retiring the original

## A Real Project: Migrating a Fiber-Optic Temperature Sensing Host

Among the systems I maintain is a fiber-optic temperature sensing system — fiber thermometry, which detects temperature change via interference and scattering of light, commonly used for fire detection in tunnels and track areas. It was the textbook opening scenario: the host had served over 7 years, aging with frequent faults and a garbled display, and spares for the same model were discontinued. In the first half of 2023 I led a migration project for it: the system on the host's embedded computer was virtualized wholesale onto new local hardware — the equivalent of swapping the old host's motherboard, without reinstalling the software.

![Fiber sensing host internal architecture: the embedded computer connects to function cards via interface cables, RS232 and USB, acquiring fiber scattering information](/fiber-host-architecture.webp)

P2V was possible because conditions happened to line up: the host ran Windows 7, a generic system, squarely inside the virtualization-fit zone of "low resource utilization, old hardware, high stability requirements, simple applications". The idea was clear — keep the internal interfaces, keep functionality complete, move the OS and engineering data wholesale, then reproduce each interface and function on the virtual platform.

The real bottleneck was *how* to move it. I tried four routes:

- **Image restore**: image the original system, restore in a VM. Failed — the customized system had been trimmed by the vendor; the restored image wouldn't boot.
- **Direct disk migration**: disk-level migration with tools like DiskGenius. Failed — related functions were restricted, the operation couldn't proceed.
- **Clean deployment**: install Windows 7 fresh in a VM, then drivers and the engineering software. Failed — the software installed but wouldn't run; device functions were missing.
- **Platform migration**: use VMware Converter to virtualize the running system in place, then choose the target platform. Success — the only route that worked.

The first three failed for different reasons, but they pointed at the same truth: a customized system is not a "clean" system — imaging, disk cloning and reinstalling all lose something it depends on invisibly. Only "capture the running system as-is" preserves those invisible dependencies. That's exactly the core of P2V: no reinstall — you move the whole running system.

The project also forced me to patch a ring of knowledge gaps: the role of each hardware part, the sensing principle and what each configuration means, OS installation and drivers — things you never need until the day you do the migration, when you find out they're the foundation.

In hindsight, the most valuable step is still the first: understand the system and its dependencies before migrating. The technology itself (hot cloning, snapshots) is off the shelf; what actually gets project-ized is always that inventory of "what is actually running on this machine" and the judgment of "what it depends on, and what happens if it's lost".

## Wrap-Up

When equipment is a decade and a half old, what you move isn't a machine — it's the continuity of a system. P2V turns "replace the machine" into "replace the chassis" — the software doesn't need to know.
