# ReadMorrow design and architecture

## Product

ReadMorrow helps a student or busy professional convert a concrete reading goal into a feasible schedule. Its single job is:

`goal → constraints → plan → verification → repair or alternatives → human approval → local plan → recovery proposal`

The interface uses a midnight-blue route-map visual language, cloud-paper surfaces, cobalt actions, and mint checkpoints. Literata gives reading content an editorial voice; Hanken Grotesk carries controls and evidence. The memorable element is the vertical route rail connecting observation, verification, and approval—not generic “AI” decoration.

## User and bottleneck

The user already knows what to read but has irregular availability, different material difficulty, blackout dates, and a deadline. Equal page division hides feasibility failures. ReadMorrow makes them visible and produces a calendar-shaped result the reader can use.

## Agent workflow

ReadMorrow uses one orchestrating agent because the goal and decision owner are singular. It calls six typed deterministic tools:

1. `normalizeGoal` validates the input.
2. `estimateWorkload` converts pages to minutes using difficulty multipliers: light `0.8`, standard `1`, technical `1.35`.
3. `allocateSessions` schedules whole pages inside declared windows and session caps.
4. `verifyPlan` returns ordered issues with evidence.
5. `repairPlan` performs one bounded reallocation without changing the goal.
6. `proposeAlternatives` offers scope, time, or deadline changes when hard constraints remain.

The runtime makes at most two total planning attempts. A valid run ends at `needs_approval`; it does not persist an approved plan. `resumeWithApproval` validates the exact alternative, reruns allocation for that goal, verifies it, marks sessions approved, records the checkpoint, and only then invokes persistence.

## Verification and baseline

The verifier checks blackout conflicts, deadline misses, per-day overload, maximum-session breaches, and unallocated required pages. Missed sessions do not count as completed allocation. Baseline and agent share this verifier.

The fair baseline evenly divides raw remaining pages across usable dates. It intentionally has no difficulty adjustment, constraint repair, or permission checkpoint. Across the committed cases it verifies 5/11 valid plans and produces 32 blocking violations. ReadMorrow verifies 11/11 with zero blocking violations and exact replay. Two cases need a human-approved goal change.

## Data and privacy

The only persistence boundary is `DemoRepository`. `IndexedDbDemoRepository` uses database `readmorrow-demo-v1`; `MemoryDemoRepository` is the fallback and test implementation. The six exact stores are `scenarios`, `goals`, `runs`, `proposals`, `memory`, and `preferences`. Reset clears ReadMorrow-owned writable stores and preserves seeded scenarios.

All fixtures are synthetic. The default path has no authentication, cloud sync, file upload, remote model, external calendar, notifications, or network dependency. PWA caching is same-origin only.

## Routes

- `/` explains the bottleneck, workflow, and evidence.
- `/demo` presents Amara first and the remaining versioned cases.
- `/plan/new` edits and validates the declared goal.
- `/run/:runId` shows the trajectory, proposed sessions, issues, alternatives, and approval checkpoint.
- `/plans/:planId` shows the approved local plan and creates non-mutating recovery proposals.
- `/evaluation` renders committed evaluator output.
- `/about` discloses provenance and the evidence-backed hot take.

## Failure states

- Invalid input stops before planning and records a failure event.
- Remaining blocking issues produce explicit alternatives, never a silently weakened goal.
- An alternative mismatch or unsafe plan cannot be approved.
- IndexedDB failure falls back to memory with the current session usable.
- A missed session becomes a new proposal; the approved plan remains unchanged.
- PWA updates prompt during intake, active runs, and plan review.

## Accessibility and responsive behavior

Controls use semantic labels and visible focus. Status messages use live roles. The alternative selection is a real radio group; approval stays disabled until a choice is made. The layout collapses to one column on mobile, navigation has a labelled menu, motion respects reduced-motion preference, and state is conveyed with text and icons as well as color.

## Scope

This build deliberately excludes production accounts, remote sync, file reading, social features, chat, payments, deployment, and real-world side effects. The focused surface makes the judged agent behavior reproducible and auditable.
