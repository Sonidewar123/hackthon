import type { Project } from '../src/types/index.ts';
import {
  extractActionsFromText,
  evaluateTaskDrift,
  isTaskOverdue,
} from '../src/services/nlpEngine.ts';
import { SEEDED_PROJECT } from '../src/data/demoData.ts';

console.log('--- STARTING CHECK 2: EDGE CASES & STRESS TESTING ---');

// 1. Test empty input
const emptyResult = extractActionsFromText('', SEEDED_PROJECT);
if (emptyResult.length !== 0) {
  console.error('FAIL on empty input: expected 0 actions, got', emptyResult.length);
  process.exit(1);
}
console.log('✓ Edge Case 1: Empty input returns clean empty list');

// 2. Test input with pure discussion and no commitments
const chitChat = "Great weather outside today. The coffee in the kitchen is fresh. Thanks everyone for joining.";
const chitChatResult = extractActionsFromText(chitChat, SEEDED_PROJECT);
if (chitChatResult.length !== 0) {
  console.error('FAIL on non-commitment chit-chat: expected 0 actions, got', chitChatResult.length);
  process.exit(1);
}
console.log('✓ Edge Case 2: Pure conversational chit-chat filtered out');

// 3. Test arbitrary custom team meeting notes with vague and clear items
const customNotes = `
Alex will prepare the launch checklist by Tuesday.
We should explore ways to optimize server latency.
Could you check if the database migration requires downtime?
`;
const customActions = extractActionsFromText(customNotes, SEEDED_PROJECT);
console.log(`Custom notes extracted: ${customActions.length} actions`);
if (customActions.length < 3) {
  console.error('FAIL on custom notes extraction:', customActions);
  process.exit(1);
}

const alexAction = customActions.find(a => a.owner === 'Alex');
if (!alexAction || alexAction.deadline !== 'Tuesday' || alexAction.status !== 'clear') {
  console.error('FAIL on Custom Alex Action:', alexAction);
  process.exit(1);
}
console.log('✓ Edge Case 3: Custom explicit commitment identified (Alex / Tuesday / Clear)');

const latencyAction = customActions.find(a => a.text.toLowerCase().includes('latency') || a.sourceQuote.toLowerCase().includes('latency'));
if (!latencyAction || latencyAction.owner !== 'Unassigned' || latencyAction.status !== 'needs_clarification') {
  console.error('FAIL on Custom Vague Action:', latencyAction);
  process.exit(1);
}
console.log('✓ Edge Case 4: Custom vague action flagged as needs_clarification / Unassigned');

// 4. Test Dynamic Scope Conflict against Brief Constraints
const customConstraintProject: Project = {
  ...SEEDED_PROJECT,
  constraints: [
    'Do not rewrite the backend authentication service',
    'Do not migrate to GraphQL',
  ],
};

const scopeConflictNotes = "Dev will migrate to GraphQL by end of month.";
const conflictActions = extractActionsFromText(scopeConflictNotes, customConstraintProject);
const conflictItem = conflictActions.find(a => a.sourceQuote.includes('GraphQL'));
if (!conflictItem || conflictItem.status !== 'scope_conflict') {
  console.error('FAIL on Custom Scope Conflict:', conflictItem);
  process.exit(1);
}
console.log('✓ Edge Case 5: Dynamic constraint matching flagged scope_conflict against custom constraint!');

// 5. Test Drift Re-evaluation when user adds context
const ambiguousUpdate = "Configuring AWS CloudWatch alarms.";
const initialDrift = evaluateTaskDrift(ambiguousUpdate, SEEDED_PROJECT);
if (initialDrift.label !== 'not_enough_context') {
  console.error('FAIL on initial ambiguous drift:', initialDrift);
  process.exit(1);
}
console.log('✓ Edge Case 6: Ambiguous update classified as not_enough_context (avoids false alarm)');

const resolvedDrift = evaluateTaskDrift(
  ambiguousUpdate,
  SEEDED_PROJECT,
  "Setting up CloudWatch metrics to monitor self-serve onboarding completion rates and customer setup success."
);
if (resolvedDrift.label !== 'aligned') {
  console.error('FAIL on resolved drift with context:', resolvedDrift);
  process.exit(1);
}
console.log('✓ Edge Case 7: Context correctly resolves ambiguous task to Aligned!');

console.log('\n======================================================');
console.log('ALL EDGE CASES AND STRESS TESTS PASSED WITH 100% SUCCESS');
console.log('======================================================');
