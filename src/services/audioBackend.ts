// NusantaraVision AI — Phase 13.0 Professional AI Audio & Music Studio Backend Service

export interface AudioTrackItem {
  id: string;
  name: string;
  type: 'music' | 'voice' | 'sfx';
  duration: number; // in seconds
  url?: string;
  waveform: number[]; // values between 0.1 and 1.0 for rendering beautiful visualizers
  genre?: string;
  mood?: string;
  language?: string;
  speaker?: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  fileSizeMB: number;
}

export interface MultiTrackSettings {
  id: string;
  volume: number; // 0 to 100
  muted: boolean;
  solo: boolean;
  trimStart: number; // in seconds
  trimEnd: number; // in seconds
  fadeIn: number; // in seconds
  fadeOut: number; // in seconds
  volumeAutomation: { time: number; vol: number }[]; // point list for automation envelope
}

export interface TimelineTrack {
  id: 'track-music' | 'track-voice' | 'track-sfx';
  name: string;
  type: 'music' | 'voice' | 'sfx';
  activeItem: AudioTrackItem | null;
  settings: MultiTrackSettings;
}

export interface AudioMarker {
  id: string;
  time: number; // seconds
  label: string;
  color: string;
}

export interface AudioProcessingTask {
  id: string;
  name: string;
  type: 'music_gen' | 'tts_gen' | 'sfx_gen' | 'voice_clone' | 'enhance' | 'separation' | 'noise_reduce';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number; // 0 to 100
  startedAt: string;
  duration: number; // result duration in seconds
  estimatedRemainingSec: number;
}

// Generates a mock but beautiful pseudo-random waveform pattern for visuals
export function generateWaveform(seed: number, points: number = 80): number[] {
  const result: number[] = [];
  let current = 0.5;
  for (let i = 0; i < points; i++) {
    const change = (Math.sin(i * 0.15 + seed) * 0.3) + (Math.cos(i * 0.4) * 0.1) + (Math.random() * 0.1 - 0.05);
    current = Math.max(0.1, Math.min(1.0, current + change * 0.5));
    result.push(parseFloat(current.toFixed(2)));
  }
  return result;
}

export const PRESET_LIBRARY: AudioTrackItem[] = [
  {
    id: 'music-1',
    name: 'Majapahit Dawn Overtones',
    type: 'music',
    duration: 180,
    waveform: generateWaveform(1, 100),
    genre: 'Gamelan Synth Ambient',
    mood: 'Cinematic Cinematic',
    tags: ['tradisional', 'mystical', 'sunrise', 'epic'],
    isFavorite: true,
    createdAt: '22-06-2026 08:30',
    fileSizeMB: 8.24
  },
  {
    id: 'music-2',
    name: 'Sundaland Cyber Beat',
    type: 'music',
    duration: 135,
    waveform: generateWaveform(2, 100),
    genre: 'Suling Synthwave',
    mood: 'Energetik',
    tags: ['cyberpunk', 'bamboo-flute', 'futuristic', 'hype'],
    isFavorite: false,
    createdAt: '22-06-2026 09:12',
    fileSizeMB: 6.18
  },
  {
    id: 'music-3',
    name: 'Tropical Forest Monsoon',
    type: 'music',
    duration: 240,
    waveform: generateWaveform(3, 100),
    genre: 'Ethnic Lo-Fi Orchestral',
    mood: 'Rileks',
    tags: ['nature', 'chillout', 'orchestral', 'rain'],
    isFavorite: true,
    createdAt: '21-06-2026 14:00',
    fileSizeMB: 11.0
  },
  {
    id: 'voice-1',
    name: 'Narator Budi (Javanese Baritone) - Sinopsis Majapahit',
    type: 'voice',
    duration: 45,
    waveform: generateWaveform(4, 100),
    language: 'id',
    speaker: 'Budi (Javanese Baritone)',
    tags: ['narration', 'formal', 'deep', 'indonesian'],
    isFavorite: true,
    createdAt: '22-06-2026 10:05',
    fileSizeMB: 2.15
  },
  {
    id: 'voice-2',
    name: 'Drupadi (Sundanese Alto) - Puisi Kidung Fajar',
    type: 'voice',
    duration: 62,
    waveform: generateWaveform(5, 100),
    language: 'id',
    speaker: 'Drupadi (Sundanese Alto)',
    tags: ['poetry', 'soft', 'narrative'],
    isFavorite: false,
    createdAt: '22-06-2026 11:20',
    fileSizeMB: 2.9
  },
  {
    id: 'sfx-1',
    name: 'Thunderbolt of Borobudur Storm',
    type: 'sfx',
    duration: 12,
    waveform: generateWaveform(6, 120),
    tags: ['cinematic', 'storm', 'explosion', 'epic'],
    isFavorite: false,
    createdAt: '22-06-2026 08:00',
    fileSizeMB: 0.58
  },
  {
    id: 'sfx-2',
    name: 'Sari Bamboo Windchimes',
    type: 'sfx',
    duration: 24,
    waveform: generateWaveform(7, 100),
    tags: ['nature', 'peaceful', 'chimes', 'background'],
    isFavorite: true,
    createdAt: '22-06-2026 08:15',
    fileSizeMB: 1.12
  },
  {
    id: 'sfx-3',
    name: 'Jakarta Metros Transit',
    type: 'sfx',
    duration: 35,
    waveform: generateWaveform(8, 100),
    tags: ['city', 'transit', 'subway', 'industrial'],
    isFavorite: false,
    createdAt: '20-06-2026 15:45',
    fileSizeMB: 1.65
  }
];

export class AIAudioService {
  private library: AudioTrackItem[] = [];
  private tasks: AudioProcessingTask[] = [];
  private timelineTracks: TimelineTrack[] = [];
  private markers: AudioMarker[] = [];

  private LIB_KEY = 'nv_audio_library';
  private TASKS_KEY = 'nv_audio_tasks';
  private TIMELINE_KEY = 'nv_audio_timeline';
  private MARKERS_KEY = 'nv_audio_markers';

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const libData = localStorage.getItem(this.LIB_KEY);
      if (libData) {
        this.library = JSON.parse(libData);
      } else {
        this.library = [...PRESET_LIBRARY];
        this.saveState();
      }

      const tasksData = localStorage.getItem(this.TASKS_KEY);
      if (tasksData) {
        this.tasks = JSON.parse(tasksData);
      } else {
        this.tasks = [
          {
            id: 'task-1',
            name: 'Synthesizing: Gamelan Lo-Fi Beat',
            type: 'music_gen',
            status: 'completed',
            progress: 100,
            startedAt: '22-06-2026 13:10',
            duration: 90,
            estimatedRemainingSec: 0
          },
          {
            id: 'task-2',
            name: 'AI Voice Clone: Adimove Custom Accent',
            type: 'voice_clone',
            status: 'processing',
            progress: 68,
            startedAt: '22-06-2026 13:42',
            duration: 30,
            estimatedRemainingSec: 12
          }
        ];
        this.saveState();
      }

      const mKey = localStorage.getItem(this.MARKERS_KEY);
      if (mKey) {
        this.markers = JSON.parse(mKey);
      } else {
        this.markers = [
          { id: 'mark-1', time: 5, label: 'Intro Build', color: '#10B981' },
          { id: 'mark-2', time: 24, label: 'Main Beat Drop', color: '#F59E0B' },
          { id: 'mark-3', time: 48, label: 'Voice Over Crossover', color: '#A855F7' }
        ];
        this.saveState();
      }

      const timelineData = localStorage.getItem(this.TIMELINE_KEY);
      if (timelineData) {
        this.timelineTracks = JSON.parse(timelineData);
      } else {
        this.timelineTracks = [
          {
            id: 'track-music',
            name: 'AI Music Track Focus',
            type: 'music',
            activeItem: { ...this.library[0], duration: 60 }, // truncate for timeline fit
            settings: {
              id: 'track-music-settings',
              volume: 85,
              muted: false,
              solo: false,
              trimStart: 0,
              trimEnd: 60,
              fadeIn: 2.5,
              fadeOut: 3.0,
              volumeAutomation: [
                { time: 0, vol: 0 },
                { time: 5, vol: 85 },
                { time: 45, vol: 85 },
                { time: 52, vol: 40 }, // ducking for speech
                { time: 60, vol: 0 }
              ]
            }
          },
          {
            id: 'track-voice',
            name: 'AI Voice/Dialog Output',
            type: 'voice',
            activeItem: { ...this.library[3], duration: 45 },
            settings: {
              id: 'track-voice-settings',
              volume: 100,
              muted: false,
              solo: false,
              trimStart: 0,
              trimEnd: 45,
              fadeIn: 0.5,
              fadeOut: 1.0,
              volumeAutomation: [
                { time: 0, vol: 0 },
                { time: 2, vol: 100 },
                { time: 40, vol: 100 },
                { time: 45, vol: 0 }
              ]
            }
          },
          {
            id: 'track-sfx',
            name: 'Sound FX / Atmosphere',
            type: 'sfx',
            activeItem: { ...this.library[5], duration: 12 },
            settings: {
              id: 'track-sfx-settings',
              volume: 70,
              muted: false,
              solo: false,
              trimStart: 0,
              trimEnd: 12,
              fadeIn: 1.0,
              fadeOut: 1.5,
              volumeAutomation: [
                { time: 0, vol: 0 },
                { time: 3, vol: 70 },
                { time: 9, vol: 70 },
                { time: 12, vol: 0 }
              ]
            }
          }
        ];
        this.saveState();
      }
    } catch (e) {
      console.error('Failed to load Audio State from LocalStorage', e);
    }
  }

  public saveState() {
    try {
      localStorage.setItem(this.LIB_KEY, JSON.stringify(this.library));
      localStorage.setItem(this.TASKS_KEY, JSON.stringify(this.tasks));
      localStorage.setItem(this.TIMELINE_KEY, JSON.stringify(this.timelineTracks));
      localStorage.setItem(this.MARKERS_KEY, JSON.stringify(this.markers));
    } catch (e) {
      console.error('Failed to save Audio State', e);
    }
  }

  // Library Queries
  public getLibrary(): AudioTrackItem[] {
    return this.library;
  }

  public addLibraryItem(item: AudioTrackItem) {
    this.library.unshift(item);
    this.saveState();
  }

  public deleteLibraryItem(id: string) {
    this.library = this.library.filter(i => i.id !== id);
    // Remove if on timeline
    this.timelineTracks.forEach(t => {
      if (t.activeItem?.id === id) {
        t.activeItem = null;
      }
    });
    this.saveState();
  }

  public toggleFavorite(id: string) {
    this.library = this.library.map(i => {
      if (i.id === id) {
        return { ...i, isFavorite: !i.isFavorite };
      }
      return i;
    });
    this.saveState();
  }

  // Queue Operations
  public getTasks(): AudioProcessingTask[] {
    return this.tasks;
  }

  public addTask(task: AudioProcessingTask) {
    this.tasks.unshift(task);
    this.saveState();
  }

  public updateTaskProgress(id: string, progress: number, status: AudioProcessingTask['status'] = 'processing') {
    this.tasks = this.tasks.map(t => {
      if (t.id === id) {
        return {
          ...t,
          progress,
          status,
          estimatedRemainingSec: status === 'processing' ? Math.max(0, Math.ceil(((100 - progress) / 10))) : 0
        };
      }
      return t;
    });
    this.saveState();
  }

  public clearTasks() {
    this.tasks = [];
    this.saveState();
  }

  // Timeline Controls
  public getTimelineTracks(): TimelineTrack[] {
    return this.timelineTracks;
  }

  public updateTimelineTrackItem(trackId: 'track-music' | 'track-voice' | 'track-sfx', item: AudioTrackItem | null) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        if (item) {
          return {
            ...t,
            activeItem: { ...item },
            settings: {
              ...t.settings,
              trimStart: 0,
              trimEnd: item.duration,
              volumeAutomation: [
                { time: 0, vol: 0 },
                { time: Math.min(2, item.duration * 0.1), vol: t.settings.volume },
                { time: item.duration * 0.9, vol: t.settings.volume },
                { time: item.duration, vol: 0 }
              ]
            }
          };
        } else {
          return {
            ...t,
            activeItem: null
          };
        }
      }
      return t;
    });
    this.saveState();
  }

  public updateTrackVolume(trackId: string, value: number) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, volume: value }
        };
      }
      return t;
    });
    this.saveState();
  }

  public toggleTrackMute(trackId: string) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, muted: !t.settings.muted }
        };
      }
      return t;
    });
    this.saveState();
  }

  public toggleTrackSolo(trackId: string) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, solo: !t.settings.solo }
        };
      }
      return t;
    });
    this.saveState();
  }

  public updateTrackTrim(trackId: string, start: number, end: number) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, trimStart: start, trimEnd: end }
        };
      }
      return t;
    });
    this.saveState();
  }

  public updateTrackFade(trackId: string, fadeIn: number, fadeOut: number) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, fadeIn, fadeOut }
        };
      }
      return t;
    });
    this.saveState();
  }

  public updateVolumeAutomation(trackId: string, envelope: { time: number; vol: number }[]) {
    this.timelineTracks = this.timelineTracks.map(t => {
      if (t.id === trackId) {
        return {
          ...t,
          settings: { ...t.settings, volumeAutomation: envelope }
        };
      }
      return t;
    });
    this.saveState();
  }

  // Markers operations
  public getMarkers(): AudioMarker[] {
    return this.markers;
  }

  public addMarker(marker: AudioMarker) {
    this.markers.push(marker);
    this.saveState();
  }

  public deleteMarker(id: string) {
    this.markers = this.markers.filter(m => m.id !== id);
    this.saveState();
  }

  // Calculate audio durations and space usage
  public getStorageUsageMB(): number {
    const musicSize = this.library.reduce((acc, curr) => acc + curr.fileSizeMB, 0);
    return parseFloat(musicSize.toFixed(2));
  }
}
