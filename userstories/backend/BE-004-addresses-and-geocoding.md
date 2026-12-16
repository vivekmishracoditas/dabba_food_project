# BE-004 — Addresses and geocoding

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 18 of 94 |
| **Size** | M |
| **Depends on** | BE-003 |
| **Blocks** | BE-012, BE-018 |
| **Requirements** | CUST-5, DEL-4, COOK-11 |
| **Decisions** | D-11, D-17 |

## Story
As **a subscriber**, I want my addresses stored with their delivery quirks, so that the rider knows where to go and what to do when they arrive.

## Why this exists
DEL-4 — some offices stop riders at reception. That is a property of the address, not something a rider should discover at the door.

## Acceptance criteria
**AC1**
- **Given** an address is saved
- **When** it is geocoded
- **Then** coordinates are stored and cached so radius checks do not call the map service repeatedly

**AC2**
- **Given** an office address
- **When** it is configured
- **Then** delivery type is TO_PERSON or TO_RECEPTION with access notes, and the rider app surfaces it before arrival

## Technical notes
- Cache geocoding results; the nightly run does thousands of radius checks
- Straight-line distance is adequate for radius filtering; road distance is needed only for route sequencing
- Address attaches to the box, not the subscription, following D-17

## Done when
- [ ] Address model with delivery type
- [ ] Geocoding with cache
- [ ] Radius helper implemented
- [ ] Per-box address supported

## Not in this story
- Route sequencing (BE-018)
