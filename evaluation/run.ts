import { mkdir, writeFile } from 'node:fs/promises';
import { evaluationCases } from '../src/data/scenarios';
import { evaluateAll } from '../src/evaluation/evaluate';
import { runAgent } from '../src/agent/runtime';
import { createRecoveryProposal } from '../src/features/plan/recovery';
import { resumeWithApproval } from '../src/agent/runtime';

const report = await evaluateAll(evaluationCases);
await mkdir('evaluation/results', { recursive: true });
await mkdir('evaluation/trajectories', { recursive: true });
await writeFile('evaluation/results/comparison.json', `${JSON.stringify(report, null, 2)}\n`);

const percent = (value: number) => `${Math.round(value * 100)}%`;
const markdown = `# ReadMorrow evaluation\n\nPrimary metric: **${report.primaryMetric}**\n\n| Measure | Equal-split baseline | ReadMorrow |\n| --- | ---: | ---: |\n| Verified plans (${report.summary.validCases} valid cases) | ${report.summary.baselineVerifiedPlans}/${report.summary.validCases} (${percent(report.summary.baselineVerifiedRate)}) | ${report.summary.agentVerifiedPlans}/${report.summary.validCases} (${percent(report.summary.agentVerifiedRate)}) |\n| Blocking violations | ${report.summary.baselineBlockingViolations} | ${report.summary.agentBlockingViolations} |\n| Exact replay | n/a | ${percent(report.summary.replayRate)} |\n| Goal changes requiring approval | n/a | ${report.summary.agentGoalChangesRequiringApproval} |\n\nOne additional synthetic case intentionally contains invalid availability and is counted as a safe rejection, not as a planning-success case.\n\n${report.methodology}\n`;
await writeFile('evaluation/results/comparison.md', markdown);

const firstPass = await runAgent({ goal: evaluationCases[0].goal, seed: evaluationCases[0].seed });
const repaired = await runAgent({ goal: evaluationCases[4].goal, seed: evaluationCases[4].seed });
const approval = await runAgent({ goal: evaluationCases[11].goal, seed: evaluationCases[11].seed });
await writeFile('evaluation/trajectories/first-pass.json', `${JSON.stringify(firstPass.run.trajectory, null, 2)}\n`);
await writeFile('evaluation/trajectories/repaired.json', `${JSON.stringify(repaired.run.trajectory, null, 2)}\n`);
await writeFile('evaluation/trajectories/needs-approval.json', `${JSON.stringify(approval.run.trajectory, null, 2)}\n`);

const approved = await resumeWithApproval({ result: firstPass, approvedAt: '2026-08-31T12:00:00.000Z' });
const recovery = createRecoveryProposal(approved.proposal!.goal, approved.proposal!, approved.proposal!.sessions[0].id, 'evaluation-recovery');
await writeFile('evaluation/trajectories/recovery.json', `${JSON.stringify({ type: 'recovery_proposal', sourcePlanId: approved.proposal!.id, proposal: recovery }, null, 2)}\n`);

console.log(markdown);
