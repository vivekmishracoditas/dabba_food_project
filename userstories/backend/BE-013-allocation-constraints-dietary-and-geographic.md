# BE-013 — Allocation constraints — dietary and geographic

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 30 of 94 |
| **Size** | L |
| **Depends on** | BE-012, BE-011, BE-005, BE-004 |
| **Blocks** | — |
| **Requirements** | CUST-17, COOK-11, COOK-13 |
| **Decisions** | D-6, D-11 |

## Story
As **a subscriber with an allergy**, I want never to be matched to a cook whose menu contains my allergen, so that the dietary guarantee is enforced by the system, not by someone remembering.

## Why this exists
D-6 makes diet mandatory and enforced, which makes it a safety guarantee. A peanut mismatch is a hospitalisation, not an inconvenience.

## Acceptance criteria
**AC1**
- **Given** a box declaring a peanut allergy and a cook whose locked menu contains peanut
- **When** allocation runs
- **Then** that pairing is impossible — the arc does not exist in the graph

**AC2**
- **Given** a Jain box
- **When** allocation runs
- **Then** only cooks whose locked menu satisfies no-onion-no-garlic are eligible

**AC3**
- **Given** a box whose address is outside a cook's radius
- **When** allocation runs
- **Then** that cook is not eligible for it

## Technical notes
- Implement as arc elimination, not post-filtering — an impossible pairing should not be representable
- Depends on attested allergens from BE-011; without attestation this check is theatre
- Radius uses cached straight-line distance from BE-004

## Done when
- [ ] Dietary exclusion implemented as arc elimination
- [ ] Radius filter implemented
- [ ] Test proves no allergen violation is reachable
- [ ] Missing attestation excludes the cook rather than assuming safe

## Not in this story
- Objective weighting (BE-014)
