import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Video as VideoIcon, 
  Image as ImageIcon,
  Play,
  Pause,
  Sliders,
  Maximize2,
  Minimize2,
  Trash2,
  Download,
  Search,
  Grid,
  List,
  Star,
  RefreshCw,
  X,
  FileJson,
  FolderArchive,
  Layers,
  Zap,
  HelpCircle,
  Eye,
  SlidersHorizontal,
  Info,
  Clock,
  Settings,
  Tv,
  Film,
  Compass,
  VolumeX,
  Volume2,
  Camera,
  Check,
  ChevronRight,
  Plus,
  ArrowRightLeft,
  ArrowRight,
  Wand2,
  Move,
  History,
  Workflow
} from 'lucide-react';
import JSZip from 'jszip';
import { hasActiveApiKey } from '../utils/aiProviders';
import { 
  VIDEO_PROVIDERS, 
  VideoProviderId, 
  VideoMode, 
  VideoClip, 
  VideoGenerationTask, 
  VideoBackendController 
} from '../services/videoBackend';

export default function AIVideoStudio() {
  const [apiKeyExists, setApiKeyExists] = useState(hasActiveApiKey());

  useEffect(() => {
    const handleUpdate = () => {
      setApiKeyExists(hasActiveApiKey());
    };
    window.addEventListener('nv_ai_providers_updated', handleUpdate);
    return () => {
      window.removeEventListener('nv_ai_providers_updated', handleUpdate);
    };
  }, []);

  const controllerRef = useRef(new VideoBackendController());
  const [clips, setClips] = useState<VideoClip[]>([]);
  const [tasks, setTasks] = useState<VideoGenerationTask[]>([]);
  
  // UI Panel selections
  const [activeMode, setActiveMode] = useState<VideoMode>('Text-to-Video');
  const [selectedProvider, setSelectedProvider] = useState<VideoProviderId>('google_veo');
  
  // Text Prompts
  const [promptValue, setPromptValue] = useState<string>('');
  const [negativePromptValue, setNegativePromptValue] = useState<string>('');
  
  // Prompt Builder variables
  const [cameraMovement, setCameraMovement] = useState<string>('Pan Right Zoom In');
  const [cameraLens, setCameraLens] = useState<string>('35mm Anamorphic');
  const [characterMotion, setCharacterMotion] = useState<string>('Ambient Slow Motion');
  const [effects, setEffects] = useState<string>('Atmospheric Dust Sprites');
  const [lighting, setLighting] = useState<string>('Golden Hour Backlighting');
  const [weather, setWeather] = useState<string>('Misty Sunrise');
  const [duration, setDuration] = useState<number>(5); // 5s, 10s, 15s
  const [fps, setFps] = useState<number>(30); // 24, 30, 60
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [resolution, setResolution] = useState<string>('1080p');

  // Video State Playback Controls
  const [selectedClip, setSelectedClip] = useState<VideoClip | null>(null);
  const videoPlayerRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(5);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Before / After Swipe Wipe State
  const [showComparison, setShowComparison] = useState<boolean>(false);
  const [comparisonSliderPos, setComparisonSliderPos] = useState<number>(50); // percentage split
  const comparisonContainerRef = useRef<HTMLDivElement | null>(null);

  // Timeline and Multi-Scene Sequencer State
  const [timelineTracks, setTimelineTracks] = useState<Array<{ id: string; title: string; clipId: string; start: number; duration: number; transition: 'Fade' | 'Cross-Zoom' | 'Glitch' | 'Wipe' }>>([
    { id: 'sc-1', title: 'Borobudur Sunrise Scene', clipId: 'clip-1', start: 0, duration: 5, transition: 'Fade' },
    { id: 'sc-2', title: 'Batavia Rain Core', clipId: 'clip-2', start: 5, duration: 10, transition: 'Glitch' }
  ]);
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState<number>(0);
  const [timelinePlayhead, setTimelinePlayhead] = useState<number>(0);
  const [isTimelinePlaying, setIsTimelinePlaying] = useState<boolean>(false);

  // Gallery view and searches
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterMode, setFilterMode] = useState<string>('All');
  const [viewStyle, setViewStyle] = useState<'grid' | 'list'>('grid');

  // Telemetry Monitor Metrics
  const [vramReserve, setVramReserve] = useState<number>(14.2);
  const [renderLoad, setRenderLoad] = useState<number>(42);
  const [renderingNodesCount, setRenderingNodesCount] = useState<number>(8);

  // Load backend content on mount
  useEffect(() => {
    setClips(controllerRef.current.getClips());
    // Select first clip by default if any exists
    const history = controllerRef.current.getClips();
    if (history.length > 0) {
      setSelectedClip(history[0]);
    }
  }, []);

  // Sync Video Duration
  useEffect(() => {
    if (selectedClip) {
      setDurationSec(selectedClip.duration);
      setCurrentTime(0);
      setIsPlaying(false);
      if (videoPlayerRef.current) {
        videoPlayerRef.current.src = selectedClip.videoUrl;
        videoPlayerRef.current.load();
      }
    }
  }, [selectedClip]);

  // Video Time update listener
  useEffect(() => {
    const el = videoPlayerRef.current;
    if (!el) return;

    const handleTimeUpdate = () => {
      setCurrentTime(el.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDurationSec(el.duration || selectedClip?.duration || 5);
    };

    el.addEventListener('timeupdate', handleTimeUpdate);
    el.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      el.removeEventListener('timeupdate', handleTimeUpdate);
      el.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [selectedClip]);

  // Simulated live update for background nodes
  useEffect(() => {
    const handle = setInterval(() => {
      setVramReserve(v => {
        const delta = (Math.random() - 0.5) * 0.3;
        return Math.max(10.2, Math.min(15.8, parseFloat((v + delta).toFixed(2))));
      });
      setRenderLoad(rl => {
        const delta = Math.round((Math.random() - 0.5) * 8);
        return Math.max(25, Math.min(85, rl + delta));
      });
    }, 5000);
    return () => clearInterval(handle);
  }, []);

  // Main task scheduler loop tick
  useEffect(() => {
    const timer = setInterval(() => {
      if (tasks.length > 0) {
        const updated = controllerRef.current.tickTasks(tasks, (newClip) => {
          // Triggered on individual task completion
          setClips(controllerRef.current.getClips());
          setSelectedClip(newClip);
        });
        setTasks(updated);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [tasks]);

  // Command handlers
  const handleTogglePlay = () => {
    const el = videoPlayerRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (videoPlayerRef.current) {
      videoPlayerRef.current.currentTime = val;
    }
  };

  const handleDownloadClip = (clip: VideoClip, format: string) => {
    // Simply download the asset file
    const anchor = document.createElement('a');
    anchor.href = clip.videoUrl;
    anchor.target = '_blank';
    anchor.download = `NusantaraVision_${clip.id}_rendered.${format.toLowerCase()}`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleExportMetadata = (clip: VideoClip) => {
    const metadata = {
      applet: "NusantaraVision AI Workspace Console",
      release: "12.1 - AI Video Studio",
      clipInfo: {
        id: clip.id,
        title: clip.title,
        prompt: clip.prompt,
        negativePrompt: clip.negativePrompt,
        provider: clip.provider,
        mode: clip.mode,
        cameraSettings: {
          movement: clip.cameraMovement,
          lensStyle: clip.cameraLens,
          focusDepth: "Auto"
        },
        characterVibe: clip.characterMotion,
        effectsApplied: clip.effects,
        lightingSetup: clip.lighting,
        weatherState: clip.weather,
        durationSeconds: clip.duration,
        fpsSelected: clip.fps,
        aspectRatio: clip.aspectRatio,
        targetResolution: clip.resolution,
        compilingMeta: {
          packageSize: clip.fileSize,
          createdTimestamp: clip.createdAt,
          engineNode: "A100-NVLINK-Cluster"
        }
      }
    };

    const blob = new Blob([JSON.stringify(metadata, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NusantaraVision_ClipMeta_${clip.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBatchExportZip = async () => {
    const zip = new JSZip();
    const activeHistory = getFilteredHistory();
    if (activeHistory.length === 0) return;

    const folder = zip.folder("NusantaraVision_Batch_Videos");
    
    // Fetch and copy each mock file into the zip
    const promises = activeHistory.map(async (clip, idx) => {
      try {
        const rep = await fetch(clip.videoUrl);
        const data = await rep.blob();
        folder?.file(`NusantaraVideo_Clip_${idx+1}_${clip.id}.mp4`, data);
      } catch (e) {
        // Fallback placeholder string inside zip
        folder?.file(`Video_${clip.id}_ReadError.txt`, `Source stream: ${clip.videoUrl}`);
      }
    });

    await Promise.all(promises);

    // Save metadata manifest
    const manifest = activeHistory.map(c => ({
      id: c.id,
      title: c.title,
      prompt: c.prompt,
      provider: c.provider,
      mode: c.mode,
      duration: c.duration,
      fps: c.fps,
      resolution: c.resolution
    }));
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));

    const content = await zip.generateAsync({ type: "blob" });
    const downloadUrl = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = "NusantaraVision_VideoBundle_Export.zip";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(downloadUrl);
  };

  // Submit new Video job
  const handleGenerateVideo = () => {
    if (!promptValue.trim()) return;

    // Call Video Generation Manager
    const newTask = controllerRef.current.submitTask({
      prompt: promptValue,
      negativePrompt: negativePromptValue || 'oversaturated, blurry, bad anatomy, shaky, low resolution text',
      providerId: selectedProvider,
      mode: activeMode,
      cameraMovement: cameraMovement,
      cameraLens: cameraLens,
      characterMotion: characterMotion,
      effects: effects,
      lighting: lighting,
      weather: weather,
      duration: duration,
      fps: fps,
      aspectRatio: aspectRatio,
      resolution: resolution
    });

    setTasks(prev => [...prev, newTask]);
    // Clear field
    setPromptValue('');
  };

  // Timeline Action Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnTimeline = (e: React.DragEvent, trackId: string) => {
    e.preventDefault();
    const clipId = e.dataTransfer.getData('text/plain');
    if (!clipId) return;

    const matchedClip = clips.find(c => c.id === clipId);
    if (!matchedClip) return;

    // Append to timeline tracks
    const startOffset = timelineTracks.reduce((acc, t) => acc + t.duration, 0);
    const newTrack = {
      id: `sc-${Date.now()}`,
      title: matchedClip.title,
      clipId: matchedClip.id,
      start: startOffset,
      duration: matchedClip.duration,
      transition: 'Fade' as const
    };

    setTimelineTracks(prev => [...prev, newTrack]);
  };

  const handleRemoveTrack = (id: string) => {
    setTimelineTracks(prev => prev.filter(t => t.id !== id));
  };

  const handleUpdateDuration = (id: string, newSec: number) => {
    setTimelineTracks(prev => prev.map(t => t.id === id ? { ...t, duration: Math.max(1, newSec) } : t));
  };

  const handleUpdateTransition = (id: string, transition: 'Fade' | 'Cross-Zoom' | 'Glitch' | 'Wipe') => {
    setTimelineTracks(prev => prev.map(t => t.id === id ? { ...t, transition: transition } : t));
  };

  // Filter gallery list
  const getFilteredHistory = () => {
    return clips.filter(c => {
      const matchSearch = c.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchMode = filterMode === 'All' ? true : c.mode === filterMode;
      return matchSearch && matchMode;
    });
  };

  const getActiveTimelineTrackClip = () => {
    const activeNode = timelineTracks[selectedTimelineIndex];
    if (activeNode) {
      return clips.find(c => c.id === activeNode.clipId);
    }
    return null;
  };

  const handleAddPresetPrompt = (text: string, style: string) => {
    setPromptValue(text);
    if (style) {
      setEffects(style);
    }
  };

  // Compare Image swipe tracking Mouse movements
  const handleComparisonMouseMove = (e: React.MouseEvent) => {
    if (!comparisonContainerRef.current) return;
    const rect = comparisonContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setComparisonSliderPos(pos);
  };

  const handleCancelTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleRetryTask = (task: VideoGenerationTask) => {
    // Re-submit
    const newTask = controllerRef.current.submitTask({
      ...task,
      providerId: task.provider
    });
    setTasks(prev => [...prev.filter(t => t.id !== task.id), newTask]);
  };

  const activeTimelineClip = getActiveTimelineTrackClip();
  const sortedClips = getFilteredHistory();

  return (
    <div className="flex flex-col gap-6" id="ai-video-studio-workspace font-sans">
      
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 font-mono text-[9.5px] font-bold rounded-md uppercase tracking-wider">PHASE 12.1 EXPANSION</span>
            <h2 className="text-md font-bold text-slate-100 tracking-wider font-sans select-none flex items-center gap-1.5 uppercase">
              <VideoIcon className="w-5 h-5 text-emerald-400 animate-pulse" /> AI Video Studio Engine
            </h2>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Multi-modal neural cinematic platform offering multi-scene sequencing, real-time scrubbing, and synchronized transitions.</p>
        </div>

        {/* Dynamic Telemetry HUD wrapper */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[8.5px] uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> AI Cluster Nodes
            </div>
            <div className="text-emerald-400 font-bold">{renderingNodesCount} Cores Online</div>
          </div>
          
          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[8.5px] uppercase tracking-widest">Compute Load</div>
            <div className="text-cyan-400 font-bold">{renderLoad}% Capacity</div>
          </div>

          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[8.5px] uppercase tracking-widest">NV-Link VRAM</div>
            <div className="text-fuchsia-400 font-bold">{vramReserve} GB Reserved</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Dashboard Panel Controls (5 columns span) */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          
          {/* Generation Modality selectors */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Generative Modalities</span>
              <span className="text-[9px] text-emerald-400 font-mono">Real-time switching</span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 xl:grid-cols-4 gap-1 p-1 bg-slate-950/70 border border-slate-850 rounded-xl">
              {[
                'Text-to-Video', 'Image-to-Video', 'Video-to-Video', 
                'Extend Video', 'Loop Video', 'Frame Interpolation', 'Video Upscaling'
              ].map((mode) => {
                const isAct = activeMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => setActiveMode(mode as any)}
                    className={`py-2 px-1 rounded-lg text-center text-[9.5px] font-bold transition-all cursor-pointer ${
                      isAct
                        ? 'bg-gradient-to-tr from-emerald-500/15 to-cyan-500/15 border border-emerald-500/30 text-emerald-405'
                        : 'border border-transparent text-slate-550 hover:text-slate-300 hover:bg-slate-900/50'
                    }`}
                  >
                    {mode.replace(' Video', '')}
                  </button>
                );
              })}
            </div>

            {/* AI Providers Router badge selector */}
            <div className="flex flex-col gap-1.5 mt-1 border-t border-slate-850/70 pt-3">
              <span className="text-[9.5px] font-mono text-slate-450 uppercase tracking-widest flex items-center gap-1">
                <Workflow className="w-3.5 h-3.5 text-cyan-400" /> Choose Neural AI Video Provider
              </span>

              <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-2 gap-1.5 mt-1">
                {VIDEO_PROVIDERS.map((prov) => {
                  const isS = selectedProvider === prov.id;
                  return (
                    <button
                      key={prov.id}
                      onClick={() => setSelectedProvider(prov.id)}
                      className={`flex flex-col items-start p-2 rounded-xl text-left border transition-all cursor-pointer ${
                        isS 
                          ? 'bg-slate-950/80 border-emerald-500/40 shadow-md ring-1 ring-emerald-500/10' 
                          : 'border-slate-850 hover:border-slate-800 bg-slate-950/20 hover:bg-slate-950/50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${isS ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`}></span>
                        <span className="text-[10.5px] font-bold text-slate-200">{prov.name}</span>
                      </div>
                      <span className="text-[8px] text-slate-500 mt-1 leading-snug truncate max-w-full">
                        {prov.uniquecapability}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Parameters Prompt Builder */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4 shadow-xl">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-850 pb-2">
              Prompt Builder & Scene Variables
            </span>

            {/* Horizontal parameters select box matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[10.5px]">
              
              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Camera Movement</span>
                <select 
                  value={cameraMovement}
                  onChange={(e) => setCameraMovement(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>Pan Right Zoom In</option>
                  <option>360 Orbit Steady</option>
                  <option>Slow Drone Descending</option>
                  <option>Dolly Zoom Vertigo Vertigo</option>
                  <option>Whip Pan Transition Track</option>
                  <option>Handheld Cinematic Wobble</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Camera Lens Style</span>
                <select 
                  value={cameraLens}
                  onChange={(e) => setCameraLens(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>35mm Anamorphic</option>
                  <option>85mm Portrait Bokeh</option>
                  <option>16mm Vintage Bolex</option>
                  <option>Snyder Macro 2.0x</option>
                  <option>Wide Angle GoPro 4K</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Character Motion Vibe</span>
                <select 
                  value={characterMotion}
                  onChange={(e) => setCharacterMotion(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>Ambient Slow Motion</option>
                  <option>Rapid Action Dodge Chase</option>
                  <option>Frozen Time Matrix Slash</option>
                  <option>Natural Walk Gait Simulation</option>
                  <option>Epic Fight choreography movement</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Environmental Effects</span>
                <select 
                  value={effects}
                  onChange={(e) => setEffects(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option>Atmospheric Dust Sprites</option>
                  <option>Neon Glare Reflections</option>
                  <option>Pulsing Fire Embers</option>
                  <option>Subsurface Volumetric Fog</option>
                  <option>Toxic Green Ash Particles</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Lighting Architecture</span>
                <select 
                  value={lighting}
                  onChange={(e) => setLighting(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none"
                >
                  <option>Golden Hour Backlighting</option>
                  <option>Studio Ring Contrast High-Key</option>
                  <option>Low Key Cyan Neon Shadows</option>
                  <option>Dramatic Sunset Rim Light</option>
                  <option>Moody Volumetric Sunbeams</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-wider text-[9px]">Atmospheric Weather</span>
                <select 
                  value={weather}
                  onChange={(e) => setWeather(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-slate-200 text-xs focus:outline-none"
                >
                  <option>Misty Sunrise</option>
                  <option>Cyber Heavy Acid Drizzle</option>
                  <option>Toxic Dust Typhoon</option>
                  <option>Pristine Clear Sky Sunshine</option>
                  <option>Deep Overcast Moody Shadows</option>
                </select>
              </div>
            </div>

            {/* Video configuration specs sliders */}
            <div className="grid grid-cols-2 gap-3 border-t border-slate-850/80 pt-3">
              
              <div className="flex flex-col gap-1 font-mono text-[10px]">
                <div className="flex justify-between text-slate-500">
                  <span>DURATION</span>
                  <span className="text-emerald-400 font-bold">{duration} Seconds / Clip</span>
                </div>
                <input 
                  type="range"
                  min="5"
                  max="20"
                  step="5"
                  value={duration} 
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full accent-emerald-400 cursor-ew-resize mt-1.5"
                />
              </div>

              <div className="flex flex-col gap-1 font-mono text-[10px]">
                <div className="flex justify-between text-slate-500">
                  <span>FPS RESOLVE</span>
                  <span className="text-cyan-400 font-bold">{fps} Fps</span>
                </div>
                <input 
                  type="range"
                  min="24"
                  max="60"
                  step="12"
                  value={fps} 
                  onChange={(e) => setFps(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-ew-resize mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 font-mono text-[10px]">
                <span className="text-slate-500 uppercase">Aspect Ratio</span>
                <div className="flex rounded-lg bg-slate-950 border border-slate-850 p-1 gap-1">
                  {['16:9', '9:16', '1:1'].map(r => (
                    <button
                      key={r}
                      onClick={() => setAspectRatio(r)}
                      className={`flex-1 text-center py-1 rounded text-[10.5px] font-bold ${aspectRatio === r ? 'bg-slate-900 border border-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1 font-mono text-[10px]">
                <span className="text-slate-500 uppercase">Resolution Target</span>
                <div className="flex rounded-lg bg-slate-950 border border-slate-850 p-1 gap-1">
                  {['1080p', '4K'].map(res => (
                    <button
                      key={res}
                      onClick={() => setResolution(res)}
                      className={`flex-1 text-center py-1 rounded text-[10.5px] font-bold ${resolution === res ? 'bg-slate-900 border border-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'}`}
                    >
                      {res}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Studio Direct Input Console */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3.5 shadow-xl">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Workspace Core Prompters</span>
              <span className="text-[10.5px] text-slate-500">Multi-scenes link</span>
            </div>

            <div className="flex flex-col gap-3 font-sans">
              
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-slate-450 font-bold flex items-center gap-1">
                  <Wand2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> Kinetic Action Prompt
                </span>
                <textarea 
                  value={promptValue}
                  onChange={(e) => setPromptValue(e.target.value)}
                  placeholder="Gambarkan gerakan dinamis yang ingin dijalankan di dynamic scene ini... (e.g. A cyber Garuda bird flights in high speeds across a neon canyon)"
                  rows={3}
                  className="bg-slate-950 text-slate-200 p-3 rounded-xl border border-slate-850 focus:outline-none focus:border-emerald-500 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-slate-450 font-semibold text-rose-450 flex items-center gap-1">
                  Negative Exclusion Filter
                </span>
                <input 
                  type="text"
                  value={negativePromptValue}
                  onChange={(e) => setNegativePromptValue(e.target.value)}
                  placeholder="Seorang kru kaku, shaky, blurry artifacts, duplicate faces"
                  className="bg-slate-950 text-slate-200 p-2.5 rounded-xl border border-slate-850 focus:outline-none focus:border-emerald-500 text-xs"
                />
              </div>

              {/* Validation warning when no API key exists */}
              {!apiKeyExists && (
                <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-center gap-2">
                  <Info className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="font-medium">Please configure an AI Provider first.</span>
                </div>
              )}

              {/* Ready Trigger Buttons */}
              <button
                onClick={handleGenerateVideo}
                disabled={!promptValue.trim() || !apiKeyExists}
                className={`w-full py-3 px-4 rounded-xl font-bold font-sans tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  (promptValue.trim() && apiKeyExists)
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg hover:shadow-cyan-500/10'
                    : 'bg-slate-950 text-slate-650 cursor-not-allowed border border-slate-850'
                }`}
              >
                <Sparkles className="w-4 h-4" /> Start Neural Video Generation
              </button>

              {/* Instant template examples grid */}
              <div className="flex flex-col gap-1.5 border-t border-slate-850 pt-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Cinematic Video Templates</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button 
                    onClick={() => handleAddPresetPrompt("Cinematic panning across epic Javanese floating cloud temples bathed in warm twilight sunset glow", "Atmospheric Dust Sprites")}
                    className="p-2 text-left bg-slate-950 rounded-lg hover:bg-slate-900 border border-slate-850 text-[10px] text-slate-400 truncate cursor-pointer hover:border-emerald-500/40"
                  >
                    • Volumetric Cloud Temples
                  </button>
                  <button 
                    onClick={() => handleAddPresetPrompt("Macro zoom steady shot into battery lithium cells glowing green power loops, quantum computers setup", "Neon Glare Reflections")}
                    className="p-2 text-left bg-slate-950 rounded-lg hover:bg-slate-900 border border-slate-850 text-[10px] text-slate-400 truncate cursor-pointer hover:border-emerald-500/40"
                  >
                    • Quantum Circuits Loom
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Dashboard Central Stage & Timeline Panels (7 columns span) */}
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-6">
          
          {/* Main Embedded Media Theater and Swipe Comparator Component */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 md:p-5.5 flex flex-col gap-4 shadow-2xl relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <div className="flex items-center gap-2">
                <Tv className="w-5 h-5 text-emerald-400" />
                <span className="text-[12.5px] font-bold text-slate-200 font-sans tracking-wide">
                  {selectedClip ? selectedClip.title : 'Active Core Display Stage'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  disabled={!selectedClip}
                  className={`px-2.5 py-1 text-[10.5px] font-mono font-bold rounded-lg border transition-colors cursor-pointer flex items-center gap-1 ${
                    showComparison 
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-400' 
                      : 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850'
                  }`}
                  title="Wipe slider between initial layout frame and high fidelity AI video compile"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" /> Sweep Split Compare
                </button>

                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  disabled={!selectedClip}
                  className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850 cursor-pointer"
                  title="Toggle Display Cinema Mode"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Stage Theater Canvas */}
            <div 
              ref={comparisonContainerRef}
              className={`relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-850 flex items-center justify-center transition-all ${
                isFullscreen ? 'h-[440px]' : 'h-[280px] sm:h-[320px]'
              }`}
            >
              {selectedClip ? (
                <>
                  {/* Standard Video Player element */}
                  <video
                    ref={videoPlayerRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-200"
                    src={selectedClip.videoUrl}
                  />

                  {/* Before / After Swipe Overlay wipe */}
                  {showComparison && selectedClip.beforeImageUrl && (
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{ clipPath: `polygon(0 0, ${comparisonSliderPos}% 0, ${comparisonSliderPos}% 100%, 0 100%)` }}
                    >
                      <img 
                        src={selectedClip.beforeImageUrl} 
                        alt="Before comparison source state" 
                        className="w-full h-full object-cover pointer-events-auto"
                      />
                      <div className="absolute top-2 left-2.5 px-2 py-0.5 bg-slate-900/80 border border-slate-800 text-slate-400 font-mono text-[9px] rounded uppercase">
                        Source Frame Image
                      </div>
                    </div>
                  )}

                  {showComparison && (
                    <>
                      {/* Interactive Drag Handle Overlay */}
                      <div 
                        onMouseMove={handleComparisonMouseMove}
                        className="absolute inset-y-0 w-1 bg-cyan-400 cursor-ew-resize flex items-center justify-center pointer-events-auto"
                        style={{ left: `${comparisonSliderPos}%` }}
                      >
                        <div className="p-1 rounded-full bg-cyan-400 text-slate-950 shadow-md">
                          <Wand2 className="w-3 h-3" />
                        </div>
                      </div>
                      
                      <div className="absolute top-2 right-2.5 px-2 py-0.5 bg-slate-900/80 border border-slate-800 text-cyan-400 font-mono text-[9px] rounded uppercase pointer-events-none">
                        Compiling Video Output
                      </div>
                    </>
                  )}

                  {/* VRAM / Frame Stamp overlay telemetry */}
                  <div className="absolute bottom-2 left-2.5 px-2.5 py-1 bg-slate-950/85 border border-slate-850 text-[10px] font-mono rounded-lg text-slate-450 select-none pointer-events-none flex items-center gap-3">
                    <span className="text-emerald-400 font-bold uppercase">{selectedClip.provider.replace('_', ' ')}</span>
                    <span className="text-slate-600">|</span>
                    <span>FRAME {Math.round(currentTime * selectedClip.fps)}</span>
                    <span className="text-slate-600">|</span>
                    <span>{currentTime.toFixed(2)}s / {durationSec.toFixed(1)}s</span>
                  </div>
                </>
              ) : (
                <div className="text-center font-sans p-6">
                  <VideoIcon className="w-10 h-10 text-slate-700 mx-auto mb-2 animate-pulse" />
                  <span className="text-xs text-slate-500 font-bold block">No scene selected.</span>
                  <span className="text-[11px] text-slate-650 block">Pilih klip di galeri histori atau buat render scene baru.</span>
                </div>
              )}
            </div>

            {/* Video scrubbing Frame Bar */}
            {selectedClip && (
              <div className="flex items-center gap-3 font-mono text-xs text-slate-400 bg-slate-950/40 p-3 rounded-xl border border-slate-850">
                <button
                  onClick={handleTogglePlay}
                  className="p-1 px-2.5 rounded bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors font-bold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 fill-slate-950" /> : <Play className="w-3.5 h-3.5 fill-slate-950" />}
                </button>

                <div className="flex-1 flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 w-9 text-right select-none">{currentTime.toFixed(1)}s</span>
                  
                  {/* Scroller slider bar */}
                  <input
                    type="range"
                    min="0"
                    max={durationSec || 5}
                    step="0.05"
                    value={currentTime}
                    onChange={handleScrubberChange}
                    className="flex-grow accent-emerald-400 cursor-ew-resize my-1"
                  />
                  
                  <span className="text-[10px] text-slate-500 w-9 select-none">{(durationSec || 5).toFixed(1)}s</span>
                </div>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1 px-1.5 rounded bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
                  title="Toggle Volume"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
          </div>

          {/* AI Processing & Rendering Tasks Queue (Live Progress bars) */}
          {tasks.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl animation-pulse">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 select-none">
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> Live Generative Render Queue
              </span>

              <div className="flex flex-col gap-2.5">
                {tasks.map((t) => (
                  <div key={t.id} className="bg-slate-950/80 border border-slate-850 p-3 rounded-xl flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[11.5px] font-bold text-white truncate max-w-[280px] sm:max-w-[340px]">
                          {t.prompt}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1 font-mono text-[9px]">
                          <span className="p-0.5 px-1.5 rounded bg-slate-900 text-emerald-400 border border-slate-800 font-bold uppercase select-none">{t.mode}</span>
                          <span className="text-slate-550">•</span>
                          <span className="text-slate-450 uppercase">{t.provider.replace('_', ' ')}</span>
                          <span className="text-slate-550">•</span>
                          <span className="text-slate-500">ETA: {t.eta}s</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold tracking-wider ${
                          t.status === 'Rendering' ? 'text-amber-400 bg-amber-500/10' : 'text-slate-500 bg-slate-900'
                        }`}>
                          {t.status}
                        </span>
                        
                        <button
                          onClick={() => handleCancelTask(t.id)}
                          className="p-1 hover:text-red-400 text-slate-650 rounded-lg"
                          title="Hentikan rendering"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Outer Progress frame */}
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-grow bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-850/50">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300"
                          style={{ width: `${t.progress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10.5px] font-bold text-cyan-400 w-8 text-right select-none">{t.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline & Sequencing Multi-Scene Workspace editor */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-5 flex flex-col gap-4 shadow-xl select-none">
            <div className="flex justify-between items-center select-none">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Film className="w-4 h-4 text-emerald-450" /> Multi-Scene Sequencer & Transitions Timeline
              </span>

              <div className="bg-slate-950/80 p-1 px-2.5 rounded-lg text-[9.5px] font-mono text-emerald-400 border border-slate-850">
                Drag clips from history and drop onto track to append
              </div>
            </div>

            {/* Droppable timeline container */}
            <div 
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnTimeline(e, 'main_video')}
              className="border border-dashed border-slate-800 rounded-2xl p-3.5 bg-slate-950/40 hover:bg-slate-950/70 transition-colors flex flex-col gap-2.5 min-h-[160px]"
            >
              
              {timelineTracks.length > 0 ? (
                timelineTracks.map((node, index) => {
                  const clip = clips.find(c => c.id === node.clipId);
                  const isSelected = selectedTimelineIndex === index;
                  
                  return (
                    <div 
                      key={node.id} 
                      onClick={() => {
                        setSelectedTimelineIndex(index);
                        if (clip) setSelectedClip(clip);
                      }}
                      className={`group relative p-3 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isSelected 
                          ? 'bg-slate-900/90 border-emerald-500/40 shadow-md' 
                          : 'bg-slate-950/60 hover:bg-slate-900/50 border-slate-850'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1 px-2.5 bg-slate-950 border border-slate-800 rounded-lg text-[10.5px] font-mono font-bold text-slate-450">
                          SCENE {index + 1}
                        </div>
                        
                        <div className="flex flex-col text-left">
                          <span className="text-[12px] font-bold text-slate-200">{node.title}</span>
                          <span className="text-[9.5px] font-mono text-slate-550 mt-0.5">
                            Duration: {node.duration}s | Offset: {node.start}s | {clip?.resolution} resolve
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Transition adjustment menu dropdown */}
                        <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
                          <span className="text-slate-550 uppercase">Transition Pre:</span>
                          <select
                            value={node.transition}
                            onChange={(e) => handleUpdateTransition(node.id, e.target.value as any)}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-950 border border-slate-800 rounded p-1 text-emerald-400 focus:outline-none"
                          >
                            <option>Fade</option>
                            <option>Cross-Zoom</option>
                            <option>Glitch</option>
                            <option>Wipe</option>
                          </select>
                        </div>

                        {/* Adjust length directly */}
                        <div className="flex items-center gap-1 text-[9.5px] font-mono text-slate-500">
                          <span>Sec:</span>
                          <input 
                            type="number"
                            value={node.duration}
                            min="2"
                            max="30"
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleUpdateDuration(node.id, parseInt(e.target.value) || 2)}
                            className="bg-slate-950 w-11 p-1 rounded border border-slate-800 text-center text-slate-200 outline-none"
                          />
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveTrack(node.id);
                          }}
                          className="p-1 text-slate-600 hover:text-rose-450 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Connection marker keyframe synchronized block indicator bar */}
                      <div className="absolute -bottom-2.5 left-8 space-x-1.5 transform translate-y-0.5 flex items-center z-10 select-none bg-slate-900 px-2 rounded-full border border-slate-850 text-[8px] font-mono">
                        <Camera className="w-2.5 h-2.5 text-cyan-400" />
                        <span className="text-slate-500">Keyframe Synced: Zoom 1.1x • Rotation angle 2.5°</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center p-6 text-slate-600 text-[11px] select-none font-sans italic">
                  No scenes added inside timeline yet. Drag items below to populate multi-scene transitions.
                </div>
              )}
            </div>
          </div>

          {/* History Clip Catalogue & Filters (Grid / List view switcher) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 flex flex-col gap-4 shadow-xl">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850 pb-3">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 select-none">
                <History className="w-4 h-4 text-emerald-450" /> Generative Video Gallery Histori
              </span>

              {/* Filtering matrix widgets */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search query..."
                    className="bg-slate-950 border border-slate-850 rounded-lg p-1.5 pl-8 text-[11.5px] text-slate-200 placeholder-slate-650 focus:outline-none w-36 md:w-44 focus:border-emerald-500"
                  />
                </div>

                <select
                  value={filterMode}
                  onChange={(e) => setFilterMode(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11.5px] text-slate-400 focus:outline-none"
                >
                  <option value="All">All Modalities</option>
                  <option value="Text-to-Video">Text T2V</option>
                  <option value="Image-to-Video">Image I2V</option>
                  <option value="Video-to-Video">Video V2V</option>
                  <option value="Extend Video">Extension</option>
                  <option value="Loop Video">Loops</option>
                  <option value="Video Upscaling">Upscaled</option>
                </select>

                <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-850 gap-0.5">
                  <button
                    onClick={() => setViewStyle('grid')}
                    className={`p-1 rounded transition-colors cursor-pointer ${viewStyle === 'grid' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:text-slate-350'}`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewStyle('list')}
                    className={`p-1 rounded transition-colors cursor-pointer ${viewStyle === 'list' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:text-slate-350'}`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sorted clips cards displays */}
            {sortedClips.length > 0 ? (
              viewStyle === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {sortedClips.map((clip) => {
                    const isFav = clip.isFavorite;
                    const isSelected = selectedClip?.id === clip.id;
                    
                    return (
                      <div
                        key={clip.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', clip.id);
                        }}
                        onClick={() => setSelectedClip(clip)}
                        className={`group relative flex flex-col rounded-xl overflow-hidden border bg-slate-950 cursor-grab active:cursor-grabbing transition-colors ${
                          isSelected ? 'border-emerald-500/50 ring-1 ring-emerald-500/10' : 'border-slate-850 hover:border-slate-800'
                        }`}
                      >
                        <div className="relative h-24 bg-slate-900 overflow-hidden">
                          {clip.beforeImageUrl ? (
                            <img src={clip.beforeImageUrl} alt={clip.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-600 bg-slate-950">
                              <VideoIcon className="w-6 h-6 animate-pulse" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-transparent group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                            <span className="w-7 h-7 bg-slate-900/90 rounded-full border border-slate-800 text-white hidden group-hover:flex items-center justify-center">
                              <Play className="w-3 h-3 fill-white" />
                            </span>
                          </div>

                          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-slate-950/90 text-slate-300 font-mono text-[8px] rounded uppercase select-none font-bold tracking-wider">
                            {clip.provider.replace('_', ' ')}
                          </div>

                          <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-slate-950/85 text-[8.5px] font-mono rounded text-slate-400">
                            {clip.duration}s
                          </div>
                        </div>

                        <div className="p-2.5 text-left flex flex-col justify-between flex-grow">
                          <div>
                            <span className="text-[11px] font-bold text-slate-200 block truncate leading-none">
                              {clip.title}
                            </span>
                            <span className="text-[9px] text-slate-500 block truncate mt-1">
                              {clip.prompt}
                            </span>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-900 pt-2 mt-2">
                            <span className="text-[8px] font-mono text-emerald-400 uppercase font-black">
                              {clip.mode}
                            </span>

                            <div className="flex items-center gap-1 font-mono">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  controllerRef.current.toggleFavorite(clip.id);
                                  setClips(controllerRef.current.getClips());
                                }}
                                className="p-1 hover:text-amber-400 text-slate-550"
                                title="Star"
                              >
                                <Star className={`w-3 h-3 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                              </button>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleExportMetadata(clip);
                                }}
                                className="p-1 hover:text-emerald-400 text-slate-550"
                                title="Export single metadata JSON"
                              >
                                <FileJson className="w-3 h-3" />
                              </button>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadClip(clip, 'MP4');
                                }}
                                className="p-1 hover:text-cyan-400 text-slate-550"
                                title="Download MP4"
                              >
                                <Download className="w-3 h-3" />
                              </button>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  controllerRef.current.deleteClip(clip.id);
                                  setClips(controllerRef.current.getClips());
                                }}
                                className="p-1 hover:text-red-400 text-slate-550"
                                title="Hapus klip ini"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* List Layout catalog */
                <div className="flex flex-col gap-2">
                  {sortedClips.map((clip) => (
                    <div
                      key={clip.id}
                      onClick={() => setSelectedClip(clip)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border bg-slate-950 cursor-pointer text-left transition-colors ${
                        selectedClip?.id === clip.id ? 'border-emerald-500/40 bg-slate-900/40' : 'border-slate-850 hover:bg-slate-900/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <VideoIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[11.5px] font-bold text-white">{clip.title}</span>
                          <span className="text-[9.5px] text-slate-500 max-w-[340px] truncate">{clip.prompt}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex flex-col text-right font-mono text-[9px] text-slate-500 uppercase tracking-wider">
                          <span className="text-emerald-400 font-bold">{clip.mode}</span>
                          <span>{clip.duration}s • {clip.resolution}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              controllerRef.current.toggleFavorite(clip.id);
                              setClips(controllerRef.current.getClips());
                            }}
                            className="p-1 text-slate-600 hover:text-amber-400"
                          >
                            <Star className={`w-3.5 h-3.5 ${clip.isFavorite ? 'text-amber-400 fill-amber-400' : ''}`} />
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleExportMetadata(clip);
                            }}
                            className="p-1 text-slate-650 hover:text-emerald-400"
                          >
                            <FileJson className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadClip(clip, 'MP4');
                            }}
                            className="p-1 text-slate-650 hover:text-cyan-400"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              controllerRef.current.deleteClip(clip.id);
                              setClips(controllerRef.current.getClips());
                            }}
                            className="p-1 text-slate-650 hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center p-8 text-slate-600 text-xs italic font-sans select-none">
                Tidak ada klip video yang cocok dengan kriteria pencarian Anda.
              </div>
            )}

            {/* Mass ZIP Exporter controls */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-t border-slate-850 pt-4 mt-1 select-none font-sans">
              <span className="text-[11px] text-slate-550">
                Pilih format batch ZIP untuk mendownload seluruh koleksi video dan file metadata manifest pendukung dalam satu file arsip yang terkompresi.
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleBatchExportZip}
                  disabled={sortedClips.length === 0}
                  className="px-3.5 py-2 rounded-xl text-[11px] font-bold bg-slate-950 border border-slate-800 hover:bg-slate-900 transition-colors text-emerald-450 hover:border-emerald-500 flex items-center gap-1 cursor-pointer disabled:opacity-45"
                >
                  <FolderArchive className="w-4 h-4 text-emerald-400" /> Export Batch ZIP Bundle
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
