# DES-002 — Design system, tokens and component library

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 0 |
| **Pick order** | 7 of 94 |
| **Size** | M |
| **Depends on** | — |
| **Blocks** | DES-004, DES-007, DES-008, DES-009 |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **a designer or developer**, I want shared tokens and components across all four clients, so that four apps look like one product and are built from the same parts.

## Why this exists
Brand assets were never discussed (readiness item 9), though a poster already exists carrying the guarantee — something exists to work from.

## Acceptance criteria
**AC1**
- **Given** a new screen is designed
- **When** it uses the system
- **Then** colour, type, spacing and components come from tokens rather than ad-hoc values

**AC2**
- **Given** the cook app and subscriber app side by side
- **When** a user looks at them
- **Then** they read as the same product despite different interaction models

## Technical notes
- Type scale must survive the localisation decision — Devanagari needs more vertical space than Latin at the same point size
- Touch targets sized for outdoor one-handed use; riders use this in traffic
- Define colour semantically (success, warning, danger) so the cook app can lean on colour where it cannot lean on text

## Done when
- [ ] Tokens defined
- [ ] Core components built
- [ ] Light and dark decided
- [ ] Documented for developers

## Not in this story
- Per-app screen designs
