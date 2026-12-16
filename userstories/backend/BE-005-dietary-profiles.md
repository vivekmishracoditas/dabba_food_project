# BE-005 — Dietary profiles

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 19 of 94 |
| **Size** | M |
| **Depends on** | BE-003 |
| **Blocks** | BE-013 |
| **Requirements** | CUST-8, CUST-17 |
| **Decisions** | D-6, D-17 |

## Story
As **a subscriber with a peanut allergy**, I want my allergy recorded as a hard rule, so that I am never sent food that could hospitalise me.

## Why this exists
D-6 makes dietary declaration mandatory and enforced, which makes it a safety guarantee rather than a search filter. It carries liability and must be treated accordingly.

## Acceptance criteria
**AC1**
- **Given** a subscription box
- **When** its profile is set
- **Then** diet type, allergens and excluded ingredients are captured and mandatory

**AC2**
- **Given** a three-box subscription
- **When** profiles are set
- **Then** each box carries its own profile independently, per D-17

**AC3**
- **Given** a profile is edited after allocation
- **When** the change is saved
- **Then** existing orders keep their snapshot and a mismatch is raised to ops rather than silently re-cooking

## Technical notes
- Allergen list must be a controlled vocabulary, not free text, or matching cannot be reliable
- Jain and no-onion-no-garlic are diet types, distinct from allergens
- This data is health-adjacent; treat as sensitive per architecture.md §10.3

## Done when
- [ ] Profile model per box
- [ ] Controlled allergen vocabulary
- [ ] Snapshot-on-allocation behaviour
- [ ] Edit-after-allocation raises ops exception

## Not in this story
- Matching logic (BE-013)
