// NusantaraVision AI — Phase 13.0 AI Audio & Music Studio Component
import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  Sliders,
  Sparkles,
  Music,
  Mic,
  Volume1,
  FolderOpen,
  Search,
  Star,
  Download,
  Upload,
  Clock,
  CheckCircle2,
  X,
  ChevronDown,
  Info,
  Shield,
  HelpCircle,
  FileAudio,
  Activity,
  Split,
  Tag,
  Maximize2,
  Layers,
  Archive,
  Zap,
  Check,
  Languages,
  ArrowRight,
  UserCheck,
  Dribbble,
  Radio,
  Share2,
  Settings
} from 'lucide-react';

import {
  AIAudioService,
  AudioTrackItem,
  TimelineTrack,
  AudioMarker,
  AudioProcessingTask,
  generateWaveform
} from '../services/audioBackend';
import { hasActiveApiKey } from '../utils/aiProviders';

export default function AIAudioStudio() {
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

  const serviceRef = useRef(new AIAudioService());

  // Global app states
  const [library, setLibrary] = useState<AudioTrackItem[]>([]);
  const [tasks, setTasks] = useState<AudioProcessingTask[]>([]);
  const [timelineTracks, setTimelineTracks] = useState<TimelineTrack[]>([]);
  const [markers, setMarkers] = useState<AudioMarker[]>([]);
  
  // Dashboard Metrics
  const [storageUsage, setStorageUsage] = useState<number>(0);

  // Tab states: 'music' | 'voice' | 'sfx' | 'timeline' | 'library'
  const [studioSubTab, setStudioSubTab] = useState<'music' | 'voice' | 'sfx' | 'timeline' | 'library'>('music');

  // Interactive play/pause timeline simulator
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playheadTime, setPlayheadTime] = useState<number>(12); // initial standard start point
  const [maxTimelineDuration, setMaxTimelineDuration] = useState<number>(90); // default zooming track view
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Floating notifications / Toasts
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'info' | 'error'; text: string }[]>([]);

  // 1. MUSIC GENERATION INPUTS
  const [musicPrompt, setMusicPrompt] = useState<string>('Ethnic flute over cyberpunk synth chord pads, cinematic build up, 110 BPM');
  const [musicStyle, setMusicStyle] = useState<string>('ambient-lofi');
  const [musicMood, setMusicMood] = useState<string>('Cinematic');
  const [musicGenre, setMusicGenre] = useState<string>('Gamelan Suling Epic');
  const [musicInstrument, setMusicInstrument] = useState<string>('Suling & Gamelan Gong');
  const [musicTempo, setMusicTempo] = useState<number>(115); // BPM
  const [musicKey, setMusicKey] = useState<string>('G-Pentatonic');
  const [musicScale, setMusicScale] = useState<string>('Pathet Nem');
  const [musicDuration, setMusicDuration] = useState<number>(60); // 60 seconds default

  // 2. VOICE GENERATION INPUTS
  const [voiceText, setVoiceText] = useState<string>('Selamat datang di samudera sejarah Nusantara. Saksikan kebangkitan kembali kejayaan bahari Kerajaan Majapahit dalam visualisasi sinematik AI yang penuh magis!');
  const [voiceLanguage, setVoiceLanguage] = useState<string>('id');
  const [voiceSpeaker, setVoiceSpeaker] = useState<string>('Budi (Javanese Baritone)');
  const [clonedSpeakers, setClonedSpeakers] = useState<{ id: string; name: string; sampleSec: number }[]>([
    { id: 'cs-1', name: 'Suara Adimove (Cloned Owner)', sampleSec: 15 },
    { id: 'cs-2', name: 'Suara Ratih (Sundanese Poetry Voice)', sampleSec: 12 }
  ]);
  const [isCloningAudio, setIsCloningAudio] = useState<boolean>(false);
  const [voiceClonedNameInput, setVoiceClonedNameInput] = useState<string>('');
  
  // Audio Enhancement Tab Sub-features
  const [enhancementFeature, setEnhancementFeature] = useState<'enhance' | 'stt' | 'noise' | 'isolate'>('enhance');
  const [sttResultText, setSttResultText] = useState<string>('Klik "Transkripsikan Suara" di bawah untuk mendeteksi penuturan vokal dari timeline...');

  // 3. SOUND EFFECT INPUTS
  const [sfxPrompt, setSfxPrompt] = useState<string>('Guntur menyambar hebat di atas rimbun hutan hujan tropis Sumatra');
  const [sfxCategory, setSfxCategory] = useState<'cinematic' | 'nature' | 'city' | 'fantasy' | 'ui' | 'custom'>('nature');
  const [sfxToneStrength, setSfxToneStrength] = useState<number>(80);

  // 4. TIMELINE CONTROLS / ACTIVE SELECTS
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>('track-music');
  const [activeMarkerInput, setActiveMarkerInput] = useState<string>('');
  const [activeMarkerColor, setActiveMarkerColor] = useState<string>('#A855F7');

  // 5. AUDIO LIBRARY FILTERS
  const [libSearch, setLibSearch] = useState<string>('');
  const [libTypeFilter, setLibTypeFilter] = useState<'all' | 'music' | 'voice' | 'sfx'>('all');
  const [libFavFilter, setLibFavFilter] = useState<boolean>(false);
  const [activeCollection, setActiveCollection] = useState<string>('All Vault');

  // Load and refresh service states
  useEffect(() => {
    refreshAllData();
  }, []);

  const refreshAllData = () => {
    setLibrary(serviceRef.current.getLibrary());
    setTasks(serviceRef.current.getTasks());
    setTimelineTracks(serviceRef.current.getTimelineTracks());
    setMarkers(serviceRef.current.getMarkers());
    setStorageUsage(serviceRef.current.getStorageUsageMB());
  };

  const triggerToast = (type: 'success' | 'info' | 'error', text: string) => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Playhead timeline simulator runner
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setPlayheadTime(prev => {
          if (prev >= maxTimelineDuration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, maxTimelineDuration]);

  // Handle simulation triggers for AI Tasks
  const executeAITaskSim = (
    type: AudioProcessingTask['type'],
    name: string,
    onFinish: (newItem: AudioTrackItem) => void
  ) => {
    // Check processing queue limits
    if (tasks.filter(t => t.status === 'processing').length >= 3) {
      triggerToast('error', 'Antrean pemrosesan AI Audio Studio penuh (maksimal 3 pararel)!');
      return;
    }

    const taskId = `task-${Date.now()}`;
    const newTask: AudioProcessingTask = {
      id: taskId,
      name,
      type,
      status: 'pending',
      progress: 0,
      startedAt: new Date().toLocaleTimeString(),
      duration: musicDuration,
      estimatedRemainingSec: 8
    };

    serviceRef.current.addTask(newTask);
    refreshAllData();
    triggerToast('info', `Menginisiasi Tugas AI: "${name}"`);

    // Simulate progressive render
    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      if (progress < 100) {
        serviceRef.current.updateTaskProgress(taskId, progress, 'processing');
        refreshAllData();
      } else {
        clearInterval(interval);
        // Completed - generate mock result item
        const finalDuration = type === 'music_gen' ? musicDuration : (type === 'tts_gen' ? 35 : 15);
        const itemType = type === 'music_gen' ? 'music' : (type === 'tts_gen' || type === 'voice_clone' ? 'voice' : 'sfx');
        
        const finalItem: AudioTrackItem = {
          id: `audio-${Date.now()}`,
          name: `${name} (AI Master Output)`,
          type: itemType,
          duration: finalDuration,
          waveform: generateWaveform(Math.random() * 5, 100),
          genre: itemType === 'music' ? musicGenre : undefined,
          mood: itemType === 'music' ? musicMood : undefined,
          language: itemType === 'voice' ? voiceLanguage : undefined,
          speaker: itemType === 'voice' ? voiceSpeaker : undefined,
          tags: itemType === 'music' ? ['ai', 'synthesized', musicStyle] : ['ai-studio', 'soundcape'],
          isFavorite: false,
          createdAt: new Date().toLocaleString().slice(0, 16),
          fileSizeMB: parseFloat(((finalDuration * 0.05) + Math.random() * 0.2).toFixed(2))
        };

        serviceRef.current.addLibraryItem(finalItem);
        serviceRef.current.updateTaskProgress(taskId, 100, 'completed');
        refreshAllData();
        triggerToast('success', `Selesai Mensitesis: ${name}! Berkas ditambahkan ke Audio Library.`);
        onFinish(finalItem);
      }
    }, 1500);
  };

  // Generate Music handler
  const handleGenerateMusic = () => {
    executeAITaskSim(
      'music_gen',
      `Synth ${musicGenre} [${musicKey} ${musicScale}]`,
      (item) => {
        // Automatically place on Music timeline track
        serviceRef.current.updateTimelineTrackItem('track-music', item);
        refreshAllData();
        triggerToast('success', 'Secara otomatis disematkan pada Trek Multi-track Music.');
      }
    );
  };

  // Generate Voice handler
  const handleGenerateVoice = () => {
    if (!voiceText.trim()) {
      triggerToast('error', 'Masukkan naskah naskah dialog vokal terlebih dahulu!');
      return;
    }
    executeAITaskSim(
      'tts_gen',
      `Dialog: ${voiceText.slice(0, 20)}... (${voiceSpeaker})`,
      (item) => {
        serviceRef.current.updateTimelineTrackItem('track-voice', item);
        refreshAllData();
        triggerToast('success', 'Secara otomatis disematkan pada Trek Multi-track Voice.');
      }
    );
  };

  // Generate SFX handler
  const handleGenerateSFX = () => {
    executeAITaskSim(
      'sfx_gen',
      `Efek SFX: ${sfxPrompt.slice(0, 25)} [${sfxCategory}]`,
      (item) => {
        serviceRef.current.updateTimelineTrackItem('track-sfx', item);
        refreshAllData();
        triggerToast('success', 'Secara otomatis disematkan pada Trek Multi-track Effects.');
      }
    );
  };

  // Voice Cloning setup simulator
  const handleVoiceCliningAction = () => {
    if (!voiceClonedNameInput.trim()) {
      triggerToast('error', 'Silakan tentukan identitas nama model kloning suara!');
      return;
    }
    setIsCloningAudio(true);
    triggerToast('info', 'Menganalisis sampel audio mikrofon Anda (durasi 15 detik)...');
    
    setTimeout(() => {
      const clonedId = `cs-${Date.now()}`;
      const newCloned = {
        id: clonedId,
        name: `Suara ${voiceClonedNameInput} (Kloning)`,
        sampleSec: 15
      };
      setClonedSpeakers(prev => [...prev, newCloned]);
      setVoiceSpeaker(newCloned.name); // select newly cloned speaker
      setIsCloningAudio(false);
      setVoiceClonedNameInput('');
      triggerToast('success', `Sukses Melakukan Kloning Suara: ${newCloned.name}! Tersedia di daftar panel.`);
    }, 3000);
  };

  // Voice Speech to Text Analysis
  const handleVoiceEnhancementsSTT = () => {
    triggerToast('info', 'Mengevaluasi lafal kalimat dari trek vokal timeline...');
    setTimeout(() => {
      setSttResultText(`[Transkripsi Sukses — Deteksi Bahasa Indonesia]: "${voiceText}"`);
      triggerToast('success', 'Transkripsi audio diselesaikan dengan akurasi 98.4%');
    }, 2000);
  };

  // Generic processing tasks (Noise reduction, isolation, enhancement)
  const handlePerformSpecialEnhancements = (mode: 'enhance' | 'noise' | 'isolate') => {
    let taskName = '';
    if (mode === 'enhance') taskName = 'Restore Voice Fidelity UHD';
    if (mode === 'noise') taskName = 'De-noise Reduksi Kebisingan Semenanjung';
    if (mode === 'isolate') taskName = 'Isolasi Trek Vokal Vokal';

    executeAITaskSim(
      mode === 'enhance' ? 'enhance' : (mode === 'noise' ? 'noise_reduce' : 'separation'),
      taskName,
      (item) => {
        triggerToast('success', `Tindakan penyempurnaan selesai: ${item.name}`);
      }
    );
  };

  // Timeline Markers System
  const handleAddMarker = () => {
    if (!activeMarkerInput.trim()) {
      triggerToast('error', 'Masukkan label marker terlebih dahulu!');
      return;
    }
    const newMarker: AudioMarker = {
      id: `mark-${Date.now()}`,
      time: playheadTime,
      label: activeMarkerInput,
      color: activeMarkerColor
    };
    serviceRef.current.addMarker(newMarker);
    refreshAllData();
    setActiveMarkerInput('');
    triggerToast('success', `Marker baru ditambahkan di ${playheadTime}s`);
  };

  const handleDeleteMarker = (id: string) => {
    serviceRef.current.deleteMarker(id);
    refreshAllData();
    triggerToast('info', 'Marker dihapus.');
  };

  // Multitrack Action Triggers (Split, Trim, Fade)
  const handleSplitTrackActive = () => {
    if (!selectedTrackId) {
      triggerToast('error', 'Silakan pilih wadah trek timeline terlebih dahulu!');
      return;
    }
    const targetTrack = timelineTracks.find(t => t.id === selectedTrackId);
    if (!targetTrack || !targetTrack.activeItem) {
      triggerToast('error', 'Trek kosong! Tidak ada klip audio untuk di-split.');
      return;
    }

    if (playheadTime <= 0 || playheadTime >= targetTrack.activeItem.duration) {
      triggerToast('error', `Gagal Split! Playhead berada di luar jangkauan klip aktif (${playheadTime}s).`);
      return;
    }

    const firstSegmentDuration = playheadTime;
    const secondSegmentDuration = targetTrack.activeItem.duration - playheadTime;

    triggerToast('success', `Sukses Memotong Trek! Segmen 1 (${firstSegmentDuration}s), Segmen 2 (${secondSegmentDuration}s).`);
    
    // Simulate updating duration of active item on timeline
    const updated = {
      ...targetTrack.activeItem,
      name: `${targetTrack.activeItem.name} (Part 1)`,
      duration: firstSegmentDuration
    };
    
    serviceRef.current.updateTimelineTrackItem(selectedTrackId as any, updated);
    refreshAllData();
  };

  // Drag simulation / Add from library directly to active track slot
  const handleAddLibraryToTrack = (item: AudioTrackItem, trackId: 'track-music' | 'track-voice' | 'track-sfx') => {
    serviceRef.current.updateTimelineTrackItem(trackId, item);
    refreshAllData();
    triggerToast('success', `Klip "${item.name}" berhasil dipasang pada ${trackId}.`);
  };

  const handleRemoveTrackItem = (trackId: 'track-music' | 'track-voice' | 'track-sfx') => {
    serviceRef.current.updateTimelineTrackItem(trackId, null);
    refreshAllData();
    triggerToast('info', `Trek draf pada ${trackId} dibersihkan.`);
  };

  // Preset quick layout downloads
  const handleExportAudioFormat = (format: string) => {
    triggerToast('info', `Mengkompilasi render draf trek suara format: .${format}...`);
    setTimeout(() => {
      triggerToast('success', `Mastering selesai! Mengunduh berkas nusantaravision_render_${Date.now()}.${format}`);
    }, 2000);
  };

  // ZIP Package downloader with meta
  const handleExportZipPackageMeta = () => {
    triggerToast('info', `Mengindeks seluruh berekor data mentah multi-track...`);
    setTimeout(() => {
      // Create metadata manifest text
      const manifest = {
        application: 'NusantaraVision AI Studio',
        phase: '13.0',
        tracks: timelineTracks,
        markers,
        storageUsageMB: storageUsage,
        timestamp: new Date().toISOString()
      };
      const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(manifest, null, 2));
      const anchorNode = document.createElement('a');
      anchorNode.setAttribute('href', jsonStr);
      anchorNode.setAttribute('download', 'nusantaravision_studio_manifest.json');
      document.body.appendChild(anchorNode);
      anchorNode.click();
      anchorNode.remove();

      triggerToast('success', 'Paket ZIP & Nusantara manifest.json berhasil diunduh.');
    }, 1500);
  };

  // Filtered lists matching libraries
  const filteredLibraryItems = library.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(libSearch.toLowerCase()) || 
                          item.tags.some(t => t.toLowerCase().includes(libSearch.toLowerCase()));
    const matchesType = libTypeFilter === 'all' || item.type === libTypeFilter;
    const matchesFav = !libFavFilter || item.isFavorite;
    return matchesSearch && matchesType && matchesFav;
  });

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[750px] relative overflow-hidden" id="audio-music-studio-workspace">
      
      {/* Dynamic Toast Elements */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="studio-toasts">
        {toasts.map(toast => (
          <div key={toast.id} className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md animate-[slideIn_0.2s_ease-out] flex gap-3 pointer-events-auto ${
            toast.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
            toast.type === 'error' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
            'bg-slate-900/95 border-violet-500/40 text-violet-200'
          }`}>
            <div className="shrink-0 pt-0.5">
              {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Info className="w-4 h-4" />}
            </div>
            <p className="text-[11px] font-medium leading-relaxed">{toast.text}</p>
          </div>
        ))}
      </div>

      {/* HEADER CONTROLS AND PERFORMANCE TELEMETRY SECTION */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-violet-600/10 to-transparent border border-violet-500/20 text-violet-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Audio & Music Studio
              </h3>
              <span className="px-2 py-0.5 bg-violet-500/10 border border-violet-400/20 text-violet-400 text-[9px] font-mono font-bold rounded-full select-none">Phase 13.0</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Modern Text-to-Music synthesis, Vocals TTS Engine, Multi-track envelope automated timeline, and storage vaults.</p>
          </div>
        </div>

        {/* METRICS HUB DASHBOARD */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto bg-slate-900/40 border border-slate-900 rounded-2xl p-2.5">
          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Total Vault Storage</span>
            <span className="text-xs font-bold font-mono text-slate-200 mt-0.5 block">{storageUsage} MB</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left sm:border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Tugas Antrean</span>
            <span className="text-xs font-bold font-mono text-amber-400 mt-0.5 block">
              {tasks.filter(t => t.status === 'pending' || t.status === 'processing').length} aktif
            </span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Rasio Efisiensi</span>
            <span className="text-xs font-bold font-mono text-emerald-400 mt-0.5 block">12.5x Faster</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Kualitas Master</span>
            <span className="text-xs font-bold font-mono text-cyan-400 mt-0.5 block">FLAC 32-bit</span>
          </div>
        </div>
      </div>

      {/* CORE TIMELINE AUDIO PLAYHEAD HUD CONTROLLER */}
      <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all ${
              isPlaying 
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20' 
                : 'bg-violet-500 text-slate-100 hover:bg-violet-400 shadow-lg shadow-violet-500/20'
            }`}
            title={isPlaying ? 'Pause Timeline' : 'Sintesis Playback'}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setPlayheadTime(0);
              triggerToast('info', 'Playhead direset ke 0s.');
            }}
            className="w-10 h-10 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl flex items-center justify-center cursor-pointer text-slate-350 hover:text-white transition-colors"
            title="Reset ke awal"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="border-l border-slate-900 h-8 mx-1" />

          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-slate-500 uppercase leading-none">Playhead Pointer</span>
            <span className="text-md font-bold font-mono text-slate-100 mt-1 flex items-baseline gap-0.5">
              {playheadTime}s <span className="text-[10px] text-slate-500">/ {maxTimelineDuration}s</span>
            </span>
          </div>
        </div>

        {/* METERS BAR ANIMATED SIMULATOR */}
        <div className="flex items-center gap-1 bg-slate-900/30 border border-slate-900 p-2 rounded-xl">
          <div className="flex flex-col justify-between h-8 shrink-0 select-none">
            <span className="text-[7.5px] font-mono text-slate-500 leading-none">L</span>
            <span className="text-[7.5px] font-mono text-slate-500 leading-none">R</span>
          </div>
          <div className="w-32 md:w-44 flex flex-col gap-1.5 justify-center">
            {/* Left Channel */}
            <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden flex gap-0.5">
              <div className="bg-emerald-500 h-full rounded-r transition-all" style={{ width: isPlaying ? `${50 + Math.random() * 45}%` : '15%' }} />
              <div className="bg-amber-500 h-full rounded transition-all" style={{ width: isPlaying ? `${Math.random() * 5}%` : '0%' }} />
            </div>
            {/* Right Channel */}
            <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden flex gap-0.5">
              <div className="bg-emerald-500 h-full rounded-r transition-all" style={{ width: isPlaying ? `${45 + Math.random() * 50}%` : '12%' }} />
              <div className="bg-amber-500 h-full rounded transition-all" style={{ width: isPlaying ? `${Math.random() * 8}%` : '0%' }} />
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-400 font-bold ml-1.5 select-none">{isPlaying ? '-6.8 dB' : '-Infinity'}</span>
        </div>

        {/* MARKERS SETUP BAR HUD */}
        <div className="flex items-center gap-2 text-xs w-full md:w-auto">
          <input
            type="text"
            placeholder="Tambah Marker di Posisi..."
            value={activeMarkerInput}
            onChange={(e) => setActiveMarkerInput(e.target.value)}
            className="flex-1 md:w-48 bg-slate-950 border border-slate-900 px-3 py-1.5 text-[11px] rounded-xl text-slate-200 focus:outline-none"
          />
          <select
            value={activeMarkerColor}
            onChange={(e) => setActiveMarkerColor(e.target.value)}
            className="bg-slate-900 border border-slate-900 p-1.5 rounded-lg text-slate-300"
          >
            <option value="#10B981">Green</option>
            <option value="#F59E0B">Orange</option>
            <option value="#A855F7">Purple</option>
            <option value="#EF4444">Red</option>
          </select>
          <button
            onClick={handleAddMarker}
            className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-500 text-slate-100 font-semibold text-[11px] rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Mark
          </button>
        </div>

      </div>

      {/* THREE PANELS STUDIO SECTIONS TAB SELECTOR */}
      <div className="flex bg-slate-900/50 p-1 border border-slate-900 rounded-2xl select-none">
        {[
          { id: 'music', label: 'AI Music Generator', icon: <Music className="w-4 h-4 text-violet-400" /> },
          { id: 'voice', label: 'AI Voice & Speech Studio', icon: <Mic className="w-4 h-4 text-emerald-400" /> },
          { id: 'sfx', label: 'AI Sound Effects (SFX)', icon: <Sliders className="w-4 h-4 text-amber-400" /> },
          { id: 'timeline', label: 'Multi-Track Timeline Editor', icon: <Layers className="w-4 h-4 text-cyan-400" /> },
          { id: 'library', label: 'Central Audio Vault Explorer', icon: <FolderOpen className="w-4 h-4 text-slate-400" /> }
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setStudioSubTab(tb.id as any);
              triggerToast('info', `Tab diubah ke: ${tb.label}`);
            }}
            className={`flex-1 py-3 text-[11.5px] font-bold tracking-wider leading-none rounded-xl cursor-pointer transition-all flex flex-col md:flex-row items-center justify-center gap-2 ${
              studioSubTab === tb.id 
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-md ring-1 ring-violet-500/10' 
                : 'text-slate-450 hover:text-slate-200'
            }`}
          >
            {tb.icon}
            <span className="hidden md:inline">{tb.label}</span>
          </button>
        ))}
      </div>

      {/* ACTIVE STUDIO SUB-TAB PANEL */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* COLUMN LEFT (COLSPAN 8) -> INPUT FORM OR TIMELINE CONTROLLER */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          
          {/* TAB 1: MUSIC GENERATOR */}
          {studioSubTab === 'music' && (
            <div className="bg-slate-900/35 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              <div className="border-b border-slate-905 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Music className="w-5 h-5 text-violet-400" /> Text / Style to AI Music Transformer
                </h4>
                <p className="text-xs text-slate-400 mt-1">Sintesis komposisi musik orisinal dengan tempo, skala tangga nada nusantara, dan instrumen digital bawaan.</p>
              </div>

              {/* Text Input Prompt */}
              <div className="flex flex-col gap-2">
                <label className="text-[11.5px] font-semibold text-slate-350 flex items-center justify-between">
                  <span>Skenario Prompt Deskripsi Musik:</span>
                  <span className="text-slate-500 font-mono text-[10px]">Model: MuseGen 3.5-High</span>
                </label>
                <textarea
                  value={musicPrompt}
                  onChange={(e) => setMusicPrompt(e.target.value)}
                  placeholder="Contoh: Gamelan majestic combined with slow heavy ambient lofi..."
                  className="bg-slate-950 border border-slate-900 p-4 rounded-xl text-xs text-slate-200 h-24 focus:outline-none w-full"
                />
              </div>

              {/* Music Tuner Properties Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">Genre Cetakan:</span>
                  <select
                    value={musicGenre}
                    onChange={(e) => setMusicGenre(e.target.value)}
                    className="bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-xs text-slate-250 focus:outline-none"
                  >
                    <option value="Gamelan Suling Epic">Gamelan Suling Epic</option>
                    <option value="Scream Cybermetal">Scream Cyberpunk</option>
                    <option value="Orchestra Javanese Symphony">Orchestra Javanese Symphony</option>
                    <option value="Ethnic Flute Ambient">Ethnic Flute Ambient</option>
                    <option value="Balinese Kecak Core">Balinese Kecak Industrial</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">Pola Vibrasi Instrumen:</span>
                  <select
                    value={musicInstrument}
                    onChange={(e) => setMusicInstrument(e.target.value)}
                    className="bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-xs text-slate-250 focus:outline-none"
                  >
                    <option value="Suling & Gamelan Gong">Suling & Gamelan Gong</option>
                    <option value="Sasando String Plucks">Sasando String Plucks</option>
                    <option value="Synthetic Cinematic String">Synthetic Cinematic String</option>
                    <option value="Deep Bass Kulkul Drum">Deep Bass Kulkul Drum</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">Preset Mood Vibe:</span>
                  <select
                    value={musicMood}
                    onChange={(e) => setMusicMood(e.target.value)}
                    className="bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-xs text-slate-250 focus:outline-none"
                  >
                    <option value="Cinematic">Misterius Sinematik</option>
                    <option value="Energetik">Heroik Semangat</option>
                    <option value="Rileks">Meditasi Damai</option>
                    <option value="Melankolis">Kepedihan Reruntuhan</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-400">Tempo Kecepatan (BPM):</span>
                    <span className="font-mono text-violet-400 font-bold">{musicTempo} BPM</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={180}
                    value={musicTempo}
                    onChange={(e) => setMusicTempo(Number(e.target.value))}
                    className="w-full accent-violet-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Largo (60)</span>
                    <span>Andante</span>
                    <span>Presto (180)</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">Tangga Nada (Key & Scale):</span>
                  <div className="flex gap-1">
                    <select
                      value={musicKey}
                      onChange={(e) => setMusicKey(e.target.value)}
                      className="bg-slate-950 border border-slate-900 p-2 rounded-xl text-xs text-slate-250 w-2/3"
                    >
                      <option value="C-Pentatonic">C-Pentatonic</option>
                      <option value="E-Minor Pelog">E-Minor Pelog</option>
                      <option value="G-Pentatonic">G-Pentatonic</option>
                      <option value="A-Aeolian Slendro">A-Aeolian Slendro</option>
                    </select>
                    <select
                      value={musicScale}
                      onChange={(e) => setMusicScale(e.target.value)}
                      className="bg-slate-950 border border-slate-900 p-2 rounded-xl text-xs text-slate-250 w-1/3 text-center"
                    >
                      <option value="Manyura">Manyura</option>
                      <option value="Slendro">Slendro</option>
                      <option value="Pelog">Pelog</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-400">Durasi Lagu:</span>
                    <span className="font-mono text-emerald-400 font-bold">{musicDuration} Detik</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={180}
                    step={5}
                    value={musicDuration}
                    onChange={(e) => setMusicDuration(Number(e.target.value))}
                    className="w-full accent-emerald-400 h-1 bg-slate-950 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Clip (15s)</span>
                    <span>Full Track (180s)</span>
                  </div>
                </div>

              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-slate-900 pt-5">
                {!apiKeyExists ? (
                  <span className="text-[11px] text-rose-450 font-semibold uppercase tracking-wide">
                    Please configure an AI Provider first.
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500 italic">Sintesis memakan waktu ~6 detik menggunakan cluster multi-gpu</span>
                )}
                <button
                  onClick={handleGenerateMusic}
                  disabled={!apiKeyExists}
                  className="px-6 py-3 bg-violet-600 hover:bg-violet-500 font-bold text-xs text-slate-100 rounded-xl cursor-pointer flex items-center gap-2 shadow-lg shadow-violet-500/10 disabled:opacity-40"
                >
                  <Sparkles className="w-4 h-4 animate-spin-pulse" /> Sintesis AI Music
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: AI VOICE & CLONING STUDIO */}
          {studioSubTab === 'voice' && (
            <div className="bg-slate-900/35 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-6">
              
              {/* STT / TTS Sub-navigation toggle */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <Mic className="w-5 h-5 text-emerald-400" />
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                    Vocal Synthesis & TTS Studio
                  </h4>
                </div>
                <div className="flex bg-slate-950 p-1 border border-slate-900 rounded-xl">
                  {['Text-to-Speech', 'Voice Clone Suite', 'Voice FX UHD'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        triggerToast('info', `Mode Voice diubah: ${mode}`);
                      }}
                      className="px-3 py-1 text-[10px] font-bold rounded-lg cursor-pointer bg-slate-900 text-slate-100"
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main TTS Input section */}
              <div className="flex flex-col gap-4">
                
                <div className="flex flex-col gap-2">
                  <span className="text-[11.5px] font-semibold text-slate-350">Naskah Penuturan (Text to Speech):</span>
                  <textarea
                    value={voiceText}
                    onChange={(e) => setVoiceText(e.target.value)}
                    placeholder="Masukkan kalimat bahasa Indonesia atau multibahasa..."
                    className="bg-slate-950 border border-slate-900 p-3 h-20 text-xs text-slate-200 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <Languages className="w-3.5 h-3.5 text-violet-400" /> Dukungan Bahasa (Multi-lingual):
                    </span>
                    <select
                      value={voiceLanguage}
                      onChange={(e) => {
                        setVoiceLanguage(e.target.value);
                        triggerToast('info', `Bahasa terpilih: .${e.target.value.toUpperCase()}`);
                      }}
                      className="bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-xs text-slate-250 focus:outline-none"
                    >
                      <option value="id">Bahasa Indonesia (Native ID)</option>
                      <option value="en">English (US Accent Model)</option>
                      <option value="jv">Bahasa Jawa (Javanese Accented)</option>
                      <option value="su">Bahasa Sunda (Sundanese Accented)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">Sampel Profile Karakter Suara:</span>
                    <select
                      value={voiceSpeaker}
                      onChange={(e) => setVoiceSpeaker(e.target.value)}
                      className="bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-xs text-slate-250 focus:outline-none"
                    >
                      <option value="Budi (Javanese Baritone)">Budi (Javanese Baritone)</option>
                      <option value="Drupadi (Sundanese Alto)">Drupadi (Sundanese Alto)</option>
                      <option value="Sari (Sweet Indonesian Soprano)">Sari (Indonesian Soprano)</option>
                      {clonedSpeakers.map(cs => (
                        <option key={cs.id} value={cs.name}>{cs.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    {!apiKeyExists && (
                      <span className="text-[9px] text-rose-450 font-bold uppercase text-center block leading-tight">
                        Please configure an AI Provider first.
                      </span>
                    )}
                    <button
                      onClick={handleGenerateVoice}
                      disabled={!apiKeyExists}
                      className="w-full h-[38px] bg-emerald-500 hover:bg-emerald-400 font-bold text-xs text-slate-950 rounded-xl cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 disabled:opacity-40"
                    >
                      <Sliders className="w-4 h-4 text-slate-950" /> Sintesis vocal TTS
                    </button>
                  </div>

                </div>

              </div>

              {/* VOICE CLONING (ARCHITECTURE ARCH) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-950 p-4 border border-slate-900 rounded-2.5xl">
                
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                    <Shield className="w-4 h-4 text-violet-400" /> Cloning Vocals Lab (Arsitektur Aman)
                  </span>
                  <p className="text-[10.5px] text-slate-400 leading-relaxed">
                    Arsitektur kloning audio zero-shot real-time NusantaraVision. Rekam cuplikan sampel vokal Anda selama 15 detik untuk membuat model text-to-speech personal secara instan.
                  </p>
                  
                  <div className="flex gap-2.5 mt-2">
                    <input
                      type="text"
                      placeholder="Identitas Profil Suara..."
                      value={voiceClonedNameInput}
                      onChange={(e) => setVoiceClonedNameInput(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-850 px-3 py-1.5 text-xs text-slate-200 rounded-xl focus:outline-none"
                    />
                    <button
                      onClick={handleVoiceCliningAction}
                      disabled={isCloningAudio}
                      className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 text-slate-100 font-bold text-xs rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {isCloningAudio ? 'Proses...' : 'Mulai Cloning'}
                    </button>
                  </div>
                </div>

                {/* SPECIAL ENHANCEMENTS BOX */}
                <div className="border-l border-slate-900 pl-0 md:pl-5 flex flex-col gap-3 justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                      Enhancement Studio
                    </span>
                    <span className="text-[8px] bg-blue-500/10 text-blue-400 border border-blue-500/30 px-1 py-0.2 rounded font-mono">Latent Pro</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handlePerformSpecialEnhancements('enhance')}
                      className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-300 text-[9.5px] font-bold rounded-lg flex flex-col items-center gap-1 text-center cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-violet-400" /> Optimize Clarity
                    </button>
                    <button
                      onClick={() => handlePerformSpecialEnhancements('noise')}
                      className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-300 text-[9.5px] font-bold rounded-lg flex flex-col items-center gap-1 text-center cursor-pointer transition-colors"
                    >
                      <VolumeX className="w-3.5 h-3.5 text-rose-400" /> Reduce Noise
                    </button>
                    <button
                      onClick={() => handlePerformSpecialEnhancements('isolate')}
                      className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-300 text-[9.5px] font-bold rounded-lg flex flex-col items-center gap-1 text-center cursor-pointer transition-colors"
                    >
                      <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Vocal Split
                    </button>
                  </div>

                  {/* Speech to Text Transcribe Button */}
                  <div className="flex items-center justify-between gap-1.5 text-[10.5px]">
                    <span className="text-slate-500 italic block leading-tight truncate max-w-[140px]">{sttResultText}</span>
                    <button
                      onClick={handleVoiceEnhancementsSTT}
                      className="shrink-0 text-violet-400 font-bold hover:text-violet-300 underline cursor-pointer"
                    >
                      Transkrip Audio
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 3: AI SOUND EFFECTS */}
          {studioSubTab === 'sfx' && (
            <div className="bg-slate-900/35 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-6">
              
              <div className="border-b border-slate-905 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-amber-400" /> AI Sound Effects & Ambience Generator
                </h4>
                <p className="text-xs text-slate-400 mt-1">Ubah skenario deskripsi alam, fiksi fantasi, maupun antar-muka UI menjadi efek suara stereo resolusi tinggi.</p>
              </div>

              {/* Prompt bar */}
              <div className="flex flex-col gap-2">
                <label className="text-[11.5px] font-semibold text-slate-350">Prompt Khusus Efek SFX:</label>
                <textarea
                  value={sfxPrompt}
                  onChange={(e) => setSfxPrompt(e.target.value)}
                  placeholder="Contoh: Reruntuhan gerbang kayu kuno berderit ditiup angin sepoi..."
                  className="bg-slate-950 border border-slate-900 p-3 text-xs text-slate-200 rounded-xl focus:outline-none h-16 w-full"
                />
              </div>

              {/* Category selector grid */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                {[
                  { id: 'cinematic', label: 'Sinematik FX' },
                  { id: 'nature', label: 'Suara Alam' },
                  { id: 'city', label: 'Kota Ambience' },
                  { id: 'fantasy', label: 'Fantasy FX' },
                  { id: 'ui', label: 'Sound UI' },
                  { id: 'custom', label: 'Kustom AI' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSfxCategory(cat.id as any);
                      triggerToast('info', `Kategori terpilih: ${cat.label}`);
                    }}
                    className={`p-2.5 border rounded-xl text-center text-xs font-bold transition-all cursor-pointer ${
                      sfxCategory === cat.id
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-black'
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Advanced Parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-950 p-4 border border-slate-900 rounded-2.5xl">
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-400">Intensitas Resonansi Efek:</span>
                    <span className="font-mono text-amber-400 font-bold">{sfxToneStrength}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={sfxToneStrength}
                    onChange={(e) => setSfxToneStrength(Number(e.target.value))}
                    className="w-full h-1 accent-amber-500 bg-slate-900 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-400">Dimensi Spasial:</span>
                  <div className="flex gap-2">
                    {['Stereo Field', 'Ambisonics 3D Binaural'].map(dKey => (
                      <button
                        key={dKey}
                        onClick={() => triggerToast('info', `Model spasial diubah: ${dKey}`)}
                        className="flex-1 bg-slate-900 hover:bg-slate-850 p-1.5 rounded-lg text-[10.5px] font-bold text-slate-350 cursor-pointer"
                      >
                        {dKey}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Submit panel */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                {!apiKeyExists && (
                  <span className="text-[11px] text-rose-450 font-semibold uppercase tracking-wide">
                    Please configure an AI Provider first.
                  </span>
                )}
                <button
                  onClick={handleGenerateSFX}
                  disabled={!apiKeyExists}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/10 disabled:opacity-40"
                >
                  <Sliders className="w-4 h-4 text-slate-950" /> Sintesis AI Efek Suara
                </button>
              </div>

            </div>
          )}

          {/* TAB 4: MULTI-TRACK AUDIO TIMELINE EDITOR */}
          {studioSubTab === 'timeline' && (
            <div className="bg-slate-900/35 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-5">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-905 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-cyan-400" /> Linear Multi-Track Timeline & Waveforms
                  </h4>
                  <p className="text-[10.5px] text-slate-500 mt-0.5">Edit porsi durasi trim, atur split draf penyingkronan, dan sesuaikan volume automation enveloper.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSplitTrackActive}
                    className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-[10.5px] font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                    title="Potong trek visual di playhead saat ini"
                  >
                    <Split className="w-3.5 h-3.5" /> Split Klip
                  </button>
                </div>
              </div>

              {/* MULTI-TRACK STAGE AREA */}
              <div className="flex flex-col gap-3 select-none" id="linear-timeline-stage">
                
                {/* Timeline Axis Seconds marker indicators overlay */}
                <div className="h-6 bg-slate-950/60 border border-slate-900 rounded-xl relative flex items-center px-4 overflow-hidden">
                  <div className="absolute top-0 bottom-0 border-l border-amber-500 z-20 pointer-events-none" style={{ left: `${Math.min(95, (playheadTime / maxTimelineDuration) * 100)}%` }}>
                    <span className="bg-amber-500 text-slate-950 text-[8px] font-mono px-1 py-0.2 rounded font-extrabold absolute top-0 -translate-x-1/2">
                      {playheadTime}s
                    </span>
                  </div>
                  <div className="w-full flex justify-between font-mono text-[9px] text-slate-500 px-3 pr-8">
                    {[0, 15, 30, 45, 60, 75, 90].map(sec => (
                      <span key={sec}>{sec}s</span>
                    ))}
                  </div>
                </div>

                {/* VISUAL TRACK 1: MUSIC */}
                {timelineTracks.map(track => {
                  const isTrackSelected = selectedTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`flex flex-col md:flex-row gap-3 p-3.5 border rounded-2.5xl transition-all cursor-pointer ${
                        isTrackSelected
                          ? 'bg-slate-900 border-cyan-500/40 ring-1 ring-cyan-500/10'
                          : 'bg-slate-950/40 border-slate-900 hover:border-slate-800'
                      }`}
                    >
                      {/* Controller Column */}
                      <div className="md:w-44 shrink-0 flex flex-col justify-between gap-2 border-r border-slate-900/40 pr-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-200 flex items-center gap-1">
                            {track.type === 'music' && <Music className="w-3.5 h-3.5 text-violet-400" />}
                            {track.type === 'voice' && <Mic className="w-3.5 h-3.5 text-emerald-400" />}
                            {track.type === 'sfx' && <Sliders className="w-3.5 h-3.5 text-amber-400" />}
                            {track.name.split(' ')[1]}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveTrackItem(track.id);
                            }}
                            className="p-1 text-slate-650 hover:text-rose-400 transition-colors"
                            title="Bersihkan isi trek slot"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Trim controller panel */}
                        <div className="flex flex-col gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-900">
                          <div className="flex justify-between text-[8px] font-mono text-slate-450 leading-none">
                            <span>Vol: {track.settings.volume}%</span>
                            <span>{track.activeItem ? `${track.settings.trimStart}-${track.settings.trimEnd}s` : 'Empty'}</span>
                          </div>
                          
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={track.settings.volume}
                            onChange={(e) => {
                              serviceRef.current.updateTrackVolume(track.id, Number(e.target.value));
                              refreshAllData();
                            }}
                            className="w-full h-1 accent-cyan-400 bg-slate-900 cursor-pointer"
                          />
                        </div>

                        <div className="flex items-center gap-1 select-none">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              serviceRef.current.toggleTrackMute(track.id);
                              refreshAllData();
                            }}
                            className={`px-1.5 py-0.5 text-[8.5px] font-mono font-bold border rounded ${
                              track.settings.muted 
                                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40' 
                                : 'bg-slate-900 text-slate-500 border-slate-800'
                            }`}
                          >
                            MUTE
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              serviceRef.current.toggleTrackSolo(track.id);
                              refreshAllData();
                            }}
                            className={`px-1.5 py-0.5 text-[8.5px] font-mono font-bold border rounded ${
                              track.settings.solo 
                                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' 
                                : 'bg-slate-900 text-slate-500 border-slate-800'
                            }`}
                          >
                            SOLO
                          </button>
                        </div>
                      </div>

                      {/* Waveform Renderer Track bar Column */}
                      <div className="flex-1 min-h-[70px] bg-slate-950 border border-slate-900 rounded-xl relative overflow-hidden flex items-center px-2">
                        {track.activeItem ? (
                          <div className="w-full h-full flex items-center justify-between gap-[1px]">
                            {/* Render waveform points */}
                            {track.activeItem.waveform.map((pt, idx) => (
                              <div
                                key={idx}
                                className={`flex-1 rounded-full transition-all ${
                                  idx / 100 < playheadTime / track.activeItem!.duration
                                    ? (track.type === 'music' ? 'bg-violet-500/80' : track.type === 'voice' ? 'bg-emerald-500/80' : 'bg-amber-500/80')
                                    : 'bg-slate-800'
                                }`}
                                style={{ height: `${Math.round(pt * 100)}%` }}
                              />
                            ))}
                            {/* Overlay Title of internal item */}
                            <div className="absolute top-2 left-2 bg-slate-950/80 border border-slate-900 px-2 py-0.5 rounded text-[8.5px] font-mono text-slate-300">
                              {track.activeItem.name} — ({track.activeItem.duration}s)
                            </div>
                            
                            {/* Active trim overlay indicator guides */}
                            <div className="absolute top-0 bottom-0 left-0 bg-slate-900/10 border-r border-slate-700 w-2 pointer-events-none" />
                            <div className="absolute top-0 bottom-0 right-0 bg-slate-900/10 border-l border-slate-700 w-3 pointer-events-none" />

                            {/* Vol Envelope Automation visualization curve points line */}
                            <div className="absolute bottom-1 right-2 w-full flex justify-end gap-1 pointer-events-none opacity-40">
                              <span className="text-[7.5px] font-mono text-slate-500">Envelope: Auto Side-chain</span>
                            </div>
                          </div>
                        ) : (
                          <div className="w-full text-center py-4 flex flex-col items-center justify-center gap-1.5 select-none">
                            <span className="text-[10px] text-slate-650 tracking-wider uppercase font-mono">Trek Slot Kosong</span>
                            <span className="text-[9.5px] text-slate-650">Kunjungi Audio Vault untuk menyematkan ke mari, atau sintesis AI baru.</span>
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}

              </div>

              {/* TIMELINE MARKERS LOGS OVERVIEW LIST */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col gap-2">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-violet-400" /> Penunjuk Waktu / Marker Terpasang
                </span>
                {markers.length === 0 ? (
                  <span className="text-[10px] text-slate-600 block">Tidak ada penunjuk di timeline.</span>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {markers.map(m => (
                      <div
                        key={m.id}
                        className="flex items-center gap-2 px-2.5 py-1 bg-slate-900 border border-slate-850 rounded-xl text-[10px]"
                        style={{ borderLeft: `3px solid ${m.color}` }}
                      >
                        <span className="font-mono text-slate-450">{m.time}s:</span>
                        <span className="font-bold text-slate-250">{m.label}</span>
                        <button
                          onClick={() => handleDeleteMarker(m.id)}
                          className="text-slate-650 hover:text-rose-450 transition-colors"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 5: AUDIO VAULT EXPLORER */}
          {studioSubTab === 'library' && (
            <div className="bg-slate-900/35 border border-slate-900 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-905 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-indigo-400" /> Central Audio Vault Manager & Search
                </h4>
                <p className="text-xs text-slate-400 mt-1">Gudang media terpadu berisi musik latar, vokal tts, kloningan audio, serta efek sfx digital Anda.</p>
              </div>

              {/* Filtering Controls Row */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-950 p-3.5 border border-slate-900 rounded-2xl">
                
                <div className="flex-1 flex items-center gap-2 bg-slate-900 border border-slate-850 rounded-xl px-3 py-1.5 focus-within:border-slate-700">
                  <Search className="w-4 h-4 text-slate-550 shrink-0" />
                  <input
                    type="text"
                    placeholder="Cari file master atau tag musik..."
                    value={libSearch}
                    onChange={(e) => setLibSearch(e.target.value)}
                    className="bg-transparent border-none text-xs text-slate-250 focus:outline-none w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs select-none">
                  {/* Category Type Filter tab */}
                  <select
                    value={libTypeFilter}
                    onChange={(e) => setLibTypeFilter(e.target.value as any)}
                    className="bg-slate-900 border border-slate-850 p-1.5.5 rounded-xl text-xs text-slate-300"
                  >
                    <option value="all">Semua Tipe</option>
                    <option value="music">Hanya Musik</option>
                    <option value="voice">Hanya Vokal</option>
                    <option value="sfx">Hanya Efek SFX</option>
                  </select>

                  <button
                    onClick={() => {
                      setLibFavFilter(!libFavFilter);
                      triggerToast('info', libFavFilter ? 'Menampilkan semua berkas.' : 'Menyaring favorit.');
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1 ${
                      libFavFilter 
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400' 
                        : 'bg-slate-900 border-slate-850 text-slate-450 hover:text-slate-250'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${libFavFilter ? 'fill-current' : ''}`} /> Favorit
                  </button>
                </div>

              </div>

              {/* VAULT DIRECTORIES LIST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredLibraryItems.length === 0 ? (
                  <div className="col-span-2 text-center py-10 bg-slate-950 rounded-2.5xl p-6">
                    <span className="text-xs text-slate-500 block font-mono">Vault kosong atau tidak cocok dengan filter pencarian Anda.</span>
                  </div>
                ) : (
                  filteredLibraryItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex justify-between items-start gap-4 hover:border-slate-800 transition-all select-none"
                    >
                      <div className="flex-1 flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[8.5px] font-mono px-2 py-0.2 rounded border uppercase font-extrabold ${
                            item.type === 'music' ? 'bg-violet-500/10 text-violet-400 border-violet-500/30' :
                            item.type === 'voice' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                            'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          }`}>
                            {item.type}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 font-bold">{item.duration}s</span>
                          <span className="text-[10px] font-mono text-slate-500">{item.fileSizeMB} MB</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-200 line-clamp-1">{item.name}</h5>
                        
                        {/* Tags list */}
                        <div className="flex flex-wrap gap-1 mt-1">
                          {item.tags.map(t => (
                            <span key={t} className="px-1.5 py-0.2 bg-slate-900 text-slate-500 text-[8.5px] rounded border border-slate-905">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action buttons (Place on timeline / Favorite) */}
                      <div className="flex flex-col gap-2 shrink-0">
                        <div className="flex gap-1 justify-end">
                          <button
                            onClick={() => {
                              serviceRef.current.toggleFavorite(item.id);
                              refreshAllData();
                              triggerToast('success', 'Status Favorit diperbarui.');
                            }}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              item.isFavorite 
                                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' 
                                : 'bg-slate-900 border-slate-850 text-slate-650 hover:text-slate-350'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => {
                              serviceRef.current.deleteLibraryItem(item.id);
                              refreshAllData();
                              triggerToast('error', 'Berkas terhapus dari Vault.');
                            }}
                            className="p-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-650 hover:text-rose-400 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Dropdown to place on tracks */}
                        <div className="flex flex-col gap-1 mt-1">
                          <span className="text-[7.5px] font-mono text-slate-450 uppercase block text-right font-bold">Semprot ke trek:</span>
                          <div className="flex gap-1 justify-end">
                            <button
                              onClick={() => handleAddLibraryToTrack(item, 'track-music')}
                              className="px-1.5 py-0.5 bg-violet-600 hover:bg-violet-500 text-slate-100 text-[8px] font-bold rounded"
                            >
                              Music
                            </button>
                            <button
                              onClick={() => handleAddLibraryToTrack(item, 'track-voice')}
                              className="px-1.5 py-0.5 bg-emerald-600 hover:bg-emerald-500 text-slate-100 text-[8px] font-bold rounded"
                            >
                              Voice
                            </button>
                            <button
                              onClick={() => handleAddLibraryToTrack(item, 'track-sfx')}
                              className="px-1.5 py-0.5 bg-amber-600 hover:bg-amber-500 text-slate-100 text-[8px] font-bold rounded"
                            >
                              SFX
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          )}

        </div>

        {/* COLUMN RIGHT (COLSPAN 4) -> PERFORMANCE TASK QUEUE & EXPORTS PANEL */}
        <div className="xl:col-span-4 flex flex-col gap-6 select-none">
          
          {/* EXPORTS CARD CONTAINER */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1">
              <Download className="w-3.5 h-3.5 text-violet-400" /> Export MASTER RENDER CONVERT
            </span>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => handleExportAudioFormat('mp3')}
                className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-800 text-left text-slate-200 rounded-xl cursor-pointer transition-colors flex flex-col gap-1 group"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">MPEG-3 (.mp3)</span>
                  <span className="text-[8px] font-mono text-slate-500">MPEG-Layer 3</span>
                </div>
                <span className="text-[9px] text-slate-500 leading-none">320kbps High Stereophonic</span>
              </button>

              <button
                onClick={() => handleExportAudioFormat('wav')}
                className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-800 text-left text-slate-250 rounded-xl cursor-pointer transition-colors flex flex-col gap-1 group"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">Waveform (.wav)</span>
                  <span className="text-[8.5px] font-mono text-violet-400">PCM Lossless</span>
                </div>
                <span className="text-[9px] text-slate-500 leading-none">44.1 kHz 16-bit Master</span>
              </button>

              <button
                onClick={() => handleExportAudioFormat('flac')}
                className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-800 text-left text-slate-250 rounded-xl cursor-pointer transition-colors flex flex-col gap-1 group"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">Free Lossless (.flac)</span>
                  <span className="text-[8.5px] font-mono text-emerald-400">FLAC Lossless</span>
                </div>
                <span className="text-[9px] text-slate-500 leading-none">Best Archival Fidelity</span>
              </button>

              <button
                onClick={() => handleExportAudioFormat('ogg')}
                className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-800 text-left text-slate-250 rounded-xl cursor-pointer transition-colors flex flex-col gap-1 group"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">Vorbis (.ogg)</span>
                  <span className="text-[8.5px] font-mono text-blue-400">OGG container</span>
                </div>
                <span className="text-[9px] text-slate-500 leading-none">Web Streaming Optimized</span>
              </button>

              <button
                onClick={() => handleExportAudioFormat('aac')}
                className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-800 text-left text-slate-250 rounded-xl cursor-pointer transition-colors flex flex-col gap-1 group"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">Advanced AAC (.aac)</span>
                  <span className="text-[8.5px] font-mono text-amber-500">MPEG-4 Audio</span>
                </div>
                <span className="text-[9px] text-slate-500 leading-none">Apple Format Quality</span>
              </button>

              <button
                onClick={handleExportZipPackageMeta}
                className="p-3 bg-slate-950 border border-violet-900 hover:border-violet-800 text-left text-violet-300 rounded-xl cursor-pointer transition-all flex flex-col gap-1 group bg-gradient-to-r from-violet-950/20 to-transparent"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">ZIP Master Pack</span>
                  <span className="text-[8.5px] font-mono text-slate-400">ZIP Package</span>
                </div>
                <span className="text-[9px] text-slate-400 leading-none">Exports manifest.json & all</span>
              </button>
            </div>
            
            <div className="border-t border-slate-900 pt-3">
              <button
                onClick={handleExportZipPackageMeta}
                className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:text-emerald-400 text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Archive className="w-4 h-4" /> Download Nusantara Manifest
              </button>
            </div>

          </div>

          {/* ACTIVE QUEUER LOG TASKS STATUS */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2.5xl p-5 flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-slate-905 pb-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> AI Tasks Processing Queue
              </span>
              <button
                onClick={() => {
                  serviceRef.current.clearTasks();
                  refreshAllData();
                  triggerToast('info', 'Antrean pemrosesan dibersihkan.');
                }}
                className="text-[9.5px] font-mono text-slate-500 hover:text-rose-400 cursor-pointer"
              >
                Delt All
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {tasks.length === 0 ? (
                <div className="text-center py-6 bg-slate-950 text-[10px] text-slate-600 rounded-xl">
                  Tidak ada tugas pemrosesan aktif.
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-slate-950 p-3.5 rounded-2xl border border-slate-900 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-250 leading-tight block truncate max-w-[180px]">
                        {task.name}
                      </span>
                      <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded font-black border tracking-wide uppercase ${
                        task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        task.status === 'processing' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse' :
                        'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        {task.status}
                      </span>
                    </div>

                    {/* Progress slider bar */}
                    <div className="flex flex-col gap-1">
                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-r transition-all duration-300 ${
                            task.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[8.5px] font-mono text-slate-500 leading-none">
                        <span>Progress: {task.progress}%</span>
                        {task.status === 'processing' && (
                          <span>Estimasi tersisa: {task.estimatedRemainingSec}s</span>
                        )}
                      </div>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>

          {/* STUDIO INFO USER GUIDE OR SYSTEM METRICS */}
          <div className="bg-slate-900/40 p-4 border border-slate-900 rounded-2.5xl text-xs flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
              Prosedur Audio & Mastering
            </span>
            <div className="flex flex-col gap-2 leading-relaxed text-slate-400 text-[11px]">
              <p>
                1. Gunakan <strong>AI Music Generator</strong> untuk merancang track background dari text deskriptif.
              </p>
              <p>
                2. Buat vokal penutur dengan <strong>AI Voice TTS</strong> atau rekam sampel untuk kloning suara di Cloning Vocals Lab.
              </p>
              <p>
                3. Sematkan trek suara yang diinginkan ke multitrack, lakukan <strong>Trim/Split</strong>, dan lakukan ekspor terpadu dalam format murni FLAC atau WAV.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
