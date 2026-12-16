# DES-001 — Screen inventory and user flows

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 0 |
| **Pick order** | 6 of 94 |
| **Size** | M |
| **Depends on** | — |
| **Blocks** | DES-004, DES-005, DES-006, DES-007, DES-008, DES-009 |
| **Requirements** | APP-1, APP-2, APP-3, APP-4, APP-5 |
| **Decisions** | — |

## Story
As **the delivery team**, I want a complete list of every screen in all four apps and the flows connecting them, so that scope is visible up front instead of discovered halfway through the build.

## Why this exists
Four apps were asked for in the discovery call and nobody has listed what is in them. The inventory is what turns 'an app for cooks' into something estimable.

## Acceptance criteria
**AC1**
- **Given** the requirements and architecture documents
- **When** the inventory is produced
- **Then** every CUST, COOK, DEL and OPS requirement maps to at least one screen, and every screen maps back to a requirement

**AC2**
- **Given** a requirement with no screen
- **When** the inventory is reviewed
- **Then** it is flagged as either out of scope or a gap, never silently dropped

## Technical notes
- Trace both ways — requirement to screen and screen to requirement. An untraced screen is scope nobody asked for
- The ops console has no language or literacy constraint, so it can be designed before readiness items 6 and 7 are answered
- Flag screens that depend on the unresolved choice-or-assignment question (readiness item 10)

## Done when
- [ ] Screen list per app
- [ ] Flow diagrams for the main journeys
- [ ] Two-way traceability table complete
- [ ] Screens blocked by open decisions marked

## Not in this story
- Visual design (DES-002)
- Any screen's detailed layout
