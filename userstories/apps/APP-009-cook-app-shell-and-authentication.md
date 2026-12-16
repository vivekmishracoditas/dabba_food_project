# APP-009 — Cook app — shell and authentication

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 3 |
| **Pick order** | 47 of 94 |
| **Size** | M |
| **Depends on** | SYS-010, BE-003, DES-007, DES-003 |
| **Blocks** | APP-010 |
| **Requirements** | COOK-9, APP-2 |
| **Decisions** | — |

## Story
As **a home cook**, I want to open the app and be in, without fuss, so that the technology is not the hard part of my day.

## Why this exists
Rahul described cooks as aunties and retired people. If signing in is hard, nothing else in this app matters.

## Acceptance criteria
**AC1**
- **Given** a cook
- **When** they open the app
- **Then** they are already signed in, or signing in takes one step

**AC2**
- **Given** a cook with limited English
- **When** they navigate
- **Then** they can reach every main area using icons and numbers

## Technical notes
- BLOCKED on DES-003 — the literacy model decides whether this app is icon-led
- Long-lived sessions; re-authentication is a barrier for this audience
- Large touch targets and high contrast; many users are older

## Done when
- [ ] Shell and navigation
- [ ] Low-friction auth
- [ ] Literacy model applied
- [ ] Validated with a real cook

## Not in this story
- Cook self-serve onboarding (FE-005 covers ops-led)
