# Reproducing ReadMorrow

## Environment

- Node.js: 22 or newer; final verification used `v24.19.0`.
- npm: final verification used `11.17.0`.
- Operating systems: commands are shell-neutral; final verification ran on Windows.
- Cost: $0.
- Credentials: none.
- Network: needed only for the initial package install; the built demo and evaluator use no remote service.

Do not create `.env`. The repository ignores `.env` and `.env.*`, and no command reads them.

## Clean install and verification

From the repository root:

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run evaluate
npm run test:e2e
```

Expected checkpoints:

- TypeScript completes with no error.
- The complete Vitest suite passes.
- Vite emits `dist/`, a web manifest, and a generated service worker.
- The evaluator prints 5/11 baseline versus 11/11 ReadMorrow verified plans, 32 versus 0 blocking violations, and 100% replay.
- Playwright passes the mobile and desktop local-first and smoke paths.

## Data

The 12 versioned inputs live under `evaluation/cases/`. Eleven are valid planning cases. `08-invalid-availability.json` deliberately contains zero available minutes and must be rejected safely. `12-amara-conflict.json` is the featured challenge case.

All names, titles, calendars, page counts, and histories are synthetic. No production export is used.

## Solution and baseline

The agent entry point is `src/agent/runtime.ts`; its typed tools are in `src/agent/tools.ts`. The simple equal-split baseline is `src/domain/baseline.ts`. Both receive the normalized `PlanningGoal`, and both outcomes are scored by `src/domain/verification.ts` and `src/domain/scoring.ts`.

The primary metric succeeds only when there are zero blocking verifier issues and the outcome replay matches exactly. Goal-changing alternatives count as one human edit and are deterministically approved only inside the offline evaluator; the product UI always waits for real user selection.

## Generated outputs

`npm run evaluate` overwrites:

- `evaluation/results/comparison.json`
- `evaluation/results/comparison.md`
- `evaluation/trajectories/first-pass.json`
- `evaluation/trajectories/repaired.json`
- `evaluation/trajectories/needs-approval.json`
- `evaluation/trajectories/recovery.json`

Do not edit these files manually. Review the complete diff after regeneration.

## Manual Amara replay

```bash
npm run dev
```

1. Open `/demo`.
2. Select **Open Amara’s case**.
3. Inspect the prefilled goal and choose **Build my plan**.
4. Confirm that the run shows two attempts, blocking evidence, and three explicit alternatives.
5. Select **Read a focused scope** and choose **Approve this change**.
6. Confirm the approved plan is stored locally and shows dated sessions.
7. Choose a **Missed YYYY-MM-DD** action and confirm a separate recovery proposal is created.

Reload the run before approval to confirm IndexedDB preserves it. Browser tests also assert that no request leaves localhost.

## Determinism

Stable IDs derive from goal data and fixed case seeds. Trajectory timestamps use a fixed base plus event index. Re-running the evaluator must preserve output digests and report a 100% replay rate. Execution time is recorded as zero in committed comparison data because wall-clock variance is not part of the deterministic primary metric.

## Troubleshooting

- If IndexedDB is blocked, the UI falls back to memory; reload persistence is then unavailable by design.
- If Playwright browsers are missing, run `npx playwright install chromium` once and repeat `npm run test:e2e`.
- If generated results differ, inspect case, workload, allocation, verifier, and scorer changes before updating any prose claim.
