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
import { HelpCenterView } from './components/HelpCenterView';
import { FocusModeView } from './components/FocusModeView';
import { EmotionJournalView } from './components/EmotionJournalView';
import { DonePileView } from './components/DonePileView';
import { DataBackupView } from './components/DataBackupView';
import { ToastHost, showToast } from './components/Toast';

import { 
  Task, Routine, TrackerItem, BrainDumpNote, Article, ChatMessage, Project, Sticker, EmotionEntry 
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

// Kunci minggu ISO (Senin = awal minggu) dan bulan lokal.
function weekKey(d = new Date()) {
  const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (date.getDay() + 6) % 7; // Senin=0
  date.setDate(date.getDate() - day + 3); // Kamis minggu ini
  const firstThu = new Date(date.getFullYear(), 0, 4);
  const firstDay = (firstThu.getDay() + 6) % 7;
  firstThu.setDate(firstThu.getDate() - firstDay + 3);
  const week = 1 + Math.round((date.getTime() - firstThu.getTime()) / (7 * 24 * 3600 * 1000));
  return `${date.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function loadStringList(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// Reset otomatis: rutinitas 'daily' + tracker reset tiap hari; 'weekly'
// reset tiap Senin (minggu ISO baru); 'monthly' reset tiap tanggal 1.
// Dulu hanya daily yang direset — mingguan/bulanan tidak pernah direset,
// sekali dicentang selamanya tercoret. Setiap reset berjalan sekali per
// periode (berdasarkan tanggal lokal).
let resetsDone = false;
function ensureResets() {
  if (resetsDone) return;
  resetsDone = true;
  try {
    const today = localDateKey();
    if (localStorage.getItem('differently_last_reset_date') !== today) {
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
    }
    const wk = weekKey();
    if (localStorage.getItem('differently_last_reset_week') !== wk) {
      localStorage.setItem('differently_last_reset_week', wk);
      const routines = loadList<Routine>('differently_routines', []);
      if (routines.length > 0) {
        localStorage.setItem(
          'differently_routines',
          JSON.stringify(
            routines.map((r) =>
              r.frequency === 'weekly' ? { ...r, completedToday: false } : r
            )
          )
        );
      }
    }
    const mo = monthKey();
    if (localStorage.getItem('differently_last_reset_month') !== mo) {
      localStorage.setItem('differently_last_reset_month', mo);
      const routines = loadList<Routine>('differently_routines', []);
      if (routines.length > 0) {
        localStorage.setItem(
          'differently_routines',
          JSON.stringify(
            routines.map((r) =>
              r.frequency === 'monthly' ? { ...r, completedToday: false } : r
            )
          )
        );
      }
    }
  } catch {
    // Abaikan — data rusak ditangani loadState/loadList di bawah.
  }
}

// "Streak lembut": rangkaian hari aktif (hari dengan >=1 penyelesaian).
// Putus sehari tidak menghapus progres — rangkaian dihitung dari hari
// aktif terakhir yang berurutan, dan total hari aktif tetap tersimpan.
function gentleStreak(days: string[]): number {
  if (days.length === 0) return 0;
  const set = new Set(days);
  let streak = 0;
  const d = new Date();
  // Bila hari ini belum aktif, hitung dari kemarin (masih dalam rangkaian).
  if (!set.has(localDateKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(localDateKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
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
    ensureResets();
    return loadList<Routine>('differently_routines', INITIAL_ROUTINES);
  });

  const [trackers, setTrackers] = useState<TrackerItem[]>(() => {
    ensureResets();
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

  // Hari aktif (untuk "Streak Lembut"): tanggal lokal dengan >=1 penyelesaian.
  const [activeDays, setActiveDays] = useState<string[]>(() =>
    loadStringList('differently_active_days', [])
  );

  // Jurnal Emosi 1 Menit: hanya mencatat perasaan + pemicu, tanpa label
  // diagnosis dan tanpa saran terapi.
  const [emotions, setEmotions] = useState<EmotionEntry[]>(() =>
    loadList<EmotionEntry>('differently_emotions', [])
  );

  // Pengingat lembut "Kembali ke Tugas": bila pengguna kembali setelah
  // pergi >=15 menit dan masih ada tugas penting-mendesak yang belum
  // selesai, sapa dengan lembut — tanpa rasa bersalah, sekali per kembali.
  useEffect(() => {
    try {
      const last = localStorage.getItem('differently_last_active_at');
      const now = Date.now();
      if (last) {
        const gapMin = (now - parseInt(last, 10)) / 60000;
        if (gapMin >= 15) {
          const ts = loadList<Task>('differently_tasks', []);
          if (ts.some((t) => !t.completed && t.priority === 'important-urgent')) {
            showToast('Kamu sempat pergi sebentar — tugasmu masih menunggu dengan tenang. 🌿');
          }
        }
      }
      localStorage.setItem('differently_last_active_at', String(now));
      const markActive = () =>
        localStorage.setItem('differently_last_active_at', String(Date.now()));
      document.addEventListener('visibilitychange', markActive);
      window.addEventListener('beforeunload', markActive);
      return () => {
        document.removeEventListener('visibilitychange', markActive);
        window.removeEventListener('beforeunload', markActive);
      };
    } catch {
      // Abaikan — pengingat ini opsional.
    }
  }, []);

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
  useEffect(() => { localStorage.setItem('differently_active_days', JSON.stringify(activeDays)); }, [activeDays]);
  useEffect(() => { localStorage.setItem('differently_emotions', JSON.stringify(emotions)); }, [emotions]);

  // Gamification unlock helper
  const triggerCompletionReward = () => {
    const newCount = completedCount + 1;
    setCompletedCount(newCount);
    // Catat hari ini sebagai hari aktif (untuk Streak Lembut).
    const today = localDateKey();
    setActiveDays((prev) =>
      prev.includes(today) ? prev : [...prev.slice(-89), today]
    );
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

  // Emotion Journal actions — hanya mencatat, tanpa diagnosis/saran terapi.
  const handleAddEmotion = (entry: Omit<EmotionEntry, 'id' | 'date' | 'time'>) => {
    const now = new Date();
    const newEntry: EmotionEntry = {
      id: uid('emo'),
      ...entry,
      date: localDateKey(now),
      time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    };
    setEmotions([newEntry, ...emotions]);
  };

  const handleDeleteEmotion = (id: string) => {
    setEmotions(emotions.filter((e) => e.id !== id));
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
        streak={gentleStreak(activeDays)}
        activeDaysCount={activeDays.length}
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
            onOpenHelp={() => setActiveTab('help')}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'coaching' && (
          <CoachingView
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'focus' && (
          <FocusModeView
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onStartTimer={() => setActiveTab('timer')}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'emotions' && (
          <EmotionJournalView
            entries={emotions}
            onAddEmotion={handleAddEmotion}
            onDeleteEmotion={handleDeleteEmotion}
            onOpenHelp={() => setActiveTab('help')}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'donepile' && (
          <DonePileView
            tasks={tasks}
            completedCount={completedCount}
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'help' && (
          <HelpCenterView
            onBack={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'backup' && (
          <DataBackupView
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
