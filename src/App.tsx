import { useState } from 'react';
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
} from './types';
import { 
  PRESET_FOLDERS, 
  PRESET_PROJECTS, 
  PRESET_SCENES, 
  PRESET_TIMELINE_TRACKS, 
  PRESET_RENDER_QUEUE, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_NODES 
} from './data/presets';

import InteractiveCanvas from './components/InteractiveCanvas';
import TimelineEditor from './components/TimelineEditor';
import CameraDirector from './components/CameraDirector';
import MotionEngine from './components/MotionEngine';
import RenderQueue from './components/RenderQueue';
import PromptBuilder from './components/PromptBuilder';
import ClusterMonitor from './components/ClusterMonitor';
import AIImageStudio from './components/AIImageStudio';
import AIVideoStudio from './components/AIVideoStudio';
import AIAssetManager from './components/AIAssetManager';
import CollaborationWorkspace from './components/CollaborationWorkspace';
import AIWorkflowAutomation from './components/AIWorkflowAutomation';
import AIAudioStudio from './components/AIAudioStudio';
import AIVoiceDubbingStudio from './components/AIVoiceDubbingStudio';
import AIPodcastStudio from './components/AIPodcastStudio';
import AILiveStreamingStudio from './components/AILiveStreamingStudio';
import AIBroadcastDirector from './components/AIBroadcastDirector';
import AIProductionControlCenter from './components/AIProductionControlCenter';
import AIProvidersSettings from './components/AIProvidersSettings';
import AIAgentStudio from './components/AIAgentStudio';
import AIAboutSettings from './components/AIAboutSettings';
import AIBetaSettings from './components/AIBetaSettings';

import { 
  Compass, 
  Video, 
  Layers, 
  Settings, 
  User, 
  Activity, 
  Sliders, 
  Film, 
  FolderPlus, 
  Check, 
  Plus, 
  Trash2, 
  FileVideo, 
  FolderLock, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap,
  Play,
  Volume2,
  Users,
  Languages,
  Rss,
  Radio,
  Tv,
  Cpu,
  Network
} from 'lucide-react';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState<'studio' | 'canvas' | 'timeline' | 'camera' | 'motion' | 'renderer' | 'cluster' | 'settings' | 'imagestudio' | 'videostudio' | 'assetmanager' | 'collab' | 'automation' | 'audiostudio' | 'voicedubbing' | 'podcaststudio' | 'livestreaming' | 'broadcastdirector' | 'productioncontrol' | 'aiagents'>('productioncontrol');

  // Core Data Sourcing
  const [projects, setProjects] = useState<WorkspaceProject[]>(PRESET_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-1');
  
  const [folders, setFolders] = useState<ProjectFolder[]>(PRESET_FOLDERS);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('folder-2');
  const [newFolderName, setNewFolderName] = useState<string>('');
  const [showFolderForm, setShowFolderForm] = useState<boolean>(false);

  const [scenes, setScenes] = useState<StoryboardScene[]>(PRESET_SCENES);
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>('scene-1');

  const [tracks, setTracks] = useState<TimelineTrack[]>(PRESET_TIMELINE_TRACKS);
  const [playhead, setPlayhead] = useState<number>(0);

  const [renderQueue, setRenderQueue] = useState<RenderTask[]>(PRESET_RENDER_QUEUE);
  
  const [selectedCameraPresetId, setSelectedCameraPresetId] = useState<string>('cam-preset-1');

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // User details state mock
  const [userProfile, setUserProfile] = useState({
    username: 'NusantaraCreativeDirector',
    email: 'adimove3@gmail.com',
    role: 'Pimpinan Redaksi / Lead Creative',
    tier: 'Enterprise Suite AI Pro',
    generatedSecThisMonth: 18500,
    maxLimitSec: 30000
  });

  // Settings configs mock
  const [autocompression, setAutoCompression] = useState(true);
  const [defaultCodec, setDefaultCodec] = useState('H.264 High');
  const [backupFreq, setBackupFreq] = useState('Immediate On Generation');
  const [settingsSubTab, setSettingsSubTab] = useState<'general' | 'providers' | 'about' | 'beta'>('general');

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const addLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      user: userProfile.email,
      action,
      status: 'success',
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // State Action: Select other project
  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    addLog('SWITCH_PROJECT', `Mewaspadai project baru: ${projects.find(p => p.id === id)?.name}`);
  };

  // State Action: Create folder
  const handleAddFolder = () => {
    if (!newFolderName) return;
    const newFolder: ProjectFolder = {
      id: `folder-${Date.now()}`,
      name: newFolderName,
      color: ['#10B981', '#8B5CF6', '#3B82F6', '#EC4899', '#F59E0B'][Math.floor(Math.random() * 5)],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setFolders([...folders, newFolder]);
    setSelectedFolderId(newFolder.id);
    setNewFolderName('');
    setShowFolderForm(false);
    addLog('CREATE_FOLDER', `Membuat kategori folder asset berlabel: ${newFolder.name}`);
  };

  // State Action: Drag nodes on Zoom Infinite Canvas (Phase 11.1)
  const handleUpdateScenePosition = (id: string, x: number, y: number) => {
    setScenes(scenes.map(s => s.id === id ? { ...s, position: { x, y } } : s));
  };

  // State Action: Double click Canvas / Add Scene node (Phase 11.1)
  const handleAddSceneAtPosition = (x: number, y: number) => {
    const nextIdx = scenes.length + 1;
    const newScene: StoryboardScene = {
      id: `scene-${Date.now()}`,
      index: nextIdx,
      title: `Shot #${nextIdx}: Eksplorasi Khusus`,
      prompt: 'Cinematic hyper-detailed panorama shot in Nusantara studio, cinematic volumetric rim-lighting.',
      imageStyle: 'Neo-Noir Cyberpunk Studio',
      duration: 3,
      modelId: 'gemini-2-pro',
      cameraMovement: 'Dolly Zoom Forward Slow',
      position: { x, y },
      status: 'draft'
    };
    setScenes([...scenes, newScene]);
    setSelectedSceneId(newScene.id);
    addLog('ADD_SCENE_NODE', `Menambahkan Scene #${nextIdx} pada Whiteboard Kanvas [X: ${x}, Y: ${y}]`);
  };

  // Handle generating storyboard scene from prompt inputs
  const handleGenerateSceneFromPrompt = (promptText: string, model: string, style: string) => {
    const nextIdx = scenes.length + 1;
    const sampleImages = [
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'
    ];
    
    const newScene: StoryboardScene = {
      id: `scene-${Date.now()}`,
      index: nextIdx,
      title: `Generated Shot #${nextIdx}`,
      prompt: promptText,
      imageStyle: style,
      duration: 4,
      imageUrl: sampleImages[Math.floor(Math.random() * sampleImages.length)],
      modelId: model,
      cameraMovement: 'Pan Lateral Glide Left',
      position: { x: 100 + nextIdx * 120, y: 150 + (nextIdx % 2) * 50 },
      status: 'rendered'
    };

    setScenes([...scenes, newScene]);
    setSelectedSceneId(newScene.id);
    
    // Also append visual block in Visual Timeline Track
    const updatedTracks = tracks.map(track => {
      if (track.type === 'video') {
        return {
          ...track,
          items: [
            ...track.items,
            { id: `item-${newScene.id}`, title: newScene.title, start: 12, duration: 3 }
          ]
        };
      }
      return track;
    });
    setTracks(updatedTracks);

    addLog('GENERATE_AI_SCENE', `Mengajukan prompt visual model [${model}] berpola grafis [${style}]`);
    
    // Switch to Canvas visual tab
    setActiveTab('canvas');
  };

  // Batch render tasks queue additions
  const handleAddRenderTask = (task: RenderTask) => {
    setRenderQueue([task, ...renderQueue]);
    addLog('QUEUE_RENDER', `Memasukkan berkas film [${task.outputName}] ke antrian encode`);
  };

  const handleRemoveTask = (id: string) => {
    setRenderQueue(renderQueue.filter(t => t.id !== id));
    addLog('REMOVE_RENDER_TASK', 'Menghapus draf compile video dari list batch');
  };

  const handleTriggerBatchRender = () => {
    addLog('TRIGGER_BATCH_RENDER', 'Memandu orkestrasi paralel rendering GPU Nusantara-Core-01');
    // Promote first queued task to rendering status
    setRenderQueue(prev => prev.map((t, idx) => {
      if (t.status === 'queued' && idx === prev.length - 1) {
        return { ...t, status: 'rendering', progress: 10 };
      }
      return t;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none antialiased selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Dynamic Cyber Header HUD bar */}
      <header className="border-b border-slate-900 bg-slate-950 px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-3">
          {/* Logo badge */}
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center p-[2px] shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tighter text-lg font-mono">
              NV
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-md font-bold tracking-widest text-slate-100 uppercase">NUSANTARAVISION AI</h1>
              <span className="text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-400/20 text-emerald-400 px-2 py-0.5 rounded-full">WORKSPACE MASTER</span>
            </div>
            <p className="text-[10.5px] text-slate-500 font-sans tracking-wide">Orkestrasi Sinematik Video Produksi Multi-Model dalam Satu Workspace.</p>
          </div>
        </div>

        {/* User quick badge status */}
        <div className="hidden md:flex items-center gap-3.5 bg-slate-900/60 border border-slate-850 px-4 py-1.5 rounded-2xl select-none">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-200">{userProfile.username}</div>
            <div className="text-[9.5px] font-mono text-slate-500">{userProfile.email}</div>
          </div>
          <div className="w-[1px] h-6 bg-slate-800 mx-1"></div>
          <div className="text-left font-mono">
            <div className="text-xs text-slate-450">Limit Bulanan:</div>
            <div className="text-[10px] font-bold text-emerald-400">{userProfile.generatedSecThisMonth}/30K Detik</div>
          </div>
        </div>
      </header>

      {/* Main Container Layer */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Responsive Side Menu Drawer (Sidebar) */}
        <aside className="w-full md:w-64 border-r border-slate-900 bg-slate-950 p-4 flex flex-col justify-between shrink-0 gap-6">
          <div className="flex flex-col gap-6">
            
            {/* Active Workspace Selector Section */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-550 uppercase tracking-widest pl-2">KATEGORI PROJECT</span>
              
              <div className="bg-slate-900/50 border border-slate-850 p-3 rounded-2xl flex flex-col gap-2 shadow-inner">
                <select
                  value={selectedProjectId}
                  onChange={(e) => handleSelectProject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-200 focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>

                <div className="text-[10px] text-slate-450 leading-relaxed pl-1">
                  Ratio: <strong className="text-slate-200">{activeProject.ratio}</strong> • FPS: <strong className="text-slate-200">{activeProject.fps}</strong>
                </div>
              </div>
            </div>

            {/* Nav Links buttons list */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono font-bold text-slate-550 uppercase tracking-widest pl-2">NAVIGASI WORKSPACE</span>

              {[
                { id: 'productioncontrol', label: 'AI Production Control', icon: <Cpu className="w-4 h-4 text-indigo-400 animate-pulse" />, highlight: true },
                { id: 'aiagents', label: 'AI Agent Ecosystem', icon: <Network className="w-4 h-4 text-indigo-400 animate-pulse" />, highlight: true },
                { id: 'studio', label: 'Studio Dashboard', icon: <Volume2 className="w-4 h-4" />, highlight: false },
                { id: 'canvas', label: 'Canvas Multi-Scene', icon: <Compass className="w-4 h-4 text-emerald-400" />, highlight: true },
                { id: 'imagestudio', label: 'AI Image Studio', icon: <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />, highlight: true },
                { id: 'videostudio', label: 'AI Video Studio', icon: <Video className="w-4 h-4 text-emerald-500 animate-pulse" />, highlight: true },
                { id: 'assetmanager', label: 'AI Asset & Media Library', icon: <FolderLock className="w-4 h-4 text-amber-500 animate-pulse" />, highlight: true },
                { id: 'collab', label: 'Cloud Collaboration', icon: <Users className="w-4 h-4 text-violet-400 animate-pulse" />, highlight: true },
                { id: 'automation', label: 'AI Workflow Automation', icon: <Sliders className="w-4 h-4 text-violet-400 animate-pulse" />, highlight: true },
                { id: 'audiostudio', label: 'AI Audio & Music Studio', icon: <Volume2 className="w-4 h-4 text-violet-400 animate-pulse" />, highlight: true },
                { id: 'voicedubbing', label: 'AI Voice & Dubbing Studio', icon: <Languages className="w-4 h-4 text-emerald-400 animate-pulse" />, highlight: true },
                { id: 'podcaststudio', label: 'AI Podcast & Narration Studio', icon: <Rss className="w-4 h-4 text-violet-400 animate-pulse" />, highlight: true },
                { id: 'livestreaming', label: 'AI Live Streaming Studio', icon: <Radio className="w-4 h-4 text-rose-400 animate-pulse" />, highlight: true },
                { id: 'broadcastdirector', label: 'AI Broadcast Director', icon: <Tv className="w-4 h-4 text-violet-400 animate-pulse" />, highlight: true },
                { id: 'timeline', label: 'Timeline & Keyframe', icon: <Video className="w-4 h-4 text-emerald-400" />, highlight: false },
                { id: 'camera', label: 'Camera Path Director', icon: <Sliders className="w-4 h-4" />, highlight: false },
                { id: 'motion', label: 'Motion & Physics AI', icon: <Film className="w-4 h-4" />, highlight: false },
                { id: 'renderer', label: 'Render & Export Queue', icon: <Activity className="w-4 h-4 text-cyan-400" />, highlight: false },
                { id: 'cluster', label: 'Cluster Telemetry', icon: <Layers className="w-4 h-4" />, highlight: false },
                { id: 'settings', label: 'Settings & Profile', icon: <Settings className="w-4 h-4" />, highlight: false }
              ].map((link) => {
                const isSelected = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveTab(link.id as any)}
                    className={`w-full px-4 py-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.06)] ring-1 ring-emerald-500/20'
                        : 'text-slate-450 hover:text-slate-200 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {link.icon}
                      <span>{link.label}</span>
                    </div>
                    {link.highlight && (
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                    )}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Quick legal/copyright brand overlay footer */}
          <div className="text-[10px] text-slate-600 border-t border-slate-900 pt-3 select-none pl-1">
            <span>© 2026 NusantaraVision AI Inc.</span>
            <div className="mt-0.5 text-slate-700">Ver 11.5 Fully Consolidated</div>
          </div>
        </aside>

        {/* Action center viewport (Column: Main content) */}
        <main className="flex-1 bg-slate-950 p-6 flex flex-col gap-6 overflow-y-auto">
          
          {/* Dashboard Premium Landing view */}
          {activeTab === 'studio' && (
            <div className="flex flex-col gap-6">
              
              {/* Interactive Banner visual */}
              <div className="relative rounded-2xl overflow-hidden min-h-[160px] bg-slate-900 border border-slate-805 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col gap-2 shrink-1 max-w-[520px]">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded-full select-none w-max">WORKSPACE PILOT INTERAKTIF</span>
                  <h2 className="text-lg font-bold text-slate-100 tracking-wide font-sans md:text-xl">
                    Sutradarai Karya Sinematik Nusantara dalam Satu Klik
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1">
                    Atur storyboard, gambar, dan musik lewat platform konsol sinematik multi-model terintegrasi. Gunakan zoom kanvas untuk visualisasi beresolusi super-makro.
                  </p>
                </div>
                
                {/* Simulated playback clip button */}
                <button 
                  onClick={() => setActiveTab('canvas')}
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl shadow-xl flex items-center gap-2 select-none shrink-0 transition-transform hover:scale-104 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-slate-950" /> Buka Kanvas Workspace
                </button>
              </div>

              {/* Grid: Folder Management & Project Sorter vs Fast Prompt Enhancer */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                
                {/* Project Folder Management Column (Grid: 4) */}
                <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2.5 select-none">
                    <span className="text-xs font-bold text-slate-350 tracking-wider uppercase">Project Folder Management</span>
                    <button
                      onClick={() => setShowFolderForm(!showFolderForm)}
                      className="p-1.5 hover:bg-slate-800 hover:text-emerald-400 rounded-lg text-slate-500 transition-colors"
                      title="Tambah Folder Kategori Baru"
                    >
                      <FolderPlus className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Add Folder interactive popup input inline */}
                  {showFolderForm && (
                    <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 p-2 rounded-xl">
                      <input
                        type="text"
                        placeholder="Nama folder..."
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-200 pb-0.5 focus:outline-none"
                      />
                      <button
                        onClick={handleAddFolder}
                        className="px-2.5 py-1 bg-emerald-500 text-slate-950 text-[10px] font-bold rounded-lg cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  )}

                  {/* Folders block listings */}
                  <div className="flex flex-col gap-2">
                    {folders.map((folder) => {
                      const isSel = selectedFolderId === folder.id;
                      return (
                        <button
                          key={folder.id}
                          onClick={() => setSelectedFolderId(folder.id)}
                          className={`w-full p-2.5 rounded-lg border text-left text-xs font-semibold flex items-center justify-between transition-all ${
                            isSel
                              ? 'bg-slate-950 border-slate-800 text-slate-100'
                              : 'bg-slate-900/40 border-slate-850/60 text-slate-450 hover:bg-slate-850 hover:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            {/* Color Tag bullet */}
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: folder.color }} />
                            <span className="truncate">{folder.name}</span>
                          </div>
                          <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-850">
                            {projects.filter(p => p.folderId === folder.id).length} Project
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Folder Projects List Slider block (Grid: 8) */}
                <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
                  <div className="border-b border-slate-850 pb-2.5 select-none flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-350 tracking-wider uppercase">Daftar Project di Folder Terpilih</span>
                    <span className="text-[10.5px] font-semibold text-slate-500 font-sans">Menggambarkan {projects.filter(p => p.folderId === selectedFolderId).length} item</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {projects.filter(p => p.folderId === selectedFolderId).map((proj) => {
                      const isActive = selectedProjectId === proj.id;
                      return (
                        <div
                          key={proj.id}
                          onClick={() => handleSelectProject(proj.id)}
                          className={`border p-4 rounded-xl cursor-pointer transition-all flex flex-col justify-between gap-2.5 relative ${
                            isActive
                              ? 'bg-slate-950 border-emerald-500/40 text-slate-100 shadow-[0_4px_16px_rgba(0,0,0,0.5)]'
                              : 'bg-slate-900/40 border-slate-850/60 text-slate-450 hover:bg-slate-850'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-xs truncate max-w-[170px] leading-snug tracking-wide text-slate-200">{proj.name}</h4>
                            {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                          </div>
                          
                          <p className="text-[10.5px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                            {proj.description}
                          </p>

                          <div className="flex justify-between items-center text-[9px] font-mono text-slate-550 border-t border-slate-900/60 pt-2 select-none">
                            <span>📅 {proj.createdAt}</span>
                            <span>🎯 {proj.ratio} • {proj.fps}fps</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Live Interactive Prompt Builder integration inside Main Dashboard */}
              <PromptBuilder 
                onGenerateScene={handleGenerateSceneFromPrompt} 
                activeProjectRatio={activeProject.ratio} 
              />

              {/* Beautiful Local Storyboard Scene Managers view inside Dashboard */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-850 pb-2.5 select-none">
                  <span className="text-xs font-bold text-slate-350 tracking-wider uppercase">Storyboard & Scene Panel Aktif ({scenes.length})</span>
                  <span className="text-[10px] bg-slate-950 border border-slate-800 text-slate-450 px-2 py-0.5 rounded font-mono">Simulasi visual footage</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {scenes.map((scene) => (
                    <div 
                      key={scene.id}
                      onClick={() => setSelectedSceneId(scene.id)}
                      className={`relative rounded-xl overflow-hidden border bg-slate-950 flex flex-col justify-between h-[180px] cursor-pointer group hover:scale-[1.02] duration-200 transition-all ${
                        selectedSceneId === scene.id ? 'border-emerald-550 ring-1 ring-emerald-500/20' : 'border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      {/* preview scene block */}
                      {scene.imageUrl ? (
                        <div className="relative h-28 bg-slate-900 overflow-hidden">
                          <img 
                            src={scene.imageUrl} 
                            alt={scene.title}
                            className="w-full h-full object-cover group-hover:scale-105 duration-350 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2 left-2 bg-slate-950/80 px-2 py-0.5 rounded-[5px] text-[9px] font-mono text-slate-300 backdrop-blur-sm border border-slate-850">
                            #{scene.index}
                          </div>
                          
                          <div className="absolute bottom-2 left-2 bg-emerald-500/15 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[8.5px] font-mono text-emerald-400">
                            🎥 {scene.cameraMovement}
                          </div>
                        </div>
                      ) : (
                        <div className="h-28 bg-slate-950 flex items-center justify-center italic text-[10px] text-slate-500">
                          Menunggu render...
                        </div>
                      )}

                      {/* details text */}
                      <div className="p-2 bg-slate-900 flex-1 flex flex-col justify-between">
                        <span className="text-[11px] font-sans font-bold text-slate-300 truncate">{scene.title}</span>
                        <p className="text-[9.5px] text-slate-500 line-clamp-1 truncate font-serif italic mt-0.5">"{scene.prompt}"</p>
                        
                        <div className="flex justify-between items-center text-[8px] font-mono text-slate-550 select-none border-t border-slate-950 pt-1 mt-1.5">
                          <span>⏱️ {scene.duration} Detik</span>
                          <span>Model: {scene.modelId.split('-')[0].toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Infinite zoom canvas (11.1) */}
          {activeTab === 'canvas' && (
            <div className="flex flex-col gap-6">
              <InteractiveCanvas
                scenes={scenes}
                selectedSceneId={selectedSceneId}
                onSelectScene={setSelectedSceneId}
                onUpdateScenePosition={handleUpdateScenePosition}
                onAddSceneAtPosition={handleAddSceneAtPosition}
              />
              
              {/* Highlight selector detail */}
              {selectedSceneId && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
                  {scenes.find(s => s.id === selectedSceneId) && (
                    (() => {
                      const sObj = scenes.find(s => s.id === selectedSceneId)!;
                      return (
                        <div className="flex flex-col gap-3.5">
                          <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center font-mono text-xs font-bold border border-emerald-500/10">
                                #{sObj.index}
                              </span>
                              <h4 className="text-xs font-bold font-sans text-slate-200 tracking-wide uppercase">TINJAU DETAIL WORKSPACE NODE {"<"}{sObj.title}{">"}</h4>
                            </div>
                            <button
                              onClick={() => {
                                setScenes(scenes.filter(s => s.id !== selectedSceneId));
                                setSelectedSceneId(null);
                                addLog('REMOVE_SCENE_NODE', `Menghapus Scene #${sObj.index} dari workspace`);
                              }}
                              className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-semibold border border-red-500/10 rounded-lg flex items-center gap-1.5 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Hapus Node
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="md:col-span-1 h-28 bg-slate-950 rounded-xl overflow-hidden border border-slate-850">
                              {sObj.imageUrl ? (
                                <img src={sObj.imageUrl} alt={sObj.title} className="w-full h-full object-cover" referrerPolicy="referrer" />
                              ) : (
                                <div className="h-full flex items-center justify-center text-xs text-slate-600">No Image Preview</div>
                              )}
                            </div>

                            <div className="md:col-span-3 flex flex-col justify-between gap-1.5 text-xs text-slate-400 font-sans leading-relaxed">
                              <div>
                                <strong>Prompt Visual:</strong> <span className="text-slate-200">"{sObj.prompt}"</span>
                              </div>
                              <div className="flex flex-wrap gap-4 mt-1 font-mono text-[11px] select-none text-slate-500">
                                <span>🚀 Model: <strong className="text-cyan-400">{sObj.modelId}</strong></span>
                                <span>🎥 Kamera: <strong className="text-purple-400">{sObj.cameraMovement}</strong></span>
                                <span>📐 Gaya: <strong className="text-emerald-400">{sObj.imageStyle}</strong></span>
                                <span>📍 Canvas Koordinat: <strong className="text-white">X:{sObj.position.x}px, Y:{sObj.position.y}px</strong></span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              )}
            </div>
          )}

          {/* AI Image Studio View (Phase 12.0) */}
          {activeTab === 'imagestudio' && (
            <AIImageStudio />
          )}

          {/* AI Video Studio View (Phase 12.1 Expand) */}
          {activeTab === 'videostudio' && (
            <AIVideoStudio />
          )}

          {/* AI Asset & Media Library (Phase 12.3) */}
          {activeTab === 'assetmanager' && (
            <AIAssetManager />
          )}

          {/* Cloud Collaboration & Team Workspace (Phase 12.4) */}
          {activeTab === 'collab' && (
            <CollaborationWorkspace />
          )}

          {/* AI Workflow Automation & Pipeline Builder (Phase 12.5) */}
          {activeTab === 'automation' && (
            <AIWorkflowAutomation />
          )}

          {/* AI Audio & Music Studio Workshop (Phase 13.0) */}
          {activeTab === 'audiostudio' && (
            <AIAudioStudio />
          )}

          {/* AI Voice & Dubbing Studio Workshop (Phase 13.1) */}
          {activeTab === 'voicedubbing' && (
            <AIVoiceDubbingStudio />
          )}

          {/* AI Podcast & Narration Studio (Phase 13.2) */}
          {activeTab === 'podcaststudio' && (
            <AIPodcastStudio />
          )}

          {/* AI Live Streaming Studio (Phase 13.3) */}
          {activeTab === 'livestreaming' && (
            <AILiveStreamingStudio />
          )}

          {/* AI Broadcast Director (Phase 13.4) */}
          {activeTab === 'broadcastdirector' && (
            <AIBroadcastDirector />
          )}

          {/* AI Production Control Center (Phase 13.5) */}
          {activeTab === 'productioncontrol' && (
            <AIProductionControlCenter setActiveTab={setActiveTab} />
          )}

          {/* AI Multi-Agent System Ecosystem (Phase 14.0) */}
          {activeTab === 'aiagents' && (
            <AIAgentStudio />
          )}

          {/* Timeline and Keyframes Editor View (11.2) */}
          {activeTab === 'timeline' && (
            <TimelineEditor
              tracks={tracks}
              onUpdateTracks={setTracks}
              playheadPosition={playhead}
              onUpdatePlayhead={setPlayhead}
            />
          )}

          {/* Camera spline paths vectors (11.3) */}
          {activeTab === 'camera' && (
            <CameraDirector
              selectedPresetId={selectedCameraPresetId}
              onSelectPreset={setSelectedCameraPresetId}
            />
          )}

          {/* Material fluid motion physics engines (11.4) */}
          {activeTab === 'motion' && (
            <MotionEngine />
          )}

          {/* Compilation queuing and exporters (11.5) */}
          {activeTab === 'renderer' && (
            <RenderQueue
              queue={renderQueue}
              onTriggerBatchRender={handleTriggerBatchRender}
              onAddTask={handleAddRenderTask}
              onRemoveTask={handleRemoveTask}
            />
          )}

          {/* API Keys, cluster nodes diagnostics & readiness checklists */}
          {activeTab === 'cluster' && (
            <ClusterMonitor
              logs={auditLogs}
              onAddLog={addLog}
            />
          )}

          {/* Profile & Setting Views */}
          {activeTab === 'settings' && (
            <div className="flex flex-col gap-6">
              
              {/* Internal Sub-navigation menu */}
              <div className="flex flex-wrap border-b border-slate-800 pb-2.5 gap-4 sm:gap-6 select-none">
                <button
                  onClick={() => setSettingsSubTab('general')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider relative cursor-pointer ${
                    settingsSubTab === 'general' ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  General & Profile
                  {settingsSubTab === 'general' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-teal-400" />
                  )}
                </button>
                <button
                  onClick={() => setSettingsSubTab('providers')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider relative cursor-pointer flex items-center gap-1.5 ${
                    settingsSubTab === 'providers' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" /> AI Providers Config
                  {settingsSubTab === 'providers' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-indigo-400" />
                  )}
                </button>
                <button
                  onClick={() => setSettingsSubTab('about')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider relative cursor-pointer flex items-center gap-1.5 ${
                    settingsSubTab === 'about' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Informasi Aplikasi
                  {settingsSubTab === 'about' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-emerald-400" />
                  )}
                </button>
                <button
                  onClick={() => setSettingsSubTab('beta')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider relative cursor-pointer flex items-center gap-1.5 ${
                    settingsSubTab === 'beta' ? 'text-amber-500' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Beta Tester Menu
                  {settingsSubTab === 'beta' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 to-amber-400" />
                  )}
                </button>
              </div>

              {settingsSubTab === 'general' && (
                <div className="flex flex-col gap-6">
                  {/* Profile Card */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3 border-b border-slate-850 pb-3 select-none">
                      <User className="w-5 h-5 text-emerald-400" />
                      <h3 className="text-sm font-bold tracking-wide uppercase text-slate-250">User Profile & Access Level</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="flex flex-col gap-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                        <span className="text-[10px] font-mono text-slate-500">NAMA USER</span>
                        <span className="text-slate-200 font-bold">{userProfile.username}</span>
                      </div>
                      <div className="flex flex-col gap-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                        <span className="text-[10px] font-mono text-slate-500">EMAIL REGISTERED</span>
                        <span className="text-slate-200 font-bold">{userProfile.email}</span>
                      </div>
                      <div className="flex flex-col gap-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                        <span className="text-[10px] font-mono text-slate-500">LEVEL OTORITAS</span>
                        <span className="text-emerald-400 font-mono font-bold">{userProfile.role}</span>
                      </div>
                      <div className="flex flex-col gap-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                        <span className="text-[10px] font-mono text-slate-500">TIPE KEANGGOTAAN</span>
                        <span className="text-cyan-400 font-bold">{userProfile.tier}</span>
                      </div>
                    </div>
                  </div>

                  {/* Preferences Setup */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3 border-b border-slate-850 pb-3 select-none">
                      <Settings className="w-5 h-5 text-cyan-400" />
                      <h3 className="text-sm font-bold tracking-wide uppercase text-slate-250">System Preferences</h3>
                    </div>

                    <div className="flex flex-col gap-4 font-sans text-xs text-slate-350">
                      <div className="flex items-center justify-between border-b border-slate-850/65 pb-2.5">
                        <div>
                          <div className="font-semibold text-slate-200">Auto compression ratio</div>
                          <div className="text-[10.5px] text-slate-500 leading-snug">Rekomendasikan H.265 untuk hemat bandwith server</div>
                        </div>
                        <button
                          onClick={() => setAutoCompression(!autocompression)}
                          className={`px-3 py-1 text-[10.5px] font-bold rounded border transition-all ${
                            autocompression ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-slate-955 text-slate-500'
                          }`}
                        >
                          {autocompression ? 'Aktif' : 'Nonaktif'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between border-b border-slate-850/65 pb-2.5">
                        <div>
                          <div className="font-semibold text-slate-200">Default Codec Preset</div>
                          <div className="text-[10.5px] text-slate-500 leading-snug">Format output container hasil video compile</div>
                        </div>
                        <select
                          value={defaultCodec}
                          onChange={(e) => setDefaultCodec(e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300"
                        >
                          <option value="H.264 High flex">H.264 (Maximum Compatibility)</option>
                          <option value="H.265 Master">H.265 HEVC (Ultra Small Size)</option>
                          <option value="ProRes Cinematic">Apple ProRes 422 HQ (Lossless RAW)</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between pb-1">
                        <div>
                          <div className="font-semibold text-slate-200">Auto Backup Frequency</div>
                          <div className="text-[10.5px] text-slate-500 leading-snug">Amankan data timeline secara berkala</div>
                        </div>
                        <select
                          value={backupFreq}
                          onChange={(e) => setBackupFreq(e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300"
                        >
                          <option value="Immediate On Generation">Setiap scene terbuat</option>
                          <option value="Every 5 minutes">Setiap 5 menit sekali</option>
                          <option value="Manual Only">Manual (Pengganti manual)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'providers' && (
                <AIProvidersSettings />
              )}

              {settingsSubTab === 'about' && (
                <AIAboutSettings />
              )}

              {settingsSubTab === 'beta' && (
                <AIBetaSettings />
              )}

            </div>
          )}

        </main>
      </div>

    </div>
  );
}
