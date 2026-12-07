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
import { ToastHost, showToast } from './components/Toast';

import { 
  Task, Routine, TrackerItem, BrainDumpNote, Article, ChatMessage, Project, Sticker 
} from './types';
import { 
  INITIAL_ARTICLES, INITIAL_TRACKERS, INITIAL_ROUTINES, INITIAL_STICKERS, INITIAL_PROJECTS 
} from './data/initialData';

// ID unik: Date.now() saja bisa bertabrakan bila dua entri dibuat dalam
// milidetik yang sama (bug yang sama pernah ada di Bismillah Nikah).
function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// Baca localStorage dengan aman: data rusak (JSON tidak valid / tipe salah)
// dulu langsung melempar dan aplikasi menampilkan layar putih total.
function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function loadList<T>(key: string, fallback: T[]): T[] {
  const v = loadState<T[] | null>(key, null);
  return Array.isArray(v) ? v : fallback;
}

function localDateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Reset harian: rutinitas 'daily' dan tracker HANYA berlaku satu hari.
// Dulu completedToday/completed tidak pernah direset — sekali dicentang,
// selamanya tercoret. Reset berjalan sekali per hari (berdasarkan tanggal
// lokal), hanya untuk rutinitas harian; mingguan/bulanan tidak ikut direset.
let dailyResetDone = false;
function ensureDailyReset() {
  if (dailyResetDone) return;
  dailyResetDone = true;
  try {
    const today = localDateKey();
    if (localStorage.getItem('differently_last_reset_date') === today) return;
    localStorage.setItem('differently_last_reset_date', today);
    const routines = loadList<Routine>('differently_routines', []);
    if (routines.length > 0) {
      localStorage.setItem(
        'differently_routines',
        JSON.stringify(
          routines.map((r) =>
            r.frequency === 'daily' ? { ...r, completedToday: false } : r
          )
        )
      );
    }
    const trackers = loadList<TrackerItem>('differently_trackers', []);
    if (trackers.length > 0) {
      localStorage.setItem(
        'differently_trackers',
        JSON.stringify(trackers.map((t) => ({ ...t, completed: false })))
      );
    }
  } catch {
    // Abaikan — data rusak ditangani loadState/loadList di bawah.
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);
  const [isStickerBookOpen, setIsStickerBookOpen] = useState<boolean>(false);

  // Persistent State via localStorage (aman: gagal baca -> nilai awal)
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = loadList<Task>('differently_tasks', []);
    return saved.length > 0 ? saved : [
      { id: 't-1', title: 'Minum segelas air putih & peregangan', completed: true, priority: 'important-urgent' },
      { id: 't-2', title: 'Selesaikan laporan kerja utama (1 Pomodoro)', completed: false, priority: 'important-urgent' },
      { id: 't-3', title: 'Membaca artikel harian seputar ADHD', completed: false, priority: 'important-not-urgent' },
    ];
  });

  const [routines, setRoutines] = useState<Routine[]>(() => {
    ensureDailyReset();
    return loadList<Routine>('differently_routines', INITIAL_ROUTINES);
  });

  const [trackers, setTrackers] = useState<TrackerItem[]>(() => {
    ensureDailyReset();
    return loadList<TrackerItem>('differently_trackers', INITIAL_TRACKERS);
  });

  const [notes, setNotes] = useState<BrainDumpNote[]>(() => {
    return loadList<BrainDumpNote>('differently_notes', []);
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = loadList<Article>('differently_articles', INITIAL_ARTICLES);
    return saved.length > 0 ? saved : INITIAL_ARTICLES;
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return loadList<ChatMessage>('differently_messages', []);
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    return loadList<Project>('differently_projects', INITIAL_PROJECTS);
  });

  const [stickers, setStickers] = useState<Sticker[]>(() => {
    return loadList<Sticker>('differently_stickers', INITIAL_STICKERS);
  });

  const [completedCount, setCompletedCount] = useState<number>(() => {
    const saved = loadState<string | null>('differently_completed_count', null);
    const n = saved === null ? NaN : parseInt(saved, 10);
    return Number.isFinite(n) ? n : 2;
  });

  const [userLevel, setUserLevel] = useState<number>(() => {
    const saved = loadState<string | null>('differently_user_level', null);
    const n = saved === null ? NaN : parseInt(saved, 10);
    return Number.isFinite(n) ? n : 1;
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
      // Level dihitung dari jumlah penyelesaian (deterministik), bukan dari
      // nilai closure userLevel yang bisa basi bila dua penyelesaian
      // berurutan cepat.
      const newLevel = newCount / 5 + 1;
      setUserLevel(newLevel);
      // Unlock next sticker
      setStickers(prev => {
        const locked = prev.find(s => !s.unlocked);
        if (locked) {
          return prev.map(s => s.id === locked.id ? { ...s, unlocked: true } : s);
        }
        return prev;
      });
      showToast(`🎉 Selamat! Kamu naik ke Level ${newLevel} dan membuka stiker baru!`);
    }
  };

  // Task actions
  const handleAddTask = (title: string, priority?: string, dueDate?: string) => {
    const newTask: Task = {
      id: uid('task'),
      title,
      completed: false,
      priority: (priority as Task['priority']) || 'important-urgent',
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
      id: uid('tr'),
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
      id: uid('rt'),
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
      id: uid('note'),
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
      id: uid(`task-conv-${idx}`),
      title: tText,
      completed: false,
      priority: 'important-urgent' as const,
    }));
    setTasks([...formatted, ...tasks]);
  };

  // Project actions
  const handleAddProject = (proj: Omit<Project, 'id'>) => {
    const newProj: Project = {
      id: uid('proj'),
      ...proj,
    };
    setProjects([...projects, newProj]);
  };

  // Article bookmark toggle (dulu: field bookmarked ada tapi tidak ada
  // tombol apa pun untuk mengubahnya).
  const handleToggleBookmark = (id: string) => {
    setArticles(articles.map(a => a.id === id ? { ...a, bookmarked: !a.bookmarked } : a));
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
        projects={projects}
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
            // Dulu: memilih tugas langsung MENANDAI tugas itu selesai
            // (toggle) padahal pengguna baru mau memulai — dan reward
            // dihitung ganda (sekali di sini, sekali saat Pomodoro selesai).
            // Sekarang: hanya pindah ke timer, tugas tetap aktif.
            onStartTask={() => setActiveTab('timer')}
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
            onToggleTask={handleToggleTask}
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
            onToggleBookmark={handleToggleBookmark}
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

      {/* Toast non-blokir pengganti alert() */}
      <ToastHost />
    </div>
  );
}
