# APP-001 — Subscriber app — shell, authentication, phone verification

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 3 |
| **Pick order** | 46 of 94 |
| **Size** | M |
| **Depends on** | SYS-010, BE-003, DES-002 |
| **Blocks** | APP-002 |
| **Requirements** | CUST-2, MON-6 |
| **Decisions** | — |

## Story
As **a new customer**, I want to sign in with my phone number, so that getting started takes seconds and my account is mine.

## Why this exists
Phone identity also underpins MON-6 — the pilot's free-trial abuse was identity abuse.

## Acceptance criteria
**AC1**
- **Given** a new user
- **When** they enter their phone number
- **Then** they receive an OTP and are signed in

**AC2**
- **Given** the same phone number
- **When** a second account is attempted
- **Then** it is refused, supporting trial-abuse prevention

## Technical notes
- Phone-based identity suits the market and the dedupe need
- Session persists; nobody should re-authenticate daily
- Keep the shell thin — navigation and auth only

## Done when
- [ ] Shell and navigation
- [ ] OTP signup and login
- [ ] Session persistence
- [ ] Duplicate number refused

## Not in this story
- Free trial logic (blocked on readiness item 11)
