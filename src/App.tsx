import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { CenterRing } from './components/CenterRing';
import { TimerView } from './components/TimerView';
import { RoutinesView } from './components/RoutinesView';
import { PrioritiesView } from './components/PrioritiesView';
import { TrackersView } from './components/TrackersView';
import { BrainDumpView } from './components/BrainDumpView';
import { DecisionWheelView } from './components/DecisionWheelView';
import { TimeAwarenessView } from './components/TimeAwarenessView';
import { WarmupView } from './components/WarmupView';
import { CalendarView } from './components/CalendarView';
import { ProjectsView } from './components/ProjectsView';
import { ArticlesView } from './components/ArticlesView';
import { ExploreLiveView } from './components/ExploreLiveView';
import { AiCompanionView } from './components/AiCompanionView';
import { CoachingView } from './components/CoachingView';
import { TutorialModal } from './components/TutorialModal';
import { StickerBookModal } from './components/StickerBookModal';

import { 
  Task, Routine, TrackerItem, BrainDumpNote, Article, ChatMessage, Project, Sticker 
} from './types';
import { 
  INITIAL_ARTICLES, INITIAL_TRACKERS, INITIAL_ROUTINES, INITIAL_STICKERS, INITIAL_PROJECTS 
} from './data/initialData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);
  const [isStickerBookOpen, setIsStickerBookOpen] = useState<boolean>(false);

  // Persistent State via localStorage
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('differently_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 't-1', title: 'Minum segelas air putih & peregangan', completed: true, priority: 'important-urgent' },
      { id: 't-2', title: 'Selesaikan laporan kerja utama (1 Pomodoro)', completed: false, priority: 'important-urgent' },
      { id: 't-3', title: 'Membaca artikel harian seputar ADHD', completed: false, priority: 'important-not-urgent' },
    ];
  });

  const [routines, setRoutines] = useState<Routine[]>(() => {
    const saved = localStorage.getItem('differently_routines');
    return saved ? JSON.parse(saved) : INITIAL_ROUTINES;
  });

  const [trackers, setTrackers] = useState<TrackerItem[]>(() => {
    const saved = localStorage.getItem('differently_trackers');
    return saved ? JSON.parse(saved) : INITIAL_TRACKERS;
  });

  const [notes, setNotes] = useState<BrainDumpNote[]>(() => {
    const saved = localStorage.getItem('differently_notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('differently_articles');
    return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('differently_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('differently_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [stickers, setStickers] = useState<Sticker[]>(() => {
    const saved = localStorage.getItem('differently_stickers');
    return saved ? JSON.parse(saved) : INITIAL_STICKERS;
  });

  const [completedCount, setCompletedCount] = useState<number>(() => {
    const saved = localStorage.getItem('differently_completed_count');
    return saved ? parseInt(saved, 10) : 2;
  });

  const [userLevel, setUserLevel] = useState<number>(() => {
    const saved = localStorage.getItem('differently_user_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Save to localStorage on change
  useEffect(() => { localStorage.setItem('differently_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('differently_routines', JSON.stringify(routines)); }, [routines]);
  useEffect(() => { localStorage.setItem('differently_trackers', JSON.stringify(trackers)); }, [trackers]);
  useEffect(() => { localStorage.setItem('differently_notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem('differently_articles', JSON.stringify(articles)); }, [articles]);
  useEffect(() => { localStorage.setItem('differently_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('differently_projects', JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem('differently_stickers', JSON.stringify(stickers)); }, [stickers]);
  useEffect(() => { localStorage.setItem('differently_completed_count', completedCount.toString()); }, [completedCount]);
  useEffect(() => { localStorage.setItem('differently_user_level', userLevel.toString()); }, [userLevel]);

  // Gamification unlock helper
  const triggerCompletionReward = () => {
    const newCount = completedCount + 1;
    setCompletedCount(newCount);
    if (newCount % 5 === 0) {
      setUserLevel(prev => prev + 1);
      // Unlock next sticker
      setStickers(prev => {
        const locked = prev.find(s => !s.unlocked);
        if (locked) {
          return prev.map(s => s.id === locked.id ? { ...s, unlocked: true } : s);
        }
        return prev;
      });
      alert(`🎉 Selamat! Kamu naik ke Level ${userLevel + 1} dan membuka stiker baru!`);
    }
  };

  // Task actions
  const handleAddTask = (title: string, priority?: string, dueDate?: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      completed: false,
      priority: (priority as any) || 'important-urgent',
      dueDate,
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        if (nextState) triggerCompletionReward();
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Tracker actions
  const handleToggleTracker = (id: string) => {
    setTrackers(trackers.map(tr => {
      if (tr.id === id) {
        const nextState = !tr.completed;
        if (nextState) triggerCompletionReward();
        return { ...tr, completed: nextState };
      }
      return tr;
    }));
  };

  const handleAddTracker = (item: Omit<TrackerItem, 'id' | 'completed'>) => {
    const newItem: TrackerItem = {
      id: `tr-${Date.now()}`,
      ...item,
      completed: false,
    };
    setTrackers([...trackers, newItem]);
  };

  const handleDeleteTracker = (id: string) => {
    setTrackers(trackers.filter(tr => tr.id !== id));
  };

  // Routine actions
  const handleAddRoutine = (routine: Omit<Routine, 'id' | 'completedToday'>) => {
    const newRt: Routine = {
      id: `rt-${Date.now()}`,
      ...routine,
      completedToday: false,
    };
    setRoutines([...routines, newRt]);
  };

  const handleToggleRoutine = (id: string) => {
    setRoutines(routines.map(rt => {
      if (rt.id === id) {
        const nextState = !rt.completedToday;
        if (nextState) triggerCompletionReward();
        return { ...rt, completedToday: nextState };
      }
      return rt;
    }));
  };

  const handleDeleteRoutine = (id: string) => {
    setRoutines(routines.filter(rt => rt.id !== id));
  };

  // Brain Dump Note actions
  const handleAddNote = (note: Omit<BrainDumpNote, 'id' | 'timestamp'>) => {
    const newNote: BrainDumpNote = {
      id: `note-${Date.now()}`,
      ...note,
      timestamp: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
    };
    setNotes([newNote, ...notes]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const handleConvertNoteToTasks = (newTasks: string[]) => {
    const formatted = newTasks.map((tText, idx) => ({
      id: `task-conv-${Date.now()}-${idx}`,
      title: tText,
      completed: false,
      priority: 'important-urgent' as const,
    }));
    setTasks([...formatted, ...tasks]);
  };

  // Project actions
  const handleAddProject = (proj: Omit<Project, 'id'>) => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      ...proj,
    };
    setProjects([...projects, newProj]);
  };

  return (
    <div className="min-h-screen bg-[#1A1512] text-[#F5EFEA] flex flex-col font-sans selection:bg-[#E68A3E] selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userLevel={userLevel}
        completedCount={completedCount}
        stickers={stickers}
        onOpenStickerBook={() => setIsStickerBookOpen(true)}
        onOpenTutorial={() => setIsTutorialOpen(true)}
        onOpenNewProject={() => setActiveTab('projects')}
      />

      {/* Main Content Router */}
      <main className="flex-1 md:pl-80 transition-all">
        {activeTab === 'home' && (
          <CenterRing
            onOpenSidebar={() => setIsSidebarOpen(true)}
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            trackers={trackers}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === 'timer' && (
          <TimerView
            onBack={() => setActiveTab('home')}
            onCompleteSession={() => triggerCompletionReward()}
          />
        )}
        {activeTab === 'routines' && (
          <RoutinesView
            routines={routines}
            onAddRoutine={handleAddRoutine}
            onToggleRoutine={handleToggleRoutine}
            onDeleteRoutine={handleDeleteRoutine}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'priorities' && (
          <PrioritiesView
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'trackers' && (
          <TrackersView
            trackers={trackers}
            onToggleTracker={handleToggleTracker}
            onAddTracker={handleAddTracker}
            onDeleteTracker={handleDeleteTracker}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'braindump' && (
          <BrainDumpView
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onConvertNoteToTasks={handleConvertNoteToTasks}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'wheel' && (
          <DecisionWheelView
            tasks={tasks}
            onBack={() => setActiveTab('home')}
            onStartTask={(taskId) => {
              handleToggleTask(taskId);
              setActiveTab('timer');
            }}
          />
        )}
        {activeTab === 'timeawareness' && (
          <TimeAwarenessView
            trackers={trackers}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'warmup' && (
          <WarmupView
            onBack={() => setActiveTab('home')}
            onStartFocus={() => setActiveTab('timer')}
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarView
            tasks={tasks}
            onAddTask={handleAddTask}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsView
            projects={projects}
            onAddProject={handleAddProject}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'articles' && (
          <ArticlesView
            articles={articles}
            onAddArticle={(art) => setArticles([art, ...articles])}
            onAddTask={(title) => handleAddTask(title)}
            onBack={() => setActiveTab('home')}
            onOpenCoaching={() => setActiveTab('coaching')}
          />
        )}
        {activeTab === 'explore' && (
          <ExploreLiveView
            onBack={() => setActiveTab('home')}
            onAddTask={(title) => handleAddTask(title)}
          />
        )}
        {activeTab === 'aicompanion' && (
          <AiCompanionView
            messages={messages}
            onAddMessage={(msg) => setMessages(prev => [...prev, msg])}
            onUpdateMessage={(id, text) => setMessages(prev => prev.map(m => m.id === id ? { ...m, text } : m))}
            onClearMessages={() => setMessages(prev => prev.filter(m => m.mode !== 'curhat'))}
            onAddTask={(title) => handleAddTask(title)}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'coaching' && (
          <CoachingView
            onBack={() => setActiveTab('home')}
          />
        )}
      </main>

      {/* Modals */}
      <TutorialModal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
      />

      <StickerBookModal
        isOpen={isStickerBookOpen}
        onClose={() => setIsStickerBookOpen(false)}
        stickers={stickers}
      />
    </div>
  );
}
