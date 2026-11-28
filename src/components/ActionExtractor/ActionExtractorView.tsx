import React, { useState } from 'react';
import {
  ListChecks,
  CheckCheck,
  Trash2,
  Filter,
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { ProposedAction } from '../../types';
import { extractActionsFromText } from '../../services/nlpEngine';
import { SEEDED_MEETING_TRANSCRIPT } from '../../data/demoData';
import { MeetingInput } from './MeetingInput';
import { ProposedActionCard } from './ProposedActionCard';
import { EditActionModal } from './EditActionModal';

export const ActionExtractorView: React.FC = () => {
  const {
    currentProject,
    proposedActions,
    setProposedActions,
    confirmAction,
    dismissAction,
    confirmAllClear,
    dismissAllProposed,
  } = useProject();

  const [transcript, setTranscript] = useState(SEEDED_MEETING_TRANSCRIPT);
  const [isExtracting, setIsExtracting] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [editingAction, setEditingAction] = useState<ProposedAction | null>(null);

  const handleExtract = (speakerContext?: string) => {
    setIsExtracting(true);
    setTimeout(() => {
      const results = extractActionsFromText(transcript, currentProject, {
        speakerIdentity: speakerContext,
      });
      setProposedActions(results);
      setIsExtracting(false);
    }, 400);
  };

  const handleLoadSample = () => {
    setTranscript(SEEDED_MEETING_TRANSCRIPT);
    setIsExtracting(true);
    setTimeout(() => {
      const results = extractActionsFromText(SEEDED_MEETING_TRANSCRIPT, currentProject);
      setProposedActions(results);
      setIsExtracting(false);
    }, 250);
  };

  const handleClear = () => {
    setTranscript('');
    setProposedActions([]);
  };

  const handleSaveEdit = (id: string, edits: Partial<ProposedAction>) => {
    confirmAction(id, edits);
    setEditingAction(null);
  };

  // Filter actions
  const filteredActions = proposedActions.filter(action => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'clear') return action.status === 'clear';
    if (selectedFilter === 'needs_clarification') return action.status === 'needs_clarification';
    if (selectedFilter === 'tentative') return action.status === 'tentative';
    if (selectedFilter === 'scope_conflict') return action.status === 'scope_conflict';
    return true;
  });

  const clearCount = proposedActions.filter(p => p.status === 'clear').length;

  return (
    <div className="space-y-6">
      {/* Step Banner */}
      <div className="bg-gradient-to-r from-brand-50 to-indigo-50 border border-brand-200/80 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-mono">
                1
              </span>
              Flow A: Extract Concrete Actions with Traceable Evidence
            </h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Turns meeting notes or transcripts into reviewable task proposals. Explicitly flags vague wording, preserves tentative phrases, and alerts you to potential scope conflicts with the brief.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-white text-brand-800 border border-brand-200 rounded-lg shadow-2xs">
              {proposedActions.length} Proposed Items
            </span>
          </div>
        </div>
      </div>

      {/* Meeting Transcript Input Card */}
      <MeetingInput
        transcript={transcript}
        setTranscript={setTranscript}
        onExtract={handleExtract}
        isExtracting={isExtracting}
        onLoadSample={handleLoadSample}
        onClear={handleClear}
      />

      {/* Proposed Actions Section */}
      {proposedActions.length > 0 ? (
        <div className="space-y-4">
          {/* Controls Bar: Filters and Bulk Actions */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Filter:
              </span>
              <button
                type="button"
                onClick={() => setSelectedFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  selectedFilter === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All ({proposedActions.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('clear')}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  selectedFilter === 'clear'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                Clear ({proposedActions.filter(p => p.status === 'clear').length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('needs_clarification')}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  selectedFilter === 'needs_clarification'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                Needs Clarification ({proposedActions.filter(p => p.status === 'needs_clarification').length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('tentative')}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  selectedFilter === 'tentative'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
              >
                Tentative ({proposedActions.filter(p => p.status === 'tentative').length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('scope_conflict')}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  selectedFilter === 'scope_conflict'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                }`}
              >
                Scope Conflict ({proposedActions.filter(p => p.status === 'scope_conflict').length})
              </button>
            </div>

            {/* Bulk Action Controls */}
            <div className="flex items-center gap-2">
              {clearCount > 0 && (
                <button
                  type="button"
                  onClick={confirmAllClear}
                  className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg flex items-center gap-1.5 transition shadow-2xs"
                  title="Confirm all actions that already have clear owner and deadline"
                >
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Confirm All Clear ({clearCount})
                </button>
              )}
              <button
                type="button"
                onClick={dismissAllProposed}
                className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Dismiss All
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredActions.map(action => (
              <ProposedActionCard
                key={action.id}
                action={action}
                onConfirm={act => confirmAction(act.id)}
                onDismiss={dismissAction}
                onEdit={setEditingAction}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Empty extraction state */
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <ListChecks className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800 mb-1">No proposed actions to review</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            Paste meeting notes or spoken transcripts above and click "Extract Action Items", or load the PRD demo meeting script to explore the flow.
          </p>
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-4 py-2 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl transition inline-flex items-center gap-1.5"
          >
            Load Sample Meeting Excerpt
          </button>
        </div>
      )}

      {/* Edit Action Modal */}
      {editingAction && (
        <EditActionModal
          action={editingAction}
          isOpen={!!editingAction}
          onClose={() => setEditingAction(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
};
