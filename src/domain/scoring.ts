import type { EvaluationMetrics, PlanningGoal, PlanProposal } from './types';

export function scorePlan(_goal: PlanningGoal, proposal: PlanProposal, context: { replayMatched: boolean; executionMs: number }): EvaluationMetrics {
  const blocking = proposal.issues.filter((issue) => issue.severity === 'blocking');
  return {
    verifiedPlanSuccess: blocking.length === 0 && context.replayMatched,
    blockingViolations: blocking.length,
    unallocatedRequiredPages: blocking.filter((issue) => issue.code === 'UNALLOCATED_PAGES').reduce((sum, issue) => sum + Number(issue.evidence.pages ?? 0), 0),
    overloadMinutes: blocking.filter((issue) => issue.code === 'OVER_CAPACITY').reduce((sum, issue) => sum + Number(issue.evidence.overloadMinutes ?? 0), 0),
    estimatedHumanEdits: blocking.length + proposal.alternatives.length,
    replayMatched: context.replayMatched,
    executionMs: context.executionMs,
  };
}
