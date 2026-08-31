# Improvement changelog

This changelog distinguishes measured comparison from design decisions. Final numbers come only from `evaluation/results/comparison.json`.

## 0. Fair baseline: equal page split

**Tried:** Divide raw remaining pages as evenly as possible across usable dates. Feed the resulting sessions to the same verifier used by ReadMorrow.

**Why:** This approximates the spreadsheet/template method a reader can build without an agent. It is intentionally simple but receives identical normalized input.

**Evidence:** 5 of 11 valid cases verified (45%). The plans produced 32 blocking issues across blackout, daily capacity, session length, and unallocated-page checks.

**Decision:** Keep as the comparison baseline. It is understandable, reproducible, and exposes the bottleneck without being artificially broken.

## 1. Difficulty-adjusted workload

**Tried:** Convert pages to estimated minutes using declared pace and fixed multipliers: light 0.8, standard 1, technical 1.35. Round time up and whole-page capacity down.

**Why:** A raw page is not a stable unit of effort across an illustrated overview and a technical handbook.

**Evidence:** Unit tests lock the formula and its conservative rounding. Mixed-difficulty cases are present in the committed pack. This iteration was not preserved as a separate full-suite score, so no standalone percentage is claimed.

**Decision:** Keep. It supplies the planner with a meaningful effort estimate while remaining inspectable.

## 2. Shared verifier and bounded repair

**Tried:** Check every plan for blackout dates, deadlines, daily overload, session caps, and unallocated required pages. Allow one repair after the initial allocation, for two total attempts.

**Why:** A plausible schedule is not necessarily feasible. The system needs an explicit completion condition and a retry bound.

**Evidence:** The final agent outcome contains zero blocking issues across 11 valid cases, and runtime tests prove attempts never exceed two. The verifier also judges the baseline, preventing metric drift.

**Decision:** Keep. Verification—not another persona—provides the biggest trust improvement.

## 3. Exact human approval boundary

**Tried:** When the declared goal cannot fit, preserve it, offer scope/time/deadline alternatives, disable approval until one exact option is selected, re-verify that option, then persist.

**Why:** Reducing pages or extending a deadline changes user intent. The agent may explain that tradeoff but cannot own it.

**Evidence:** Two of 11 valid cases require one goal-changing human edit. Component and repository tests prove zero approved plans before selection and one after explicit approval.

**Decision:** Keep. The extra click is intentional evidence of user control.

## Removed experiment: multiple planning personas

**Tried:** A paper architecture split the workflow into planner, critic, and calendar personas.

**Why considered:** Multiple agents can make specialization visible in a demo.

**Evidence:** The roles shared one input, one goal owner, and no independent side-effect boundary. They added trajectory noise and made reproducibility harder without creating a new capability. The experiment was removed before production implementation, so no score is attributed to it.

**Decision:** Remove. Use one orchestrator plus typed tools and a deterministic verifier.

## 4. Final combined system

**Tried:** Constraint-aware allocation, shared verification, bounded repair, explicit alternatives, local approval persistence, exact replay, and missed-session recovery.

**Evidence:** ReadMorrow verifies 11/11 valid cases (100%), produces zero blocking violations, and replays 100% of outcomes exactly. The equal-split baseline verifies 5/11 and produces 32 blocking violations. The twelfth case is an expected safe invalid-input rejection. Mobile and desktop browser tests confirm the Amara run makes no backend request and survives reload.

**Decision:** Keep as the submission implementation.

## Main observed failure mode

The dominant baseline failure is not a crash; it is a tidy-looking plan that exceeds real capacity or leaves required pages unfinished. That is dangerous because the reader discovers the error late. ReadMorrow moves that failure forward to an inspectable verifier result and permission checkpoint.

## Hot take

Adding more agent personas would have made the demo look busier. Adding a verifier and a permission boundary made it measurably more useful. In workflows that can change a person’s goal, knowing when to stop is an agent capability.
