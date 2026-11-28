import React, { useState } from 'react';
import {
  FileText,
  RotateCcw,
  Compass,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { ProjectBriefModal } from './ProjectBriefModal';

interface HeaderProps {
  onLoadDemoScript: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoadDemoScript }) => {
  const {
    currentProject,
    projects,
    setCurrentProjectId,
    resetToDemoData,
    confirmedActions,
    driftAssessments,
  } = useProject();

  const [isBriefModalOpen, setIsBriefModalOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const overdueCount = confirmedActions.filter(a => a.isOverdue).length;
  const driftAlertCount = driftAssessments.filter(
    d => d.label === 'possible_drift' && d.userFeedback !== 'dismissed'
  ).length;

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <Compass className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
                    Smart Meeting Action &amp; Drift Detector
                  </h1>
                  <span className="px-2 py-0.5 text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 rounded-full">
                    Hackathon MVP
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Traceable actions from meeting notes • Early goal-drift visibility
                </p>
              </div>
            </div>

            {/* Quick Actions & Project Selector */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Project Selector */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200">
                <label htmlFor="project-select" className="sr-only">Select Project</label>
                <select
                  id="project-select"
                  aria-label="Select Project"
                  value={currentProject.id}
                  onChange={e => setCurrentProjectId(e.target.value)}
                  className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none px-2 py-1 cursor-pointer"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setIsBriefModalOpen(true)}
                  className="ml-1 px-2 py-1 text-xs font-medium text-brand-700 bg-white hover:bg-brand-50 border border-slate-200 rounded flex items-center gap-1 transition shadow-xs"
                  title="View / Edit Project Brief and Constraints"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-600" />
                  <span className="hidden md:inline">Project Brief</span>
                </button>
              </div>

              {/* Demo Script Quick Loader */}
              <button
                type="button"
                onClick={onLoadDemoScript}
                className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg flex items-center gap-1.5 transition shadow-xs"
                title="Load PRD Section 13 Suggested Demo Script & Excerpt"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Load Demo Script</span>
              </button>

              {/* Reset to Demo State */}
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
                title="Reset application to clean PRD demo data"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Project Banner Bar */}
          <div className="py-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
            <div className="flex items-center gap-2 truncate">
              <span className="font-semibold text-slate-700">Active Brief:</span>
              <span className="truncate italic text-slate-500 max-w-xl">
                "{currentProject.brief}"
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {overdueCount > 0 && (
                <span className="inline-flex items-center gap-1 text-rose-700 font-medium bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  <AlertCircle className="w-3 h-3 text-rose-500" />
                  {overdueCount} Overdue Task{overdueCount > 1 ? 's' : ''}
                </span>
              )}
              {driftAlertCount > 0 && (
                <span className="inline-flex items-center gap-1 text-amber-700 font-medium bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  <AlertCircle className="w-3 h-3 text-amber-500" />
                  {driftAlertCount} Possible Drift Alert{driftAlertCount > 1 ? 's' : ''}
                </span>
              )}
              <span className="text-slate-400">|</span>
              <button
                type="button"
                onClick={() => setIsBriefModalOpen(true)}
                className="text-brand-600 hover:text-brand-800 font-medium underline flex items-center gap-1"
              >
                View Goals &amp; Scope Boundary
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Project Brief Modal */}
      {isBriefModalOpen && (
        <ProjectBriefModal
          project={currentProject}
          isOpen={isBriefModalOpen}
          onClose={() => setIsBriefModalOpen(false)}
        />
      )}

      {/* Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Reset to PRD Demo Data?</h3>
            <p className="text-sm text-slate-600 mb-5 leading-relaxed">
              This will restore the canonical PRD project brief, the 5 proposed meeting actions, confirmed action list, and drift test cases. Any custom unsaved notes will be cleared.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetToDemoData();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition"
              >
                Yes, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
