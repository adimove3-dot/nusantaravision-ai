// NusantaraVision AI — Phase 12.3 Advanced AI Asset Manager & Media Library Backend Services

export type AssetType = 
  | 'Image' 
  | 'Video' 
  | 'Audio' 
  | 'Voice' 
  | 'Music' 
  | 'Prompt File' 
  | 'Storyboard' 
  | 'AI Output' 
  | 'Project File';

export interface AssetVersion {
  id: string;
  versionNumber: number;
  modifiedAt: string;
  fileSize: string;
  resolution?: string;
  duration?: number;
  promptUsed?: string;
  aiProvider?: string;
  generationSettings?: Record<string, any>;
  comment: string;
}

export interface AIAsset {
  id: string;
  name: string;
  type: AssetType;
  folderId: string; // 'root' or specific subfolder ID
  fileSize: string; // e.g. "12.4 MB"
  fileSizeInBytes: number; // for exact storage calculation
  resolution?: string; // for video/images/storyboards
  duration?: number; // duration in seconds for videos/audio/music/voice
  createdAt: string;
  modifiedAt: string;
  isFavorite: boolean;
  isArchived: boolean;
  isDeleted: boolean; // items in Trash Bin
  tags: string[];
  thumbnailUrl?: string;
  downloadUrl?: string;

  // AI-Specific Metadata
  aiProvider?: string; // e.g., "Sora Pro v1", "Midjourney v6", "ElevenLabs Turbo"
  promptUsed?: string;
  generationSettings?: {
    aspectRatio?: '16:9' | '9:16' | '1:1' | '4:3';
    steps?: number;
    seed?: number;
    cfgScale?: number;
    sampler?: string;
    voiceMood?: string;
    musicTempo?: string;
    audioInstrument?: string;
    temperature?: number;
    [key: string]: any;
  };
  
  // Version History
  versions: AssetVersion[];
}

export interface MediaFolder {
  id: string;
  name: string;
  createdAt: string;
  isArchived: boolean;
  color?: string; // For customized folders preview
}

export interface StorageMetrics {
  totalCapacityGb: number;
  usedCapacityGb: number;
  cacheUsageGb: number;
  assetCount: number;
  projectCount: number;
  freeCapacityGb: number;
}

export interface SystemSnapshot {
  id: string;
  name: string;
  timestamp: string;
  assetCountSnapshot: number;
  snapshotComment: string;
  assetsData: AIAsset[]; // Serialization of asset list state
}

// Preset Assets to bootstrap the workspace with pristine cinematic contents
const PRESET_ASSETS: AIAsset[] = [
  {
    id: 'asset-img-1',
    name: 'Candi_Borobudur_Matahari_Terbit.png',
    type: 'Image',
    folderId: 'folder-landscape',
    fileSize: '8.4 MB',
    fileSizeInBytes: 8.4 * 1024 * 1024,
    resolution: '3840 x 2160',
    createdAt: '2026-06-20 08:30',
    modifiedAt: '2026-06-20 08:30',
    isFavorite: true,
    isArchived: false,
    isDeleted: false,
    tags: ['Nusantara', 'Borobudur', 'Sunrise', 'Cinematic'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=300&auto=format&fit=crop',
    aiProvider: 'Midjourney v6.1',
    promptUsed: 'A highly detailed hyper-realistic drone shot of Candi Borobudur during a foggy magenta sunburst sunrise, warm volumetric lighting, unreal engine 5 style, ultra detailed landscape',
    generationSettings: {
      aspectRatio: '16:9',
      steps: 50,
      seed: 847291039,
      cfgScale: 7.5,
      sampler: 'Euler a'
    },
    versions: [
      {
        id: 'ver-img-1-1',
        versionNumber: 1,
        modifiedAt: '2026-06-20 08:30',
        fileSize: '8.4 MB',
        resolution: '3840 x 2160',
        promptUsed: 'A highly detailed hyper-realistic drone shot of Candi Borobudur during a foggy magenta sunburst sunrise, warm volumetric lighting, unreal engine 5 style, ultra detailed landscape',
        aiProvider: 'Midjourney v6.1',
        generationSettings: { aspectRatio: '16:9', steps: 50, seed: 847291039 },
        comment: 'Initial Master generation'
      }
    ]
  },
  {
    id: 'asset-vid-1',
    name: 'Jakarta_Cyberpunk_Futuristik_Traffic.mp4',
    type: 'Video',
    folderId: 'folder-videos',
    fileSize: '42.5 MB',
    fileSizeInBytes: 42.5 * 1024 * 1024,
    resolution: '1920 x 1080',
    duration: 15,
    createdAt: '2026-06-21 16:45',
    modifiedAt: '2026-06-21 19:12',
    isFavorite: true,
    isArchived: false,
    isDeleted: false,
    tags: ['Cyberpunk', 'Jakarta', 'Neon', 'Sora'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=300&auto=format&fit=crop',
    downloadUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-41584-large.mp4',
    aiProvider: 'OpenAI Sora v2.0',
    promptUsed: 'Cinematic tracking shot through the neon illuminated futuristic streets of Jakarta in the year 2077, holographic signs of Garuda flying in the rain, hyperrealistic traffic, reflections on wet streets',
    generationSettings: {
      aspectRatio: '16:9',
      steps: 30,
      seed: 994827103,
      cfgScale: 9.0,
      temperature: 0.7
    },
    versions: [
      {
        id: 'ver-vid-1-2',
        versionNumber: 2,
        modifiedAt: '2026-06-21 19:12',
        fileSize: '42.5 MB',
        resolution: '1920 x 1080',
        duration: 15,
        promptUsed: 'Cinematic tracking shot through the neon illuminated futuristic streets of Jakarta in the year 2077, holographic signs of Garuda flying in the rain, hyperrealistic traffic, reflections on wet streets',
        aiProvider: 'OpenAI Sora v2.0',
        generationSettings: { aspectRatio: '16:9', steps: 30 },
        comment: 'Upscaled using Scribe-Enhance Core node.'
      },
      {
        id: 'ver-vid-1-1',
        versionNumber: 1,
        modifiedAt: '2026-06-21 16:45',
        fileSize: '18.2 MB',
        resolution: '1280 x 720',
        duration: 15,
        promptUsed: 'Futuristic streets of Jakarta with neon lights and flying garuda, raining',
        aiProvider: 'OpenAI Sora v1.5',
        generationSettings: { aspectRatio: '16:9', steps: 20 },
        comment: 'Initial rough draft render.'
      }
    ]
  },
  {
    id: 'asset-aud-1',
    name: 'Suling_Modern_Techno_Ambient_Loop.wav',
    type: 'Music',
    folderId: 'folder-audio',
    fileSize: '15.1 MB',
    fileSizeInBytes: 15.1 * 1024 * 1024,
    duration: 180,
    createdAt: '2026-06-19 14:15',
    modifiedAt: '2026-06-19 14:15',
    isFavorite: false,
    isArchived: false,
    isDeleted: false,
    tags: ['Suling', 'Ambient', 'Techno', 'Indigenous'],
    downloadUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    aiProvider: 'Suno AI v4',
    promptUsed: 'A seamless hybrid techno beat featuring ancient bamboo flute flute (Suling Sunda) with energetic progressive hardware progressive house modular synth rhythms, mystical cyber forest vibe',
    generationSettings: {
      musicTempo: '124 BPM',
      audioInstrument: 'Suling & Modular Synth',
      cfgScale: 6.0
    },
    versions: [
      {
        id: 'ver-aud-1-1',
        versionNumber: 1,
        modifiedAt: '2026-06-19 14:15',
        fileSize: '15.1 MB',
        duration: 180,
        promptUsed: 'A seamless hybrid techno beat featuring ancient bamboo flute flute (Suling Sunda) with energetic progressive hardware progressive house modular synth rhythms, mystical cyber forest vibe',
        aiProvider: 'Suno AI v4',
        comment: 'Suno V4 original output container package'
      }
    ]
  },
  {
    id: 'asset-voice-1',
    name: 'VO_Narator_Kharismatik_Bahasa_Promo.mp3',
    type: 'Voice',
    folderId: 'folder-audio',
    fileSize: '2.4 MB',
    fileSizeInBytes: 2.4 * 1024 * 1024,
    duration: 45,
    createdAt: '2026-06-21 21:00',
    modifiedAt: '2026-06-21 21:05',
    isFavorite: false,
    isArchived: false,
    isDeleted: false,
    tags: ['Voice', 'Bahasa', 'Narration', 'Kharismatik'],
    aiProvider: 'ElevenLabs Reader Pro',
    promptUsed: 'Mari kita telusuri masa depan nusantara yang gemilang, di mana teknologi dan kearifan lokal bersatu padu membentuk peradaban baru.',
    generationSettings: {
      voiceMood: 'Deep Cinematic Heroic charisma',
      temperature: 0.4,
      cfgScale: 8.0
    },
    versions: [
      {
        id: 'ver-voice-1-2',
        versionNumber: 2,
        modifiedAt: '2026-06-21 21:05',
        fileSize: '2.4 MB',
        duration: 45,
        promptUsed: 'Mari kita telusuri masa depan nusantara yang gemilang, di mana teknologi dan kearifan lokal bersatu padu membentuk peradaban baru.',
        aiProvider: 'ElevenLabs Reader Pro',
        comment: 'Adjusted voice pitch to deep-heroic (-2 semitones)'
      },
      {
        id: 'ver-voice-1-1',
        versionNumber: 1,
        modifiedAt: '2026-06-21 21:00',
        fileSize: '2.4 MB',
        duration: 45,
        promptUsed: 'Mari kita telusuri masa depan nusantara yang gemilang...',
        aiProvider: 'ElevenLabs Reader Pro',
        comment: 'Raw generative voice synthesis'
      }
    ]
  },
  {
    id: 'asset-prompt-1',
    name: 'Prompt_Cinematic_Garuda_Reborn.json',
    type: 'Prompt File',
    folderId: 'folder-prompts',
    fileSize: '14 KB',
    fileSizeInBytes: 14 * 1024,
    createdAt: '2026-06-22 01:25',
    modifiedAt: '2026-06-22 01:25',
    isFavorite: false,
    isArchived: false,
    isDeleted: false,
    tags: ['Prompt', 'Gold', 'Hologram', 'Garuda'],
    aiProvider: 'Nusantara-Pro-GenX',
    promptUsed: 'Garuda robot mecha with glowing solar wings and elegant traditional golden carvings, flying dynamically above ancient ocean temple, cinematic sunrise, hyperrealistic details.',
    versions: [
      {
        id: 'ver-p-1',
        versionNumber: 1,
        modifiedAt: '2026-06-22 01:25',
        fileSize: '14 KB',
        promptUsed: 'Garuda mecha solar wings golden carvings temple cinematic sunrise',
        comment: 'First master structure parameters'
      }
    ]
  },
  {
    id: 'asset-story-1',
    name: 'Peta_Skenario_Iklan_Nusantara_2077_Bento.sb',
    type: 'Storyboard',
    folderId: 'folder-storyboards',
    fileSize: '1.2 MB',
    fileSizeInBytes: 1.2 * 1024 * 1024,
    resolution: '1440 x 900',
    createdAt: '2026-06-21 11:10',
    modifiedAt: '2026-06-22 03:00',
    isFavorite: false,
    isArchived: false,
    isDeleted: false,
    tags: ['Storyboard', 'Bento', 'Vandalist', 'Cyberpunk'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop',
    aiProvider: 'Luma Dream Machine v2',
    promptUsed: 'Sequence grids depicting futuristic Indonesian traditional dancers surrounded by cybernetic light trails in Jakarta central garden.',
    versions: [
      {
        id: 'ver-s-2',
        versionNumber: 2,
        modifiedAt: '2026-06-22 03:00',
        fileSize: '1.2 MB',
        comment: 'Modified sequence 3-4 transition curve speed.'
      },
      {
        id: 'ver-s-1',
        versionNumber: 1,
        modifiedAt: '2026-06-21 11:10',
        fileSize: '1.1 MB',
        comment: 'Ingested raw story sketchboards.'
      }
    ]
  }
];

const PRESET_FOLDERS: MediaFolder[] = [
  { id: 'folder-landscape', name: 'Landskap Nusantara AI', createdAt: '2026-06-20 08:00', isArchived: false, color: 'emerald' },
  { id: 'folder-videos', name: 'Cinematic Clip renders', createdAt: '2026-06-20 08:05', isArchived: false, color: 'blue' },
  { id: 'folder-audio', name: 'Audio & Voice Synthesizer', createdAt: '2026-06-20 08:10', isArchived: false, color: 'indigo' },
  { id: 'folder-prompts', name: 'Config & Master Prompts', createdAt: '2026-06-20 08:15', isArchived: false, color: 'amber' },
  { id: 'folder-storyboards', name: 'Scenario Storyboards', createdAt: '2026-06-20 08:20', isArchived: false, color: 'fuchsia' }
];

// Storage Engine
export class AssetRecoveryEngine {
  private STORAGE_KEY = 'nusantaravision_assets';
  private FOLDERS_KEY = 'nusantaravision_folders';
  private SNAPSHOT_KEY = 'nusantaravision_snapshots';

  public saveAssets(assets: AIAsset[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(assets));
  }

  public loadAssets(): AIAsset[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) {
      this.saveAssets(PRESET_ASSETS);
      return [...PRESET_ASSETS];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [...PRESET_ASSETS];
    }
  }

  public saveFolders(folders: MediaFolder[]) {
    localStorage.setItem(this.FOLDERS_KEY, JSON.stringify(folders));
  }

  public loadFolders(): MediaFolder[] {
    const data = localStorage.getItem(this.FOLDERS_KEY);
    if (!data) {
      this.saveFolders(PRESET_FOLDERS);
      return [...PRESET_FOLDERS];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [...PRESET_FOLDERS];
    }
  }

  public saveSnapshots(snapshots: SystemSnapshot[]) {
    localStorage.setItem(this.SNAPSHOT_KEY, JSON.stringify(snapshots));
  }

  public loadSnapshots(): SystemSnapshot[] {
    const data = localStorage.getItem(this.SNAPSHOT_KEY);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
}

// Full Core Asset Manager API Interface Service
export class AIAssetService {
  private assets: AIAsset[] = [];
  private folders: MediaFolder[] = [];
  private snapshots: SystemSnapshot[] = [];
  private recovery = new AssetRecoveryEngine();

  constructor() {
    this.assets = this.recovery.loadAssets();
    this.folders = this.recovery.loadFolders();
    this.snapshots = this.recovery.loadSnapshots();
  }

  public getAssets(): AIAsset[] {
    return this.assets.filter(a => !a.isDeleted);
  }

  public getDeletedAssets(): AIAsset[] {
    return this.assets.filter(a => a.isDeleted);
  }

  public getAllRawAssets(): AIAsset[] {
    return this.assets;
  }

  public getFolders(): MediaFolder[] {
    return this.folders;
  }

  public getSnapshots(): SystemSnapshot[] {
    return this.snapshots;
  }

  public refresh() {
    this.assets = this.recovery.loadAssets();
    this.folders = this.recovery.loadFolders();
    this.snapshots = this.recovery.loadSnapshots();
  }

  private persist() {
    this.recovery.saveAssets(this.assets);
    this.recovery.saveFolders(this.folders);
    this.recovery.saveSnapshots(this.snapshots);
  }

  // --- folder operations ---
  public createFolder(name: string, color: string = 'emerald'): MediaFolder {
    const newFolder: MediaFolder = {
      id: `folder-${Date.now()}`,
      name,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isArchived: false,
      color
    };
    this.folders.push(newFolder);
    this.persist();
    return newFolder;
  }

  public renameFolder(id: string, newName: string) {
    this.folders = this.folders.map(f => f.id === id ? { ...f, name: newName } : f);
    this.persist();
  }

  public archiveFolder(id: string, isArchived: boolean = true) {
    this.folders = this.folders.map(f => f.id === id ? { ...f, isArchived } : f);
    this.persist();
  }

  public deleteFolder(id: string) {
    // Delete folder moves children back to parent root sandbox
    this.folders = this.folders.filter(f => f.id !== id);
    this.assets = this.assets.map(a => a.folderId === id ? { ...a, folderId: 'root' } : a);
    this.persist();
  }

  // --- asset operations ---
  public addAsset(asset: Omit<AIAsset, 'id' | 'createdAt' | 'modifiedAt' | 'versions' | 'isFavorite' | 'isArchived' | 'isDeleted'>): AIAsset {
    const sizeBytes = asset.fileSizeInBytes || 1.5 * 1024 * 1024;
    const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newAsset: AIAsset = {
      ...asset,
      id: `asset-${Date.now()}`,
      createdAt: formattedDate,
      modifiedAt: formattedDate,
      isFavorite: false,
      isArchived: false,
      isDeleted: false,
      fileSizeInBytes: sizeBytes,
      versions: [
        {
          id: `v-init-${Date.now()}`,
          versionNumber: 1,
          modifiedAt: formattedDate,
          fileSize: asset.fileSize,
          resolution: asset.resolution,
          duration: asset.duration,
          promptUsed: asset.promptUsed,
          aiProvider: asset.aiProvider,
          generationSettings: asset.generationSettings,
          comment: 'Initial master uploaded/generated'
        }
      ]
    };

    this.assets.push(newAsset);
    this.persist();
    return newAsset;
  }

  public updateAsset(id: string, updates: Partial<AIAsset>) {
    this.assets = this.assets.map(a => {
      if (a.id === id) {
        return {
          ...a,
          ...updates,
          modifiedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
      }
      return a;
    });
    this.persist();
  }

  public toggleFavorite(id: string) {
    this.assets = this.assets.map(a => a.id === id ? { ...a, isFavorite: !a.isFavorite } : a);
    this.persist();
  }

  public toggleArchived(id: string) {
    this.assets = this.assets.map(a => a.id === id ? { ...a, isArchived: !a.isArchived } : a);
    this.persist();
  }

  public moveAsset(id: string, targetFolderId: string) {
    this.assets = this.assets.map(a => a.id === id ? { ...a, folderId: targetFolderId } : a);
    this.persist();
  }

  public duplicateAsset(id: string): AIAsset | null {
    const target = this.assets.find(a => a.id === id);
    if (!target) return null;

    const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const copy: AIAsset = {
      ...target,
      id: `asset-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: target.name.includes('.') 
        ? target.name.replace(/\.([^.]+)$/, '_Salinan.$1') 
        : `${target.name}_Salinan`,
      createdAt: formattedDate,
      modifiedAt: formattedDate,
      isFavorite: false,
      // Fresh copy versions stack representing duplicate log
      versions: [
        {
          id: `v-dup-${Date.now()}`,
          versionNumber: 1,
          modifiedAt: formattedDate,
          fileSize: target.fileSize,
          resolution: target.resolution,
          duration: target.duration,
          promptUsed: target.promptUsed,
          aiProvider: target.aiProvider,
          comment: `Duplicated copies branch from ${target.name}`
        }
      ]
    };

    this.assets.push(copy);
    this.persist();
    return copy;
  }

  public moveToTrash(id: string) {
    this.assets = this.assets.map(a => a.id === id ? { ...a, isDeleted: true } : a);
    this.persist();
  }

  public restoreDeletedAsset(id: string) {
    this.assets = this.assets.map(a => a.id === id ? { ...a, isDeleted: false } : a);
    this.persist();
  }

  public deletePermanently(id: string) {
    this.assets = this.assets.filter(a => a.id !== id);
    this.persist();
  }

  // --- VERSION CONTROL CORE ---
  public commitNewVersion(assetId: string, versionData: {
    fileSize: string;
    fileSizeInBytes: number;
    resolution?: string;
    duration?: number;
    promptUsed?: string;
    aiProvider?: string;
    generationSettings?: Record<string, any>;
    comment: string;
  }) {
    this.assets = this.assets.map(a => {
      if (a.id === assetId) {
        const nextVerNum = a.versions.length > 0 ? Math.max(...a.versions.map(v => v.versionNumber)) + 1 : 1;
        const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
        
        const newVer: AssetVersion = {
          id: `ver-${assetId}-${nextVerNum}-${Date.now()}`,
          versionNumber: nextVerNum,
          modifiedAt: formattedDate,
          fileSize: versionData.fileSize,
          resolution: versionData.resolution,
          duration: versionData.duration,
          promptUsed: versionData.promptUsed,
          aiProvider: versionData.aiProvider,
          generationSettings: versionData.generationSettings,
          comment: versionData.comment
        };

        return {
          ...a,
          fileSize: versionData.fileSize,
          fileSizeInBytes: versionData.fileSizeInBytes,
          resolution: versionData.resolution || a.resolution,
          duration: versionData.duration !== undefined ? versionData.duration : a.duration,
          promptUsed: versionData.promptUsed || a.promptUsed,
          aiProvider: versionData.aiProvider || a.aiProvider,
          generationSettings: {
            ...a.generationSettings,
            ...versionData.generationSettings
          },
          modifiedAt: formattedDate,
          versions: [newVer, ...a.versions]
        };
      }
      return a;
    });
    this.persist();
  }

  public restoreSpecificVersion(assetId: string, versionId: string) {
    this.assets = this.assets.map(a => {
      if (a.id === assetId) {
        const targetVerStr = a.versions.find(v => v.id === versionId);
        if (!targetVerStr) return a;

        const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
        return {
          ...a,
          fileSize: targetVerStr.fileSize,
          resolution: targetVerStr.resolution || a.resolution,
          duration: targetVerStr.duration !== undefined ? targetVerStr.duration : a.duration,
          promptUsed: targetVerStr.promptUsed || a.promptUsed,
          aiProvider: targetVerStr.aiProvider || a.aiProvider,
          generationSettings: {
            ...a.generationSettings,
            ...targetVerStr.generationSettings
          },
          modifiedAt: formattedDate,
          // We keep versions chain unbroken, just notify current pointer has restored this!
          versions: [
            {
              id: `ver-restored-${Date.now()}`,
              versionNumber: a.versions.length > 0 ? Math.max(...a.versions.map(v => v.versionNumber)) + 1 : 1,
              modifiedAt: formattedDate,
              fileSize: targetVerStr.fileSize,
              resolution: targetVerStr.resolution,
              duration: targetVerStr.duration,
              promptUsed: targetVerStr.promptUsed,
              aiProvider: targetVerStr.aiProvider,
              comment: `Restored back to Version ${targetVerStr.versionNumber}`
            },
            ...a.versions
          ]
        };
      }
      return a;
    });
    this.persist();
  }

  // --- SNAPSHOT MANAGER ---
  public createSnapshot(name: string, comment: string): SystemSnapshot {
    const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const currentUnDeleted = this.assets.filter(a => !a.isDeleted);
    
    // Stringify deep copy
    const snapshotObj: SystemSnapshot = {
      id: `snap-${Date.now()}`,
      name,
      timestamp: formattedDate,
      assetCountSnapshot: currentUnDeleted.length,
      snapshotComment: comment,
      assetsData: JSON.parse(JSON.stringify(this.assets))
    };

    this.snapshots = [snapshotObj, ...this.snapshots];
    this.persist();
    return snapshotObj;
  }

  public restoreSnapshot(snapshotId: string): boolean {
    const targetSnap = this.snapshots.find(s => s.id === snapshotId);
    if (!targetSnap) return false;

    // Restore assets index fully to snapshot state
    this.assets = JSON.parse(JSON.stringify(targetSnap.assetsData));
    this.persist();
    return true;
  }

  public deleteSnapshot(snapshotId: string) {
    this.snapshots = this.snapshots.filter(s => s.id !== snapshotId);
    this.persist();
  }

  // --- EXPORT CENTER SIMULATOR ---
  public prepareExportPackage(assetId: string, targetFormat: string): {
    success: boolean;
    downloadUrl: string;
    packageName: string;
    fileSize: string;
    jsonMetadata: string;
  } {
    const asset = this.assets.find(a => a.id === assetId);
    if (!asset) {
      return {
        success: false,
        downloadUrl: '',
        packageName: '',
        fileSize: '0 KB',
        jsonMetadata: ''
      };
    }

    const packageBaseName = asset.name.includes('.') 
      ? asset.name.substring(0, asset.name.lastIndexOf('.')) 
      : asset.name;

    const exportExt = targetFormat.toLowerCase();
    const resultPackageName = `${packageBaseName}_NusantaraCompiled.${exportExt}`;

    // Generate accurate formatted metadata serialization
    const metadataStruct = {
      export_version: 'Phase 12.3 Package',
      timestamp: new Date().toISOString(),
      original_asset_name: asset.name,
      compilation_target: targetFormat,
      metadata: {
        id: asset.id,
        type: asset.type,
        file_size: asset.fileSize,
        resolution: asset.resolution || 'N/A',
        duration_seconds: asset.duration || 0,
        creation_node: asset.aiProvider || 'Nusantara AI Internal',
        interactive_prompt: asset.promptUsed || 'No user parameters ingested',
        raw_settings: asset.generationSettings || {}
      },
      security_certification: {
        secure_sandbox_verified: 'TRUE',
        integrity_hash: `NV_HASH_${Math.floor(Math.random() * 90000000 + 10000000)}`
      }
    };

    return {
      success: true,
      downloadUrl: asset.downloadUrl || 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-41584-large.mp4',
      packageName: resultPackageName,
      fileSize: asset.fileSize,
      jsonMetadata: JSON.stringify(metadataStruct, null, 2)
    };
  }

  // --- STORAGE DASHBOARD METRICS ---
  public getStorageMetrics(): StorageMetrics {
    const activeAssets = this.getAssets();
    
    // Compute total summation size of all active files
    const calculatedBytes = activeAssets.reduce((sum, a) => sum + (a.fileSizeInBytes || 0), 0);
    const baseUsedGb = parseFloat((calculatedBytes / (1024 * 1024 * 1024)).toFixed(3));
    
    // Add baseline overheads (presets and local databases weight)
    const usedCapacityGb = parseFloat((24.5 + baseUsedGb).toFixed(2));
    const totalCapacityGb = 250;
    const cacheUsageGb = 12.8;
    const projectCount = 8;
    const assetCount = activeAssets.length;
    const freeCapacityGb = parseFloat((totalCapacityGb - usedCapacityGb).toFixed(2));

    return {
      totalCapacityGb,
      usedCapacityGb,
      cacheUsageGb,
      assetCount,
      projectCount,
      freeCapacityGb
    };
  }
}
