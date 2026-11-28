import React, { useState } from 'react';
import { X, Plus, Trash2, Shield, Target, BookOpen, Check } from 'lucide-react';
import { Project } from '../types';
import { useProject } from '../context/ProjectContext';

interface ProjectBriefModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectBriefModal: React.FC<ProjectBriefModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const { updateProject } = useProject();

  const [name, setName] = useState(project.name);
  const [brief, setBrief] = useState(project.brief);
  const [goals, setGoals] = useState<string[]>([...project.goals]);
  const [constraints, setConstraints] = useState<string[]>([...project.constraints]);
  const [newGoal, setNewGoal] = useState('');
  const [newConstraint, setNewConstraint] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    setGoals(prev => [...prev, newGoal.trim()]);
    setNewGoal('');
  };

  const handleRemoveGoal = (index: number) => {
    setGoals(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddConstraint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConstraint.trim()) return;
    setConstraints(prev => [...prev, newConstraint.trim()]);
    setNewConstraint('');
  };

  const handleRemoveConstraint = (index: number) => {
    setConstraints(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updateProject(project.id, {
      name,
      brief,
      goals,
      constraints,
    });
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Project Brief &amp; Guardrails</h2>
              <p className="text-xs text-slate-500">
                Preserves original wording for grounded goal-drift citations
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Project Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition shadow-2xs"
              placeholder="e.g. Lightweight Onboarding Guide"
            />
          </div>

          {/* One-Paragraph Brief */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                One-Paragraph Project Brief
              </label>
              <span className="text-xs text-slate-400">Cited in drift alerts</span>
            </div>
            <textarea
              rows={3}
              value={brief}
              onChange={e => setBrief(e.target.value)}
              className="w-full px-3.5 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition leading-relaxed shadow-2xs"
              placeholder="State the core objective, scope, and expected outcome..."
            />
          </div>

          {/* Key Goals */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Target className="w-4 h-4 text-emerald-600" />
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Key Project Goals
              </label>
            </div>
            <div className="space-y-2 mb-3">
              {goals.map((goal, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-lg text-xs text-slate-800"
                >
                  <span className="leading-relaxed">🎯 {goal}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveGoal(idx)}
                    className="text-slate-400 hover:text-rose-600 p-0.5 rounded transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddGoal} className="flex gap-2">
              <input
                type="text"
                value={newGoal}
                onChange={e => setNewGoal(e.target.value)}
                placeholder="Add another specific goal..."
                className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Goal
              </button>
            </form>
          </div>

          {/* Out-of-Scope Constraints */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Shield className="w-4 h-4 text-rose-600" />
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Out-of-Scope Constraints &amp; Guardrails
              </label>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              Explicit boundaries used to catch scope creep and flag possible drift.
            </p>
            <div className="space-y-2 mb-3">
              {constraints.map((constraint, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 p-2.5 bg-rose-50/50 border border-rose-100 rounded-lg text-xs text-slate-800"
                >
                  <span className="leading-relaxed font-medium text-rose-900">
                    ⛔ {constraint}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveConstraint(idx)}
                    className="text-slate-400 hover:text-rose-600 p-0.5 rounded transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddConstraint} className="flex gap-2">
              <input
                type="text"
                value={newConstraint}
                onChange={e => setNewConstraint(e.target.value)}
                placeholder="e.g. Do not build a full customer support portal"
                className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Constraint
              </button>
            </form>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Changes persist automatically across sessions
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaved}
              className="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              {isSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Saved!
                </>
              ) : (
                'Save Brief Guardrails'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
