import type { AgentRun, EvaluationCase, PlanningGoal, PlanProposal } from '@/domain/types';

export type RepositoryMode = 'indexeddb' | 'memory';

export interface DemoRepository {
  initialize(): Promise<void>;
  listScenarios(): Promise<EvaluationCase[]>;
  saveGoal(goal: PlanningGoal): Promise<void>;
  getGoal(id: string): Promise<PlanningGoal | null>;
  saveRun(run: AgentRun): Promise<void>;
  getRun(id: string): Promise<AgentRun | null>;
  listRuns(): Promise<AgentRun[]>;
  saveProposal(proposal: PlanProposal): Promise<void>;
  getProposal(id: string): Promise<PlanProposal | null>;
  listProposals(): Promise<PlanProposal[]>;
  approvePlan(proposalId: string, approvedAt: string): Promise<PlanProposal>;
  listApprovedPlans(): Promise<PlanProposal[]>;
  reset(): Promise<void>;
}
