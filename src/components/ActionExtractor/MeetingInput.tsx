import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Play,
  RotateCcw,
  UserCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface MeetingInputProps {
  transcript: string;
  setTranscript: (text: string) => void;
  onExtract: (speakerContext?: string) => void;
  isExtracting: boolean;
  onLoadSample: () => void;
  onClear: () => void;
}

export const MeetingInput: React.FC<MeetingInputProps> = ({
  transcript,
  setTranscript,
  onExtract,
  isExtracting,
  onLoadSample,
  onClear,
}) => {
  const [showSpeakerHint, setShowSpeakerHint] = useState(false);
  const [speakerIdentity, setSpeakerIdentity] = useState('');

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transcript.trim()) return;
    onExtract(speakerIdentity.trim() ? speakerIdentity.trim() : undefined);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden mb-8">
      {/* Header bar */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Meeting Notes or Transcript</h2>
            <p className="text-xs text-slate-500">
              Paste meeting notes, action logs, or spoken transcript excerpts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Load PRD Demo Meeting Excerpt */}
          <button
            type="button"
            onClick={onLoadSample}
            className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg flex items-center gap-1.5 transition shadow-2xs"
            title="Load the 5-sentence demo excerpt from PRD section 13"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Load Sample Meeting</span>
          </button>

          {/* Clear button */}
          {transcript && (
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Input area form */}
      <form onSubmit={handleExtract} className="p-6">
        <div className="relative mb-3">
          <label htmlFor="meeting-notes-input" className="sr-only">Meeting Notes or Transcript</label>
          <textarea
            id="meeting-notes-input"
            aria-label="Meeting Notes or Transcript"
            rows={5}
            value={transcript}
            onChange={e => setTranscript(e.target.value)}
            placeholder="Paste your meeting notes or transcript here... e.g. 'Maya will draft the setup checklist by Friday. We should look into making onboarding better...'"
            className="w-full px-4 py-3 text-sm text-slate-900 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition leading-relaxed shadow-2xs font-sans"
          />
        </div>

        {/* Optional Speaker Identity Clarification Helper */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setShowSpeakerHint(prev => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-brand-700 transition"
          >
            <UserCheck className="w-3.5 h-3.5 text-slate-400" />
            <span>Participant identity resolution (optional)</span>
            {showSpeakerHint ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>

          {showSpeakerHint && (
            <div className="mt-2 p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center gap-3 text-xs">
              <span className="text-slate-600">
                If the transcript uses first-person pronouns ("I will", "I'll"), who is the speaker?
              </span>
              <input
                type="text"
                value={speakerIdentity}
                onChange={e => setSpeakerIdentity(e.target.value)}
                placeholder="e.g. Sarah (Project Lead)"
                className="px-2.5 py-1 text-xs border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-500 w-48"
              />
              <span className="text-2xs text-slate-400">
                (Avoids hallucinating owners while honoring known speaker context)
              </span>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Grounding rule: Unmentioned owners &amp; dates will be left unassigned.</span>
          </div>

          <button
            type="submit"
            disabled={!transcript.trim() || isExtracting}
            className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white shadow-sm flex items-center gap-2 transition ${
              !transcript.trim() || isExtracting
                ? 'bg-slate-300 cursor-not-allowed text-slate-500'
                : 'bg-brand-600 hover:bg-brand-700 active:scale-98 shadow-brand-500/25'
            }`}
          >
            {isExtracting ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin text-white" />
                <span>Analyzing Notes &amp; Checking Scope...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white text-white" />
                <span>Extract Action Items</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
