# DES-007 — Cook app screens

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 1 |
| **Pick order** | 12 of 94 |
| **Size** | L |
| **Depends on** | DES-002, DES-003 |
| **Blocks** | APP-009 |
| **Requirements** | COOK-1, COOK-2, COOK-4, COOK-5, COOK-6, COOK-10, COOK-12, COOK-13 |
| **Decisions** | D-9, D-21 |

## Story
As **a home cook**, I want to set my menu and capacity, see tomorrow's count and know what I earned, so that I can run my business without phone calls.

## Why this exists
Two cooks were lost in the pilot to being pushed past capacity. The capacity screen is where that promise is kept or broken, so it has to be unmistakable.

## Acceptance criteria
**AC1**
- **Given** a cook setting capacity
- **When** they enter a number
- **Then** the app makes clear this is a ceiling that will never be exceeded

**AC2**
- **Given** a cook on the morning of service
- **When** they open the app
- **Then** tomorrow's confirmed count is the first thing they see, because they are about to go to market

**AC3**
- **Given** a cook who cannot cook today
- **When** they mark unavailable
- **Then** it takes two taps and confirms that customers will be reassigned

## Technical notes
- Blocked on DES-003 — the literacy model decides whether this is icon-led
- D-9 constrains COOK-4: cooks set prices but cannot change them mid-month. Present this honestly; Aniruddha promised cooks would not be controlled
- Earnings must show absorbed cancellations as an explicit line (architecture.md §4.6 Layer 2) even though no money moved

## Done when
- [ ] Menu and lock screens designed
- [ ] Capacity and unavailability designed
- [ ] Daily count and ready-marking designed
- [ ] Earnings statement designed including absorbed cancellations

## Not in this story
- Ingredient cost entry
