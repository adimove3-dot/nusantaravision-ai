// NusantaraVision AI — Phase 13.1 AI Voice & Dubbing Studio Component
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
  Video,
  Languages,
  Layers,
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
  Scissors
} from 'lucide-react';
import { hasActiveApiKey } from '../utils/aiProviders';

interface VoiceProfile {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  ageGroup: 'Child' | 'Adult' | 'Senior';
  language: string;
  accent: string;
  category: 'Narrator' | 'Character' | 'Corporate' | 'Entertainment';
  tags: string[];
  isFavorite: boolean;
  rating: number;
  sampleUrl: string;
}

interface SubtitleBlock {
  id: string;
  text: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
  speaker: string;
  translation?: string;
}

interface VoiceJob {
  id: string;
  name: string;
  type: 'dubbing' | 'tts_gen' | 'voice_clone' | 'srt_sync';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  sourceLang: string;
  targetLang: string;
  startedAt: string;
  duration: number; // seconds
}

export default function AIVoiceDubbingStudio() {
  // Preset list of voice actors
  const INITIAL_VOICE_PROFILES: VoiceProfile[] = [
    { id: 'v-1', name: 'Angga (Javanese Baritone)', gender: 'Male', ageGroup: 'Adult', language: 'id', accent: 'Javanese Deep', category: 'Narrator', tags: ['deep', 'epic', 'historic'], isFavorite: true, rating: 4.9, sampleUrl: '#' },
    { id: 'v-2', name: 'Rani (Sundanese Mezzo)', gender: 'Female', ageGroup: 'Adult', language: 'id', accent: 'Sundanese Gentle', category: 'Narrator', tags: ['soft', 'poetry', 'warm'], isFavorite: true, rating: 4.8, sampleUrl: '#' },
    { id: 'v-3', name: 'Michael (Boston Broadcaster)', gender: 'Male', ageGroup: 'Adult', language: 'en', accent: 'US Boston', category: 'Corporate', tags: ['clear', 'dynamic', 'news'], isFavorite: false, rating: 4.7, sampleUrl: '#' },
    { id: 'v-4', name: 'Emily (British Educator)', gender: 'Female', ageGroup: 'Adult', language: 'en', accent: 'UK Received Pronunciation', category: 'Corporate', tags: ['educational', 'poised', 'calm'], isFavorite: false, rating: 4.9, sampleUrl: '#' },
    { id: 'v-5', name: 'Bimo (Kids Joy Preset)', gender: 'Male', ageGroup: 'Child', language: 'id', accent: 'Jakarta Playful', category: 'Character', tags: ['cartoon', 'energetic', 'kids'], isFavorite: false, rating: 4.6, sampleUrl: '#' },
    { id: 'v-6', name: 'Eyang Joko (Senior Sage)', gender: 'Male', ageGroup: 'Senior', language: 'id', accent: 'Traditional Solo', category: 'Character', tags: ['wise', 'slow', 'legendary'], isFavorite: true, rating: 5.0, sampleUrl: '#' },
    { id: 'v-7', name: 'Siti (Malay Melodic)', gender: 'Female', ageGroup: 'Adult', language: 'ms', accent: 'Kuala Lumpur', category: 'Entertainment', tags: ['commercial', 'bright', 'vlogger'], isFavorite: false, rating: 4.8, sampleUrl: '#' }
  ];

  // Preset list of subtitles for a default video (Majapahit Sea War Chronicle)
  const INITIAL_SUBTITLES: SubtitleBlock[] = [
    { id: 'sub-1', speaker: 'Narrator A', startTime: 0, endTime: 4, text: 'Pasukan udara Majapahit bersiap mengawal Jung pertahanan samudera.', translation: 'Majapahit air forces prepare to guard the ocean defense Jongs.' },
    { id: 'sub-2', speaker: 'Commander B', startTime: 5, endTime: 10, text: 'Kibarkan bendera Saka Gula Kelapa! Jangan biarkan musuh melewati karang utara!', translation: 'Hoist the Gula Kelapa flag! Do not let the enemy pass the northern reef!' },
    { id: 'sub-3', speaker: 'Narrator A', startTime: 12, endTime: 18, text: 'Dengan teknologi kemudi ganda, kapal-kapal bahari meluncur membelah ombak besar.', translation: 'With dual-rudder technology, naval vessels slide carving through massive waves.' },
    { id: 'sub-4', speaker: 'Sailor C', startTime: 20, endTime: 24, text: 'Angin badai menguntungkan kita! Tarik layar utama penuh sekarang!', translation: 'The windstorm is in our favor! Pull the main sail full force now!' }
  ];

  // Initial active Voice Jobs for the Telemetry Queue
  const INITIAL_VOICE_JOBS: VoiceJob[] = [
    { id: 'job-1', name: 'Automatic Lip-Sync Alignment - Episode 4', type: 'dubbing', status: 'completed', progress: 100, sourceLang: 'id', targetLang: 'en', startedAt: '22-06-2026 14:15', duration: 180 },
    { id: 'job-2', name: 'Javanese Sage Voice-Over Dub (Eyang Joko)', type: 'tts_gen', status: 'processing', progress: 54, sourceLang: 'id', targetLang: 'jv', startedAt: '22-06-2026 14:48', duration: 45 }
  ];

  // Global State Managers
  const [voices, setVoices] = useState<VoiceProfile[]>(INITIAL_VOICE_PROFILES);
  const [subtitles, setSubtitles] = useState<SubtitleBlock[]>(INITIAL_SUBTITLES);
  const [jobs, setJobs] = useState<VoiceJob[]>(INITIAL_VOICE_JOBS);
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'info' | 'error'; text: string }[]>([]);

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

  // Studio Sub-Tab selector
  // 'voice_gen' | 'dubbing' | 'rec_studio' | 'subtitle_studio' | 'dashboard'
  const [voiceTab, setVoiceTab] = useState<'voice_gen' | 'dubbing' | 'rec_studio' | 'subtitle_studio' | 'dashboard'>('voice_gen');

  // Interactive Playback Simulations
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playhead, setPlayhead] = useState<number>(3); // Initial cursor position
  const [selectedVoice, setSelectedVoice] = useState<string>('v-1');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 1. AI VOICE GENERATION STATES
  const [ttsText, setTtsText] = useState<string>('Kapal tangguh Nusantara melaju kencang menyongsong mentari pagi yang keemasan di perairan Malaka.');
  const [ttsVoiceId, setTtsVoiceId] = useState<string>('v-1');
  const [ttsAgePreset, setTtsAgePreset] = useState<'Child' | 'Adult' | 'Senior'>('Adult');
  const [ttsEmotion, setTtsEmotion] = useState<'Happy' | 'Sad' | 'Angry' | 'Calm' | 'Excited'>('Calm');
  const [ttsSpeed, setTtsSpeed] = useState<number>(1.0); // 0.5x to 2.0x
  const [ttsPitch, setTtsPitch] = useState<number>(0); // -10 to +10
  const [ttsVolume, setTtsVolume] = useState<number>(90); // 0 to 100

  // 2. AI DUBBING STATES
  const [dubVideoUrl, setDubVideoUrl] = useState<string>('Saka_Gula_Kelapa_Ocean_Fleet.mp4');
  const [dubSourceLang, setDubSourceLang] = useState<string>('id');
  const [dubTargetLang, setDubTargetLang] = useState<string>('en');
  const [autoLipSync, setAutoLipSync] = useState<boolean>(true);
  const [multiSpeakerAssigned, setMultiSpeakerAssigned] = useState<{ [speaker: string]: string }>({
    'Narrator A': 'v-1',
    'Commander B': 'v-3',
    'Sailor C': 'v-5'
  });
  const [dubbingProgress, setDubbingProgress] = useState<number | null>(null);

  // 3. VOICE LIBRARY FILTERS
  const [voiceSearch, setVoiceSearch] = useState<string>('');
  const [voiceCategoryFilter, setVoiceCategoryFilter] = useState<string>('All');
  const [voiceFavOnly, setVoiceFavOnly] = useState<boolean>(false);

  // 4. MICROPHONE RECORDING STUDIO STATES
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const [noiseReductionOn, setNoiseReductionOn] = useState<boolean>(true);
  const [normalizeAudioOn, setNormalizeAudioOn] = useState<boolean>(false);
  const [silenceDetectionOn, setSilenceDetectionOn] = useState<boolean>(true);
  const [recordedClips, setRecordedClips] = useState<{ id: string; name: string; seconds: number; date: string }[]>([
    { id: 'rec-1', name: 'Vocal_Take_1_Intro.wav', seconds: 8.5, date: '22-06-2026 14:02' }
  ]);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 5. SUBTITLE STUDIO STATES
  const [selectedSubBlock, setSelectedSubBlock] = useState<string | null>('sub-1');
  const [newSubText, setNewSubText] = useState<string>('');
  const [subLanguageTarget, setSubLanguageTarget] = useState<string>('en');
  const [subStyleColor, setSubStyleColor] = useState<string>('#FBBF24'); // Yellow-400
  const [subStyleBg, setSubStyleBg] = useState<string>('rgba(0,0,0,0.8)');
  const [subStyleSize, setSubStyleSize] = useState<number>(18); // px

  // Export history tracker
  const [exportHistory, setExportHistory] = useState<{ id: string; name: string; format: string; size: string; date: string }[]>([
    { id: 'exp-1', name: 'Episode_4_Dubbed_EN', format: 'MP4 (Merged Stereo)', size: '42.8 MB', date: '22-06-2026 14:18' },
    { id: 'exp-2', name: 'Eyang_Joko_Foley_Read', format: 'FLAC (Mono High)', size: '4.5 MB', date: '22-06-2026 14:30' }
  ]);

  // Handle live clock playhead increment simulation
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setPlayhead(prev => {
          if (prev >= 30) {
            setIsPlaying(false);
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
  }, [isPlaying]);

  // Handle Recording clock simulation
  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    }
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    };
  }, [isRecording]);

  const triggerToast = (type: 'success' | 'info' | 'error', text: string) => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setToasts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // 1. Text to Speech Generation handler
  const handleTTSGenerate = () => {
    if (!ttsText.trim()) {
      triggerToast('error', 'Masukkan naskah kalimat untuk diubah menjadi suara!');
      return;
    }
    const speakerProfile = voices.find(v => v.id === ttsVoiceId);
    const speakerName = speakerProfile ? speakerProfile.name : 'Aktor AI';

    triggerToast('info', `Mensintesis Vokal AI: "${speakerName}" (${ttsEmotion})`);
    
    // Add pending job
    const jobId = `job-${Date.now()}`;
    const newJob: VoiceJob = {
      id: jobId,
      name: `Sintesis Vokal: ${ttsText.slice(0, 24)}... (${speakerName})`,
      type: 'tts_gen',
      status: 'pending',
      progress: 0,
      sourceLang: 'id',
      targetLang: speakerProfile?.language || 'id',
      startedAt: new Date().toLocaleTimeString(),
      duration: Math.max(5, Math.ceil(ttsText.length / 15))
    };

    setJobs(prev => [newJob, ...prev]);

    // Simulate Job progress render
    let prog = 0;
    const interval = setInterval(() => {
      prog += 20;
      if (prog <= 100) {
        setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'processing', progress: prog } : j));
      } else {
        clearInterval(interval);
        setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'completed', progress: 100 } : j));
        triggerToast('success', `Berhasil mensintesis vokal HD: ${speakerName}!`);
      }
    }, 1000);
  };

  // 2. Video Dubbing Workflow simulator
  const handleTriggerDubVideo = () => {
    triggerToast('info', `Memulai Penyelarasan Dubbing Video: ${dubVideoUrl}...`);
    setDubbingProgress(15);

    const checkIdx = setInterval(() => {
      setDubbingProgress(prev => {
        if (prev === null) {
          clearInterval(checkIdx);
          return null;
        }
        if (prev < 90) {
          return prev + 25;
        } else {
          clearInterval(checkIdx);
          // Insert completed job
          const job: VoiceJob = {
            id: `dub-${Date.now()}`,
            name: `Dubbing AI: ${dubVideoUrl} (${dubSourceLang.toUpperCase()} ➜ ${dubTargetLang.toUpperCase()})`,
            type: 'dubbing',
            status: 'completed',
            progress: 100,
            sourceLang: dubSourceLang,
            targetLang: dubTargetLang,
            startedAt: new Date().toLocaleTimeString(),
            duration: 120
          };
          setJobs(prevJobs => [job, ...prevJobs]);
          
          triggerToast('success', `Dubbing sukses dengan kompilasi Lip-Sync adaptif!`);
          setExportHistory(prevExp => [
            {
              id: `exp-${Date.now()}`,
              name: `Dubbed_${dubVideoUrl.split('.')[0]}_${dubTargetLang.toUpperCase()}`,
              format: 'MP4 / H.264 Audio Dubbed',
              size: '34.1 MB',
              date: new Date().toLocaleString().slice(0, 16)
            },
            ...prevExp
          ]);
          return null;
        }
      });
    }, 1500);
  };

  // 3. Custom Voice Profile Creation Simulation
  const handleToggleFavoriteProfile = (id: string) => {
    setVoices(prev => prev.map(v => v.id === id ? { ...v, isFavorite: !v.isFavorite } : v));
    triggerToast('success', 'Perubahan Voice Library berhasil disimpan.');
  };

  // 4. Recording Simulation
  const handleStartStopRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setRecordingSeconds(0);
      triggerToast('info', 'Mikrofon Aktif! Memulai perekaman trek suara asli...');
    } else {
      setIsRecording(false);
      // Save recorded track to mock list
      const newRec = {
        id: `rec-${Date.now()}`,
        name: `Vocal_Take_${recordedClips.length + 1}_Studio.wav`,
        seconds: recordingSeconds,
        date: new Date().toLocaleString().slice(0, 16)
      };
      setRecordedClips(prev => [newRec, ...prev]);
      triggerToast('success', `Berhasil menyimpan rekaman: ${newRec.name} (${recordingSeconds} detik)`);
    }
  };

  // 5. Generate / Sync Subtitles Simulation
  const handleAutoGenerateSubtitles = () => {
    triggerToast('info', 'Menganalisis audio video untuk mengekstrak subtitle otomatis...');
    setTimeout(() => {
      setSubtitles([
        { id: 'sub-1', speaker: 'Narrator A', startTime: 0, endTime: 4.5, text: 'Gagahnya armada kapal nusantara menguasai jalur emas khatulistiwa.', translation: 'How majestic the archipelago fleet rules the golden equatorial trade route.' },
        { id: 'sub-2', speaker: 'Commander B', startTime: 5, endTime: 11.2, text: 'Luncurkan proyektil meriam cetbang! Jaga garis pertahanan kapal induk!', translation: 'Launch the cetbang cannon projectiles! Defend the aircraft carrier flagship lines!' },
        { id: 'sub-3', speaker: 'Narrator A', startTime: 13, endTime: 19.8, text: 'Gelombang samudra mengantarkan pesan kemenangan hingga ke tanah seberang.', translation: 'The ocean waves deliver messages of victory to the land beyond.' },
        { id: 'sub-4', speaker: 'Sailor C', startTime: 21, endTime: 27, text: 'Cuaca badai mengarah ke barat daya! Kencangkan seluruh tali layar!', translation: 'The storm weather heads southwest! Fasten all sail ropes!' }
      ]);
      triggerToast('success', 'Subtitle bertenaga AI berhasil diekstrak dan disinkronkan!');
    }, 2000);
  };

  const handleUpdateSubBlockText = () => {
    if (!selectedSubBlock) return;
    setSubtitles(prev => prev.map(s => s.id === selectedSubBlock ? { ...s, text: newSubText } : s));
    triggerToast('success', 'Blok teks subtitle berhasil diperbarui.');
  };

  // Select subtitlte block helpers
  useEffect(() => {
    const matched = subtitles.find(s => s.id === selectedSubBlock);
    if (matched) {
      setNewSubText(matched.text);
    }
  }, [selectedSubBlock, subtitles]);

  // General export of files
  const handleDownloadFileFormat = (format: string) => {
    if (format === 'srt') {
      // Export subtitle text
      const srtContent = subtitles.map((sub, idx) => {
        return `${idx + 1}\n00:00:0${sub.startTime},000 --> 00:00:0${sub.endTime},000\n[${sub.speaker}] ${sub.text}\n`;
      }).join('\n');
      
      const fileUri = "data:text/plain;charset=utf-8," + encodeURIComponent(srtContent);
      const tempLink = document.createElement('a');
      tempLink.setAttribute('href', fileUri);
      tempLink.setAttribute('download', `nusantaravision_subtitles_${Date.now()}.srt`);
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
      triggerToast('success', 'Sukses mengunduh fail .SRT subtitle multibahasa.');
    } else {
      triggerToast('info', `Menyiapkan konversi audio format .${format.toUpperCase()}...`);
      setTimeout(() => {
         // Create export item
         const newExp = {
           id: `exp-${Date.now()}`,
           name: `Audio_Export_Master_${Date.now().toString().slice(-4)}`,
           format: format.toUpperCase(),
           size: '9.2 MB',
           date: new Date().toLocaleString().slice(0, 16)
         };
         setExportHistory(prev => [newExp, ...prev]);
         triggerToast('success', `Berhasil mengekspor format .${format.toUpperCase()}!`);
      }, 1500);
    }
  };

  // Pack ZIP package download simulation
  const handleDownloadZipPackage = () => {
    triggerToast('info', 'Mengumpulkan video masukan, trek suara sulih, dan berkas SRT...');
    setTimeout(() => {
      triggerToast('success', 'NusantaraVision Dubbing ZIP berkas berhasil diunduh.');
    }, 2000);
  };

  // Filter Voice List Matching Queries
  const filteredVoices = voices.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(voiceSearch.toLowerCase()) || 
                          v.tags.some(t => t.toLowerCase().includes(voiceSearch.toLowerCase()));
    const matchesCategory = voiceCategoryFilter === 'All' || v.category === voiceCategoryFilter;
    const matchesFav = !voiceFavOnly || v.isFavorite;
    return matchesSearch && matchesCategory && matchesFav;
  });

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[750px] relative overflow-hidden" id="workspace-voice-dubbing-parent">
      
      {/* Dynamic Toast System */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-10" id="dubbing-toasts">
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
          <div className="w-11 h-11 bg-gradient-to-br from-emerald-600/10 to-transparent border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Languages className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Voice & Dubbing Studio
              </h3>
              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[9px] font-mono font-bold rounded-full select-none">Phase 13.1</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Penerjemah suara, sulih dubbing video presisi lip-sync, pustaka vokal emosi tinggi, dan Subtitle Editor.</p>
          </div>
        </div>

        {/* METRICS HUB */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto bg-slate-900/40 border border-slate-900 rounded-2xl p-2.5">
          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Total Voice Storage</span>
            <span className="text-xs font-bold font-mono text-slate-200 mt-0.5 block">14.8 MB</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left sm:border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Antrean Dubbing</span>
            <span className="text-xs font-bold font-mono text-amber-400 mt-0.5 block">
              {jobs.filter(t => t.status === 'processing').length} Aktif
            </span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left border-r border-slate-950">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Subtitle Sync Match</span>
            <span className="text-xs font-bold font-mono text-emerald-400 mt-0.5 block">99.2% Acc.</span>
          </div>

          <div className="px-3 py-1 text-center sm:text-left">
            <span className="text-[8px] font-mono text-slate-500 uppercase block">Kualitas Dubbing</span>
            <span className="text-xs font-bold font-mono text-cyan-400 mt-0.5 block">Zero-Shot 3D</span>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS SECTION */}
      <div className="flex bg-slate-900/40 p-1 border border-slate-900 rounded-2xl select-none" id="voice-v-tabs">
        {[
          { id: 'voice_gen', label: 'AI Voice Builder (TTS)', icon: <Mic className="w-4 h-4 text-emerald-400" /> },
          { id: 'dubbing', label: 'AI Video Dubbing Suite', icon: <Video className="w-4 h-4 text-violet-400" /> },
          { id: 'rec_studio', label: 'Live Recording Cabin', icon: <Radio className="w-4 h-4 text-amber-400 animate-pulse" /> },
          { id: 'subtitle_studio', label: 'Subtitle Studio (SRT)', icon: <FileText className="w-4 h-4 text-cyan-400" /> },
          { id: 'dashboard', label: 'Export & Job History', icon: <Layers className="w-4 h-4 text-slate-400" /> }
        ].map(sh => (
          <button
            key={sh.id}
            onClick={() => {
              setVoiceTab(sh.id as any);
              triggerToast('info', `Pindah ke area kerja: ${sh.label}`);
            }}
            className={`flex-1 py-3 text-[11px] font-bold tracking-wider rounded-xl cursor-pointer transition-all flex flex-col md:flex-row items-center justify-center gap-2 ${
              voiceTab === sh.id
                ? 'bg-slate-950 border border-slate-850 text-slate-100 shadow-lg ring-1 ring-emerald-500/10'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {sh.icon}
            <span className="hidden md:inline">{sh.label}</span>
          </button>
        ))}
      </div>

      {/* MAIN TWO-COLUMN WORK DESK */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COMPONENT COLUMN (COLS 8) => ACTIVE TASK FORMS */}
        <div className="xl:col-span-8 flex flex-col gap-6">

          {/* TAB 1: AI VOICE GENERATION & EMOTION TTS */}
          {voiceTab === 'voice_gen' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 font-mono">
                  <Mic className="w-5 h-5 text-emerald-400" /> Voice Generator & Emotion Tuning Panel
                </h4>
                <p className="text-xs text-slate-400 mt-1">Buat narasi sulih vokal alami dari teks dengan kontrol adaptif meliputi pitch, kecepatan bicara, dan tingkat dinamika emosi.</p>
              </div>

              {/* Text Input Block */}
              <div className="flex flex-col gap-2">
                <span className="text-[11.5px] font-semibold text-slate-350 flex justify-between">
                  <span>Skenario Paragraf / Dialog Masukan:</span>
                  <span className="text-slate-500 font-mono text-[10px]">Model: VoxSonic 2.4-Neural</span>
                </span>
                <textarea
                  value={ttsText}
                  onChange={(e) => setTtsText(e.target.value)}
                  placeholder="Ketik kalimat narasi bahasa Indonesia di sini..."
                  className="bg-slate-950 border border-slate-900 p-4 h-24 text-xs text-slate-200 rounded-xl focus:outline-none w-full"
                />
              </div>

              {/* Voice Tuner Slider Grids */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Age preset */}
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-450">Kemahiran Usia (Age Preset):</span>
                  <div className="flex bg-slate-950 p-1 border border-slate-900 rounded-xl">
                    {(['Child', 'Adult', 'Senior'] as const).map(ap => (
                      <button
                        key={ap}
                        onClick={() => {
                          setTtsAgePreset(ap);
                          triggerToast('info', `Preset umur diubah ke: ${ap}`);
                        }}
                        className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg cursor-pointer ${
                          ttsAgePreset === ap ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {ap}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Emotion Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-450">Tonalitas Emosi (Emotion Engine):</span>
                  <select
                    value={ttsEmotion}
                    onChange={(e) => {
                      setTtsEmotion(e.target.value as any);
                      triggerToast('info', `Emosional diubah ke: ${e.target.value}`);
                    }}
                    className="bg-slate-950 border border-slate-900 p-2 text-xs rounded-xl focus:outline-none text-slate-200"
                  >
                    <option value="Calm">Tenang / Bijaksana (Calm)</option>
                    <option value="Happy">Ceria / Semangat (Happy)</option>
                    <option value="Sad">Sedih / Haru (Sad)</option>
                    <option value="Angry">Tegas / Marah (Angry)</option>
                    <option value="Excited">Antusias / Hype (Excited)</option>
                  </select>
                </div>

                {/* Voice Speaker Selector link */}
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-450">Target Voice Profile:</span>
                  <select
                    value={ttsVoiceId}
                    onChange={(e) => {
                      setTtsVoiceId(e.target.value);
                      triggerToast('info', `Aktor suara terpilih: ${voices.find(v => v.id === e.target.value)?.name}`);
                    }}
                    className="bg-slate-950 border border-slate-900 p-2 text-xs rounded-xl focus:outline-none text-slate-200"
                  >
                    {voices.map(vc => (
                      <option key={vc.id} value={vc.id}>{vc.name} ({vc.accent})</option>
                    ))}
                  </select>
                </div>

                {/* Speed Parameter */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-400">Kecepatan Bicara (Speed):</span>
                    <span className="font-mono text-emerald-400 font-bold">{ttsSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={ttsSpeed}
                    onChange={(e) => setTtsSpeed(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Lambat (0.5x)</span>
                    <span>Cepat (2.0x)</span>
                  </div>
                </div>

                {/* Pitch Parameter */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-400">Tinggi Nada (Pitch Shift):</span>
                    <span className="font-mono text-violet-400 font-bold">{ttsPitch > 0 ? `+${ttsPitch}` : ttsPitch} semitones</span>
                  </div>
                  <input
                    type="range"
                    min={-10}
                    max={10}
                    value={ttsPitch}
                    onChange={(e) => setTtsPitch(Number(e.target.value))}
                    className="w-full accent-violet-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Deep (-10)</span>
                    <span>High Pitch (+10)</span>
                  </div>
                </div>

                {/* Volume Parameter */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-semibold text-slate-400">Amplitudo Volume:</span>
                    <span className="font-mono text-amber-400 font-bold">{ttsVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={ttsVolume}
                    onChange={(e) => setTtsVolume(Number(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Mute</span>
                    <span>Maksimal</span>
                  </div>
                </div>

              </div>

              {/* ACTION BTNS */}
              <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-900 pt-5 mt-2 gap-4">
                {!apiKeyExists ? (
                  <span className="text-[11.5px] text-rose-450 font-bold uppercase tracking-wide">
                    Please configure an AI Provider first.
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-500 italic block">
                    Kompatibel dengan modul dialek tradisional (Jawa, Sunda, Melayu)
                  </span>
                )}
                <button
                  onClick={handleTTSGenerate}
                  disabled={!apiKeyExists}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer flex items-center gap-2 shadow-lg shadow-emerald-500/10 disabled:opacity-40"
                >
                  <Sparkles className="w-4 h-4 animate-spin-pulse text-slate-950" /> Sintesis Vokal AI (TTS)
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: AI DUBBING WORKFLOW */}
          {voiceTab === 'dubbing' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 font-mono">
                  <Video className="w-5 h-5 text-violet-400" /> Professional Video Dubbing & Lip-Sync Cabin
                </h4>
                <p className="text-xs text-slate-400 mt-1">Ganti trek vokal pada berkas rekaman video sinematik dengan sulih vokal multibahasa tanpa merusak tempo penuturan.</p>
              </div>

              {/* Video and translation selector grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-350">Sumber Tautan Video:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dubVideoUrl}
                      onChange={(e) => setDubVideoUrl(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-900 px-3 py-2 text-xs rounded-xl focus:outline-none"
                    />
                    <button
                      onClick={() => triggerToast('info', 'Membuka folder asset manager...')}
                      className="px-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs rounded-xl text-slate-300 flex items-center gap-1 select-none cursor-pointer"
                    >
                      Browse
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-350">Bahasa Sulih (Translate Map):</span>
                  <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 border border-slate-900 rounded-xl justify-between">
                    <select
                      value={dubSourceLang}
                      onChange={(e) => setDubSourceLang(e.target.value)}
                      className="bg-transparent border-none text-xs text-slate-300 focus:outline-none cursor-pointer"
                    >
                      <option value="id">Bahasa Indonesia</option>
                      <option value="en">English (US)</option>
                      <option value="ms">Malay (KL)</option>
                    </select>
                    <span className="text-[10px] text-slate-500 font-mono">➜</span>
                    <select
                      value={dubTargetLang}
                      onChange={(e) => setDubTargetLang(e.target.value)}
                      className="bg-transparent border-none text-xs text-slate-300 focus:outline-none cursor-pointer"
                    >
                      <option value="en">English (US)</option>
                      <option value="id">Bahasa Indonesia</option>
                      <option value="ms">Malay (KL)</option>
                      <option value="jv">Javanese</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Lip-Sync Prep Box and Multi-speaker profile configuration */}
              <div className="bg-slate-950 border border-slate-900 rounded-2.5xl p-4 flex flex-col gap-4">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block font-mono">Automatic Lip-Sync Alignment Engine</span>
                      <span className="text-[9.5px] text-slate-400 block mt-0.5">Secara dinamis menyesuaikan gerak bibir pada video output (FPS Adaptif).</span>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoLipSync}
                      onChange={(e) => setAutoLipSync(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-slate-950"></div>
                  </label>
                </div>

                <div className="border-t border-slate-900 pt-3">
                  <span className="text-xs font-bold text-slate-400 block mb-2 font-mono">Multi-speaker Voice Profiles Assignment (Asosiasi Karakter):</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {Object.keys(multiSpeakerAssigned).map((speaker) => (
                      <div key={speaker} className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-900/60 flex flex-col gap-1">
                        <span className="text-[10.5px] text-slate-400 font-bold">{speaker}</span>
                        <select
                          value={multiSpeakerAssigned[speaker]}
                          onChange={(e) => {
                            setMultiSpeakerAssigned(prev => ({ ...prev, [speaker]: e.target.value }));
                            triggerToast('success', `Aktor vokal ${speaker} dirubah.`);
                          }}
                          className="bg-slate-950 border border-slate-850 p-1.5 text-[9.5px] text-slate-300 rounded focus:outline-none"
                        >
                          {voices.map(vc => (
                            <option key={vc.id} value={vc.id}>{vc.name}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Simulated timeline synchronization representation */}
              <div className="border-t border-slate-900 pt-4 flex items-center justify-between gap-4">
                <div className="text-[10.5px] text-slate-400">
                  <span>Suhu Kecepatan Render: </span>
                  <span className="text-violet-400 font-mono font-bold">NV-GPU Cloud 8-Node</span>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleTriggerDubVideo}
                    className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 font-bold text-xs text-slate-100 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-violet-500/10"
                  >
                    <Video className="w-4 h-4" /> Mulai Dubbing & Sync
                  </button>
                </div>
              </div>

              {/* Progress feedback */}
              {dubbingProgress !== null && (
                <div className="mt-2 bg-slate-950 border border-slate-900 p-4 rounded-xl">
                  <div className="flex justify-between items-center text-xs text-slate-350 mb-1.5">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-violet-400 animate-spin" /> Merender video lip-sync...</span>
                    <span className="font-mono text-violet-400 font-bold">{dubbingProgress}%</span>
                  </div>
                  <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${dubbingProgress}%` }} />
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: MICROPHONE RECORDING & FOLEY CABIN */}
          {voiceTab === 'rec_studio' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 font-mono">
                  <Radio className="w-5 h-5 text-amber-500 animate-pulse" /> Live Recording Cabin & Waveform Studio
                </h4>
                <p className="text-xs text-slate-400 mt-1">Gunakan perangkat mikrofon studio untuk merekam suara asli, menormalisasi level audio, dan menyingkirkan noise statis seketika.</p>
              </div>

              {/* MAIN METERS RECORDING BOX */}
              <div className="bg-slate-950 p-6 border border-slate-900 rounded-2.5xl flex flex-col items-center justify-center gap-4 relative overflow-hidden min-h-[170px]">
                
                {/* Background radar waves */}
                {isRecording && (
                  <div className="absolute inset-0 bg-rose-500/5 animate-pulse flex items-center justify-center pointer-events-none">
                    <div className="w-48 h-48 border border-rose-500/10 rounded-full animate-ping" />
                  </div>
                )}

                <div className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer select-none transition-all ${
                    isRecording 
                      ? 'bg-rose-600 hover:bg-rose-500 ring-4 ring-rose-500/20' 
                      : 'bg-slate-900 hover:bg-slate-800 border border-slate-800'
                  }`}
                  onClick={handleStartStopRecording}
                  >
                    <Mic className={`w-6 h-6 ${isRecording ? 'animate-[bounce_1s_infinite]' : 'text-slate-450'}`} />
                  </div>
                  
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mt-2.5 font-bold">
                    {isRecording ? 'Sedang Merekam...' : 'Ketuk tombol untuk merekam'}
                  </span>

                  <span className="text-2xl font-bold font-mono text-slate-100 mt-1 flex items-baseline gap-1">
                    {Math.floor(recordingSeconds / 60).toString().padStart(2, '0')}:
                    {(recordingSeconds % 60).toString().padStart(2, '0')}
                    <span className="text-xs text-slate-500">s</span>
                  </span>
                </div>

                {/* Simulated waveforms representing voice input */}
                <div className="w-full h-12 flex items-end gap-0.5 justify-center px-4 pt-4">
                  {Array.from({ length: 48 }).map((_, idx) => {
                    const heightValue = isRecording 
                      ? Math.max(12, Math.sin(idx * 0.2 + recordingSeconds) * 35 + 15 + Math.random() * 15)
                      : Math.max(4, Math.sin(idx * 0.1) * 8);
                    return (
                      <div
                        key={idx}
                        className={`w-1 rounded-t-full transition-all duration-150 ${
                          isRecording ? 'bg-rose-500' : 'bg-slate-800'
                        }`}
                        style={{ height: `${heightValue}%` }}
                      />
                    );
                  })}
                </div>

              </div>

              {/* POST PROCESSING OPTIONS FOR MICROPHONE */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-900/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-300 block font-mono">Ambient Noise Filter</span>
                    <span className="text-[10px] text-slate-500 block">Singkirkan kebisingan kipas / angin.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noiseReductionOn}
                      onChange={(e) => setNoiseReductionOn(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-7 h-4 bg-slate-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-500 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-400 peer-checked:after:bg-slate-950"></div>
                  </label>
                </div>

                <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-900/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-300 block font-mono">Normalize Audio</span>
                    <span className="text-[10px] text-slate-500 block">Ratakan tingkat kekerasan volume vokal.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={normalizeAudioOn}
                      onChange={(e) => setNormalizeAudioOn(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-7 h-4 bg-slate-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-500 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-400 peer-checked:after:bg-slate-950"></div>
                  </label>
                </div>

                <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-900/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-300 block font-mono">Silence Detection</span>
                    <span className="text-[10px] text-slate-500 block">Potong jengkal hening kosong otomatis.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={silenceDetectionOn}
                      onChange={(e) => setSilenceDetectionOn(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-7 h-4 bg-slate-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-500 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-400 peer-checked:after:bg-slate-950"></div>
                  </label>
                </div>

              </div>

              {/* LIST OF RECORDED TRACKS */}
              <div className="border-t border-slate-900 pt-4">
                <span className="text-xs font-bold text-slate-400 block mb-2 font-mono">Hasil Rekaman Studio (Local Session Vault):</span>
                <div className="flex flex-col gap-2">
                  {recordedClips.map(cli => (
                    <div key={cli.id} className="bg-slate-950 border border-slate-900 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <FileAudio className="w-4 h-4 text-rose-400" />
                        <div>
                          <span className="font-bold text-slate-200 block">{cli.name}</span>
                          <span className="text-[9.5px] text-slate-500 block mt-0.5">{cli.date} — {cli.seconds}s</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => triggerToast('info', `Mendengarkan hasil vokal: ${cli.name}`)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded font-bold text-[10.5px] cursor-pointer"
                        >
                          Dengar
                        </button>
                        <button
                          onClick={() => {
                            setRecordedClips(prev => prev.filter(p => p.id !== cli.id));
                            triggerToast('info', 'Hasil rekaman dibuang.');
                          }}
                          className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: SUBTITLE STUDIO */}
          {voiceTab === 'subtitle_studio' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-5">
              
              <div className="border-b border-slate-900 pb-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 font-mono">
                    <FileText className="w-5 h-5 text-cyan-400" /> Subtitle Timeline Studio (SRT Core)
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">Ubah atau edit teks terjemahan subtitle dalam hitungan milidetik secara asinkronus ke video dubbing Anda.</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!apiKeyExists && (
                    <span className="text-[9px] text-rose-450 font-bold uppercase">
                      Please configure an AI Provider first.
                    </span>
                  )}
                  <button
                    onClick={handleAutoGenerateSubtitles}
                    disabled={!apiKeyExists}
                    className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 font-bold text-[10.5px] text-slate-100 rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Auto-Extract AI
                  </button>
                </div>
              </div>

              {/* Editing block layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                
                {/* Left side -> Subtitle items list */}
                <div className="lg:col-span-7 flex flex-col gap-2 max-h-[280px] overflow-y-auto pr-1">
                  {subtitles.map(subItem => (
                    <div
                      key={subItem.id}
                      onClick={() => setSelectedSubBlock(subItem.id)}
                      className={`p-3 border rounded-xl cursor-pointer transition-all ${
                        selectedSubBlock === subItem.id
                          ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300'
                          : 'bg-slate-950 border-slate-900 hover:border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="flex justify-between text-[9.5px] font-mono font-bold text-slate-500 mb-1 leading-none">
                        <span>{subItem.speaker}</span>
                        <span>00:{subItem.startTime.toString().padStart(2, '0')} ➜ 00:{subItem.endTime.toString().slice(0, 4).padStart(2, '0')}</span>
                      </div>
                      <p className="text-xs leading-relaxed font-medium text-slate-200">{subItem.text}</p>
                      {subItem.translation && (
                        <p className="text-[10.5px] leading-relaxed text-slate-400 mt-1 italic">EN: {subItem.translation}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Right side -> Editing and subtitle styling parameters */}
                <div className="lg:col-span-5 flex flex-col gap-4 bg-slate-950 p-4 border border-slate-900 rounded-2.5xl justify-between">
                  
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-slate-350 font-mono">Edit Teks Baris Terpilih:</span>
                    <textarea
                      value={newSubText}
                      onChange={(e) => setNewSubText(e.target.value)}
                      className="bg-slate-900 border border-slate-850 p-2 text-xs text-slate-200 rounded-lg focus:outline-none h-14"
                    />
                    <button
                      onClick={handleUpdateSubBlockText}
                      className="w-full py-1.5 bg-cyan-600 hover:bg-cyan-500 font-bold text-[10.5px] text-slate-100 rounded-lg cursor-pointer"
                    >
                      Perbarui Kalimat
                    </button>
                  </div>

                  <div className="border-t border-slate-900 pt-3 flex flex-col gap-2">
                    <span className="text-[11px] font-bold text-slate-400 font-mono leading-none">Konfigurasi Desain Subtitle Overlay:</span>
                    
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-slate-500">Font Color</span>
                        <select
                          value={subStyleColor}
                          onChange={(e) => setSubStyleColor(e.target.value)}
                          className="bg-slate-900 border border-slate-850 p-1 text-[9.5px] rounded text-slate-300"
                        >
                          <option value="#FFFFFF">Clear White</option>
                          <option value="#FBBF24">Ambar Yellow</option>
                          <option value="#10B981">Green Emerald</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-slate-500">Background</span>
                        <select
                          value={subStyleBg}
                          onChange={(e) => setSubStyleBg(e.target.value)}
                          className="bg-slate-900 border border-slate-850 p-1 text-[9.5px] rounded text-slate-300"
                        >
                          <option value="rgba(0,0,0,0.8)">Dark Gray 80%</option>
                          <option value="rgba(0,0,0,0)">Transparan</option>
                          <option value="rgba(15,23,42,0.9)">Slate Navy</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-slate-500">Font Size px</span>
                        <input
                          type="number"
                          value={subStyleSize}
                          onChange={(e) => setSubStyleSize(Number(e.target.value))}
                          className="bg-slate-900 border border-slate-850 p-1 text-[9.5px] rounded text-slate-300 text-center"
                        />
                      </div>
                    </div>

                    {/* Styled preview output mockup */}
                    <div className="bg-slate-900 p-2.5 border border-slate-850 rounded-lg mt-1 text-center">
                      <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-mono">Simulator Monitor Overlay</span>
                      <div className="mt-1.5 p-1 rounded inline-block" style={{ backgroundColor: subStyleBg, color: subStyleColor, fontSize: `${Math.max(10, Math.min(16, subStyleSize - 4))}px` }}>
                        Pasukan udara Majapahit bersiap mengawal
                      </div>
                    </div>

                  </div>

                </div>

              </div>

              {/* Buttons for SRT actions */}
              <div className="flex justify-end gap-2 border-t border-slate-900 pt-4">
                <button
                  onClick={() => handleDownloadFileFormat('srt')}
                  className="px-4 py-2 bg-slate-900 text-slate-200 border border-slate-850 hover:bg-slate-800 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer select-none"
                >
                  <Download className="w-3.5 h-3.5 text-slate-400" /> Unduh Berkas .SRT
                </button>
                <button
                  onClick={() => triggerToast('info', 'Unggah berkas SRT sedang dinilai oleh sistem...')}
                  className="px-4 py-2 bg-slate-900 text-slate-400 border border-slate-850 hover:bg-slate-800 text-xs font-bold rounded-xl flex items-center gap-1 cursor-not-allowed select-none"
                  disabled
                >
                  <Upload className="w-3.5 h-3.5 text-slate-500" /> Import SRT
                </button>
              </div>

            </div>
          )}

          {/* TAB 5: CENTRAL TELEMETRY JOBS & EXPORT ARCHIVE */}
          {voiceTab === 'dashboard' && (
            <div className="bg-slate-900/30 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-6">
              
              <div>
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 font-mono">
                  <Activity className="w-5 h-5 text-emerald-400" /> Export Hub & Multi-GPU Queue Telemetry
                </h4>
                <p className="text-xs text-slate-400 mt-1">Pantau status rendering, jobs pararel, utilitas kuota server dan unduhan berkas kompilasi master.</p>
              </div>

              {/* Rendering queues */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-slate-400 block font-mono uppercase tracking-widest leading-none">Active Sync Queue Stack:</span>
                
                <div className="flex flex-col gap-2">
                  {jobs.map(jb => (
                    <div key={jb.id} className="bg-slate-950 border border-slate-900 p-3 rounded-xl flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-200">{jb.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold ${
                          jb.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          jb.status === 'processing' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse' :
                          'bg-slate-900 text-slate-500'
                        }`}>
                          {jb.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex justify-between text-[9px] font-mono text-slate-500 leading-none">
                        <span>Source Language: {jb.sourceLang.toUpperCase()} | Target: {jb.targetLang.toUpperCase()}</span>
                        <span>{jb.status === 'completed' ? 'Finished' : `Est. ${jb.duration}s remaining`}</span>
                      </div>

                      <div className="h-1 bg-slate-900 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${jb.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Vault History */}
              <div className="border-t border-slate-900 pt-5">
                <span className="text-xs font-bold text-slate-400 block mb-3 font-mono uppercase tracking-widest leading-none">Daftar Hasil Render Master (Export History):</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exportHistory.map(exp => (
                    <div key={exp.id} className="bg-slate-950/85 border border-slate-900 p-3.5 rounded-xl flex items-center justify-between text-xs gap-3">
                      <div className="flex items-center gap-2.5">
                        <FileAudio className="w-4 h-4 text-violet-400" />
                        <div>
                          <span className="font-bold text-slate-200 block truncate max-w-[150px]">{exp.name}</span>
                          <span className="text-[9.5px] font-mono text-slate-500 block mt-0.5">{exp.format} — {exp.size} — {exp.date}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => triggerToast('success', `Mengunduh berkas master ${exp.name}.${exp.format.split(' ')[0].toLowerCase()}`)}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-lg border border-slate-850 hover:text-white transition-colors cursor-pointer text-[10.5px]"
                      >
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN (COLS 4) => VOICE LIBRARY SELECTOR & AUDITING */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          
          {/* VOICE LIBRARY MANAGEMENT */}
          <div className="bg-slate-900/40 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
            
            <div className="border-b border-slate-900 pb-2 flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-slate-300 uppercase tracking-widest block">Voice Profiles Library</span>
              <span className="text-[9.5px] bg-emerald-500/1s0 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.2 rounded font-mono font-bold">7 Aktor AI</span>
            </div>

            {/* Filter Search */}
            <div className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari aktor, aksen, tag vokal..."
                  value={voiceSearch}
                  onChange={(e) => setVoiceSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 pl-8 pr-3 py-1.5 text-xs rounded-xl focus:outline-none focus:border-slate-800 text-slate-200"
                />
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5 pointer-events-none" />
              </div>

              {/* Categories filters scroll */}
              <div className="flex gap-1 overflow-x-auto pb-1 no-scrollbar text-[9.5px] font-bold">
                {['All', 'Narrator', 'Corporate', 'Character', 'Entertainment'].map(catKey => (
                  <button
                    key={catKey}
                    onClick={() => setVoiceCategoryFilter(catKey)}
                    className={`px-2.5 py-1 rounded-lg border cursor-pointer select-none transition-all mr-1 block ${
                      voiceCategoryFilter === catKey
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                        : 'bg-slate-950 border-slate-900 text-slate-450 hover:text-slate-200'
                    }`}
                  >
                    {catKey}
                  </button>
                ))}
              </div>

              {/* Favorite Toggle Check */}
              <div className="flex items-center justify-between text-[11px] text-slate-450 mt-1 select-none">
                <span>Hanya Tampilkan Favorit:</span>
                <input
                  type="checkbox"
                  checked={voiceFavOnly}
                  onChange={(e) => setVoiceFavOnly(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-900 text-emerald-500 focus:ring-0 mr-1"
                />
              </div>
            </div>

            {/* Profiles lists */}
            <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1 mt-1">
              {filteredVoices.map(prof => (
                <div key={prof.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between text-xs hover:border-slate-800 transition-all">
                  <div className="flex flex-col gap-1 w-2/3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-200 leading-none truncate max-w-[120px]">{prof.name}</span>
                      <span className="text-[8px] px-1 py-0.2 bg-slate-900/80 text-slate-400 rounded leading-none border border-slate-850">
                        {prof.accent}
                      </span>
                    </div>
                    
                    <span className="text-[9px] text-slate-550 block font-mono">
                      {prof.gender} • {prof.ageGroup} • Star {prof.rating}
                    </span>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-1">
                      {prof.tags.map(tg => (
                        <span key={tg} className="text-[7.5px] px-1 bg-slate-900 text-slate-500 rounded border border-slate-900/60 font-mono">
                          #{tg}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setSelectedVoice(prof.id);
                        setTtsVoiceId(prof.id);
                        triggerToast('info', `Membaca suara cuplikan: ${prof.name}`);
                      }}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                        selectedVoice === prof.id ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                      title="Tes suara aktor"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <button
                      onClick={() => handleToggleFavoriteProfile(prof.id)}
                      className="p-1 text-slate-500 hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      <Star className={`w-3.5 h-3.5 ${prof.isFavorite ? 'text-amber-400 fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* EXPORT MASTER EXCHANGER BOX */}
          <div className="bg-slate-900/40 border border-slate-950 rounded-2.5xl p-5 md:p-6 flex flex-col gap-4">
            
            <span className="text-xs font-bold font-mono text-slate-300 uppercase block tracking-widest leading-none">Master Core Export Options:</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Kompilasi final rekaman Anda ke dalam berbagai ekstensi audio beresolusi tinggi (Lossless) maupun paket ZIP gabungan dengan SRT subtitle.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-1">
              {[
                { format: 'mp3', label: '.MP3 Standard (High Bitrate)' },
                { format: 'wav', label: '.WAV Film Foley HQ' },
                { format: 'flac', label: '.FLAC Lossless Master' },
                { format: 'aac', label: '.AAC Apple Stream' }
              ].map(exf => (
                <button
                  key={exf.format}
                  onClick={() => handleDownloadFileFormat(exf.format)}
                  className="px-3 py-2 bg-slate-950 hover:bg-slate-905 border border-slate-900 text-slate-300 hover:text-white transition-all text-[10.5px] font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3 h-3 text-slate-500" /> {exf.format.toUpperCase()} Codec
                </button>
              ))}
            </div>

            <button
              onClick={handleDownloadZipPackage}
              className="w-full mt-2 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-bold text-xs text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 cursor-pointer"
            >
              <FileAudio className="w-4 h-4 text-white" /> Unduh Dubbing ZIP Package
            </button>

          </div>

        </div>

      </div>

      {/* FOOTER CHECKPOINT DESIGN REPORT */}
      <div className="bg-slate-950 border border-slate-900/80 rounded-2.5xl p-4 mt-2 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-450 font-mono">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>Status Laporan Phase 13.1:</span>
          <span className="text-emerald-400 font-bold bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full text-[9px]">Stable Checkpoint ✅</span>
        </div>
        <div className="flex items-center gap-4 text-[10px]">
          <span>Voice System: <strong className="text-slate-300">Ready</strong></span>
          <span>Dubbing Sync: <strong className="text-slate-300">Active</strong></span>
          <span>SRT Export: <strong className="text-slate-300">Installed</strong></span>
        </div>
      </div>

    </div>
  );
}
