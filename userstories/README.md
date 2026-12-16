# Dabba — User Stories

94 stories across six tracks, in a single pick order.

Traces to `../requirements.md` (CUST / COOK / DEL / MON / OPS / APP / MKT),
`../decisions.md` (D-1..D-21) and `../architecture.md`.

**Pick in the order below.** Waves group work that can run in parallel; within a
wave the order is System → Design → Backend → Frontend → Apps → QA. Every story's
dependencies appear earlier in the list, verified automatically, so a team can
always take the next unclaimed row. See `BLOCKERS.md` for the open questions
that gate each wave.

## Tracks

| Folder | Track | Stories |
|---|---|---|
| `system/` | System | 10 |
| `design/` | Design | 10 |
| `backend/` | Backend | 33 |
| `frontend/` | Frontend | 10 |
| `apps/` | Apps | 20 |
| `qa/` | QA | 11 |

## Pick order

### Wave 0 — Foundations

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 1 | [SYS-001](system/SYS-001-repository-and-engineering-conventions.md) | Repository and engineering conventions | System | S | — |
| 2 | [SYS-002](system/SYS-002-local-development-environment-and-seed-data.md) | Local development environment and seed data | System | M | SYS-001 |
| 3 | [SYS-003](system/SYS-003-ci-pipeline.md) | CI pipeline | System | S | SYS-001 |
| 4 | [SYS-004](system/SYS-004-environments-and-secrets-management.md) | Environments and secrets management | System | M | SYS-001 |
| 5 | [SYS-005](system/SYS-005-database-provisioning-and-migration-tooling.md) | Database provisioning and migration tooling | System | M | SYS-004 |
| 6 | [DES-001](design/DES-001-screen-inventory-and-user-flows.md) | Screen inventory and user flows | Design | M | — |
| 7 | [DES-002](design/DES-002-design-system-tokens-and-component-library.md) | Design system, tokens and component library | Design | M | — |
| 8 | [DES-003](design/DES-003-localisation-and-literacy-interaction-model.md) | Localisation and literacy interaction model | Design | M | — |
| 9 | [QA-001](qa/QA-001-test-strategy-and-environments.md) | Test strategy and environments | QA | M | SYS-003 |

### Wave 1 — Core domain and ledger (Phase 0)

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 10 | [DES-004](design/DES-004-subscriber-app-onboarding-and-subscribe-flow.md) | Subscriber app — onboarding and subscribe flow | Design | L | DES-001, DES-002 |
| 11 | [DES-005](design/DES-005-subscriber-app-schedule-and-dietary-management.md) | Subscriber app — schedule and dietary management | Design | M | DES-001, DES-002 |
| 12 | [DES-007](design/DES-007-cook-app-screens.md) | Cook app screens | Design | L | DES-002, DES-003 |
| 13 | [DES-008](design/DES-008-rider-app-screens-including-offline-states.md) | Rider app screens including offline states | Design | L | DES-002, DES-003 |
| 14 | [DES-009](design/DES-009-ops-and-finance-console-screens.md) | Ops and finance console screens | Design | L | DES-001, DES-002 |
| 15 | [BE-001](backend/BE-001-money-primitives.md) | Money primitives | Backend | S | SYS-005 |
| 16 | [BE-002](backend/BE-002-ledger-core-accounts-journal-postings.md) | Ledger core — accounts, journal, postings | Backend | XL | BE-001, SYS-005 |
| 17 | [BE-003](backend/BE-003-identity-and-authentication.md) | Identity and authentication | Backend | M | SYS-002 |
| 18 | [BE-004](backend/BE-004-addresses-and-geocoding.md) | Addresses and geocoding | Backend | M | BE-003 |
| 19 | [BE-005](backend/BE-005-dietary-profiles.md) | Dietary profiles | Backend | M | BE-003 |
| 20 | [BE-006](backend/BE-006-subscriptions-and-subscription-boxes.md) | Subscriptions and subscription boxes | Backend | L | BE-003, BE-004, BE-005 |
| 21 | [BE-007](backend/BE-007-price-periods-and-versioning.md) | Price periods and versioning | Backend | M | BE-006 |
| 22 | [BE-008](backend/BE-008-service-calendar-and-working-days.md) | Service calendar and working days | Backend | S | SYS-002 |
| 23 | [BE-009](backend/BE-009-schedule-exceptions-skip-pause-redirect.md) | Schedule exceptions — skip, pause, redirect | Backend | L | BE-006, BE-008 |
| 24 | [BE-010](backend/BE-010-cook-capacity-and-unavailability.md) | Cook capacity and unavailability | Backend | M | BE-003 |
| 25 | [BE-011](backend/BE-011-menus-weekly-plan-daily-lock-allergen-attestation.md) | Menus — weekly plan, daily lock, allergen attestation | Backend | L | BE-003, BE-005 |
| 26 | [QA-002](qa/QA-002-ledger-invariant-and-property-tests.md) | Ledger invariant and property tests | QA | L | BE-002, QA-001 |

### Wave 2 — Fulfilment engine (Phase 0)

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 27 | [DES-006](design/DES-006-subscriber-app-wallet-billing-and-support.md) | Subscriber app — wallet, billing and support | Design | M | DES-001, DES-002 |
| 28 | [DES-010](design/DES-010-notification-empty-and-error-states.md) | Notification, empty and error states | Design | M | DES-002 |
| 29 | [BE-012](backend/BE-012-allocation-engine-core.md) | Allocation engine core | Backend | XL | BE-009, BE-010, BE-008 |
| 30 | [BE-013](backend/BE-013-allocation-constraints-dietary-and-geographic.md) | Allocation constraints — dietary and geographic | Backend | L | BE-012, BE-011, BE-005, BE-004 |
| 31 | [BE-014](backend/BE-014-allocation-objective-continuity-proximity-rating.md) | Allocation objective — continuity, proximity, rating | Backend | M | BE-012 |
| 32 | [BE-015](backend/BE-015-allocation-runs-determinism-and-ops-overrides.md) | Allocation runs, determinism and ops overrides | Backend | M | BE-012 |
| 33 | [BE-016](backend/BE-016-same-day-reallocation-on-cook-dropout.md) | Same-day reallocation on cook dropout | Backend | L | BE-012, BE-010 |
| 34 | [BE-017](backend/BE-017-unfulfilled-box-exceptions.md) | Unfulfilled box exceptions | Backend | M | BE-012, BE-010 |
| 35 | [BE-018](backend/BE-018-meal-order-lifecycle-and-state-machine.md) | Meal order lifecycle and state machine | Backend | L | BE-012, BE-006, BE-004 |
| 36 | [QA-003](qa/QA-003-allocation-engine-invariant-tests.md) | Allocation engine invariant tests | QA | L | BE-012, QA-001 |
| 37 | [QA-004](qa/QA-004-pilot-data-replay-harness.md) | Pilot data replay harness | QA | L | BE-012, BE-002 |

### Wave 3 — Access, gating and client shells

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 38 | [SYS-006](system/SYS-006-observability-logs-metrics-traces.md) | Observability — logs, metrics, traces | System | M | BE-018 |
| 39 | [SYS-009](system/SYS-009-deployment-pipeline-and-release-process.md) | Deployment pipeline and release process | System | M | SYS-003, SYS-004 |
| 40 | [SYS-010](system/SYS-010-mobile-build-and-distribution-pipeline.md) | Mobile build and distribution pipeline | System | M | SYS-003 |
| 41 | [BE-021](backend/BE-021-capacity-headroom-signup-gating-and-waitlist.md) | Capacity headroom, signup gating and waitlist | Backend | L | BE-010, BE-006 |
| 42 | [FE-001](frontend/FE-001-console-shell-authentication-and-navigation.md) | Console shell, authentication and navigation | Frontend | M | DES-009, BE-003 |
| 43 | [FE-002](frontend/FE-002-daily-fulfilment-board.md) | Daily fulfilment board | Frontend | L | FE-001, BE-015 |
| 44 | [FE-003](frontend/FE-003-exception-queue-and-resolution.md) | Exception queue and resolution | Frontend | L | FE-001, BE-017 |
| 45 | [FE-004](frontend/FE-004-cook-dropout-handling-and-manual-override.md) | Cook dropout handling and manual override | Frontend | M | FE-003, BE-016, BE-015 |
| 46 | [APP-001](apps/APP-001-subscriber-app-shell-authentication-phone-verification.md) | Subscriber app — shell, authentication, phone verification | Apps | M | SYS-010, BE-003, DES-002 |
| 47 | [APP-009](apps/APP-009-cook-app-shell-and-authentication.md) | Cook app — shell and authentication | Apps | M | SYS-010, BE-003, DES-007, DES-003 |
| 48 | [APP-014](apps/APP-014-rider-app-shell-authentication-and-offline-bootstrap.md) | Rider app — shell, authentication and offline bootstrap | Apps | L | SYS-010, BE-003, DES-008 |

### Wave 4 — Client features, delivery and payment

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 49 | [BE-019](backend/BE-019-route-building.md) | Route building | Backend | L | BE-018, BE-004 |
| 50 | [BE-020](backend/BE-020-handoff-event-ingestion.md) | Handoff event ingestion | Backend | XL | BE-018 |
| 51 | [BE-023](backend/BE-023-upi-collection-mandates-and-webhooks.md) | UPI collection, mandates and webhooks | Backend | XL | BE-002, SYS-004 |
| 52 | [BE-031](backend/BE-031-tiffin-box-tracking.md) | Tiffin box tracking | Backend | M | BE-020 |
| 53 | [BE-032](backend/BE-032-notifications-service.md) | Notifications service | Backend | L | BE-018 |
| 54 | [BE-033](backend/BE-033-proof-upload-channel.md) | Proof upload channel | Backend | M | BE-020 |
| 55 | [FE-005](frontend/FE-005-cook-onboarding-and-management.md) | Cook onboarding and management | Frontend | L | FE-001, BE-010 |
| 56 | [FE-006](frontend/FE-006-customer-and-subscription-management.md) | Customer and subscription management | Frontend | L | FE-001, BE-006 |
| 57 | [FE-010](frontend/FE-010-waitlist-management.md) | Waitlist management | Frontend | M | FE-001, BE-021 |
| 58 | [APP-002](apps/APP-002-subscriber-app-discovery-and-subscribe.md) | Subscriber app — discovery and subscribe | Apps | XL | APP-001, DES-004, BE-021, BE-023 |
| 59 | [APP-003](apps/APP-003-subscriber-app-dietary-profile-per-box.md) | Subscriber app — dietary profile per box | Apps | M | APP-001, BE-005, DES-004 |
| 60 | [APP-004](apps/APP-004-subscriber-app-skip-pause-and-redirect.md) | Subscriber app — skip, pause and redirect | Apps | L | APP-001, BE-009, DES-005 |
| 61 | [APP-010](apps/APP-010-cook-app-weekly-menu-and-daily-lock.md) | Cook app — weekly menu and daily lock | Apps | L | APP-009, BE-011 |
| 62 | [APP-011](apps/APP-011-cook-app-capacity-and-unavailability.md) | Cook app — capacity and unavailability | Apps | M | APP-009, BE-010 |
| 63 | [APP-012](apps/APP-012-cook-app-daily-orders-and-ready-marking.md) | Cook app — daily orders and ready marking | Apps | L | APP-009, BE-018, BE-020 |
| 64 | [APP-015](apps/APP-015-rider-app-route-and-stop-view.md) | Rider app — route and stop view | Apps | L | APP-014, BE-019 |
| 65 | [APP-016](apps/APP-016-rider-app-pickup-scanning.md) | Rider app — pickup scanning | Apps | M | APP-014, BE-020, BE-031 |
| 66 | [APP-017](apps/APP-017-rider-app-delivery-confirmation-and-reception-handoff.md) | Rider app — delivery confirmation and reception handoff | Apps | L | APP-014, BE-020, BE-033 |
| 67 | [APP-019](apps/APP-019-rider-app-offline-queue-and-sync-status.md) | Rider app — offline queue and sync status | Apps | L | APP-014, BE-020 |
| 68 | [QA-005](qa/QA-005-offline-and-network-chaos-harness.md) | Offline and network chaos harness | QA | L | BE-020, APP-019 |

### Wave 5 — Money, payouts and marketplace

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 69 | [BE-022](backend/BE-022-delivered-meal-posting-commission-and-gst.md) | Delivered-meal posting, commission and GST | Backend | L | BE-002, BE-018, BE-007, BE-006 |
| 70 | [BE-024](backend/BE-024-cash-collection-and-rider-float-settlement.md) | Cash collection and rider float settlement | Backend | L | BE-002, BE-020 |
| 71 | [BE-025](backend/BE-025-weekly-cook-payout-run.md) | Weekly cook payout run | Backend | L | BE-022 |
| 72 | [BE-028](backend/BE-028-refunds-and-subscription-cancellation.md) | Refunds and subscription cancellation | Backend | M | BE-023, BE-006 |
| 73 | [BE-029](backend/BE-029-surplus-box-marketplace.md) | Surplus box marketplace | Backend | XL | BE-018, BE-021, BE-019 |
| 74 | [APP-005](apps/APP-005-subscriber-app-wallet-and-billing-history.md) | Subscriber app — wallet and billing history | Apps | M | APP-001, BE-022, DES-006 |
| 75 | [APP-007](apps/APP-007-subscriber-app-renewal-and-price-change-notice.md) | Subscriber app — renewal and price-change notice | Apps | M | APP-001, BE-007, BE-032 |
| 76 | [APP-013](apps/APP-013-cook-app-earnings-and-statement.md) | Cook app — earnings and statement | Apps | M | APP-009, BE-025 |
| 77 | [APP-018](apps/APP-018-rider-app-box-collection.md) | Rider app — box collection | Apps | M | APP-014, BE-031 |
| 78 | [APP-020](apps/APP-020-rider-app-cash-collection.md) | Rider app — cash collection | Apps | M | APP-014, BE-024 |
| 79 | [QA-006](qa/QA-006-end-to-end-daily-cycle-test.md) | End-to-end daily cycle test | QA | L | BE-022, BE-020, BE-019 |

### Wave 6 — Compensation, cancellations and finance console

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 80 | [SYS-007](system/SYS-007-alerting-for-the-22-00-13-00-critical-window.md) | Alerting for the 22:00–13:00 critical window | System | S | SYS-006 |
| 81 | [SYS-008](system/SYS-008-backup-restore-and-data-retention.md) | Backup, restore and data retention | System | S | SYS-005 |
| 82 | [BE-026](backend/BE-026-late-cancellation-waterfall-and-absorbed-cancellations.md) | Late-cancellation waterfall and absorbed cancellations | Backend | XL | BE-002, BE-009, BE-018, BE-029 |
| 83 | [BE-027](backend/BE-027-compensation-credits-and-fault-attribution.md) | Compensation credits and fault attribution | Backend | L | BE-002, BE-020 |
| 84 | [BE-030](backend/BE-030-reconciliation-and-trial-balance-reporting.md) | Reconciliation and trial balance reporting | Backend | L | BE-022, BE-024, BE-026 |
| 85 | [FE-007](frontend/FE-007-complaint-queue-and-compensation.md) | Complaint queue and compensation | Frontend | L | FE-001, BE-027 |
| 86 | [FE-008](frontend/FE-008-finance-trial-balance-and-drill-down.md) | Finance — trial balance and drill-down | Frontend | XL | FE-001, BE-030 |
| 87 | [FE-009](frontend/FE-009-finance-payout-runs-and-cash-settlement.md) | Finance — payout runs and cash settlement | Frontend | L | FE-001, BE-025, BE-024 |
| 88 | [APP-006](apps/APP-006-subscriber-app-complaints-and-compensation.md) | Subscriber app — complaints and compensation | Apps | M | APP-001, BE-027, DES-006 |
| 89 | [APP-008](apps/APP-008-subscriber-app-waitlist-and-one-off-surplus-box.md) | Subscriber app — waitlist and one-off surplus box | Apps | L | APP-001, BE-021, BE-029 |
| 90 | [QA-007](qa/QA-007-money-reconciliation-test-suite.md) | Money reconciliation test suite | QA | L | BE-030, QA-002 |
| 91 | [QA-008](qa/QA-008-device-matrix-testing.md) | Device matrix testing | QA | M | SYS-010, APP-014 |
| 92 | [QA-009](qa/QA-009-literacy-and-accessibility-testing-with-real-users.md) | Literacy and accessibility testing with real users | QA | M | APP-009, DES-003 |

### Wave 7 — Hardening and launch readiness

| # | ID | Story | Track | Size | Depends on |
|---|---|---|---|---|---|
| 93 | [QA-010](qa/QA-010-load-and-soak-testing-at-target-scale.md) | Load and soak testing at target scale | QA | M | QA-006 |
| 94 | [QA-011](qa/QA-011-user-acceptance-testing-with-cooks-riders-and-ops.md) | User acceptance testing with cooks, riders and ops | QA | L | QA-009, QA-006, FE-002 |

## Story format

Each story carries: track, wave, pick order, size, dependencies, the requirement
and decision ids it implements, the story in actor / action / value form, why it
exists, Given-When-Then acceptance criteria, technical notes, a done-when
checklist, and an explicit out-of-scope list.

Sizes are relative — S, M, L, XL — not estimates in days. Nobody has given a
timeline yet (readiness item 7).
