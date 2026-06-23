// NusantaraVision AI — Phase 13.2 AI Podcast & Narration Studio Component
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
  Mic,
  Music,
  FolderOpen,
  Search,
  Star,
  Download,
  Upload,
  Clock,
  CheckCircle2,
  X,
  Info,
  Shield,
  FileAudio,
  Activity,
  Split,
  Tag,
  Maximize2,
  Check,
  UserCheck,
  Radio,
  FileText,
  AlignLeft,
  Settings,
  Tv,
  AlertCircle,
  Scissors,
  Bookmark,
  ChevronDown,
  Layers,
  Archive,
  Save,
  Languages,
  ArrowRight,
  BookOpen,
  Rss,
  Image as ImageIcon,
  Edit2,
  PlusCircle,
  Clock3,
  CheckSquare
} from 'lucide-react';

interface Episode {
  id: string;
  title: string;
  seriesId: string;
  status: 'Published' | 'Draft' | 'Scheduled' | 'Ready to Publish';
  hosts: string[];
  duration: string;
  chaptersCount: number;
  date: string;
  coverArt: string;
  category: string;
}

interface Series {
  id: string;
  title: string;
  description: string;
  category: string;
  language: string;
  episodesCount: number;
}

interface ScriptChapter {
  id: string;
  title: string;
  durationEst: string; // duration estimation
  notes: string;
  content: string;
  sceneMarkerTime: number; // scene position in seconds
}

interface ScriptVersion {
  id: string;
  label: string;
  savedAt: string;
  contentSummary: string;
}

export default function AIPodcastStudio() {
  // Mock constant series options
  const INITIAL_SERIES: Series[] = [
    { id: 's-1', title: 'Kemaharajaan Bahari Nusantara', description: 'Ekspedisi mendalam menyusuri peradaban maritim legendaris dan keandalan armada perang.', category: 'Sejarah & Budaya', language: 'id', episodesCount: 12 },
    { id: 's-2', title: 'Future-Tech & Cyber Gamelan', description: 'Masa depan perpaduan instrumen tradisional dengan sistem kecerdasan buatan.', category: 'Teknologi & Seni', language: 'id', episodesCount: 5 },
    { id: 's-3', title: 'Nusantara Voice Chronicles (EN)', description: 'English translation of the wisdoms from ancient lontar records parsed by AI Speech synthesis.', category: 'Education', language: 'en', episodesCount: 8 }
  ];

  const INITIAL_EPISODES: Episode[] = [
    { id: 'ep-1', title: 'Episode 14: Karang Utara dan Jung Raksa Samudera', seriesId: 's-1', status: 'Published', hosts: ['Budi (Baritone)', 'Eyang Joko (Guest)'], duration: '18 mins', chaptersCount: 4, date: '22-06-2026', coverArt: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&q=80', category: 'Sejarah' },
    { id: 'ep-2', title: 'Episode 15: Sandi Negara Kadiri & Gendang Cetbang', seriesId: 's-1', status: 'Ready to Publish', hosts: ['Rani (Sundanese Mezzo)', 'Michael (Guest US)'], duration: '22 mins', chaptersCount: 5, date: '22-06-2026', coverArt: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&q=80', category: 'Sejarah' },
    { id: 'ep-3', title: 'Episode 16Draft: Algoritma Kecapi Cyberpunk', seriesId: 's-2', status: 'Draft', hosts: ['Budi (Baritone)'], duration: '15 mins', chaptersCount: 3, date: '21-06-2026', coverArt: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&q=80', category: 'Sains' }
  ];

  const EPISODE_TEMPLATES = [
    { id: 't-1', name: 'Documentary Classic (Intro / 3 Chapters / Music Ducking / Outro)', duration: '20m', tracksCount: 4 },
    { id: 't-2', name: 'Interview Dual-Host (Intro Sound / Split Mic A-B / Middle Ads / Ending)', duration: '45m', tracksCount: 5 },
    { id: 't-3', name: 'Solo Narrated Audiobook (Single Mic UHD / De-noised / Ambient Background Pad)', duration: '15m', tracksCount: 3 }
  ];

  const INITIAL_CHAPTERS: ScriptChapter[] = [
    { id: 'c-1', title: 'Pendahuluan: Suara Ombak Selat Malaka', durationEst: '3m 15s', sceneMarkerTime: 12, notes: 'Putar latar belakang: Gamelan Ambience (Medium Vol)', content: '[Budi]: Selamat malam pendengar Nusantara. Malam ini kita bersiap mengarungi perjalanan mengesankan ke masa tahun 1350, menyusuri riak ombak Selat Malaka yang menyimpan harta karun legenda kemaritiman.' },
    { id: 'c-2', title: 'Bab I: Pembangunan Jung Raksasa', durationEst: '5m 40s', sceneMarkerTime: 120, notes: 'Latar music: Dynamic Gamelan (low volume). Efek kapak memotong kayu jati lampau.', content: '[Eyang Joko]: Jung raksasa Majapahit bukanlah sekadar kapal kayu biasa. Berukuran panjang hingga enam puluh depa, dinding lambungnya dilapisi empat lapis papan jati tebal berperekat damar tahan tembakan bola meriam.' },
    { id: 'c-3', title: 'Bab II: Siasat Sandi Angin Utara', durationEst: '4m 10s', sceneMarkerTime: 462, notes: 'Isolasi audio, kurangi noice mikrofon latar.', content: '[Budi]: Menembus armada patroli asing membutuhkan kecermatan tinggi. Di sinilah kepiawaian mendeteksi tiupan angin utara memegang peran krusial bagi keselamatan rute ekspedisi.' }
  ];

  // Component states
  const [activeSubTab, setActiveSubTab] = useState<'podcast_mgr' | 'narration_ai' | 'script_studio' | 'recording_edit' | 'dashboard'>('podcast_mgr');
  
  const [series, setSeries] = useState<Series[]>(INITIAL_SERIES);
  const [episodes, setEpisodes] = useState<Episode[]>(INITIAL_EPISODES);
  const [chapters, setChapters] = useState<ScriptChapter[]>(INITIAL_CHAPTERS);
  
  // Custom Selection
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('s-1');
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<string>('ep-2');
  const [activeChapterId, setActiveChapterId] = useState<string>('c-1');
  const [scriptTitle, setScriptTitle] = useState<string>('Skenario Dokumenter Bahari Episode 15');
  const [scriptContent, setScriptContent] = useState<string>('');

  // Version History states
  const [versions, setVersions] = useState<ScriptVersion[]>([
    { id: 'v-1', label: 'Draft Pertama (Budi)', savedAt: '22-06-2026 10:15', contentSummary: 'Pendahuluan ombak Malaka dan kutipan sejarah Lontar' },
    { id: 'v-2', label: 'Revisi II: Masukan Eyang Joko', savedAt: '22-06-2026 12:44', contentSummary: 'Penambahan data Jung Jati lapis 4 dan adaptasi naskah' }
  ]);

  // Audio simulator states (Multi-track recording and editing)
  const [isTimelinePlaying, setIsTimelinePlaying] = useState<boolean>(false);
  const [playheadTimeSec, setPlayheadTimeSec] = useState<number>(35);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Background layers configuration
  const [bgMusicLayerVol, setBgMusicLayerVol] = useState<number>(45);
  const [bgAmbientLayerVol, setBgAmbientLayerVol] = useState<number>(20);
  const [duckingThreshold, setDuckingThreshold] = useState<number>(-22); // dB
  const [duckingAmount, setDuckingAmount] = useState<number>(75); // %
  const [autoDuckingOn, setAutoDuckingOn] = useState<boolean>(true);

  // Micro and recordings state
  const [isRecordingLive, setIsRecordingLive] = useState<boolean>(false);
  const [recordingTrackSelection, setRecordingTrackSelection] = useState<'Mic Host 1' | 'Mic Guest 2' | 'Ambience Line'>('Mic Host 1');
  const [liveRecTimer, setLiveRecTimer] = useState<number>(0);
  const recIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Podcast Creator form inputs
  const [newEpTitle, setNewEpTitle] = useState<string>('');
  const [newEpCategory, setNewEpCategory] = useState<string>('Sejarah');
  const [newEpCoverUrl, setNewEpCoverUrl] = useState<string>('');

  // Narrative AI Inputs
  const [narrationModeType, setNarrationModeType] = useState<'Long-form' | 'Story' | 'Documentary' | 'News' | 'Educational' | 'Audiobook'>('Documentary');
  const [narrationTargetSpeaker, setNarrationTargetSpeaker] = useState<string>('Budi (Baritone)');
  const [narrationDraftPrompt, setNarrationDraftPrompt] = useState<string>('Buat kelanjutan naskah narasi tentang taktik pertempuran laut berjarak dekat menggunakan cetbang perunggu...');

  // Publishing Inputs (RSS and Cover integration)
  const [pubAuthorName, setPubAuthorName] = useState<string>('Adimove Nusantara Studio');
  const [pubEpNumber, setPubEpNumber] = useState<number>(15);
  const [pubCoverArtUrl, setPubCoverArtUrl] = useState<string>('https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&q=80');
  const [pubTagsCsv, setPubTagsCsv] = useState<string>('majapahit, sejarah, maritim, foley, podcast, bahari');
  const [rssFeedExported, setRssFeedExported] = useState<boolean>(false);

  // Storage and system statuses simulation metrics
  const [activeQueueTaskCount, setActiveQueueTaskCount] = useState<number>(0);
  const [processingProgress, setProcessingProgress] = useState<number | null>(null);
  const [storageUsageMB, setStorageUsageMB] = useState<number>(34.8);

  // Feedback notifications
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'info' | 'error'; text: string }[]>([]);

  // Toggle active chapter text sync
  useEffect(() => {
    const chap = chapters.find(c => c.id === activeChapterId);
    if (chap) {
      setScriptContent(chap.content);
    }
  }, [activeChapterId, chapters]);

  // Live timeline playhead simulator
  useEffect(() => {
    if (isTimelinePlaying) {
      timerRef.current = setInterval(() => {
        setPlayheadTimeSec(prev => {
          if (prev >= 120) {
            setIsTimelinePlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimelinePlaying]);

  // Live Recording timing simulator
  useEffect(() => {
    if (isRecordingLive) {
      recIntervalRef.current = setInterval(() => {
        setLiveRecTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (recIntervalRef.current) clearInterval(recIntervalRef.current);
    }
    return () => {
      if (recIntervalRef.current) clearInterval(recIntervalRef.current);
    };
  }, [isRecordingLive]);

  const triggerToast = (type: 'success' | 'info' | 'error', text: string) => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Add custom series episodes
  const handleCreateEpisode = () => {
    if (!newEpTitle.trim()) {
      triggerToast('error', 'Silakan tentukan judul episode baru!');
      return;
    }
    const newEp: Episode = {
      id: `ep-${Date.now()}`,
      title: newEpTitle,
      seriesId: selectedSeriesId,
      status: 'Draft',
      hosts: ['Budi (Baritone)'],
      duration: '0 mins',
      chaptersCount: 0,
      date: new Date().toLocaleDateString('id-ID'),
      coverArt: newEpCoverUrl || 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&q=80',
      category: newEpCategory
    };
    setEpisodes(prev => [...prev, newEp]);
    setNewEpTitle('');
    triggerToast('success', `Berhasil membuat rancangan episode baru: ${newEp.title}`);
  };

  // Script Saving and version control
  const handleSaveActiveScript = () => {
    setChapters(prev => prev.map(c => c.id === activeChapterId ? { ...c, content: scriptContent } : c));
    
    // Add version record
    const newVer: ScriptVersion = {
      id: `ver-${Date.now()}`,
      label: `Versi Manual ${versions.length + 1}`,
      savedAt: new Date().toLocaleTimeString(),
      contentSummary: scriptContent.slice(0, 50) + '...'
    };
    setVersions(prev => [newVer, ...prev]);
    triggerToast('success', 'Rancangan naskah disematkan dan disimpan otomatis (Autosave aktif).');
  };

  // AI Script assistant prompt execution
  const handleExecuteAIScriptAssistant = () => {
    if (!scriptContent.trim()) {
      triggerToast('error', 'Tulis kutipan teks mentah atau draft utama pembuka dahulu!');
      return;
    }
    triggerToast('info', 'Mengatur ide taktis, menganalisis intonasi sajak, dan menyusun korelasi narasi...');
    
    setTimeout(() => {
      const generatedExpansion = `\n\n[Skenario Lanjutan AI]: "Proyektil cetbang perunggu dilepaskan dengan presisi tinggi mengoyak layar kapal lawan. Dengan radius dentuman gemuruh yang menakjubkan, taktik pertahanan silang menstabilkan kemudi utama."`;
      setScriptContent(prev => prev + generatedExpansion);
      triggerToast('success', 'AI asisten berhasil menyunting paragraf narasi baru!');
    }, 2000);
  };

  // Audiobook and Narration synthesis simulations
  const handleSynthesizeNarrativeAI = () => {
    triggerToast('info', `Menginisiasi Sintesis Narasi ${narrationModeType} (Aktor: ${narrationTargetSpeaker})...`);
    setActiveQueueTaskCount(prev => prev + 1);
    setProcessingProgress(10);

    const intv = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev === null) {
          clearInterval(intv);
          return null;
        }
        if (prev < 90) {
          return prev + 30;
        } else {
          clearInterval(intv);
          // Insert finished podcast item or show successful toast
          triggerToast('success', `Selesai Mensitesis Narasi Long-form ${narrationModeType} UHD! Berkas seberat 11.2 MB masuk ke pustaka.`);
          setStorageUsageMB(prev => parseFloat((prev + 11.2).toFixed(1)));
          setActiveQueueTaskCount(prevCount => Math.max(0, prevCount - 1));
          
          // Append simulation episode
          const bonusEp: Episode = {
            id: `ep-${Date.now()}`,
            title: `AI Synthesized: ${narrationModeType} Audio-Reading`,
            seriesId: selectedSeriesId,
            status: 'Ready to Publish',
            hosts: [narrationTargetSpeaker],
            duration: '8 mins',
            chaptersCount: 1,
            date: new Date().toLocaleDateString('id-ID'),
            coverArt: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&q=80',
            category: 'Edukasi'
          };
          setEpisodes(prev => [bonusEp, ...prev]);
          return null;
        }
      });
    }, 1500);
  };

  // Recording Simulation
  const handleToggleLiveRecording = () => {
    if (!isRecordingLive) {
      setIsRecordingLive(true);
      setLiveRecTimer(0);
      triggerToast('info', `Sesi mikrofon aktif pararel untuk trek: ${recordingTrackSelection}. Menyeimbangkan desibel...`);
    } else {
      setIsRecordingLive(false);
      triggerToast('success', `Sesi rekaman multi-track selesai! Disimpan sebagai: "Multi_Track_Record_${liveRecTimer}s.wav"`);
      // Update local simulation size
      const sizeAdd = parseFloat((liveRecTimer * 0.12).toFixed(2));
      setStorageUsageMB(prev => parseFloat((prev + sizeAdd).toFixed(1)));
    }
  };

  // Template apply helper
  const handleApplyTemplate = (tplName: string) => {
    triggerToast('success', `Template "${tplName}" sukses diimplementasikan ke lintasan multi-track timeline.`);
  };

  // Publishing & RSS setup
  const handlePublishRssFeed = () => {
    if (!selectedEpisodeId) {
      triggerToast('error', 'Silakan tentukan episode yang ingin Anda tautkan pada RSS Feed!');
      return;
    }
    const matchedEp = episodes.find(e => e.id === selectedEpisodeId);
    if (!matchedEp) return;

    triggerToast('info', 'Menyiapkan metadata XML, cover art beresolusi UHD, dan tag feed iTunes...');
    setTimeout(() => {
      setRssFeedExported(true);
      
      // Update status to Published
      setEpisodes(prev => prev.map(e => e.id === selectedEpisodeId ? { ...e, status: 'Published' } : e));
      triggerToast('success', `Episode "${matchedEp.title}" sukses dipublikasikan ke RSS Feed Nusantara!`);
    }, 1500);
  };

  // Export audio handlers
  const handleExportFormatAction = (fmt: string) => {
    triggerToast('info', `Melakukan mastering kompresi gelombang audio ke format: .${fmt.toUpperCase()}`);
    setTimeout(() => {
      triggerToast('success', `Berkas nusantaravision_podcast_master.${fmt} sukses dipasang.`);
    }, 1800);
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[750px] relative overflow-hidden" id="workspace-podcast-studio-parent">
      
      {/* Toast Alert System */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="podcast-toasts">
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

      {/* HEADER SECTION METRICS */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-violet-600/10 to-transparent border border-violet-500/20 text-violet-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Rss className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Podcast & Narration Studio
              </h3>
              <span className="px-2 py-0.5 bg-violet-500/10 border border-violet-400/20 text-violet-400 text-[9px] font-mono font-bold rounded-full select-none">Phase 13.2</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Long-form narration generator, multi-track timeline chapter manager, direct XML RSS feeds publishing suite.</p>
          </div>
        </div>

        {/* METRICS HUB */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto bg-slate-900/40 border border-slate-900 rounded-2xl p-2.5">
          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Podcast Storage</span>
            <span className="text-xs font-bold font-mono text-slate-200 mt-0.5 block">{storageUsageMB} MB</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left sm:border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Recording Queue</span>
            <span className="text-xs font-bold font-mono text-amber-400 mt-0.5 block">
              {activeQueueTaskCount} Aktif
            </span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Engine Model</span>
            <span className="text-xs font-bold font-mono text-emerald-400 mt-0.5 block">CastMaster Pro</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Bitrate Master</span>
            <span className="text-xs font-bold font-mono text-cyan-400 mt-0.5 block">FLAC 192kbps</span>
          </div>
        </div>
      </div>

      {/* SUB-TABS SELECTOR */}
      <div className="flex bg-slate-900/40 p-1 border border-slate-900 rounded-2xl select-none" id="podcast-sub-tabs-bar">
        {[
          { id: 'podcast_mgr', label: 'Series & Episode Manager', icon: <Archive className="w-4 h-4 text-violet-400" /> },
          { id: 'narration_ai', label: 'Long-form AI Narration', icon: <BookOpen className="w-4 h-4 text-emerald-400" /> },
          { id: 'script_studio', label: 'Rich Script Studio', icon: <FileText className="w-4 h-4 text-cyan-400" /> },
          { id: 'recording_edit', label: 'Recording & Track Ducking', icon: <Sliders className="w-4 h-4 text-amber-400" /> },
          { id: 'dashboard', label: 'Publishing & RSS Feeds', icon: <Rss className="w-4 h-4 text-slate-400" /> }
        ].map(st => (
          <button
            key={st.id}
            onClick={() => {
              setActiveSubTab(st.id as any);
              triggerToast('info', `Area Podcast: ${st.label}`);
            }}
            className={`flex-1 py-3 text-[11px] font-bold tracking-wider rounded-xl cursor-pointer transition-all flex flex-col md:flex-row items-center justify-center gap-2 ${
              activeSubTab === st.id
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-xl ring-1 ring-violet-500/10'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {st.icon}
            <span className="hidden md:inline">{st.label}</span>
          </button>
        ))}
      </div>

      {/* TWO COLUMN GRID FOR CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* COLUMN LEFT (COLS 8) => ACTIVE VIEWS */}
        <div className="xl:col-span-8 flex flex-col gap-6">

          {/* TAB 1: SERIES & EPISODE MANAGER */}
          {activeSubTab === 'podcast_mgr' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Archive className="w-5 h-5 text-violet-400" /> Podcast Series & Episode Template Vault
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Kelola direktori audio podcast terjadwal, buat profil series, atau aplikasikan templat multi-track instan.</p>
                </div>
              </div>

              {/* Series selection row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {series.map(ser => (
                  <div
                    key={ser.id}
                    onClick={() => {
                      setSelectedSeriesId(ser.id);
                      triggerToast('info', `Series terpilih: "${ser.title}"`);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-32 ${
                      selectedSeriesId === ser.id
                        ? 'bg-violet-950/20 border-violet-500 text-slate-100 shadow-lg'
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[8.5px] font-mono rounded text-slate-300 uppercase leading-none block w-max">{ser.category}</span>
                      <span className="font-bold text-xs mt-2 block tracking-tight line-clamp-1">{ser.title}</span>
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{ser.description}</p>
                    </div>
                    <span className="text-[9px] font-mono text-violet-400 block mt-2">{ser.episodesCount} episode diterbangkan</span>
                  </div>
                ))}
              </div>

              {/* Template Row selector */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Pilih Templat Tata Letak Episode Instan:</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {EPISODE_TEMPLATES.map(tpl => (
                    <div
                      key={tpl.id}
                      onClick={() => handleApplyTemplate(tpl.name)}
                      className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-850 rounded-xl cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-slate-200 text-[10.5px] line-clamp-1">{tpl.name}</span>
                        <span className="text-[9.5px] text-slate-500">{tpl.tracksCount} trek pararel • Est. {tpl.duration}</span>
                      </div>
                      <PlusCircle className="w-4 h-4 text-violet-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Create Episode form overlay option */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Draf / Jadwalkan Episode Baru di Series Ini:</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] uppercase text-slate-500 font-mono">Judul Rencana Episode:</span>
                    <input
                      type="text"
                      placeholder="e.g. Episode 17: Sandi Kulkul..."
                      value={newEpTitle}
                      onChange={(e) => setNewEpTitle(e.target.value)}
                      className="bg-slate-900 border border-slate-850 p-2 text-xs text-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] uppercase text-slate-500 font-mono">Klasifikasi Kategori:</span>
                    <select
                      value={newEpCategory}
                      onChange={(e) => setNewEpCategory(e.target.value)}
                      className="bg-slate-900 border border-slate-850 p-2 text-xs text-slate-200 rounded-xl focus:outline-none cursor-pointer"
                    >
                      <option value="Sejarah">Sejarah</option>
                      <option value="Sains">Sains Tech</option>
                      <option value="Budaya">Budaya</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleCreateEpisode}
                      className="w-full bg-violet-600 hover:bg-violet-500 font-bold text-xs py-2 rounded-xl text-slate-100 flex items-center justify-center gap-1.5 cursor-pointer shadow"
                    >
                      <Plus className="w-4 h-4" /> Tambah Draft
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: LONG-FORM AI NARRATION */}
          {activeSubTab === 'narration_ai' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-400" /> Long-form Audio Book & Story Narration Synthesis
                </h4>
                <p className="text-xs text-slate-400 mt-1">Ubah draf skenario panjang ratusan kalimat menjadi audio book, dokumenter utuh, maupun narasi pembelajaran secara instan.</p>
              </div>

              {/* Generation Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-slate-350">Modus Skenario Pembacaan (Vibe Matcher):</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['Documentary', 'Story', 'Audiobook'] as const).map(mType => (
                      <button
                        key={mType}
                        onClick={() => {
                          setNarrationModeType(mType);
                          triggerToast('info', `Gaya pembacaan narasi: ${mType}`);
                        }}
                        className={`p-2 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          narrationModeType === mType
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400'
                            : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-300'
                        }`}
                      >
                        {mType}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-slate-350">Gunakan Narasumber Pengisi Suara:</span>
                  <select
                    value={narrationTargetSpeaker}
                    onChange={(e) => setNarrationTargetSpeaker(e.target.value)}
                    className="bg-slate-950 border border-slate-900 p-2 rounded-xl text-xs text-slate-350 focus:outline-none cursor-pointer w-full h-[38px]"
                  >
                    <option value="Budi (Baritone)">Budi (Baritone) - Deep Indonesian Narrator</option>
                    <option value="Rani (Sundanese Mezzo)">Rani (Sundanese Mezzo) - Soft Storytelling</option>
                    <option value="Eyang Joko (Senior Sage)">Eyang Joko (Senior Sage) - Legendary Sage Wisdom</option>
                    <option value="Michael (US Guest)">Michael (US Boston Accent) - Documentaries</option>
                  </select>
                </div>

              </div>

              {/* Narrative Prompt text */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-slate-350">Paragraf Rencana Narasi (Sintesis Langsung):</span>
                <textarea
                  value={narrationDraftPrompt}
                  onChange={(e) => setNarrationDraftPrompt(e.target.value)}
                  placeholder="Ketik draf isi narasi penuturan dokumenter/ekspedisi..."
                  className="bg-slate-950 border border-slate-900 p-4 h-28 text-xs text-slate-200 rounded-xl focus:outline-none w-full leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-900 pt-5">
                <span className="text-[10.5px] text-slate-500 italic block max-w-[420px] leading-relaxed">
                  Mesin tumpuan CastMaster Pro menjaga intonasi konstan, jeda napas buatan alami, serta memisahkan bab dengan keheningan adaptif.
                </span>
                
                <button
                  onClick={handleSynthesizeNarrativeAI}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" /> Sintesis Narasi Long-form
                </button>
              </div>

              {/* Generation progress */}
              {processingProgress !== null && (
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl mt-2 animate-pulse">
                  <div className="flex justify-between items-center text-xs text-slate-300 mb-2">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-emerald-400 animate-spin" /> Merender trek master penuturan panjang...</span>
                    <span className="font-mono text-emerald-400 font-bold">{processingProgress}%</span>
                  </div>
                  <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${processingProgress}%` }} />
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: RICH SCRIPT STUDIO */}
          {activeSubTab === 'script_studio' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" /> Rich Script Assistant & Chapter Segment Studio
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Sunting naskah dialog naskah per bab bab bab secara rapi, simpan riwayat versi, serta tandai scene marker temporal.</p>
                </div>
                <div className="flex bg-slate-950 p-1 border border-slate-901 rounded-xl">
                  {chapters.map(ch => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        triggerToast('info', `Membuka Bab: "${ch.title}"`);
                      }}
                      className={`px-3 py-1 text-[10px] font-bold rounded-lg cursor-pointer ${
                        activeChapterId === ch.id ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {ch.id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Chapter Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950 p-3.5 border border-slate-900 rounded-2xl text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Judul Bab Aktif:</span>
                  <span className="font-bold text-slate-200 mt-1 block">{chapters.find(c => c.id === activeChapterId)?.title}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Estimasi Durasi Baca:</span>
                  <span className="font-bold text-slate-200 mt-1 block">{chapters.find(c => c.id === activeChapterId)?.durationEst}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Posisi Scene Marker:</span>
                  <span className="font-bold text-amber-400 mt-1 block">{chapters.find(c => c.id === activeChapterId)?.sceneMarkerTime} detik</span>
                </div>
              </div>

              {/* Main textarea editor */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold text-slate-350">
                  <span>Lembar editor naskah (Chapters Script Editor):</span>
                  <span className="text-emerald-400">✓ Autosave Aktif</span>
                </div>
                <textarea
                  value={scriptContent}
                  onChange={(e) => setScriptContent(e.target.value)}
                  className="bg-slate-950 border border-slate-900 p-4 h-48 text-xs text-slate-200 font-mono rounded-xl focus:outline-none w-full leading-relaxed"
                />
              </div>

              {/* Action row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-900 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveActiveScript}
                    className="px-4 py-2 bg-slate-905 border border-slate-800 hover:bg-slate-850 text-slate-200 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4 text-emerald-400" /> Simpan Draft
                  </button>
                  <button
                    onClick={handleExecuteAIScriptAssistant}
                    className="px-4 py-2 bg-slate-905 border border-slate-800 hover:bg-slate-850 text-slate-200 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-violet-400" /> Tanyakan AI Assistant
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span>Revisi Versi Tersedia: </span>
                  <select
                    onChange={(e) => {
                      const mat = versions.find(v => v.id === e.target.value);
                      if (mat) {
                        setScriptContent(mat.contentSummary);
                        triggerToast('info', `Memuat cadangan: "${mat.label}"`);
                      }
                    }}
                    className="bg-slate-950 border border-slate-900 p-1.5 rounded-lg text-slate-300 text-[10.5px] cursor-pointer"
                  >
                    {versions.map(v => (
                      <option key={v.id} value={v.id}>{v.label} ({v.savedAt})</option>
                    ))}
                  </select>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: DUACKING & RECORDING TRACKS */}
          {activeSubTab === 'recording_edit' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-amber-400" /> Multi-Track Recording, Foley & Background Ducking Controller
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Hubungkan mikrofon, rekam input multi narasumber pararel, dan aktifkan auto-ducking untuk menghempaskan volume musik saat vokal bersuara.</p>
                </div>
              </div>

              {/* Recording Box */}
              <div className="bg-slate-950 border border-slate-900 rounded-2.5xl p-5 flex flex-col md:flex-row gap-5 items-center justify-between">
                
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-slate-350 block font-mono">Peralatan Perekaman Live (Live Studio Cabin):</span>
                  <div className="flex gap-2">
                    <select
                      value={recordingTrackSelection}
                      onChange={(e) => setRecordingTrackSelection(e.target.value as any)}
                      className="bg-slate-900 border border-slate-800 p-2 text-xs text-slate-200 rounded-xl focus:outline-none"
                    >
                      <option value="Mic Host 1">Mikrofon Utama (Host Dual-Baritone)</option>
                      <option value="Mic Guest 2">Line-In Tamu Eksternal (WIFI)</option>
                      <option value="Ambience Line">Merekam Foley Efek Ambient</option>
                    </select>
                    
                    <button
                      onClick={handleToggleLiveRecording}
                      className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                        isRecordingLive
                          ? 'bg-rose-600 text-white animate-pulse'
                          : 'bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Mic className="w-4 h-4" /> {isRecordingLive ? `Merekam... ${liveRecTimer}s` : 'Mulai Rekam'}
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 text-xs">
                  <span className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-xl text-slate-400">Desibel: -12.4dB</span>
                  <span className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-xl text-emerald-400 flex items-center gap-1">Online</span>
                </div>

              </div>

              {/* DUCKING CONTROL PANEL */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-950 p-4 border border-slate-900 rounded-2.5xl">
                
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300 font-mono">Auto Background Ducking Control</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoDuckingOn}
                        onChange={(e) => setAutoDuckingOn(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-8 h-4.5 bg-slate-900 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-500 after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:after:translate-x-full"></div>
                    </label>
                  </div>

                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Secara otomatis menurunkan volume layer musik latar belakang (Background layer) sesaat ketika pendeteksi suara vokal host (Ducking threshold) memicu amplitudo.
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-l border-slate-900 pl-0 md:pl-4 justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Intensitas Penurunan (Ducking amount):</span>
                      <span className="text-violet-400 font-mono font-bold">-{duckingAmount}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={90}
                      value={duckingAmount}
                      onChange={(e) => setDuckingAmount(Number(e.target.value))}
                      className="w-full accent-violet-500 h-1 bg-slate-900 rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Amplitudo Trigger Threshold:</span>
                      <span className="text-amber-400 font-mono font-bold">{duckingThreshold} dB</span>
                    </div>
                    <input
                      type="range"
                      min={-48}
                      max={-10}
                      value={duckingThreshold}
                      onChange={(e) => setDuckingThreshold(Number(e.target.value))}
                      className="w-full accent-amber-500 h-1 bg-slate-900 rounded cursor-pointer"
                    />
                  </div>
                </div>

              </div>

              {/* WAVEFORM MULTI-TRACK INTERACTIVE REVIEWS */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-350 block font-mono">Visualisasi Lintasan Multi-Track Waveform (Est. 120 Detik):</span>
                
                {/* Track A: Vocals */}
                <div className="bg-slate-900/40 p-2 rounded-xl border border-slate-900 flex items-center justify-between text-[11px]">
                  <div className="w-24 shrink-0 flex items-center gap-1.5 font-bold text-emerald-400">
                    <Mic className="w-3.5 h-3.5" /> Mic Host A
                  </div>
                  <div className="flex-1 h-8 flex items-center gap-0.5 px-4 overflow-hidden">
                    {Array.from({ length: 70 }).map((_, i) => (
                      <div key={i} className="flex-1 bg-emerald-500" style={{ height: `${Math.max(10, Math.sin(i * 0.4) * 80 + 20)}%` }} />
                    ))}
                  </div>
                  <div className="w-16 text-right text-slate-500 font-mono">0dB Vol</div>
                </div>

                {/* Track B: BG Music Layer */}
                <div className="bg-slate-900/40 p-2 rounded-xl border border-slate-900 flex items-center justify-between text-[11px]">
                  <div className="w-24 shrink-0 flex items-center gap-1.5 font-bold text-violet-400">
                    <Music className="w-3.5 h-3.5" /> BG Music
                  </div>
                  <div className="flex-1 h-8 flex items-center gap-0.5 px-4 overflow-hidden opacity-75">
                    {Array.from({ length: 70 }).map((_, i) => {
                      const isDucked = autoDuckingOn && (i > 10 && i < 40);
                      const height = isDucked ? Math.max(5, (Math.sin(i * 0.15) * 20 + 10)) : Math.max(10, Math.sin(i * 0.2) * 90);
                      return (
                        <div key={i} className={`flex-1 transition-all ${isDucked ? 'bg-indigo-400/45' : 'bg-violet-500'}`} style={{ height: `${height}%` }} />
                      );
                    })}
                  </div>
                  <div className="w-16 text-right text-slate-500 font-mono">-{autoDuckingOn ? 18 : 6}dB</div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: PUBLISHING & RSS FEED SUITE */}
          {activeSubTab === 'dashboard' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Rss className="w-5 h-5 text-violet-400" /> RSS Feed Preparation & Metadata Publisher
                </h4>
                <p className="text-xs text-slate-400 mt-1">Eskpor rincian feed podcast langsung, pasang cover art pelat pelapis, dan terbitkan XML resmi untuk iTunes, Spotify, dan Google Podcast.</p>
              </div>

              {/* Cover input and details form */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                
                <div className="md:col-span-4 bg-slate-950 border border-slate-900 p-4 rounded-2.5xl flex flex-col items-center justify-center gap-3 relative overflow-hidden group min-h-[140px]">
                  <img
                    src={pubCoverArtUrl}
                    alt="Cover Art"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <ImageIcon className="w-8 h-8 text-violet-400 relative z-10" />
                  <span className="text-xs font-bold text-slate-200 relative z-10 font-mono">Cover Art Instan</span>
                  <span className="text-[9.5px] text-slate-500 relative z-10 block text-center leading-normal">Ideal: 1400x1400px (1:1) JPEG</span>
                </div>

                <div className="md:col-span-8 flex flex-col gap-4">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10.5px] font-semibold text-slate-400">Pemberi Hak Cipta / Author:</span>
                      <input
                        type="text"
                        value={pubAuthorName}
                        onChange={(e) => setPubAuthorName(e.target.value)}
                        className="bg-slate-950 border border-slate-900 px-3 py-1.5 text-xs text-slate-250 rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10.5px] font-semibold text-slate-400">Episode Serial (iTunes Tag):</span>
                      <input
                        type="number"
                        value={pubEpNumber}
                        onChange={(e) => setPubEpNumber(Number(e.target.value))}
                        className="bg-slate-950 border border-slate-900 px-3 py-1.5 text-xs text-slate-250 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10.5px] font-semibold text-slate-350">Metadata Kata Kunci (Tags RSS - pisahkan koma):</span>
                    <input
                      type="text"
                      value={pubTagsCsv}
                      onChange={(e) => setPubTagsCsv(e.target.value)}
                      className="bg-slate-950 border border-slate-900 px-3 py-2 text-xs text-slate-200 rounded-xl focus:outline-none font-mono"
                    />
                  </div>

                </div>

              </div>

              {/* RSS Preparation Action Row */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-2.5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <Rss className="w-5 h-5 text-cyan-400" />
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">iTunes & Spotify RSS Feed Complied</span>
                    <span className="text-[9.5px] text-slate-500 block mt-0.5">XML Generative Feed siap dipasang ke platform aggregator eksternal.</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePublishRssFeed}
                    className="px-4.5 py-2.5 bg-violet-600 hover:bg-violet-500 text-slate-100 font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shadow"
                  >
                    <CheckSquare className="w-4 h-4" /> Publikasi RSS Feed
                  </button>
                </div>
              </div>

              {/* RSS Link copy simulation */}
              {rssFeedExported && (
                <div className="bg-emerald-950/20 border border-emerald-500/30 p-3.5 rounded-xl flex items-center justify-between animate-fadeIn text-xs">
                  <div className="flex items-baseline gap-1.5 text-emerald-200 leading-normal">
                    <Tv className="w-4 h-4 text-emerald-400 shrink-0 self-center" />
                    <span><strong>Sukses Sinkronisasi!</strong> RSS feed tautan: <code className="bg-slate-950 px-2 py-0.5 rounded text-[11px] text-white">https://feed.nusantaravision.ai/rss/s-1/ep-{pubEpNumber}.xml</code></span>
                  </div>
                  <button
                    onClick={() => triggerToast('success', 'Salin tautan feed URL berhasil!')}
                    className="text-emerald-400 hover:text-emerald-300 font-bold underline shrink-0 max-sm:text-[11px]"
                  >
                    Salin URL
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

        {/* COLUMN RIGHT (COLSPAN 4) => TELEMETRY, EXPLORERS, EXPORT VAULT */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          
          {/* ACTIVE DISK EXPORT HUD */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2.5xl p-4.5 flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold text-violet-400 uppercase tracking-widest block">Mastering Export Hub</span>
            <p className="text-xs text-slate-400">Ekspor seluruh aransemen multi-track ke bermacam-macam tipe format audio orisinal premium.</p>
            
            <div className="grid grid-cols-2 gap-2 text-xs font-bold pt-1.5">
              <button
                onClick={() => handleExportFormatAction('mp3')}
                className="p-2.5 bg-slate-950 border border-slate-900 hover:border-slate-800 text-center text-slate-200 hover:text-white rounded-xl flex items-center gap-1.5 justify-center cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" /> MP3 Cast
              </button>
              <button
                onClick={() => handleExportFormatAction('wav')}
                className="p-2.5 bg-slate-950 border border-slate-900 hover:border-slate-800 text-center text-slate-200 hover:text-white rounded-xl flex items-center gap-1.5 justify-center cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-violet-400" /> WAV Lossless
              </button>
              <button
                onClick={() => handleExportFormatAction('flac')}
                className="p-2.5 bg-slate-950 border border-slate-900 hover:border-slate-800 text-center text-slate-200 hover:text-white rounded-xl flex items-center gap-1.5 justify-center cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-pink-400" /> FLAC HD
              </button>
              <button
                onClick={() => handleExportFormatAction('aac')}
                className="p-2.5 bg-slate-950 border border-slate-900 hover:border-slate-800 text-center text-slate-200 hover:text-white rounded-xl flex items-center gap-1.5 justify-center cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" /> AAC Apple
              </button>
            </div>
          </div>

          {/* EPISODE ARCHIVE LIST */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2.5xl p-4.5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">Episode Archive ({episodes.length})</span>
              <span className="text-[9.5px] text-slate-500 font-mono">Series: s-1</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {episodes.map(ep => (
                <div
                  key={ep.id}
                  onClick={() => {
                    setSelectedEpisodeId(ep.id);
                    triggerToast('info', `Episode terpilih: "${ep.title}"`);
                  }}
                  className={`p-2.5 border rounded-xl transition-all cursor-pointer flex gap-3 h-20 items-center ${
                    selectedEpisodeId === ep.id
                      ? 'bg-slate-950 border-emerald-500/50'
                      : 'bg-slate-950/40 border-slate-900/60 hover:text-slate-100'
                  }`}
                >
                  <img
                    src={ep.coverArt}
                    alt={ep.title}
                    className="w-12 h-12 rounded-lg object-cover bg-slate-900 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[8px] font-mono bg-slate-900 text-slate-400 border border-slate-800 px-1 py-0.2 rounded font-bold">{ep.status}</span>
                      <span className="text-[8.5px] text-slate-500 font-mono">{ep.duration}</span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-100 block mt-1 line-clamp-1">{ep.title}</span>
                    <span className="text-[9.5px] text-slate-500 block mt-0.5 mt-1 line-clamp-1">Host: {ep.hosts.join(', ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* HISTORIC PUBLISHING RECORDS */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2.5xl p-4.5 flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest block">Session Publishing History</span>
            
            <div className="flex flex-col gap-2 text-xs">
              {episodes.filter(e => e.status === 'Published').map(p => (
                <div key={p.id} className="p-2 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <div>
                      <span className="font-bold text-slate-200 block text-[10.5px] line-clamp-1">{p.title}</span>
                      <span className="text-[9.5px] text-slate-500 block mt-0.5">Published on: {p.date}</span>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              ))}

              {episodes.filter(e => e.status === 'Published').length === 0 && (
                <span className="text-slate-500 font-serif italic text-center p-2 block">Belum ada tayangan live diposisikan pada RSS Feed.</span>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* MOBILE RESPONSIVE PRESETS INFO OVERLAY FOOTER */}
      <div className="border-t border-slate-900 pt-5 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 gap-3">
        <span className="flex items-center gap-1.5 text-slate-450"><Shield className="w-3.5 h-3.5" /> Enkripsi data draf tersimpan pararel di LocalStorage Nusantara-Session</span>
        <span className="text-slate-500">Android • iPhone • iPad • Desktop Workspace Optimized</span>
      </div>

    </div>
  );
}
