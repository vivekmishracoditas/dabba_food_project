# QA-009 — Literacy and accessibility testing with real users

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 6 |
| **Pick order** | 92 of 94 |
| **Size** | M |
| **Depends on** | APP-009, DES-003 |
| **Blocks** | — |
| **Requirements** | APP-2, APP-3 |
| **Decisions** | — |

## Story
As **a home cook with limited English**, I want to be tested with, not designed at, so that the app works for the people who will actually use it.

## Why this exists
Readiness item 7. The pilot lost cooks to friction. An app they cannot use is the same failure in a new form.

## Acceptance criteria
**AC1**
- **Given** a cook who has never seen the app
- **When** they are asked to complete the daily tasks
- **Then** they succeed without assistance

**AC2**
- **Given** a rider in motion with gloves or wet hands
- **When** they complete a delivery confirmation
- **Then** they can do it without precision tapping

**AC3**
- **Given** a user with low vision
- **When** they use the app
- **Then** contrast and text size are sufficient

## Technical notes
- Test with real cooks and riders, not team members pretending
- Measure task completion without help, not opinion — people are polite about software
- Do this early enough that findings can still change the design

## Done when
- [ ] Sessions run with real cooks and riders
- [ ] Task completion measured
- [ ] Findings fed back into design
- [ ] Re-tested after changes

## Not in this story
- Formal accessibility certification
