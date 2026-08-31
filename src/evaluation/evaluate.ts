import { resumeWithApproval, runAgent, type AgentRunResult } from '@/agent/runtime';
import { createBaseline } from '@/domain/baseline';
import { scorePlan } from '@/domain/scoring';
import { normalizeGoal, stableId } from '@/domain/schema';
import type { EvaluationCase, EvaluationMetrics, PlanProposal } from '@/domain/types';

export interface EvaluationOutcome {
  inputDigest: string;
  status: string;
  metrics: EvaluationMetrics;
  issueCodes: string[];
  selectedAlternative: string | null;
  outputDigest: string;
}

export interface CaseEvaluation {
  caseId: string;
  title: string;
  challenge: boolean;
  valid: boolean;
  handledAsExpected: boolean;
  baseline: EvaluationOutcome;
  agent: EvaluationOutcome;
}

export interface EvaluationReport {
  generatedBy: string;
  primaryMetric: string;
  methodology: string;
  summary: {
    totalCases: number;
    validCases: number;
    invalidCases: number;
    baselineVerifiedPlans: number;
    agentVerifiedPlans: number;
    baselineVerifiedRate: number;
    agentVerifiedRate: number;
    baselineBlockingViolations: number;
    agentBlockingViolations: number;
    agentGoalChangesRequiringApproval: number;
    replayRate: number;
  };
  cases: CaseEvaluation[];
}

const failedMetrics = (): EvaluationMetrics => ({ verifiedPlanSuccess: false, blockingViolations: 0, unallocatedRequiredPages: 0, overloadMinutes: 0, estimatedHumanEdits: 0, replayMatched: true, executionMs: 0 });
const digest = (value: unknown) => stableId('digest', JSON.stringify(value));

async function approveForEvaluation(result: AgentRunResult) {
  if (!result.proposal) return result;
  const alternativeId = result.proposal.alternatives[0]?.id;
  return resumeWithApproval({ result, alternativeId, approvedAt: '2026-08-31T12:00:00.000Z' });
}

function proposalDigest(proposal: PlanProposal | null) {
  return digest(proposal ? { goal: proposal.goal, sessions: proposal.sessions, issues: proposal.issues, selectedAlternativeId: proposal.selectedAlternativeId } : null);
}

export async function evaluateCase(evaluationCase: EvaluationCase): Promise<CaseEvaluation> {
  const rawDigest = digest(evaluationCase.goal);
  let goal;
  try {
    goal = normalizeGoal(evaluationCase.goal);
  } catch {
    const agentRun = await runAgent({ goal: evaluationCase.goal, seed: evaluationCase.seed });
    const outcome: EvaluationOutcome = { inputDigest: rawDigest, status: 'rejected_invalid_input', metrics: failedMetrics(), issueCodes: ['INVALID_INPUT'], selectedAlternative: null, outputDigest: digest(null) };
    return { caseId: evaluationCase.id, title: evaluationCase.title, challenge: evaluationCase.challenge, valid: false, handledAsExpected: agentRun.run.status === 'failed', baseline: outcome, agent: { ...outcome, status: agentRun.run.status } };
  }

  const inputDigest = digest(goal);
  const baselineProposal = createBaseline(goal);
  const baselineMetrics = scorePlan(goal, baselineProposal, { replayMatched: true, executionMs: 0 });
  const pending = await runAgent({ goal, seed: evaluationCase.seed });
  const approved = await approveForEvaluation(pending);
  const replayPending = await runAgent({ goal, seed: evaluationCase.seed });
  const replayApproved = await approveForEvaluation(replayPending);
  const replayMatched = proposalDigest(approved.proposal) === proposalDigest(replayApproved.proposal);
  const selectedAlternative = approved.proposal?.selectedAlternativeId ?? null;
  const agentMetrics = approved.proposal ? scorePlan(approved.proposal.goal, approved.proposal, { replayMatched, executionMs: 0 }) : failedMetrics();
  agentMetrics.estimatedHumanEdits = selectedAlternative ? 1 : 0;

  return {
    caseId: evaluationCase.id,
    title: evaluationCase.title,
    challenge: evaluationCase.challenge,
    valid: true,
    handledAsExpected: true,
    baseline: { inputDigest, status: baselineMetrics.verifiedPlanSuccess ? 'verified' : 'violations', metrics: baselineMetrics, issueCodes: baselineProposal.issues.map((issue) => issue.code), selectedAlternative: null, outputDigest: proposalDigest(baselineProposal) },
    agent: { inputDigest, status: approved.run.status, metrics: agentMetrics, issueCodes: approved.proposal?.issues.map((issue) => issue.code) ?? [], selectedAlternative, outputDigest: proposalDigest(approved.proposal) },
  };
}

export async function evaluateAll(cases: EvaluationCase[]): Promise<EvaluationReport> {
  const results = await Promise.all(cases.map(evaluateCase));
  const valid = results.filter((entry) => entry.valid);
  const baselineVerifiedPlans = valid.filter((entry) => entry.baseline.metrics.verifiedPlanSuccess).length;
  const agentVerifiedPlans = valid.filter((entry) => entry.agent.metrics.verifiedPlanSuccess).length;
  return {
    generatedBy: 'npm run evaluate',
    primaryMetric: 'Verified plan success: zero blocking verifier issues and exact deterministic replay.',
    methodology: 'Baseline and agent receive the same normalized goal. Invalid input is reported separately. Goal-changing agent alternatives count as one human edit and are approved deterministically for offline evaluation.',
    summary: {
      totalCases: results.length,
      validCases: valid.length,
      invalidCases: results.length - valid.length,
      baselineVerifiedPlans,
      agentVerifiedPlans,
      baselineVerifiedRate: valid.length ? baselineVerifiedPlans / valid.length : 0,
      agentVerifiedRate: valid.length ? agentVerifiedPlans / valid.length : 0,
      baselineBlockingViolations: valid.reduce((sum, entry) => sum + entry.baseline.metrics.blockingViolations, 0),
      agentBlockingViolations: valid.reduce((sum, entry) => sum + entry.agent.metrics.blockingViolations, 0),
      agentGoalChangesRequiringApproval: valid.reduce((sum, entry) => sum + entry.agent.metrics.estimatedHumanEdits, 0),
      replayRate: valid.length ? valid.filter((entry) => entry.agent.metrics.replayMatched).length / valid.length : 0,
    },
    cases: results,
  };
}
