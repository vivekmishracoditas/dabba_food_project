# APP-014 — Rider app — shell, authentication and offline bootstrap

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 3 |
| **Pick order** | 48 of 94 |
| **Size** | L |
| **Depends on** | SYS-010, BE-003, DES-008 |
| **Blocks** | APP-015 |
| **Requirements** | DEL-5 |
| **Decisions** | — |

## Story
As **a rider**, I want the app to work before I leave and keep working underground, so that I am never stuck because of signal.

## Why this exists
architecture.md §5 — offline is the default state to design for, not an error state.

## Acceptance criteria
**AC1**
- **Given** a rider before starting
- **When** they open the app
- **Then** the day's route and orders download and are stored locally

**AC2**
- **Given** a rider with no network
- **When** they use the app
- **Then** every screen works from local data with no spinner and no hang

**AC3**
- **Given** a rider whose session would expire mid-shift
- **When** the shift continues
- **Then** they are not signed out while deliveries remain

## Technical notes
- Local SQLite holds the day; the network is an optimisation, never a dependency
- No blocking spinners anywhere in this app — that is today's failure
- Bootstrap must warn if the route has not downloaded before the rider leaves

## Done when
- [ ] Local storage and bootstrap
- [ ] Full offline navigation
- [ ] No blocking network calls
- [ ] Session survives a shift

## Not in this story
- Sync engine detail (APP-019)
