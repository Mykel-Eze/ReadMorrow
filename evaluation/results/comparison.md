# ReadMorrow evaluation

Primary metric: **Verified plan success: zero blocking verifier issues and exact deterministic replay.**

| Measure | Equal-split baseline | ReadMorrow |
| --- | ---: | ---: |
| Verified plans (11 valid cases) | 5/11 (45%) | 11/11 (100%) |
| Blocking violations | 32 | 0 |
| Exact replay | n/a | 100% |
| Goal changes requiring approval | n/a | 2 |

One additional synthetic case intentionally contains invalid availability and is counted as a safe rejection, not as a planning-success case.

Baseline and agent receive the same normalized goal. Invalid input is reported separately. Goal-changing agent alternatives count as one human edit and are approved deterministically for offline evaluation.
