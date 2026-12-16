# APP-006 — Subscriber app — complaints and compensation

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 6 |
| **Pick order** | 88 of 94 |
| **Size** | M |
| **Depends on** | APP-001, BE-027, DES-006 |
| **Blocks** | — |
| **Requirements** | CUST-10, CUST-14, CUST-20 |
| **Decisions** | D-7 |

## Story
As **a subscriber whose lunch never came**, I want to report it easily and know what I get, so that a failure is handled rather than ignored.

## Why this exists
CUST-14 was a gap — D-7 compensation had no trigger. Without this screen the remedy is unreachable.

## Acceptance criteria
**AC1**
- **Given** a meal that was late, wrong or absent
- **When** the subscriber reports it
- **Then** a complaint is raised against that specific meal order

**AC2**
- **Given** a complaint is approved
- **When** the remedy is applied
- **Then** a complimentary box credit appears in the wallet

**AC3**
- **Given** a complaint
- **When** it is submitted
- **Then** the customer can see its status rather than wondering

## Technical notes
- Pre-fill from the meal order so the customer is not interrogated about what we already know
- Setting expectations matters — say what the remedy is up front
- Intake channel undecided (readiness item 14); in-app is the baseline

## Done when
- [ ] Complaint submission
- [ ] Status tracking
- [ ] Credit visible on approval
- [ ] Pre-filled context

## Not in this story
- Ops resolution (FE-007)
