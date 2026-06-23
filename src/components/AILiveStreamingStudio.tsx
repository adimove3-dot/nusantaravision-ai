// NusantaraVision AI — Phase 13.3 AI Live Streaming Studio Component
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
  Tv,
  Monitor,
  Activity,
  Cpu,
  Database,
  Network,
  Clock,
  AlertCircle,
  CheckCircle2,
  X,
  Info,
  Shield,
  MessageSquare,
  Download,
  Upload,
  Settings,
  Scissors,
  Check,
  Disc,
  Layers,
  List,
  Heart,
  ChevronRight,
  Camera,
  Maximize2,
  Radio,
  FileText,
  Music,
  Share2,
  Zap,
  RefreshCw,
  Eye,
  SlidersHorizontal
} from 'lucide-react';

interface StreamPreset {
  id: string;
  name: string;
  resolution: string;
  fps: number;
  bitrateKbps: number;
  encoder: string;
  theme: string;
}

interface LiveScene {
  id: string;
  name: string;
  description: string;
  videoSourceType: 'camera' | 'media_file' | 'slides' | 'countdown';
  previewImageUrl: string;
}

interface StreamOverlay {
  id: string;
  name: string;
  category: string;
  visible: boolean;
  content: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center' | 'bottom-banner';
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  sentiment: 'positive' | 'neutral' | 'question' | 'hyped';
}

interface RecordingArchive {
  id: string;
  title: string;
  duration: string;
  fileSize: string;
  date: string;
  fps: number;
  status: 'Completed' | 'Archived' | 'Processing';
}

interface UpcomingStream {
  id: string;
  title: string;
  scheduledTime: string;
  platforms: string[];
  templateId: string;
}

export default function AILiveStreamingStudio() {
  // Preset list of stream settings profiles
  const STREAM_PRESETS: StreamPreset[] = [
    { id: 'p-1', name: '4K Cinematic Broadcaster', resolution: '3840x2160', fps: 30, bitrateKbps: 12000, encoder: 'NVENC HEVC', theme: 'Traditional Cultural' },
    { id: 'p-2', name: 'Esports Performance 60FPS', resolution: '1920x1080', fps: 60, bitrateKbps: 6500, encoder: 'x264 Medium', theme: 'Cyber Gamelan' },
    { id: 'p-3', name: 'Mobile Vertical Simulcast', resolution: '1080x1920', fps: 30, bitrateKbps: 3505, encoder: 'Apple VT H.264', theme: 'Minimalist Clean' }
  ];

  const INITIAL_SCENES: LiveScene[] = [
    { id: 'sc-1', name: '🎬 Intro Banner', description: 'Dynamic welcome graphic with background Gamelan audio', videoSourceType: 'media_file', previewImageUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&q=80' },
    { id: 'sc-2', name: '⏳ Live Countdown', description: 'Interactive stopwatch ticking down before broadcast', videoSourceType: 'countdown', previewImageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&q=80' },
    { id: 'sc-3', name: '🎙️ Main Discussion', description: 'Dual camera feed with active speaker auto-framing', videoSourceType: 'camera', previewImageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&q=80' },
    { id: 'sc-4', name: '🎮 Cinematic Walkthrough', description: 'Gameplay console walkthrough with picture-in-picture cam', videoSourceType: 'media_file', previewImageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200&q=80' },
    { id: 'sc-5', name: '🏛️ Historic Slideshow', description: 'Digital presentations of ancient lontar and sailing ships', videoSourceType: 'slides', previewImageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&q=80' },
    { id: 'sc-6', name: '👋 Outro Greeting', description: 'Closing credits list with social media handlers', videoSourceType: 'media_file', previewImageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=200&q=80' }
  ];

  const INITIAL_OVERLAYS: StreamOverlay[] = [
    { id: 'ov-1', name: 'Main Lower Third Title', category: 'Graphics', visible: true, content: 'Nusantara: Kebangkitan Bahari Kerajaan Majapahit', position: 'bottom-left' },
    { id: 'ov-2', name: 'Sponsor Marquee Banner', category: 'Ads', visible: false, content: 'Sponsored by NV-Cloud: Next Gen GPU Multi-Model Nodes', position: 'bottom-banner' },
    { id: 'ov-3', name: 'Dynamic Subs Caption', category: 'Subtitles', visible: true, content: '[AI CAPTION] Selamat datang di ekshibisi pelayaran samudera purba...', position: 'bottom-right' },
    { id: 'ov-4', name: 'Sumbangan Sahabat (Goal)', category: 'Alerts', visible: false, content: 'Support Goal: 84% - Menuju Buku Audio digital', position: 'top-right' }
  ];

  const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
    { id: 'msg-1', sender: 'Raden_Sena', message: 'Tembakan meriam cetbangkan sangat epik visualnya!', timestamp: '07:28', sentiment: 'hyped' },
    { id: 'msg-2', sender: 'GamelanFan', message: 'Apakah instrumen musik latar ini dibentuk menggunakan kecerdasan buatan?', timestamp: '07:28', sentiment: 'question' },
    { id: 'msg-3', sender: 'Nusantara_Wira', message: 'Hadir menyimak sejarah samudera kakek nenek moyang kita.', timestamp: '07:29', sentiment: 'positive' },
    { id: 'msg-4', sender: 'TechPioneer', message: 'Latih model audio barusan dengan rate berapa FPS mas?', timestamp: '07:30', sentiment: 'question' }
  ];

  const INITIAL_RECORDINGS: RecordingArchive[] = [
    { id: 'rec-1', title: 'Episode_15_Sandi_Negara_Kadiri_Master.mp4', duration: '22:15', fileSize: '1.45 GB', date: '22-06-2026', fps: 60, status: 'Completed' },
    { id: 'rec-2', title: 'Live_Stream_Taktis_Cetbang_Pre_Show.mp4', duration: '14:40', fileSize: '980 MB', date: '21-06-2026', fps: 30, status: 'Archived' }
  ];

  const INITIAL_SCHEDULE: UpcomingStream[] = [
    { id: 'sh-1', title: 'Pelayaran Jung Bahari Karang Utara (Simulcast)', scheduledTime: 'Esok Hari, 14:00', platforms: ['YouTube Live', 'Twitch'], templateId: 'p-1' },
    { id: 'sh-2', title: 'AI Audio Synthesis - Cyber Gamelan Showcase', scheduledTime: '24 Juni 2026, 19:30', platforms: ['TikTok Live', 'Instagram'], templateId: 'p-2' }
  ];

  // Component Sub-Tab selector
  // 'broadcast' | 'manager' | 'scenes' | 'audio' | 'rec_manager'
  const [activeSubTab, setActiveSubTab] = useState<'broadcast' | 'manager' | 'scenes' | 'audio' | 'rec_manager'>('broadcast');

  // Interactive Live Status Control
  const [isLive, setIsLive] = useState<boolean>(false);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [streamDuration, setStreamDuration] = useState<number>(0);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Connection Quality States
  const [connectionStatus, setConnectionStatus] = useState<'Excellent' | 'Stable' | 'Weak' | 'Disconnected'>('Excellent');
  const [streamBitrate, setStreamBitrate] = useState<number>(6420); // kbps
  const [streamFps, setStreamFps] = useState<number>(60);
  const [packetLoss, setPacketLoss] = useState<number>(0.02); // %

  // Selected preset profile
  const [selectedPresetId, setSelectedPresetId] = useState<string>('p-2');
  const [multiplatformYouTube, setMultiplatformYouTube] = useState<boolean>(true);
  const [multiplatformTwitch, setMultiplatformTwitch] = useState<boolean>(true);
  const [multiplatformTikTok, setMultiplatformTikTok] = useState<boolean>(false);
  const [customRtmpKey, setCustomRtmpKey] = useState<string>('live_99087179_nv_stream_key_aistudio');

  // Scene elements
  const [scenes, setScenes] = useState<LiveScene[]>(INITIAL_SCENES);
  const [activeSceneId, setActiveSceneId] = useState<string>('sc-2');
  const [transitionType, setTransitionType] = useState<'Fade' | 'Cut' | 'Wipe' | 'Zoom'>('Fade');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Overlay management
  const [overlays, setOverlays] = useState<StreamOverlay[]>(INITIAL_OVERLAYS);
  const [lowerThirdText, setLowerThirdText] = useState<string>('Sandi Negara Kadiri & Gendang Cetbang');
  const [lowerThirdTemplate, setLowerThirdTemplate] = useState<'Modern Cyberpunk' | 'Traditional Gamelan' | 'Clean Corporate'>('Modern Cyberpunk');

  // Countdown timer clock
  const [countdownMinutes, setCountdownMinutes] = useState<number>(5);
  const [countdownSeconds, setCountdownSeconds] = useState<number>(0);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);

  // AI assistant status
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([
    'Suara dialog Raden Sena mulai tertutup musik latar. Turunkan volume BG Music sebesar -5dB.',
    'Chat menunjukkan antusiasme yang tinggi pada desain senjata cetbang. Alihkan scene ke "Walkthrough"!',
    'Mendeteksi sunyi pembicaraan selama 8 detik. Aktifkan subtitle berjalan otomatis.'
  ]);
  const [audioAutoTunerOn, setAudioAutoTunerOn] = useState<boolean>(true);
  const [captionPrepQueue, setCaptionPrepQueue] = useState<string>('[AI AUTOMATIC CAPTION] Tinjauan armada Jung siap digeser...');
  const [autoCaptionOn, setAutoCaptionOn] = useState<boolean>(true);

  // Chat stream emulator
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [newChatInput, setNewChatInput] = useState<string>('');
  const [chatTrendSummary, setChatTrendSummary] = useState<string>('Sentimen Umum: Sangat Positif (86%). Kata Kunci Utama: "Cetbang", "Majapahit", "Audio".');

  // Audio Mixer Channels (Faders)
  const [volMicrophone, setVolMicrophone] = useState<number>(85);
  const [volBgMusic, setVolBgMusic] = useState<number>(50);
  const [volSfx, setVolSfx] = useState<number>(65);
  const [volMaster, setVolMaster] = useState<number>(90);
  const [isMicMuted, setIsMicMuted] = useState<boolean>(false);
  const [isMusicMuted, setIsMusicMuted] = useState<boolean>(false);
  const [simulatedAudioPeak, setSimulatedAudioPeak] = useState<number>(65);

  // Recording manager
  const [isRecordingStream, setIsRecordingStream] = useState<boolean>(false);
  const [recordingStartTime, setRecordingStartTime] = useState<string>('');
  const [recordings, setRecordings] = useState<RecordingArchive[]>(INITIAL_RECORDINGS);
  const [exportQueueTask, setExportQueueTask] = useState<string | null>(null);

  // Stream schedules
  const [scheduleList, setScheduleList] = useState<UpcomingStream[]>(INITIAL_SCHEDULE);
  const [newScheduleTitle, setNewScheduleTitle] = useState<string>('');
  const [newScheduleTime, setNewScheduleTime] = useState<string>('Besok Lusa, 16:30');

  // CPU / Memory statistics (highly detailed simulation)
  const [cpuUsage, setCpuUsage] = useState<number>(24.5);
  const [memUsage, setMemUsage] = useState<number>(3.15); // GB

  // Toasts notifications
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'info' | 'error'; text: string }[]>([]);

  // Simulation metrics loops
  useEffect(() => {
    const statInterval = setInterval(() => {
      // Small natural jitter for streaming telemetry
      setCpuUsage(prev => {
        const val = prev + (Math.random() * 4 - 2);
        return parseFloat(Math.max(15, Math.min(85, val)).toFixed(1));
      });
      setMemUsage(prev => {
        const val = prev + (Math.random() * 0.1 - 0.05);
        return parseFloat(Math.max(2.5, Math.min(6.2, val)).toFixed(2));
      });
      setStreamBitrate(prev => {
        if (!isLive) return 0;
        const val = prev + Math.floor(Math.random() * 150 - 75);
        return Math.max(3000, Math.min(12500, val));
      });
      setPacketLoss(prev => {
        if (!isLive) return 0;
        const change = (Math.random() * 0.04 - 0.02);
        return parseFloat(Math.max(0.01, Math.min(0.8, prev + change)).toFixed(3));
      });
      // Spiking audio level simulation
      setSimulatedAudioPeak(prev => {
        if (isMicMuted && isMusicMuted) return 2;
        const maxLimit = volMaster * 0.9 + (isMicMuted ? 0 : volMicrophone * 0.1) + (isMusicMuted ? 0 : volBgMusic * 0.1);
        const randPeak = Math.max(10, Math.floor(Math.random() * (maxLimit - 10) + 12));
        return Math.min(95, randPeak);
      });
    }, 1500);

    return () => clearInterval(statInterval);
  }, [isLive, isMicMuted, isMusicMuted, volMaster, volMicrophone, volBgMusic]);

  // Chat message generation emulator
  useEffect(() => {
    const chatInterval = setInterval(() => {
      if (!isLive) return;
      const senders = ['Ksatria_Bantul', 'Srikandi_Vision', 'MelatiMaritim', 'LontarExplorer', 'LaskarBahari'];
      const messages = [
        'Mantap transisi scene-nya mulus sekali!',
        'Pertanyaan: Berapa lama waktu pembuatan kapal Jung ini asli?',
        'Adem sekali denger narasi sejarah berselimut gamelan AI.',
        'Waw, cetbangnya beneran diledakkan visualnya?',
        'Suaranya jernih banget, salut sama setting audio mixer NV-Cloud!'
      ];
      const randomSender = senders[Math.floor(Math.random() * senders.length)];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const hasQuestion = randomMsg.includes('Pertanyaan:');

      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        sender: randomSender,
        message: randomMsg,
        timestamp: new Date().toTimeString().slice(0, 5),
        sentiment: hasQuestion ? 'question' : (Math.random() > 0.4 ? 'positive' : 'hyped')
      };

      setChatMessages(prev => [...prev.slice(-15), newMsg]);

      // Update AI Caption live
      if (autoCaptionOn) {
        setCaptionPrepQueue(`[AI AUTOMATIC CAPTION] ${randomSender}: "${randomMsg.slice(0, 40)}"`);
      }
    }, 4500);

    return () => clearInterval(chatInterval);
  }, [isLive, autoCaptionOn]);

  // Stream duration tracker
  useEffect(() => {
    if (isLive) {
      streamTimerRef.current = setInterval(() => {
        setStreamDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (streamTimerRef.current) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
      }
    }
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, [isLive]);

  // Scene countdown clock timer
  useEffect(() => {
    if (activeSceneId === 'sc-2') {
      countdownTimerRef.current = setInterval(() => {
        setCountdownSeconds(prev => {
          if (prev === 0) {
            setCountdownMinutes(m => {
              if (m === 0) {
                // Countdown completed
                clearInterval(countdownTimerRef.current!);
                triggerToast('info', 'Waktu hitung mundur selesai! Siap beralih ke Main Discussion.');
                handleSceneSwitch('sc-3');
                return 0;
              }
              return m - 1;
            });
            return 59;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (countdownTimerRef.current) {
        clearInterval(countdownTimerRef.current);
        countdownTimerRef.current = null;
      }
    }
    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [activeSceneId]);

  const triggerToast = (type: 'success' | 'info' | 'error', text: string) => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Switch scene with visual transitioning simulation
  const handleSceneSwitch = (sceneId: string) => {
    if (sceneId === activeSceneId) return;
    setIsTransitioning(true);
    triggerToast('info', `Mengalihkan scene ke "${scenes.find(s => s.id === sceneId)?.name}" via transisi ${transitionType}...`);
    
    setTimeout(() => {
      setActiveSceneId(sceneId);
      setIsTransitioning(false);
      triggerToast('success', `Aktif Program Out: ${scenes.find(s => s.id === sceneId)?.name}`);
    }, 800);
  };

  // Toggle Overlays live
  const handleToggleOverlay = (id: string) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, visible: !o.visible } : o));
    const target = overlays.find(o => o.id === id);
    if (target) {
      triggerToast('success', `Overlay Grafis "${target.name}" telah ${!target.visible ? 'Disediakan' : 'Disembunyikan'}`);
    }
  };

  // Edit live lower third text
  const handleUpdateLowerThird = () => {
    if (!lowerThirdText.trim()) {
      triggerToast('error', 'Masukkan judul visual lower third!');
      return;
    }
    setOverlays(prev => prev.map(o => o.id === 'ov-1' ? { ...o, content: lowerThirdText } : o));
    triggerToast('success', 'Lower Third berhasil dimutakhirkan di program canvas!');
  };

  // Add customized chat message from host
  const handleSendHostChat = () => {
    if (!newChatInput.trim()) return;
    const hostMsg: ChatMessage = {
      id: `msg-host-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      sender: '🎙️ STRI_HOST_BUDI',
      message: newChatInput,
      timestamp: new Date().toTimeString().slice(0, 5),
      sentiment: 'hyped'
    };
    setChatMessages(prev => [...prev, hostMsg]);
    setNewChatInput('');
    triggerToast('success', 'Pesan penyiaran host dikirim ke saluran obrolan!');
  };

  // Play Sound Effect Trigger
  const handlePlaySoundEffect = (sfxName: string) => {
    triggerToast('success', `🔊 Memutar efek suara penyiaran: ${sfxName}`);
  };

  // Toggle Stream Live state
  const handleToggleLiveState = () => {
    if (!isLive) {
      setIsLive(true);
      setIsTesting(false);
      setStreamDuration(0);
      setStreamBitrate(6500);
      setConnectionStatus('Excellent');
      triggerToast('success', '🔴 PROGRAM LIVE! Aliran video mentah RTMP dipancarkan ke CDN tujuan.');
    } else {
      setIsLive(false);
      triggerToast('info', `🔴 Aliran Berhenti. Total durasi siaran: ${Math.floor(streamDuration / 60)} menit ${streamDuration % 60} detik.`);
    }
  };

  const handleToggleTestState = () => {
    if (!isTesting) {
      setIsTesting(true);
      setIsLive(false);
      triggerToast('info', '🛰️ Memulai penyiaran uji coba bandwith (Bandwidth Stage test). Video live tidak dipublikasikan.');
    } else {
      setIsTesting(false);
      triggerToast('info', 'Uji coba penyiaran dinonaktifkan.');
    }
  };

  // Recording action
  const handleToggleRecording = () => {
    if (!isRecordingStream) {
      setIsRecordingStream(true);
      setRecordingStartTime(new Date().toLocaleTimeString());
      triggerToast('success', '💾 Perekam program lokal aktif! Menyimpan rekaman video MP4 tanpa lag.');
    } else {
      setIsRecordingStream(false);
      const randSize = Math.floor(Math.random() * 400 + 150);
      const newRec: RecordingArchive = {
        id: `rec-${Date.now()}`,
        title: `NV_Stream_Rec_${new Date().toISOString().slice(0,10)}_${Date.now().toString().slice(-4)}.mp4`,
        duration: `${Math.floor(streamDuration / 60)}m ${streamDuration % 60}s`,
        fileSize: `${randSize} MB`,
        date: '22-06-2026',
        fps: streamFps,
        status: 'Completed'
      };
      setRecordings(prev => [newRec, ...prev]);
      triggerToast('success', `Berhasil menyimpan rekaman stream: ${newRec.title}`);
    }
  };

  // Clear or Export Stream local files
  const handleExportRecording = (id: string, format: string) => {
    const record = recordings.find(r => r.id === id);
    if (!record) return;

    setExportQueueTask(record.title);
    triggerToast('info', `Memotong & mengonversi klip ${record.title} ke format .${format.toUpperCase()}`);
    
    setTimeout(() => {
      setExportQueueTask(null);
      triggerToast('success', `Master file siap unduh: ${record.title.split('.')[0]}_master.${format}`);
    }, 2000);
  };

  // Add scheduled stream
  const handleAddSchedule = () => {
    if (!newScheduleTitle.trim()) {
      triggerToast('error', 'Masukkan judul rencana live streaming!');
      return;
    }
    const newSch: UpcomingStream = {
      id: `sh-${Date.now()}`,
      title: newScheduleTitle,
      scheduledTime: newScheduleTime,
      platforms: ['YouTube Live', 'Custom RTMP'],
      templateId: selectedPresetId
    };
    setScheduleList(prev => [...prev, newSch]);
    setNewScheduleTitle('');
    triggerToast('success', `Berhasil menjadwalkan live streaming: "${newSch.title}" !`);
  };

  // Simulated AI Chat Summary Builder
  const handleReanalyzeChatSentiments = () => {
    triggerToast('info', 'Mesin asisten memuat sisa obrolan saluran draf untuk dianalisis...');
    setTimeout(() => {
      setChatTrendSummary('Sentimen: Sangat Harmonis (92%). Interaksi inter-pengguna tinggi memuji kualitas visual lowerthird tradisional.');
      triggerToast('success', 'Rangkuman interaksi obrolan disinkronkan kembali.');
    }, 1500);
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[750px] relative overflow-hidden" id="workspace-streaming-studio-parent">
      
      {/* Dynamic Toast System */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="streaming-toasts">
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

      {/* HEADER CONTROLS */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-indigo-600/10 to-transparent border border-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Live Streaming Studio
              </h3>
              <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 text-[9px] font-mono font-bold rounded-full select-none">Phase 13.3</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Pusat penyiaran multi-platform, transisi adegan visual, auto-ducking latar belakang ditiup AI, dan kontrol lower-thirds temporal.</p>
          </div>
        </div>

        {/* METRICS HUB */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto bg-slate-900/40 border border-slate-900 rounded-2xl p-2.5">
          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Bitrate (Live)</span>
            <span className={`text-xs font-bold font-mono mt-0.5 block ${isLive ? 'text-emerald-400' : 'text-slate-400'}`}>
              {isLive ? `${streamBitrate} kbps` : '0 kbps'}
            </span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left sm:border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Framerate Output</span>
            <span className={`text-xs font-bold font-mono mt-0.5 block ${isLive ? 'text-cyan-400' : 'text-slate-400'}`}>
              {isLive ? `${streamFps} FPS` : 'OFFLINE'}
            </span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">CPU & Mem Engine</span>
            <span className="text-xs font-bold font-mono text-amber-400 mt-0.5 block">{cpuUsage}% | {memUsage}GB</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Rugi Paket (Loss)</span>
            <span className="text-xs font-bold font-mono text-rose-400 mt-0.5 block">{isLive ? `${packetLoss}%` : '0%'}</span>
          </div>
        </div>
      </div>

      {/* STREAM CONTROL LAUNCHER BUTTONS */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/10 p-3 border border-slate-900 rounded-2xl">
        <div className="flex items-center gap-2">
          <div className={`w-3.5 h-3.5 rounded-full ${isLive ? 'bg-rose-500 animate-[ping_1.5s_infinite]' : 'bg-slate-700'}`} />
          <span className="text-xs font-bold uppercase font-mono text-slate-300">
            STATUS: <span className={isLive ? 'text-rose-500 font-bold' : isTesting ? 'text-amber-500' : 'text-slate-500'}>
              {isLive ? '🔴 LIVE STREAMING' : isTesting ? '🛰️ BANDWIDTH TESTING' : '⚪ OFFLINE'}
            </span>
          </span>
          {isLive && (
            <span className="ml-2 px-2 py-0.5 text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-md">
              Durasi: {Math.floor(streamDuration / 3600).toString().padStart(2, '0')}:
              {Math.floor((streamDuration % 3600) / 60).toString().padStart(2, '0')}:
              {(streamDuration % 60).toString().padStart(2, '0')}
            </span>
          )}
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={handleToggleTestState}
            className={`px-4 py-2 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
              isTesting 
                ? 'bg-amber-600 text-white' 
                : 'bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300'
            }`}
          >
            {isTesting ? 'Hentikan Tes' : 'Uji Sinyal Bandwith'}
          </button>
          
          <button
            onClick={handleToggleLiveState}
            className={`px-6 py-2 text-xs font-black rounded-xl cursor-pointer transition-colors outline-none flex items-center gap-1.5 ${
              isLive 
                ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-slate-950 border-none" /> {isLive ? 'Akhiri Siaran' : 'Mulai Siaran Instan'}
          </button>
        </div>
      </div>

      {/* NAVIGATION TABS SECTION */}
      <div className="flex bg-slate-900/40 p-1 border border-slate-900 rounded-2xl select-none" id="stream-tab-piles">
        {[
          { id: 'broadcast', label: 'Broadcast Console', icon: <Tv className="w-4 h-4 text-emerald-400" /> },
          { id: 'manager', label: 'Stream & Schedule Manager', icon: <Settings className="w-4 h-4 text-violet-400" /> },
          { id: 'scenes', label: 'Scene & Overlay Matrix', icon: <Layers className="w-4 h-4 text-cyan-400" /> },
          { id: 'audio', label: 'Digital Audio Mixer', icon: <Volume2 className="w-4 h-4 text-amber-400" /> },
          { id: 'rec_manager', label: 'Local Recording Vault', icon: <Disc className="w-4 h-4 text-rose-400 animate-pulse" /> }
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setActiveSubTab(tb.id as any);
              triggerToast('info', `Navigasi Studio: ${tb.label}`);
            }}
            className={`flex-1 py-3 text-[11px] font-bold tracking-wider rounded-xl cursor-pointer transition-all flex flex-col md:flex-row items-center justify-center gap-2 ${
              activeSubTab === tb.id
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-md ring-1 ring-emerald-500/10'
                : 'text-slate-450 hover:text-slate-200'
            }`}
          >
            {tb.icon}
            <span className="hidden md:inline">{tb.label}</span>
          </button>
        ))}
      </div>

      {/* TWO COLUMN GRID FOR ACTIONS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* COLUMN LEFT (COLS 8) => ACTIVE VIEW WORKSPACE */}
        <div className="xl:col-span-8 flex flex-col gap-6">

          {/* TAB 1: BROADCAST CONSOLE & INTERACTIVE CANVAS PROGRAM OUT */}
          {activeSubTab === 'broadcast' && (
            <div className="flex flex-col gap-6">
              
              {/* VIDEO OUT PREVIEW SCREEN CANVAS */}
              <div className="bg-slate-900/20 border border-slate-950 rounded-2.5xl p-4 md:p-6 flex flex-col gap-4">
                
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-violet-400" />
                    <span className="text-xs font-bold text-slate-300 font-mono tracking-wider uppercase">Active Canvas Output (Program Viewport)</span>
                  </div>
                  <span className="text-[10px] bg-slate-950 border border-slate-900 px-2.5 py-0.5 rounded text-indigo-400 font-mono">
                    Output: 1080p @ 60fps
                  </span>
                </div>

                {/* THE SIMULATED VIDEO FRAME SCREEN */}
                <div className="bg-slate-950 w-full min-h-[290px] rounded-2xl relative overflow-hidden flex flex-col items-center justify-center border border-slate-900 shadow-inner group">
                  
                  {/* Scene background mapping depending on scene type */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={scenes.find(s => s.id === activeSceneId)?.previewImageUrl} 
                      alt="Active Background" 
                      className={`w-full h-full object-cover opacity-35 transition-all duration-700 ${isTransitioning ? 'scale-105 blur-sm' : 'scale-100 blur-none'}`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/40" />
                  </div>

                  {/* Program view active tags */}
                  <div className="absolute top-4 left-4 z-40 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-rose-600 text-white rounded-md text-[9px] font-bold uppercase font-mono shadow animate-pulse">
                      {isLive ? 'PGM OUT' : 'PREVIEW'}
                    </span>
                    <span className="px-2 py-1 bg-slate-950/80 border border-slate-800 text-slate-200 rounded-md text-[10px] font-mono">
                      {scenes.find(s => s.id === activeSceneId)?.name}
                    </span>
                  </div>

                  {/* INTERACTIVE COUNTDOWN overlay inside the preview if countdown is active */}
                  {activeSceneId === 'sc-2' && (
                    <div className="z-10 bg-slate-950/90 border border-slate-800 p-6 rounded-2xl text-center max-w-sm flex flex-col items-center shadow-2xl relative">
                      <Clock className="w-8 h-8 text-amber-400 mb-2 animate-bounce" />
                      <span className="text-3xl font-black font-mono text-slate-100">
                        {countdownMinutes.toString().padStart(2, '0')}:
                        {countdownSeconds.toString().padStart(2, '0')}
                      </span>
                      <p className="text-[10px] text-slate-450 uppercase mt-1 tracking-wider">Acara pelayaran nusantara segera mengudara</p>
                    </div>
                  )}

                  {/* ACTIVE OVERLAYS RENDERED BASED ON VISIBILITY STATE */}
                  <div className="absolute inset-0 z-20 pointer-events-none p-6 flex flex-col justify-between">
                    
                    {/* Top row overlays */}
                    <div className="flex justify-between items-start w-full">
                      <div className="text-[10px] font-mono text-slate-400">
                        {/* Empty or general info */}
                      </div>
                      {overlays.find(o => o.id === 'ov-4')?.visible && (
                        <div className="bg-amber-500 text-slate-950 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-lg">
                          {overlays.find(o => o.id === 'ov-4')?.content}
                        </div>
                      )}
                    </div>

                    {/* Bottom Banner Marquee */}
                    {overlays.find(o => o.id === 'ov-2')?.visible && (
                      <div className="w-full bg-indigo-600 text-white px-4 py-1 text-center text-[10px] font-bold rounded shadow overflow-hidden whitespace-nowrap animate-pulse mt-auto mb-3">
                        {overlays.find(o => o.id === 'ov-2')?.content}
                      </div>
                    )}

                    {/* Lower third title overlay */}
                    <div className="flex justify-between items-end w-full">
                      {overlays.find(o => o.id === 'ov-1')?.visible && (
                        <div className={`p-3 max-w-sm rounded-xl shadow-2xl border ${
                          lowerThirdTemplate === 'Modern Cyberpunk' ? 'bg-slate-900/90 border-cyan-400/40 text-cyan-200' :
                          lowerThirdTemplate === 'Traditional Gamelan' ? 'bg-amber-950/80 border-amber-400/40 text-amber-200' :
                          'bg-slate-950/90 border-slate-800 text-slate-200'
                        }`}>
                          <span className="text-[9px] uppercase tracking-widest text-[#B5C2CA] block mb-1 font-mono">Topik Utama:</span>
                          <span className="font-bold text-xs leading-snug block font-sans">{overlays.find(o => o.id === 'ov-1')?.content}</span>
                        </div>
                      )}

                      {/* AI Spoken Auto Captions overlay */}
                      {overlays.find(o => o.id === 'ov-3')?.visible && (
                        <div className="bg-slate-950/95 border border-slate-800 text-emerald-400 p-2.5 rounded-lg max-w-sm text-[10.5px] font-mono flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-400 shrink-0" />
                          <span className="text-left line-clamp-1">{overlays.find(o => o.id === 'ov-3')?.content}</span>
                        </div>
                      )}
                    </div>

                  </div>

                </div>

                {/* SCENE QUICK SWITCHER STRIP */}
                <div className="mt-2">
                  <span className="text-xs font-bold text-slate-400 block mb-2 font-mono uppercase tracking-wider">Quick Switch Live Scenes (Atur Adegan):</span>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                    {scenes.map(sc => {
                      const isActive = activeSceneId === sc.id;
                      return (
                        <button
                          key={sc.id}
                          onClick={() => handleSceneSwitch(sc.id)}
                          className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer relative overflow-hidden group ${
                            isActive
                              ? 'bg-indigo-950/30 border-indigo-500 text-slate-100 ring-1 ring-indigo-500/20'
                              : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-350 hover:bg-slate-900/60'
                          }`}
                        >
                          <span className="text-[10px] font-bold block truncate leading-none mb-1">{sc.name}</span>
                          <span className="text-[8px] opacity-65 text-slate-450 block truncate font-mono uppercase">{sc.videoSourceType}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* AI BROADCAST ASSISTANT CONSOLE */}
              <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
                
                <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">AI Broadcast Production Assistant</h4>
                      <p className="text-xs text-slate-400 mt-1">Kecerdasan buatan menyarankan adegan, menormalisasi mic vokal, dan meracik sub judul langsung.</p>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[10px] rounded-full">Pilot-Broadcaster Active</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Quality monitoring and autosuggestions block */}
                  <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-slate-350 flex items-center gap-1 font-mono">
                      <Zap className="w-4 h-4 text-emerald-400" /> Auto Actions & Suggestions:
                    </span>
                    <ul className="flex flex-col gap-2 text-[10.5px] text-slate-400">
                      {aiSuggestions.map((sug, idx) => (
                        <li key={idx} className="flex gap-2 items-start border-b border-slate-900/60 pb-1.5 last:border-none">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{sug}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Live Captioning configuration and preview queue */}
                  <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-350 font-mono">AI Real-time Transcription Settings</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoCaptionOn}
                          onChange={(e) => {
                            setAutoCaptionOn(e.target.checked);
                            triggerToast('success', `Dynamic captioning ${e.target.checked ? 'diaktifkan' : 'dinonaktifkan'}`);
                          }}
                          className="sr-only peer"
                        />
                        <div className="w-7 h-4 bg-slate-900 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-500 after:rounded-full after:h-3 after:w-3 after:transition-all"></div>
                      </label>
                    </div>

                    <div className="bg-slate-900/50 p-2.5 border border-slate-850 rounded-lg">
                      <span className="text-[10px] text-slate-500 uppercase block font-mono mb-1">Draf Teks Leksikal (Spoken Transcription):</span>
                      <p className="text-[10.5px] italic font-mono text-emerald-300 leading-normal">
                        {captionPrepQueue}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-900 pt-2">
                      <span>FPS Sinkronisasi: <span className="font-mono font-bold text-emerald-400">0.05s Delay</span></span>
                      <button
                        onClick={() => {
                          setCaptionPrepQueue('[AI CAPTION] Deteksi suara host kembali menyeimbangkan rincian foley...');
                          triggerToast('success', 'Reset transkripsi caption otomatis.');
                        }}
                        className="text-[10px] text-cyan-400 hover:underline cursor-pointer"
                      >
                        Reset Caption Queue
                      </button>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 2: STREAM & SCHEDULE MANAGER */}
          {activeSubTab === 'manager' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Settings className="w-5 h-5 text-violet-400" /> Multi-Platform Streaming Server & Presets Manager
                </h4>
                <p className="text-xs text-slate-400 mt-1">Kelola server tujuan RTMP seketika, pilih kualitas encoder kartu grafis NV-GPU, serta jadwalkan siaran mendatang.</p>
              </div>

              {/* Streaming Preset Quality Profiles */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl">
                <span className="text-xs font-bold text-slate-350 block mb-2 font-mono">Pilih Preset Profil Kualitas Hardware (VRAM Adaptif):</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {STREAM_PRESETS.map(pr => (
                    <div
                      key={pr.id}
                      onClick={() => {
                        setSelectedPresetId(pr.id);
                        triggerToast('info', `Profil diganti ke: ${pr.name}`);
                      }}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        selectedPresetId === pr.id
                          ? 'bg-violet-950/20 border-violet-500 text-slate-100'
                          : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold font-sans tracking-tight">{pr.name}</span>
                        <span className="text-[10px] font-mono text-slate-500 mt-1">{pr.resolution} @ {pr.fps}fps</span>
                      </div>
                      <div className="border-t border-slate-900/60 pt-2 mt-2 flex justify-between text-[10px] font-mono">
                        <span className="text-violet-400 font-bold">{pr.bitrateKbps}kbps</span>
                        <span className="text-slate-500">{pr.encoder}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Multi-platform Destinations Toggle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3.5">
                  <span className="text-xs font-bold text-slate-350 block font-mono">Penerbitan Simulcast (Multi-Platform Broadcaster):</span>
                  
                  <div className="flex flex-col gap-2.5 text-xs text-slate-300">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span>YouTube Live Broadcaster</span>
                      <input
                        type="checkbox"
                        checked={multiplatformYouTube}
                        onChange={(e) => setMultiplatformYouTube(e.target.checked)}
                        className="accent-violet-500"
                      />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span>Twitch Studio Stream</span>
                      <input
                        type="checkbox"
                        checked={multiplatformTwitch}
                        onChange={(e) => setMultiplatformTwitch(e.target.checked)}
                        className="accent-violet-500"
                      />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span>TikTok Mobile Vertical</span>
                      <input
                        type="checkbox"
                        checked={multiplatformTikTok}
                        onChange={(e) => setMultiplatformTikTok(e.target.checked)}
                        className="accent-violet-500"
                      />
                    </label>
                  </div>
                </div>

                {/* Custom RTMP keys server configuration */}
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-350 block font-mono">Custom RTMP Stream Server URL:</span>
                    <input
                      type="text"
                      className="bg-slate-900 border border-slate-800 p-2 text-xs rounded-lg text-slate-300 focus:outline-none focus:ring-1 focus:ring-violet-500"
                      value="rtmp://singapore.live-engine.nvcloud.ai/live2"
                      readOnly
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-350 block font-mono">Private Stream Key (Sandi Aliran):</span>
                    <input
                      type="password"
                      className="bg-slate-900 border border-slate-800 p-2 text-xs rounded-lg text-slate-300 focus:outline-none"
                      value={customRtmpKey}
                      onChange={(e) => setCustomRtmpKey(e.target.value)}
                    />
                  </div>
                </div>

              </div>

              {/* Stream Schedule setup */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Atur Jadwal Streaming Berikutnya (Schedule Room):</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Topik / Judul Unik:</span>
                    <input
                      type="text"
                      placeholder="e.g. Sesi Tanya Jawab Prajurit Samudera"
                      value={newScheduleTitle}
                      onChange={(e) => setNewScheduleTitle(e.target.value)}
                      className="bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs text-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Waktu Penayangan:</span>
                    <input
                      type="text"
                      value={newScheduleTime}
                      onChange={(e) => setNewScheduleTime(e.target.value)}
                      className="bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs text-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleAddSchedule}
                      className="w-full py-2 bg-violet-600 hover:bg-violet-500 text-slate-100 font-bold text-xs rounded-xl cursor-pointer"
                    >
                      Tambahkan Jadwal
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SCENES & OVERLAYS MATRIX */}
          {activeSubTab === 'scenes' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" /> Scene Configurator & Graphic Overlay Deck
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Beralih di antara kamera panggung, sematkan grafik sponsor, serta aktifkan countdown timer di viewport live program.</p>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-900 px-2.5 py-1 rounded-xl text-xs">
                  <span className="text-slate-500">Transisi:</span>
                  <select
                    value={transitionType}
                    onChange={(e) => setTransitionType(e.target.value as any)}
                    className="bg-transparent border-none text-cyan-400 font-bold focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="Fade">Fade Blend</option>
                    <option value="Cut">Cut Instant</option>
                    <option value="Wipe">Wipe Horizontal</option>
                    <option value="Zoom">Zoom Radial</option>
                  </select>
                </div>
              </div>

              {/* Advanced Scenes switching overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {scenes.map(sc => {
                  const isActive = activeSceneId === sc.id;
                  return (
                    <div
                      key={sc.id}
                      onClick={() => handleSceneSwitch(sc.id)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 relative justify-between overflow-hidden ${
                        isActive
                          ? 'bg-cyan-950/20 border-cyan-500 text-slate-100 shadow'
                          : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      <div className="flex flex-col gap-1 z-10 max-w-[210px]">
                        <span className="font-bold text-[11.5px] line-clamp-1">{sc.name}</span>
                        <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">{sc.description}</p>
                        <span className="text-[8.5px] text-cyan-400 mt-1 uppercase font-mono">{sc.videoSourceType} Input</span>
                      </div>
                      
                      {isActive && (
                        <div className="absolute top-2 right-2 bg-cyan-500 text-slate-950 p-0.5 rounded-full z-10">
                          <Check className="w-3 h-3 text-slate-950" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Overlay manager list toggles */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl">
                <span className="text-xs font-bold text-slate-350 block mb-2.5 font-mono">Daftar Layer Grafis Tambahan (Graphic Overlays Deck):</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {overlays.map(ov => (
                    <div key={ov.id} className="bg-slate-900/60 p-3 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div className="flex flex-col gap-0.5 max-w-[190px]">
                        <span className="font-bold text-slate-200 block">{ov.name}</span>
                        <span className="text-[10px] text-slate-500 block truncate">{ov.content}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-indigo-400 font-mono">
                          {ov.position}
                        </span>
                        <button
                          onClick={() => handleToggleOverlay(ov.id)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                            ov.visible
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {ov.visible ? 'Aktif' : 'Nonaktif'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lower Third customization studio */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono font-bold">Kustomisasi Teks Banner Pembicara (Lower Third Overlay):</span>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-6 flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Teks Judul Lower-Third:</span>
                    <input
                      type="text"
                      className="bg-slate-900 border border-slate-800 p-2 text-xs rounded-lg text-slate-200 focus:outline-none"
                      value={lowerThirdText}
                      onChange={(e) => setLowerThirdText(e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Tema Gaya Desain:</span>
                    <select
                      value={lowerThirdTemplate}
                      onChange={(e) => setLowerThirdTemplate(e.target.value as any)}
                      className="bg-slate-900 border border-slate-800 p-2 text-xs rounded-lg text-slate-200 focus:outline-none cursor-pointer"
                    >
                      <option value="Modern Cyberpunk">Modern Cyberpunk</option>
                      <option value="Traditional Gamelan">Traditional Gamelan</option>
                      <option value="Clean Corporate">Clean Corporate</option>
                    </select>
                  </div>
                  <div className="md:col-span-3">
                    <button
                      onClick={handleUpdateLowerThird}
                      className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-100 font-bold text-xs rounded-xl cursor-pointer shadow"
                    >
                      Terapkan Teks
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: DIGITAL AUDIO MIXER */}
          {activeSubTab === 'audio' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-amber-500" /> Studio Sound Board & Channel Mixer
                </h4>
                <p className="text-xs text-slate-400 mt-1">Sesuaikan penyeimbangan desibel (dB) fader vokal, atur background musik, serta luncurkan instan efek tepuk tangan atau sirine panggung.</p>
              </div>

              {/* INDIVIDUAL CHANNELS FADERS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-950 p-4 border border-slate-900 rounded-2xl">
                
                {/* Channel 1: Microphone */}
                <div className="bg-slate-900/50 p-3.5 border border-slate-850 rounded-xl flex flex-col justify-between items-center gap-4 min-h-[190px]">
                  <div className="flex flex-col items-center gap-1">
                    <Camera className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-300">Microphone</span>
                    <span className="text-[9.5px] text-slate-500 uppercase font-mono">Ch 1 (Stereo)</span>
                  </div>
                  
                  {/* Slider representing db volume */}
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volMicrophone}
                    disabled={isMicMuted}
                    onChange={(e) => setVolMicrophone(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1 bg-slate-950 rounded cursor-pointer select-none"
                  />

                  <div className="flex justify-between items-center w-full text-xs">
                    <span className="text-[10px] text-slate-550 font-mono">{isMicMuted ? 'Muted' : `${volMicrophone}%`}</span>
                    <button
                      onClick={() => {
                        setIsMicMuted(!isMicMuted);
                        triggerToast('info', `Microphone vokal ${!isMicMuted ? 'dimatikan' : 'diaktifkan'}`);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${isMicMuted ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'}`}
                    >
                      Mute
                    </button>
                  </div>
                </div>

                {/* Channel 2: Background Music */}
                <div className="bg-slate-900/50 p-3.5 border border-slate-850 rounded-xl flex flex-col justify-between items-center gap-4 min-h-[190px]">
                  <div className="flex flex-col items-center gap-1">
                    <Music className="w-4 h-4 text-violet-400" />
                    <span className="text-xs font-bold text-slate-300">Ambient BG Music</span>
                    <span className="text-[9.5px] text-slate-500 uppercase font-mono">Ch 2 (Mono)</span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volBgMusic}
                    disabled={isMusicMuted}
                    onChange={(e) => setVolBgMusic(Number(e.target.value))}
                    className="w-full accent-violet-500 h-1 bg-slate-950 rounded cursor-pointer select-none"
                  />

                  <div className="flex justify-between items-center w-full text-xs">
                    <span className="text-[10px] text-slate-550 font-mono">{isMusicMuted ? 'Muted' : `${volBgMusic}%`}</span>
                    <button
                      onClick={() => {
                        setIsMusicMuted(!isMusicMuted);
                        triggerToast('info', `Ambient music ${!isMusicMuted ? 'dimatikan' : 'diaktifkan'}`);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${isMusicMuted ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'}`}
                    >
                      Mute
                    </button>
                  </div>
                </div>

                {/* Channel 3: FX Deck */}
                <div className="bg-slate-900/50 p-3.5 border border-slate-850 rounded-xl flex flex-col justify-between items-center gap-4 min-h-[190px]">
                  <div className="flex flex-col items-center gap-1">
                    <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-slate-300">SFX Sound Effects</span>
                    <span className="text-[9.5px] text-slate-500 uppercase font-mono">Ch 3 (Master)</span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volSfx}
                    onChange={(e) => setVolSfx(Number(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-slate-950 rounded cursor-pointer select-none"
                  />

                  <div className="flex justify-between items-center w-full text-xs">
                    <span className="text-[10px] text-slate-550 font-mono">{volSfx}%</span>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Line In</span>
                  </div>
                </div>

                {/* Channel 4: MASTER BUSS */}
                <div className="bg-slate-900/50 p-3.5 border border-slate-850 rounded-xl flex flex-col justify-between items-center gap-4 min-h-[190px]">
                  <div className="flex flex-col items-center gap-1">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-slate-300">MASTER LINE OUT</span>
                    <span className="text-[9.5px] text-slate-500 uppercase font-mono">Ch 4 (PGM OUT)</span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={120}
                    value={volMaster}
                    onChange={(e) => setVolMaster(Number(e.target.value))}
                    className="w-full accent-cyan-500 h-1 bg-slate-950 rounded cursor-pointer select-none"
                  />

                  <div className="flex justify-between items-center w-full text-xs">
                    <span className="text-[10px] text-cyan-400 font-bold font-mono">{volMaster > 100 ? `+${volMaster - 100}dBBoost` : `${volMaster}%`}</span>
                    <span className="text-[10px] text-emerald-400 block uppercase font-mono">UHD Stereo</span>
                  </div>
                </div>

              </div>

              {/* REAL-TIME SIMULATED AUDIO MASTER METERS */}
              <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex flex-col gap-2">
                <div className="flex justify-between text-xs text-slate-350">
                  <span className="font-mono font-bold uppercase tracking-wider">Master Program Audio Peak db Meter (L/R Bus):</span>
                  <span className={`font-mono text-xs font-bold ${simulatedAudioPeak > 85 ? 'text-rose-500 animate-pulse' : 'text-emerald-400'}`}>
                    {simulatedAudioPeak > 85 ? 'Overdrive CLIP' : `-${Math.max(1, 100 - simulatedAudioPeak)} dB`}
                  </span>
                </div>
                <div className="h-6 bg-slate-900 rounded overflow-hidden flex gap-0.5 p-1">
                  <div 
                    className={`h-full rounded-r transition-all duration-100 ${
                      simulatedAudioPeak > 85 ? 'bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500' :
                      simulatedAudioPeak > 60 ? 'bg-gradient-to-r from-emerald-500 to-amber-400' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${simulatedAudioPeak}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] font-mono text-slate-550 px-1">
                  <span>-INF</span>
                  <span>-48dB</span>
                  <span>-24db</span>
                  <span>-12dB</span>
                  <span>-6dB</span>
                  <span className="text-rose-400">0dB Limit</span>
                </div>
              </div>

              {/* SOUND EFFECTS (SFX) TRIGGERS PANEL */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Launch Instant Sound Effects (Papan Suara Kilat):</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs text-center">
                  {[
                    { name: '👏 Pertempuran Tepukan', description: 'Applause loop' },
                    { name: '🥁 Dentuman Cetbang (BOM)', description: 'Explosive hit' },
                    { name: '🔔 Giring Gamelan Agung', description: 'Traditional ring' },
                    { name: '🌬️ Angin Layar Badai', description: 'Ocean wind foley' }
                  ].map((sfx, i) => (
                    <button
                      key={i}
                      onClick={() => handlePlaySoundEffect(sfx.name)}
                      className="p-3 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-850 rounded-xl font-bold cursor-pointer transition-colors block text-left"
                    >
                      <div className="font-bold text-[11px] truncate">{sfx.name}</div>
                      <span className="text-[9px] text-slate-400 mt-1 block leading-none font-normal">{sfx.description}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: LOCAL RECORDING VAULT & DOWNLOAD CENTER */}
          {activeSubTab === 'rec_manager' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Disc className="w-5 h-5 text-rose-500 animate-spin" /> Stream Local Recorder & MP4/MKV Library
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Simpan salinan hasil siaran mentah di penyimpanan lokal klien komputer, potong cuplikan, dan ekspor instan format lainnya.</p>
                </div>
                
                <button
                  onClick={handleToggleRecording}
                  className={`px-5 py-2 text-xs font-bold rounded-xl cursor-pointer transition-colors ${
                    isRecordingStream
                      ? 'bg-rose-600 animate-pulse text-white'
                      : 'bg-slate-950 border border-slate-900 text-slate-300'
                  }`}
                >
                  {isRecordingStream ? `Hentikan Rekam (Mentah)` : 'Mulai Rekam Stream'}
                </button>
              </div>

              {/* Status and exporter feedback */}
              {exportQueueTask && (
                <div className="bg-slate-950 p-4 border border-slate-900 text-xs rounded-xl flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-2 font-mono">
                    <RefreshCw className="w-4 h-4 text-violet-400 animate-spin" /> Memproses ekspor konversi: <span className="font-bold">{exportQueueTask}</span>
                  </span>
                  <span className="text-[10px] font-mono text-violet-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">Rugi FPS: Nihil</span>
                </div>
              )}

              {/* Saved archives recordings */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-bold text-slate-350 block font-mono">Trek Rekaman Tersimpan (Archives Library):</span>
                {recordings.map(rec => (
                  <div key={rec.id} className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-slate-900 border border-slate-850 text-rose-400 rounded-lg">
                        <Disc className="w-4 h-4 text-rose-400" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-200 block truncate max-w-[280px] sm:max-w-xs">{rec.title}</span>
                        <span className="text-[9.5px] text-slate-500 block mt-1">Durasi: {rec.duration} • FPS: {rec.fps} • Ukuran: {rec.fileSize}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9.5px] bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-amber-500 uppercase font-mono block">
                        {rec.status}
                      </span>
                      <button
                        onClick={() => handleExportRecording(rec.id, 'mp4')}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded font-semibold text-[10.5px] cursor-pointer"
                      >
                        MP4 Master
                      </button>
                      <button
                        onClick={() => handleExportRecording(rec.id, 'mkv')}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded font-semibold text-[10.5px] cursor-pointer"
                      >
                        MKV Raw
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

        {/* COLUMN RIGHT (COLS 4) => CHAT SIMULATOR & WORKSPACE SCHEDULE */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          
          {/* LIVE CHAT EMULATOR */}
          <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-4 flex flex-col gap-4">
            
            <div className="border-b border-slate-900 pb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-250 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-cyan-400 animate-pulse" /> Live Obrolan Penonton
              </span>
              <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] rounded-md font-mono">
                {chatMessages.length} Total
              </span>
            </div>

            {/* Chat message display area */}
            <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-3 h-56 overflow-y-auto flex flex-col gap-2.5 select-none scrollbar-thin">
              {chatMessages.map(msg => (
                <div key={msg.id} className="text-[11px] leading-relaxed border-b border-slate-900/40 pb-1.5 last:border-none">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono font-bold ${
                      msg.sender.startsWith('🎙️') ? 'text-indigo-400' : 'text-slate-300'
                    }`}>{msg.sender}</span>
                    <span className="text-[8.5px] text-slate-550 font-mono">{msg.timestamp}</span>
                  </div>
                  <p className="text-slate-350 mt-0.5">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Send chat message as host options */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ketik pengumuman host..."
                className="flex-1 bg-slate-950 border border-slate-900 px-3 py-1.5 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-300"
                value={newChatInput}
                onChange={(e) => setNewChatInput(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter') handleSendHostChat(); }}
              />
              <button
                onClick={handleSendHostChat}
                className="px-3 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl cursor-pointer"
              >
                Kirim
              </button>
            </div>

            {/* Live NLP Sentiment Analysis block */}
            <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl flex flex-col gap-2">
              <span className="text-[10px] text-slate-500 uppercase font-mono block">AI Chat Real-time Summary (Intisari Emosi):</span>
              <p className="text-[10px] text-slate-350 leading-relaxed font-sans">{chatTrendSummary}</p>
              
              <button
                onClick={handleReanalyzeChatSentiments}
                className="text-right text-[10px] text-cyan-400 hover:underline cursor-pointer block mt-1"
              >
                Re-analysis Sentimen Obrolan ➜
              </button>
            </div>

          </div>

          {/* STREAM SCHEDULE ROOM PREVIEW */}
          <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-4 flex flex-col gap-3.5">
            
            <div className="border-b border-slate-900 pb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-250 uppercase tracking-widest font-mono">Jadwal Streaming Terdaftar</span>
              <span className="text-[9px] text-slate-500">Upcoming Show</span>
            </div>

            <div className="flex flex-col gap-2">
              {scheduleList.map(sch => (
                <div key={sch.id} className="bg-slate-950 border border-slate-900 p-3 rounded-xl flex flex-col justify-between text-xs transition-colors">
                  <div>
                    <span className="font-bold text-slate-200 block truncate">{sch.title}</span>
                    <span className="text-[10px] text-slate-500 mt-1 block font-mono">Waktu: {sch.scheduledTime}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-slate-900/60 justify-between items-center text-[9px] font-mono text-indigo-400">
                    <span className="text-violet-400 font-bold">{sch.platforms.join(' • ')}</span>
                    <span className="text-slate-500">Preset: {sch.templateId === 'p-1' ? '4K' : '1080p'}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* SYSTEM STORAGE WARNINGS & INFORMATION HOVER */}
          <div className="bg-slate-950 border border-slate-900 p-4 rounded-2.5xl text-xs flex flex-col gap-2">
            <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider block">NusantaraVision Cloud Live Node</span>
            <p className="text-[10.5px] text-slate-450 leading-relaxed">
              Semua siaran dienkripsi otomatis end-to-end melintasi protokol SRM (Secure Reliable Transport) adaptif. Sinyal didukung server CDN NV-Singapore.
            </p>
            <div className="flex items-center gap-1.5 text-slate-500 text-[10px] mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Proteksi anti-interupsi sinyal aktif</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
