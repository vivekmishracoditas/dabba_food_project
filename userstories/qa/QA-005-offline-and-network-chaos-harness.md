# QA-005 — Offline and network chaos harness

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 4 |
| **Pick order** | 68 of 94 |
| **Size** | L |
| **Depends on** | BE-020, APP-019 |
| **Blocks** | — |
| **Requirements** | DEL-5 |
| **Decisions** | — |

## Story
As **a rider**, I want proof the app survives the basement, so that no delivery is ever lost or duplicated by bad signal.

## Why this exists
This is the failure described in the discovery call. It must be tested deliberately, because it will not appear in a normal test environment with good connectivity.

## Acceptance criteria
**AC1**
- **Given** a rider session with the network disabled mid-action
- **When** the action completes
- **Then** it is recorded locally and the UI never hangs

**AC2**
- **Given** a queue of events synced during an interrupted connection
- **When** sync retries
- **Then** every event is applied exactly once

**AC3**
- **Given** a device clock set wrong
- **When** events sync
- **Then** the skew is detected and flagged rather than silently trusted

## Technical notes
- Simulate the real conditions: total loss, high latency, packet loss, and connection dropping mid-request
- Mid-request failure is the dangerous case — the server may have applied it while the client does not know
- Include clock skew, since those timestamps decide who pays

## Done when
- [ ] Chaos harness built
- [ ] Total-loss scenario passing
- [ ] Mid-request failure safe
- [ ] Duplicate-free under retry
- [ ] Skew detection verified

## Not in this story
- Production monitoring
