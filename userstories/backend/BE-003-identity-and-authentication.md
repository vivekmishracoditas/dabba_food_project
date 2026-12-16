# BE-003 — Identity and authentication

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 17 of 94 |
| **Size** | M |
| **Depends on** | SYS-002 |
| **Blocks** | BE-006, APP-001, APP-009, APP-014, FE-001 |
| **Requirements** | COOK-9, MON-6 |
| **Decisions** | — |

## Story
As **every user**, I want to sign in as myself and see only what my role allows, so that customer data is protected and cooks cannot see each other's business.

## Why this exists
Four client types with very different permissions. Also the foundation for MON-6 — free trial abuse was identity abuse.

## Acceptance criteria
**AC1**
- **Given** a phone number
- **When** a customer signs up
- **Then** identity is verified by OTP and the number is unique across customers

**AC2**
- **Given** a cook signed in
- **When** they request data
- **Then** they see only their own orders, earnings and customers' first names — never another cook's business

**AC3**
- **Given** a rider signed in
- **When** they request a customer's details
- **Then** they see only the drop address and contact for deliveries assigned to them today

## Technical notes
- Phone-based identity suits the market and supports MON-6 dedupe
- Role-based access enforced server side; never trust a client claim
- PII minimisation per architecture.md §10.3 — cooks see first name and dietary flags only

## Done when
- [ ] OTP signup and login working
- [ ] Roles and permissions enforced
- [ ] PII scoping verified by test
- [ ] Session handling implemented

## Not in this story
- Free trial dedupe rules (blocked on readiness item 11)
