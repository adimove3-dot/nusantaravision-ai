// NusantaraVision AI — Video Generation Backend Services

export type VideoProviderId = 'google_veo' | 'openai_video' | 'pika' | 'kling_ai' | 'luma' | 'runway' | 'hailuo_ai';

export interface VideoProvider {
  id: VideoProviderId;
  name: string;
  logoColor: string;
  badgeStyle: string;
  maxDuration: number; // in seconds
  maxFps: number;
  uniquecapability: string;
  avgComputeSec: number;
}

export type VideoMode = 
  | 'Text-to-Video'
  | 'Image-to-Video'
  | 'Video-to-Video'
  | 'Extend Video'
  | 'Loop Video'
  | 'Frame Interpolation'
  | 'Video Upscaling';

export interface VideoClip {
  id: string;
  title: string;
  prompt: string;
  negativePrompt: string;
  provider: VideoProviderId;
  mode: VideoMode;
  cameraMovement: string;
  cameraLens: string;
  characterMotion: string;
  effects: string;
  lighting: string;
  weather: string;
  duration: number; // in seconds
  fps: number;
  aspectRatio: string;
  resolution: string;
  videoUrl: string;
  beforeImageUrl?: string; // For before/after comparisons
  createdAt: string;
  fileSize: string;
  isFavorite: boolean;
  versionCount: number;
}

export interface VideoGenerationTask {
  id: string;
  prompt: string;
  negativePrompt: string;
  provider: VideoProviderId;
  mode: VideoMode;
  cameraMovement: string;
  cameraLens: string;
  characterMotion: string;
  effects: string;
  lighting: string;
  weather: string;
  duration: number;
  fps: number;
  aspectRatio: string;
  resolution: string;
  status: 'Waiting' | 'Rendering' | 'Completed' | 'Failed';
  progress: number;
  eta: number; // remaining seconds
  error?: string;
  baseImageName?: string;
}

// Global list of supported modular AI Video Providers
export const VIDEO_PROVIDERS: VideoProvider[] = [
  {
    id: 'google_veo',
    name: 'Google Veo (Cinema v2)',
    logoColor: 'text-cyan-400',
    badgeStyle: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-400',
    maxDuration: 15,
    maxFps: 60,
    uniquecapability: 'Cinematic composition, dense photorealistic physics rendering',
    avgComputeSec: 12
  },
  {
    id: 'openai_video',
    name: 'OpenAI Sora (Video-X)',
    logoColor: 'text-emerald-400',
    badgeStyle: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-400',
    maxDuration: 20,
    maxFps: 60,
    uniquecapability: 'Advanced semantic understanding, world simulation dynamics',
    avgComputeSec: 20
  },
  {
    id: 'pika',
    name: 'Pika (Action Motion/v2.1)',
    logoColor: 'text-fuchsia-400',
    badgeStyle: 'bg-fuchsia-500/10 border-fuchsia-400/30 text-fuchsia-400',
    maxDuration: 10,
    maxFps: 30,
    uniquecapability: 'Ultra-fast anime, stylized cartoony, high-motion action scenes',
    avgComputeSec: 6
  },
  {
    id: 'kling_ai',
    name: 'Kling AI (1.5 Pro)',
    logoColor: 'text-amber-400',
    badgeStyle: 'bg-amber-500/10 border-amber-400/30 text-amber-400',
    maxDuration: 15,
    maxFps: 30,
    uniquecapability: 'Excellent realistic Asian aesthetics, human-object interactions',
    avgComputeSec: 15
  },
  {
    id: 'luma',
    name: 'Luma Dream Machine',
    logoColor: 'text-blue-400',
    badgeStyle: 'bg-blue-500/10 border-blue-400/20 text-blue-400',
    maxDuration: 10,
    maxFps: 60,
    uniquecapability: 'Smooth camera sweeps, hyper-responsive depth tracking',
    avgComputeSec: 8
  },
  {
    id: 'runway',
    name: 'Runway (Gen-3 Alpha)',
    logoColor: 'text-purple-400',
    badgeStyle: 'bg-purple-500/10 border-purple-400/30 text-purple-400',
    maxDuration: 20,
    maxFps: 60,
    uniquecapability: 'Industry grade text-to-video, flawless lighting and volumetric assets',
    avgComputeSec: 14
  },
  {
    id: 'hailuo_ai',
    name: 'Hailuo AI (Minimax v2)',
    logoColor: 'text-rose-400',
    badgeStyle: 'bg-rose-500/10 border-rose-400/30 text-rose-400',
    maxDuration: 10,
    maxFps: 30,
    uniquecapability: 'Extraordinary particle bursts, water and fluid dynamic simulations',
    avgComputeSec: 7
  }
];

// Beautiful high-definition royalty-free looping MP4s from CDN
export const STOCK_VIDEOS_BY_THEME = {
  cyberpunk: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-41584-large.mp4',
  sciFiTunnel: 'https://assets.mixkit.co/videos/preview/mixkit-flying-through-a-futuristic-neon-tunnel-41710-large.mp4',
  natureForest: 'https://assets.mixkit.co/videos/preview/mixkit-sunbeams-shining-through-forest-trees-43285-large.mp4',
  goldParticles: 'https://assets.mixkit.co/videos/preview/mixkit-glowing-gold-particles-moving-in-slow-motion-42696-large.mp4',
  circuits: 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-details-with-pulsing-lights-42065-large.mp4',
  mistyHills: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-thick-fog-covering-mountains-42289-large.mp4',
  spaceOrbit: 'https://assets.mixkit.co/videos/preview/mixkit-planet-earth-rotation-in-starry-space-43477-large.mp4'
};

// Map provider/prompt keywords to Stock Videos for supreme visual coherence
export function routeStockVideo(prompt: string, styleCategory: string): string {
  const p = prompt.toLowerCase();
  if (p.includes('cyber') || p.includes('batavia') || p.includes('neon') || p.includes('jakarta')) {
    return STOCK_VIDEOS_BY_THEME.cyberpunk;
  }
  if (p.includes('tunnel') || p.includes('ship') || p.includes('space') || p.includes('orbit') || p.includes('star')) {
    return STOCK_VIDEOS_BY_THEME.sciFiTunnel;
  }
  if (p.includes('forest') || p.includes('tree') || p.includes('green') || p.includes('nature') || p.includes('bali')) {
    return STOCK_VIDEOS_BY_THEME.natureForest;
  }
  if (p.includes('circuits') || p.includes('board') || p.includes('computer') || p.includes('node') || p.includes('tech')) {
    return STOCK_VIDEOS_BY_THEME.circuits;
  }
  if (p.includes('fog') || p.includes('mist') || p.includes('mountain') || p.includes('hills') || p.includes('sky')) {
    return STOCK_VIDEOS_BY_THEME.mistyHills;
  }
  // Default fallback beautiful ambient loop
  return STOCK_VIDEOS_BY_THEME.goldParticles;
}

// Initial clips history for the user session
export const INITIAL_CLIPS: VideoClip[] = [
  {
    id: 'clip-1',
    title: 'Keajaiban Candi Borobudur Mistis',
    prompt: 'A misty slow tracking panning shot of Borobudur temple towers surrounded by ethereal floating cloud rings, sunrise hour lighting, particle dust flying around columns.',
    negativePrompt: 'low quality, blurry, modern clothing, ugly faces, jerky movement',
    provider: 'google_veo',
    mode: 'Text-to-Video',
    cameraMovement: 'Pan Right Zoom In',
    cameraLens: '35mm anamorphic',
    characterMotion: 'None',
    effects: 'Ethereal mist, floating light rays',
    lighting: 'Golden hour warmth',
    weather: 'Misty sunrise',
    duration: 5,
    fps: 30,
    aspectRatio: '16:9',
    resolution: '1080p',
    videoUrl: STOCK_VIDEOS_BY_THEME.mistyHills,
    beforeImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    createdAt: '2026-06-22 10:15',
    fileSize: '14.8 MB',
    isFavorite: true,
    versionCount: 1
  },
  {
    id: 'clip-2',
    title: 'Batavia Cyberpunk Alley 2077',
    prompt: 'Hyper dynamic tracking sweep down an atmospheric old Batavia heritage alleyway lit by neon Chinese batik lasers, rain ripples on the cobblestone floor.',
    negativePrompt: 'oversaturated noise, poor frame blending, daylight',
    provider: 'openai_video',
    mode: 'Image-to-Video',
    cameraMovement: 'Dynamic Sweep Tracking',
    cameraLens: '24mm wide angle',
    characterMotion: 'Cyber cyclists crossing',
    effects: 'Neon glare, fog rain',
    lighting: 'Moody low key blue cyan neon',
    weather: 'Heavy neon drizzle',
    duration: 10,
    fps: 60,
    aspectRatio: '16:9',
    resolution: '4K Ultra HD',
    videoUrl: STOCK_VIDEOS_BY_THEME.cyberpunk,
    beforeImageUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop&q=80',
    createdAt: '2026-06-22 10:48',
    fileSize: '42.1 MB',
    isFavorite: false,
    versionCount: 2
  },
  {
    id: 'clip-3',
    title: 'Anomali Reaktor Fusi Quantum',
    prompt: 'Slow macro zoom into a pulsing quantum fusi reactor mainframe node, electricity bolts sparking across neon circuits.',
    negativePrompt: 'shaky camera, text signature, artifacts, realistic human',
    provider: 'runway',
    mode: 'Video-to-Video',
    cameraMovement: 'Macro Dolly Zoom',
    cameraLens: 'Macro details zoom',
    characterMotion: 'Plasma current flows',
    effects: 'Electric shock waves, glowing dust',
    lighting: 'Intense glowing plasma arcs',
    weather: 'Controlled core atmosphere',
    duration: 5,
    fps: 60,
    aspectRatio: '1:1',
    resolution: '1080p',
    videoUrl: STOCK_VIDEOS_BY_THEME.circuits,
    beforeImageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    createdAt: '2026-06-22 11:04',
    fileSize: '19.2 MB',
    isFavorite: true,
    versionCount: 1
  }
];

export class VideoBackendController {
  private clips: VideoClip[] = [];
  private currentTasks: VideoGenerationTask[] = [];

  constructor() {
    // Attempt local storage fetch or populate presets
    const stored = localStorage.getItem('nusantara_video_clips');
    if (stored) {
      try {
        this.clips = JSON.parse(stored);
      } catch (e) {
        this.clips = [...INITIAL_CLIPS];
      }
    } else {
      this.clips = [...INITIAL_CLIPS];
    }
  }

  private saveState() {
    localStorage.setItem('nusantara_video_clips', JSON.stringify(this.clips));
  }

  // List all generated clips (History Manager)
  public getClips(): VideoClip[] {
    return this.clips;
  }

  public toggleFavorite(id: string): VideoClip[] {
    this.clips = this.clips.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c);
    this.saveState();
    return this.clips;
  }

  public deleteClip(id: string): VideoClip[] {
    this.clips = this.clips.filter(c => c.id !== id);
    this.saveState();
    return this.clips;
  }

  // Video Generation Manager & Provider Router integration
  public submitTask(options: {
    prompt: string;
    negativePrompt: string;
    providerId: VideoProviderId;
    mode: VideoMode;
    cameraMovement: string;
    cameraLens: string;
    characterMotion: string;
    effects: string;
    lighting: string;
    weather: string;
    duration: number;
    fps: number;
    aspectRatio: string;
    resolution: string;
    baseImageName?: string;
  }): VideoGenerationTask {
    
    // Find provider info
    const providerObj = VIDEO_PROVIDERS.find(p => p.id === options.providerId) || VIDEO_PROVIDERS[0];
    
    const newTask: VideoGenerationTask = {
      id: `vtask-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      prompt: options.prompt,
      negativePrompt: options.negativePrompt,
      provider: options.providerId,
      mode: options.mode,
      cameraMovement: options.cameraMovement,
      cameraLens: options.cameraLens,
      characterMotion: options.characterMotion,
      effects: options.effects,
      lighting: options.lighting,
      weather: options.weather,
      duration: options.duration,
      fps: options.fps,
      aspectRatio: options.aspectRatio,
      resolution: options.resolution,
      status: 'Waiting',
      progress: 0,
      eta: providerObj.avgComputeSec,
      baseImageName: options.baseImageName
    };

    this.currentTasks.push(newTask);
    return newTask;
  }

  // Progress API - tick tasks and complete them when done
  public tickTasks(currentTasks: VideoGenerationTask[], onComplete: (newClip: VideoClip) => void): VideoGenerationTask[] {
    const updated = currentTasks.map(task => {
      if (task.status === 'Waiting') {
        // Find if someone is already running. If so, stay waiting.
        const running = currentTasks.find(t => t.status === 'Rendering');
        if (!running) {
          return { ...task, status: 'Rendering' as const, progress: 4 };
        }
        return task;
      }

      if (task.status === 'Rendering') {
        const step = Math.max(8, Math.round(100 / (task.eta || 10)));
        const nextProgress = Math.min(99, task.progress + step);
        const nextEta = Math.max(0, task.eta - 1);

        if (nextProgress >= 95 && nextEta === 0) {
          // Completed trigger!
          const routedVideo = routeStockVideo(task.prompt, task.effects);
          
          let beforeImg = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80';
          if (task.mode === 'Image-to-Video') {
            beforeImg = 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop&q=80';
          } else if (task.mode === 'Video-to-Video') {
            beforeImg = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80';
          }

          const newClip: VideoClip = {
            id: `clip-${Date.now()}`,
            title: task.prompt.split(' ').slice(0, 4).join(' ') || 'AI Generated Scene',
            prompt: task.prompt,
            negativePrompt: task.negativePrompt,
            provider: task.provider,
            mode: task.mode,
            cameraMovement: task.cameraMovement,
            cameraLens: task.cameraLens,
            characterMotion: task.characterMotion,
            effects: task.effects,
            lighting: task.lighting,
            weather: task.weather,
            duration: task.duration,
            fps: task.fps,
            aspectRatio: task.aspectRatio,
            resolution: task.resolution,
            videoUrl: routedVideo,
            beforeImageUrl: beforeImg,
            createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
            fileSize: `${parseFloat((4.2 * task.duration * (task.fps / 30)).toFixed(1))} MB`,
            isFavorite: false,
            versionCount: 1
          };

          this.clips = [newClip, ...this.clips];
          this.saveState();
          
          // Execute callback logic
          setTimeout(() => onComplete(newClip), 10);

          return { ...task, status: 'Completed' as const, progress: 100, eta: 0 };
        }

        return { ...task, progress: nextProgress, eta: nextEta };
      }

      return task;
    });

    // Clean up finished tasks from this instance manager
    return updated.filter(u => u.status !== 'Completed');
  }
}
