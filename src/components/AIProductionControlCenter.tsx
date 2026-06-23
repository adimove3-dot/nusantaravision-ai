import React, { useState, useEffect, useMemo } from 'react';
import {
  Cpu,
  Layers,
  Sparkles,
  Video,
  Volume2,
  Languages,
  Rss,
  Radio,
  Tv,
  FolderLock,
  Sliders,
  Play,
  Pause,
  X,
  RefreshCw,
  Clock,
  Calendar,
  Plus,
  Trash2,
  TrendingUp,
  Database,
  CloudLightning,
  AlertTriangle,
  CheckCircle2,
  Bell,
  ArrowUpRight,
  TrendingDown,
  Activity,
  Maximize2,
  ChevronRight,
  Filter,
  Check,
  Zap,
  HardDrive
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// TYPE DEFINITIONS
interface AIJob {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'voice' | 'podcast' | 'render' | 'export';
  status: 'running' | 'paused' | 'queued' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  progress: number;
  provider: string;
  duration: string;
  size?: string;
  createdTime: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  type: 'project' | 'render' | 'publish';
  date: string;
  time: string;
  notes: string;
  reminderOn: boolean;
  status: 'scheduled' | 'completed';
}

interface NotificationItem {
  id: string;
  text: string;
  type: 'success' | 'failed' | 'warning' | 'info' | 'collab';
  time: string;
  read: boolean;
}

interface AIProductionControlCenterProps {
  setActiveTab: (tab: 'studio' | 'canvas' | 'timeline' | 'camera' | 'motion' | 'renderer' | 'cluster' | 'settings' | 'imagestudio' | 'videostudio' | 'assetmanager' | 'collab' | 'automation' | 'audiostudio' | 'voicedubbing' | 'podcaststudio' | 'livestreaming' | 'broadcastdirector' | 'productioncontrol') => void;
}

export default function AIProductionControlCenter({ setActiveTab }: AIProductionControlCenterProps) {
  // STATE MANAGEMENT
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'jobs' | 'calendar' | 'analytics' | 'health'>('dashboard');

  // Interactive Toast State
  const [toasts, setToasts] = useState<{ id: string; text: string; type: 'success' | 'info' | 'warning' | 'failed' }[]>([]);

  const triggerToast = (text: string, type: 'success' | 'info' | 'warning' | 'failed' = 'success') => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Job Queue List State
  const [jobs, setJobs] = useState<AIJob[]>([
    { id: 'job-1', name: '🎥 Nusantara Splendor Cinematic Intro-01', type: 'video', status: 'running', priority: 'high', progress: 45, provider: 'Gemini 2.5 Flash', duration: '2m 14s', size: '254MB', createdTime: '07:42 WITA' },
    { id: 'job-2', name: '🎤 Lontar Bali Epic Narration Dubbing', type: 'voice', status: 'running', priority: 'critical', progress: 82, provider: 'Nusantara Voice Synthesis', duration: '45s', size: '12MB', createdTime: '07:44 WITA' },
    { id: 'job-3', name: '🎵 Slendro Trance Cyber Gamelan Synthesis', type: 'audio', status: 'completed', priority: 'medium', progress: 100, provider: 'Local Synthesis Cluster', duration: '3m 10s', size: '36MB', createdTime: '07:30 WITA' },
    { id: 'job-4', name: '🖼️ Borobudur Sunrise Sunset Backdrop V4', type: 'image', status: 'queued', priority: 'high', progress: 0, provider: 'Imagen 3 Studio', duration: '---', createdTime: '07:46 WITA' },
    { id: 'job-5', name: '🎙️ Episode 12: Maritime Empires Review Run', type: 'podcast', status: 'paused', priority: 'low', progress: 30, provider: 'Gemini LLM Audio', duration: '12m 40s', size: '115MB', createdTime: '07:15 WITA' },
    { id: 'job-6', name: '📤 Gamelan Audio Waveform Render Out', type: 'render', status: 'running', priority: 'medium', progress: 15, provider: 'GPU Cloud Cluster', duration: '1m 20s', size: '84MB', createdTime: '07:48 WITA' },
    { id: 'job-7', name: '📦 Sumatra Jungle Soundscape MP3 Export', type: 'export', status: 'queued', priority: 'low', progress: 0, provider: 'FFmpeg Node Encoder', duration: '---', createdTime: '07:49 WITA' },
    { id: 'job-8', name: '🎬 Majapahit Ship Simulation CGI Trailer', type: 'video', status: 'failed', priority: 'high', progress: 55, provider: 'Gemini 2.5 Pro', duration: '3m 15s', createdTime: '06:30 WITA' },
  ]);

  // Calendar Event Schedules
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
    { id: 'ev-1', title: '🎬 Launching Majapahit Virtual Voyage S1', type: 'project', date: '2026-06-22', time: '10:00 WITA', notes: 'Pelepasan ekshibisi langsung dengan presenter Gusti Ayu Shanti', reminderOn: true, status: 'scheduled' },
    { id: 'ev-2', title: '⚙️ Bulk Compile Gamelan Audio Loops', type: 'render', date: '2026-06-22', time: '14:30 WITA', notes: 'Rendering final 12 loops slendro-pelog untuk soundscape', reminderOn: false, status: 'scheduled' },
    { id: 'ev-3', title: '📢 Publish Episode 4 (Podcast Maritime)', type: 'publish', date: '2026-06-23', time: '09:00 WITA', notes: 'Distribusi otomatis ke Spotify & Apple Podcasts Anchor', reminderOn: true, status: 'scheduled' },
    { id: 'ev-4', title: '📸 Re-render Sunset Borobudur Images', type: 'render', date: '2026-06-24', time: '16:00 WITA', notes: 'Gunakan preset ultra-detail Imagen 3 dengan aspect 16:9', reminderOn: true, status: 'scheduled' },
    { id: 'ev-5', title: '🚢 Maritime Live stream rehearsal', type: 'project', date: '2026-06-21', time: '15:00 WITA', notes: 'Gladi resik uji coba latency audio gamelan synthesizer', reminderOn: false, status: 'completed' },
  ]);

  // Form states for calendar creation
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventType, setNewEventType] = useState<'project' | 'render' | 'publish'>('project');
  const [newEventDate, setNewEventDate] = useState('2026-06-22');
  const [newEventTime, setNewEventTime] = useState('09:00 WITA');
  const [newEventNotes, setNewEventNotes] = useState('');

  // Notification center collection
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: 'not-1', text: '✅ AI Job Completed: "Slendro Trance Cyber Gamelan Synthesis" is ready.', type: 'success', time: '07:30 WITA', read: false },
    { id: 'not-2', text: '⚠️ Storage Limit Notification: Nusantara Cloud Drive is at 78.4% capacity.', type: 'warning', time: '07:12 WITA', read: false },
    { id: 'not-3', text: '❌ Export Failed: GPU Memory Overrun while rendering Majapahit CGI trailer.', type: 'failed', time: '06:30 WITA', read: true },
    { id: 'not-4', text: 'ℹ️ API Provider Node Update: Imagen 3 primary region switched to East-Asia.', type: 'info', time: '06:05 WITA', read: true },
    { id: 'not-5', text: '👥 Collaboration Sync: Gusti Ayu updated the timeline keyframes metadata.', type: 'collab', time: 'Yesterday', read: true },
  ]);

  // Live simulation parameters
  const [cpuUtilization, setCpuUtilization] = useState(38.4);
  const [memUtilization, setMemUtilization] = useState(5.12); // GB out of 16
  const [networkDownStream, setNetworkDownStream] = useState(942.5); // Mbps
  const [networkUpStream, setNetworkUpStream] = useState(482.1); // Mbps
  const [storageAllocation, setStorageAllocation] = useState(78.4); // GB used

  // Live simulated system updates
  useEffect(() => {
    const sysInterval = setInterval(() => {
      setCpuUtilization(prev => {
        const delta = (Math.random() * 8) - 4;
        return parseFloat(Math.max(10, Math.min(95, prev + delta)).toFixed(1));
      });
      setMemUtilization(prev => {
        const delta = (Math.random() * 0.12) - 0.06;
        return parseFloat(Math.max(2.1, Math.min(15.8, prev + delta)).toFixed(2));
      });
      setNetworkDownStream(prev => {
        const delta = (Math.random() * 60) - 30;
        return parseFloat(Math.max(200, Math.min(1800, prev + delta)).toFixed(1));
      });
      setNetworkUpStream(prev => {
        const delta = (Math.random() * 40) - 20;
        return parseFloat(Math.max(100, Math.min(1100, prev + delta)).toFixed(1));
      });
    }, 2000);

    return () => clearInterval(sysInterval);
  }, []);

  // Real-time AI Job progress calculation ticker
  useEffect(() => {
    const jobTicker = setInterval(() => {
      setJobs(prevJobs => {
        let updated = false;
        const newJobs = prevJobs.map(job => {
          if (job.status === 'running') {
            const increment = Math.floor(Math.random() * 8) + 3; // 3-10% progress increment
            const isCompleted = job.progress + increment >= 100;
            updated = true;

            if (isCompleted) {
              // Trigger notification & toast
              const completionMessage = `🎉 Job Completed: "${job.name}" rendered successfully at 100%!`;
              triggerToast(completionMessage, 'success');
              setNotifications(prevNots => [
                { id: Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11), text: completionMessage, type: 'success', time: new Date().toTimeString().slice(0, 5) + ' WITA', read: false },
                ...prevNots
              ]);

              return { ...job, progress: 100, status: 'completed', duration: 'Finished' };
            }
            return { ...job, progress: job.progress + increment };
          }
          return job;
        });

        // Autoplay/promote queued jobs if less than 3 are running
        const currentlyRunning = newJobs.filter(j => j.status === 'running').length;
        if (currentlyRunning < 3) {
          const firstQueuedIndex = newJobs.findIndex(j => j.status === 'queued');
          if (firstQueuedIndex !== -1) {
            newJobs[firstQueuedIndex] = {
              ...newJobs[firstQueuedIndex],
              status: 'running',
              progress: 5
            };
            triggerToast(`🚀 Job Started: "${newJobs[firstQueuedIndex].name}" is now running.`, 'info');
            updated = true;
          }
        }

        return updated ? newJobs : prevJobs;
      });
    }, 3000);

    return () => clearInterval(jobTicker);
  }, []);

  // CORE FUNCTIONS
  const handlePauseJob = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'paused' } : j));
    triggerToast('Pekerjaan AI ditangguhkan temporer!', 'info');
  };

  const handleResumeJob = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'running' } : j));
    triggerToast('Pekerjaan AI kembali dijalankan!', 'success');
  };

  const handleCancelJob = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'failed', progress: 0 } : j));
    triggerToast('Pekerjaan render AI dibatalkan.', 'warning');
  };

  const handleRetryJob = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'running', progress: 5 } : j));
    triggerToast('Mencoba ulang proses render AI...', 'info');
  };

  const handleChangePriority = (id: string, prio: 'low' | 'medium' | 'high' | 'critical') => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, priority: prio } : j));
    triggerToast(`Prioritas pekerjaan diganti ke ${prio.toUpperCase()}`, 'info');
  };

  // Batch Operations
  const handleBatchPauseAll = () => {
    setJobs(prev => prev.map(j => j.status === 'running' ? { ...j, status: 'paused' } : j));
    triggerToast('Semua pekerjaan aktif ditangguhkan!', 'warning');
  };

  const handleBatchResumeAll = () => {
    setJobs(prev => prev.map(j => j.status === 'paused' ? { ...j, status: 'running' } : j));
    triggerToast('Semua pekerjaan tertunda dilanjutkan!', 'success');
  };

  const handleBatchCancelAll = () => {
    setJobs(prev => prev.map(j => (j.status === 'running' || j.status === 'queued') ? { ...j, status: 'failed' } : j));
    triggerToast('Semua pekerjaan antrean dibatalkan.', 'failed');
  };

  // Add Calendar Event
  const handleAddCalendarEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) {
      triggerToast('Judul jadwal tidak boleh kosong!', 'warning');
      return;
    }
    const newEv: CalendarEvent = {
      id: 'ev-' + Date.now() + '-' + Math.random().toString(36).substring(2, 11),
      title: newEventTitle,
      type: newEventType,
      date: newEventDate,
      time: newEventTime,
      notes: newEventNotes,
      reminderOn: true,
      status: 'scheduled'
    };
    setCalendarEvents(prev => [newEv, ...prev]);
    setNewEventTitle('');
    setNewEventNotes('');
    setShowAddEvent(false);
    triggerToast('Kegiatan baru berhasil dijadwalkan!', 'success');
  };

  const handleToggleReminder = (id: string) => {
    setCalendarEvents(prev => prev.map(e => {
      if (e.id === id) {
        const targetState = !e.reminderOn;
        triggerToast(targetState ? 'Pengingat aktif untuk jadwal ini.' : 'Pengingat dimatikan.', 'info');
        return { ...e, reminderOn: targetState };
      }
      return e;
    }));
  };

  const handleDeleteEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== id));
    triggerToast('Jadwal dihapus dari kalender.', 'info');
  };

  // Notification actions
  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    triggerToast('Semua pemberitahuan dibersihkan.', 'info');
  };

  const handleTriggerMockStorageWarning = () => {
    const warningMsg = `⚠️ ALERT: Nusantara Local Server Storage limit has exceeded recommended 75%! (Used: ${storageAllocation} GB)`;
    setNotifications(prev => [
      { id: Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11), text: warningMsg, type: 'warning', time: 'Just details', read: false },
      ...prev
    ]);
    triggerToast('Disimulasikan laporan batasan kapasitas!', 'warning');
  };

  // CALCULATE COUNTERS FOR RE-RENDERING WIDGETS
  const countRunning = jobs.filter(j => j.status === 'running').length;
  const countQueued = jobs.filter(j => j.status === 'queued').length;
  const countCompleted = jobs.filter(j => j.status === 'completed').length;
  const countFailed = jobs.filter(j => j.status === 'failed').length;

  const unreadCount = notifications.filter(n => !n.read).length;

  // ANALYTICS PRESET DATA
  const dailyActivityData = [
    { name: 'Mon', images: 12, videos: 4, voice: 30, renders: 8 },
    { name: 'Tue', images: 18, videos: 6, voice: 42, renders: 12 },
    { name: 'Wed', images: 22, videos: 9, voice: 55, renders: 15 },
    { name: 'Thu', images: 15, videos: 5, voice: 38, renders: 10 },
    { name: 'Fri', images: 25, videos: 11, voice: 70, renders: 22 },
    { name: 'Sat', images: 32, videos: 14, voice: 95, renders: 28 },
    { name: 'Sun', images: 40, videos: 18, voice: 110, renders: 35 },
  ];

  const aiUsageDistribution = [
    { name: 'Gemini Text/Video AI', value: 45, color: '#6366f1' },
    { name: 'Imagen 3 Studio', value: 25, color: '#06b6d4' },
    { name: 'Nusantara Voice Synthesis', value: 20, color: '#10b981' },
    { name: 'GPU Cluster Render Engine', value: 10, color: '#f59e0b' },
  ];

  const storageGrowthData = [
    { name: 'Week 1', allocated: 45, actual: 41 },
    { name: 'Week 2', allocated: 60, actual: 52 },
    { name: 'Week 3', allocated: 80, actual: 68 },
    { name: 'Week 4', allocated: 100, actual: 78.4 },
  ];

  const providerLatencyData = [
    { name: 'Primary Gemini Node', ping: 38, load: 31 },
    { name: 'Nusantara Voice Synthesizer', ping: 62, load: 45 },
    { name: 'Imagen 3 Image Node', ping: 84, load: 22 },
    { name: 'FFmpeg Vector Cluster', ping: 14, load: 88 },
  ];

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 text-slate-100 min-h-[900px] relative overflow-hidden" id="workspace-production-control-center">
      
      {/* Toast Notifications Panel */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="control-panel-toasts">
        {toasts.map(toast => (
          <div key={toast.id} className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md animate-[slideIn_0.2s_ease-out] flex gap-3 pointer-events-auto ${
            toast.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
            toast.type === 'warning' ? 'bg-amber-950/90 border-amber-500/40 text-amber-200' :
            toast.type === 'failed' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
            'bg-slate-900/95 border-indigo-500/40 text-indigo-200'
          }`}>
            <div className="shrink-0 pt-0.5">
              {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4" />}
            </div>
            <p className="text-[11px] font-medium leading-relaxed">{toast.text}</p>
          </div>
        ))}
      </div>

      {/* HEADER SECTION */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-600/15 to-transparent border border-indigo-500/25 text-indigo-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg md:text-xl font-bold tracking-tight text-white uppercase font-mono">
                AI Production Control Center
              </h2>
              <span className="px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-[10px] font-mono font-bold rounded-full select-none">
                PHASE 13.5
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Sentralisasi monitoring kluster NusantaraVision AI — kelola seluruh modul studio penyiaran, pantau antrean pekerjaan, kelola agenda kalender, dan verifikasi analitik performa server.
            </p>
          </div>
        </div>

        {/* Global Control Status Header bar widgets */}
        <div className="flex items-center gap-2.5 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-900">
          <button
            onClick={() => {
              handleTriggerMockStorageWarning();
            }}
            className="px-3 py-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 text-[10px] uppercase font-mono font-bold rounded-xl cursor-pointer transition-colors flex items-center gap-1.5"
          >
            <Bell className="w-3.5 h-3.5 text-amber-400" /> Diskusikan Storage Limit
          </button>
          
          <div className="px-3 py-1.5 bg-indigo-950/20 border border-indigo-500/30 text-indigo-300 text-[10px] uppercase font-mono font-bold rounded-xl flex items-center gap-2 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block" />
            Core Cluster: Active Online
          </div>
        </div>
      </div>

      {/* QUICK SYSTEM TELETRAFFIC TILES ROWS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { title: 'PROYEK AKTIF', value: '4 Active', color: 'border-emerald-500/25 text-emerald-300 bg-emerald-950/5', icon: <Layers className="w-3.5 h-3.5" /> },
          { title: 'JOBS DALAM ANTREAN', value: `${countRunning} Running / ${countQueued} Queued`, color: 'border-cyan-500/25 text-cyan-300 bg-cyan-950/5', icon: <Clock className="w-3.5 h-3.5" /> },
          { title: 'RENDER STATUS', value: '2 Finished / 1 Active', color: 'border-amber-500/25 text-amber-300 bg-amber-950/5', icon: <Video className="w-3.5 h-3.5" /> },
          { title: 'EXPORT STATUS', value: '1 Ready / 1 Queued', color: 'border-rose-500/25 text-rose-300 bg-rose-950/5', icon: <Volume2 className="w-3.5 h-3.5" /> },
          { title: 'CLOUD STORAGE DRIVE', value: `${storageAllocation}GB / 100GB`, color: 'border-indigo-500/25 text-indigo-300 bg-indigo-950/5', icon: <HardDrive className="w-3.5 h-3.5" /> },
          { title: 'CPU UTILIZATION', value: `${cpuUtilization}%`, color: 'border-indigo-505/25 text-indigo-400 bg-indigo-950/5', icon: <Cpu className="w-3.5 h-3.5" /> },
          { title: 'MEMORY USAGE', value: `${memUtilization}GB / 16GB`, color: 'border-emerald-505/25 text-slate-300 bg-emerald-950/5', icon: <Activity className="w-3.5 h-3.5 animate-pulse" /> },
          { title: 'ALERT PENGINGAT', value: `${unreadCount} unread reports`, color: 'border-rose-501/25 text-rose-300 bg-rose-950/5', icon: <Bell className="w-3.5 h-3.5" /> },
        ].map((tile, idx) => (
          <div key={idx} className={`p-3.5 rounded-2xl border flex flex-col gap-1.5 ${tile.color}`}>
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1">
              {tile.icon}
              {tile.title}
            </span>
            <span className="text-xs font-black font-mono leading-none">{tile.value}</span>
          </div>
        ))}
      </div>

      {/* COMPREHENSIVE TAB LAYOUT STRATEGY */}
      <div className="flex flex-wrap bg-slate-900/40 p-1 border border-slate-900 rounded-2xl select-none" id="production-tabs-navigation">
        {[
          { id: 'dashboard', label: 'Overview Dashboard', icon: <Layers className="w-4 h-4 text-violet-400" /> },
          { id: 'jobs', label: 'Global Job Manager', icon: <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" /> },
          { id: 'calendar', label: 'Production Calendar', icon: <Calendar className="w-4 h-4 text-amber-400" /> },
          { id: 'analytics', label: 'Analytics Insights', icon: <TrendingUp className="w-4 h-4 text-cyan-400" /> },
          { id: 'health', label: 'System Health Monitor', icon: <Activity className="w-4 h-4 text-rose-400" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveSubTab(tab.id as any);
              triggerToast(`Buka panel: ${tab.label}`, 'info');
            }}
            className={`flex-1 py-3 text-[11px] font-bold tracking-wider rounded-xl cursor-pointer transition-all flex flex-col sm:flex-row items-center justify-center gap-2 ${
              activeSubTab === tab.id
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-md ring-1 ring-indigo-500/15'
                : 'text-slate-450 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB CONTENT GRID */}
      <div className="flex flex-col gap-6">

        {/* 1. OVERVIEW DASHBOARD */}
        {activeSubTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-[fadeIn_0.3s_ease-out]">
            
            {/* UNIFIED WORKSPACE (ONCLICK ACCESS - 9 CORE SERVICES) -> 8 COLS */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">Unified Broadcast Workspace Launcher</h3>
                      <p className="text-[11px] text-slate-450 mt-0.5">Sandi navigasi instan satu klik untuk berpindah modul ke segala tipe audio/video studio produksi.</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[9px] font-mono font-bold rounded-full select-none">
                    9 Integrated Streams
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { id: 'imagestudio', title: 'AI Image Studio', desc: 'Sintesis gambar pemandangan bahari nusantara dwi-dimensi.', icon: <Sparkles className="w-5 h-5 text-cyan-400" /> },
                    { id: 'videostudio', title: 'AI Video Studio', desc: 'Pembuat klip visual gerakan gelombang samudera dramatis.', icon: <Video className="w-5 h-5 text-emerald-400" /> },
                    { id: 'audiostudio', title: 'AI Audio & Music Studio', desc: 'Sintetis instrumen gamelan slendro & pelog bernada dinamis.', icon: <Volume2 className="w-5 h-5 text-violet-400" /> },
                    { id: 'voicedubbing', title: 'Voice & Dubbing Studio', desc: 'Layanan alih suara (dubbing) cerdas berbasis lontar kuno.', icon: <Languages className="w-5 h-5 text-amber-400" /> },
                    { id: 'podcaststudio', title: 'Podcast Studio', desc: 'Penyusunan naskah narasi dialog nakhoda bahari otomatis.', icon: <Rss className="w-5 h-5 text-rose-400" /> },
                    { id: 'livestreaming', title: 'Live Streaming Studio', desc: 'RTMP encoder ingest stream siaran digital dengan encoder HEVC.', icon: <Radio className="w-5 h-5 text-orange-400 animate-pulse" /> },
                    { id: 'broadcastdirector', title: 'Broadcast Director', desc: 'Sirkuit monitoring cue points, overlay, dan kamera virtual.', icon: <Tv className="w-5 h-5 text-sky-450" /> },
                    { id: 'assetmanager', title: 'Asset Manager', desc: 'Enkripsi perpustakaan aset metadata, gambar, dan MP4.', icon: <FolderLock className="w-5 h-5 text-teal-400" /> },
                    { id: 'automation', title: 'Workflow Automation', desc: 'Desain diagram langkah pemicuan tugas AI terjadwal lancar.', icon: <Sliders className="w-5 h-5 text-indigo-400" /> },
                  ].map((workspace) => (
                    <div
                      key={workspace.id}
                      onClick={() => {
                        setActiveTab(workspace.id as any);
                        triggerToast(`Dialihkan masuk ke: ${workspace.title}`, 'success');
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-900 hover:border-indigo-500/40 cursor-pointer transition-all hover:translate-y-[-2px] flex flex-col gap-3 group relative overflow-hidden"
                    >
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl group-hover:border-indigo-500/25">
                          {workspace.icon}
                        </div>
                        <span className="text-xs font-bold font-sans text-slate-100 group-hover:text-indigo-400 transition-colors leading-none">{workspace.title}</span>
                      </div>
                      <p className="text-[10.5px] leading-relaxed text-slate-450">
                        {workspace.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CLOUD STATUS & INTEGRATIONS HUB */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
                    <CloudLightning className="w-5 h-5 text-cyan-400" /> API Providers & Unified Cloud Node Status
                  </h3>
                  <span className="text-[10px] font-mono text-cyan-400">All Systems Functional (100% SLA)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { name: 'Gemini AI Ingress', status: 'Online', latency: '42ms', region: 'Seoul-1', color: 'text-indigo-400 bg-indigo-950/20' },
                    { name: 'Imagen 3 Synthesis', status: 'Online', latency: '82ms', region: 'Tokyo-2', color: 'text-cyan-400 bg-cyan-950/20' },
                    { name: 'Gamelan Synth Host', status: 'Online', latency: '12ms', region: 'Local GPU', color: 'text-emerald-400 bg-emerald-950/20' },
                    { name: 'Nusantara Voice Node', status: 'Online', latency: '58ms', region: 'Jakarta-3', color: 'text-amber-400 bg-amber-950/20' },
                  ].map((node, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-slate-200">{node.name}</span>
                        <span className="text-[9px] text-slate-500 font-mono uppercase">{node.region}</span>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${node.color}`}>
                          {node.status} • {node.latency}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* NOTIFICATION FEED & RENDER/EXPORT QUEUE QUICK VIEW -> 4 COLS */}
            <div className="lg:col-span-4 flex flex-col gap-6">

              {/* QUICK NOTIFICATION CENTER */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4.5 h-4.5 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-350 tracking-wider font-mono">LIVE EVENTS LOG (NOTIFICATIONS)</span>
                  </div>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 bg-rose-505/20 border border-rose-500/30 text-rose-300 text-[9px] font-bold rounded-md uppercase font-mono animate-pulse">
                      {unreadCount} NEW REPORTS
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                  {notifications.slice(0, 5).map((not) => (
                    <div
                      key={not.id}
                      onClick={() => handleMarkAsRead(not.id)}
                      className={`p-3 rounded-xl border flex gap-2.5 transition-all cursor-pointer ${
                        not.read 
                          ? 'bg-slate-950/30 border-slate-900 text-slate-450' 
                          : 'bg-slate-950 border-slate-850 text-slate-200 shadow-md ring-1 ring-indigo-500/10'
                      }`}
                    >
                      <div className="shrink-0 pt-0.5">
                        {not.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        {not.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                        {not.type === 'failed' && <X className="w-3.5 h-3.5 text-rose-500" />}
                        {not.type === 'info' && <Cpu className="w-3.5 h-3.5 text-sky-400" />}
                        {not.type === 'collab' && <Layers className="w-3.5 h-3.5 text-violet-400" />}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-[11px] leading-relaxed font-medium">{not.text}</p>
                        <span className="text-[9px] font-mono text-slate-500">{not.time}</span>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="text-center py-6 text-slate-500 text-xs font-mono">
                      Tidak ada notifikasi aktif.
                    </div>
                  )}
                </div>

                {notifications.length > 0 && (
                  <button
                    onClick={handleClearAllNotifications}
                    className="w-full py-1.5 bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-900 text-[10px] font-bold tracking-wider rounded-xl hover:bg-slate-900 transition-colors uppercase font-mono"
                  >
                    Clear All Alerts
                  </button>
                )}
              </div>

              {/* RENDER & EXPORT QUEUE SYNC LIST */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <span className="text-xs font-bold text-slate-350 font-mono uppercase tracking-wider">ACTIVE JOBS SNAPSHOT</span>
                  <button
                    onClick={() => setActiveSubTab('jobs')}
                    className="text-[10px] text-indigo-400 font-bold hover:underline flex items-center gap-0.5"
                  >
                    View All <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex flex-col gap-2.5">
                  {jobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 truncate pr-5">{job.name}</span>
                        <span className={`px-2 py-0.5 uppercase text-[8px] font-mono font-black rounded ${
                          job.status === 'running' ? 'bg-indigo-950 text-indigo-300 animate-pulse' :
                          job.status === 'failed' ? 'bg-rose-950 text-rose-300' :
                          job.status === 'completed' ? 'bg-emerald-950 text-emerald-300' :
                          'bg-slate-900 text-slate-400'
                        }`}>
                          {job.status}
                        </span>
                      </div>

                      {/* Progress bar info */}
                      {job.status !== 'completed' && job.status !== 'failed' && (
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between text-[9px] font-mono text-slate-500">
                            <span>Progress: {job.progress}%</span>
                            <span>{job.duration}</span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ width: `${job.progress}%` }} />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[9.5px] font-mono text-slate-500 pt-1.5 border-t border-slate-900/50">
                        <span>Provider: <strong className="text-slate-400">{job.provider}</strong></span>
                        <span>Priority: <strong className="text-amber-500 uppercase">{job.priority}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 2. GLOBAL JOB MANAGER */}
        {activeSubTab === 'jobs' && (
          <div className="bg-slate-900/20 border border-slate-905 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5 animate-[fadeIn_0.3s_ease-out]">
            
            <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-250 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-emerald-400" /> Unified Intelligent AI Job Queue Manager
                </h3>
                <p className="text-xs text-slate-400 mt-1">Mengelola seluruh proses rendering video CGI, draf alih suara, transkripsi naskah, dan asisten multimedia secara real-time.</p>
              </div>

              {/* Batch Operations Actions Bar */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleBatchResumeAll}
                  className="px-2.5 py-1 text-[10px] bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 font-bold font-mono rounded hover:bg-emerald-950/40 transition-colors uppercase cursor-pointer"
                >
                  ▶️ Resume All
                </button>
                <button
                  onClick={handleBatchPauseAll}
                  className="px-2.5 py-1 text-[10px] bg-amber-955/20 border border-amber-500/30 text-amber-300 font-bold font-mono rounded hover:bg-amber-950/40 transition-colors uppercase cursor-pointer"
                >
                  ⏸️ Pause All
                </button>
                <button
                  onClick={handleBatchCancelAll}
                  className="px-2.5 py-1 text-[10px] bg-rose-955/20 border border-rose-500/30 text-rose-300 font-bold font-mono rounded hover:bg-rose-950/40 transition-colors uppercase cursor-pointer"
                >
                  ❌ Cancel All
                </button>
              </div>
            </div>

            {/* Master Job Tables/Cards */}
            <div className="flex flex-col gap-3">
              {jobs.map((job) => (
                <div key={job.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Job Identity column */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl shrink-0">
                      {job.type === 'image' && <Sparkles className="w-5 h-5 text-cyan-400" />}
                      {job.type === 'video' && <Video className="w-5 h-5 text-emerald-400" />}
                      {job.type === 'audio' && <Volume2 className="w-5 h-5 text-violet-400" />}
                      {job.type === 'voice' && <Languages className="w-5 h-5 text-amber-400" />}
                      {job.type === 'podcast' && <Rss className="w-5 h-5 text-rose-450" />}
                      {job.type === 'render' && <Tv className="w-5 h-5 text-orange-400" />}
                      {job.type === 'export' && <FolderLock className="w-5 h-5 text-indigo-400" />}
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-100">{job.name}</span>
                        <code className="text-[9px] bg-slate-900 border border-slate-850 px-1.5 py-0.5 rounded text-indigo-400 font-mono">ID: {job.id}</code>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        Provider: <strong className="text-slate-400">{job.provider}</strong> | Created: {job.createdTime}
                      </span>
                    </div>
                  </div>

                  {/* Progress Indicators Column */}
                  <div className="flex-1 max-w-sm md:mx-6 flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-450">
                      <span>Proses rendering: <strong className="text-slate-300">{job.progress}%</strong></span>
                      <span>{job.status === 'running' ? `Est. ${job.duration}` : '---'}</span>
                    </div>
                    
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-1000 ${
                        job.status === 'failed' ? 'bg-rose-500' :
                        job.status === 'completed' ? 'bg-emerald-500' :
                        job.status === 'paused' ? 'bg-amber-500' : 'bg-indigo-500'
                      }`} style={{ width: `${job.progress}%` }} />
                    </div>
                  </div>

                  {/* Operational actions side button groups */}
                  <div className="flex items-center gap-2.5 flex-wrap">
                    
                    {/* Priority Indicator Selector drop/bar */}
                    <div className="flex flex-col gap-1 pr-3 border-r border-slate-900/40">
                      <span className="text-[8px] text-slate-500 font-mono uppercase">PRIORITY LEVEL:</span>
                      <div className="flex gap-1.5">
                        {(['low', 'medium', 'high', 'critical'] as const).map(prio => (
                          <button
                            key={prio}
                            onClick={() => handleChangePriority(job.id, prio)}
                            className={`px-1.5 py-0.5 text-[8px] font-bold rounded uppercase ${
                              job.priority === prio 
                                ? 'bg-indigo-500 text-slate-950 font-black' 
                                : 'bg-slate-900 text-slate-500 hover:text-slate-400'
                            }`}
                          >
                            {prio}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Operational controls */}
                    <div className="flex gap-1.5">
                      {job.status === 'running' && (
                        <button
                          onClick={() => handlePauseJob(job.id)}
                          className="p-1 px-2.5 bg-amber-950/20 border border-amber-500/20 text-amber-300 hover:bg-amber-950/40 text-[10px] rounded font-mono font-bold uppercase transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Pause className="w-3 h-3" /> Pause
                        </button>
                      )}

                      {job.status === 'paused' && (
                        <button
                          onClick={() => handleResumeJob(job.id)}
                          className="p-1 px-2.5 bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 hover:bg-emerald-950/40 text-[10px] rounded font-mono font-bold uppercase transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3" /> Resume
                        </button>
                      )}

                      {(job.status === 'running' || job.status === 'queued') && (
                        <button
                          onClick={() => handleCancelJob(job.id)}
                          className="p-1 px-2.5 bg-rose-955/20 border border-rose-500/20 text-rose-300 hover:bg-rose-950/40 text-[10px] rounded font-mono font-bold uppercase transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3 h-3" /> Cancel
                        </button>
                      )}

                      {(job.status === 'failed' || job.status === 'completed') && (
                        <button
                          onClick={() => handleRetryJob(job.id)}
                          className="p-1 px-2.5 bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-850 text-[10px] rounded font-mono font-bold uppercase transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" /> Retry
                        </button>
                      )}
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* 3. PRODUCTION CALENDAR */}
        {activeSubTab === 'calendar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-[fadeIn_0.3s_ease-out]">
            
            {/* ADD EVENT CALENDAR DIALOG */}
            <div className="lg:col-span-4 bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
              <span className="text-xs font-bold text-slate-350 tracking-wider font-mono uppercase pb-2 border-b border-slate-900">
                ⭐ Schedule New Production Event
              </span>

              <form onSubmit={handleAddCalendarEvent} className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Event Title:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Publish Epic Gamelan Episode 4"
                    className="bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded-xl p-2.5 text-xs text-slate-200 outline-none"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Category:</label>
                    <select
                      className="bg-slate-950 border border-slate-900 rounded-xl p-2 text-xs text-slate-200 outline-none"
                      value={newEventType}
                      onChange={(e) => setNewEventType(e.target.value as any)}
                    >
                      <option value="project">Project Schedule</option>
                      <option value="render">Render Schedule</option>
                      <option value="publish">Publish Schedule</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Target Time:</label>
                    <input
                      type="text"
                      className="bg-slate-950 border border-slate-900 rounded-xl p-2 text-xs text-slate-200 outline-none"
                      value={newEventTime}
                      onChange={(e) => setNewEventTime(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Target Date:</label>
                  <input
                    type="date"
                    className="bg-slate-950 border border-slate-900 rounded-xl p-2 text-xs text-slate-200 outline-none"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Crew Notes / Reminders:</label>
                  <textarea
                    placeholder="Provide additional guidelines for live streaming crew"
                    rows={3}
                    className="bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded-xl p-2 text-xs text-slate-200 outline-none"
                    value={newEventNotes}
                    onChange={(e) => setNewEventNotes(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-slate-950 hover:text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4 stroke-[3px]" /> Schedule Event
                </button>
              </form>
            </div>

            {/* SCHEDULE MASTER CALENDAR VIEWS */}
            <div className="lg:col-span-8 bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <span className="text-xs font-bold text-slate-250 font-mono flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400" /> NusantaraVision Active Broadcast Calendars
                </span>
                <span className="text-[10px] text-slate-550 font-mono">Today: Monday, June 22, 2026</span>
              </div>

              {/* Event Schedule Timeline List */}
              <div className="flex flex-col gap-2.5">
                {calendarEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      ev.status === 'completed'
                        ? 'bg-slate-900/30 border-slate-950 text-slate-500 opacity-60'
                        : 'bg-slate-950 border-slate-900 text-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 p-2 bg-slate-900 border border-slate-850 rounded-xl self-center">
                        {ev.type === 'project' && <Zap className="w-4.5 h-4.5 text-amber-400" />}
                        {ev.type === 'render' && <Video className="w-4.5 h-4.5 text-cyan-400" />}
                        {ev.type === 'publish' && <Tv className="w-4.5 h-4.5 text-emerald-400" />}
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold">{ev.title}</span>
                          <span className={`px-1.5 py-0.5 text-[8px] font-mono font-bold rounded uppercase ${
                            ev.type === 'project' ? 'bg-amber-950 text-amber-300' :
                            ev.type === 'render' ? 'bg-cyan-950 text-cyan-300' :
                            'bg-emerald-950 text-emerald-300'
                          }`}>
                            {ev.type}
                          </span>
                        </div>
                        <p className="text-[10.5px] text-slate-450 leading-relaxed italic pr-5">{ev.notes}</p>
                        <span className="text-[9.5px] font-mono text-slate-550 flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3 text-indigo-400" /> Deadline: {ev.date} @ {ev.time}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t sm:border-none border-slate-900/40 pt-2.5 sm:pt-0 justify-between sm:justify-end">
                      <button
                        onClick={() => handleToggleReminder(ev.id)}
                        className={`px-3 py-1 text-[10px] font-mono rounded-lg border cursor-pointer ${
                          ev.reminderOn
                            ? 'bg-amber-955/20 border-amber-500/20 text-amber-300'
                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-400'
                        }`}
                      >
                        🔔 {ev.reminderOn ? 'Reminder ON' : 'Turn Alarm On'}
                      </button>

                      <button
                        onClick={() => handleDeleteEvent(ev.id)}
                        className="p-1 px-2.5 text-slate-500 hover:text-rose-400 border border-transparent hover:border-rose-500/10 rounded-lg cursor-pointer"
                        title="Delete Schedule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* 4. ANALYTICS INSIGHTS */}
        {activeSubTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-[fadeIn_0.3s_ease-out]">
            
            {/* DAILY ACTIVITY CHARTS AREA -> 8 COLS */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">NusantaraVision Daily Job Turnaround Statistics</h3>
                    <p className="text-xs text-slate-400 mt-1">Siklus tren pengerjaan metadata gambar, klip video CGI, narasi audio, dan rendering per hari.</p>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> +24% Performance Increase
                  </span>
                </div>

                {/* Recharts Area/Bar block */}
                <div className="h-64 md:h-72 w-full mt-2" id="recharts-daily-activity-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dailyActivityData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '12px' }}
                        labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                      />
                      <Legend verticalAlign="top" height={36} iconSize={10} fontSize={11} wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="images" name="Images Generated" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="videos" name="Videos Rendered" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="voice" name="Voice Audio Seconds" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* STORAGE GROWTH OVER TIME CHARTS */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
                <span className="text-xs font-bold text-slate-250 font-mono uppercase tracking-wider pb-3 border-b border-slate-900">
                  📁 Live Storage Accumulation Trend (Weekly)
                </span>

                <div className="h-48 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={storageGrowthData}>
                      <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} unit="GB" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '12px' }}
                      />
                      <Area type="monotone" dataKey="actual" name="Drive Usage GB" stroke="#6366f1" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* AI PIE DISTRIBUTION AND LATENCIES CHECK -> 4 COLS */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* AI CONSUMPTION PIE CHART */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <span className="text-xs font-bold text-slate-250 font-mono uppercase tracking-wider pb-3 border-b border-slate-900">
                  ⚡ AI Tokens & Engine Resource Distribution
                </span>

                <div className="h-56 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={aiUsageDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {aiUsageDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie Chart Legend details */}
                <div className="flex flex-col gap-2">
                  {aiUsageDistribution.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-slate-350">{item.name}</span>
                      </div>
                      <span className="font-mono text-slate-400 font-bold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SERVICE RESPONSE LATENCY INSIGHTS */}
              <div className="bg-slate-900/20 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
                <span className="text-xs font-bold text-slate-250 font-mono uppercase tracking-wider pb-3 border-b border-slate-900">
                  🔋 Core Providers API Load & Latency Balance
                </span>

                <div className="flex flex-col gap-3">
                  {providerLatencyData.map((prov, i) => (
                    <div key={i} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-200">{prov.name}</span>
                        <span className="text-[10px] font-mono text-emerald-400">{prov.ping} ms Ping</span>
                      </div>
                      
                      {/* Load progress */}
                      <div className="flex flex-col gap-0.5">
                        <div className="flex justify-between text-[9px] font-mono text-slate-500">
                          <span>Node Traffic: {prov.load}%</span>
                          <span>Active Connection</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${prov.load}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 5. SYSTEM HEALTH MONITOR */}
        {activeSubTab === 'health' && (
          <div className="bg-slate-900/20 border border-slate-905 rounded-2.5xl p-5 md:p-6 flex flex-col gap-6 animate-[fadeIn_0.3s_ease-out]">
            
            <div className="border-b border-slate-900 pb-3">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
                <Activity className="w-5 h-5 text-rose-400 animate-pulse" /> Active Server Cluster System Health telemetry
              </h3>
              <p className="text-xs text-slate-400 mt-1">Sirkuit pengawas utilisasi CPU virtual, alokasi penyimpanan SSD lokal NusantaraVision, dan pemintas lalu lintas internet siaran.</p>
            </div>

            {/* Simulated Live Ticker Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Virt. CPU monitor */}
              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 font-mono uppercase">VIRTUAL CPU LOAD</span>
                  <Cpu className="w-5 h-5 text-indigo-400" />
                </div>
                
                <div className="flex flex-col justify-center items-center py-4 relative">
                  <span className="text-3xl font-black font-mono text-indigo-400">{cpuUtilization}%</span>
                  <span className="text-[10px] text-slate-500 font-mono mt-1">Multi-Threading (8 Cores)</span>
                </div>

                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${cpuUtilization}%` }} />
                </div>

                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Threshold Limit: 85%</span>
                  <span>Normal Operations</span>
                </div>
              </div>

              {/* Memory Allocation */}
              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 font-mono uppercase">MEMORY ALLOCATION</span>
                  <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
                </div>
                
                <div className="flex flex-col justify-center items-center py-4 relative">
                  <span className="text-3xl font-black font-mono text-emerald-400">{memUtilization} GB</span>
                  <span className="text-[10px] text-slate-500 font-mono mt-1">Memory Allocation / 16.0 GB Max</span>
                </div>

                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(memUtilization / 16) * 100}%` }} />
                </div>

                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Free Memory: {parseFloat((16 - memUtilization).toFixed(2))} GB</span>
                  <span>Buffered: 1.25 GB</span>
                </div>
              </div>

              {/* Network IO Bandwidth */}
              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 font-mono uppercase">INCOMING/OUTGOING IO TARIFF</span>
                  <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
                </div>
                
                <div className="flex flex-col justify-center items-center py-4 relative">
                  <span className="text-2xl font-black font-mono text-cyan-400">{networkDownStream} Mbps</span>
                  <span className="text-[10px] text-slate-500 font-mono mt-1">Outgoing RTMP Ingestion: {networkUpStream} Mbps</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-[10px] bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                  <div className="border-r border-slate-800">
                    <span className="text-slate-500 block">BITRATE RX:</span>
                    <strong className="text-slate-305 font-mono">{parseFloat((networkDownStream / 8).toFixed(1))} MB/s</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">BITRATE TX:</span>
                    <strong className="text-slate-305 font-mono">{parseFloat((networkUpStream / 8).toFixed(1))} MB/s</strong>
                  </div>
                </div>
              </div>

            </div>

            {/* Checklists for all nodes */}
            <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
              <span className="text-xs font-bold text-slate-350 block mb-3 font-mono">📡 Nusantara Server Integration Node Checklists:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: 'GPU Cluster Accelerator 01', type: 'Intel Core Synthesizer', latency: '4ms', working: true },
                  { name: 'Primary SQLite Keyframe Cache', type: 'Local State Memory Storage', latency: '1ms', working: true },
                  { name: 'FFmpeg Audio Wave Transcoder', type: 'Gamelan slendro compressor', latency: '12ms', working: true },
                  { name: 'Gemini 2.5 Pro Multilingual Engine', type: 'Translating Lontar ancient Bali', latency: '42ms', working: true },
                  { name: 'Imagen 3 Artistic Rasterizer', type: 'Sumatra & Borobudur Backdrop V4', latency: '82ms', working: true },
                  { name: 'Live Streaming RTMP Server Node', type: 'Primary streaming engine route', latency: '6ms', working: true },
                ].map((node, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-900 bg-slate-900/30 flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-slate-205">{node.name}</span>
                      <span className="text-[10px] text-slate-500">{node.type} • {node.latency}</span>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-400 font-bold bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5 rounded-full select-none">
                      <Check className="w-3.5 h-3.5" /> ONLINE
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
