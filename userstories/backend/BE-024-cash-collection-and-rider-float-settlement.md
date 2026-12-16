# BE-024 — Cash collection and rider float settlement

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 5 |
| **Pick order** | 70 of 94 |
| **Size** | L |
| **Depends on** | BE-002, BE-020 |
| **Blocks** | BE-030, FE-009 |
| **Requirements** | MON-12 |
| **Decisions** | D-19 |

## Story
As **Shatakshi**, I want every rupee of cash tracked from the customer's hand to the bank, so that cash stops being the thing that breaks the month-end tally.

## Why this exists
architecture.md §4.5 — cash is the main risk to reconciliation. D-19 limits it to one-off boxes, which bounds the exposure.

## Acceptance criteria
**AC1**
- **Given** a rider collects cash for a one-off box
- **When** the event syncs
- **Then** cash-in-transit for that rider is debited and the sale posted

**AC2**
- **Given** end of day
- **When** each rider's cash-in-transit is checked
- **Then** a non-zero balance raises a same-day ops exception rather than waiting for month end

**AC3**
- **Given** a rider deposits cash
- **When** the deposit is recorded
- **Then** cash-in-transit clears to zero and bank is debited

## Technical notes
- One cash-in-transit account per rider — aggregate accounts hide exactly the problem we are solving
- Daily settlement is the control; nightly non-zero balance is the alarm
- Cash is restricted to one-off boxes per D-19; monthly advances are UPI only

## Done when
- [ ] Cash collection posting
- [ ] Per-rider float accounts
- [ ] Daily settlement check
- [ ] Non-zero overnight raises exception

## Not in this story
- Console view (FE-009)
