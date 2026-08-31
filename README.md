# ReadMorrow

> A plan for the pages ahead.

ReadMorrow is a local-first reading-planning agent for students and busy professionals. It turns books, pace, availability, blackout dates, session limits, and a deadline into a verified route—and stops for human approval before changing scope, time, or deadline.

The judged path uses synthetic data, IndexedDB, deterministic tools, and no remote service. It needs no account, `.env`, API key, or cloud database.

## The problem in 30 seconds

A spreadsheet can divide 300 pages across ten dates. It cannot tell whether technical material needs more time, a session exceeds the reader’s limit, a blackout date slipped through, or required pages remain unscheduled. ReadMorrow makes those constraints executable. It observes a declared goal, estimates weighted workload, allocates sessions, verifies every hard constraint, performs at most one bounded repair after the first attempt, and asks the reader to approve unavoidable tradeoffs.

The featured case is Amara: 610 pages across two books before an exam, 45-minute weekdays, 90-minute Saturdays, technical material, and two blackout dates. The original goal does not fit. ReadMorrow explains why and offers three explicit choices instead of silently rewriting her goal.

## Measured result

Primary metric: **verified plan success**—zero blocking verifier issues and exact deterministic replay. Both systems receive the same normalized input and use the same verifier.

| Measure | Equal-split baseline | ReadMorrow |
| --- | ---: | ---: |
| Verified plans across 11 valid cases | 5/11 (45%) | 11/11 (100%) |
| Blocking violations | 32 | 0 |
| Exact replay | Not applicable | 100% |
| Goal changes requiring approval | Not applicable | 2 |

One additional synthetic case is intentionally invalid and is counted as a safe rejection, not as a successful planning case. Full case-level evidence is committed in [evaluation/results/comparison.json](evaluation/results/comparison.json) and [evaluation/results/comparison.md](evaluation/results/comparison.md).

## Quick start

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open the printed local URL, choose **Demo**, open **Amara’s exam conflict**, and select **Build my plan**. No `.env` should be created.

Run the complete evidence path:

```bash
npm run typecheck
npm test
npm run build
npm run evaluate
npm run test:e2e
```

`npm run evaluate` is the only supported way to regenerate committed metrics and representative trajectories.

## Architecture

```text
Goal intake
   │ normalizeGoal
   ▼
ReadMorrow agent ── estimateWorkload ── allocateSessions
   │                                      │
   │                              verifyPlan (shared scorer)
   │                                      │
   ├── feasible ──────────────────────────┤
   └── blocking issue ── bounded repair ──┘
                          │
                          └── still infeasible → explicit alternatives
                                                   │
                                             human approval
                                                   │
                                     IndexedDB / memory fallback
```

ReadMorrow is one purposeful orchestrating agent. Verification is a deterministic typed tool, not a theatrical second persona. The registry exposes `normalizeGoal`, `estimateWorkload`, `allocateSessions`, `verifyPlan`, `repairPlan`, and `proposeAlternatives`. Each run records observation, tool call, result, decision, verification, human checkpoint, and final events. Exports redact credential-like keys and email addresses.

The local repository uses `readmorrow-demo-v1` with exact stores for scenarios, goals, runs, proposals, memory, and preferences. If IndexedDB is blocked, the app falls back to an in-memory implementation. Reset touches only ReadMorrow collections.

## Safety and privacy

- All included people, books, calendars, and activity histories are synthetic.
- The default path makes no backend request and Playwright verifies that behavior.
- No proposed plan is listed as approved before explicit human action.
- Goal-changing alternatives preserve the original goal as an audit record.
- Consequences are sandboxed to local browser data; there is no calendar write, email, notification, or upload.
- Invalid input stops before planning and leaves a redacted trajectory.
- `.env` and `.env.*` are ignored; none is required or included.

## Pre-existing foundation

The duplicated project already contained a React/Vite/TypeScript frontend, Tailwind-based UI primitives, theme support, routing, tests, and PWA scaffolding. It also contained product-specific cloud, authentication, social, upload, and reader features. Those remote and identifying features are not part of this focused submission.

## Added for the challenge

- The ReadMorrow name, original page-route-checkpoint logo, visual identity, metadata, and PWA icons.
- Twelve versioned synthetic cases, including Amara and one invalid-input guard case.
- Constraint domain model, weighted workload formula, fair baseline, shared verifier, and scorer.
- Single-agent tool registry, two-attempt bound, alternatives, approval boundary, and redacted trajectory export.
- IndexedDB repository, memory fallback, safe reset, local-only PWA behavior, and recovery proposals.
- Deterministic evaluator, committed comparison, representative trajectories, tests, reproduction guide, changelog, and video script.

## Limits

The planning engine uses declared reading pace and three fixed difficulty multipliers; it does not learn an individual’s true pace. The first recommended infeasible-goal option is scope reduction, so the reader must inspect which pages remain in scope. There is no production account, sync, book-file reader, calendar integration, notification delivery, remote model call, or deployment secret. Those exclusions keep the judged workflow reproducible and auditable.

## Deliverables

- [Reproduction guide](REPRODUCTION.md)
- [Improvement changelog](IMPROVEMENT_CHANGELOG.md)
- [Current design and architecture](design.md)
- [Contributor and evidence rules](AGENTS.md)
- [4:30 video script and shot list](docs/VIDEO_SCRIPT.md)
- [Submission checklist](docs/SUBMISSION_CHECKLIST.md)
- [Synthetic cases](evaluation/cases)
- [Generated comparison](evaluation/results/comparison.md)
- [Representative trajectories](evaluation/trajectories)

## Hot take

For this workflow, the most trustworthy agent is not the one that finishes without you. It is the one that can prove when your original goal does not fit—and knows it needs permission before changing it.
