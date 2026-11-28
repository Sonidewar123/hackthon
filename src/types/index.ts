export type ActionStatus = 'clear' | 'needs_clarification' | 'tentative' | 'scope_conflict';
export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type TaskExecutionStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';
export type DriftLabel = 'aligned' | 'possible_drift' | 'not_enough_context';

export interface Project {
  id: string;
  name: string;
  brief: string;
  goals: string[];
  constraints: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProposedAction {
  id: string;
  projectId: string;
  text: string;
  owner: string; // Name or "Unassigned"
  deadline: string; // Specific date/time or "No deadline stated"
  status: ActionStatus;
  confidence: ConfidenceLevel;
  confidenceReason: string;
  sourceQuote: string;
  issues: string[];
  isConfirmed: boolean;
  isDismissed: boolean;
  suggestedAt: string;
  scopeConflictReason?: string;
}

export interface ConfirmedAction {
  id: string;
  projectId: string;
  text: string;
  owner: string;
  deadline: string;
  status: TaskExecutionStatus;
  sourceMeeting: string;
  sourceQuote: string;
  confirmedAt: string;
  notes?: string;
  isOverdue?: boolean;
}

export interface DriftAssessment {
  id: string;
  projectId: string;
  updateText: string;
  label: DriftLabel;
  relevantGoalOrConstraint: string;
  reason: string;
  confidence: ConfidenceLevel;
  whyExplanation: string;
  userFeedback?: 'useful' | 'dismissed' | null;
  userContext?: string;
  reviewedAt: string;
  createdAt: string;
}

export interface BenchmarkResult {
  metric: string;
  target: string;
  actual: string;
  passed: boolean;
  explanation: string;
  sampleCount: number;
}
