# APP-003 — Subscriber app — dietary profile per box

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 59 of 94 |
| **Size** | M |
| **Depends on** | APP-001, BE-005, DES-004 |
| **Blocks** | — |
| **Requirements** | CUST-8, CUST-17 |
| **Decisions** | D-6, D-17 |

## Story
As **a subscriber with a peanut allergy**, I want to record my allergy as a hard rule for my box, so that I am never sent food that could hospitalise me.

## Why this exists
D-6 makes this mandatory and enforced, which makes it a safety guarantee carrying real liability — not a preference picker.

## Acceptance criteria
**AC1**
- **Given** a box
- **When** its profile is set
- **Then** diet type, allergens and exclusions are captured and cannot be skipped

**AC2**
- **Given** a three-box subscription
- **When** profiles are set
- **Then** each box has its own, so one flatmate can be Jain and another not

**AC3**
- **Given** an allergy is declared
- **When** it is saved
- **Then** the consequence is explained plainly rather than buried in terms

## Technical notes
- Controlled vocabulary, not free text — matching depends on it
- Treat the weight of this screen as safety-critical; it should not feel like choosing a pizza topping
- Edits after allocation surface a warning per BE-005

## Done when
- [ ] Per-box profile capture
- [ ] Mandatory before activation
- [ ] Clear explanation of enforcement
- [ ] Edit path with warning

## Not in this story
- Matching logic (BE-013)
