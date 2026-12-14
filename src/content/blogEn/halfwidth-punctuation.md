---
title: "I Switched to English Punctuation in Chinese Writing"
description: "On using halfwidth punctuation in a Chinese context — not to be edgy, just to press Shift less."
pubDate: "Dec 13 2026"
heroImage: "/punctuation-compare.png"
tags: ["writing"]
translation: "/blog/halfwidth-punctuation"
---

This article exists for a humble reason: one day I noticed an English comma in the middle of a Chinese sentence, reflexively reached to delete it — and then asked myself: why?

## The IME's Crime

The daily life of a Chinese writer is an endless press of `Shift`:

- Type "UE5" — switch to English
- Done — switch back
- Type "30 个站点" — switch to numbers
- And punctuation? A Chinese comma ",", an English "." in code — back and forth, forever

The most frequent and least necessary of these switches is **punctuation**. Most of a sentence is Chinese characters, yet every pause summons the IME for a fullwidth comma. The English comma "," sits right under your middle finger — no IME disturbed.

## This Is Not Heresy

Halfwidth punctuation inside Chinese is often dismissed as "not knowing how to type". Look a little closer at the tech-writing world and it's a common practice:

- Plenty of Chinese technical docs and blogs use halfwidth commas and periods in the body text, with zero readability loss
- Many authors reserve fullwidth punctuation for formal publishing and official documents; notes, blogs and code comments all go halfwidth
- Hong Kong and Taiwan got there even earlier — halfwidth punctuation is almost the default in Hong Kong-style Chinese

Fullwidth punctuation was born in the letterpress era — one character, one slot, punctuation takes a slot, the page stays aligned. On screens that reason is long gone; what remains is just "everyone does it".

## While We're at It: Pangu Spacing

Since you've gone halfwidth, go one step further: **a space between Chinese and English**.

`基于UE5的游戏` → `基于 UE5 的游戏`

This space has a magnificent name — **盘古之白**, after Pangu, who separated heaven and earth from chaos. There are automated tools in the pangu family that fix a whole document with one click.

Before and after:

- No: `我有30个站点要维护,基于Citect SCADA。`
- Yes: `我有 30 个站点要维护,基于 Citect SCADA。`

The boundary between scripts becomes crisp, and your eyes stop tripping at every switch. Numbers get the same treatment.

## My Current Rules

- Between Chinese characters: halfwidth commas and periods — `你好,世界`
- Between Chinese and English/numbers: one space — `用 UE5 做游戏`
- Parentheses: halfwidth — `(ISCS,含 FAS/BAS)`
- Formal documents for HR or official use: fullwidth where the spec demands it — a convention is something you follow when it matters, not something that has to feel good

## In Summary

Punctuation is pause, not calligraphy. Every `Shift` you save is one more left for text that genuinely needs English — a good trade.

---

*This very article is typeset per the rules above, punctuation included.*

## So What About Files You Hand to Other People?

You ask what I do when a file is for someone else? You know there's such a thing as find-and-replace, right?

```bash
# Halfwidth comma → fullwidth comma, halfwidth period → Chinese period; run before delivery
sed -i 's/,/，/g; s/\./。/g' draft.md
```

Write comfortably yourself, deliver compliant text — that's what regular expressions are for 🐶
