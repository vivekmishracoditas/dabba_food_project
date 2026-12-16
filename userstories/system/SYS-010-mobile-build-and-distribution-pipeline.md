# SYS-010 — Mobile build and distribution pipeline

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 3 |
| **Pick order** | 40 of 94 |
| **Size** | M |
| **Depends on** | SYS-003 |
| **Blocks** | APP-001, APP-009, APP-014 |
| **Requirements** | APP-1, APP-2, APP-3 |
| **Decisions** | — |

## Story
As **the team**, I want signed builds of all three apps distributed to testers and then to stores, so that cooks and riders can actually install what we build.

## Why this exists
Readiness item 8 — device reality is unconfirmed. Distribution to real cook and rider handsets is also how QA-008 and QA-012 happen.

## Acceptance criteria
**AC1**
- **Given** a merge to main
- **When** the pipeline runs
- **Then** signed builds of subscriber, cook and rider apps are produced and distributed to the tester group

**AC2**
- **Given** a tester installs a build on a low-end Android device
- **When** they open it
- **Then** it runs on the agreed minimum Android version

## Technical notes
- Android first (architecture.md §11), pending readiness item 8
- Over-the-air update capability matters most for the rider app, where a bad build strands deliveries
- Keep build numbers traceable to a commit for incident analysis

## Done when
- [ ] Signed builds automated for all three apps
- [ ] Tester distribution working
- [ ] Minimum device target agreed and verified

## Not in this story
- Store listing content and screenshots
