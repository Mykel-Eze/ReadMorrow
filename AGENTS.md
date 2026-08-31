# ReadMorrow contributor instructions

ReadMorrow is a competition-focused, local-first planning agent. Preserve evidence integrity, deterministic behavior, synthetic data, and the human approval boundary.

## Commands

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run evaluate
npm run test:e2e
```

Use `npm run dev` for local UI work. The app must start without `.env`.

## Architecture boundaries

- Domain rules live in `src/domain`; they must remain pure and browser/React independent.
- Agent orchestration lives in `src/agent`; all actions go through the typed tool registry.
- Persistence goes through `DemoRepository`; UI code must not call IndexedDB directly.
- UI routes live in `src/features`; they may render decisions but must not duplicate verifier rules.
- Synthetic inputs are versioned JSON under `evaluation/cases`.
- Generated metrics and trajectories are committed under `evaluation/results` and `evaluation/trajectories`.

## Non-negotiable invariants

1. Baseline and agent receive the same normalized goal and use the same verifier.
2. Stable seeds and inputs must produce stable plans, decisions, and trajectory ordering.
3. The agent performs no more than two total planning attempts.
4. A goal-changing alternative never becomes approved without an exact human selection.
5. Proposed plans must not appear in `listApprovedPlans()`.
6. The default demo performs no remote request and requires no credential.
7. No real person, production record, secret, email address, or uploaded content belongs in fixtures or trajectories.
8. Recovery creates a new proposal and never mutates the approved audit record.

## Evidence rules

Do not hand-edit generated comparison or trajectory files. Change code or cases, run `npm run evaluate`, review the complete diff, and update prose claims only when the generated evidence supports them. Never replace the full case table with a favorable average or count the invalid-input guard as a successful planning case.

The current measured claim is 5/11 verified baseline plans versus 11/11 ReadMorrow plans, with 32 versus 0 blocking violations and 100% replay. If these numbers change, regenerate every document that cites them.

## Implementation guidance

- Add or change behavior test-first: observe a meaningful failure, implement the smallest correct change, then run the focused suite.
- Prefer small pure files and explicit types. Keep trajectory payloads bounded and JSON-serializable.
- Add a case when fixing a constraint bug that could affect evaluation.
- Preserve semantic labels, keyboard focus, reduced motion, mobile layouts, and non-color-only status cues.
- Same-origin PWA assets may be cached; external runtime caching is prohibited.
- `.env`, `.env.*`, cloud clients, authentication, uploads, notifications, and calendar writes are out of scope.

## Final verification checklist

- `npm run typecheck`, `npm test`, `npm run build`, `npm run evaluate`, and `npm run test:e2e` pass.
- `git status --short` contains only intended changes.
- Secret and stale-identity scans return no match in tracked submission files.
- All 12 cases appear in the generated report; 11 are valid planning cases and one is an expected invalid rejection.
- A clean browser can run Amara, reload the active run, select an alternative, approve it, and view the local plan.
- Documentation agrees with generated evidence and clearly discloses the pre-existing foundation.
