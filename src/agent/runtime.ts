import type { AgentRun, PlanProposal } from '@/domain/types';
import { stableId } from '@/domain/schema';
import { createToolRegistry, type ToolRegistry } from './tools';
import { createTrajectory, exportTrajectory } from './trajectory';

export interface AgentRunResult {
  run: AgentRun;
  proposal: PlanProposal | null;
}

export interface AgentRunInput {
  goal: unknown;
  seed: string;
  tools?: ToolRegistry;
  persistApprovedPlan?: (proposal: PlanProposal) => Promise<void> | void;
}

export interface ApprovalInput {
  result: AgentRunResult;
  alternativeId?: string;
  approvedAt: string;
  persistApprovedPlan?: (proposal: PlanProposal) => Promise<void> | void;
  tools?: ToolRegistry;
}

function blockingCount(proposal: PlanProposal): number {
  return proposal.issues.filter((issue) => issue.severity === 'blocking').length;
}

export async function runAgent(input: AgentRunInput): Promise<AgentRunResult> {
  const tools = input.tools ?? createToolRegistry();
  const runId = stableId('run', input.seed);
  const trajectory = createTrajectory(runId);
  trajectory.add('observation', 'Goal received', 'Captured the declared reading goal and constraints.', { seed: input.seed });

  try {
    trajectory.add('tool_call', 'Normalize goal', 'Validating dates, page counts, availability, and limits.');
    const goal = tools.normalizeGoal(input.goal);
    const workload = tools.estimateWorkload(goal);
    trajectory.add('tool_result', 'Workload estimated', 'Compared required work with declared reading time.', { ...workload });
    trajectory.add('tool_call', 'Allocate sessions', 'Building a deterministic, constraint-aware draft.', { goalId: goal.id });
    let proposal = tools.allocateSessions(goal, input.seed);
    let attempts = 1;
    trajectory.add('verification', 'Draft verified', `Found ${blockingCount(proposal)} blocking issue(s).`, { issues: proposal.issues });

    if (blockingCount(proposal) > 0 && attempts < 2) {
      trajectory.add('decision', 'Repair draft', 'A bounded repair pass will rebalance the proposal without silently changing the goal.');
      proposal = tools.repairPlan(goal, proposal, input.seed);
      attempts += 1;
      trajectory.add('verification', 'Repair verified', `Repair left ${blockingCount(proposal)} blocking issue(s).`, { issues: proposal.issues });
    }

    if (blockingCount(proposal) > 0) {
      const alternatives = tools.proposeAlternatives(goal, proposal.issues);
      proposal = { ...proposal, alternatives };
      trajectory.add('decision', 'Alternatives proposed', 'The original goal is infeasible; goal-changing options require a human choice.', {
        alternativeIds: alternatives.map((alternative) => alternative.id),
      });
    }

    trajectory.add('human_checkpoint', 'Approval required', 'No plan is persisted until the reader explicitly approves this exact proposal or alternative.', {
      proposalId: proposal.id,
    });
    const run: AgentRun = {
      id: runId,
      goalId: goal.id,
      seed: input.seed,
      status: 'needs_approval',
      attempts,
      trajectory: exportTrajectory(trajectory.events()),
    };
    return { run, proposal };
  } catch (error) {
    trajectory.add('final', 'Input rejected', 'The agent stopped safely because the goal did not pass validation.', {
      reason: error instanceof Error ? error.message : 'Unknown validation error',
    });
    return {
      run: {
        id: runId,
        goalId: 'invalid',
        seed: input.seed,
        status: 'failed',
        attempts: 0,
        trajectory: exportTrajectory(trajectory.events()),
      },
      proposal: null,
    };
  }
}

export async function resumeWithApproval(input: ApprovalInput): Promise<AgentRunResult> {
  const { result } = input;
  if (!result.proposal || result.run.status !== 'needs_approval') throw new Error('This run is not awaiting approval.');
  const tools = input.tools ?? createToolRegistry();
  const trajectory = createTrajectory(result.run.id, result.run.trajectory);
  let proposal = result.proposal;

  if (proposal.alternatives.length > 0) {
    if (!input.alternativeId) throw new Error('Choose an exact alternative before approval.');
    const alternative = proposal.alternatives.find((option) => option.id === input.alternativeId);
    if (!alternative) throw new Error('The selected alternative does not belong to this proposal.');
    const selected = tools.allocateSessions(alternative.goal, `${result.run.seed}:${alternative.id}`);
    proposal = {
      ...selected,
      goalId: result.proposal.goalId,
      alternatives: result.proposal.alternatives,
      selectedAlternativeId: alternative.id,
    };
  } else if (input.alternativeId) {
    throw new Error('This proposal has no goal-changing alternatives.');
  }

  const issues = tools.verifyPlan(proposal.goal, proposal.sessions);
  if (issues.some((issue) => issue.severity === 'blocking')) throw new Error('The selected plan is not safe to approve.');
  proposal = {
    ...proposal,
    issues,
    approvedAt: input.approvedAt,
    sessions: proposal.sessions.map((session) => ({ ...session, status: 'approved' as const })),
  };
  trajectory.add('human_checkpoint', 'Plan approved', 'The reader approved the exact proposal shown at the checkpoint.', {
    proposalId: proposal.id,
    selectedAlternativeId: proposal.selectedAlternativeId,
  });
  trajectory.add('final', 'Approved plan persisted', 'The verified plan may now be stored locally.', { proposalId: proposal.id });
  await input.persistApprovedPlan?.(proposal);

  return {
    proposal,
    run: {
      ...result.run,
      status: 'approved',
      trajectory: exportTrajectory(trajectory.events()),
    },
  };
}
