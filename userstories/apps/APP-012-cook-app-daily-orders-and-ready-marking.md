# APP-012 — Cook app — daily orders and ready marking

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 63 of 94 |
| **Size** | L |
| **Depends on** | APP-009, BE-018, BE-020 |
| **Blocks** | — |
| **Requirements** | COOK-10, DEL-6, MON-5 |
| **Decisions** | — |

## Story
As **a cook**, I want to see today's confirmed count and tell the system when food is ready, so that I cook the right amount and the rider comes at the right time.

## Why this exists
The READY timestamp is one of the three that makes fault attribution arithmetic instead of argument.

## Acceptance criteria
**AC1**
- **Given** the morning of service
- **When** the cook opens the app
- **Then** today's confirmed count is the first thing visible, because they are about to shop

**AC2**
- **Given** food is ready
- **When** the cook marks it
- **Then** the event is recorded with a timestamp and the rider is informed

**AC3**
- **Given** a box with a dietary requirement
- **When** the cook views the day
- **Then** the requirement is shown clearly against that box

## Technical notes
- Count first, everything else second — this is the screen's job
- READY marking must be one obvious action; a missed READY breaks attribution later
- Dietary flags per box must be unmissable, since the cook is the last line of defence

## Done when
- [ ] Daily count prominent
- [ ] READY marking
- [ ] Per-box dietary flags
- [ ] Offline tolerance for brief outages

## Not in this story
- Rider communication beyond the ready signal
