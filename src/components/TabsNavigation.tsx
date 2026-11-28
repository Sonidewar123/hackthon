import React from 'react';
import {
  ListChecks,
  CheckCircle2,
  GitCommit,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';

export type TabType = 'extract' | 'confirmed' | 'drift' | 'benchmark';

interface TabsNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const TabsNavigation: React.FC<TabsNavigationProps> = ({
  activeTab,
  onTabChange,
}) => {
  const { proposedActions, confirmedActions, driftAssessments } = useProject();

  const proposedCount = proposedActions.length;
  const confirmedCount = confirmedActions.length;
  const overdueCount = confirmedActions.filter(a => a.isOverdue).length;
  const driftAlertCount = driftAssessments.filter(
    d => d.label === 'possible_drift' && d.userFeedback !== 'dismissed'
  ).length;

  return (
    <nav aria-label="Main Navigation" className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-8 overflow-x-auto scrollbar-none py-1">
          {/* Tab 1: Extract Actions */}
          <button
            type="button"
            onClick={() => onTabChange('extract')}
            className={`group inline-flex items-center gap-2 py-3.5 px-3 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition ${
              activeTab === 'extract'
                ? 'border-brand-600 text-brand-700 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <ListChecks
              className={`w-4 h-4 ${
                activeTab === 'extract' ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-500'
              }`}
            />
            <span>Flow A: Extract Actions</span>
            {proposedCount > 0 && (
              <span
                className={`ml-1.5 py-0.5 px-2 rounded-full text-xs font-semibold ${
                  activeTab === 'extract'
                    ? 'bg-brand-100 text-brand-800'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {proposedCount}
              </span>
            )}
          </button>

          {/* Tab 2: Action List */}
          <button
            type="button"
            onClick={() => onTabChange('confirmed')}
            className={`group inline-flex items-center gap-2 py-3.5 px-3 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition ${
              activeTab === 'confirmed'
                ? 'border-brand-600 text-brand-700 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <CheckCircle2
              className={`w-4 h-4 ${
                activeTab === 'confirmed' ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-500'
              }`}
            />
            <span>Confirmed Action List</span>
            <span
              className={`ml-1.5 py-0.5 px-2 rounded-full text-xs font-semibold ${
                activeTab === 'confirmed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {confirmedCount}
            </span>
            {overdueCount > 0 && (
              <span className="py-0.5 px-1.5 bg-rose-100 text-rose-700 text-2xs font-bold rounded-md">
                {overdueCount} overdue
              </span>
            )}
          </button>

          {/* Tab 3: Drift Review */}
          <button
            type="button"
            onClick={() => onTabChange('drift')}
            className={`group inline-flex items-center gap-2 py-3.5 px-3 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition ${
              activeTab === 'drift'
                ? 'border-brand-600 text-brand-700 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <GitCommit
              className={`w-4 h-4 ${
                activeTab === 'drift' ? 'text-amber-600' : 'text-slate-400 group-hover:text-slate-500'
              }`}
            />
            <span>Flow B: Goal-Drift Review</span>
            {driftAlertCount > 0 && (
              <span className="ml-1.5 py-0.5 px-2 rounded-full text-xs font-bold bg-amber-100 text-amber-800 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-amber-600" />
                {driftAlertCount}
              </span>
            )}
          </button>

          {/* Tab 4: Benchmark & Trust */}
          <button
            type="button"
            onClick={() => onTabChange('benchmark')}
            className={`group inline-flex items-center gap-2 py-3.5 px-3 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap transition ${
              activeTab === 'benchmark'
                ? 'border-brand-600 text-brand-700 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <ShieldCheck
              className={`w-4 h-4 ${
                activeTab === 'benchmark' ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-500'
              }`}
            />
            <span>PRD Benchmark &amp; Trust Metrics</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
