# BE-011 — Menus — weekly plan, daily lock, allergen attestation

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 25 of 94 |
| **Size** | L |
| **Depends on** | BE-003, BE-005 |
| **Blocks** | BE-013 |
| **Requirements** | COOK-1, COOK-10, COOK-13, CUST-17 |
| **Decisions** | D-3, D-6 |

## Story
As **a cook**, I want to plan the week and confirm each day's menu before cooking, so that customers know what is coming and the system can match it to their diets.

## Why this exists
D-3 — cooks customise 1 to 2 days ahead. The locked menu is what bills and what the dietary matching runs against, so the lock is a real boundary.

## Acceptance criteria
**AC1**
- **Given** a weekly plan
- **When** the cook edits it
- **Then** it is a plan only and does not bill

**AC2**
- **Given** a daily menu 1 to 2 days before service
- **When** the cook locks it
- **Then** it becomes immutable and is what the allocation engine reads

**AC3**
- **Given** a locked menu
- **When** its items are inspected
- **Then** each carries attested ingredients and allergens, so CUST-17 matching can be trusted

## Technical notes
- Attestation is what makes the allergy guarantee enforceable — without it, matching is theatre
- Lock must happen before the 22:00 cut-off run for that date; alert cooks who have not locked
- Allergens drawn from the same controlled vocabulary as BE-005

## Done when
- [ ] Weekly plan and daily menu separated
- [ ] Lock implemented and immutable
- [ ] Ingredient and allergen attestation captured
- [ ] Unlocked-menu alerting in place

## Not in this story
- Menu photography (readiness item 16)
