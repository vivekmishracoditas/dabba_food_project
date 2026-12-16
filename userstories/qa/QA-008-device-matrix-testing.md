# QA-008 — Device matrix testing

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 6 |
| **Pick order** | 91 of 94 |
| **Size** | M |
| **Depends on** | SYS-010, APP-014 |
| **Blocks** | — |
| **Requirements** | APP-2, APP-3, DEL-5 |
| **Decisions** | — |

## Story
As **a cook or rider**, I want the app to work on the phone I actually own, so that nobody is excluded by their handset.

## Why this exists
Readiness item 8 — device reality is unconfirmed. Cooks and riders will not be using flagship phones.

## Acceptance criteria
**AC1**
- **Given** the agreed minimum Android version and a low-end device
- **When** each app is installed
- **Then** it runs acceptably, including the rider app's local storage

**AC2**
- **Given** a low-memory device
- **When** the rider app runs a full day
- **Then** it does not lose queued events to being killed in the background

**AC3**
- **Given** a small screen
- **When** the cook app is used
- **Then** nothing is truncated or unreachable

## Technical notes
- Background-kill behaviour is the critical rider risk — a killed app must not lose its outbox
- Test on real low-end hardware, not only emulators
- Device list needs confirming with the actual cook and rider cohort

## Done when
- [ ] Device matrix agreed
- [ ] Apps verified on the matrix
- [ ] Background-kill queue survival proven
- [ ] Small-screen layout verified

## Not in this story
- iOS until a decision is made
