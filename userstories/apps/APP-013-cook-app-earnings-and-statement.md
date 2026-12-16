# APP-013 — Cook app — earnings and statement

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 5 |
| **Pick order** | 76 of 94 |
| **Size** | M |
| **Depends on** | APP-009, BE-025 |
| **Blocks** | — |
| **Requirements** | COOK-5, MON-3 |
| **Decisions** | D-2, D-16 |

## Story
As **a cook**, I want to see exactly what I earned and why, so that I never wonder where my money went.

## Why this exists
architecture.md §4.6 Layer 2 — absorbed cancellations must appear as an explicit line even though no money moved, or the cook feels a loss they cannot see.

## Acceptance criteria
**AC1**
- **Given** a weekly payout
- **When** the cook opens earnings
- **Then** every line traces to a meal, a deduction or an absorbed cancellation

**AC2**
- **Given** cancellations absorbed this month
- **When** the cook checks
- **Then** they are shown with an estimated value, even though nothing was posted

**AC3**
- **Given** a deduction for a fault-attributed failure
- **When** the cook views it
- **Then** the reason is stated, not merely the amount

## Technical notes
- This screen is cook-retention infrastructure. An unexplained deduction is how the pilot lost cooks
- Absorbed cancellations shown per architecture.md §4.6.2 Layer 2 — mandatory regardless of whether Layer 3 is approved
- Keep numbers large and plain

## Done when
- [ ] Weekly earnings view
- [ ] Line-by-line traceability
- [ ] Absorbed cancellations shown
- [ ] Deduction reasons stated

## Not in this story
- Tax documentation
