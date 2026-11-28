import React, { useState } from 'react';
import { X, Check, User, Calendar, Quote } from 'lucide-react';
import { ProposedAction, ActionStatus } from '../../types';

interface EditActionModalProps {
  action: ProposedAction | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, edits: Partial<ProposedAction>) => void;
}

export const EditActionModal: React.FC<EditActionModalProps> = ({
  action,
  isOpen,
  onClose,
  onSave,
}) => {
  if (!isOpen || !action) return null;

  const [text, setText] = useState(action.text);
  const [owner, setOwner] = useState(action.owner === 'Unassigned' ? '' : action.owner);
  const [deadline, setDeadline] = useState(
    action.deadline === 'No deadline stated' ? '' : action.deadline
  );
  const [status, setStatus] = useState<ActionStatus>(action.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(action.id, {
      text: text.trim(),
      owner: owner.trim() ? owner.trim() : 'Unassigned',
      deadline: deadline.trim() ? deadline.trim() : 'No deadline stated',
      status: status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Edit Proposed Action</h3>
            <p className="text-xs text-slate-500">
              Refine task statement, resolve owner or set deadline before confirming
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Source Quote Reference */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600">
            <span className="font-semibold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Quote className="w-3.5 h-3.5 text-brand-600" />
              Source Excerpt:
            </span>
            <p className="italic font-mono text-slate-700">"{action.sourceQuote}"</p>
          </div>

          {/* Action Statement */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Verb-Led Action Task
            </label>
            <input
              type="text"
              required
              value={text}
              onChange={e => setText(e.target.value)}
              className="w-full px-3.5 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500"
              placeholder="e.g. Draft the setup checklist"
            />
          </div>

          {/* Owner & Deadline in 2 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Owner
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={owner}
                  onChange={e => setOwner(e.target.value)}
                  placeholder="Leave blank for Unassigned"
                  className="w-full pl-8 pr-3 py-2 text-xs text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500"
                />
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Deadline
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  placeholder="e.g. Friday, 2026-12-05"
                  className="w-full pl-8 pr-3 py-2 text-xs text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500"
                />
                <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          {/* Status Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Commitment Clarity Status
            </label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value as ActionStatus)}
              className="w-full px-3 py-2 text-xs text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 bg-white"
            >
              <option value="clear">Clear Commitment</option>
              <option value="needs_clarification">Needs Clarification (vague or unassigned)</option>
              <option value="tentative">Tentative / Exploration</option>
              <option value="scope_conflict">Scope Conflict Warning</option>
            </select>
          </div>

          {/* Footer Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              Save &amp; Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
