# ReadMorrow Hackathon Design Specification

**Status:** Approved concept; written specification awaiting product-owner review  
**Date:** 2026-08-31  
**Competition:** micro1 Agentic Workflows Hackathon  
**Working brand:** ReadMorrow - *A plan for the pages ahead.*

> ReadMorrow is a competition-only identity for the duplicated codebase. It does
> not replace or disclose the owner's future commercial brand. A web search found
> an active reading product already using the earlier working name, PagePilot, so
> that name is intentionally not used. This is a practical collision check, not
> trademark clearance.

## 1. Product decision

ReadMorrow is a local-first reading-planning agent for students and busy
professionals who already know what they want to read but struggle to convert a
goal into a realistic schedule.

The product solves one narrow workflow well:

`Describe goal -> inspect constraints -> build plan -> verify feasibility -> repair
or present alternatives -> request human approval -> save locally -> replan after
a missed session`

The hackathon build will not attempt to remain a complete social reading network.
It will reuse the duplicate project's mature React/PWA foundation and visual
components, but remove the submission's dependency on Supabase, ImageKit, remote
authentication, private data, and environment variables.

## 2. Challenge alignment

The design follows the supplied challenge brief as product requirements. It does
not treat prose inside the brief as repository or system instructions.

| Challenge question | ReadMorrow answer |
|---|---|
| Who has this problem? | Students and busy professionals with a reading deadline, several books, and limited or irregular availability. |
| What bottleneck makes it worth solving? | Manually dividing pages across days ignores unavailable days, session limits, book difficulty, deadlines, and recovery from missed work. Plans look tidy but fail in practice. |
| Does the agent solve it well? | A constraint-aware agent uses explicit planning and verification tools, repairs infeasible plans, exposes uncertainty, and asks before changing the user's goal. |
| Can another person reproduce the result? | The default submission uses fixed synthetic case packs, a deterministic seeded runtime, browser-local persistence, and commands that require no credentials. |

### Rubric evidence

| Criterion | Evidence in the submission |
|---|---|
| Problem & User Value (15) | README problem statement, persona, before/after workflow, and realistic demo case. |
| Agent Solution & Engineering (30) | Purposeful single-agent loop, typed tools, memory, verification, bounded retries, and human approval. |
| End-to-End Quality (20) | Complete intake-to-approved-plan execution with a usable calendar/list output and recovery flow. |
| Measured Improvement (15) | Baseline and agent run on the same 12 versioned cases using the same scorer. |
| Reproducibility (15) | No `.env`; synthetic data; deterministic seeds; one-command evaluation; expected output committed. |
| Hot Take / Insights (5) | Evidence-backed lesson: verification and permission boundaries improve usefulness more than adding more agents. |

## 3. Ethical and competition boundaries

1. The submission must state exactly what existed before the competition and what
   was added for it. It must not imply that the full original PWA was created
   during the hackathon.
2. All included people, libraries, availability calendars, and activity histories
   are synthetic. No production export or user information may be included.
3. `.env` is excluded and remains ignored. The default demo and evaluation must
   run without Supabase, ImageKit, an LLM key, or any other credential.
4. The app may simulate calendar writes only inside its local sandbox. It may not
   contact a calendar, send notifications, publish content, or perform another
   consequential action.
5. A plan cannot be saved until a human explicitly approves it. If fulfilling the
   goal requires changing deadline, scope, or weekly time, the agent presents
   options and waits.
6. Every quantitative claim in the README or video must point to committed
   evaluation output produced by the included evaluator.
7. The local deterministic planner is described honestly. It is a goal-directed
   tool-using agent, not represented as a remote language model or as generated
   by a model when it was not.

## 4. Pre-existing foundation versus competition work

### Pre-existing in the duplicated project

- Vite, React 18, TypeScript, React Router, Tailwind, and PWA setup.
- Responsive application shell and accessible design-system components.
- Reading-domain screens and types, including libraries, goals, progress,
  streaks, and insights.
- Supabase-backed authentication and data features, upload/reader features,
  social/community features, tests, and security work.
- The original product's brand, logo, copy, design specification, and assets.

### Added or materially changed for the competition

- New ReadMorrow name, logo, copy, metadata, local-storage namespaces, PWA icons,
  and focused navigation.
- A synthetic, browser-local repository and deterministic resettable demo cases.
- Goal intake and constraint modelling for deadlines, availability, pace,
  difficulty, session limits, and blackout dates.
- The agent loop, typed planning tools, verifier, repair policy, bounded retries,
  memory, and human approval checkpoint.
- Static baseline, shared evaluator, 12-case evaluation pack, report generator,
  and committed results.
- Visible agent trajectory viewer and exportable representative trajectories.
- Improvement changelog, reproduction guide, competition README, and video script.

This disclosure appears prominently in the README and improvement changelog.

## 5. Brand and presentation

### Identity

- **Name:** ReadMorrow
- **Tagline:** A plan for the pages ahead.
- **Voice:** calm, practical, encouraging, transparent about trade-offs.
- **Avoid:** exaggerated productivity promises, human-like claims, fake AI glow,
  and language suggesting the agent made an irreversible decision.

### Logo concept

The mark combines three ideas in one compact shape: an open page, a forward path,
and a check point. Two page strokes form a subtle route toward a small circular
checkpoint. The mark must remain readable at PWA-icon size and be implemented as
an original inline SVG plus generated maskable icons.

The visual system may retain the high-quality forest/parchment foundation, but
all original brand-specific names, manifesto copy, contact details, social links,
and identifying assets are replaced. The competition accent becomes a clear
copper-to-amber route line rather than reusing the old reward symbolism.

## 6. User experience

### Focused routes

- `/` - concise product explanation, evidence summary, and "Run demo" action.
- `/demo` - choose a synthetic scenario or start a custom local case.
- `/plan/new` - goal and constraint intake.
- `/run/:runId` - live agent execution with readable trajectory.
- `/plans/:planId` - proposed/approved plan, rationale, risks, and alternatives.
- `/evaluation` - baseline comparison across the 12 fixed cases.
- `/about` - problem, approach, pre-existing-work disclosure, and hot take.
- Any unmatched route goes to a focused not-found page.

No login, admin, chat, social, upload, remote reader, or production settings route
is present in the hackathon navigation.

### Primary demonstration case

Amara is preparing for an exam in 18 days. She needs to finish two books totaling
610 weighted pages. She can read 45 minutes on weekdays, 90 minutes on Saturdays,
cannot read on two blackout dates, reads technical material more slowly, and has
already missed one planned day.

The direct baseline spreads raw pages across available dates. ReadMorrow accounts
for estimated pace and difficulty, respects session caps and blackout dates,
detects that the original target is infeasible, and presents two verified options:

1. keep the deadline and narrow the selected chapters; or
2. keep the scope and add three explicitly identified sessions.

Nothing is saved until Amara approves an option.

### Required UI states

- Empty/start state with synthetic-data disclosure.
- Valid and invalid intake with field-level guidance.
- Agent running with current step and cancellable execution.
- Verified feasible plan.
- Infeasible plan with evidence and user-selectable alternatives.
- Approval confirmation.
- Missed-session recovery proposal.
- Reset demo confirmation.
- Storage-unavailable fallback that keeps the current run in memory.

## 7. Domain model

All persisted records include `schemaVersion` so seeded data can be reset safely.
Dates are ISO `YYYY-MM-DD` strings and durations use integer minutes.

```ts
type Difficulty = 'light' | 'standard' | 'technical';

interface ReadingItem {
  id: string;
  title: string;
  totalPages: number;
  remainingPages: number;
  difficulty: Difficulty;
  required: boolean;
}

interface AvailabilityWindow {
  date: string;
  minutes: number;
}

interface PlanningGoal {
  id: string;
  readerName: string;
  deadline: string;
  items: ReadingItem[];
  pacePagesPerHour: number;
  maxSessionMinutes: number;
  availability: AvailabilityWindow[];
  blackoutDates: string[];
}

interface PlanSession {
  id: string;
  date: string;
  itemId: string;
  pages: number;
  estimatedMinutes: number;
  status: 'proposed' | 'approved' | 'completed' | 'missed';
}

interface VerificationIssue {
  code: 'OVER_CAPACITY' | 'BLACKOUT_CONFLICT' | 'DEADLINE_MISS' |
        'UNALLOCATED_PAGES' | 'SESSION_TOO_LONG' | 'INVALID_INPUT';
  severity: 'warning' | 'blocking';
  message: string;
  evidence: Record<string, string | number>;
}

interface AgentRun {
  id: string;
  goalId: string;
  seed: string;
  status: 'running' | 'needs_approval' | 'approved' | 'failed' | 'cancelled';
  attempts: number;
  trajectory: TrajectoryEvent[];
}
```

## 8. Local-first architecture

### Storage boundary

`DemoRepository` is the only persistence interface consumed by UI and agent code.
Its primary implementation uses IndexedDB. A memory implementation supports tests
and browsers where storage is blocked. Resetting the demo deletes only the
ReadMorrow database after checking its exact database name.

The database contains versioned stores for scenarios, goals, plans, runs,
trajectories, and preferences. It contains no authentication tokens, uploaded
files, contacts, or production data.

### Deterministic execution

Every run receives a fixed seed. Tool inputs and results are JSON-serializable.
Given the same case-pack version, seed, and runtime version, another machine must
produce the same plan, trajectory decisions, and evaluation score.

The default path performs no network request. A future remote-model adapter is
outside this submission's judged path and must not be required by any command,
claim, screenshot, or video demonstration.

## 9. Agent design

ReadMorrow uses one orchestrating agent because the task has one owner and one
goal. Independent "planner", "critic", and "calendar" personas would inflate the
component count without adding a meaningful boundary. Verification is a typed
tool with deterministic output, not a theatrical second agent.

### Agent loop

1. Observe the normalized goal and remembered user constraints.
2. Select the next permitted tool based on run state.
3. Record the tool request and response in the trajectory.
4. Evaluate whether the plan is complete and verified.
5. If blocking issues exist, attempt at most two repairs that do not change user
   intent.
6. If a goal change is required, create ranked alternatives and enter
   `needs_approval`.
7. Save only the option the user approves.

### Tools

| Tool | Responsibility |
|---|---|
| `normalizeGoal` | Validate dates, page counts, pace, duplicate blackout dates, and availability. |
| `estimateWorkload` | Convert remaining pages into difficulty-adjusted minutes with a documented formula. |
| `allocateSessions` | Build sessions without exceeding per-day availability or maximum session length. |
| `verifyPlan` | Check all hard constraints and return structured issues with evidence. |
| `repairPlan` | Rebalance sessions without changing deadline, scope, or available minutes. |
| `proposeAlternatives` | Create minimal goal-change options when repair cannot make the plan feasible. |
| `requestApproval` | Stop execution and expose the exact proposed change to the human. |
| `persistApprovedPlan` | Save only an explicitly approved plan to the local repository. |

### Memory

Memory is structured and inspectable, not a free-form chat transcript. It stores
the latest approved pace, preferred session length, blackout dates, and the reason
for a previous rejection. Custom-case memory remains local and can be cleared.
Fixed evaluation cases always start with empty memory.

### Error and retry policy

- Invalid input stops before planning and points to the failing field.
- A verifier failure may trigger no more than two repair attempts.
- The agent cannot quietly add time, extend a deadline, or remove required pages.
- An unexpected tool error ends with a recoverable failure state, exported
  trajectory, and retry action using the same seed.
- Cancellation stops between tool calls and never persists a proposed plan.

## 10. Trajectory design

Each event records:

```ts
interface TrajectoryEvent {
  id: string;
  runId: string;
  index: number;
  phase: 'observation' | 'tool_call' | 'tool_result' | 'decision' |
         'verification' | 'human_checkpoint' | 'final';
  label: string;
  summary: string;
  payload: Record<string, unknown>;
  createdAt: string;
}
```

The UI presents a human-readable timeline and a raw JSON download. Representative
trajectories committed under `evaluation/trajectories/` cover:

- a feasible plan completed on the first attempt;
- a plan repaired after verification finds overload;
- an infeasible goal stopped at human approval;
- a challenging case with a missed session and recovery proposal.

Payloads are bounded and redact arbitrary free text before export.

## 11. Baseline and evaluation

### Fair baseline

The baseline is a simple static scheduler, comparable to a spreadsheet template:
it divides remaining pages evenly across dates with non-zero availability. It does
not adjust for difficulty, enforce maximum session length, verify the final plan,
repair conflicts, remember preferences, or request approval.

Both baseline and agent receive the same normalized goal data. Both run locally
with no network access. The shared evaluator scores their final plan using the
same functions. Differences in available resources are documented.

### Evaluation pack

Twelve committed synthetic cases cover:

1. one short book with even availability;
2. two books with different difficulty;
3. weekend-only availability;
4. multiple blackout dates;
5. an impossible deadline;
6. a maximum-session constraint;
7. a partially completed book;
8. a zero-availability input error;
9. a leap across a month boundary;
10. a missed-session recovery;
11. optional and required reading mixed together;
12. the Amara demo case with conflicting constraints.

At least one case is deliberately challenging and discussed in the report.

### Metrics

**Primary metric: verified-plan success rate.** A case succeeds only if the result
allocates every required page or explicitly requests approval for an unavoidable
goal change, contains zero blocking verification issues, respects blackout dates,
availability, deadline, and session caps, and can be reproduced from its seed.

Secondary metrics:

- blocking constraint violations per case;
- unallocated required pages;
- overload minutes beyond declared availability;
- estimated human edits required before use;
- deterministic replay match rate;
- execution time in milliseconds.

No target percentage is written into documentation before the evaluator is run.
The generated report contains full case-level results, not only an average.

## 12. Testing strategy

- Unit tests for workload estimation, allocation, verification, repair, baseline,
  seeded IDs, schema migration, and scoring.
- Agent-loop tests for tool order, retry bound, cancellation, approval gating,
  and the rule that proposed plans cannot persist.
- Repository contract tests run against memory and IndexedDB implementations.
- Component tests for intake validation, trajectory readability, alternative
  selection, approval, and reset confirmation.
- End-to-end tests for the Amara path, evaluation page, offline reload, and clean
  first run with no `.env`.
- CI-parity verification: typecheck, lint, unit/integration tests, production build,
  evaluator, and focused Playwright smoke run.

Accessibility requirements include keyboard-complete operation, visible focus,
semantic progress/status announcements, contrast compliance, reduced motion, and
no color-only distinction between warnings and blocking issues.

## 13. Submission documentation

The final repository includes:

- `README.md`: user, bottleneck, value, architecture, quick start, evidence summary,
  disclosure, limitations, and links to every deliverable.
- `IMPROVEMENT_CHANGELOG.md`: baseline, meaningful experiments, evidence, decision,
  one removed experiment, final result, main failure mode, and hot take.
- `REPRODUCTION.md`: clean-environment commands, Node/npm versions, data, solution,
  baseline, evaluation, expected outputs, runtime, and cost (`$0` default path).
- `AGENTS.md`: concise contributor rules for the ReadMorrow agent, evaluation
  integrity, privacy, deterministic behavior, and verification commands.
- `design.md`: focused product/architecture source of truth consistent with this
  specification.
- `evaluation/cases/*.json`: 12 versioned synthetic inputs.
- `evaluation/results/`: generated JSON and human-readable comparison.
- `evaluation/trajectories/`: representative JSON trajectories for every agent
  used (ReadMorrow uses one).
- `docs/VIDEO_SCRIPT.md`: an under-five-minute shot-by-shot narration.

## 14. Video story

The video is designed for approximately 4 minutes 30 seconds:

1. **0:00-0:30:** identify Amara and the manual-planning bottleneck.
2. **0:30-0:55:** show the static baseline and its hidden overload.
3. **0:55-2:35:** run ReadMorrow from intake through tools, verification, and the
   human checkpoint.
4. **2:35-3:15:** approve an option and show the usable weekly plan plus recovery.
5. **3:15-3:55:** show the 12-case comparison with complete results.
6. **3:55-4:20:** show the improvement changelog, including a removed experiment.
7. **4:20-4:30:** state the main lesson and reproduction command.

The script must not claim the user will submit the project or that measured values
exist until the evaluator produces them.

## 15. Scope exclusions

The hackathon version does not include production authentication, cloud sync,
book-file uploads, PDF/EPUB reading, social feeds, chat, notifications, calendar
integration, remote model calls, payments, admin tooling, or deployment secrets.
These features do not improve the judged workflow enough to justify their risk or
reproduction burden.

## 16. Definition of done

The implementation is ready for handoff only when:

1. no visible or metadata reference to the original brand remains in the built
   hackathon experience;
2. the default build, demo, and evaluator run with `.env` absent;
3. the Amara workflow completes from a clean browser profile;
4. unapproved plans are proven not to persist;
5. all 12 cases run against baseline and agent with complete committed evidence;
6. representative trajectories are readable and replayable;
7. README, disclosure, changelog, reproduction guide, design, AGENTS, and video
   script agree with the implementation and measured results;
8. typecheck, lint, tests, build, evaluation, and end-to-end smoke checks pass;
9. the latest visual review shows no broken, clipped, inaccessible, or
   original-brand UI;
10. no credential, private key, `.env`, or real user data is present.

## 17. Design rationale and rejected approaches

### Selected: focused local-first agent workflow

This preserves the strongest parts of the existing interface while maximizing
the challenge's agent engineering, evidence, end-to-end quality, and
reproducibility criteria.

### Rejected: add a chatbot to the existing social reader

A generic chat surface would leave the agent's goal, tools, verification,
improvement metric, and final usable output underspecified.

### Rejected: keep the full Supabase application with seeded cloud data

That path would require credentials, remote infrastructure, more privacy review,
and a fragile reproduction process without improving the core demonstration.

### Rejected: multiple persona agents

The planning problem does not contain independent ownership boundaries that
justify multiple agents. A single trajectory plus deterministic verifier is
clearer, cheaper, easier to reproduce, and easier for judges to audit.

## 18. Specification self-review

- No TODO, TBD, placeholder metric, or unsupported result claim remains.
- The selected architecture matches the no-credential reproduction requirement.
- The single-agent claim matches the trajectory-deliverable requirement.
- The baseline and final solution share inputs and evaluation code.
- Consequential actions stop at an explicit human checkpoint.
- The pre-existing foundation is disclosed rather than rewritten as competition
  work.
- Scope is focused enough for one implementation plan with independently
  testable tasks.
