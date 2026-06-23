import { 
  AIModel, 
  ProjectFolder, 
  WorkspaceProject, 
  TimelineTrack, 
  StoryboardScene, 
  CameraPathPreset, 
  RenderTask, 
  AuditLog, 
  NodeStatus 
} from '../types';

export const COMPREHENSIVE_MODELS: AIModel[] = [
  { id: 'gemini-2-flash', name: 'Gemini 2.0 Flash Video', provider: 'Gemini', type: 'Video', status: 'active', capabilities: ['Fast Generation', 'Smart Framing', 'High Contrast Textures'] },
  { id: 'gemini-2-pro', name: 'Gemini 2.0 Pro Director', provider: 'Gemini', type: 'Video', status: 'active', capabilities: ['Photorealistic Rendering', 'Extreme Precision Prompt', 'Cinematographic Lighting'] },
  { id: 'sora-1', name: 'OpenAI Sora Cinematic', provider: 'OpenAI', type: 'Video', status: 'active', capabilities: ['Long Sequences', 'Physics-accurate Fluid Dynamic', 'Multi-character Scene'] },
  { id: 'runway-gen3', name: 'Runway Gen-3 Alpha', provider: 'Runway', type: 'Video', status: 'active', capabilities: ['High Motion Control', 'Custom Character Overlays', 'Consistent Faces'] },
  { id: 'luma-dream', name: 'Luma Dream Machine', provider: 'Luma', type: 'Video', status: 'active', capabilities: ['Hyper-speed rendering', '3D Camera Panning', 'High FPS Dynamic Action'] },
  { id: 'grok-vid', name: 'Grok X-Video Infinite', provider: 'Grok', type: 'Video', status: 'active', capabilities: ['Edgy Cyber Aesthetics', 'Extreme Scale Zooming', 'Raw Text Rendering'] },
  { id: 'kling-v1', name: 'Kling AI Cinematic V1.5', provider: 'Kling', type: 'Video', status: 'active', capabilities: ['Hyper-realist human movements', 'Perfect physics matching', 'Ultra 4K Details'] },
];

export const PRESET_FOLDERS: ProjectFolder[] = [
  { id: 'folder-1', name: 'Iklan Ramadhan 2026', color: '#10B981', createdAt: '2026-05-15' },
  { id: 'folder-2', name: 'Cyberpunk cinematic Teaser', color: '#8B5CF6', createdAt: '2026-06-01' },
  { id: 'folder-3', name: 'MedSos Rebranding Nusantara', color: '#3B82F6', createdAt: '2026-06-12' },
];

export const PRESET_PROJECTS: WorkspaceProject[] = [
  { id: 'proj-1', folderId: 'folder-2', name: 'Neon Jakarta: 2077 Destiny', description: 'Teaser sinematik menggambarkan kota Jakarta futuristik dengan ornamen budaya Nusantara dan teknologi tinggi.', createdAt: '2026-06-18', ratio: '16:9', fps: 24 },
  { id: 'proj-2', folderId: 'folder-1', name: 'Gema Syukur Ramadhan', description: 'Video komersil berbobot emosional dengan transisi dinamis dan hangat antara tradisional dan urban modern.', createdAt: '2026-06-20', ratio: '16:9', fps: 30 },
  { id: 'proj-3', folderId: 'folder-3', name: 'Eksplorasi Borobudur Virtual', description: 'Shot interaktif menggunakan kamera drone virtual mengelilingi Borobudur pada pagi berkabut tipis.', createdAt: '2026-06-21', ratio: '9:16', fps: 60 },
];

export const PRESET_SCENES: StoryboardScene[] = [
  {
    id: 'scene-1',
    index: 1,
    title: 'Pembuka: Gerbang Batavia Cyberpunk',
    prompt: 'Wide establishing cinematic shot of Batavia Harbor in the year 2077, glowing holographic sails, heavy rain cascading onto neon pavements, flying transport docks, cinematic teal and orange color grading.',
    negativePrompt: 'blurry, ugly, retro, bad physics, low quality text, distortion, deformed figures',
    imageStyle: 'Neo-Noir Cyberpunk Studio',
    duration: 4,
    imageUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop&q=80',
    modelId: 'gemini-2-pro',
    cameraMovement: 'Slow Forward Zoom (Dolly)',
    position: { x: 100, y: 150 },
    status: 'rendered'
  },
  {
    id: 'scene-2',
    index: 2,
    title: 'Karakter Utama: Sang Hacker Nusantara',
    prompt: 'Medium close-up of a female hacker wearing high-tech Indonesian Batik-woven jacket with built-in LED matrix collar, glowing cybernetic eye-implants projecting a hologram map of Jakarta, focus on eyes',
    negativePrompt: 'extra limbs, disfigured face, static lighting, bad anatomy, cartoonish design',
    imageStyle: 'Photorealistic Cinematic',
    duration: 3,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    modelId: 'sora-1',
    cameraMovement: 'Pan Left with Shallow Depth of Field',
    position: { x: 450, y: 150 },
    status: 'rendered'
  },
  {
    id: 'scene-3',
    index: 3,
    title: 'Aksi: Kejar-kejaran Flyover Casablanca',
    prompt: 'Thrilling action chase sequence on Casablanca sky-bridge, sleek electric sports bikes leaving glowing light trails, hovering defense drones firing tracking beams, background of sprawling dense megastructures',
    negativePrompt: 'static, low speed simulation, cartoon look, flat lighting, bad shadows',
    imageStyle: 'Action Hyper-dynamic Frame',
    duration: 5,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    modelId: 'runway-gen3',
    cameraMovement: 'Tracking Shot Behind Bike + Dynamic Shake',
    position: { x: 800, y: 150 },
    status: 'rendered'
  },
  {
    id: 'scene-4',
    index: 4,
    title: 'Klimaks: Borobudur Solar Node Activation',
    prompt: 'Cosmic wide shot of Borobudur stupas glowing with neon cyan forcefields, a massive solar energy collector beam channeling from the celestial clouds directly into the main spire, dynamic cloud movement',
    negativePrompt: 'low resolution, vintage photograph, dry terrain, dark shadows, flat ambient',
    imageStyle: 'Sci-Fi Surrealism Epic',
    duration: 6,
    imageUrl: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&auto=format&fit=crop&q=80',
    modelId: 'kling-v1',
    cameraMovement: 'Helicopter Drone Orbit (360 Degree Clockwise)',
    position: { x: 1150, y: 150 },
    status: 'draft'
  }
];

export const PRESET_TIMELINE_TRACKS: TimelineTrack[] = [
  {
    id: 'track-v1',
    name: 'Visual Track (Scene Render)',
    type: 'video',
    color: '#8B5CF6',
    items: [
      { id: 'item-v1', title: 'Scene 1: Gerbang Batavia', start: 0, duration: 4 },
      { id: 'item-v2', title: 'Scene 2: Sang Hacker', start: 4, duration: 3 },
      { id: 'item-v3', title: 'Scene 3: Casablanca Chase', start: 7, duration: 5 },
    ]
  },
  {
    id: 'track-c1',
    name: 'Camera Motion Path Track',
    type: 'camera',
    color: '#10B981',
    items: [
      { id: 'item-c1', title: 'Dolly Forward Slow', start: 0, duration: 4 },
      { id: 'item-c2', title: 'Pan Left Smooth', start: 4, duration: 3 },
      { id: 'item-c3', title: 'Action Tracker & Shake', start: 7, duration: 5 },
    ]
  },
  {
    id: 'track-a1',
    name: 'Music Layer (Cyber-Synthwave)',
    type: 'audio_music',
    color: '#3B82F6',
    items: [
      { id: 'item-a1', title: 'Nusantara Rise - Retro Synth Wave Master', start: 0, duration: 12 }
    ]
  },
  {
    id: 'track-a2',
    name: 'Sound FX & Voice Track',
    type: 'audio_voice',
    color: '#EC4899',
    items: [
      { id: 'item-sf1', title: 'Batavia Ambience (Rain, Traffic)', start: 0, duration: 4 },
      { id: 'item-sf2', title: 'Cybernetic HUD activation sound', start: 4, duration: 1.5 },
      { id: 'item-sf3', title: 'Bike Exhaust Boost SFX', start: 7, duration: 5 }
    ]
  }
];

export const PRESET_CAMERA_PATH: CameraPathPreset[] = [
  {
    id: 'cam-preset-1',
    name: 'Slow Dolly Zoom (Lensa Vertigo)',
    description: 'Kamera meluncur ke depan seraya focal length diperbesar secara terbalik, memunculkan distorsi latar belakang dramatis.',
    category: 'Cinematik',
    nodes: [
      { id: 'n1', x: 0, y: 50, z: 1.0, pitch: 0, yaw: 0, roll: 0, tension: 0.5 },
      { id: 'n2', x: 50, y: 50, z: 1.5, pitch: -2, yaw: 0, roll: 0, tension: 0.5 },
      { id: 'n3', x: 100, y: 50, z: 2.2, pitch: -5, yaw: 0, roll: 0, tension: 0.5 }
    ]
  },
  {
    id: 'cam-preset-2',
    name: 'Helicopter 360 Spin Sweep',
    description: 'Gerakan sweeping horizontal melingkar mengitari objek fokus tengah, ideal untuk menonjolkan skala arsitektur.',
    category: 'Action',
    nodes: [
      { id: 'n4', x: 0, y: 20, z: 1.8, pitch: -15, yaw: -45, roll: 2, tension: 0.8 },
      { id: 'n5', x: 50, y: 40, z: 1.5, pitch: -12, yaw: 45, roll: 0, tension: 0.8 },
      { id: 'n6', x: 100, y: 20, z: 1.8, pitch: -15, yaw: 135, roll: -2, tension: 0.8 }
    ]
  },
  {
    id: 'cam-preset-3',
    name: 'Casablanca Low-Altitude Run',
    description: 'Kamera aksi berkecepatan tinggi, dekat ke tanah, sedikit guncangan frekuensi acak, menghasilkan tensi visual tinggi.',
    category: 'Action',
    nodes: [
      { id: 'n7', x: 0, y: 90, z: 0.8, pitch: 5, yaw: 0, roll: -5, tension: 0.3 },
      { id: 'n8', x: 33, y: 88, z: 0.9, pitch: 3, yaw: 2, roll: 4, tension: 0.3 },
      { id: 'n9', x: 66, y: 91, z: 0.8, pitch: 6, yaw: -2, roll: -3, tension: 0.3 },
      { id: 'n10', x: 100, y: 90, z: 0.9, pitch: 4, yaw: 0, roll: 2, tension: 0.3 }
    ]
  }
];

export const PRESET_RENDER_QUEUE: RenderTask[] = [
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
    renderedVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-computer-room-and-neon-lights-34149-large.mp4'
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
    fileSize: '189.4 MB'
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
    estimatedTimeSec: 120
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-1', timestamp: '10:14:05', user: 'adimove3@gmail.com', action: 'CREATE_PROJECT', status: 'success', details: 'Membuat project: Eksplorasi Borobudur Virtual' },
  { id: 'log-2', timestamp: '10:15:30', user: 'adimove3@gmail.com', action: 'TRIGGER_RENDER', status: 'success', details: 'Menambahkan Iklan_Ramadhan_Opening_Sora.mp4 ke render queue' },
  { id: 'log-3', timestamp: '10:18:12', user: 'SYSTEM', action: 'CLUSTER_SCALE_UP', status: 'warning', details: 'Cluster load mencapai 88%. Mengaktifkan Node Cadangan Nusantara-03.' },
  { id: 'log-4', timestamp: '10:20:45', user: 'adimove3@gmail.com', action: 'BOOST_PROMPT', status: 'success', details: 'Menggunakan Gemini Optimizer untuk menyempurnakan shot 4 stupa Borobudur.' },
  { id: 'log-5', timestamp: '10:22:15', user: 'adimove3@gmail.com', action: 'SAVE_KEYFRAME', status: 'success', details: 'Memperbarui keyframe pitch gerak kamera di Casablanca Low-Altitude Run' }
];

export const INITIAL_NODES: NodeStatus[] = [
  { id: 'node-1', name: 'Nusantara-Core-01', region: 'Jakarta-A', load: 74, vramTemp: 68, status: 'healthy', gpuModel: 'NVIDIA H100 80GB SXM5' },
  { id: 'node-2', name: 'Nusantara-Core-02', region: 'Jakarta-A', load: 92, vramTemp: 74, status: 'warning', gpuModel: 'NVIDIA H100 80GB SXM5' },
  { id: 'node-3', name: 'Nusantara-Scal-01', region: 'Surabaya-B', load: 12, vramTemp: 45, status: 'healthy', gpuModel: 'NVIDIA RTX A6000 Ada' },
  { id: 'node-4', name: 'Nusantara-Edge-01', region: 'Medan-C', load: 0, vramTemp: 38, status: 'healthy', gpuModel: 'NVIDIA L40S PCIe' }
];
