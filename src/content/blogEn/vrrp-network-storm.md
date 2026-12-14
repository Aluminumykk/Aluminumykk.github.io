---
title: "A Network Fault Caused by VRRP and a Media Converter"
description: "In 2024 a network suffered sporadic nighttime communication outages, each fixed by rebooting any switch. Reconstructing the topology revealed the root cause: a media converter's optical port flapping incessantly, a ring converging over and over, with VRRP and STP interaction amplifying the storm."
pubDate: "Jul 01 2024"
heroImage: "/post_img.webp"
tags: ["ops", "networking"]
translation: "/blog/vrrp-network-storm"
---

## Introduction: The Most Hated Kind of Fault

The most hated faults aren't total failures — they're **sporadic**: communications drop out now and then, mostly at night, and rebooting any switch brings everything back. You never even know when it'll strike next.

In 2024 I ran into exactly such a case, and digging out the root cause took real effort.

## Symptoms and the Misdiagnosis

The symptom: business traffic between the centre side and the remote nodes dropped out sporadically — by memory 3–4 times at night, once in daytime; each time, rebooting any switch restored service.

The whole line was mid-replacement of its firewalls at the time, so my first reaction was to blame the firewalls — I even rolled back to the old ones. The fault persisted. Running the elimination down, every on-scene signature of every outage pointed at the same thing: **a network storm**.

## Topology Reconstruction: Paper vs. Field

To investigate a storm you first have to draw the topology correctly. The reconstructed structure was:

- Two central core switches formed an A/B pair, linked by two cables in aggregation, running both STP (Spanning Tree Protocol, which prevents loops by blocking redundant paths) and VRRP (Virtual Router Redundancy Protocol, where two units share one virtual gateway address)
- Each core switch had one expansion switch hanging below it — **no loop so far**
- The loop was on two node switches: connected to each other and to the central cores, forming a ring
- The most absurd part: the node switches and the central cores all had SFP optical ports, yet in practice they were interconnected through **media converters** (small boxes converting between optical and electrical signals)

![Network topology (desensitized)](/network-topology.svg)

Three layers of confusion stacked on top of each other:

- On the central core side the link was **electrical into the media converter**, and the electrical port was always fine — so that interface on the central switch showed normal status the whole time, highly misleading
- The optical port was on the node switch's own transceiver, and its flapping records lived in that side's logs
- Rebooting any switch temporarily restored service, because the reboot interrupted the convergence process

## Locating and Fixing

In the end it was the node switch's logs that gave it away: records of the optical port flapping constantly. Following the media converter path and replacing the faulty unit cured it for good.

The real lesson wasn't technical: after this fault I pushed to improve how network topology documentation was managed — documentation that disagrees with the field was the biggest detour in this investigation.

## Wrap-Up

In hindsight the method is one line: **when documentation and field disagree, trust the logs and the reconstructed topology**.

The most misleading things are never the fault itself — they're the indications that "look normal": the electrical port is normal, the interface status is normal, the documentation says it's normal. Behind a sporadic fault there's usually a single physical root cause, hiding somewhere nobody thinks to doubt.

One more thing: when protocols like STP and VRRP run together, their convergence triggers each other — stare at only one side's logs and you miss half the story.
