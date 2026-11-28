import React, { useState } from 'react';
import { ProjectProvider, useProject } from './context/ProjectContext';
import { Header } from './components/Header';
import { TabsNavigation, TabType } from './components/TabsNavigation';
import { ActionExtractorView } from './components/ActionExtractor/ActionExtractorView';
import { ActionListView } from './components/ActionList/ActionListView';
import { DriftDetectorView } from './components/DriftDetector/DriftDetectorView';
import { BenchmarkView } from './components/Benchmark/BenchmarkView';
import { Shield } from 'lucide-react';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('extract');
  const { resetToDemoData } = useProject();

  const handleLoadDemoScript = () => {
    resetToDemoData();
    setActiveTab('extract');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1e1b4b] text-[#e0e7ff]">
      {/* App Header with Project Switcher & Brief Modal */}
      <Header onLoadDemoScript={handleLoadDemoScript} />

      {/* Tabs Navigation */}
      <TabsNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'extract' && <ActionExtractorView />}
        {activeTab === 'confirmed' && <ActionListView />}
        {activeTab === 'drift' && <DriftDetectorView />}
        {activeTab === 'benchmark' && <BenchmarkView />}
      </main>

      {/* Footer */}
      <footer className="bg-[#1e1b4b] border-t border-slate-200 mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700">
              Smart Meeting Action &amp; Drift Detector
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 font-medium">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              100% Local &amp; Private (Browser Stored)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>PRD v1.0 Hackathon MVP</span>
            <span>•</span>
            <span>Zero Ungrounded Hallucinations</span>
            <span>•</span>
            <button
              type="button"
              onClick={handleLoadDemoScript}
              className="text-brand-600 hover:text-brand-800 font-medium underline"
            >
              Reset to Demo Script
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}

export default App;
