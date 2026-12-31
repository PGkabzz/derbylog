# ADR-0008: Use shadcn/ui for the hard screen parts

Status: Accepted\
Date: 2026-12-31

(ADR-0007 is kept for live scores.)

## Context

Every screen needs shared parts, such as buttons, tabs and a panel that slides up.

- I am one developer, so I can't build and test every part myself.
- Some parts are hard to do well. They must also work with a keyboard and a screen reader.
- DerbyLog has its own design, so the parts must be easy to change.
- Colours, fonts and corners must live in one place.

## Decision

I will use **shadcn/ui**, the version built on Radix, but only for the hard parts: button, slide-up panel, filter boxes, tabs, switch and messages.

shadcn/ui copies the code of a part into `src/components/ui/`, so the code is mine to read and change. The parts use our colour names from `src/app/globals.css`.

I will build the parts that make DerbyLog special myself: the school header, fixture cards, the fixtures table and the bottom menu.

## Options I looked at

| Option | Good | Bad | Result |
| --- | --- | --- | --- |
| shadcn/ui | The code is mine, works with Tailwind, handles keyboard and screen readers | I must update the copied code myself | Chosen |
| A normal library such as MUI | Many ready parts | Has its own look, which is hard to change | No |
| Build everything myself | Full control | Slow, and easy to forget keyboard and screen reader support | Only for our own special parts |

## Consequences

**Good**

- Hard parts work from the first day.
- One change in `globals.css` changes every part.

**Bad**

- The copied code does not update by itself. I must read each part when I add it.
- It adds a few packages to the project.
- It is easy to add parts we don't need. I add a part only when a screen uses it.
