# DES-003 — Localisation and literacy interaction model

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 0 |
| **Pick order** | 8 of 94 |
| **Size** | M |
| **Depends on** | — |
| **Blocks** | DES-007, DES-008 |
| **Requirements** | APP-2, APP-3 |
| **Decisions** | — |

## Story
As **a home cook with limited English**, I want an app I can use without reading much, so that cooks and riders can actually operate the system we hand them.

## Why this exists
Rahul described cooks as aunties and retired people. Readiness items 6 and 7 — if the cook app must be icon-led and nearly text-free, that is a different app, not a theme. Designing in English and translating later means reflowing every screen.

## Acceptance criteria
**AC1**
- **Given** a cook who reads little English
- **When** they complete the core daily task
- **Then** they can do it using icons, numbers and colour, without reading a sentence

**AC2**
- **Given** the chosen language
- **When** any screen is rendered
- **Then** text fits without truncation at the longest supported translation

## Technical notes
- Decide icon-led vs text-led before any cook or rider screen is drawn
- Numbers and currency are near-universal — lean on them for counts and earnings
- Consider voice prompts for confirmation actions in the cook app
- This story is blocked until the operating city and language are confirmed

## Done when
- [ ] Language set agreed
- [ ] Literacy model decided and documented
- [ ] Pseudo-localisation test passes on the component library
- [ ] Validated with at least two real cooks

## Not in this story
- Translation of final copy
