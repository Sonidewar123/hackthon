import React, { useState } from 'react';
import {
  User,
  Calendar,
  Quote,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  AlertOctagon,
  Edit3,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import { ProposedAction, ActionStatus, ConfidenceLevel } from '../../types';

interface ProposedActionCardProps {
  action: ProposedAction;
  onConfirm: (action: ProposedAction) => void;
  onDismiss: (id: string) => void;
  onEdit: (action: ProposedAction) => void;
}

export const ProposedActionCard: React.FC<ProposedActionCardProps> = ({
  action,
  onConfirm,
  onDismiss,
  onEdit,
}) => {
  const [showQuote, setShowQuote] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  // Status Styling Configuration
  const getStatusBadge = (status: ActionStatus) => {
    switch (status) {
      case 'clear':
        return {
          label: 'Clear Commitment',
          className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
        };
      case 'tentative':
        return {
          label: 'Tentative / Exploration',
          className: 'bg-purple-50 text-purple-700 border-purple-200',
          icon: <Sparkles className="w-3.5 h-3.5 text-purple-600" />,
        };
      case 'scope_conflict':
        return {
          label: 'Scope Conflict Warning',
          className: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <AlertOctagon className="w-3.5 h-3.5 text-rose-600" />,
        };
      case 'needs_clarification':
      default:
        return {
          label: 'Needs Clarification',
          className: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <HelpCircle className="w-3.5 h-3.5 text-amber-600" />,
        };
    }
  };

  // Confidence Meter Configuration
  const getConfidenceBadge = (confidence: ConfidenceLevel) => {
    switch (confidence) {
      case 'high':
        return {
          label: 'High Confidence',
          badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          dots: '●●●',
        };
      case 'medium':
        return {
          label: 'Medium Confidence',
          badgeClass: 'text-amber-700 bg-amber-50 border-amber-200',
          dots: '●●○',
        };
      case 'low':
      default:
        return {
          label: 'Low Confidence',
          badgeClass: 'text-rose-700 bg-rose-50 border-rose-200',
          dots: '●○○',
        };
    }
  };

  const statusBadge = getStatusBadge(action.status);
  const confidenceBadge = getConfidenceBadge(action.confidence);
  const isUnassigned = action.owner === 'Unassigned';
  const hasNoDeadline = action.deadline === 'No deadline stated';

  return (
    <div
      className={`bg-white rounded-xl border transition-all shadow-xs hover:shadow-md p-5 relative ${
        action.status === 'scope_conflict'
          ? 'border-rose-300 ring-1 ring-rose-200'
          : action.status === 'clear'
          ? 'border-emerald-200'
          : 'border-slate-200'
      }`}
    >
      {/* Top Meta Header: Status & Confidence */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        {/* Status Badge */}
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadge.className}`}
        >
          {statusBadge.icon}
          {statusBadge.label}
        </span>

        {/* Confidence Level with Tooltip */}
        <div className="relative">
          <button
            type="button"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={() => setShowTooltip(prev => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${confidenceBadge.badgeClass} cursor-help transition`}
          >
            <span className="font-mono text-2xs tracking-tighter">{confidenceBadge.dots}</span>
            <span>{confidenceBadge.label}</span>
            <Info className="w-3 h-3 text-slate-400" />
          </button>

          {showTooltip && (
            <div className="absolute right-0 top-7 z-30 w-64 p-2.5 bg-slate-900 text-slate-100 text-xs rounded-lg shadow-xl leading-relaxed">
              <p className="font-semibold mb-1 text-slate-200">Confidence Assessment:</p>
              <p className="text-slate-300">{action.confidenceReason}</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Action Verb-Led Statement */}
      <h3 className="text-base font-bold text-slate-900 mb-3 leading-snug">
        {action.text}
      </h3>

      {/* Key Fields: Owner and Deadline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        {/* Owner Field */}
        <div
          className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs ${
            isUnassigned
              ? 'bg-amber-50/70 border-amber-200/80 text-amber-900'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <User
            className={`w-4 h-4 shrink-0 ${
              isUnassigned ? 'text-amber-600' : 'text-slate-500'
            }`}
          />
          <div className="flex-1 truncate">
            <span className="text-2xs text-slate-400 uppercase tracking-wider block">Owner</span>
            <span className={`font-semibold ${isUnassigned ? 'text-amber-800 italic' : ''}`}>
              {action.owner}
            </span>
          </div>
          {isUnassigned && (
            <span className="text-2xs font-semibold px-1.5 py-0.5 bg-amber-200/60 text-amber-800 rounded">
              Needs input
            </span>
          )}
        </div>

        {/* Deadline Field */}
        <div
          className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs ${
            hasNoDeadline
              ? 'bg-slate-50 border-slate-200 text-slate-600'
              : 'bg-blue-50/60 border-blue-200/70 text-blue-950'
          }`}
        >
          <Calendar
            className={`w-4 h-4 shrink-0 ${
              hasNoDeadline ? 'text-slate-400' : 'text-blue-600'
            }`}
          />
          <div className="flex-1 truncate">
            <span className="text-2xs text-slate-400 uppercase tracking-wider block">Deadline</span>
            <span className={`font-semibold ${hasNoDeadline ? 'text-slate-500 italic' : ''}`}>
              {action.deadline}
            </span>
          </div>
          {hasNoDeadline && (
            <span className="text-2xs font-medium px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded">
              Unstated
            </span>
          )}
        </div>
      </div>

      {/* Issues / Missing Details List */}
      {action.issues && action.issues.length > 0 && (
        <div className="mb-4 p-2.5 bg-amber-50/60 rounded-lg border border-amber-200/70 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Missing or Ambiguous Details:</span>
          </div>
          <ul className="text-xs text-amber-800 space-y-1 pl-5 list-disc">
            {action.issues.map((issue, i) => (
              <li key={i} className="leading-tight">{issue}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Scope Conflict Warning Callout */}
      {action.status === 'scope_conflict' && action.scopeConflictReason && (
        <div className="mb-4 p-3 bg-rose-50 rounded-lg border border-rose-200 flex items-start gap-2.5 text-xs text-rose-900">
          <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Potential Scope Conflict</span>
            <p className="mt-0.5 leading-relaxed">{action.scopeConflictReason}</p>
          </div>
        </div>
      )}

      {/* Traceable Source Quote Snippet */}
      <div className="mb-4 bg-slate-50/80 rounded-lg border border-slate-200/80 p-2.5">
        <button
          type="button"
          onClick={() => setShowQuote(prev => !prev)}
          className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-slate-800 transition"
        >
          <span className="flex items-center gap-1.5">
            <Quote className="w-3.5 h-3.5 text-brand-600" />
            Source Excerpt from Notes
          </span>
          {showQuote ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>
        {showQuote && (
          <p className="mt-2 text-xs italic text-slate-700 bg-white p-2 rounded border border-slate-200 leading-relaxed font-mono">
            "{action.sourceQuote}"
          </p>
        )}
      </div>

      {/* Human in the Loop Decision Controls */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onEdit(action)}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition flex items-center gap-1.5"
          title="Edit task wording, assign owner, or set deadline"
        >
          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
          Edit Proposal
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDismiss(action.id)}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Dismiss
          </button>
          <button
            type="button"
            onClick={() => onConfirm(action)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg shadow-xs transition flex items-center gap-1.5 ${
              action.status === 'clear'
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : action.status === 'scope_conflict'
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-brand-600 hover:bg-brand-700 text-white'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            Confirm Task
          </button>
        </div>
      </div>
    </div>
  );
};
