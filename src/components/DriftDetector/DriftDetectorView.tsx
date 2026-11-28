import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Plus,
  ThumbsUp,
  X,
  MessageSquare,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { DriftLabel } from '../../types';

export const DriftDetectorView: React.FC = () => {
  const {
    driftAssessments,
    addDriftAssessment,
    provideDriftFeedback,
    addDriftContext,
    dismissDriftAssessment,
  } = useProject();

  const [newUpdateText, setNewUpdateText] = useState('');
  const [activeContextId, setActiveContextId] = useState<string | null>(null);
  const [contextInput, setContextInput] = useState('');
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(null);

  const handleSubmitUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdateText.trim()) return;
    addDriftAssessment(newUpdateText.trim());
    setNewUpdateText('');
  };

  const handleQuickLoad = (text: string) => {
    setNewUpdateText(text);
  };

  const handleSaveContext = (id: string) => {
    if (!contextInput.trim()) return;
    addDriftContext(id, contextInput.trim());
    setActiveContextId(null);
    setContextInput('');
  };

  // Status Styling Configuration
  const getDriftBadge = (label: DriftLabel) => {
    switch (label) {
      case 'aligned':
        return {
          title: 'Aligned with Brief',
          cardBorder: 'border-emerald-200 bg-emerald-50/20',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
        };
      case 'possible_drift':
        return {
          title: 'Review Possible Drift',
          cardBorder: 'border-rose-300 ring-1 ring-rose-200 bg-rose-50/20',
          badgeClass: 'bg-rose-100 text-rose-800 border-rose-200 font-bold',
          icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
        };
      case 'not_enough_context':
      default:
        return {
          title: 'Not Enough Context',
          cardBorder: 'border-amber-200 bg-amber-50/20',
          badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
          icon: <HelpCircle className="w-4 h-4 text-amber-600" />,
        };
    }
  };

  const filteredAssessments = driftAssessments.filter(a => a.userFeedback !== 'dismissed');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs flex items-center justify-center font-mono">
                2
              </span>
              Flow B: Review Possible Goal-Drift with Grounded Evidence
            </h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Compares status updates with the agreed project brief and guardrails. Distinguishes true scope contradiction from missing information; never assumes drift solely because of unfamiliar wording.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-white text-amber-800 border border-amber-200 rounded-lg shadow-2xs">
              {filteredAssessments.length} Updates Evaluated
            </span>
          </div>
        </div>
      </div>

      {/* Add New Status Update Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <h3 className="text-sm font-bold text-slate-900 mb-2">Evaluate a Task or Progress Update</h3>
        <p className="text-xs text-slate-500 mb-4">
          Enter what an engineer or team member reported, or click a quick-sample update from the PRD demo script:
        </p>

        {/* Quick Sample Suggestions */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-2xs font-semibold uppercase text-slate-400">PRD Samples:</span>
          <button
            type="button"
            onClick={() =>
              handleQuickLoad('Drafted the setup checklist and tested it with a new customer.')
            }
            className="px-2.5 py-1 text-xs bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 rounded-lg font-medium transition"
          >
            ✓ "Drafted setup checklist..." (Aligned)
          </button>
          <button
            type="button"
            onClick={() => handleQuickLoad('Started building a full customer support portal.')}
            className="px-2.5 py-1 text-xs bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200 rounded-lg font-medium transition"
          >
            ⚠️ "Started building support portal..." (Drift)
          </button>
          <button
            type="button"
            onClick={() => handleQuickLoad('Looking at a new analytics dashboard.')}
            className="px-2.5 py-1 text-xs bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 rounded-lg font-medium transition"
          >
            ❓ "Looking at analytics dashboard..." (Ambiguous)
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmitUpdate} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              required
              value={newUpdateText}
              onChange={e => setNewUpdateText(e.target.value)}
              placeholder="e.g. 'Drafted the setup checklist and tested it with a new customer'..."
              className="w-full px-4 py-2.5 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 shadow-2xs"
            />
          </div>
          <button
            type="submit"
            disabled={!newUpdateText.trim()}
            className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Evaluate Alignment</span>
          </button>
        </form>
      </div>

      {/* Evaluated Updates List */}
      <div className="space-y-4">
        {filteredAssessments.length > 0 ? (
          filteredAssessments.map(item => {
            const badge = getDriftBadge(item.label);
            const isWhyOpen = expandedWhyId === item.id;
            const isContextOpen = activeContextId === item.id;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 transition shadow-xs hover:shadow-md ${badge.cardBorder}`}
              >
                {/* Header: Label and Confidence */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.badgeClass}`}
                    >
                      {badge.icon}
                      {badge.title}
                    </span>
                    <span className="text-2xs text-slate-400">
                      Evaluated {new Date(item.reviewedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <span className="text-2xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {item.confidence.toUpperCase()} CONFIDENCE
                  </span>
                </div>

                {/* Task Update Statement */}
                <div className="mb-3">
                  <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                    Task Status Update:
                  </span>
                  <p className="text-base font-bold text-slate-900 leading-snug">
                    "{item.updateText}"
                  </p>
                </div>

                {/* Cited Project Goal or Constraint */}
                <div className="mb-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-semibold text-slate-700 block mb-1">
                    Traceable Reference from Project Brief:
                  </span>
                  <p className="italic font-mono text-slate-800 bg-white p-2 rounded border border-slate-200">
                    {item.relevantGoalOrConstraint}
                  </p>
                </div>

                {/* Concise Reason */}
                <div className="mb-3">
                  <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                    Assessment Reason:
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {item.reason}
                  </p>
                </div>

                {/* Optional Added User Clarification Callout */}
                {item.userContext && (
                  <div className="mb-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold">Human Clarification Added:</span>
                      <p className="mt-0.5">{item.userContext}</p>
                    </div>
                  </div>
                )}

                {/* Why Am I Seeing This? Accordion */}
                <div className="mb-4 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setExpandedWhyId(isWhyOpen ? null : item.id)}
                    className="flex items-center justify-between w-full text-xs font-semibold text-slate-600 hover:text-brand-700 transition"
                  >
                    <span className="flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-brand-600" />
                      Why am I seeing this?
                    </span>
                    {isWhyOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {isWhyOpen && (
                    <div className="mt-2 p-3 bg-brand-50/50 rounded-xl border border-brand-100 text-xs text-slate-700 leading-relaxed">
                      {item.whyExplanation}
                    </div>
                  )}
                </div>

                {/* Inline "Add Context" Form */}
                {isContextOpen && (
                  <div className="mb-4 p-3 bg-amber-50/60 rounded-xl border border-amber-200 space-y-2">
                    <label className="block text-xs font-semibold text-amber-900">
                      Explain how this task update connects to the onboarding guide or project goals:
                    </label>
                    <textarea
                      rows={2}
                      value={contextInput}
                      onChange={e => setContextInput(e.target.value)}
                      placeholder="e.g. 'This analytics dashboard measures customer drop-off during the setup checklist to verify completion without live calls.'"
                      className="w-full px-3 py-2 text-xs border border-amber-300 rounded-lg focus:ring-2 focus:ring-brand-500 bg-white"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveContextId(null)}
                        className="px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-200 rounded"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveContext(item.id)}
                        className="px-3 py-1 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded shadow-xs"
                      >
                        Submit Context &amp; Re-evaluate
                      </button>
                    </div>
                  </div>
                )}

                {/* Human-in-the-Loop Controls */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {/* Mark Useful */}
                    <button
                      type="button"
                      onClick={() => provideDriftFeedback(item.id, 'useful')}
                      className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition ${
                        item.userFeedback === 'useful'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{item.userFeedback === 'useful' ? 'Marked Useful' : 'Mark Useful'}</span>
                    </button>

                    {/* Add Context (especially useful for Not Enough Context) */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveContextId(isContextOpen ? null : item.id);
                        setContextInput(
                          item.updateText.includes('analytics')
                            ? 'This dashboard tracks setup flow completion and drop-off to avoid live training calls.'
                            : ''
                        );
                      }}
                      className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg flex items-center gap-1.5 transition"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                      <span>{item.userContext ? 'Edit Context' : 'Add Context'}</span>
                    </button>
                  </div>

                  {/* Dismiss Alert */}
                  <button
                    type="button"
                    onClick={() => dismissDriftAssessment(item.id)}
                    className="px-2.5 py-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Dismiss Alert</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">No drift reviews currently active</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Add a task update above or click one of the PRD demo samples to see grounded alignment and drift assessments.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
