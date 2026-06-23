// NusantaraVision AI — Phase 13.4 AI Broadcast Director Component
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
  SlidersHorizontal,
  Bookmark,
  Calendar,
  AlertTriangle,
  Languages,
  MonitorCheck,
  FileSpreadsheet,
  Film
} from 'lucide-react';

interface CameraPreset {
  id: string;
  name: string;
  group: 'Studio A' | 'Virtual Set' | 'Outdoor Drone' | 'Telemetry Screen';
  resolution: string;
  fps: number;
  notes: string;
  panSpeed: number;
  imageUrl: string;
}

interface OverlayElement {
  id: string;
  name: string;
  type: 'logo' | 'watermark' | 'lowerthird' | 'titlecard' | 'scoreboard' | 'timer' | 'notification';
  content: string;
  visible: boolean;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center' | 'top-center';
  color: string;
}

interface CaptionTemplate {
  id: string;
  name: string;
  font: string;
  background: string;
  textColor: string;
  size: 'sm' | 'md' | 'lg';
}

interface TimelineSegment {
  id: string;
  timeCode: string;
  title: string;
  activeSceneId: string;
  duration: string;
  cueNotes: string;
  status: 'pending' | 'active' | 'completed';
}

interface SavedSessionRecord {
  id: string;
  title: string;
  startTime: string;
  duration: string;
  sizeMb: number;
  tags: string[];
  notes: string;
}

export default function AIBroadcastDirector() {
  // Preset list of professional virtual cameras
  const CAMERA_PRESETS: CameraPreset[] = [
    { id: 'cam-1', name: '🎥 CAM 01 [Close Up]', group: 'Studio A', resolution: '1920x1080', fps: 60, notes: 'Fokus pada wajah presenter & alat peraga naskah lontar Bali', panSpeed: 8, imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=350&q=80' },
    { id: 'cam-2', name: '📽️ CAM 02 [Wide Angle]', group: 'Studio A', resolution: '1920x1080', fps: 60, notes: 'Menangkap seluruh ruang kemudi replika kapal Majapahit', panSpeed: 5, imageUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=350&q=80' },
    { id: 'cam-3', name: '🚁 CAM 03 [Drone Sim]', group: 'Outdoor Drone', resolution: '3840x2160', fps: 30, notes: 'Visualisasi laut lepas Teluk Jakarta pelayaran replika', panSpeed: 10, imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=350&q=80' },
    { id: 'cam-4', name: '🖥️ CAM 04 [Cyber Gamelan]', group: 'Virtual Set', resolution: '1920x1080', fps: 60, notes: 'Tampilan visualisator frekuensi synth audio gamelan', panSpeed: 12, imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=350&q=80' }
  ];

  // Overlay management templates
  const INITIAL_OVERLAYS: OverlayElement[] = [
    { id: 'ov-logo', name: 'Logo Perusahaan NusantaraVision', type: 'logo', content: '🔱 NUSANTARAVISION AI', visible: true, position: 'top-left', color: 'text-indigo-400' },
    { id: 'ov-watermark', name: 'Watermark Program Penyiaran', type: 'watermark', content: 'LIVE FROM BALI SET', visible: true, position: 'top-right', color: 'text-slate-500 text-[10px]' },
    { id: 'ov-lowerthird', name: 'Lower Third Nama Pembicara', type: 'lowerthird', content: 'Gusti Ayu Shanti - Purwarupa Sejarawan Bahari', visible: false, position: 'bottom-left', color: 'bg-indigo-950/90 border-indigo-500/40' },
    { id: 'ov-title', name: 'Title Card Pengantar Ekshibisi', type: 'titlecard', content: 'SESI LIVE STREAM: REKONSTRUKSI JUNG REPLIKA', visible: false, position: 'center', color: 'text-center bg-slate-900/95 border-violet-500 text-cyan-300' },
    { id: 'ov-scoreboard', name: 'Scoreboard Poin Pemirsa', type: 'scoreboard', content: 'Pemirsa Aktif: 12.8K | Donasi: Rp 8.45M', visible: false, position: 'bottom-right', color: 'bg-emerald-950/80 text-emerald-300' },
    { id: 'ov-timer', name: 'Timer Durasi Penayangan', type: 'timer', content: 'Live 02:45:12', visible: false, position: 'top-center', color: 'bg-rose-950/90 border-rose-500 text-rose-300' },
    { id: 'ov-notification', name: 'Notification Info Banner', type: 'notification', content: '📢 ALERT: Gusti Agung menyumbang Rp 1.500.000 via QRIS!', visible: false, position: 'top-center', color: 'bg-blue-950/95 border-blue-500 text-blue-200' }
  ];

  // Timeline schedule Planner segments
  const INITIAL_SEGMENTS: TimelineSegment[] = [
    { id: 'seg-1', timeCode: '00:00:00', title: 'Prolog & Penyalaan Alat Gamelan', activeSceneId: 'sc-1', duration: '05:00', cueNotes: 'Putar synth Cyber Gamelan perlahan agar membangkitkan tensi mistis bahari', status: 'completed' },
    { id: 'seg-2', timeCode: '00:05:00', title: 'Hitung Mundur Pelayaran', activeSceneId: 'sc-2', duration: '03:00', cueNotes: 'Tampilkan Overlay Timer di sebelah atas tengah layar', status: 'completed' },
    { id: 'seg-3', timeCode: '00:08:00', title: 'Sesi Diskusi dengan Gusti Ayu Shanti', activeSceneId: 'sc-3', duration: '15:00', cueNotes: 'Nyalakan Lower Third pembicara, siapkan asisten audio meredam desah angin', status: 'active' },
    { id: 'seg-4', timeCode: '00:23:00', title: 'Demonstrasi Meriam Cetbang Majapahit', activeSceneId: 'sc-4', duration: '10:00', cueNotes: 'Ganti ke Drone CAM 3 jika meriam dinyalakan untuk menangkap asap', status: 'pending' },
    { id: 'seg-5', timeCode: '00:33:00', title: 'Penutup & Pembacaan Donasi QRIS', activeSceneId: 'sc-5', duration: '07:00', cueNotes: 'Nyalakan overlay scoreboard dan putar audio musik bernada syahdu laras slendro', status: 'pending' }
  ];

  // Saved archive history database
  const INITIAL_ARCHIVE: SavedSessionRecord[] = [
    { id: 'sess-1', title: 'RECONSTRUCT_EPISODE_04_BALI.mp4', startTime: '22-06-2026 06:15', duration: '45:15', sizeMb: 2450, tags: ['Bali', 'Majapahit', 'Gamelan'], notes: 'Hasil audio sangat bersih karena dibantu AI voice isolator.' },
    { id: 'sess-2', title: 'PREPARATION_TACTICAL_CETBANG.mp4', startTime: '21-06-2026 19:30', duration: '12:40', sizeMb: 850, tags: ['Sandi', 'Cetbang', 'Testing'], notes: 'Perekaman uji coba bandwidth sebelum peluncuran resmi kabin.' },
    { id: 'sess-3', title: 'LONTAR_TRANSLATION_MASTER_H26x.mp4', startTime: '19-06-2026 14:00', duration: '33:10', sizeMb: 1980, tags: ['Lontar', 'Sejarah', 'Transkripsi'], notes: 'Transkripsi otomatis multibahasa tersimpan di metadata export.' }
  ];

  // Tab State
  // 'director' | 'camera' | 'overlays' | 'timeline' | 'archive'
  const [activeSegmentTab, setActiveSegmentTab] = useState<'director' | 'camera' | 'overlays' | 'timeline' | 'archive'>('director');

  // Streaming Live Status States
  const [isDirectorLive, setIsDirectorLive] = useState<boolean>(true);
  const [directorLiveDuration, setDirectorLiveDuration] = useState<number>(1692); // Start at 28 mins 12 secs
  const [isDirectorRecording, setIsDirectorRecording] = useState<boolean>(true);
  
  // Active states
  const [activeSceneId, setActiveSceneId] = useState<string>('sc-3');
  const [activeCameraId, setActiveCameraId] = useState<string>('cam-1');
  const [audioNormalizerOn, setAudioNormalizerOn] = useState<boolean>(true);
  const [autoDuckingLevel, setAutoDuckingLevel] = useState<number>(12); // dB reduction
  const [selectedSubLanguage, setSelectedSubLanguage] = useState<'id' | 'jv' | 'en' | 'ms'>('id');
  const [captionTextSize, setCaptionTextSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [searchArchiveQuery, setSearchArchiveQuery] = useState<string>('');

  // Timeline / cue list state
  const [timelineSegments, setTimelineSegments] = useState<TimelineSegment[]>(INITIAL_SEGMENTS);
  const [cueMarkerId, setCueMarkerId] = useState<string>('seg-3');

  // Overlays state
  const [overlays, setOverlays] = useState<OverlayElement[]>(INITIAL_OVERLAYS);
  const [customLowerThirdName, setCustomLowerThirdName] = useState<string>('Gusti Ayu Shanti - Purwarupa Sejarawan Bahari');
  const [customSubtitlePreset, setCustomSubtitlePreset] = useState<string>('Sub-Kuning-Bebas');

  // System statistics telemetry
  const [cpuUsageSim, setCpuUsageSim] = useState<number>(31.4);
  const [memUsageSim, setMemUsageSim] = useState<number>(4.28);
  const [storageUsageSim, setStorageUsageSim] = useState<number>(78.2); // GB
  const [activePacketsRate, setActivePacketsRate] = useState<number>(9420); // kbps
  const [warningLogs, setWarningLogs] = useState<{ id: string; text: string; time: string; severity: 'warning' | 'critical' }[]>([
    { id: 'al-1', text: 'Bitrate berfluktuasi karena lonjakan latensi ISP regional', time: '07:31', severity: 'warning' },
    { id: 'al-2', text: 'Penyimpanan cakram lokal melebihi batasan kuota anjuran (78.2GB / 100GB)', time: '07:34', severity: 'warning' }
  ]);

  // AI Recommendations logic
  const [sceneRecommendations, setSceneRecommendations] = useState<string[]>([
    'Rekomendasi Scene: Alihkan ke "Intro Banner" dalam 3 menit menyusul selesainya segmen diskusi Ayu.',
    'Saran Kamera: Kamera 3 (Drone Sim) memiliki pencahayaan terbaik di air saat ini.',
    'Saran Transisi: Gunakan transisi "Zoom" halus untuk dramatisasi saat meriam cetbang diperlihatkan.'
  ]);

  const [productionChecklist, setProductionChecklist] = useState<{ id: string; text: string; done: boolean }[]>([
    { id: 'ch-1', text: 'Konfigurasi RTMP stream encoder NVENC HEVC', done: true },
    { id: 'ch-2', text: 'Uji mikrofon presenter Budi & Ayu Shanti', done: true },
    { id: 'ch-3', text: 'Unduh metadata naskah terjemahan lontar kuno', done: true },
    { id: 'ch-4', text: 'Sematkan overlay logo NusantaraVision di pojok kiri atas', done: true },
    { id: 'ch-5', text: 'Hubungkan asisten vokal pintar penyaring derau angin (Noiseless AI)', done: false },
    { id: 'ch-6', text: 'Pastikan status rekaman master MP4 beroperasi normal', done: true }
  ]);

  // Toast events
  const [toasts, setToasts] = useState<{ id: string; text: string; type: 'success' | 'info' | 'warning' }[]>([]);

  // Telemetry real-time loop simulator
  useEffect(() => {
    const timer = setInterval(() => {
      // Natural fluctuating parameters simulation
      setCpuUsageSim(prev => {
        const change = (Math.random() * 6 - 3);
        return parseFloat(Math.max(10, Math.min(90, prev + change)).toFixed(1));
      });
      setMemUsageSim(prev => {
        const change = (Math.random() * 0.12 - 0.06);
        return parseFloat(Math.max(2.1, Math.min(7.8, prev + change)).toFixed(2));
      });
      if (isDirectorLive) {
        setDirectorLiveDuration(prev => prev + 1);
        setActivePacketsRate(prev => {
          const change = Math.floor(Math.random() * 180 - 90);
          return Math.max(4500, Math.min(11500, prev + change));
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isDirectorLive]);

  const triggerToast = (text: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const handleToggleChecklist = (id: string) => {
    setProductionChecklist(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c));
    triggerToast('Daftar periksa pra-siar berhasil dimutakhirkan!', 'info');
  };

  const handleSceneSwitch = (id: string) => {
    setActiveSceneId(id);
    triggerToast(`Skenario aktif dialihkan ke scene ID: ${id}`, 'success');
  };

  const handleCameraSwitch = (id: string) => {
    setActiveCameraId(id);
    triggerToast(`Kamera aktif dialihkan ke ${CAMERA_PRESETS.find(c => c.id === id)?.name}`, 'success');
  };

  const handleToggleOverlay = (id: string) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, visible: !o.visible } : o));
    const ov = overlays.find(o => o.id === id);
    if (ov) {
      triggerToast(`Visual overlay "${ov.name}" telah ${!ov.visible ? 'Dinyalakan' : 'Dimatikan'}`, 'info');
    }
  };

  const handleApplyLowerThird = () => {
    if (!customLowerThirdName.trim()) {
      triggerToast('Format nama lower third tidak boleh kosong!', 'warning');
      return;
    }
    setOverlays(prev => prev.map(o => o.id === 'ov-lowerthird' ? { ...o, content: customLowerThirdName } : o));
    triggerToast('Teks nama pembawa acara terpasang di canvas utama!', 'success');
  };

  const handleTriggerInteractiveAlert = (tagAlert: string) => {
    const timeNow = new Date().toTimeString().slice(0, 5);
    setWarningLogs(prev => [
      { id: Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11), text: `Pemberitahuan AI: ${tagAlert}`, time: timeNow, severity: 'warning' },
      ...prev
    ]);
    triggerToast(`Pemberitahuan darurat tersimpan di menu loging.`, 'warning');
  };

  const handleSaveTimelineSegment = (id: string) => {
    setTimelineSegments(prev => prev.map(seg => {
      if (seg.id === id) {
        return { ...seg, status: 'completed' };
      }
      return seg;
    }));
    triggerToast('Segmen timeline diselesaikan dengan baik.', 'success');
  };

  const formatDurationString = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[850px] relative overflow-hidden" id="workspace-broadcast-director-master">
      
      {/* Dynamic Toast Layer */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="broadcast-toasts">
        {toasts.map(toast => (
          <div key={toast.id} className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md animate-[slideIn_0.2s_ease-out] flex gap-3 pointer-events-auto ${
            toast.type === 'success' ? 'bg-emerald-950/90 border-emerald-505/40 text-emerald-200' :
            toast.type === 'warning' ? 'bg-amber-950/90 border-amber-501/40 text-amber-200' :
            'bg-slate-900/95 border-indigo-500/40 text-indigo-200'
          }`}>
            <div className="shrink-0 pt-0.5 animate-pulse">
              {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4" />}
            </div>
            <p className="text-[11px] font-medium leading-relaxed">{toast.text}</p>
          </div>
        ))}
      </div>

      {/* DASHBOARD TOP HEADER */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-violet-600/15 to-transparent border border-violet-500/25 text-violet-400 rounded-2xl flex items-center justify-center shadow-md">
            <Tv className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Broadcast Director Control Room
              </h3>
              <span className="px-2 py-0.5 bg-violet-500/10 border border-violet-400/20 text-violet-300 text-[9px] font-mono font-bold rounded-full select-none">Phase 13.4</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Ruang kendali sirkuit koordinatif digital - kelola kamera virtual, timeline cue points, caption dwi-bahasa Nusantara, dan overlay grafis secara real-time.</p>
          </div>
        </div>

        {/* COMPREHENSIVE STREAMING STATE ENGINE */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/45 p-1.5 rounded-2xl border border-slate-900">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-950/40 border border-rose-500/15 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[10px] font-mono font-bold uppercase text-rose-400">Siaran: ON</span>
            <span className="text-xs font-mono font-black text-slate-300 border-l border-rose-500/20 pl-2 ml-1">
              {formatDurationString(directorLiveDuration)}
            </span>
          </div>

          <button
            onClick={() => {
              setIsDirectorLive(!isDirectorLive);
              triggerToast(isDirectorLive ? 'Aliran siaran ditangguhkan temporer!' : 'Aliran siaran dilanjutkan seketika!', 'warning');
            }}
            className="px-3 py-1 bg-slate-950 border border-slate-850 text-[10px] uppercase font-mono font-bold rounded-xl cursor-pointer hover:bg-slate-900 transition-colors"
          >
            {isDirectorLive ? '⏸️ Jeda Siar' : '▶️ Teruskan Siar'}
          </button>

          <button
            onClick={() => {
              setIsDirectorRecording(!isDirectorRecording);
              triggerToast(isDirectorRecording ? 'Perekaman ditunda.' : 'Perekam lokal kembali menyimpan format master MP4.', 'info');
            }}
            className={`px-3 py-1 border text-[10px] uppercase font-mono font-bold rounded-xl cursor-pointer transition-colors flex items-center gap-1 ${
              isDirectorRecording ? 'bg-red-950/20 border-red-500/30 text-rose-300' : 'bg-slate-950 border-slate-850 text-slate-400'
            }`}
          >
            <Disc className={`w-3 h-3 ${isDirectorRecording ? 'animate-spin' : ''}`} />
            {isDirectorRecording ? 'REC ACTIVE' : 'START REC'}
          </button>
        </div>
      </div>

      {/* COMPREHENSIVE SUB-PAGES TABS BAR */}
      <div className="flex bg-slate-900/40 p-1 border border-slate-900 rounded-2xl select-none" id="director-tabs-holder">
        {[
          { id: 'director', label: 'AI Director General', icon: <Sparkles className="w-4 h-4 text-violet-400" /> },
          { id: 'camera', label: 'Camera Switcher Hub', icon: <Camera className="w-4 h-4 text-emerald-400" /> },
          { id: 'overlays', label: 'Overlay Manager Suite', icon: <Layers className="w-4 h-4 text-cyan-400" /> },
          { id: 'timeline', label: 'Timeline & Cue Planner', icon: <Clock className="w-4 h-4 text-amber-400" /> },
          { id: 'archive', label: 'Recording Archives & Reports', icon: <FileSpreadsheet className="w-4 h-4 text-rose-400" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveSegmentTab(tab.id as any);
              triggerToast(`Buka modul: ${tab.label}`, 'info');
            }}
            className={`flex-1 py-3 text-[11px] font-bold tracking-wider rounded-xl cursor-pointer transition-all flex flex-col md:flex-row items-center justify-center gap-2 ${
              activeSegmentTab === tab.id
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-md ring-1 ring-violet-500/10'
                : 'text-slate-450 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span className="hidden md:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* MAIN SYSTEM CONTAINER COLS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE CANVAS PREVIEW & ACTIVE TAB WORKSPACE (COLS 8) */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          
          {/* INTERACTIVE PROGRAM OUT PORT & CANVAS (Visible on main dashboard or switchable) */}
          <div className="bg-slate-900/10 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
              <div className="flex items-center gap-2">
                <MonitorCheck className="w-4.5 h-4.5 text-indigo-400" />
                <span className="text-xs font-bold text-slate-300 font-mono tracking-wider uppercase">Active Broadcast Director (Program Canvas Feed)</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
                <span>Preset: <span className="text-indigo-400 font-bold">1920x1080 @ 60FPS</span></span>
                <span className="px-1 py-0.5 bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 rounded">RTMP HEVC</span>
              </div>
            </div>

            {/* LIVE PROGRAM MONITOR COMPONENT */}
            <div className="bg-slate-950 w-full min-h-[300px] md:min-h-[340px] rounded-2xl relative overflow-hidden flex flex-col items-center justify-center border border-slate-900 shadow-2xl group">
              
              {/* Dynamic Camera Background visual rendering mapping */}
              <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <img 
                  src={CAMERA_PRESETS.find(c => c.id === activeCameraId)?.imageUrl} 
                  alt="Camera Output" 
                  className="w-full h-full object-cover opacity-35 transition-all duration-700 select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/45" />
              </div>

              {/* Upper Indicators HUD overlay within the Canvas image view */}
              <div className="absolute top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1 bg-violet-600 text-white rounded-md text-[9px] font-bold uppercase font-mono shadow animate-pulse">
                    DIRECTOR EYE: PGM OUT
                  </span>
                  <span className="px-2 py-1 bg-slate-900/90 border border-slate-800 text-slate-300 rounded-md text-[10px] font-mono">
                    Scene: {activeSceneId === 'sc-1' ? '🎬 Intro Banner' : activeSceneId === 'sc-2' ? '⏳ Live Countdown' : activeSceneId === 'sc-3' ? '🎙️ Ayu Shanti Room' : activeSceneId === 'sc-4' ? '🎮 Walkthrough' : '👋 Outro Greeting'}
                  </span>
                </div>

                <div className="flex gap-1.5">
                  <span className="px-2 py-1 bg-slate-950/80 text-emerald-400 border border-emerald-500/25 rounded-md text-[10px] font-mono">
                    Feed: {CAMERA_PRESETS.find(c => c.id === activeCameraId)?.name}
                  </span>
                </div>
              </div>

              {/* RENDER DYNAMIC ACTIVE OVERLAYS DIRECTLY ON SCREEN FOR ACCURACY */}
              <div className="absolute inset-0 z-20 pointer-events-none p-5 flex flex-col justify-between">
                
                {/* TOP LEFT / RIGHT OVERLAYS */}
                <div className="flex justify-between items-start w-full">
                  {overlays.find(o => o.id === 'ov-logo')?.visible && (
                    <div className="bg-slate-950/80 border border-slate-850 px-3 py-1.5 rounded-lg text-xs font-bold shadow text-indigo-300">
                      {overlays.find(o => o.id === 'ov-logo')?.content}
                    </div>
                  )}

                  {overlays.find(o => o.id === 'ov-watermark')?.visible && (
                    <div className="bg-slate-900/60 px-2 py-1 border border-slate-800/40 rounded text-[9px] font-mono tracking-widest text-slate-400">
                      {overlays.find(o => o.id === 'ov-watermark')?.content}
                    </div>
                  )}
                </div>

                {/* SCENIC MAIN TITLE CARDS (CENTER OVERLAY) */}
                {overlays.find(o => o.id === 'ov-title')?.visible && (
                  <div className="mx-auto my-auto z-30 p-5 rounded-2xl border bg-slate-950/95 border-violet-500 text-center text-cyan-300 max-w-md shadow-2xl">
                    <span className="text-[10px] font-mono uppercase tracking-widest block text-violet-400 mb-1">PENGUMPULAN ACARA</span>
                    <span className="text-xs font-black leading-snug">{overlays.find(o => o.id === 'ov-title')?.content}</span>
                  </div>
                )}

                {/* NOTIFICATION TOP BANNER OVERLAY */}
                {overlays.find(o => o.id === 'ov-notification')?.visible && (
                  <div className="absolute top-[60px] left-1/2 -translate-x-1/2 z-45 bg-blue-950/95 border border-blue-500/50 p-2 text-center rounded-xl text-[10.5px] font-mono text-blue-200 shadow-xl max-w-sm">
                    {overlays.find(o => o.id === 'ov-notification')?.content}
                  </div>
                )}

                {/* LOWER THIRDS / SCOREBOARDS / SUBTITLES OVERLAYS */}
                <div className="flex justify-between items-end w-full mt-auto">
                  {overlays.find(o => o.id === 'ov-lowerthird')?.visible && (
                    <div className="p-3 bg-slate-900/90 border border-indigo-500/40 text-slate-100 rounded-xl shadow-2xl max-w-xs">
                      <span className="text-[9px] uppercase tracking-widest text-[#B5C2CA] block mb-0.5">PEMBICARA AKTIF</span>
                      <span className="font-bold text-xs leading-normal block">{overlays.find(o => o.id === 'ov-lowerthird')?.content}</span>
                    </div>
                  )}

                  {/* MULTI-LANGUAGE LIVE SUBTITLE PREVIEW OVERLAY */}
                  <div className="bg-slate-950/95 border border-slate-800 p-2.5 rounded-lg max-w-xs text-left">
                    <div className="flex items-center gap-1.5 mb-1 justify-between">
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                        <span className="text-[9px] uppercase font-mono font-bold text-emerald-400">Live AI Subtitle</span>
                      </div>
                      <span className="text-[8px] font-mono text-slate-500 uppercase">{selectedSubLanguage === 'id' ? 'IDN' : selectedSubLanguage === 'jv' ? 'JAV' : selectedSubLanguage === 'en' ? 'ENG' : 'MAL'}</span>
                    </div>
                    <p className={`font-mono text-slate-200 leading-normal ${captionTextSize === 'sm' ? 'text-[9.5px]' : captionTextSize === 'lg' ? 'text-[12px]' : 'text-[10.5px]'}`}>
                      {selectedSubLanguage === 'id' && '"Selamat datang di ekshibisi pelayaran samudera purba sandi negara Majapahit."'}
                      {selectedSubLanguage === 'jv' && '"Sugeng rawuh wonten ing ekshibisi pelayaran samudra purba sandi negoro Majapahit."'}
                      {selectedSubLanguage === 'en' && '"Welcome to the ancient ocean voyaging exhibition of Majapahit state design."'}
                      {selectedSubLanguage === 'ms' && '"Selamat datang ke pameran pelayaran samudera purba rekaan negara Majapahit."'}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* SELECTION GRID CONTROLS FOR ACTIVE VIEWPORTS OR OVERLAYS ON THE GO */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-950/50 p-2 rounded-xl border border-slate-900">
              <div className="p-2 border-r border-slate-900/60">
                <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono block mb-1">Scene Sugestion:</span>
                <button 
                  onClick={() => handleSceneSwitch('sc-3')}
                  className="w-full text-left font-sans text-[11px] font-semibold text-slate-300 hover:text-indigo-400 truncate flex items-center gap-1 cursor-pointer"
                >
                  🎙️ Go back: Ayu Shanti Room
                </button>
              </div>

              <div className="p-2 border-r border-slate-900/60">
                <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono block mb-1">Quick Lower Third:</span>
                <button
                  onClick={() => handleToggleOverlay('ov-lowerthird')}
                  className={`w-full text-left font-sans text-[11px] font-semibold ${overlays.find(o => o.id === 'ov-lowerthird')?.visible ? 'text-rose-400' : 'text-slate-300 hover:text-cyan-400'} truncate cursor-pointer`}
                >
                  {overlays.find(o => o.id === 'ov-lowerthird')?.visible ? 'Hide Lower Third' : 'Show Lower Third'}
                </button>
              </div>

              <div className="p-2 border-r border-slate-900/60">
                <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono block mb-1">Donation Alert:</span>
                <button
                  onClick={() => handleToggleOverlay('ov-notification')}
                  className={`w-full text-left font-sans text-[11px] font-semibold ${overlays.find(o => o.id === 'ov-notification')?.visible ? 'text-rose-400' : 'text-slate-300 hover:text-blue-400'} truncate cursor-pointer`}
                >
                  {overlays.find(o => o.id === 'ov-notification')?.visible ? 'Dismiss Banner' : 'Simulate Donasi Out'}
                </button>
              </div>

              <div className="p-2">
                <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono block mb-1">Timer Overlay:</span>
                <button
                  onClick={() => handleToggleOverlay('ov-timer')}
                  className={`w-full text-left font-sans text-[11px] font-semibold ${overlays.find(o => o.id === 'ov-timer')?.visible ? 'text-rose-400' : 'text-teal-400 hover:text-teal-300'} truncate cursor-pointer`}
                >
                  {overlays.find(o => o.id === 'ov-timer')?.visible ? 'Hide Live Clock' : 'Activate Broadcast Timer'}
                </button>
              </div>
            </div>

          </div>

          {/* TAB CONTENT 1: AI DIRECTOR GENERAL PANEL */}
          {activeSegmentTab === 'director' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-violet-400" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">AI Production Director Pilot Engine</h4>
                    <p className="text-xs text-slate-400 mt-1">Mengotomatiskan rekomendasi peralihan kamera, transisi, dan memverifikasi kesiapan kru penyiaran.</p>
                  </div>
                </div>
                <div className="text-xs bg-slate-950 border border-slate-900 px-3 py-1 rounded-full text-emerald-400 font-mono">
                  Engine Grade: Supercharged
                </div>
              </div>

              {/* AI Recommendations Hub */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3">
                  <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 font-mono">
                    <SlidersHorizontal className="w-4 h-4" /> AI Scenic Recommendations (Beralih otomatis):
                  </span>
                  
                  <div className="flex flex-col gap-2">
                    {sceneRecommendations.map((rec, i) => (
                      <div key={i} className="flex gap-2 items-start border-b border-slate-900/60 pb-2 last:border-none">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div className="text-[11px] text-slate-350 leading-relaxed">
                          {rec}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-900 pt-3 mt-1 flex justify-between items-center text-[11px]">
                    <span className="text-slate-500">Auto transitions trigger delay:</span>
                    <span className="font-mono text-indigo-400 font-bold">0.40s Adaptive</span>
                  </div>
                </div>

                {/* Subtitle & Translation preparation */}
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-cyan-300 font-mono flex items-center gap-1">
                      <Languages className="w-4 h-4" /> Subtitle Preparation Center
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">Ganti target pelokalan penonton dwi-bahasa secara simultan dari draf transkripsi pelayaran:</p>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'id', name: 'Indonesian' },
                      { id: 'jv', name: 'Javanese' },
                      { id: 'en', name: 'English' },
                      { id: 'ms', name: 'Malay' }
                    ].map(lang => (
                      <button
                        key={lang.id}
                        onClick={() => {
                          setSelectedSubLanguage(lang.id as any);
                          triggerToast(`Leksikon teks takarir diganti ke bahasa ${lang.name}!`, 'info');
                        }}
                        className={`py-1.5 text-[10px] font-bold rounded-lg cursor-pointer text-center border ${
                          selectedSubLanguage === lang.id
                            ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-200'
                            : 'bg-slate-900 border-slate-850 text-slate-450 hover:bg-slate-850'
                        }`}
                      >
                        {lang.id.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-900 pt-3 mt-1 text-[11px] flex justify-between items-center text-slate-400">
                    <span>Subtitle Text Size:</span>
                    <div className="flex gap-1">
                      {['sm', 'md', 'lg'].map(sz => (
                        <button
                          key={sz}
                          onClick={() => setCaptionTextSize(sz as any)}
                          className={`px-2 py-0.5 text-[9px] font-bold rounded border uppercase ${
                            captionTextSize === sz ? 'bg-cyan-600 text-slate-950 border-cyan-500' : 'bg-slate-900 border-slate-800 text-slate-400'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Dynamic Production Checklist */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl">
                <span className="text-xs font-bold text-slate-350 block mb-3 font-mono">📋 Live Production Director Pre-Flight Checklist:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {productionChecklist.map(item => (
                    <div 
                      key={item.id}
                      onClick={() => handleToggleChecklist(item.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        item.done 
                          ? 'bg-emerald-950/10 border-emerald-500/25 text-emerald-400' 
                          : 'bg-slate-900 border-slate-850 text-slate-450 hover:bg-slate-850'
                      }`}
                    >
                      <span className="text-[11px] leading-relaxed pr-2">{item.text}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${item.done ? 'bg-emerald-500 border-emerald-400' : 'border-slate-700'}`}>
                        {item.done && <Check className="w-3 h-3 text-slate-950 stroke-[3px]" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT 2: CAMERA SWITCHER HUB */}
          {activeSegmentTab === 'camera' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Camera className="w-5 h-5 text-emerald-400" /> Virtual Camera Preset Switching Matrix
                </h4>
                <p className="text-xs text-slate-400 mt-1">Koordinasikan sudut pandang kamera, edit parameter kecepatan pan/tilt dwi-dimensi, dan catat instruksi notes untuk kameramen virtual.</p>
              </div>

              {/* Camera Switcher Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CAMERA_PRESETS.map(cam => {
                  const isActive = activeCameraId === cam.id;
                  return (
                    <div
                      key={cam.id}
                      onClick={() => handleCameraSwitch(cam.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-between gap-4 ${
                        isActive
                          ? 'bg-emerald-950/15 border-emerald-500 text-slate-100 ring-1 ring-emerald-500/20'
                          : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      {/* Live Image Thumbnail Preview */}
                      <div className="h-28 w-full rounded-xl overflow-hidden relative border border-slate-900/60 select-none">
                        <img 
                          src={cam.imageUrl} 
                          alt={cam.name} 
                          className="w-full h-full object-cover select-none pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors" />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-950/80 text-[10px] rounded font-mono border border-slate-800">
                          {cam.group}
                        </span>
                        {isActive && (
                          <span className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 font-black text-white text-[9px] rounded font-mono uppercase tracking-wider animate-pulse">
                            ACTIVE FEED
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold leading-normal">{cam.name}</span>
                          <span className="text-[10px] font-mono text-slate-500">{cam.resolution} @ {cam.fps}fps</span>
                        </div>
                        <p className="text-[10.5px] italic text-slate-450 leading-relaxed">
                          {cam.notes}
                        </p>
                      </div>

                      <div className="border-t border-slate-900 pt-3 mt-1 flex justify-between items-center text-[10px] font-mono">
                        <span>Speed Pan: <span className="text-emerald-400 font-bold">{cam.panSpeed} ms</span></span>
                        <span className="text-slate-500">Virtual Arc Linkage</span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* TAB CONTENT 3: OVERLAY MANAGER SUITE */}
          {activeSegmentTab === 'overlays' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-5 h-5 text-cyan-400" /> Active Overlay & Lower Third Composer
                </h4>
                <p className="text-xs text-slate-400 mt-1">Nyalakan visual identitas branding, ubah isian lower third tamu secara manual, dan tempatkan scoreboard atau banner donasi.</p>
              </div>

              {/* Overlays Switcher Table */}
              <div className="bg-slate-950 p-4 border border-slate-905 rounded-xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Daftar Lapisan Grafis Siap Pakai (Active Overlay Banks):</span>
                <div className="flex flex-col gap-2">
                  {overlays.map(ov => (
                    <div key={ov.id} className="flex items-center justify-between bg-slate-900 border border-slate-850 p-3 rounded-xl">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-slate-200">{ov.name}</span>
                        <span className="text-[10.5px] font-mono text-slate-500 uppercase">Posisi: {ov.position} | Jenis: {ov.type}</span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="max-w-[150px] md:max-w-xs text-[11px] font-mono text-slate-450 truncate italic border-r border-slate-800 pr-5">
                          {ov.content}
                        </div>
                        <button
                          onClick={() => handleToggleOverlay(ov.id)}
                          className={`px-3 py-1.5 text-[10.5px] font-bold rounded-lg cursor-pointer ${
                            ov.visible
                              ? 'bg-rose-950 border border-rose-500/25 text-rose-300'
                              : 'bg-indigo-600 hover:bg-slate-850 text-slate-950 hover:text-slate-200 font-black'
                          }`}
                        >
                          {ov.visible ? 'Matikan' : 'Aktifkan'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lower Third Editing Config */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-4">
                <span className="text-xs font-bold text-slate-350 block font-mono">Modifikasi Teks Lower Third (Sesi Pengantar):</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <span className="text-[10px] text-slate-500 uppercase font-mono">Nama & Gelar Pembicara:</span>
                    <input
                      type="text"
                      className="bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-slate-200 rounded-xl focus:outline-none"
                      value={customLowerThirdName}
                      onChange={(e) => setCustomLowerThirdName(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex items-end">
                    <button
                      onClick={handleApplyLowerThird}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-slate-100 font-bold text-xs rounded-xl cursor-pointer"
                    >
                      Perbarui Lower Third
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT 4: TIMELINE & CUE PLANNER */}
          {activeSegmentTab === 'timeline' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-400" /> Live Production Timeline & Cue Marker System
                </h4>
                <p className="text-xs text-slate-400 mt-1">Kelola kerangka susunan durasi per segmen acara penayangan kapal Majapahit, saksikan cue notes dari pimpinan sutradara.</p>
              </div>

              {/* Segmented Timeline lists */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <span className="text-xs font-bold text-slate-350 font-mono">Keterangan Daftar Segmen Penayangan Bahari:</span>
                  <span className="text-[10px] text-slate-550 font-mono">Siklus: UTC+8 WITA</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {timelineSegments.map(seg => {
                    const isActive = cueMarkerId === seg.id;
                    return (
                      <div
                        key={seg.id}
                        className={`p-3.5 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-3 transition-all ${
                          isActive 
                            ? 'bg-amber-950/15 border-amber-500 text-amber-200 shadow-md ring-1 ring-amber-500/25'
                            : seg.status === 'completed'
                            ? 'bg-slate-900/40 border-slate-900/60 text-slate-450 opacity-60'
                            : 'bg-slate-900 border-slate-850 text-slate-350'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <code className="text-[10px] bg-slate-950 border border-slate-900 px-2.5 py-0.5 rounded text-amber-400 font-mono">
                            {seg.timeCode}
                          </code>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold">{seg.title}</span>
                            <span className="text-[10px] text-slate-500">Target Scene ID: {seg.activeSceneId} | Est. Durasi: {seg.duration} m</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end border-t md:border-none border-slate-900/40 pt-2 md:pt-0">
                          <span className="text-[10px] italic text-slate-400 max-w-xs truncate text-right mr-3">
                            {seg.cueNotes}
                          </span>
                          
                          {seg.status === 'completed' ? (
                            <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setCueMarkerId(seg.id);
                                handleSceneSwitch(seg.activeSceneId);
                                handleSaveTimelineSegment(seg.id);
                              }}
                              className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-slate-950 text-[10px] font-black rounded-lg cursor-pointer transition-colors"
                            >
                              Picu Aktif
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT 5: RECORDING ARCHIVES & REPORTS */}
          {activeSegmentTab === 'archive' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-rose-400" /> Live Archive Brower & Metadata Reporter
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Integrasi unduhan video rekaman lokal lengkap dengan lambaian berkas metadata JSON untuk kebutuhan asip siar.</p>
                </div>
              </div>

              {/* Archive Search Bar */}
              <div className="bg-slate-950 p-4 border border-slate-903 rounded-xl flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-350 truncate block font-mono">Cari Berkas Rekaman (Penyimpanan Cakram Lokal):</span>
                <input
                  type="text"
                  placeholder="Ketik kata kunci nama berkas atau tags..."
                  value={searchArchiveQuery}
                  onChange={(e) => setSearchArchiveQuery(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xs px-3 py-1.5 rounded-lg text-slate-200 w-64 focus:outline-none"
                />
              </div>

              {/* Archive Sessions Explorer */}
              <div className="flex flex-col gap-2.5">
                {INITIAL_ARCHIVE
                  .filter(item => item.title.toLowerCase().includes(searchArchiveQuery.toLowerCase()))
                  .map(sess => (
                    <div key={sess.id} className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 border border-slate-850 rounded-lg flex items-center justify-center text-rose-400">
                          <Film className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs font-bold text-slate-200">{sess.title}</span>
                          <span className="text-[10px] text-slate-550 font-mono">Tanggal Rekam: {sess.startTime} | Ukuran: {sess.sizeMb} MB | Durasi: {sess.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {sess.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[9px] text-slate-400 font-mono uppercase rounded">
                            {t}
                          </span>
                        ))}
                        <button
                          onClick={() => {
                            const metadata = {
                              id: sess.id,
                              title: sess.title,
                              recordedAt: sess.startTime,
                              duration: sess.duration,
                              tags: sess.tags,
                              engine: 'NusantaraVision AI Broadcast Director v13.4'
                            };
                            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(metadata, null, 2));
                            const downloadAnchor = document.createElement('a');
                            downloadAnchor.setAttribute("href", dataStr);
                            downloadAnchor.setAttribute("download", `${sess.title.split('.')[0]}_metadata.json`);
                            document.body.appendChild(downloadAnchor);
                            downloadAnchor.click();
                            downloadAnchor.remove();
                            triggerToast(`Metadata untuk ${sess.title} berhasil diunduh!`, 'success');
                          }}
                          className="p-1.5 text-indigo-400 hover:text-white hover:bg-indigo-950 rounded border border-slate-900 cursor-pointer text-xs flex items-center gap-1 font-mono font-bold"
                          title="Ekspor Metadata JSON"
                        >
                          <Download className="w-3.5 h-3.5" /> METADATA
                        </button>
                      </div>

                    </div>
                  ))}
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN (COLS 4): SYSTEM MONITORING, ACTIVE WARNINGS & TELEMETRY */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          
          {/* SYSTEM HARDWARE & BROADCAST METRICS MONITORING */}
          <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 flex flex-col gap-4">
            
            <div className="border-b border-slate-900 pb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-300 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" /> Telemetry Inspector
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Siklus: 1500ms</span>
            </div>

            <div className="flex flex-col gap-3">
              
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-slate-400 flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-cyan-400" /> NV-Graphics Card CPU Usage</span>
                  <span className="font-mono text-cyan-300 font-bold">{cpuUsageSim}%</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900/80">
                  <div 
                    className="bg-cyan-500 h-full transition-all duration-1000" 
                    style={{ width: `${Math.min(100, cpuUsageSim)}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-slate-400 flex items-center gap-1"><Database className="w-3.5 h-3.5 text-indigo-400" /> NV-Core Dedicated VRAM Memory</span>
                  <span className="font-mono text-indigo-300 font-bold">{memUsageSim} GB / 8.00GB</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900/80">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-1000" 
                    style={{ width: `${(memUsageSim / 8.00) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-slate-400 flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-emerald-400" /> Local Storage Drive Quota</span>
                  <span className="font-mono text-emerald-300 font-bold">{storageUsageSim} GB / 100.00GB</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900/80">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-1000" 
                    style={{ width: `${(storageUsageSim / 100.00) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-[10.5px] border-t border-slate-900 pt-3">
                <span className="text-slate-400 flex items-center gap-1"><Network className="w-3.5 h-3.5 text-purple-400" /> Bitrate Transmisi Cepat</span>
                <span className="font-mono text-purple-300 font-bold">{isDirectorLive ? `${activePacketsRate} kbps` : '0 kbps'}</span>
              </div>

            </div>

          </div>

          {/* ACTIVE CRITICAL ALERTS & EMERGENCY LOGS MODULE */}
          <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 flex flex-col gap-3">
            
            <span className="text-xs font-bold text-slate-350 block mb-1 font-mono uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
              <AlertCircle className="text-rose-400 w-4 h-4 animate-bounce" /> Active Warnings & Alerts logs
            </span>

            <div className="flex flex-col gap-2.5">
              {warningLogs.map(log => (
                <div key={log.id} className="p-3 bg-slate-950 border border-slate-900/80 rounded-xl flex items-start gap-2.5 relative">
                  <div className="pt-0.5 shrink-0 select-none">
                    <span className="w-2 h-2 rounded-full bg-amber-500 block animate-[ping_1.5s_infinite]" />
                  </div>
                  
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[10.5px] text-slate-300 leading-normal">{log.text}</p>
                    <span className="text-[8px] font-mono text-slate-550 uppercase">Terdeteksi pada: {log.time} WITA</span>
                  </div>

                  <button
                    onClick={() => {
                      setWarningLogs(prev => prev.filter(w => w.id !== log.id));
                      triggerToast('Notifikasi peringatan dibersihkan.', 'info');
                    }}
                    className="absolute top-2 right-2 text-slate-650 hover:text-slate-300 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {warningLogs.length === 0 && (
                <div className="p-4 text-center text-[11px] text-slate-600 bg-slate-950 rounded-xl border border-dashed border-slate-900 leading-relaxed font-mono">
                  ✨ Bersih: Seluruh parameter aliran jaringan dan kartu grafis beroperasi prima tanpa peringatan.
                </div>
              )}
            </div>

            {/* Simulated alert triggering button for manual operations */}
            <div className="border-t border-slate-900 pt-2.5 mt-1">
              <button
                onClick={() => handleTriggerInteractiveAlert('Suhu GPU VM-Graphics melampaui batas optimal (78C)')}
                className="w-full py-1.5 bg-slate-950 border border-slate-850 text-rose-400 hover:text-rose-300 font-mono text-[9px] uppercase font-bold rounded-lg cursor-pointer transition-colors"
              >
                ⚠️ Laporkan Peringatan VM Manual
              </button>
            </div>

          </div>

          {/* BROADCAST DIRECTOR QUICK ADVICE BOX */}
          <div className="bg-gradient-to-br from-indigo-950/20 to-slate-950 border border-slate-900 p-5 rounded-2.5xl flex flex-col gap-2.5">
            <span className="text-[10px] text-indigo-400 font-mono uppercase block tracking-wider">Direktur AI — Catatan Acara</span>
            <p className="text-[11px] text-slate-350 leading-relaxed">
              Model pembimbing merekomendasikan transisi <strong>Wave Cross-fade</strong> berdurasi <strong>0.35 detik</strong> saat beralih antara presenter Budi dan Gusti Ayu Shanti untuk kenyamanan mata pelihat.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
