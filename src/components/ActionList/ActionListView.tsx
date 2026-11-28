import React, { useState } from 'react';
import {
  CheckCircle2,
  User,
  Calendar,
  AlertCircle,
  Copy,
  Download,
  Share2,
  Search,
  Trash2,
  Edit2,
  Check,
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { ConfirmedAction, TaskExecutionStatus } from '../../types';

export const ActionListView: React.FC = () => {
  const { confirmedActions, updateConfirmedAction, deleteConfirmedAction, currentProject } =
    useProject();

  const [searchQuery, setSearchQuery] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [onlyOverdue, setOnlyOverdue] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editOwner, setEditOwner] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  // Extract distinct owners for filter dropdown
  const allOwners = Array.from(
    new Set(confirmedActions.map(a => a.owner).filter(Boolean))
  );

  // Filter confirmed actions
  const filteredTasks = confirmedActions.filter(task => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchText = task.text.toLowerCase().includes(q);
      const matchOwner = task.owner.toLowerCase().includes(q);
      const matchMeeting = task.sourceMeeting.toLowerCase().includes(q);
      if (!matchText && !matchOwner && !matchMeeting) return false;
    }
    if (ownerFilter !== 'all' && task.owner !== ownerFilter) return false;
    if (statusFilter !== 'all' && task.status !== statusFilter) return false;
    if (onlyOverdue && !task.isOverdue) return false;
    return true;
  });

  const overdueCount = confirmedActions.filter(t => t.isOverdue).length;

  const handleStartEdit = (task: ConfirmedAction) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
    setEditOwner(task.owner);
    setEditDeadline(task.deadline);
  };

  const handleSaveEdit = (id: string) => {
    updateConfirmedAction(id, {
      text: editText.trim(),
      owner: editOwner.trim(),
      deadline: editDeadline.trim(),
    });
    setEditingTaskId(null);
  };

  const handleStatusToggle = (task: ConfirmedAction) => {
    const nextStatus: Record<TaskExecutionStatus, TaskExecutionStatus> = {
      pending: 'in_progress',
      in_progress: 'completed',
      completed: 'pending',
      blocked: 'in_progress',
    };
    updateConfirmedAction(task.id, { status: nextStatus[task.status] });
  };

  // Export handlers
  const generateMarkdownRecap = () => {
    let md = `# Meeting Action Recap: ${currentProject.name}\n\n`;
    md += `**Project Brief:** ${currentProject.brief}\n\n`;
    md += `## Confirmed Actions (${confirmedActions.length})\n\n`;
    confirmedActions.forEach((task, i) => {
      const statusEmoji =
        task.status === 'completed' ? '✅' : task.status === 'in_progress' ? '🔄' : '⏳';
      const overdueTag = task.isOverdue ? ' **[OVERDUE]**' : '';
      md += `${i + 1}. ${statusEmoji} **${task.text}**\n`;
      md += `   - **Owner:** ${task.owner}\n`;
      md += `   - **Deadline:** ${task.deadline}${overdueTag}\n`;
      md += `   - **Status:** ${task.status}\n`;
      md += `   - *Source:* "${task.sourceQuote}"\n\n`;
    });
    return md;
  };

  const handleCopyMarkdown = () => {
    const md = generateMarkdownRecap();
    navigator.clipboard.writeText(md);
    setCopyFeedback('Markdown copied to clipboard!');
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const handleCopySlackFormatted = () => {
    let text = `*Meeting Action Summary — ${currentProject.name}*\n\n`;
    confirmedActions.forEach(task => {
      const statusIcon = task.status === 'completed' ? '✓' : '•';
      text += `${statusIcon} *${task.text}* — Owner: ${task.owner} | Due: ${task.deadline}${
        task.isOverdue ? ' ⚠️ OVERDUE' : ''
      }\n`;
    });
    navigator.clipboard.writeText(text);
    setCopyFeedback('Slack/Email text copied to clipboard!');
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const handleDownloadJSON = () => {
    const payload = {
      project: currentProject,
      confirmedActions,
      exportedAt: new Date().toISOString(),
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${currentProject.name.toLowerCase().replace(/\s+/g, '-')}-actions.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Project Action List</h2>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800">
                {confirmedActions.length} Confirmed Tasks
              </span>
              {overdueCount > 0 && (
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-rose-100 text-rose-800 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-rose-600" />
                  {overdueCount} Overdue
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Human-confirmed tasks committed during meetings. Track status, edit details, and export recaps.
            </p>
          </div>

          {/* Export & Share Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition"
              title="Copy markdown recap to paste in Notion, Jira, or Docs"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Markdown
            </button>
            <button
              type="button"
              onClick={handleCopySlackFormatted}
              className="px-3 py-1.5 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-lg flex items-center gap-1.5 transition"
              title="Copy bulleted text for Slack or Email updates"
            >
              <Share2 className="w-3.5 h-3.5 text-brand-600" />
              Copy for Slack / Email
            </button>
            <button
              type="button"
              onClick={handleDownloadJSON}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
              title="Download JSON export"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copy Feedback Alert */}
        {copyFeedback && (
          <div className="mt-3 p-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            {copyFeedback}
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search tasks, owner, or source..."
            className="w-full pl-9 pr-3 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500"
          />
        </div>

        {/* Dropdowns & Checkbox */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Owner Filter */}
          <select
            value={ownerFilter}
            onChange={e => setOwnerFilter(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 bg-white"
          >
            <option value="all">All Owners</option>
            {allOwners.map(owner => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Overdue Only Filter */}
          <label className="flex items-center gap-1.5 cursor-pointer px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={onlyOverdue}
              onChange={e => setOnlyOverdue(e.target.checked)}
              className="rounded text-brand-600 focus:ring-brand-500"
            />
            <span>Overdue Only</span>
          </label>
        </div>
      </div>

      {/* Task List Table / Cards */}
      {filteredTasks.length > 0 ? (
        <div className="space-y-3">
          {filteredTasks.map(task => {
            const isEditing = editingTaskId === task.id;

            return (
              <div
                key={task.id}
                className={`bg-white rounded-xl border p-4 transition shadow-xs hover:shadow-md ${
                  task.isOverdue
                    ? 'border-rose-300 ring-1 ring-rose-100 bg-rose-50/20'
                    : task.status === 'completed'
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : 'border-slate-200'
                }`}
              >
                {isEditing ? (
                  /* Inline Edit Form */
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      className="w-full px-3 py-1.5 text-sm font-semibold border border-brand-500 rounded-lg focus:outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <input
                        type="text"
                        value={editOwner}
                        onChange={e => setEditOwner(e.target.value)}
                        placeholder="Owner"
                        className="px-2.5 py-1 border border-slate-300 rounded-md"
                      />
                      <input
                        type="text"
                        value={editDeadline}
                        onChange={e => setEditDeadline(e.target.value)}
                        placeholder="Deadline (e.g. 2026-11-28)"
                        className="px-2.5 py-1 border border-slate-300 rounded-md"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingTaskId(null)}
                        className="px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-100 rounded"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(task.id)}
                        className="px-3 py-1 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded shadow-xs"
                      >
                        Save Task
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Normal Card Display */
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    {/* Left: Status Check & Details */}
                    <div className="flex items-start gap-3 flex-1">
                      <button
                        type="button"
                        onClick={() => handleStatusToggle(task)}
                        className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 transition"
                        title="Click to toggle status (Pending -> In Progress -> Completed)"
                      >
                        {task.status === 'completed' ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                        ) : task.status === 'in_progress' ? (
                          <div className="w-5 h-5 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-300 hover:border-brand-500" />
                        )}
                      </button>

                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-semibold text-slate-900 ${
                              task.status === 'completed' ? 'line-through text-slate-400' : ''
                            }`}
                          >
                            {task.text}
                          </span>

                          {/* Status Pill */}
                          <span
                            className={`px-2 py-0.5 text-2xs font-bold rounded-full uppercase tracking-wider ${
                              task.status === 'completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : task.status === 'in_progress'
                                ? 'bg-brand-100 text-brand-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {task.status.replace('_', ' ')}
                          </span>

                          {/* Overdue Pill */}
                          {task.isOverdue && (
                            <span className="px-2 py-0.5 text-2xs font-bold rounded-full bg-rose-100 text-rose-800 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3 text-rose-600" />
                              OVERDUE
                            </span>
                          )}
                        </div>

                        {/* Meta: Owner, Due, Source */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                          <span className="flex items-center gap-1 font-medium">
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            {task.owner}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span
                            className={`flex items-center gap-1 font-medium ${
                              task.isOverdue ? 'text-rose-700 font-bold' : ''
                            }`}
                          >
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            Due: {task.deadline}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 italic text-2xs">
                            Source: "{task.sourceQuote}"
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Edit & Delete buttons */}
                    <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(task)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                        title="Edit task text, owner, or deadline"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteConfirmedAction(task.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="Delete task from list"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800 mb-1">No confirmed tasks match your filter</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Extract actions from meeting notes in Flow A, then confirm them to track follow-up execution here.
          </p>
        </div>
      )}
    </div>
  );
};
