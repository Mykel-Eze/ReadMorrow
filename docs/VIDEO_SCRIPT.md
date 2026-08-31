# ReadMorrow 4:30 video script

Target length: 4 minutes 30 seconds. Record at 1080p, browser zoom 100%, with the app already built. Keep the terminal font large enough to read. This guide does not assume the video will be submitted.

## 0:00–0:30 — The person and bottleneck

**On screen:** Landing page. Pause on “A plan for the pages ahead,” then scroll to the baseline comparison preview.

**Narration:** “Amara has an exam deadline, 610 pages across two books, limited weekday time, technical material, and two dates when she cannot read. The normal solution is an equal page split. It looks organized, but it does not know whether the work fits. ReadMorrow is a local planning agent that makes those constraints executable and asks before changing the goal.”

## 0:30–0:55 — Fair baseline

**On screen:** Open `/evaluation`. Point to 45%, 32 blocking violations, and the fairness card.

**Narration:** “I use a fair, static baseline: divide raw pages across usable dates, then run the same verifier used for the agent. Across eleven valid planning cases, it verifies five plans—45 percent—and produces 32 blocking violations. Both systems receive the same normalized input. The twelfth case is deliberately invalid and is scored as a safe rejection.”

## 0:55–1:25 — Start Amara

**On screen:** Open **Demo**, choose **Open Amara’s case**, and slowly scan the prefilled intake: two books, deadline, pace, 60-minute cap, availability, blackout dates.

**Narration:** “The demonstration data is synthetic and versioned. No account, key, `.env`, or backend is involved. These are Amara’s declared constraints. The agent may propose changing them, but it cannot do that silently.”

**Action:** Choose **Build my plan**.

## 1:25–2:05 — Agent tools and verification

**On screen:** On the run page, expand “Normalize goal,” “Workload estimated,” “Draft verified,” and “Repair verified.”

**Narration:** “One orchestrating agent calls typed tools to normalize the goal, estimate difficulty-adjusted workload, allocate whole-page sessions, and verify every hard constraint. It gets two total planning attempts—an initial plan and one bounded repair. The trajectory records each observation, call, result, decision, and verifier outcome with stable ordering.”

**Fallback if loading is slow:** “The run is deterministic, so I can reload without changing the plan or trajectory.” Then reload once and continue.

## 2:05–2:35 — Human checkpoint

**On screen:** Show “The goal needs your approval,” the incomplete proposal, and all three alternative radios. Try the disabled approval button before selecting anything.

**Narration:** “The original scope does not fit the declared time. ReadMorrow stops. It offers focused scope, more daily time, or an extended deadline. The approval control remains unavailable until I select one exact tradeoff, and there are still zero approved plans in local storage.”

**Action:** Select **Read a focused scope**, then **Approve this change**.

## 2:35–3:15 — Usable output and recovery

**On screen:** Scan the approved dated sessions and totals. Select one **Missed YYYY-MM-DD** button and show the recovery status message.

**Narration:** “After approval, ReadMorrow reruns and verifies the selected goal, marks the sessions approved, and persists only that exact plan in IndexedDB. If a session is missed, recovery creates a separate proposal and reallocates only the missed pages. The approved plan remains unchanged as an audit record.”

## 3:15–3:55 — Complete evidence

**On screen:** Return to `/evaluation`. Show 100%, zero blocking violations, 100% exact replay, two approvals, then scroll through the full 12-row table.

**Narration:** “The final agent verifies 11 of 11 valid plans with zero blocking violations and 100 percent exact replay. Two cases require a human-approved goal change. I commit the complete case table, not only the aggregate, plus representative first-pass, repair, approval, and recovery artifacts.”

## 3:55–4:20 — Improvement decisions

**On screen:** Open `IMPROVEMENT_CHANGELOG.md` in the editor. Highlight difficulty adjustment, shared verifier, approval boundary, and “Removed experiment.”

**Narration:** “The changelog separates measured results from design evidence. Difficulty weighting stayed. The shared verifier and approval boundary stayed. A planner, critic, and calendar multi-persona experiment was removed before implementation because it added noise without a real ownership boundary.”

## 4:20–4:30 — Lesson and reproduction

**On screen:** Terminal with `npm ci && npm run evaluate`, then `REPRODUCTION.md` showing “Cost: $0.”

**Narration:** “My hot take: knowing when to stop is an agent capability. Reproduce the full result with `npm ci` and `npm run evaluate`. The default cost is zero.”

## Recording checklist

- Keep the total under five minutes; target 4:30.
- Show the synthetic/local-only disclosure at least once.
- Do not imply a remote language model is used.
- Do not claim the inherited frontend/PWA foundation was built during the challenge.
- Use only the metrics currently generated by `npm run evaluate`.
- Hide unrelated browser tabs, notifications, usernames, and filesystem paths.
- If a click is delayed, narrate the deterministic behavior rather than cutting to an unexplained state.
