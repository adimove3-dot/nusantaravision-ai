export interface AIModel {
  id: string;
  name: string;
  provider: 'Gemini' | 'OpenAI' | 'Runway' | 'Grok' | 'Luma' | 'Kling';
  type: 'Video' | 'Image' | 'Audio';
  status: 'active' | 'maintenance' | 'offline';
  capabilities: string[];
}

export interface ProjectFolder {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface WorkspaceProject {
  id: string;
  name: string;
  folderId: string;
  description: string;
  createdAt: string;
  ratio: '16:9' | '9:16' | '1:1';
  fps: number;
}

export interface Keyframe {
  id: string;
  time: number; // in seconds
  value: number; // parameter value
  type: 'zoom' | 'pan' | 'rotation' | 'motion_intensity';
}

export interface TimelineTrack {
  id: string;
  name: string;
  type: 'video' | 'camera' | 'audio_music' | 'audio_voice';
  color: string;
  items: Array<{
    id: string;
    title: string;
    start: number; // in seconds
    duration: number; // in seconds
    sourceUrl?: string;
    keyframes?: Keyframe[];
  }>;
}

export interface StoryboardScene {
  id: string;
  index: number;
  title: string;
  prompt: string;
  negativePrompt?: string;
  imageStyle: string;
  duration: number; // in seconds
  imageUrl?: string;
  modelId: string;
  cameraMovement: string;
  position: { x: number; y: number }; // coordinate on infinite canvas
  status: 'draft' | 'rendered' | 'rendering' | 'failed';
}

export interface CameraPathNode {
  id: string;
  x: number; // canvas x or percent
  y: number; // canvas y or percent
  z: number; // depth/zoom
  pitch: number; // tilt
  yaw: number; // pan
  roll: number;
  tension: number; // tension for spline
}

export interface CameraPathPreset {
  id: string;
  name: string;
  description: string;
  category: 'Cinematik' | 'Klasik' | 'Action';
  nodes: CameraPathNode[];
}

export interface RenderTask {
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
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  status: 'success' | 'warning' | 'error';
  details: string;
}

export interface NodeStatus {
  id: string;
  name: string;
  region: string;
  load: number; // percentage
  vramTemp: number; // celsius
  status: 'healthy' | 'warning' | 'critical';
  gpuModel: string;
}
