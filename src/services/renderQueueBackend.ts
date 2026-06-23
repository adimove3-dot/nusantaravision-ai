// NusantaraVision AI — Phase 12.2 Advanced Rendering & Background Queue Backend Services

import { RenderTask } from '../types';

export type JobPriority = 'Critical' | 'High' | 'Normal' | 'Low';
export type JobStage = 
  | 'Idle' 
  | 'Handshaking Cluster'
  | 'Analyzing Spline Curves' 
  | 'Ray-Tracing Vertices' 
  | 'Synthesizing Fluid Dynamics' 
  | 'Color-Grading HDR 10+' 
  | 'Muxing MP4 Container' 
  | 'Paused'
  | 'Compiling Video Cache'
  | 'Render Failed'
  | 'Completed';

export interface AdvancedRenderJob {
  id: string;
  projectId: string;
  sceneIds: string[];
  outputName: string;
  resolution: '1080p' | '4k' | '720p';
  fps: number;
  progress: number;
  status: 'queued' | 'rendering' | 'completed' | 'failed';
  createdAt: string;
  estimatedTimeSec: number;
  fileSize?: string;
  renderedVideoUrl?: string;
  
  // Phase 12.2 Advanced Parameters
  priority: JobPriority;
  stage: JobStage;
  provider: string;
  model: string;
  cpuUsed: number;
  gpuUsed: number;
  memoryUsed: number; // in GB
  errorMessage?: string;
  logs: string[];
  batchId?: string;
  elapsedSeconds?: number;
}

export interface RenderSystemStats {
  cpuUsage: number; // %
  gpuUsage: number; // %
  memoryUsage: number; // GB
  onlineCores: number;
  activeJobsCount: number;
}

export interface RenderNotification {
  id: string;
  type: 'Started' | 'Completed' | 'Failed' | 'QueueFinished' | 'ExportReady';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// Default initial logs
const DEFAULT_LOGS = [
  '[SYSTEM] Render scheduler initialized (Phase 12.2).',
  '[SYSTEM] Detected 4 active local/remote GPU server pools.',
  '[READY] Ready to ingest batch clips.'
];

// Helper to get random number in range
const randomRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Presets loaded on absolute first launch
export const INITIAL_ADVANCED_JOBS: AdvancedRenderJob[] = [
  {
    id: 'render-1',
    projectId: 'proj-1',
    sceneIds: ['scene-1', 'scene-2', 'scene-3'],
    outputName: 'Teaser_Jakarta_Futuristik_Official.mp4',
    resolution: '1080p',
    fps: 24,
    progress: 100,
    status: 'completed',
    createdAt: '2026-06-21 18:30',
    estimatedTimeSec: 180,
    fileSize: '45.1 MB',
    renderedVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-computer-room-and-neon-lights-34149-large.mp4',
    priority: 'Normal',
    stage: 'Completed',
    provider: 'Nusantara-Core-01',
    model: 'Sora-Ultra-1.5',
    cpuUsed: 0,
    gpuUsed: 0,
    memoryUsed: 0,
    logs: ['[INIT] Ingested task.', '[READY] Cluster bound.', '[RENDER] 100% done.', '[CLEANUP] Packaging file.'],
    elapsedSeconds: 180
  },
  {
    id: 'render-2',
    projectId: 'proj-1',
    sceneIds: ['scene-4'],
    outputName: 'Borobudur_Solar_Node_Klimaks_V4K.mp4',
    resolution: '4k',
    fps: 30,
    progress: 42,
    status: 'rendering',
    createdAt: '2026-06-22 09:40',
    estimatedTimeSec: 320,
    fileSize: '189.4 MB',
    priority: 'High',
    stage: 'Ray-Tracing Vertices',
    provider: 'Nusantara-Core-02',
    model: 'Veo-Cinema-v3',
    cpuUsed: 55,
    gpuUsed: 92,
    memoryUsed: 22.4,
    logs: ['[START] Cluster node bound.', '[ANALYSE] Splines layout OK.', '[RENDER] Frame range 100-300: 42%'],
    elapsedSeconds: 85
  },
  {
    id: 'render-3',
    projectId: 'proj-2',
    sceneIds: ['scene-1', 'scene-2'],
    outputName: 'Iklan_Ramadhan_Opening_Sora.mp4',
    resolution: '1080p',
    fps: 30,
    progress: 0,
    status: 'queued',
    createdAt: '2026-06-22 10:15',
    estimatedTimeSec: 120,
    priority: 'Low',
    stage: 'Idle',
    provider: 'Nusantara-Scal-01',
    model: 'Nusantara-Pro-GenX',
    cpuUsed: 0,
    gpuUsed: 0,
    memoryUsed: 0,
    logs: ['[QUEUED] Waiting for available H100 GPU block...']
  }
];

// Recovery Engine Service
export class RecoveryEngine {
  private STORAGE_KEY = 'nusantaravision_render_jobs';
  private SHUTDOWN_STATE_KEY = 'nusantaravision_shutdown_state';

  public saveJobs(jobs: AdvancedRenderJob[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(jobs));
  }

  public loadJobs(): AdvancedRenderJob[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) {
      this.saveJobs(INITIAL_ADVANCED_JOBS);
      return [...INITIAL_ADVANCED_JOBS];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [...INITIAL_ADVANCED_JOBS];
    }
  }

  // Safe Shutdown & Interruption Simulator
  public simulateInterruption(jobs: AdvancedRenderJob[]) {
    // Flag current rendering as interrupted
    const targetJobs = jobs.map(j => {
      if (j.status === 'rendering') {
        return {
          ...j,
          status: 'queued' as const, // Fallback to queued to indicate it needs auto recovery
          stage: 'Handshaking Cluster' as const,
          logs: [...j.logs, '[INTERRUPTED] Power grid spike or sudden node change detected. Prepared backoff recovery...']
        };
      }
      return j;
    });
    this.saveJobs(targetJobs);
    localStorage.setItem(this.SHUTDOWN_STATE_KEY, 'interrupted');
    return targetJobs;
  }

  public checkRecoveryState(): { wasInterrupted: boolean; recoveredJobs: AdvancedRenderJob[] | null } {
    const isInterrupted = localStorage.getItem(this.SHUTDOWN_STATE_KEY) === 'interrupted';
    if (isInterrupted) {
      localStorage.removeItem(this.SHUTDOWN_STATE_KEY);
      const jobs = this.loadJobs();
      return { wasInterrupted: true, recoveredJobs: jobs };
    }
    return { wasInterrupted: false, recoveredJobs: null };
  }
}

// Notification Hub Service
export class NotificationService {
  private notifications: RenderNotification[] = [];
  private static storageKey = 'nusantaravision_notifications';

  constructor() {
    const stored = localStorage.getItem(NotificationService.storageKey);
    if (stored) {
      try {
        this.notifications = JSON.parse(stored);
      } catch {
        this.notifications = [];
      }
    }
  }

  private save() {
    localStorage.setItem(NotificationService.storageKey, JSON.stringify(this.notifications));
  }

  public getNotifications() {
    return this.notifications;
  }

  public trigger(type: RenderNotification['type'], title: string, message: string): RenderNotification {
    const notif: RenderNotification = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      title,
      message,
      timestamp: new Date().toLocaleTimeString(),
      read: false
    };
    this.notifications = [notif, ...this.notifications].slice(0, 50); // Keep last 50
    this.save();
    return notif;
  }

  public markAllAsRead() {
    this.notifications = this.notifications.map(n => ({ ...n, read: true }));
    this.save();
  }

  public clearNotifications() {
    this.notifications = [];
    this.save();
  }
}

// Render Queue Manager & Job Scheduler & Background Worker Core Integration
export class RenderQueueService {
  private jobs: AdvancedRenderJob[] = [];
  private recoveryEngine = new RecoveryEngine();
  private notificationService = new NotificationService();
  private maxConcurrentLimit = 2; // Supports MULTIPLE concurrent renders!

  constructor() {
    this.jobs = this.recoveryEngine.loadJobs();
  }

  public getJobs(): AdvancedRenderJob[] {
    return this.jobs;
  }

  public setJobs(jobs: AdvancedRenderJob[]): AdvancedRenderJob[] {
    this.jobs = jobs;
    this.recoveryEngine.saveJobs(jobs);
    return this.jobs;
  }

  // Priority and insertion control
  public addJob(options: {
    outputName: string;
    resolution: '720p' | '1080p' | '4k';
    fps: number;
    priority: JobPriority;
    provider: string;
    model: string;
  }): AdvancedRenderJob {
    const is4K = options.resolution === '4k';
    const newJob: AdvancedRenderJob = {
      id: `render-${Date.now()}`,
      projectId: 'proj-1',
      sceneIds: ['scene-4'],
      outputName: options.outputName.endsWith('.mp4') ? options.outputName : `${options.outputName}.mp4`,
      resolution: options.resolution,
      fps: options.fps,
      progress: 0,
      status: 'queued',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      estimatedTimeSec: is4K ? 240 : 100,
      priority: options.priority,
      stage: 'Idle',
      provider: options.provider,
      model: options.model,
      cpuUsed: 0,
      gpuUsed: 0,
      memoryUsed: 0,
      logs: [`[QUEUE] Added file to pipeline. Priority hierarchy: ${options.priority}.`],
      elapsedSeconds: 0
    };

    // Auto sort queue based on priorities (Critical > High > Normal > Low)
    const priorityWeight = { 'Critical': 4, 'High': 3, 'Normal': 2, 'Low': 1 };
    
    // Sort only queued items, completed stay in order
    const completed = this.jobs.filter(j => j.status === 'completed' || j.status === 'failed');
    const running = this.jobs.filter(j => j.status === 'rendering');
    const queuedAndPaused = this.jobs.filter(j => j.status === 'queued' || (j.status as string) === 'paused');
    
    queuedAndPaused.push(newJob);
    // Sort remaining queued items by priority ranking
    queuedAndPaused.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

    this.jobs = [...running, ...queuedAndPaused, ...completed];
    this.recoveryEngine.saveJobs(this.jobs);
    this.notificationService.trigger('Started', 'Render Ditambahkan', `Berkas ${options.outputName} telah masuk antrian dengan prioritas ${options.priority}.`);

    return newJob;
  }

  // Individual controller APIs
  public pauseJob(id: string): AdvancedRenderJob[] {
    this.jobs = this.jobs.map(j => {
      if (j.id === id && j.status === 'rendering') {
        return {
          ...j,
          status: 'queued' as any, // Hold as queued but save stage Pause
          stage: 'Paused' as const,
          cpuUsed: 0,
          gpuUsed: 0,
          memoryUsed: 0,
          logs: [...j.logs, `[PAUSED] Render sequence locked at ${j.progress}% frame buffer.`]
        };
      }
      return j;
    });
    this.recoveryEngine.saveJobs(this.jobs);
    return this.jobs;
  }

  public resumeJob(id: string): AdvancedRenderJob[] {
    this.jobs = this.jobs.map(j => {
      if (j.id === id && (j.status === 'queued' || j.stage === 'Paused')) {
        return {
          ...j,
          status: 'rendering' as const,
          stage: 'Analyzing Spline Curves' as const,
          logs: [...j.logs, `[RESUMED] Resolving thread indices to compile current layout: ${j.progress}%`]
        };
      }
      return j;
    });
    this.recoveryEngine.saveJobs(this.jobs);
    return this.jobs;
  }

  public cancelJob(id: string): AdvancedRenderJob[] {
    const job = this.jobs.find(j => j.id === id);
    this.jobs = this.jobs.filter(j => j.id !== id);
    this.recoveryEngine.saveJobs(this.jobs);
    if (job) {
      this.notificationService.trigger('Failed', 'Render Dibatalkan', `Pengepresan rekaman ${job.outputName} dihentikan.`);
    }
    return this.jobs;
  }

  public retryJob(id: string): AdvancedRenderJob[] {
    this.jobs = this.jobs.map(j => {
      if (j.id === id && j.status === 'failed') {
        return {
          ...j,
          status: 'queued' as const,
          progress: 0,
          stage: 'Handshaking Cluster' as const,
          logs: [...j.logs, `[RETRY] Rebooting rendering nodes. Clean pipeline initialized.`]
        };
      }
      return j;
    });
    this.recoveryEngine.saveJobs(this.jobs);
    return this.jobs;
  }

  public duplicateJob(id: string): AdvancedRenderJob[] {
    const target = this.jobs.find(j => j.id === id);
    if (!target) return this.jobs;

    const copy: AdvancedRenderJob = {
      ...target,
      id: `render-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      outputName: `Salinan_${target.outputName}`,
      progress: 0,
      status: 'queued' as const,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      stage: 'Idle' as const,
      cpuUsed: 0,
      gpuUsed: 0,
      memoryUsed: 0,
      logs: [`[DUP] Duplicated from task: ${target.id}`]
    };

    this.jobs = [copy, ...this.jobs];
    this.recoveryEngine.saveJobs(this.jobs);
    return this.jobs;
  }

  public removeJob(id: string): AdvancedRenderJob[] {
    this.jobs = this.jobs.filter(j => j.id !== id);
    this.recoveryEngine.saveJobs(this.jobs);
    return this.jobs;
  }

  // Group queue jobs for structural grouping view
  public getGroupedJobs(): { [key: string]: AdvancedRenderJob[] } {
    const groups: { [key: string]: AdvancedRenderJob[] } = {
      'Rendering / Active': [],
      'Queued / Pending': [],
      'Completed Successfully': [],
      'Failed / Halted': []
    };

    this.jobs.forEach(j => {
      if (j.status === 'completed') groups['Completed Successfully'].push(j);
      else if (j.status === 'failed') groups['Failed / Halted'].push(j);
      else if (j.status === 'rendering') groups['Rendering / Active'].push(j);
      else groups['Queued / Pending'].push(j);
    });

    return groups;
  }

  // Main Background Worker Sync Process ticks
  public processIteration(onProgressCallback: () => void): { jobs: AdvancedRenderJob[]; notificationTriggered?: RenderNotification } {
    let activeRenderingJobs = this.jobs.filter(j => j.status === 'rendering');
    let queuedJobs = this.jobs.filter(j => j.status === 'queued' && j.stage !== 'Paused');

    let notificationTriggered: RenderNotification | undefined = undefined;

    // 1. Maintain concurrent run limits
    if (activeRenderingJobs.length < this.maxConcurrentLimit && queuedJobs.length > 0) {
      // Find the highest priority job that isn't paused
      const nextToStart = queuedJobs[0];
      if (nextToStart) {
        this.jobs = this.jobs.map(j => {
          if (j.id === nextToStart.id) {
            notificationTriggered = this.notificationService.trigger('Started', 'Render Dimulai', `Proses compile GPU dimulai untuk ${j.outputName}.`);
            return {
              ...j,
              status: 'rendering' as const,
              stage: 'Handshaking Cluster' as const,
              cpuUsed: randomRange(40, 70),
              gpuUsed: randomRange(80, 98),
              memoryUsed: j.resolution === '4k' ? 24.5 : 12.8,
              logs: [...j.logs, `[COMPILING] Task activated in parallel rendering worker thread.`]
            };
          }
          return j;
        });
      }
    }

    // 2. Process active renders
    let queueFinishedHappening = false;
    let anyActiveJobProcessed = false;

    this.jobs = this.jobs.map(j => {
      if (j.status === 'rendering') {
        anyActiveJobProcessed = true;
        const elapsed = (j.elapsedSeconds || 0) + 1;
        const step = j.resolution === '4k' ? 5 : 10; // 4K compiles slower
        const nextProgress = Math.min(100, j.progress + step);
        const isComplete = nextProgress >= 100;

        let curStage: JobStage = j.stage;
        if (nextProgress < 20) curStage = 'Analyzing Spline Curves';
        else if (nextProgress < 50) curStage = 'Ray-Tracing Vertices';
        else if (nextProgress < 75) curStage = 'Synthesizing Fluid Dynamics';
        else if (nextProgress < 90) curStage = 'Color-Grading HDR 10+';
        else if (nextProgress < 100) curStage = 'Muxing MP4 Container';
        else curStage = 'Completed';

        // Add periodic fun logs based on stage transitions
        let newLogs = [...j.logs];
        if (Math.random() > 0.6 && nextProgress < 100) {
          const systemDetailLines = [
            `[RENDER] Computing frames index - progression: ${nextProgress}%`,
            `[ENGINE] Volumetric cloud noise passes calculated. VRAM temperature: 71°C.`,
            `[CODEC] Compressing cinematic chroma layers into H.264 stream.`
          ];
          newLogs.push(systemDetailLines[randomRange(0, 2)]);
        }

        if (isComplete) {
          const fileSizeStr = j.resolution === '4k' ? '184.2 MB' : '42.5 MB';
          newLogs.push(`[COMPLETE] Render finished brilliantly in ${elapsed}s.`);
          newLogs.push(`[SYSTEM] Video checksum OK. Output written to cloud CDN bucket.`);
          
          notificationTriggered = this.notificationService.trigger('Completed', 'Render Selesai', `Berkas ${j.outputName} selesai dikompilasi (${fileSizeStr}).`);

          // Check if it was the last active item
          const otherRenders = this.jobs.filter(o => o.id !== j.id && o.status === 'rendering');
          const remainingQueued = this.jobs.filter(o => o.id !== j.id && o.status === 'queued');
          if (otherRenders.length === 0 && remainingQueued.length === 0) {
            queueFinishedHappening = true;
          }

          return {
            ...j,
            status: 'completed' as const,
            progress: 100,
            stage: 'Completed' as const,
            fileSize: fileSizeStr,
            renderedVideoUrl: j.resolution === '4k' 
              ? 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-details-with-pulsing-lights-42065-large.mp4'
              : 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-41584-large.mp4',
            cpuUsed: 0,
            gpuUsed: 0,
            memoryUsed: 0,
            logs: newLogs,
            elapsedSeconds: elapsed
          };
        }

        // Keep updating logs & telemetry
        return {
          ...j,
          progress: nextProgress,
          stage: curStage,
          cpuUsed: randomRange(45, 80),
          gpuUsed: randomRange(85, 99),
          memoryUsed: j.resolution === '4k' ? randomRange(22, 28) : randomRange(10, 14),
          logs: newLogs,
          elapsedSeconds: elapsed
        };
      }
      return j;
    });

    if (queueFinishedHappening) {
      notificationTriggered = this.notificationService.trigger('QueueFinished', 'Antrian Selesai', 'Semua render task di dalam antrian telah berhasil di compiling!');
    }

    this.recoveryEngine.saveJobs(this.jobs);
    return { jobs: this.jobs, notificationTriggered };
  }

  // Get dynamic simulated system load
  public calculateSystemStats(): RenderSystemStats {
    const active = this.jobs.filter(j => j.status === 'rendering');
    if (active.length === 0) {
      return {
        cpuUsage: randomRange(2, 6),
        gpuUsage: 0,
        memoryUsage: 3.4, // baseline
        onlineCores: 8,
        activeJobsCount: 0
      };
    }

    const cpuSum = active.reduce((acc, j) => acc + j.cpuUsed, 0);
    const gpuSum = active.reduce((acc, j) => acc + j.gpuUsed, 0);
    const memSum = active.reduce((acc, j) => acc + j.memoryUsed, 0);

    return {
      cpuUsage: Math.min(99, Math.round(cpuSum / active.length) + randomRange(-3, 3)),
      gpuUsage: Math.min(100, Math.round(gpuSum / active.length)),
      memoryUsage: parseFloat((3.4 + memSum).toFixed(1)),
      onlineCores: 8,
      activeJobsCount: active.length
    };
  }
}
