export type Difficulty = 'light' | 'standard' | 'technical';
export type RunStatus = 'running' | 'needs_approval' | 'approved' | 'failed' | 'cancelled';
export type IssueCode = 'OVER_CAPACITY' | 'BLACKOUT_CONFLICT' | 'DEADLINE_MISS' | 'UNALLOCATED_PAGES' | 'SESSION_TOO_LONG' | 'INVALID_INPUT';

export interface ReadingItemInput {
  id?: string;
  title: string;
  totalPages: number;
  remainingPages: number;
  difficulty: Difficulty;
  required: boolean;
}

export interface ReadingItem extends Omit<ReadingItemInput, 'id'> { id: string }

export interface AvailabilityWindow { date: string; minutes: number }

export interface PlanningGoalInput {
  id?: string;
  readerName: string;
  deadline: string;
  items: ReadingItemInput[];
  pacePagesPerHour: number;
  maxSessionMinutes: number;
  availability: AvailabilityWindow[];
  blackoutDates: string[];
}

export interface PlanningGoal extends Omit<PlanningGoalInput, 'id' | 'items'> {
  id: string;
  items: ReadingItem[];
}

export interface PlanSession {
  id: string;
  date: string;
  itemId: string;
  pages: number;
  estimatedMinutes: number;
  status: 'proposed' | 'approved' | 'completed' | 'missed';
}

export interface VerificationIssue {
  code: IssueCode;
  severity: 'warning' | 'blocking';
  message: string;
  evidence: Record<string, string | number>;
}

export interface GoalAlternative {
  id: string;
  kind: 'reduce_scope' | 'add_time' | 'extend_deadline';
  label: string;
  description: string;
  goal: PlanningGoal;
}

export interface PlanProposal {
  id: string;
  goalId: string;
  goal: PlanningGoal;
  sessions: PlanSession[];
  issues: VerificationIssue[];
  rationale: string[];
  alternatives: GoalAlternative[];
  selectedAlternativeId: string | null;
  approvedAt: string | null;
}

export type TrajectoryPhase = 'observation' | 'tool_call' | 'tool_result' | 'decision' | 'verification' | 'human_checkpoint' | 'final';

export interface TrajectoryEvent {
  id: string;
  runId: string;
  index: number;
  phase: TrajectoryPhase;
  label: string;
  summary: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface AgentRun {
  id: string;
  goalId: string;
  seed: string;
  status: RunStatus;
  attempts: number;
  trajectory: TrajectoryEvent[];
}

export interface EvaluationCase {
  id: string;
  version: 1;
  title: string;
  seed: string;
  challenge: boolean;
  tags: string[];
  goal: PlanningGoalInput;
}

export interface EvaluationMetrics {
  verifiedPlanSuccess: boolean;
  blockingViolations: number;
  unallocatedRequiredPages: number;
  overloadMinutes: number;
  estimatedHumanEdits: number;
  replayMatched: boolean;
  executionMs: number;
}
