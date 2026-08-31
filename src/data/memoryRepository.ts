import type { AgentRun, EvaluationCase, PlanningGoal, PlanProposal } from '@/domain/types';
import { evaluationCases } from './scenarios';
import type { DemoRepository } from './repository';

const copy = <T,>(value: T): T => structuredClone(value);

export class MemoryDemoRepository implements DemoRepository {
  private scenarios = new Map<string, EvaluationCase>();
  private goals = new Map<string, PlanningGoal>();
  private runs = new Map<string, AgentRun>();
  private proposals = new Map<string, PlanProposal>();

  async initialize() {
    if (this.scenarios.size === 0) evaluationCases.forEach((scenario) => this.scenarios.set(scenario.id, copy(scenario)));
  }

  async listScenarios() { return copy([...this.scenarios.values()]); }
  async saveGoal(goal: PlanningGoal) { this.goals.set(goal.id, copy(goal)); }
  async getGoal(id: string) { return copy(this.goals.get(id) ?? null); }
  async saveRun(run: AgentRun) { this.runs.set(run.id, copy(run)); }
  async getRun(id: string) { return copy(this.runs.get(id) ?? null); }
  async listRuns() { return copy([...this.runs.values()]); }
  async saveProposal(proposal: PlanProposal) { this.proposals.set(proposal.id, copy(proposal)); }
  async getProposal(id: string) { return copy(this.proposals.get(id) ?? null); }
  async listProposals() { return copy([...this.proposals.values()]); }

  async approvePlan(proposalId: string, approvedAt: string) {
    const proposal = this.proposals.get(proposalId);
    if (!proposal) throw new Error('Proposal not found.');
    if (proposal.issues.some((issue) => issue.severity === 'blocking')) throw new Error('A proposal with blocking issues cannot be approved.');
    const approved: PlanProposal = {
      ...proposal,
      approvedAt,
      sessions: proposal.sessions.map((session) => ({ ...session, status: 'approved' })),
    };
    this.proposals.set(proposalId, copy(approved));
    return copy(approved);
  }

  async listApprovedPlans() {
    return copy([...this.proposals.values()].filter((proposal) => proposal.approvedAt !== null));
  }

  async reset() {
    this.goals.clear();
    this.runs.clear();
    this.proposals.clear();
    this.scenarios.clear();
    await this.initialize();
  }
}
