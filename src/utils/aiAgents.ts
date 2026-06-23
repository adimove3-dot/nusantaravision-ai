export type AgentId = 
  | 'director' 
  | 'prompt' 
  | 'image' 
  | 'video' 
  | 'audio' 
  | 'voice' 
  | 'story' 
  | 'qa' 
  | 'workflow' 
  | 'publishing';

export type AgentStatus = 'idle' | 'processing' | 'completed' | 'failed' | 'maintenance';

export interface AgentPerformance {
  tasksCompleted: number;
  successRate: number; // percentage (e.g. 98)
  avgResponseTime: number; // in seconds
  tokensProcessed: number;
}

export interface AIAgent {
  id: AgentId;
  name: string;
  role: string;
  description: string;
  enabled: boolean;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: AgentStatus;
  health: number; // score 0-100
  performance: AgentPerformance;
  avatar: string; // emoji or code representation
  modelName: string;
}

export interface AgentTask {
  id: string;
  title: string;
  description: string;
  agentId: AgentId;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'pending' | 'queued' | 'running' | 'completed' | 'failed';
  progress: number; // percentage 0-100
  dependencies: string[]; // parent task IDs
  retryCount: number;
  maxRetries: number;
  result?: string;
  createdTime: string;
  startedTime?: string;
  endedTime?: string;
}

export interface CollaborationContext {
  storyText: string;
  enhancedPrompt: string;
  imageUrl: string;
  motionIntensity: number;
  audioTone: string;
  voiceStyle: string;
  qaVerification: 'verified' | 'rejected' | 'pending';
  qaNotes: string;
  readyForPublishing: boolean;
  metadataTags: string[];
}

export interface AgentLogEntry {
  id: string;
  timestamp: string;
  agentId: AgentId;
  agentName: string;
  level: 'info' | 'success' | 'warn' | 'error';
  message: string;
}

export const DEFAULT_AGENTS: AIAgent[] = [
  {
    id: 'director',
    name: 'Director AI',
    role: 'Central Coordinator',
    description: 'Mengatur alur kolaborasi antar agen, membagi sub-task, dan menjadwalkan alur eksekusi.',
    enabled: true,
    priority: 'Critical',
    status: 'idle',
    health: 99,
    performance: { tasksCompleted: 412, successRate: 100, avgResponseTime: 0.8, tokensProcessed: 145000 },
    avatar: '🎬',
    modelName: 'gemini-2.5-pro'
  },
  {
    id: 'story',
    name: 'Story AI',
    role: 'Creative Screenwriter',
    description: 'Menulis naskah cerita sinematik, menyusun dialog, dan merancang busur plot logis.',
    enabled: true,
    priority: 'High',
    status: 'idle',
    health: 95,
    performance: { tasksCompleted: 231, successRate: 98, avgResponseTime: 2.1, tokensProcessed: 320000 },
    avatar: '✍️',
    modelName: 'gemini-2.5-flash'
  },
  {
    id: 'prompt',
    name: 'Prompt AI',
    role: 'Cinematography Prompt Specialist',
    description: 'Mengubah deskripsi cerita mentah menjadi prompt visual sinematik dengan rasio, angle, dan pencahayaan.',
    enabled: true,
    priority: 'Medium',
    status: 'idle',
    health: 97,
    performance: { tasksCompleted: 589, successRate: 99, avgResponseTime: 1.2, tokensProcessed: 120000 },
    avatar: '🪄',
    modelName: 'gemini-2.5-flash'
  },
  {
    id: 'image',
    name: 'Image AI',
    role: 'Visual Synthesizer',
    description: 'Memproduksi dan menilai kualitas gambar storyboard berdasarkan prompt sinematik.',
    enabled: true,
    priority: 'High',
    status: 'idle',
    health: 94,
    performance: { tasksCompleted: 871, successRate: 94, avgResponseTime: 3.5, tokensProcessed: 89000 },
    avatar: '🎨',
    modelName: 'imagen-3-generation'
  },
  {
    id: 'video',
    name: 'Video AI',
    role: 'Motion & Pacing Director',
    description: 'Merancang gerakan kamera splines (pan, tilt, zoom) dan mengontrol pergerakan dinamis objek video.',
    enabled: true,
    priority: 'High',
    status: 'idle',
    health: 93,
    performance: { tasksCompleted: 154, successRate: 92, avgResponseTime: 5.6, tokensProcessed: 45000 },
    avatar: '🎥',
    modelName: 'veo-2-generate'
  },
  {
    id: 'audio',
    name: 'Audio AI',
    role: 'Synth Composer',
    description: 'Merancang aransemen instrumen musik latar (BGM) dan efek suara SFX asinkron.',
    enabled: true,
    priority: 'Medium',
    status: 'idle',
    health: 96,
    performance: { tasksCompleted: 298, successRate: 95, avgResponseTime: 4.2, tokensProcessed: 76000 },
    avatar: '🎹',
    modelName: 'gemini-2.5-flash'
  },
  {
    id: 'voice',
    name: 'Voice AI',
    role: 'Voice & Dubbing Specialist',
    description: 'Menghasilkan sintesis suara narasi dengan aneka dialek lokal dan mengontrol timing dubbing.',
    enabled: true,
    priority: 'Medium',
    status: 'idle',
    health: 98,
    performance: { tasksCompleted: 342, successRate: 97, avgResponseTime: 2.8, tokensProcessed: 110000 },
    avatar: '🗣️',
    modelName: 'gemini-2.5-flash'
  },
  {
    id: 'qa',
    name: 'QA & Compliance AI',
    role: 'Validator & Quality Checker',
    description: 'Memeriksa kualitas resolusi, kesesuaian petunjuk sensor, dan rasio visual sebelum di-render.',
    enabled: true,
    priority: 'Critical',
    status: 'idle',
    health: 100,
    performance: { tasksCompleted: 911, successRate: 100, avgResponseTime: 0.7, tokensProcessed: 180000 },
    avatar: '🛡️',
    modelName: 'gemini-2.5-pro'
  },
  {
    id: 'workflow',
    name: 'Workflow AI',
    role: 'Automation & Backup Master',
    description: 'Menjaga keandalan autosave berkala dan mengalirkan data task ke antrean server multi-GPU.',
    enabled: true,
    priority: 'Low',
    status: 'idle',
    health: 98,
    performance: { tasksCompleted: 1024, successRate: 99, avgResponseTime: 0.5, tokensProcessed: 95000 },
    avatar: '⚙️',
    modelName: 'gemini-2.5-flash'
  },
  {
    id: 'publishing',
    name: 'Publishing AI',
    role: 'Metadata & Distribution Agent',
    description: 'Menyusun tag pemasaran, ringkasan deskripsi konten, dan mengemas rilis broadcast langsung.',
    enabled: true,
    priority: 'Low',
    status: 'idle',
    health: 97,
    performance: { tasksCompleted: 189, successRate: 98, avgResponseTime: 1.5, tokensProcessed: 135000 },
    avatar: '📢',
    modelName: 'gemini-2.5-flash'
  }
];

export const INITIAL_COLLAB_TASKS: AgentTask[] = [
  {
    id: 'task-1',
    title: 'Analisis Plot Naskah Nusantara',
    description: 'Merancang draf jalan cerita dengan latar pegunungan mistis Jawa.',
    agentId: 'story',
    priority: 'High',
    status: 'completed',
    progress: 100,
    dependencies: [],
    retryCount: 0,
    maxRetries: 3,
    result: 'Draf cerita "Gunung Purba" siap (Naskah tentang legenda spiritual pemuncak awan Jawa Barat).',
    createdTime: '22/06/2026, 09:20:10'
  },
  {
    id: 'task-2',
    title: 'Transformasi Prompt Artistik',
    description: 'Menerjemahkan draf "Gunung Purba" menjadi format prompt visual sinematik epik.',
    agentId: 'prompt',
    priority: 'Medium',
    status: 'completed',
    progress: 100,
    dependencies: ['task-1'],
    retryCount: 0,
    maxRetries: 3,
    result: 'Prompt: "Cinematic, epic mist around a ancient volcanic mountain peak, photorealistic Indonesian landscape, golden hour light, shot on ARRI Alexa Studio --ar 16:9"',
    createdTime: '22/06/2026, 09:21:40'
  },
  {
    id: 'task-3',
    title: 'Sintesis Visual Frame Utama',
    description: 'Membuat basis visual berkualitas ultra HD dari prompt sinematik.',
    agentId: 'image',
    priority: 'High',
    status: 'completed',
    progress: 100,
    dependencies: ['task-2'],
    retryCount: 0,
    maxRetries: 3,
    result: 'Asset di-link: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200"',
    createdTime: '22/06/2026, 09:22:15'
  },
  {
    id: 'task-4',
    title: 'Audit Kepatuhan Budaya & Kualitas',
    description: 'Memeriksa keakuratan elemen budaya dan kejernihan render visual.',
    agentId: 'qa',
    priority: 'Critical',
    status: 'completed',
    progress: 100,
    dependencies: ['task-3'],
    retryCount: 0,
    maxRetries: 3,
    result: 'DISETUJUI: Pola siluet candi dan pakaian adat Jawa Barat dinilai akurat dan representatif.',
    createdTime: '22/06/2026, 09:23:05'
  },
  {
    id: 'task-5',
    title: 'Pacing Kamera Splines & Transisi',
    description: 'Menyusun interpolasi kamera drone meluncur ke atas lereng gunung.',
    agentId: 'video',
    priority: 'High',
    status: 'running',
    progress: 65,
    dependencies: ['task-4'],
    retryCount: 0,
    maxRetries: 3,
    createdTime: '22/06/2026, 09:24:00'
  },
  {
    id: 'task-6',
    title: 'Komposisi Background Instrument',
    description: 'Menyisipkan nada tenang seruling Sunda dengan gaung bass sinematik.',
    agentId: 'audio',
    priority: 'Medium',
    status: 'pending',
    progress: 0,
    dependencies: ['task-4'],
    retryCount: 0,
    maxRetries: 3,
    createdTime: '22/06/2026, 09:24:10'
  }
];

export const INITIAL_COLLAB_LOGS: AgentLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '09:20:10',
    agentId: 'director',
    agentName: 'Director AI',
    level: 'info',
    message: 'Memulai pipeline kolaborasi "Gunung Purba". Membangun antrean tugas.'
  },
  {
    id: 'log-2',
    timestamp: '09:20:12',
    agentId: 'story',
    agentName: 'Story AI',
    level: 'info',
    message: 'Menerima arahan kreatif. Memulai perancangan alur narasi.'
  },
  {
    id: 'log-3',
    timestamp: '09:21:30',
    agentId: 'story',
    agentName: 'Story AI',
    level: 'success',
    message: 'Naskah plot draf "Gunung Purba" siap. Dilanjutkan ke Prompt AI.'
  },
  {
    id: 'log-4',
    timestamp: '09:21:42',
    agentId: 'prompt',
    agentName: 'Prompt AI',
    level: 'info',
    message: 'Memproses naskah untuk menghasilkan hyper-prompt yang disukai engine render.'
  },
  {
    id: 'log-5',
    timestamp: '09:22:12',
    agentId: 'prompt',
    agentName: 'Prompt AI',
    level: 'success',
    message: 'Prompt sinematik ARRI Alexa sukses dibuat. Mengirimkan sinyal render ke Image AI.'
  },
  {
    id: 'log-6',
    timestamp: '09:22:18',
    agentId: 'image',
    agentName: 'Image AI',
    level: 'info',
    message: 'Mengeksekusi synthesis cluster GPU untuk frame master di-mount.'
  },
  {
    id: 'log-7',
    timestamp: '09:23:00',
    agentId: 'image',
    agentName: 'Image AI',
    level: 'success',
    message: 'Gambar master resolusi ultra HD berhasil disintesis.'
  },
  {
    id: 'log-8',
    timestamp: '09:23:06',
    agentId: 'qa',
    agentName: 'QA & Compliance AI',
    level: 'info',
    message: 'Memulai kalkulasi verifikasi budaya, resolusi piksel, dan keamanan metadata.'
  },
  {
    id: 'log-9',
    timestamp: '09:23:55',
    agentId: 'qa',
    agentName: 'QA & Compliance AI',
    level: 'success',
    message: 'Audit sukses: 100% aman untuk siaran publik. Meluncurkan antrean sub-task video.'
  },
  {
    id: 'log-10',
    timestamp: '09:24:00',
    agentId: 'video',
    agentName: 'Video AI',
    level: 'info',
    message: 'Mengeksekusi rendering frame kamera drone meluncur 60 fps.'
  }
];
