import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Project,
  ProposedAction,
  ConfirmedAction,
  DriftAssessment,
} from '../types';
import {
  SEEDED_PROJECT,
  SEEDED_PROPOSED_ACTIONS,
  SEEDED_CONFIRMED_ACTIONS,
  SEEDED_DRIFT_ASSESSMENTS,
  SECONDARY_PROJECT,
} from '../data/demoData';
import { evaluateTaskDrift, isTaskOverdue } from '../services/nlpEngine';

interface ProjectContextType {
  currentProject: Project;
  projects: Project[];
  setCurrentProjectId: (id: string) => void;
  createProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  
  // Proposed Actions (Flow A)
  proposedActions: ProposedAction[];
  setProposedActions: React.Dispatch<React.SetStateAction<ProposedAction[]>>;
  confirmAction: (id: string, customEdits?: Partial<ProposedAction>) => void;
  dismissAction: (id: string) => void;
  confirmAllClear: () => void;
  dismissAllProposed: () => void;

  // Confirmed Action List
  confirmedActions: ConfirmedAction[];
  updateConfirmedAction: (id: string, updates: Partial<ConfirmedAction>) => void;
  deleteConfirmedAction: (id: string) => void;

  // Drift Review (Flow B)
  driftAssessments: DriftAssessment[];
  addDriftAssessment: (updateText: string) => void;
  provideDriftFeedback: (id: string, feedback: 'useful' | 'dismissed') => void;
  addDriftContext: (id: string, context: string) => void;
  dismissDriftAssessment: (id: string) => void;

  // Global actions
  resetToDemoData: () => void;
}

const STORAGE_KEYS = {
  PROJECTS: 'smadd_projects_v1',
  CURRENT_PROJECT_ID: 'smadd_current_project_id_v1',
  PROPOSED_ACTIONS: 'smadd_proposed_actions_v1',
  CONFIRMED_ACTIONS: 'smadd_confirmed_actions_v1',
  DRIFT_ASSESSMENTS: 'smadd_drift_assessments_v1',
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Projects
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed reading projects from localStorage', e);
    }
    return [SEEDED_PROJECT, SECONDARY_PROJECT];
  });

  const [currentProjectId, setCurrentProjectId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_PROJECT_ID);
      if (saved) return saved;
    } catch (e) {
      console.error(e);
    }
    return SEEDED_PROJECT.id;
  });

  // 2. Proposed Actions
  const [proposedActions, setProposedActions] = useState<ProposedAction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROPOSED_ACTIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return SEEDED_PROPOSED_ACTIONS;
  });

  // 3. Confirmed Actions
  const [confirmedActions, setConfirmedActions] = useState<ConfirmedAction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONFIRMED_ACTIONS);
      if (saved) {
        const list: ConfirmedAction[] = JSON.parse(saved);
        return list.map(item => ({
          ...item,
          isOverdue: isTaskOverdue(item.deadline),
        }));
      }
    } catch (e) {
      console.error(e);
    }
    return SEEDED_CONFIRMED_ACTIONS.map(item => ({
      ...item,
      isOverdue: isTaskOverdue(item.deadline),
    }));
  });

  // 4. Drift Assessments
  const [driftAssessments, setDriftAssessments] = useState<DriftAssessment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DRIFT_ASSESSMENTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return SEEDED_DRIFT_ASSESSMENTS;
  });

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (e) {
      console.error(e);
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_PROJECT_ID, currentProjectId);
    } catch (e) {
      console.error(e);
    }
  }, [currentProjectId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROPOSED_ACTIONS, JSON.stringify(proposedActions));
    } catch (e) {
      console.error(e);
    }
  }, [proposedActions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONFIRMED_ACTIONS, JSON.stringify(confirmedActions));
    } catch (e) {
      console.error(e);
    }
  }, [confirmedActions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DRIFT_ASSESSMENTS, JSON.stringify(driftAssessments));
    } catch (e) {
      console.error(e);
    }
  }, [driftAssessments]);

  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0] || SEEDED_PROJECT;

  // Project management methods
  const createProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProj: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProjects(prev => [...prev, newProj]);
    setCurrentProjectId(newProj.id);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p))
    );
  };

  // Flow A: Action confirmation & dismissal
  const confirmAction = (id: string, customEdits?: Partial<ProposedAction>) => {
    const target = proposedActions.find(p => p.id === id);
    if (!target) return;

    const finalText = customEdits?.text ?? target.text;
    const finalOwner = customEdits?.owner ?? target.owner;
    const finalDeadline = customEdits?.deadline ?? target.deadline;

    const newConfirmed: ConfirmedAction = {
      id: `conf-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      projectId: target.projectId,
      text: finalText,
      owner: finalOwner,
      deadline: finalDeadline,
      status: 'pending',
      sourceMeeting: 'Meeting Notes Extraction',
      sourceQuote: target.sourceQuote,
      confirmedAt: new Date().toISOString(),
      isOverdue: isTaskOverdue(finalDeadline),
    };

    setConfirmedActions(prev => [newConfirmed, ...prev]);
    setProposedActions(prev => prev.filter(p => p.id !== id));
  };

  const dismissAction = (id: string) => {
    setProposedActions(prev => prev.filter(p => p.id !== id));
  };

  const confirmAllClear = () => {
    const clearItems = proposedActions.filter(p => p.status === 'clear');
    if (clearItems.length === 0) return;

    const newConfirmedList: ConfirmedAction[] = clearItems.map(item => ({
      id: `conf-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      projectId: item.projectId,
      text: item.text,
      owner: item.owner,
      deadline: item.deadline,
      status: 'pending',
      sourceMeeting: 'Bulk Meeting Extraction',
      sourceQuote: item.sourceQuote,
      confirmedAt: new Date().toISOString(),
      isOverdue: isTaskOverdue(item.deadline),
    }));

    setConfirmedActions(prev => [...newConfirmedList, ...prev]);
    setProposedActions(prev => prev.filter(p => p.status !== 'clear'));
  };

  const dismissAllProposed = () => {
    setProposedActions([]);
  };

  // Confirmed actions methods
  const updateConfirmedAction = (id: string, updates: Partial<ConfirmedAction>) => {
    setConfirmedActions(prev =>
      prev.map(task => {
        if (task.id === id) {
          const updated = { ...task, ...updates };
          return {
            ...updated,
            isOverdue: isTaskOverdue(updated.deadline),
          };
        }
        return task;
      })
    );
  };

  const deleteConfirmedAction = (id: string) => {
    setConfirmedActions(prev => prev.filter(t => t.id !== id));
  };

  // Flow B: Drift review methods
  const addDriftAssessment = (updateText: string) => {
    const result = evaluateTaskDrift(updateText, currentProject);
    setDriftAssessments(prev => [result, ...prev]);
  };

  const provideDriftFeedback = (id: string, feedback: 'useful' | 'dismissed') => {
    setDriftAssessments(prev =>
      prev.map(item => (item.id === id ? { ...item, userFeedback: feedback } : item))
    );
  };

  const addDriftContext = (id: string, context: string) => {
    setDriftAssessments(prev =>
      prev.map(item => {
        if (item.id === id) {
          const reEvaluated = evaluateTaskDrift(item.updateText, currentProject, context);
          return {
            ...reEvaluated,
            id: item.id,
            userContext: context,
            userFeedback: 'useful',
          };
        }
        return item;
      })
    );
  };

  const dismissDriftAssessment = (id: string) => {
    setDriftAssessments(prev => prev.filter(item => item.id !== id));
  };

  // Reset helper
  const resetToDemoData = () => {
    setProjects([SEEDED_PROJECT, SECONDARY_PROJECT]);
    setCurrentProjectId(SEEDED_PROJECT.id);
    setProposedActions(SEEDED_PROPOSED_ACTIONS);
    setConfirmedActions(
      SEEDED_CONFIRMED_ACTIONS.map(a => ({
        ...a,
        isOverdue: isTaskOverdue(a.deadline),
      }))
    );
    setDriftAssessments(SEEDED_DRIFT_ASSESSMENTS);
    localStorage.clear();
  };

  return (
    <ProjectContext.Provider
      value={{
        currentProject,
        projects,
        setCurrentProjectId,
        createProject,
        updateProject,
        proposedActions,
        setProposedActions,
        confirmAction,
        dismissAction,
        confirmAllClear,
        dismissAllProposed,
        confirmedActions,
        updateConfirmedAction,
        deleteConfirmedAction,
        driftAssessments,
        addDriftAssessment,
        provideDriftFeedback,
        addDriftContext,
        dismissDriftAssessment,
        resetToDemoData,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
