# ReadMorrow Hackathon Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the duplicated reading PWA into ReadMorrow, a credential-free, local-first reading-planning agent with reproducible baseline evaluation, inspectable trajectories, honest competition documentation, and a polished end-to-end demo.

**Architecture:** A focused React/PWA shell calls a deterministic, single-agent runtime through typed domain tools. All synthetic scenarios, goals, plans, memory, and trajectories pass through a `DemoRepository` interface backed by IndexedDB with a memory fallback; the evaluation CLI and UI reuse the exact baseline, agent, verifier, and scorer modules.

**Tech Stack:** Node 22, npm, Vite, React 18, TypeScript strict mode, React Router 6, Tailwind CSS, Zod, React Hook Form, Lucide, native IndexedDB, Vitest/Testing Library, Playwright, vite-plugin-pwa, Sharp, and `tsx` for the deterministic evaluation CLI.

**Spec:** `docs/superpowers/specs/2026-08-31-readmorrow-hackathon-design.md`

## Global Constraints

- Work only in `C:\Users\mykel\OneDrive\Desktop\Projects\BookWyse - Copy`; do not modify the owner's original `BookWyse` directory.
- The competition identity is **ReadMorrow** with the tagline **A plan for the pages ahead.**
- No default runtime path may require `.env`, Supabase, ImageKit, an LLM key, authentication, or network access.
- Do not read or print the existing `.env`; move it intact to the exact reviewed backup directory before repository initialization.
- Only synthetic case data may ship. No production export, contact details, credentials, or original brand assets may remain in the submission tree.
- A proposed plan must never persist before an explicit human approval event.
- The agent may attempt at most two repairs and may not silently change deadline, scope, or availability.
- Fixed evaluation cases start with empty memory and run with fixed seeds.
- Baseline and agent must receive identical normalized input and use the same verifier and scorer.
- Quantitative README/video claims must be copied from generated committed evaluation output, never invented.
- Every task ends with focused tests and, after Git is initialized in Task 1, a small commit.
- Before completion run typecheck, lint, unit tests, production build, evaluation, E2E smoke tests, a credential/brand sweep, and a visual review.

## File Structure

### Competition source tree

- `src/domain/types.ts` - all shared data contracts and string unions.
- `src/domain/schema.ts` - Zod intake parsing and normalization.
- `src/domain/workload.ts` - difficulty-adjusted minute estimates.
- `src/domain/planning.ts` - deterministic session allocation and repair.
- `src/domain/verification.ts` - hard-constraint verification shared by baseline and agent.
- `src/domain/baseline.ts` - even-page static baseline.
- `src/domain/scoring.ts` - evaluation metrics and success decision.
- `src/agent/tools.ts` - typed tool registry that wraps domain functions.
- `src/agent/runtime.ts` - state machine, retries, alternatives, and approval stop.
- `src/agent/trajectory.ts` - bounded event construction and export redaction.
- `src/data/repository.ts` - `DemoRepository` contract.
- `src/data/memoryRepository.ts` - storage fallback and deterministic tests.
- `src/data/indexedDbRepository.ts` - schema-versioned browser persistence.
- `src/data/RepositoryProvider.tsx` - runtime repository selection and reset.
- `src/data/scenarios.ts` - browser imports for the same 12 JSON cases used by the CLI.
- `src/features/*` - focused landing, demo, intake, run, plan, evaluation, and about pages.
- `src/app/AppShell.tsx` and `src/app/router.tsx` - accessible navigation and route table.
- `src/components/brand/Logo.tsx` - original ReadMorrow inline SVG.
- `evaluation/cases/*.json` - versioned synthetic cases.
- `evaluation/run.ts` - deterministic baseline/agent runner and report writer.
- `evaluation/results/*` - generated machine and human-readable results.
- `evaluation/trajectories/*` - representative exported trajectories.
- `scripts/generate-icons.mjs` - ReadMorrow PWA icon generator.

### Files removed from the submission tree

The authenticated/social/reader/admin source, Supabase tree, old brand assets,
old build output, test results, push service worker, and obsolete product docs are
moved to a recoverable backup outside the project before the new Git repository
is initialized. The exact move list is recorded in Task 1 and checked with
`Test-Path` before and after every move.

---

### Task 1: Create a safe competition-only foundation and initialize clean history

**Files:**
- Create: `README.md`
- Create: `.nvmrc`
- Create: `src/app/router.test.tsx`
- Modify: `.gitignore`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `vite.config.ts`
- Modify: `index.html`
- Modify: `src/App.tsx`
- Modify: `src/app/Providers.tsx`
- Modify: `src/app/router.tsx`
- Modify: `src/app/ThemeProvider.tsx`
- Modify: `src/styles/tokens.css`
- Modify: `src/styles/index.css`
- Move out of submission: `.env`, `.env.example`, `brand-assets/`, `supabase/`, `dist/`, `test-results/`, obsolete `src/features/`, obsolete `src/hooks/`, obsolete `src/lib/database.types.ts`, obsolete remote clients, obsolete layouts/pages, `public/push-sw.js`, and `docs/pivot-plan.md`

**Interfaces:**
- Consumes: approved spec and existing Vite/Tailwind/PWA foundation.
- Produces: clean ReadMorrow shell at `/`, `/demo`, `/plan/new`, `/run/:runId`, `/plans/:planId`, `/evaluation`, and `/about`; Node 22 toolchain; Git history containing no original product snapshot.

- [ ] **Step 1: Verify and create the exact recovery location**

Run in PowerShell:

```powershell
$project = 'C:\Users\mykel\OneDrive\Desktop\Projects\BookWyse - Copy'
$backup = 'C:\Users\mykel\Documents\Codex\2026-08-31\i-wan-x20\work\readmorrow-legacy-backup'
$resolvedProject = [IO.Path]::GetFullPath($project)
$resolvedBackup = [IO.Path]::GetFullPath($backup)
if ($resolvedProject -eq $resolvedBackup) { throw 'Backup must be outside project' }
New-Item -ItemType Directory -Force -Path $resolvedBackup | Out-Null
Write-Output $resolvedProject
Write-Output $resolvedBackup
```

Expected: two distinct absolute paths; the backup is under this Codex task's `work` directory.

- [ ] **Step 2: Write the failing shell route test**

```tsx
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from './router';

it('renders the ReadMorrow landing page without authentication', async () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/'] });
  render(<RouterProvider router={router} />);
  expect(await screen.findByRole('heading', { name: /a plan for the pages ahead/i })).toBeVisible();
});
```

- [ ] **Step 3: Run the shell test to verify it fails**

Run: `npm test -- src/app/router.test.tsx`  
Expected: FAIL because the old authenticated router does not export `routes` or render ReadMorrow.

- [ ] **Step 4: Move sensitive and obsolete material to the reviewed backup**

Use one PowerShell process end-to-end. Define the literal relative targets below,
resolve every source/destination, verify each source remains under `$project` and
each destination remains under `$backup`, then call `Move-Item -LiteralPath` only
for existing targets:

```powershell
$targets = @(
  '.env', '.env.example', 'brand-assets', 'supabase', 'dist', 'test-results',
  'public\push-sw.js', 'docs\pivot-plan.md',
  'src\features', 'src\hooks', 'src\three',
  'src\app\layouts', 'src\pages', 'src\lib\database.types.ts',
  'src\lib\imagekit.ts', 'src\lib\queryClient.ts', 'src\lib\supabase.ts',
  'src\lib\supabase.test.ts', 'src\app\QueryPersistence.tsx',
  'src\app\QueryPersistence.test.ts', 'src\test\rls.test.ts'
)
```

Expected: targets are recoverable outside the submission; `.env` contents are never emitted.

- [ ] **Step 5: Reduce dependencies and add evaluation execution**

Set scripts exactly:

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "typecheck": "tsc -b --noEmit",
  "lint": "eslint . --max-warnings 0",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "evaluate": "tsx evaluation/run.ts",
  "generate:icons": "node scripts/generate-icons.mjs"
}
```

Keep only runtime dependencies needed by the focused app: React, React DOM,
React Router, React Hook Form, Zod, Lucide, `clsx`, `tailwind-merge`, local fonts,
and GSAP only if the landing implementation actually imports it. Keep the current
testing/build/PWA dev dependencies, Sharp, and add `tsx`.

Run: `npm install --no-audit --no-fund`  
Expected: lockfile matches package manifest and no remote-service SDK is installed.

- [ ] **Step 6: Implement the minimal ReadMorrow shell**

Export route objects separately so tests can use a memory router:

```tsx
export const routes: RouteObject[] = [{
  element: <RootLayout />,
  errorElement: <RouteError />,
  children: [
    { path: '/', element: <LandingPage /> },
    { path: '/demo', element: <DemoPage /> },
    { path: '/plan/new', element: <IntakePage /> },
    { path: '/run/:runId', element: <RunPage /> },
    { path: '/plans/:planId', element: <PlanPage /> },
    { path: '/evaluation', element: <EvaluationPage /> },
    { path: '/about', element: <AboutPage /> },
    { path: '*', element: <NotFound /> },
  ],
}];

export const router = createBrowserRouter(routes);
```

At this task boundary, route components may be focused static stubs that identify
their purpose; no old route or auth guard may be imported.

- [ ] **Step 7: Rebrand metadata, storage key, PWA caches, and theme tokens**

Use `readmorrow-theme`, cache names beginning `readmorrow-`, PWA name
`ReadMorrow - A plan for the pages ahead.`, short name `ReadMorrow`, and a local-
first planning description. Remove ImageKit runtime caching and push-worker
imports. Change the accent semantics to amber/copper without references to old
reward mythology.

- [ ] **Step 8: Run the focused test and brand/dependency checks**

Run:

```powershell
npm test -- src/app/router.test.tsx
npm run typecheck
rg -n -i --glob '!node_modules/**' --glob '!docs/superpowers/**' 'BookWyse|bookwyse|Grow Wyser|Supabase|ImageKit' .
```

Expected: tests/typecheck pass; the search returns no submission-source match.

- [ ] **Step 9: Initialize clean Git history and commit**

First verify `.env` is absent, `.gitignore` contains `.env*` with an explicit
`!.env.example` rule removed, and `git status` cannot list the backup because it
is outside the project. Then run:

```bash
git init -b main
git add .
git commit -m "chore: establish ReadMorrow competition foundation"
```

Expected: first commit contains only the competition tree, not the original snapshot or `.env`.

---

### Task 2: Define domain contracts, validation, and the 12 synthetic cases

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/domain/schema.ts`
- Create: `src/domain/schema.test.ts`
- Create: `src/data/scenarios.ts`
- Create: `evaluation/cases/01-even-short-book.json` through `evaluation/cases/12-amara-conflict.json`
- Create: `evaluation/cases/case.schema.json`

**Interfaces:**
- Produces: `PlanningGoal`, `PlanSession`, `VerificationIssue`, `TrajectoryEvent`, `AgentRun`, `EvaluationCase`, `normalizeGoal(input: unknown): PlanningGoal`, and `evaluationCases: EvaluationCase[]`.
- Consumed by: all domain, agent, storage, UI, and evaluation tasks.

- [ ] **Step 1: Write failing schema tests**

```ts
it('normalizes duplicate blackout dates and sorts availability', () => {
  const goal = normalizeGoal(validGoal({
    blackoutDates: ['2026-09-04', '2026-09-04'],
    availability: [
      { date: '2026-09-03', minutes: 45 },
      { date: '2026-09-02', minutes: 30 },
    ],
  }));
  expect(goal.blackoutDates).toEqual(['2026-09-04']);
  expect(goal.availability.map((d) => d.date)).toEqual(['2026-09-02', '2026-09-03']);
});

it('rejects goals with no available minutes', () => {
  expect(() => normalizeGoal(validGoal({ availability: [] }))).toThrow(/available/i);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/domain/schema.test.ts`  
Expected: FAIL because domain schema modules do not exist.

- [ ] **Step 3: Implement exact shared contracts**

Define unions and interfaces from specification sections 7 and 10, plus:

```ts
export interface EvaluationCase {
  id: string;
  version: 1;
  title: string;
  seed: string;
  challenge: boolean;
  goal: PlanningGoalInput;
}

export interface PlanProposal {
  id: string;
  goalId: string;
  sessions: PlanSession[];
  issues: VerificationIssue[];
  rationale: string[];
  alternative?: GoalAlternative;
  approvedAt: string | null;
}
```

- [ ] **Step 4: Implement Zod parsing and normalization**

`normalizeGoal` must reject invalid ISO dates, non-positive pages/pace/session
limits, deadlines preceding availability, and zero total availability; trim
names/titles, deduplicate/sort blackout dates, sort availability, and generate
stable IDs only when the fixed input does not already provide them.

- [ ] **Step 5: Add all 12 complete JSON cases**

Encode the exact cases enumerated in spec section 11. Use only fictional names
and titles. Case 12 must use Amara, 610 weighted pages, an 18-day horizon, 45
weekday minutes, 90 Saturday minutes, two blackout dates, and a fixed seed.

- [ ] **Step 6: Test every JSON case against the same schema**

```ts
it.each(evaluationCases)('$id is valid and synthetic', (testCase) => {
  expect(() => normalizeGoal(testCase.goal)).not.toThrow();
  expect(JSON.stringify(testCase)).not.toMatch(/@|https?:\/\//);
});
```

Run: `npm test -- src/domain/schema.test.ts`  
Expected: PASS for 12 cases.

- [ ] **Step 7: Commit**

```bash
git add src/domain src/data/scenarios.ts evaluation/cases
git commit -m "feat: define planning domain and synthetic cases"
```

---

### Task 3: Build the fair baseline, planning tools, verifier, and scorer

**Files:**
- Create: `src/domain/workload.ts`
- Create: `src/domain/workload.test.ts`
- Create: `src/domain/baseline.ts`
- Create: `src/domain/baseline.test.ts`
- Create: `src/domain/planning.ts`
- Create: `src/domain/planning.test.ts`
- Create: `src/domain/verification.ts`
- Create: `src/domain/verification.test.ts`
- Create: `src/domain/scoring.ts`
- Create: `src/domain/scoring.test.ts`

**Interfaces:**
- Consumes: Task 2 domain types.
- Produces: `estimateMinutes`, `createBaseline`, `allocateSessions`, `repairPlan`, `verifyPlan`, `scorePlan`, `EvaluationMetrics`.

- [ ] **Step 1: Write failing workload and verifier tests**

```ts
expect(estimateMinutes({ pages: 60, pacePagesPerHour: 30, difficulty: 'technical' }))
  .toBe(162);

expect(verifyPlan(goal, [session({ date: blackoutDate })]))
  .toEqual(expect.arrayContaining([
    expect.objectContaining({ code: 'BLACKOUT_CONFLICT', severity: 'blocking' }),
  ]));
```

Difficulty multipliers are `light: 0.8`, `standard: 1`, `technical: 1.35` and
minutes are rounded up.

- [ ] **Step 2: Run the focused tests to verify failure**

Run: `npm test -- src/domain/workload.test.ts src/domain/verification.test.ts`  
Expected: FAIL because functions do not exist.

- [ ] **Step 3: Implement workload and verification as pure functions**

The verifier emits structured evidence for invalid input, blackout conflicts,
deadline misses, session cap violations, daily capacity overload, and unallocated
required pages. Sort issues by date then code for deterministic output.

- [ ] **Step 4: Write failing baseline fairness tests**

```ts
it('divides pages evenly without using difficulty or repair', () => {
  const result = createBaseline(twoDayGoal({ pages: 101 }));
  expect(result.sessions.map((s) => s.pages)).toEqual([51, 50]);
  expect(result.issues).toEqual(verifyPlan(result.goal, result.sessions));
});
```

- [ ] **Step 5: Implement the static baseline**

The baseline filters non-zero available, non-blackout dates through the deadline,
distributes raw required pages evenly with remainder assigned earliest, estimates
minutes after allocation, and calls the shared verifier. It must not call
`repairPlan` or alter the goal.

- [ ] **Step 6: Write failing allocator/repair tests**

```ts
it('never changes deadline, required pages, or available minutes during repair', () => {
  const repaired = repairPlan(goal, overloadedDraft);
  expect(repaired.goal).toEqual(goal);
  expect(sumRequiredPages(repaired.sessions)).toBe(sumRequiredPages(overloadedDraft.sessions));
  expect(repaired.sessions.every(withinDeclaredCapacity(goal))).toBe(true);
});
```

- [ ] **Step 7: Implement allocation and repair**

Allocate required items first, sort harder items earlier when capacity is equal,
split sessions at `maxSessionMinutes`, and use stable IDs derived from seed/date/
item/index. `repairPlan` may move or split sessions within declared availability;
it returns remaining issues without changing user intent.

- [ ] **Step 8: Write and implement scorer tests**

```ts
expect(scorePlan(goal, verifiedProposal, { replayMatched: true })).toMatchObject({
  verifiedPlanSuccess: true,
  blockingViolations: 0,
  unallocatedRequiredPages: 0,
  overloadMinutes: 0,
  replayMatched: true,
});
```

`estimatedHumanEdits` equals blocking issues plus one edit for each required
goal-change alternative. A `needs_approval` alternative can count as primary
success only when it has zero internal blocking issues and exposes the unavoidable
change rather than pretending the original goal was completed.

- [ ] **Step 9: Run domain suite and commit**

```bash
npm test -- src/domain
git add src/domain
git commit -m "feat: add baseline planning verification and scoring"
```

---

### Task 4: Implement the single-agent runtime and auditable trajectories

**Files:**
- Create: `src/agent/tools.ts`
- Create: `src/agent/tools.test.ts`
- Create: `src/agent/trajectory.ts`
- Create: `src/agent/trajectory.test.ts`
- Create: `src/agent/runtime.ts`
- Create: `src/agent/runtime.test.ts`

**Interfaces:**
- Consumes: `normalizeGoal`, `estimateMinutes`, `allocateSessions`, `verifyPlan`, `repairPlan`, and Task 2 types.
- Produces: `runAgent(input: AgentRunInput): Promise<AgentRunResult>`, `resumeWithApproval(input: ApprovalInput): Promise<AgentRunResult>`, `ToolRegistry`, and redacted `exportTrajectory`.

- [ ] **Step 1: Write failing runtime behavior tests**

```ts
it('stops for approval instead of persisting a goal-changing alternative', async () => {
  const persistApprovedPlan = vi.fn();
  const result = await runAgent({ goal: impossibleGoal, seed: 'case-05', persistApprovedPlan });
  expect(result.run.status).toBe('needs_approval');
  expect(result.proposal.alternative).toBeDefined();
  expect(persistApprovedPlan).not.toHaveBeenCalled();
});

it('attempts repair no more than twice', async () => {
  const result = await runAgent({ goal: repairCase, seed: 'repair-bound' });
  expect(result.run.attempts).toBeLessThanOrEqual(2);
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/agent/runtime.test.ts`  
Expected: FAIL because agent runtime does not exist.

- [ ] **Step 3: Implement the typed tool registry**

```ts
export interface ToolRegistry {
  normalizeGoal(input: unknown): PlanningGoal;
  estimateWorkload(goal: PlanningGoal): WorkloadEstimate;
  allocateSessions(goal: PlanningGoal, seed: string): PlanProposal;
  verifyPlan(goal: PlanningGoal, sessions: PlanSession[]): VerificationIssue[];
  repairPlan(goal: PlanningGoal, proposal: PlanProposal, seed: string): PlanProposal;
  proposeAlternatives(goal: PlanningGoal, issues: VerificationIssue[]): GoalAlternative[];
}
```

Tools remain pure except the separately injected approval persistence callback.

- [ ] **Step 4: Implement bounded, redacted trajectory creation**

`appendEvent` assigns monotonically increasing indices, stable event IDs, and a
deterministic logical timestamp during fixed evaluations. `exportTrajectory`
removes keys matching `/email|token|secret|freeText/i`, truncates payload strings
at 500 characters, and includes runtime/case/seed versions.

- [ ] **Step 5: Implement the runtime state machine**

Use explicit phases:

```ts
type RuntimePhase =
  | 'normalize'
  | 'estimate'
  | 'allocate'
  | 'verify'
  | 'repair'
  | 'alternatives'
  | 'approval'
  | 'persist'
  | 'complete';
```

Record observation, tool call, tool result, verification, decision, human
checkpoint, and final events. A cancellation token is checked between tools. Only
`resumeWithApproval` may invoke `persistApprovedPlan`, and only for the exact
alternative ID included in the approval input.

- [ ] **Step 6: Add first-pass, repair, approval, cancellation, and replay tests**

Replay the same goal/seed twice after removing wall-clock presentation fields;
expect deep equality. Test that rejection produces `cancelled` and no persistence.

- [ ] **Step 7: Run agent suite and commit**

```bash
npm test -- src/agent
git add src/agent
git commit -m "feat: add deterministic planning agent runtime"
```

---

### Task 5: Add IndexedDB persistence, memory fallback, and safe reset

**Files:**
- Create: `src/data/repository.ts`
- Create: `src/data/memoryRepository.ts`
- Create: `src/data/repository.contract.test.ts`
- Create: `src/data/indexedDbRepository.ts`
- Create: `src/data/RepositoryProvider.tsx`
- Create: `src/data/RepositoryProvider.test.tsx`

**Interfaces:**
- Consumes: Task 2 types and Task 4 approval persistence callback.
- Produces: `DemoRepository`, `MemoryDemoRepository`, `IndexedDbDemoRepository`, `useRepository()`, `resetDemo()`.

- [ ] **Step 1: Write repository contract tests**

```ts
export function repositoryContract(makeRepository: () => DemoRepository) {
  it('does not expose a proposed plan as approved', async () => {
    const repo = makeRepository();
    await repo.saveProposal(proposal({ approvedAt: null }));
    expect(await repo.listApprovedPlans()).toEqual([]);
  });

  it('clears only ReadMorrow data', async () => {
    const repo = makeRepository();
    await repo.reset();
    expect(await repo.listRuns()).toEqual([]);
  });
}
```

- [ ] **Step 2: Run contract tests to verify failure**

Run: `npm test -- src/data/repository.contract.test.ts`  
Expected: FAIL because repository implementations do not exist.

- [ ] **Step 3: Define and implement the memory repository**

```ts
export interface DemoRepository {
  initialize(): Promise<void>;
  listScenarios(): Promise<EvaluationCase[]>;
  saveGoal(goal: PlanningGoal): Promise<void>;
  getGoal(id: string): Promise<PlanningGoal | null>;
  saveRun(run: AgentRun): Promise<void>;
  getRun(id: string): Promise<AgentRun | null>;
  saveProposal(proposal: PlanProposal): Promise<void>;
  approvePlan(proposalId: string, approvedAt: string): Promise<PlanProposal>;
  listApprovedPlans(): Promise<PlanProposal[]>;
  reset(): Promise<void>;
}
```

`approvePlan` rejects proposals that are not in `needs_approval` or verified
feasible state and never accepts an alternative ID mismatch.

- [ ] **Step 4: Implement IndexedDB without a remote or third-party database**

Use database name `readmorrow-demo-v1`, version `1`, and stores `scenarios`,
`goals`, `runs`, `proposals`, `memory`, and `preferences`. Wrap request/transaction
events in small promises. Seed scenarios only when the scenarios store is empty.

- [ ] **Step 5: Implement provider fallback and safe reset**

Try IndexedDB initialization once; on blocked/security/quota errors, expose an
accessible local warning and continue with `MemoryDemoRepository`. `resetDemo`
must compare the literal database name before `indexedDB.deleteDatabase`.

- [ ] **Step 6: Run component and contract tests**

Run: `npm test -- src/data`  
Expected: memory contract passes; provider fallback test shows the warning and remains usable.

- [ ] **Step 7: Commit**

```bash
git add src/data
git commit -m "feat: add local demo repository and fallback"
```

---

### Task 6: Build the ReadMorrow brand, landing, demo selection, and intake flow

**Files:**
- Modify: `src/components/brand/Logo.tsx`
- Modify: `src/components/brand/Logo.test.tsx`
- Create: `src/app/AppShell.tsx`
- Create: `src/app/AppShell.test.tsx`
- Create: `src/features/landing/LandingPage.tsx`
- Create: `src/features/landing/AboutPage.tsx`
- Create: `src/features/demo/DemoPage.tsx`
- Create: `src/features/intake/IntakePage.tsx`
- Create: `src/features/intake/IntakePage.test.tsx`
- Create: `src/features/intake/GoalForm.tsx`
- Create: `src/features/shared/DisclosureBanner.tsx`
- Modify: `src/app/router.tsx`

**Interfaces:**
- Consumes: `evaluationCases`, `normalizeGoal`, `DemoRepository`.
- Produces: accessible brand shell and a validated `PlanningGoal` saved before navigating to `/run/:runId`.

- [ ] **Step 1: Write failing brand and intake tests**

```tsx
expect(screen.getByRole('img', { name: 'ReadMorrow' })).toBeVisible();
expect(screen.getByText(/synthetic data/i)).toBeVisible();

await user.click(screen.getByRole('button', { name: /build my plan/i }));
expect(screen.getByText(/available reading time is required/i)).toBeVisible();
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/components/brand/Logo.test.tsx src/features/intake/IntakePage.test.tsx`  
Expected: FAIL because the old logo/name and no intake exist.

- [ ] **Step 3: Implement the original ReadMorrow SVG and shell**

The mark uses two open-page strokes that converge into an upward route and one
circular checkpoint. Include a `<title>ReadMorrow</title>`, currentColor-compatible
strokes, mark/full variants, and no copied old geometry or wordmark.

Desktop navigation: Demo, Evaluation, About, theme. Mobile navigation collapses
to a labelled menu. Every page includes the `Synthetic local demo - no account or
external service` disclosure in a consistent but unobtrusive banner.

- [ ] **Step 4: Implement landing and about evidence framing**

Landing sections: precise user/bottleneck, three-step workflow, visible baseline
comparison preview without invented numbers, demo CTA, and reproduction statement.
About includes the pre-existing-versus-added disclosure from the approved spec.

- [ ] **Step 5: Implement demo case selection and form**

Offer Amara first and the other cases in a labelled grid. The goal form edits
reader, deadline, pace, session cap, books, availability, and blackout dates.
Use React Hook Form plus the shared Zod schema; do not create a second validation
model in the UI.

- [ ] **Step 6: Run focused tests and accessibility assertions**

Run: `npm test -- src/components/brand src/app/AppShell.test.tsx src/features/intake`  
Expected: PASS; axe-equivalent manual checks show labels, descriptions, and status announcements.

- [ ] **Step 7: Commit**

```bash
git add src/components/brand src/app src/features/landing src/features/demo src/features/intake src/features/shared
git commit -m "feat: add ReadMorrow brand and planning intake"
```

---

### Task 7: Build live execution, trajectory inspection, approval, and recovery

**Files:**
- Create: `src/features/run/RunPage.tsx`
- Create: `src/features/run/RunPage.test.tsx`
- Create: `src/features/run/TrajectoryTimeline.tsx`
- Create: `src/features/run/TrajectoryTimeline.test.tsx`
- Create: `src/features/plan/PlanPage.tsx`
- Create: `src/features/plan/PlanPage.test.tsx`
- Create: `src/features/plan/PlanCalendar.tsx`
- Create: `src/features/plan/ApprovalPanel.tsx`
- Create: `src/features/plan/RecoveryPanel.tsx`
- Create: `src/features/plan/recovery.ts`
- Create: `src/features/plan/recovery.test.ts`

**Interfaces:**
- Consumes: `runAgent`, `resumeWithApproval`, `exportTrajectory`, `DemoRepository`.
- Produces: inspectable run UI, approved local plans, JSON trajectory downloads, and missed-session recovery proposals.

- [ ] **Step 1: Write failing end-to-end component tests**

```tsx
it('shows why an infeasible plan stopped and persists only after approval', async () => {
  renderReadMorrow('/run/run-amara', { repository: seededRepo });
  expect(await screen.findByRole('heading', { name: /needs your approval/i })).toBeVisible();
  expect(await seededRepo.listApprovedPlans()).toEqual([]);
  await user.click(screen.getByRole('radio', { name: /keep the deadline/i }));
  await user.click(screen.getByRole('button', { name: /approve this change/i }));
  expect(await seededRepo.listApprovedPlans()).toHaveLength(1);
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/features/run src/features/plan`  
Expected: FAIL because execution pages do not exist.

- [ ] **Step 3: Implement execution with cancellation and live status**

Show each completed tool as a timeline event, current phase with `role="status"`,
attempt count, cancel action, and a plain-language result. Execution may yield
between tools for UI paint but must preserve deterministic tool results.

- [ ] **Step 4: Implement trajectory timeline and JSON export**

Collapsed rows show phase, tool label, summary, and decision. Expanded rows show
bounded structured evidence. Download must use `exportTrajectory`, a Blob URL,
and filename `readmorrow-trajectory-<runId>.json`.

- [ ] **Step 5: Implement plan and approval UI**

Group sessions by date, show book/page/minute totals, risks, rationale, and an
availability-capacity bar. Alternative radio labels state the exact scope,
deadline, or time change. The approve button remains disabled until a specific
alternative is selected.

- [ ] **Step 6: Implement missed-session recovery as another proposal**

`createRecoveryProposal(goal, approvedPlan, missedSessionId, seed)` marks one
session missed, reallocates only its remaining pages, verifies the result, and
uses the same approval boundary when extra time or deadline change is required.
It never mutates the approved plan in place.

- [ ] **Step 7: Run feature tests and commit**

```bash
npm test -- src/features/run src/features/plan
git add src/features/run src/features/plan
git commit -m "feat: add agent trajectory approval and recovery flows"
```

---

### Task 8: Create the reproducible evaluator, results, trajectory fixtures, and evidence UI

**Files:**
- Create: `src/evaluation/evaluate.ts`
- Create: `src/evaluation/evaluate.test.ts`
- Create: `src/features/evaluation/EvaluationPage.tsx`
- Create: `src/features/evaluation/EvaluationPage.test.tsx`
- Create: `evaluation/run.ts`
- Generate: `evaluation/results/comparison.json`
- Generate: `evaluation/results/comparison.md`
- Generate: `evaluation/trajectories/first-pass.json`
- Generate: `evaluation/trajectories/repaired.json`
- Generate: `evaluation/trajectories/needs-approval.json`
- Generate: `evaluation/trajectories/recovery.json`

**Interfaces:**
- Consumes: all 12 cases, `createBaseline`, `runAgent`, `verifyPlan`, `scorePlan`, `exportTrajectory`.
- Produces: `evaluateCase`, `evaluateAll`, complete case-level results, summary metrics, four representative trajectories, and browser evidence view.

- [ ] **Step 1: Write failing fairness and replay tests**

```ts
it('feeds identical normalized goals to baseline and agent', async () => {
  const result = await evaluateCase(evaluationCases[0]);
  expect(result.baseline.inputDigest).toBe(result.agent.inputDigest);
});

it('replays every agent result exactly', async () => {
  const report = await evaluateAll(evaluationCases);
  expect(report.cases.every((c) => c.agent.metrics.replayMatched)).toBe(true);
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/evaluation/evaluate.test.ts`  
Expected: FAIL because evaluator does not exist.

- [ ] **Step 3: Implement shared evaluation functions**

Hash canonical normalized input with a small deterministic non-cryptographic
digest used only for equality reporting. Time executions with `performance.now`
but exclude time from replay equality. Return every case's input, outputs, issues,
metrics, and agent trajectory; compute summary counts from case records.

- [ ] **Step 4: Implement the CLI writer**

`evaluation/run.ts` calls `evaluateAll`, serializes stable key order with two-space
indentation, writes both JSON and Markdown, selects four trajectory categories by
case tags, and exits non-zero if fewer than 12 cases ran or any replay mismatched.
The Markdown table lists every case, baseline success, agent success, blocking
issues, overload minutes, human edits, and runtime.

- [ ] **Step 5: Run evaluation and inspect complete outputs**

Run: `npm run evaluate`  
Expected: 12 case rows, complete baseline/agent results, replay match for every
agent case, four trajectory JSON files, and no fabricated target comparison.

- [ ] **Step 6: Implement the evidence page from generated JSON**

The page imports `comparison.json`, shows primary success counts with denominator
12, secondary metric comparison, expandable per-case records, a badge for the
challenging case, method/fairness explanation, and link labels for trajectories.
Do not calculate a second browser-only report.

- [ ] **Step 7: Test results UI and commit generated evidence**

```bash
npm test -- src/evaluation src/features/evaluation
git add src/evaluation src/features/evaluation evaluation
git commit -m "feat: add reproducible baseline evaluation evidence"
```

---

### Task 9: Generate new PWA assets and verify offline/local-only behavior

**Files:**
- Modify: `scripts/icon-source.svg`
- Modify: `scripts/icon-maskable-source.svg`
- Modify: `scripts/generate-icons.mjs`
- Modify: `public/favicon.svg`
- Generate: `public/icons/icon-192.png`
- Generate: `public/icons/icon-512.png`
- Generate: `public/icons/icon-maskable-512.png`
- Generate: `public/icons/apple-touch-icon.png`
- Modify: `vite.config.ts`
- Modify: `src/pwa/InstallPrompt.tsx`
- Modify: `src/pwa/UpdatePrompt.tsx`
- Modify: `src/pwa/updatePolicy.ts`
- Modify: `src/pwa/updatePolicy.test.ts`
- Modify: `tests/e2e/smoke.spec.ts`
- Create: `tests/e2e/local-first.spec.ts`

**Interfaces:**
- Consumes: ReadMorrow logo and focused routes.
- Produces: branded icons, correct manifest/update copy, and proof that the demo works with network blocked after initial load.

- [ ] **Step 1: Write failing E2E expectations**

```ts
test('runs the Amara demo without backend requests', async ({ page }) => {
  const remoteRequests: string[] = [];
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:')) remoteRequests.push(request.url());
  });
  await page.goto('/demo');
  await page.getByRole('button', { name: /run amara/i }).click();
  await expect(page.getByRole('heading', { name: /needs your approval/i })).toBeVisible();
  expect(remoteRequests).toEqual([]);
});
```

- [ ] **Step 2: Run E2E test to verify failure**

Run: `npm run test:e2e -- tests/e2e/local-first.spec.ts`  
Expected: FAIL until routes/assets/local execution are complete.

- [ ] **Step 3: Replace all icon sources and generate PNGs**

Use the new page/path/checkpoint geometry, forest background, parchment pages,
and copper/amber path. Maskable art remains inside the central 80% safe zone.
Run `npm run generate:icons` and inspect exact dimensions with Sharp metadata.

- [ ] **Step 4: Finalize PWA and update behavior**

Cache same-origin shell/assets only with `readmorrow-shell` naming. Remove remote
book/image/push behavior. Update install/update copy and change reading-route
protection to protect `/run/` and an unapproved `/plans/` form from silent reload.

- [ ] **Step 5: Run offline/local-first and PWA tests**

```bash
npm run build
npm run test:e2e -- tests/e2e/local-first.spec.ts tests/e2e/smoke.spec.ts
```

Expected: production build runs, route survives reload, Amara completes without
remote requests, and local IndexedDB data survives a same-browser reload.

- [ ] **Step 6: Commit**

```bash
git add public scripts src/pwa vite.config.ts tests/e2e
git commit -m "feat: add ReadMorrow PWA assets and offline demo"
```

---

### Task 10: Write competition documentation from measured evidence

**Files:**
- Rewrite: `README.md`
- Rewrite: `AGENTS.md`
- Rewrite: `design.md`
- Create: `IMPROVEMENT_CHANGELOG.md`
- Create: `REPRODUCTION.md`
- Create: `docs/VIDEO_SCRIPT.md`
- Create: `docs/SUBMISSION_CHECKLIST.md`

**Interfaces:**
- Consumes: approved spec, implemented behavior, generated evaluation results, and representative trajectories.
- Produces: all four challenge deliverables plus a video guide and truthful provenance disclosure.

- [ ] **Step 1: Add a documentation consistency test**

Create `src/test/documentation.test.ts` that reads each document and asserts:

```ts
expect(readme).toContain('Pre-existing foundation');
expect(readme).toContain('npm run evaluate');
expect(changelog).toContain('Removed experiment');
expect(reproduction).toContain('Cost: $0');
expect(video).toContain('4:30');
expect(allDocs).not.toMatch(/BookWyse|Grow Wyser|info@bookwyse/i);
expect(allDocs).not.toMatch(/\bTBD\b|\bTODO\b/);
```

- [ ] **Step 2: Run the documentation test to verify failure**

Run: `npm test -- src/test/documentation.test.ts`  
Expected: FAIL because deliverables are absent or still describe the old product.

- [ ] **Step 3: Rewrite README and design source of truth**

README order: 30-second pitch, user/bottleneck/value, demo screenshot location,
quick start, complete evidence table copied from `comparison.json`, architecture,
agent/tools/trajectory, reproduction links, pre-existing foundation versus added
work, limitations, safety/privacy, and deliverable index.

`design.md` becomes a concise current-state source of truth consistent with the
approved specification and actual files; it must not preserve obsolete cloud,
social, upload, or original brand sections.

- [ ] **Step 4: Rewrite AGENTS.md around evidence integrity**

Include exact commands, architecture boundaries, deterministic rules, synthetic-
data constraint, approval invariant, no-network requirement, metric generation,
small-file guidance, and final verification checklist. State that generated
results may only be changed by `npm run evaluate`.

- [ ] **Step 5: Write the improvement changelog**

Use actual case-level results for: baseline, iteration adding difficulty estimates,
iteration adding verification, iteration adding approval, removed multi-agent
persona experiment, and final combined system. For each entry include what was
tried, why, evidence, and keep/revise/remove decision. Close with the observed main
failure mode and hot take.

- [ ] **Step 6: Write exact clean-environment reproduction instructions**

Specify Windows/macOS/Linux-neutral commands where possible:

```bash
npm ci
npm run typecheck
npm run test
npm run build
npm run evaluate
npm run test:e2e
```

Document Node 22, npm version captured from the final environment, synthetic data
path, expected 12 cases and result filenames, measured runtime from the report,
and cost `$0`. Explicitly state that no `.env` should be created.

- [ ] **Step 7: Write the 4:30 video script and shot list**

Use the timing approved in spec section 14. Narration must state actual generated
metrics, show one complete Amara run, show the baseline failure, trajectory,
approval, usable plan, recovery, 12-case report, changelog, removed experiment,
hot take, and reproduction command. Add on-screen actions and fallback narration
if a browser animation is slow.

- [ ] **Step 8: Run documentation checks and commit**

```bash
npm test -- src/test/documentation.test.ts
git add README.md AGENTS.md design.md IMPROVEMENT_CHANGELOG.md REPRODUCTION.md docs src/test/documentation.test.ts
git commit -m "docs: add hackathon evidence and reproduction guide"
```

---

### Task 11: Final verification, visual review, and submission-safe audit

**Files:**
- Modify only files implicated by failures found in this task.
- Generate locally but do not commit: `work/verification/*` screenshots and logs.

**Interfaces:**
- Consumes: complete implementation and documentation.
- Produces: verified competition project with no credentials, original branding, unsupported claims, or broken flows.

- [ ] **Step 1: Verify dependency and secret safety**

Run:

```powershell
git status --short
git ls-files | rg -n '(^|/)\.env($|\.)|supabase|brand-assets|test-results|dist/'
rg -n -i --hidden --glob '!.git/**' --glob '!node_modules/**' '(service[_-]?role|private[_-]?key|anon[_-]?key|supabase\.co|imagekit\.io|BEGIN [A-Z ]*PRIVATE KEY)'
```

Expected: no tracked `.env`, old backend/assets/build outputs, credential-like
values, or remote backend domains. Investigate every match before continuing.

- [ ] **Step 2: Verify brand and documentation consistency**

Run:

```powershell
rg -n -i --hidden --glob '!.git/**' --glob '!node_modules/**' --glob '!docs/superpowers/**' 'BookWyse|bookwyse|Grow Wyser|info@bookwyse|PagePilot'
rg -n '\b(TBD|TODO|placeholder)\b' README.md AGENTS.md design.md IMPROVEMENT_CHANGELOG.md REPRODUCTION.md docs evaluation
```

Expected: zero matches. The approved spec may retain historical names only inside
its rationale and is excluded from the submission-facing brand scan.

- [ ] **Step 3: Run full CI-parity verification without `.env`**

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run evaluate
npm run test:e2e
```

Expected: every command exits 0; evaluation runs exactly 12 cases and every replay matches.

- [ ] **Step 4: Inspect generated claims against generated evidence**

Compare each number in README, changelog, video script, and reproduction guide to
`evaluation/results/comparison.json`. Use a small read-only check or manual table;
fix prose rather than editing generated results.

- [ ] **Step 5: Perform production visual review**

Start preview on `127.0.0.1`, capture desktop (1440x900) and mobile (390x844)
screens for `/`, `/demo`, Amara `/run`, approval `/plans`, `/evaluation`, and
`/about`. Inspect for clipping, overlap, broken icons, contrast, visible focus,
responsive navigation, readable trajectory payloads, and original-brand remnants.

- [ ] **Step 6: Re-run checks affected by any visual fixes**

At minimum run the focused tests for modified files plus `npm run build` and the
Amara/local-first E2E test. If shared styles/router/repository changed, rerun the
full suite.

- [ ] **Step 7: Create final verification commit**

```bash
git add .
git commit -m "chore: finalize verified ReadMorrow submission"
git status --short
```

Expected: clean worktree and no untracked sensitive file inside the project.

## Plan Self-Review

- Spec coverage: brand, no-credential local storage, agent loop, tools, memory,
  verification, retries, human approval, recovery, baseline, 12 cases, metrics,
  trajectories, PWA, disclosure, documentation, video, and final audit each map
  to an explicit task.
- Placeholder scan: the plan contains no deferred implementation marker or
  invented metric. Expected results are behavioral, not fabricated percentages.
- Interface consistency: `PlanningGoal`, `PlanProposal`, `AgentRun`,
  `VerificationIssue`, `TrajectoryEvent`, `DemoRepository`, `runAgent`,
  `resumeWithApproval`, `verifyPlan`, and `scorePlan` retain the same names across
  producer and consumer tasks.
- Scope check: every task contributes directly to the single judged workflow;
  production social/backend/reader features remain excluded.
- Safety check: sensitive and obsolete files are moved to an exact recoverable
  backup before Git initialization, and all recursive or bulk filesystem targets
  must be resolved and containment-checked in one PowerShell process.
