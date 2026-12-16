# BE-020 — Handoff event ingestion

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 50 of 94 |
| **Size** | XL |
| **Depends on** | BE-018 |
| **Blocks** | BE-027, BE-031, APP-017, APP-018 |
| **Requirements** | DEL-5, DEL-6, MON-5 |
| **Decisions** | — |

## Story
As **a rider**, I want my actions recorded exactly once however many times my phone retries, so that I never lose a delivery or record one twice.

## Why this exists
architecture.md §5 — the basement problem. Today the app hangs and the rider cannot tell whether a delivery was recorded.

## Acceptance criteria
**AC1**
- **Given** a batch of events with client-generated idempotency keys
- **When** it is submitted twice
- **Then** each event is applied exactly once and the second call is a harmless no-op

**AC2**
- **Given** an event
- **When** it is stored
- **Then** both occurred_at from the device and recorded_at from the server are kept

**AC3**
- **Given** events arriving out of order
- **When** they are ingested
- **Then** the server orders them by occurred_at and rejects impossible sequences as exceptions, never crashing

## Technical notes
- INSERT ... ON CONFLICT DO NOTHING on the idempotency key — replays must be free
- Accept batches; a rider leaving the basement will sync many events at once
- Device clock skew detection: implausible timestamps are flagged to ops, not silently trusted. These timestamps decide who pays, so they are worth gaming
- READY, PICKED_UP, DELIVERED, FAILED and BOX_COLLECTED event types

## Done when
- [ ] Idempotent batch ingestion
- [ ] Dual timestamps stored
- [ ] Out-of-order handling
- [ ] Skew detection and flagging
- [ ] Replay-safety proven by test

## Not in this story
- Proof file upload (BE-033)
