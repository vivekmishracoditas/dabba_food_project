# APP-011 — Cook app — capacity and unavailability

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 62 of 94 |
| **Size** | M |
| **Depends on** | APP-009, BE-010 |
| **Blocks** | — |
| **Requirements** | COOK-2, COOK-3, COOK-6 |
| **Decisions** | D-21 |

## Story
As **a cook**, I want to say how many meals I can make, and to be believed, so that I am never pushed past what I can cook.

## Why this exists
This is the screen that keeps the promise that cost the pilot two cooks. It must say so unmistakably.

## Acceptance criteria
**AC1**
- **Given** a cook setting capacity
- **When** they enter a number
- **Then** the app states plainly that this is a ceiling that will never be exceeded

**AC2**
- **Given** a cook who cannot cook today
- **When** they mark unavailable
- **Then** it takes two taps and confirms their customers will be reassigned

**AC3**
- **Given** a cook who marked unavailable
- **When** they check
- **Then** they are not penalised in a way that discourages honesty

## Technical notes
- The wording here is a product decision as much as a UI one — cooks must believe the ceiling
- Marking unavailable must be easy. A cook who hides illness because the app makes it hard is a worse outcome
- Show the 80% reserve concept simply, or not at all — do not confuse the cook with platform mechanics

## Done when
- [ ] Capacity declaration
- [ ] Unavailability in two taps
- [ ] Reassurance wording reviewed with real cooks
- [ ] No punitive framing

## Not in this story
- Capacity forecasting (Phase 2)
