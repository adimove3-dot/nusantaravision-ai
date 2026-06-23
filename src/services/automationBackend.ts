// NusantaraVision AI — Phase 12.5 AI Workflow Automation Backend Services
import { UserRole } from './collaborationBackend';

export type NodeCategory = 'input' | 'processing' | 'logic' | 'output';

export interface WorkflowNode {
  id: string;
  type: string;
  title: string;
  category: NodeCategory;
  x: number;
  y: number;
  params: Record<string, any>;
  status: 'idle' | 'running' | 'success' | 'failed';
  errorMessage?: string;
}

export interface WorkflowConnection {
  id: string;
  fromId: string;
  toId: string;
}

export interface AIWorkflow {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  triggerType: 'manual' | 'auto' | 'scheduled';
  scheduleInterval?: string; // e.g., 'every_hour', 'midnight_daily'
  isBatch?: boolean;
  batchSize?: number;
}

export interface WorkflowExecution {
  id: string;
  workflowId: string;
  workflowName: string;
  startedAt: string;
  endedAt?: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  activeNodeId?: string;
  progress: number; // 0 to 100
  logs: string[];
  failedStepsCount: number;
  retryCount: number;
  isBackground: boolean;
}

export interface AutomationAuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  workflowName: string;
  status: 'Validated' | 'Executed' | 'Failed' | 'Permission_Blocked' | 'Security_Sanitized';
  details: string;
}

// Default Presets of Templates for Visual Canvas
export const TEMPLATE_WORKFLOWS: AIWorkflow[] = [
  {
    id: 'tpl-ytshorts',
    name: 'YouTube Shorts Generator',
    description: 'Automate script creation, convert voice prompt, generate portrait AI cinematic video, and publish directly.',
    createdAt: '25-06-2026 09:00',
    triggerType: 'manual',
    nodes: [
      { id: 'node-1', type: 'input_text', title: 'Naskah Prompt Script', category: 'input', x: 80, y: 150, params: { text: 'Petualangan fajar di Candi Borobudur mistis' }, status: 'idle' },
      { id: 'node-2', type: 'process_enhance', title: 'Enhance Prompt AI', category: 'processing', x: 260, y: 150, params: { strength: 'High', style: 'Cinematic Cinematic' }, status: 'idle' },
      { id: 'node-3', type: 'process_video_gen', title: 'AI Portrait Video (9:16)', category: 'processing', x: 440, y: 150, params: { resolution: '1080x1920', duration: '15s' }, status: 'idle' },
      { id: 'node-4', type: 'output_publish', title: 'Publish YouTube Shorts', category: 'output', x: 620, y: 150, params: { privacy: 'Public', keywords: 'Borobudur, AI, Shorts' }, status: 'idle' }
    ],
    connections: [
      { id: 'conn-1', fromId: 'node-1', toId: 'node-2' },
      { id: 'conn-2', fromId: 'node-2', toId: 'node-3' },
      { id: 'conn-3', fromId: 'node-3', toId: 'node-4' }
    ]
  },
  {
    id: 'tpl-tiktok',
    name: 'TikTok Viral Story Anim',
    description: 'Multi-part logic pipeline: split screen storyboard inputs, upscale media, with custom delay loop automation.',
    createdAt: '25-06-2026 10:15',
    triggerType: 'scheduled',
    scheduleInterval: 'every_day',
    nodes: [
      { id: 'node-1', type: 'input_text', title: 'Idea Prompt Feed', category: 'input', x: 50, y: 100, params: { value: 'Nusantara cyber-punk folklore' }, status: 'idle' },
      { id: 'node-2', type: 'process_image_gen', title: 'AI Image Keyframe', category: 'processing', x: 220, y: 100, params: { aspect: '9:16', steps: 40 }, status: 'idle' },
      { id: 'node-3', type: 'logic_ifelse', title: 'Visual QC Check', category: 'logic', x: 390, y: 150, params: { condition: 'Confidence > 85%' }, status: 'idle' },
      { id: 'node-4', type: 'process_upscale', title: 'Upscale UHD Spark', category: 'processing', x: 560, y: 80, params: { multiplier: '4x' }, status: 'idle' },
      { id: 'node-5', type: 'process_video_gen', title: 'Video Motion Generator', category: 'processing', x: 730, y: 80, params: { format: 'MP4' }, status: 'idle' },
      { id: 'node-6', type: 'output_publish', title: 'TikTok Feed Publish', category: 'output', x: 900, y: 150, params: { tags: '#viral #nusantaravision' }, status: 'idle' }
    ],
    connections: [
      { id: 'conn-1', fromId: 'node-1', toId: 'node-2' },
      { id: 'conn-2', fromId: 'node-2', toId: 'node-3' },
      { id: 'conn-3', fromId: 'node-3', toId: 'node-4' }, // if true path
      { id: 'conn-4', fromId: 'node-4', toId: 'node-5' },
      { id: 'conn-5', fromId: 'node-5', toId: 'node-6' }
    ]
  },
  {
    id: 'tpl-cinematic',
    name: 'Cinematic Movie Trailer',
    description: 'High-end pipeline rendering multiple parallel narrative scenes, combining AI voiceovers and outputs.',
    createdAt: '22-06-2026 12:00',
    triggerType: 'manual',
    nodes: [
      { id: 'node-1', type: 'input_text', title: 'Skenario Naskah Bab 1', category: 'input', x: 50, y: 80, params: { prompt: 'Reruntuhan Kerajaan Majapatih megah berselimut kabut fajar, wide shot, 8k cinematic lighting' }, status: 'idle' },
      { id: 'node-2', type: 'input_audio', title: 'Audio Soundscape Gamelan', category: 'input', x: 50, y: 240, params: { source: 'Mist_Gamelan_Bells.mp3' }, status: 'idle' },
      { id: 'node-3', type: 'process_image_gen', title: 'AI Visual Generation', category: 'processing', x: 250, y: 80, params: { width: 1920, height: 1080 }, status: 'idle' },
      { id: 'node-4', type: 'process_audio_gen', title: 'VO & Dialog Synthesis', category: 'processing', x: 250, y: 240, params: { speaker: 'Indonesian Male Narrative' }, status: 'idle' },
      { id: 'node-5', type: 'logic_merge', title: 'Merge Audio Video Node', category: 'logic', x: 450, y: 160, params: { mergeMode: 'Sync Timeline audio stretch' }, status: 'idle' },
      { id: 'node-6', type: 'process_video_gen', title: 'AI Video Gen (Sora Node)', category: 'processing', x: 620, y: 160, params: { tracking: 'Drone tilt down' }, status: 'idle' },
      { id: 'node-7', type: 'output_save', title: 'Save to Media Vault', category: 'output', x: 800, y: 160, params: { path: '/media/trailers/majapahit_dawn' }, status: 'idle' }
    ],
    connections: [
      { id: 'conn-1', fromId: 'node-1', toId: 'node-3' },
      { id: 'conn-2', fromId: 'node-2', toId: 'node-4' },
      { id: 'conn-3', fromId: 'node-3', toId: 'node-5' },
      { id: 'conn-4', fromId: 'node-4', toId: 'node-5' },
      { id: 'conn-5', fromId: 'node-5', toId: 'node-6' },
      { id: 'conn-6', fromId: 'node-6', toId: 'node-7' }
    ]
  },
  {
    id: 'tpl-musicvideo',
    name: 'AI Music Video Synchronizer',
    description: 'Feed an audio background beat, generate synchronized visual transitions on peak beats, and export.',
    createdAt: '22-06-2026 14:00',
    triggerType: 'manual',
    nodes: [
      { id: 'node-1', type: 'input_audio', title: 'Audio Beat Master', category: 'input', x: 80, y: 150, params: { src: 'synthwave-suling-indonesia.ogg' }, status: 'idle' },
      { id: 'node-2', type: 'process_audio_gen', title: 'Beat-Peak Analyzer', category: 'processing', x: 280, y: 150, params: { threshold: '0.75' }, status: 'idle' },
      { id: 'node-3', type: 'process_video_gen', title: 'Beat Visual Generative', category: 'processing', x: 480, y: 150, params: { dynamicRange: 'maximum' }, status: 'idle' },
      { id: 'node-4', type: 'output_export_video', title: 'Export Cinematic MP4 HQ', category: 'output', x: 680, y: 150, params: { codec: 'ProRes 4444' }, status: 'idle' }
    ],
    connections: [
      { id: 'conn-1', fromId: 'node-1', toId: 'node-2' },
      { id: 'conn-2', fromId: 'node-2', toId: 'node-3' },
      { id: 'conn-3', fromId: 'node-3', toId: 'node-4' }
    ]
  }
];

export class AIWorkflowService {
  private workflows: AIWorkflow[] = [];
  private executions: WorkflowExecution[] = [];
  private auditLogs: AutomationAuditLog[] = [];

  private WORKFLOWS_KEY = 'nv_automation_workflows';
  private ACTIONS_KEY = 'nv_automation_executions';
  private AUDIT_KEY = 'nv_automation_audits';

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const wData = localStorage.getItem(this.WORKFLOWS_KEY);
      if (wData) {
        this.workflows = JSON.parse(wData);
      } else {
        this.workflows = [...TEMPLATE_WORKFLOWS];
        this.saveState();
      }

      const eData = localStorage.getItem(this.ACTIONS_KEY);
      if (eData) {
        this.executions = JSON.parse(eData);
      } else {
        this.executions = [
          {
            id: 'exec-1',
            workflowId: 'tpl-ytshorts',
            workflowName: 'YouTube Shorts Generator',
            startedAt: '22-06-2026 04:30',
            endedAt: '22-06-2026 04:32',
            status: 'completed',
            progress: 100,
            failedStepsCount: 0,
            retryCount: 0,
            isBackground: false,
            logs: [
              'Memulai Alur YouTube Shorts Generator.',
              'Validating workflow structures... [OK]',
              'Checking workspace permissions... Creator role verified.',
              'Node `node-1` (Input: Prompt Script) executed successfully with value "Petualangan fajar di Candi Borobudur mistis".',
              'Node `node-2` (Processing: Prompt AI Enhancer) augmented prompt sequence. Duration: 1.2s.',
              'Node `node-3` (Processing: AI Portrait Video) compiled 15s sequence at 60 FPS. Duration: 12.8s.',
              'Node `node-4` (Output: Save to Shorts) deployment pipeline API successfully pushed content. Upload status: Live.',
              'Prosedur otomasi selesai penuh.'
            ]
          },
          {
            id: 'exec-2',
            workflowId: 'tpl-tiktok',
            workflowName: 'TikTok Viral Story Anim',
            startedAt: '22-06-2026 05:05',
            endedAt: '22-06-2026 05:07',
            status: 'failed',
            activeNodeId: 'node-3',
            progress: 55,
            failedStepsCount: 1,
            retryCount: 2,
            isBackground: true,
            logs: [
              'Memulai scheduler otomatis: TikTok Viral Story Anim.',
              'Evaluating trigger condition... [SUCCESS]',
              'Running Node `node-1` (Idea Prompt Feed)... Success.',
              'Running Node `node-2` (AI Image Keyframe)... Rendered with Midjourney v6.1 Node [Success].',
              'Running Node `node-3` (Visual QC Check)... ERROR: Confidence score 71.4% falls below the parameter limit [85.0%].',
              'Sistem merencanakan retry otomatis ke-1...',
              'Retry #1 gagal: Confidence score tetap 71.4%.',
              'Sistem merencanakan retry otomatis ke-2...',
              'Retry #2 gagal: Confidence score 72.0%. Batas percobaan tercapai.',
              'Workflow eksekusi dihentikan manual/aman.'
            ]
          }
        ];
        this.saveState();
      }

      const aData = localStorage.getItem(this.AUDIT_KEY);
      if (aData) {
        this.auditLogs = JSON.parse(aData);
      } else {
        this.auditLogs = [
          {
            id: 'aud-1',
            timestamp: '22-06-2026 04:30',
            user: 'Adimove (Anda)',
            role: 'Owner',
            action: 'TRIGGER_WORKFLOW',
            workflowName: 'YouTube Shorts Generator',
            status: 'Executed',
            details: 'Mengeksekusi workflow secara manual dari editor visual panel.'
          },
          {
            id: 'aud-2',
            timestamp: '22-06-2026 05:05',
            user: 'System Agent',
            role: 'Administrator',
            action: 'CRON_TRIGGER_EVAL',
            workflowName: 'TikTok Viral Story Anim',
            status: 'Validated',
            details: 'Scheduler otomatis memicu pengerjaan terjadwal.'
          },
          {
            id: 'aud-3',
            timestamp: '22-06-2026 05:07',
            user: 'System Agent',
            role: 'Administrator',
            action: 'WORKFLOW_FAILED_LOCK',
            workflowName: 'TikTok Viral Story Anim',
            status: 'Failed',
            details: 'Visual QC Check gagal memenuhi metrik parameter internal setelah 2x retry.'
          }
        ];
        this.saveState();
      }
    } catch (e) {
      console.error('Failed to load automation states', e);
    }
  }

  private saveState() {
    try {
      localStorage.setItem(this.WORKFLOWS_KEY, JSON.stringify(this.workflows));
      localStorage.setItem(this.ACTIONS_KEY, JSON.stringify(this.executions));
      localStorage.setItem(this.AUDIT_KEY, JSON.stringify(this.auditLogs));
    } catch (e) {
      console.error('Failed to save automation states', e);
    }
  }

  // Fetch Workflows
  public getWorkflows(): AIWorkflow[] {
    return this.workflows;
  }

  // Create empty / customized workflow
  public saveWorkflow(wf: AIWorkflow): AIWorkflow {
    const idx = this.workflows.findIndex(w => w.id === wf.id);
    if (idx >= 0) {
      this.workflows[idx] = wf;
    } else {
      this.workflows.push(wf);
    }
    this.saveState();
    return wf;
  }

  public deleteWorkflow(id: string) {
    this.workflows = this.workflows.filter(w => w.id !== id);
    this.saveState();
  }

  // Triggering Visual Simulator
  public createExecution(wf: AIWorkflow, isBackground: boolean = false): WorkflowExecution {
    const ext: WorkflowExecution = {
      id: `exec-${Date.now()}`,
      workflowId: wf.id,
      workflowName: wf.name,
      startedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'pending',
      progress: 0,
      failedStepsCount: 0,
      retryCount: 0,
      isBackground,
      logs: [`Menginisialisasi pipeline otomatis: "${wf.name}"`, 'Uji struktur topologi koneksi...']
    };
    this.executions.unshift(ext);
    this.saveState();
    return ext;
  }

  public updateExecution(exec: WorkflowExecution) {
    const idx = this.executions.findIndex(e => e.id === exec.id);
    if (idx >= 0) {
      this.executions[idx] = exec;
    } else {
      this.executions.unshift(exec);
    }
    this.saveState();
  }

  public getExecutions(): WorkflowExecution[] {
    return this.executions;
  }

  public clearExecutions() {
    this.executions = [];
    this.saveState();
  }

  // Audit Logs
  public getAuditLogs(): AutomationAuditLog[] {
    return this.auditLogs;
  }

  public addAuditLog(
    user: string,
    role: UserRole,
    action: string,
    workflowName: string,
    status: AutomationAuditLog['status'],
    details: string
  ) {
    const logVal: AutomationAuditLog = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user,
      role,
      action,
      workflowName,
      status,
      details
    };
    this.auditLogs.unshift(logVal);
    this.saveState();
  }

  public clearAudits() {
    this.auditLogs = [];
    this.saveState();
  }

  // Check loose ends, circular loops, missing references
  public validateWorkflow(wf: AIWorkflow): { isValid: boolean; warnings: string[]; errors: string[] } {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (wf.nodes.length === 0) {
      errors.push('Workflow tidak memiliki komponen atau node visual apa pun.');
    }

    // Check if input node exists
    const hasInput = wf.nodes.some(n => n.category === 'input');
    if (!hasInput) {
      errors.push('Workflow membutuhkan setidaknya satu komponen input.');
    }

    // Check if output node exists
    const hasOutput = wf.nodes.some(n => n.category === 'output');
    if (!hasOutput) {
      warnings.push('Peringatan: Alur kerja Anda tidak memiliki eksportir output visual (Output Node). Data tidak akan disimpan.');
    }

    // Check for loosely connected nodes
    wf.nodes.forEach(node => {
      const isConnected = wf.connections.some(c => c.fromId === node.id || c.toId === node.id);
      if (!isConnected) {
        warnings.push(`Koneksi draf: Node "${node.title}" tidak terhubung dengan alur pipeline mana pun.`);
      }
    });

    // Detect loops in simple topology (direct back connection)
    let circular = false;
    wf.connections.forEach(conn => {
      const loopConn = wf.connections.some(c => c.fromId === conn.toId && c.toId === conn.fromId);
      if (loopConn) {
        circular = true;
      }
    });
    if (circular) {
      errors.push('Loop Terdeteksi: Terdapat putaran siklik langsung (Circular Reference) pada topologi koneksi Anda.');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }
}
