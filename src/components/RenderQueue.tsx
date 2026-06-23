import React, { useState, useEffect, useRef } from 'react';
import { RenderTask } from '../types';
import { 
  Film, 
  Play, 
  Pause, 
  Settings, 
  Download, 
  Trash2, 
  ListOrdered, 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  Sparkles, 
  Clock, 
  Activity, 
  RefreshCw, 
  Copy, 
  ArrowUp, 
  ArrowDown, 
  Info, 
  Search, 
  Sliders, 
  Bell, 
  AlertOctagon, 
  Zap,
  Grid,
  Filter,
  Check,
  PowerOff,
  Power,
  RotateCcw
} from 'lucide-react';
import { 
  RenderQueueService, 
  AdvancedRenderJob, 
  JobPriority, 
  RenderSystemStats, 
  RenderNotification, 
  RecoveryEngine,
  INITIAL_ADVANCED_JOBS
} from '../services/renderQueueBackend';

interface RenderQueueProps {
  queue: RenderTask[];
  onTriggerBatchRender: () => void;
  onAddTask: (task: RenderTask) => void;
  onRemoveTask: (id: string) => void;
}

export default function RenderQueue({
  queue,
  onTriggerBatchRender,
  onAddTask,
  onRemoveTask
}: RenderQueueProps) {
  // Services
  const serviceRef = useRef(new RenderQueueService());
  const recoveryRef = useRef(new RecoveryEngine());

  // UI States
  const [jobs, setJobs] = useState<AdvancedRenderJob[]>([]);
  const [stats, setStats] = useState<RenderSystemStats>({
    cpuUsage: 2,
    gpuUsage: 0,
    memoryUsage: 3.4,
    onlineCores: 8,
    activeJobsCount: 0
  });
  const [notifications, setNotifications] = useState<RenderNotification[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<'All' | JobPriority>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'rendering' | 'queued' | 'completed' | 'failed' | 'paused'>('All');
  const [viewGrouped, setViewGrouped] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'queue' | 'history' | 'diagnostics'>('queue');
  
  // Create / Export form inputs
  const [resolution, setResolution] = useState<'720p' | '1080p' | '4k'>('1080p');
  const [fps, setFps] = useState<number>(30);
  const [exportName, setExportName] = useState<string>('Teaser_Cinematic_Nusantara_2077');
  const [selectedPriority, setSelectedPriority] = useState<JobPriority>('Normal');
  const [selectedProvider, setSelectedProvider] = useState<string>('Nusantara-Core-01');
  const [selectedModel, setSelectedModel] = useState<string>('Sora-Ultra-1.5');

  // Interactive Live Toast Notifications
  const [toastMessage, setToastMessage] = useState<RenderNotification | null>(null);

  // Drag & Drop
  const [draggedJobId, setDraggedJobId] = useState<string | null>(null);

  // Load and check initial states
  useEffect(() => {
    const backup = serviceRef.current.getJobs();
    
    // Sync external props tasks if they contain things not in the backend
    if (queue.length > 0) {
      const merged = [...backup];
      queue.forEach(qTask => {
        if (!merged.some(m => m.id === qTask.id)) {
          merged.push({
            ...qTask,
            priority: 'Normal',
            stage: qTask.status === 'completed' ? 'Completed' : 'Idle',
            provider: 'Nusantara-Core-01',
            model: 'Sora-Ultra-1.5',
            cpuUsed: 0,
            gpuUsed: 0,
            memoryUsed: 0,
            logs: [`[PROPS] Syncing external preset task [${qTask.outputName}]`]
          });
        }
      });
      serviceRef.current.setJobs(merged);
    }

    setJobs(serviceRef.current.getJobs());
    setNotifications(serviceRef.current['notificationService'].getNotifications());

    // Auto Interruption recovery handler
    const recoveryResult = recoveryRef.current.checkRecoveryState();
    if (recoveryResult.wasInterrupted && recoveryResult.recoveredJobs) {
      serviceRef.current.setJobs(recoveryResult.recoveredJobs);
      setJobs(recoveryResult.recoveredJobs);
      
      const notif = serviceRef.current['notificationService'].trigger(
        'Completed',
        'Sistem Berhasil Dipulihkan!',
        'Sistem rendering pulih dari kegagalan daya tidak terduga. Melanjutkan pengerjaan task.'
      );
      triggerToast(notif);
    }
  }, [queue]);

  // Main Background Worker Loop simulation ticking
  useEffect(() => {
    const workerInterval = setInterval(() => {
      // Tick processing iteration
      const result = serviceRef.current.processIteration(() => {});
      setJobs([...result.jobs]);
      
      // Update system metrics
      setStats(serviceRef.current.calculateSystemStats());

      if (result.notificationTriggered) {
        setNotifications([...serviceRef.current['notificationService'].getNotifications()]);
        triggerToast(result.notificationTriggered);
      }
    }, 2000);

    return () => clearInterval(workerInterval);
  }, []);

  // Utility toast display trigger
  const triggerToast = (notif: RenderNotification) => {
    setToastMessage(notif);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Job operations Handlers
  const handleAddNewJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exportName.trim()) return;

    const newJob = serviceRef.current.addJob({
      outputName: exportName,
      resolution,
      fps,
      priority: selectedPriority,
      provider: selectedProvider,
      model: selectedModel
    });

    // Notify parent
    onAddTask({
      id: newJob.id,
      projectId: newJob.projectId,
      sceneIds: newJob.sceneIds,
      outputName: newJob.outputName,
      resolution: newJob.resolution,
      fps: newJob.fps,
      progress: newJob.progress,
      status: newJob.status,
      createdAt: newJob.createdAt,
      estimatedTimeSec: newJob.estimatedTimeSec
    });

    setJobs(serviceRef.current.getJobs());
  };

  const handlePause = (id: string) => {
    const updated = serviceRef.current.pauseJob(id);
    setJobs([...updated]);
  };

  const handleResume = (id: string) => {
    const updated = serviceRef.current.resumeJob(id);
    setJobs([...updated]);
  };

  const handleCancel = (id: string) => {
    const updated = serviceRef.current.cancelJob(id);
    setJobs([...updated]);
    onRemoveTask(id);
  };

  const handleRetry = (id: string) => {
    const updated = serviceRef.current.retryJob(id);
    setJobs([...updated]);
  };

  const handleDuplicate = (id: string) => {
    const updated = serviceRef.current.duplicateJob(id);
    setJobs([...updated]);
  };

  const handleForceFail = (id: string) => {
    const updated = jobs.map(j => {
      if (j.id === id) {
        return {
          ...j,
          status: 'failed' as const,
          stage: 'Render Failed' as const,
          cpuUsed: 0,
          gpuUsed: 0,
          memoryUsed: 0,
          logs: [...j.logs, '[ERROR] Manual cancellation or host thread segmentation fault!']
        };
      }
      return j;
    });
    serviceRef.current.setJobs(updated);
    setJobs(updated);

    const notif = serviceRef.current['notificationService'].trigger(
      'Failed',
      'Render Gagal',
      `Compile task ${jobs.find(j => j.id === id)?.outputName} digagalkan secara manual.`
    );
    triggerToast(notif);
  };

  // Safe Interruption Power Spike recovery demo trigger
  const handleSimulateOutage = () => {
    const currentJobs = serviceRef.current.getJobs();
    const target = recoveryRef.current.simulateInterruption(currentJobs);
    setJobs(target);
    setStats({ cpuUsage: 0, gpuUsage: 0, memoryUsage: 0, onlineCores: 0, activeJobsCount: 0 });

    const notif = serviceRef.current['notificationService'].trigger(
      'Failed',
      'Shutdown Paksa / Power Spike!',
      'Simulasi server crash berhasil diaktifkan. Muat ulang halaman untuk melihat Auto Recovery Engine beraksi!'
    );
    triggerToast(notif);
  };

  // Manual priority shift buttons (Reorder controls)
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const items = [...jobs];
    const temp = items[index];
    items[index] = items[index - 1];
    items[index - 1] = temp;
    serviceRef.current.setJobs(items);
    setJobs(items);
  };

  const handleMoveDown = (index: number) => {
    if (index === jobs.length - 1) return;
    const items = [...jobs];
    const temp = items[index];
    items[index] = items[index + 1];
    items[index + 1] = temp;
    serviceRef.current.setJobs(items);
    setJobs(items);
  };

  // Drag & Drop implementation
  const handleDragStart = (id: string) => {
    setDraggedJobId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetId: string) => {
    if (!draggedJobId || draggedJobId === targetId) return;

    const items = [...jobs];
    const draggedIdx = items.findIndex(j => j.id === draggedJobId);
    const targetIdx = items.findIndex(j => j.id === targetId);

    if (draggedIdx !== -1 && targetIdx !== -1) {
      const [draggedItem] = items.splice(draggedIdx, 1);
      items.splice(targetIdx, 0, draggedItem);
      serviceRef.current.setJobs(items);
      setJobs(items);
    }
    setDraggedJobId(null);
  };

  // Batch command triggers
  const handleStartAllQueued = () => {
    const updated = jobs.map(j => {
      if (j.status === 'queued' && j.stage !== 'Paused') {
        return {
          ...j,
          status: 'rendering' as const,
          stage: 'Handshaking Cluster' as const,
          logs: [...j.logs, '[BATCH] Force triggered render pipeline.']
        };
      }
      return j;
    });
    serviceRef.current.setJobs(updated);
    setJobs(updated);
    onTriggerBatchRender();
  };

  const handlePauseAllRunning = () => {
    const updated = jobs.map(j => {
      if (j.status === 'rendering') {
        return {
          ...j,
          status: 'queued' as const,
          stage: 'Paused' as const,
          logs: [...j.logs, '[BATCH] Thread halted by broadcast system key.']
        };
      }
      return j;
    });
    serviceRef.current.setJobs(updated);
    setJobs(updated);
  };

  const handleClearFinished = () => {
    const updated = jobs.filter(j => j.status !== 'completed' && j.status !== 'failed');
    serviceRef.current.setJobs(updated);
    setJobs(updated);
  };

  // Filter & Search Logic
  const getFilteredJobs = () => {
    return jobs.filter(j => {
      const matchSearch = j.outputName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          j.provider.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          j.model.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchPriority = priorityFilter === 'All' ? true : j.priority === priorityFilter;
      const matchStatus = statusFilter === 'All' ? true : j.status === statusFilter || (statusFilter === 'paused' && j.stage === 'Paused');

      return matchSearch && matchPriority && matchStatus;
    });
  };

  const filteredJobs = getFilteredJobs();

  // Helper styles for priority level indicators
  const getPriorityBadge = (p: JobPriority) => {
    switch (p) {
      case 'Critical': return 'bg-rose-500/10 border-rose-400/30 text-rose-400 font-bold';
      case 'High': return 'bg-amber-500/10 border-amber-400/30 text-amber-400';
      case 'Normal': return 'bg-blue-500/10 border-blue-400/20 text-blue-300';
      case 'Low': return 'bg-slate-800 text-slate-400 border-transparent';
    }
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-200 min-h-[600px] relative overflow-hidden" id="advanced-renderer-manager">
      
      {/* Dynamic Floating Notification Alert Banner */}
      {toastMessage && (
        <div className="absolute top-4 right-4 z-50 max-w-sm bg-slate-900 border-2 border-emerald-500/40 p-3.5 rounded-xl shadow-2xl animate-[slideIn_0.3s_ease-out] flex gap-3 items-start backdrop-blur-md">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Bell className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              {toastMessage.title}
            </h4>
            <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">{toastMessage.message}</p>
          </div>
        </div>
      )}

      {/* Header section with icons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500/10 to-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center shadow-lg">
            <Film className="w-5 h-5 animate-[spin_6s_linear_infinite]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-sans">
                Render Pipeline & Backplane Worker
              </h3>
              <span className="p-[1px] px-2 bg-blue-500/10 border border-blue-400/20 text-blue-400 text-[9px] font-mono font-bold rounded-full">Phase 12.2</span>
            </div>
            <p className="text-[11.5px] text-slate-500 font-sans mt-0.5">Automated queue grouping, safepoint fault tolerance recovery, and parallel GPU scheduler orchestration.</p>
          </div>
        </div>

        {/* Global Control Toggles */}
        <div className="flex flex-wrap items-center gap-2 font-sans">
          <button
            onClick={handleStartAllQueued}
            className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] rounded-xl shadow-lg border border-emerald-400/20 flex items-center gap-1.5 cursor-pointer transition-all duration-150"
            title="Schedules or starts rendering for all queued items"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" /> Jalankan Antrian
          </button>
          
          <button
            onClick={handlePauseAllRunning}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-350 font-bold text-[11px] rounded-xl border border-slate-800 flex items-center gap-1.5 cursor-pointer transition-all duration-150"
            title="Halts active GPU tasks temporarily"
          >
            <Pause className="w-3.5 h-3.5 text-slate-450" /> Jeda Antrian
          </button>

          <button
            onClick={handleSimulateOutage}
            className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/25 text-rose-450 font-semibold text-[11px] rounded-xl border border-rose-500/25 flex items-center gap-1.5 cursor-pointer transition-all duration-150"
            title="Simulates an instant total crash. Page refresh will automatically recover work via the Recovery Engine."
          >
            <PowerOff className="w-3.5 h-3.5" /> Power Spike Crash
          </button>
        </div>
      </div>

      {/* Real-time System Telemetry Monitoring Panel */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/40 border border-slate-900 p-4 rounded-2xl">
        <div className="flex flex-col gap-1.5 relative p-2 px-3 border-r border-slate-900">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-blue-400" /> Host GPU Load
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-bold font-mono text-blue-400">{stats.gpuUsage}%</span>
            <span className="text-[9.5px] text-slate-500">Node Parallel</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-1 inline-block border border-slate-850/30">
            <div className="bg-blue-400 h-full transition-all duration-500" style={{ width: `${stats.gpuUsage}%` }} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 relative p-2 px-3 md:border-r border-slate-900">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-cyan-400" /> Cores CPU Load
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-bold font-mono text-cyan-400">{stats.cpuUsage}%</span>
            <span className="text-[9.5px] text-slate-500">8 Virtualized COs</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-1 inline-block border border-slate-850/30">
            <div className="bg-cyan-400 h-full transition-all duration-500" style={{ width: `${stats.cpuUsage}%` }} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 relative p-2 px-3 border-r border-slate-900">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-emerald-400" /> VRAM Memory Allocation
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-bold font-mono text-emerald-400">{stats.memoryUsage} GB</span>
            <span className="text-[9.5px] text-slate-500">/ 80GB H100</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-1 inline-block border border-slate-850/30">
            <div className="bg-emerald-400 h-full transition-all duration-500" style={{ width: `${(stats.memoryUsage / 80) * 100}%` }} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 relative p-2 px-3">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 flex items-center gap-1">
            <ListOrdered className="w-3.5 h-3.5 text-fuchsia-400" /> Parallel Active Jobs
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-bold font-mono text-fuchsia-400">{stats.activeJobsCount} / 2</span>
            <span className="text-[9px] text-slate-500 uppercase font-bold bg-slate-950/40 p-0.5 px-1 rounded border border-slate-850/70">Sync Concurrent</span>
          </div>
          <div className="text-[9px] text-slate-500 mt-1.5 truncate">Max workers limit initialized</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Adding & Submitting New Jobs Form (Column: 4) */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <span className="text-[11.5px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-900 pb-2">
            <Settings className="w-4 h-4 text-emerald-400" /> Exporter Ingestion Settings
          </span>

          <form onSubmit={handleAddNewJob} className="bg-slate-900 p-4 border border-slate-850 rounded-2xl flex flex-col gap-4">
            {/* Name Input */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Nama Output Film</span>
              <div className="flex bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 items-center">
                <input 
                  type="text" 
                  value={exportName}
                  onChange={(e) => setExportName(e.target.value)}
                  placeholder="e.g. Cinema_Teaser_Final"
                  className="bg-transparent text-xs text-white border-none outline-none focus:ring-0 w-full"
                  required
                />
                <span className="text-[10px] text-slate-500 select-none">.mp4</span>
              </div>
            </div>

            {/* Ingress Priority Option Selector */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Queue Ingress Priority</span>
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950 border border-slate-850 rounded-xl">
                {(['Low', 'Normal', 'High', 'Critical'] as JobPriority[]).map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSelectedPriority(p)}
                    className={`py-1.5 rounded-lg text-center text-[10px] transition-all font-bold cursor-pointer ${
                      selectedPriority === p 
                        ? 'bg-blue-500/15 border border-blue-400/30 text-blue-300' 
                        : 'border border-transparent text-slate-500 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Resolution targeting */}
            <div className="grid grid-cols-2 gap-35">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Target Resolution</span>
                <select
                  value={resolution}
                  onChange={(e: any) => setResolution(e.target.value)}
                  className="bg-slate-950 border border-slate-850 text-slate-200 p-2 rounded-xl text-xs focus:outline-none focus:border-cyan-500"
                >
                  <option value="720p">720P (Speed Profile)</option>
                  <option value="1080p">1080P Full HD</option>
                  <option value="4k">4K Cinematic Master</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase">FPS Lock</span>
                <select
                  value={fps}
                  onChange={(e) => setFps(parseInt(e.target.value))}
                  className="bg-slate-950 border border-slate-850 text-slate-200 p-2 rounded-xl text-xs focus:outline-none focus:border-cyan-500"
                >
                  <option value={24}>24 FPS Cinema</option>
                  <option value={30}>30 FPS Normal</option>
                  <option value={60}>60 FPS Pro Action</option>
                </select>
              </div>
            </div>

            {/* Provider and Model selectors */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">AI Render Architecture</span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] text-slate-500 uppercase font-mono">Bound Server Node</span>
                  <select
                    value={selectedProvider}
                    onChange={(e) => setSelectedProvider(e.target.value)}
                    className="bg-slate-950 border border-slate-850 text-slate-200 p-2 rounded-xl text-[11px] outline-none"
                  >
                    <option>Nusantara-Core-01</option>
                    <option>Nusantara-Core-02</option>
                    <option>Nusantara-Scal-01</option>
                    <option>OpenAI Sora Pro Node</option>
                  </select>
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] text-slate-500 uppercase font-mono">Cognitive Model</span>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="bg-slate-950 border border-slate-850 text-slate-200 p-2 rounded-xl text-[11px] outline-none"
                  >
                    <option>Sora-Ultra-1.5</option>
                    <option>Veo-Cinema-v3</option>
                    <option>Nusantara-Pro-GenX</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-slate-950 font-bold rounded-xl text-xs tracking-wider transition-all select-none shadow-lg hover:shadow-cyan-500/10 cursor-pointer"
            >
              Masukkan Dalam Antrian Compiler
            </button>
          </form>

          {/* Quick Informational Tooltip box */}
          <div className="bg-slate-900/30 border border-slate-900 p-3.5 rounded-2xl flex gap-2.5 text-[10.5px] leading-relaxed text-slate-500">
            <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-400 block mb-0.5">Safe Recovery Engine Enabled</strong>
              Antrian ini memiliki ketahanan data otomatis. Draf render diletakkan dalam database terisolasi. Jika browser crash, server crash, atau terputus secara tidak terduga, tugas akan pulih kembali secara otomatis.
            </div>
          </div>
        </div>

        {/* Right Side: Active Queue & Grouped Layout views (Column: 8) */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          
          {/* Controls: view modes, search filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900/50 border border-slate-850 p-3 rounded-2xl select-none">
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 font-mono uppercase font-black tracking-widest">Workspace Views</span>
              <div className="flex bg-slate-950 border border-slate-850 rounded-lg p-0.5 gap-1">
                <button
                  onClick={() => setViewGrouped(false)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded transition-colors ${!viewGrouped ? 'bg-slate-900 border border-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Standard List
                </button>
                <button
                  onClick={() => setViewGrouped(true)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded transition-colors ${viewGrouped ? 'bg-slate-900 border border-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Grouped Status
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-grow sm:flex-grow-0">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
                <input 
                  type="text"
                  placeholder="Cari berkas video..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-950 outline-none focus:outline-none border border-slate-850 rounded-lg pl-8 pr-3 py-1 text-[11px] text-white focus:border-blue-500 w-full sm:w-[150px]"
                />
              </div>

              {/* Priority level filter selector */}
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as any)}
                className="bg-slate-950 border border-slate-850 rounded-lg p-1 px-2 text-[10.5px] text-slate-350 focus:outline-none"
              >
                <option value="All">Semua Prioritas</option>
                <option value="Critical">Critical Only</option>
                <option value="High">High Only</option>
                <option value="Normal">Normal Only</option>
                <option value="Low">Low Only</option>
              </select>

              {/* Status filter selection */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-slate-950 border border-slate-850 rounded-lg p-1 px-2 text-[10.5px] text-slate-350 focus:outline-none"
              >
                <option value="All">Semua Status</option>
                <option value="rendering">Aktif / Rendering</option>
                <option value="queued">Queued / Menunggu</option>
                <option value="paused">Paused / Terjeda</option>
                <option value="completed">Completed / Selesai</option>
                <option value="failed">Failed / Batal</option>
              </select>
            </div>

          </div>

          {/* Render Queue Tasks Cards */}
          <div className="flex flex-col gap-3 max-h-[480px] overflow-y-auto pr-1">
            
            {filteredJobs.length === 0 ? (
              <div className="border border-dashed border-slate-900 bg-slate-950/20 py-24 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-500 text-xs italic">
                <Info className="w-7 h-7 text-slate-700 animate-pulse" />
                <span>Tidak ada render task aktif yang cocok dengan parameter pencarian.</span>
                <span className="text-[10px] text-slate-650 not-italic">Masukkan berkas draf melalui Form Ingestion di sebelah kiri.</span>
              </div>
            ) : viewGrouped ? (
              // Grouped Render jobs Layout view
              Object.entries(serviceRef.current.getGroupedJobs()).map(([groupName, groupItems]) => {
                const items = groupItems as AdvancedRenderJob[];
                const innerFiltered = items.filter(gi => filteredJobs.some(fj => fj.id === gi.id));
                if (innerFiltered.length === 0) return null;

                return (
                  <div key={groupName} className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest pl-2 mt-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span> {groupName} ({innerFiltered.length})
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {innerFiltered.map((job, idx) => (
                        <RenderJobCard 
                          key={job.id}
                          job={job}
                          index={idx}
                          getPriorityBadge={getPriorityBadge}
                          onPause={handlePause}
                          onResume={handleResume}
                          onCancel={handleCancel}
                          onRetry={handleRetry}
                          onDuplicate={handleDuplicate}
                          onForceFail={handleForceFail}
                          onMoveUp={handleMoveUp}
                          onMoveDown={handleMoveDown}
                          onDragStart={handleDragStart}
                          onDragOver={handleDragOver}
                          onDrop={handleDrop}
                        />
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              // Standard Drag & Drop Ordering List View
              <div className="flex flex-col gap-2.5">
                {filteredJobs.map((job, idx) => (
                  <RenderJobCard 
                    key={job.id}
                    job={job}
                    index={idx}
                    getPriorityBadge={getPriorityBadge}
                    onPause={handlePause}
                    onResume={handleResume}
                    onCancel={handleCancel}
                    onRetry={handleRetry}
                    onDuplicate={handleDuplicate}
                    onForceFail={handleForceFail}
                    onMoveUp={handleMoveUp}
                    onMoveDown={handleMoveDown}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  />
                ))}
              </div>
            )}
            
          </div>

          {/* Diagnostic Console Terminal Detailed Log Feed */}
          <div className="flex flex-col gap-1.5 mt-2">
            <div className="flex items-center justify-between border-t border-slate-900 pt-3 select-none">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-black">LOG WORKSPACE DIAGNOSTIK:</span>
              <button 
                onClick={() => {
                  serviceRef.current.setJobs([...INITIAL_ADVANCED_JOBS]);
                  setJobs([...INITIAL_ADVANCED_JOBS]);
                }}
                className="text-[9px] font-mono hover:text-emerald-400 text-slate-600 flex items-center gap-1 cursor-pointer"
                title="Resets background scheduler to original mock templates"
              >
                <RotateCcw className="w-3 h-3" /> Reset default preset
              </button>
            </div>

            <div className="bg-slate-950/80 font-mono text-[10px] text-zinc-400 p-3 h-[110px] overflow-y-auto border border-slate-900 rounded-xl flex flex-col gap-1 select-text">
              <div className="text-zinc-650 flex items-center gap-1">
                <span>[INFO]</span>
                <span>Active simulation ticker running. Thread scale: multi-concurrent 2 processes active.</span>
              </div>
              {jobs.flatMap(j => (j.logs || []).map(l => ({ jobName: j.outputName, logLine: l }))).reverse().slice(0, 15).map((logItem, i) => (
                <div key={`log-feed-${i}`} className="truncate">
                  <span className="text-blue-500 font-semibold">[{logItem.jobName.split('.')[0]}]</span>{' '}
                  <span className="text-zinc-500 text-[9px]">{new Date().toLocaleTimeString()}</span>{' '}
                  <span className="text-slate-350">{logItem.logLine}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// Subordinate Card Component with accurate Job Control options
interface JobCardProps {
  key?: string | number;
  job: AdvancedRenderJob;
  index: number;
  getPriorityBadge: (p: JobPriority) => string;
  onPause: (id: string) => void;
  onResume: (id: string) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onDuplicate: (id: string) => void;
  onForceFail: (id: string) => void;
  onMoveUp: (idx: number) => void;
  onMoveDown: (idx: number) => void;
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (id: string) => void;
}

function RenderJobCard({
  job,
  index,
  getPriorityBadge,
  onPause,
  onResume,
  onCancel,
  onRetry,
  onDuplicate,
  onForceFail,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDrop
}: JobCardProps) {
  const isRender = job.status === 'rendering';
  const isComp = job.status === 'completed';
  const isFail = job.status === 'failed';
  const isQueued = job.status === 'queued';
  const isPaused = job.stage === 'Paused';

  return (
    <div
      draggable
      onDragStart={() => onDragStart(job.id)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(job.id)}
      className={`border p-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 transition-all flex flex-col gap-2.5 relative select-none cursor-grab active:cursor-grabbing ${
        isRender ? 'border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.05)]' : 
        isComp ? 'border-emerald-500/15' : 
        isFail ? 'border-rose-500/20' : 
        'border-slate-850'
      }`}
    >
      
      {/* Visual top status metadata block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {/* Position Grip identifier index handler */}
          <div className="p-1 px-1.5 bg-slate-950 text-slate-500 font-mono text-[9px] rounded font-extrabold" title="Queue list position. Drag card to re-order queue prioritization.">
            #{index + 1}
          </div>

          <span className="text-slate-100 font-bold truncate max-w-[200px] md:max-w-[280px] text-xs" title={job.outputName}>
            {job.outputName}
          </span>
          
          <span className="text-[9px] font-mono font-bold text-slate-450 px-1.5 py-0.5 bg-slate-950 rounded border border-slate-850">
            {job.resolution.toUpperCase()} @ {job.fps}fps
          </span>

          <span className={`text-[9px] font-mono px-2 py-0.5 border rounded-full ${getPriorityBadge(job.priority)}`} title="Ingress relative priority weight">
            {job.priority} Priority
          </span>
        </div>

        {/* Action Controls cluster panel */}
        <div className="flex items-center gap-1">
          {isRender && (
            <>
              <button
                onClick={() => onPause(job.id)}
                className="p-1 text-slate-500 hover:text-amber-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
                title="Pause active render buffer"
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => onForceFail(job.id)}
                className="p-1 text-slate-500 hover:text-rose-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
                title="Force fail rendering segmentation thread"
              >
                <Power className="w-3.5 h-3.5 text-rose-500/80" />
              </button>
            </>
          )}

          {(isQueued || isPaused) && (
            <button
              onClick={() => onResume(job.id)}
              className="p-1 text-slate-500 hover:text-emerald-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
              title="Resume rendering compiling sequence"
            >
              <Play className="w-3.5 h-3.5" />
            </button>
          )}

          {isFail && (
            <button
              onClick={() => onRetry(job.id)}
              className="p-1 text-slate-500 hover:text-cyan-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
              title="Retry compiling queue"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => onDuplicate(job.id)}
            className="p-1 text-slate-500 hover:text-indigo-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
            title="Duplicate metadata parameters as new job"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onMoveUp(index)}
            disabled={index === 0}
            className={`p-1 rounded hover:bg-slate-950 transition-all ${index === 0 ? 'text-slate-800' : 'text-slate-550 hover:text-slate-200'}`}
            title="Reposition: Move Up Queue priorities list"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onMoveDown(index)}
            className="p-1 text-slate-550 hover:text-slate-200 rounded hover:bg-slate-950 transition-all"
            title="Reposition: Move Down Queue priorities list"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onCancel(job.id)}
            className="p-1 text-slate-650 hover:text-rose-450 rounded hover:bg-slate-950 transition-colors cursor-pointer"
            title="Trash item entirely from pool"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Outer Progress loading slider bar */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-450">
          <span className="text-slate-500 flex items-center gap-1 shrink-0 uppercase">
            <Settings className="w-3 h-3 text-slate-600 animate-spin" />
            {isRender ? `Progress Stage: ${job.stage}` : isPaused ? 'Pipeline State: PAUSED' : isComp ? 'STATUS: Completed Success' : isFail ? 'STATUS: Compilation Failed' : `Thread: Idle queued`}
          </span>
          <span className="font-bold text-slate-300 select-none shrink-0">{job.progress}%</span>
        </div>

        <div className="relative w-full h-2 bg-slate-950 overflow-hidden rounded-full border border-slate-900">
          <div
            className={`h-full duration-700 transition-all ${
              isRender ? 'bg-gradient-to-r from-amber-500 via-orange-400 to-cyan-400 animate-pulse' :
              isComp ? 'bg-emerald-400' : 
              isFail ? 'bg-rose-500/80' : 
              'bg-blue-600/50'
            }`}
            style={{ width: `${job.progress}%` }}
          />
        </div>
      </div>

      {/* Meta details footer description status block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-[10px] font-mono text-slate-500">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-550">Node: {job.provider}</span>
          <span className="text-slate-705">•</span>
          <span className="text-slate-550">Mod: {job.model}</span>
          {isRender && (
            <>
              <span className="text-slate-705">•</span>
              <span className="text-amber-400">GPU: {job.gpuUsed}%</span>
              <span className="text-slate-705">•</span>
              <span className="text-cyan-400 font-semibold">{job.cpuUsed}% Cores</span>
            </>
          )}
        </div>

        <div>
          {isComp ? (
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-extrabold uppercase">File size: {job.fileSize}</span>
              <span className="text-slate-705">|</span>
              <a
                href={job.renderedVideoUrl}
                download
                className="bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/25 px-2 py-0.5 rounded text-[9.5px] text-emerald-300 font-bold transition-all flex items-center gap-1"
              >
                <Download className="w-3 h-3" /> Ekspor File
              </a>
            </div>
          ) : isFail ? (
            <span className="text-rose-400 font-bold uppercase truncate max-w-[200px]" title={job.errorMessage || 'Unknown stack overflow segmentation error'}>
              {job.errorMessage || 'THREAD_INTERRUPTED_ABORT'}
            </span>
          ) : (
            <span>Elapsed: {job.elapsedSeconds || 0}s / Target: {job.estimatedTimeSec}s</span>
          )}
        </div>
      </div>

    </div>
  );
}
