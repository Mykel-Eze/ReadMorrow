# Submission checklist

This checklist maps the project to the supplied challenge brief. It is a preparation aid; it does not authorize or perform a submission.

## Problem and user value — 15 points

- [x] Specific user: students and busy professionals with reading deadlines.
- [x] Specific bottleneck: raw page division ignores difficulty and hard constraints.
- [x] Usable output: dated, approved reading sessions plus recovery.
- [x] Featured Amara case demonstrates an unavoidable tradeoff.

## Agent solution and engineering — 30 points

- [x] One purposeful orchestrating agent, not decorative personas.
- [x] Six typed tools with bounded JSON-serializable inputs and results.
- [x] Shared verifier defines completion and structured failure evidence.
- [x] Two-attempt maximum prevents looping.
- [x] Human checkpoint protects scope, time, and deadline changes.
- [x] Redacted, downloadable trajectory covers every agent phase.
- [x] IndexedDB repository with memory fallback and sandboxed consequences.

## End-to-end quality — 20 points

- [x] Landing → scenario → intake → run → approval → plan works.
- [x] Amara run survives same-browser reload.
- [x] Missed-session recovery creates a non-mutating proposal.
- [x] Mobile and desktop Playwright flows pass.
- [x] Accessible labels, keyboard controls, focus, status roles, and reduced motion.

## Measured improvement — 15 points

- [x] Fair equal-split baseline receives the same normalized input.
- [x] Primary metric is defined before presenting results.
- [x] 12 versioned cases include a challenge case and invalid-input guard.
- [x] Full case table is committed.
- [x] Result: 5/11 to 11/11 verified plans; 32 to 0 blocking violations.
- [x] Improvement changelog includes kept, revised, and removed decisions.

## Reproducibility — 15 points

- [x] `npm ci`, tests, build, evaluator, and browser checks documented.
- [x] No `.env`, credential, account, or paid service required.
- [x] Cost is $0 for the default path.
- [x] Deterministic seeds, stable IDs, stable trajectory timestamps, and 100% replay.
- [x] Generated results and representative artifacts are committed.

## Hot take — 5 points

- [x] Evidence-backed claim: verification and permission boundaries add more value here than extra agent personas.
- [x] Main failure mode is stated: plausible-looking but infeasible plans.

## Provenance and safety

- [x] README separates the pre-existing foundation from competition work.
- [x] All people and records are synthetic.
- [x] Consequences stay inside local browser storage.
- [x] No calendar, email, notification, upload, or remote-model action occurs.
- [x] No metric claim exceeds committed evaluator output.

## Before any optional upload

- [ ] Record the 4:30 script without private tabs, usernames, or local paths.
- [ ] Watch the entire export with audio on and captions checked.
- [ ] Confirm repository visibility and final commit intentionally.
- [ ] Re-run every verification command on the exact uploaded revision.
- [ ] Confirm competition terms and deadlines on the live organizer page.
