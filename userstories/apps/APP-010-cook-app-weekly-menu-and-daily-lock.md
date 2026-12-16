# APP-010 — Cook app — weekly menu and daily lock

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 61 of 94 |
| **Size** | L |
| **Depends on** | APP-009, BE-011 |
| **Blocks** | — |
| **Requirements** | COOK-1, COOK-10, COOK-13 |
| **Decisions** | D-3 |

## Story
As **a cook**, I want to plan my week and confirm each day's food, so that customers know what is coming and I am not asked to change it late.

## Why this exists
D-3 — the weekly menu is a plan, the locked daily menu is what bills and what dietary matching runs against.

## Acceptance criteria
**AC1**
- **Given** a cook
- **When** they set the week's plan
- **Then** it saves as a plan and does not bill

**AC2**
- **Given** a cook 1 to 2 days before service
- **When** they lock the day's menu
- **Then** it becomes immutable and feeds the allocation run

**AC3**
- **Given** a cook who has not locked tomorrow's menu by the cut-off
- **When** time passes
- **Then** they are reminded, because an unlocked menu excludes them from allocation

## Technical notes
- Ingredient and allergen attestation is required for CUST-17 to mean anything — make it quick, not optional
- Reminder before the 22:00 cut-off is essential; a forgotten lock costs the cook a day's income
- Photography is undecided (readiness item 16)

## Done when
- [ ] Weekly plan entry
- [ ] Daily lock
- [ ] Allergen attestation capture
- [ ] Pre-cut-off reminder

## Not in this story
- Menu photos until the content decision is made
