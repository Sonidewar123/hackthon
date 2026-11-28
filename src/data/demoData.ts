import type { Project, ProposedAction, ConfirmedAction, DriftAssessment } from '../types';

export const DEMO_PROJECT_ID = 'demo-onboarding-guide';

export const SEEDED_PROJECT: Project = {
  id: DEMO_PROJECT_ID,
  name: 'Lightweight Onboarding Guide',
  brief:
    'Launch a lightweight onboarding guide for new customers. The first release should help customers complete setup without a live training call. Do not build a full customer support portal.',
  goals: [
    'Launch a lightweight onboarding guide for new customers',
    'Help customers complete setup without a live training call in the first release',
    'Validate the draft guide with real customer setup trials',
  ],
  constraints: [
    'Do not build a full customer support portal',
    'Avoid requiring synchronous live training sessions for customer onboarding',
    'Keep development strictly focused on the self-serve onboarding guide checklist',
  ],
  createdAt: '2026-11-20T10:00:00Z',
  updatedAt: '2026-11-28T10:00:00Z',
};

export const SEEDED_MEETING_TRANSCRIPT =
  "Maya will draft the setup checklist by Friday. We should look into making onboarding better. Dev, could you check whether the current setup flow needs screenshots? Let's add a full support portal while we're at it. I'll ask three new customers to try the draft next week.";

export const SEEDED_PROPOSED_ACTIONS: ProposedAction[] = [
  {
    id: 'prop-1',
    projectId: DEMO_PROJECT_ID,
    text: 'Draft the setup checklist',
    owner: 'Maya',
    deadline: 'Friday',
    status: 'clear',
    confidence: 'high',
    confidenceReason:
      'Direct explicit commitment naming Maya as the owner with a specific deadline (Friday) and concrete verb-led task.',
    sourceQuote: 'Maya will draft the setup checklist by Friday.',
    issues: [],
    isConfirmed: false,
    isDismissed: false,
    suggestedAt: '2026-11-28T10:30:00Z',
  },
  {
    id: 'prop-2',
    projectId: DEMO_PROJECT_ID,
    text: 'Improve onboarding',
    owner: 'Unassigned',
    deadline: 'No deadline stated',
    status: 'needs_clarification',
    confidence: 'medium',
    confidenceReason:
      'Flagged because the action outcome is vague ("making onboarding better"), no specific owner is committed ("we should"), and no deadline is given.',
    sourceQuote: 'We should look into making onboarding better.',
    issues: [
      'Outcome is vague: no defined deliverable or measurable outcome',
      'Missing owner: "we should" does not name an accountable individual',
      'Missing deadline: no timeframe specified',
    ],
    isConfirmed: false,
    isDismissed: false,
    suggestedAt: '2026-11-28T10:30:00Z',
  },
  {
    id: 'prop-3',
    projectId: DEMO_PROJECT_ID,
    text: 'Check whether the setup flow needs screenshots',
    owner: 'Dev',
    deadline: 'No deadline stated',
    status: 'tentative',
    confidence: 'medium',
    confidenceReason:
      'Identified Dev as requested actor, but preserved uncertainty because it was phrased as a question/tentative exploration ("could you check") rather than a confirmed commitment.',
    sourceQuote:
      'Dev, could you check whether the current setup flow needs screenshots?',
    issues: [
      'Tentative commitment: phrased as a polite inquiry/suggestion ("could you check")',
      'Missing deadline: no target date stated',
    ],
    isConfirmed: false,
    isDismissed: false,
    suggestedAt: '2026-11-28T10:30:00Z',
  },
  {
    id: 'prop-4',
    projectId: DEMO_PROJECT_ID,
    text: 'Add a full support portal',
    owner: 'Unassigned',
    deadline: 'No deadline stated',
    status: 'scope_conflict',
    confidence: 'low',
    confidenceReason:
      'Warning: This proposal appears in direct conflict with the project constraints ("Do not build a full customer support portal"). Held for review.',
    sourceQuote: "Let's add a full support portal while we're at it.",
    issues: [
      'Potential scope conflict: Brief explicitly states "Do not build a full customer support portal"',
      'Missing owner: conversational suggestion without assigned ownership',
      'Missing deadline: no timeframe stated',
    ],
    scopeConflictReason:
      'Constraint violation: Brief explicitly forbids building a full customer support portal.',
    isConfirmed: false,
    isDismissed: false,
    suggestedAt: '2026-11-28T10:30:00Z',
  },
  {
    id: 'prop-5',
    projectId: DEMO_PROJECT_ID,
    text: 'Ask three new customers to try the draft',
    owner: 'Unassigned',
    deadline: 'Next week',
    status: 'needs_clarification',
    confidence: 'medium',
    confidenceReason:
      'Action and deadline are clear, but speaker identity "I" cannot be verified without speaker attribution. Owner left Unassigned to avoid inventing an owner.',
    sourceQuote: "I'll ask three new customers to try the draft next week.",
    issues: [
      'Speaker identity unresolved: pronoun "I" requires meeting participant clarification',
      'Relative deadline: "Next week" requires anchoring to the meeting date',
    ],
    isConfirmed: false,
    isDismissed: false,
    suggestedAt: '2026-11-28T10:30:00Z',
  },
];

export const SEEDED_CONFIRMED_ACTIONS: ConfirmedAction[] = [
  {
    id: 'conf-1',
    projectId: DEMO_PROJECT_ID,
    text: 'Draft the setup checklist',
    owner: 'Maya',
    deadline: '2026-11-27', // Set intentionally to demonstrate overdue detection
    status: 'completed',
    sourceMeeting: 'Sprint Kickoff & Scope Alignment',
    sourceQuote: 'Maya will draft the setup checklist by Friday.',
    confirmedAt: '2026-11-24T14:20:00Z',
    notes: 'First draft reviewed with design team.',
  },
  {
    id: 'conf-2',
    projectId: DEMO_PROJECT_ID,
    text: 'Review setup flow steps for potential screenshot needs',
    owner: 'Dev',
    deadline: '2026-11-29',
    status: 'in_progress',
    sourceMeeting: 'Sprint Kickoff & Scope Alignment',
    sourceQuote:
      'Dev, could you check whether the current setup flow needs screenshots?',
    confirmedAt: '2026-11-24T14:22:00Z',
    notes: 'Assessing steps 3 and 4 where users historically drop off.',
  },
  {
    id: 'conf-3',
    projectId: DEMO_PROJECT_ID,
    text: 'Recruit three beta customers for setup guide walkthrough',
    owner: 'Sarah (Project Lead)',
    deadline: '2026-11-25', // Past date to trigger overdue alert
    status: 'pending',
    sourceMeeting: 'Sprint Kickoff & Scope Alignment',
    sourceQuote: "I'll ask three new customers to try the draft next week.",
    confirmedAt: '2026-11-24T14:25:00Z',
    notes: 'Speaker resolved to Sarah. Overdue check: 3 days past target.',
    isOverdue: true,
  },
];

export const SEEDED_DRIFT_ASSESSMENTS: DriftAssessment[] = [
  {
    id: 'drift-1',
    projectId: DEMO_PROJECT_ID,
    updateText: 'Drafted the setup checklist and tested it with a new customer.',
    label: 'aligned',
    relevantGoalOrConstraint:
      'Goal: Launch a lightweight onboarding guide for new customers / complete setup without a live training call.',
    reason:
      'Directly advances the primary goal of creating a self-serve setup checklist and validating customer onboarding.',
    confidence: 'high',
    whyExplanation:
      'The update describes tangible completion and initial customer testing of the core deliverable specified in the project brief. No out-of-scope activities are mentioned.',
    userFeedback: 'useful',
    reviewedAt: '2026-11-28T11:00:00Z',
    createdAt: '2026-11-28T11:00:00Z',
  },
  {
    id: 'drift-2',
    projectId: DEMO_PROJECT_ID,
    updateText: 'Started building a full customer support portal.',
    label: 'possible_drift',
    relevantGoalOrConstraint:
      'Constraint: "Do not build a full customer support portal."',
    reason:
      'Direct contradiction of stated project boundary. The brief explicitly excludes a full customer support portal for this release.',
    confidence: 'high',
    whyExplanation:
      'The brief explicitly lists "Do not build a full customer support portal" as an out-of-scope constraint. Starting implementation on this diverts engineering capacity away from the lightweight onboarding guide.',
    userFeedback: null,
    reviewedAt: '2026-11-28T11:05:00Z',
    createdAt: '2026-11-28T11:05:00Z',
  },
  {
    id: 'drift-3',
    projectId: DEMO_PROJECT_ID,
    updateText: 'Looking at a new analytics dashboard.',
    label: 'not_enough_context',
    relevantGoalOrConstraint:
      'Project Brief: Lightweight Onboarding Guide for new customers.',
    reason:
      'The project brief does not mention analytics or dashboards. Without additional context on whether this directly measures self-serve setup completion, alignment cannot be determined.',
    confidence: 'medium',
    whyExplanation:
      'Per trust guidelines, the app does not declare drift simply because exact words are not found in the brief. An analytics dashboard could legitimately track onboarding drop-off, but human context is needed to verify.',
    userFeedback: null,
    reviewedAt: '2026-11-28T11:10:00Z',
    createdAt: '2026-11-28T11:10:00Z',
  },
];

export const SECONDARY_PROJECT: Project = {
  id: 'project-mobile-checkout',
  name: 'Mobile Checkout Streamlining',
  brief:
    'Reduce mobile checkout completion friction by introducing Google Pay and Apple Pay express checkout options. Keep the current order database schema unchanged. Do not redesign the desktop checkout flow.',
  goals: [
    'Integrate Google Pay and Apple Pay express checkout for mobile web',
    'Reduce mobile checkout abandonment rate by 15%',
    'Keep checkout form under 2 screen views',
  ],
  constraints: [
    'Keep current order database schema unchanged',
    'Do not redesign or alter the desktop checkout flow',
    'No changes to third-party merchant billing settlement contracts',
  ],
  createdAt: '2026-11-22T09:00:00Z',
  updatedAt: '2026-11-28T09:00:00Z',
};
