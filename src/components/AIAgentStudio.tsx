import React, { useState, useEffect, useRef } from 'react';
import { 
  DEFAULT_AGENTS, 
  INITIAL_COLLAB_TASKS, 
  INITIAL_COLLAB_LOGS, 
  AIAgent, 
  AgentTask, 
  AgentLogEntry, 
  CollaborationContext,
  AgentId
} from '../utils/aiAgents';
import { 
  Cpu, 
  Sparkles, 
  Play, 
  Pause, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Activity, 
  Send, 
  Sliders, 
  Database, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Layers, 
  Zap, 
  ArrowRight, 
  BookOpen, 
  Search, 
  RotateCcw, 
  AlertCircle,
  HardDrive,
  Network,
  Check
} from 'lucide-react';

export default function AIAgentStudio() {
  // State 1: Registry of all 10 specialized agents
  const [agents, setAgents] = useState<AIAgent[]>(DEFAULT_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>('director');

  // State 2: Tasks queue and dependencies state
  const [tasks, setTasks] = useState<AgentTask[]>(INITIAL_COLLAB_TASKS);
  const [logs, setLogs] = useState<AgentLogEntry[]>(INITIAL_COLLAB_LOGS);

  // State 3: Central Blackboard Memory / Collab Context
  const [collabContext, setCollabContext] = useState<CollaborationContext>({
    storyText: 'Gunung Purba merupakan tuturan spiritual mengenai peradaban kuno penjaga awan mistis di puncak Gunung Pangrango.',
    enhancedPrompt: 'Cinematic master shot of ancient Javanese stone temple nestled in active volcano peak, ARRI Alexa 65, golden sunset, organic fog elements, dramatic lighting, high detail, 8k resolution --ar 16:9',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200',
    motionIntensity: 85,
    audioTone: 'Seruling gaib Sunda dengan paduan orkestrasi senja kolosal',
    voiceStyle: 'Gagah karismatik Jawa Barat, tempo lambat berwibawa',
    qaVerification: 'verified',
    qaNotes: 'Kesesuaian adat istiadat siluet candi tervalidasi 100%. Kompatibel pada rasio 16:9.',
    readyForPublishing: true,
    metadataTags: ['nusantara', 'cinematic', 'folklore', 'java', 'panoramic']
  });

  // State 4: Running simulation indicator
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStepIndex, setSimulationStepIndex] = useState(-1);
  const [taskCompletedCount, setTaskCompletedCount] = useState(4);
  const [taskFailedCount, setTaskFailedCount] = useState(0);

  // State 5: Custom Task Inputs
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAgentId, setNewTaskAgentId] = useState<AgentId>('story');
  const [newTaskPriority, setNewTaskPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [newTaskDependency, setNewTaskDependency] = useState<string>('none');
  const [searchTerm, setSearchTerm] = useState('');
  const [logFilter, setLogFilter] = useState<'all' | 'info' | 'success' | 'warn' | 'error'>('all');

  // Simulated live resource stats
  const [resourceStats, setResourceStats] = useState({
    cpuWorkload: 42,
    gpuMemoryLoad: 68,
    activeThreads: 14,
    tokenSpeed: 2150,
  });

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Scroll logs to end
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Dynamic live metric simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setResourceStats(prev => {
        const offset = Math.floor(Math.random() * 9) - 4; // -4 to +4
        const tokenOffset = Math.floor(Math.random() * 200) - 100;
        return {
          cpuWorkload: Math.min(Math.max(prev.cpuWorkload + (isSimulating ? offset + 5 : offset), 15), 95),
          gpuMemoryLoad: Math.min(Math.max(prev.gpuMemoryLoad + (isSimulating ? offset + 3 : offset), 20), 98),
          activeThreads: isSimulating ? 24 : Math.min(Math.max(prev.activeThreads + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0), 8), 18),
          tokenSpeed: Math.max(prev.tokenSpeed + tokenOffset, 1200)
        };
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [isSimulating]);

  // Handler: Toggle enable/disable agent
  const handleToggleAgent = (id: AgentId) => {
    setAgents(prev => prev.map(ag => {
      if (ag.id === id) {
        const nextEnabled = !ag.enabled;
        return {
          ...ag,
          enabled: nextEnabled,
          status: nextEnabled ? 'idle' : 'maintenance'
        };
      }
      return ag;
    }));
    
    // Add log
    const target = agents.find(ag => ag.id === id);
    if (target) {
      addLocalLog(
        'director',
        'Director AI',
        'warn',
        `Konfigurasi Agent '${target.name}' diubah menjadi: [${!target.enabled ? 'AKTIF' : 'NONAKTIF'}]`
      );
    }
  };

  // Handler: Change Priorities
  const handleAgentPriorityChange = (id: AgentId, priority: 'Low' | 'Medium' | 'High' | 'Critical') => {
    setAgents(prev => prev.map(ag => {
      if (ag.id === id) {
        return { ...ag, priority };
      }
      return ag;
    }));
    addLocalLog('director', 'Director AI', 'info', `Prioritas agen '${id}' dinaikkan ke level: ${priority}`);
  };

  // Helper log generator
  const addLocalLog = (agentId: AgentId, agentName: string, level: 'info' | 'success' | 'warn' | 'error', message: string) => {
    const timeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: AgentLogEntry = {
      id: `log-entry-${Date.now()}-${Math.random()}`,
      timestamp: timeStr,
      agentId,
      agentName,
      level,
      message
    };
    setLogs(prev => [...prev, newLog]);
  };

  // Handler: Add custom manual task
  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    // Check if the assigned agent is disabled
    const targetAgent = agents.find(ag => ag.id === newTaskAgentId);
    if (targetAgent && !targetAgent.enabled) {
      alert(`Agen '${targetAgent.name}' sedang dalam perbaikan/disabled. Harap aktifkan terlebih dahulu.`);
      return;
    }

    const newTask: AgentTask = {
      id: `custom-task-${Date.now()}`,
      title: newTaskTitle,
      description: `Manual task assigned to specialized agent of NusantaraVision pipeline.`,
      agentId: newTaskAgentId,
      priority: newTaskPriority,
      status: 'pending',
      progress: 0,
      dependencies: newTaskDependency !== 'none' ? [newTaskDependency] : [],
      retryCount: 0,
      maxRetries: 3,
      createdTime: new Date().toLocaleDateString('id-ID') + ', ' + new Date().toLocaleTimeString('id-ID')
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle('');
    setNewTaskDependency('none');

    addLocalLog(
      'director',
      'Director AI',
      'info',
      `Tugas baru didaftarkan: "${newTask.title}" untuk Agen ${targetAgent?.name}. Prioritas: ${newTaskPriority}`
    );
  };

  // Handler: Delete manual task
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    addLocalLog('director', 'Director AI', 'warn', `Tugas dengan ID '${id}' telah dibatalkan & dihapus dari antrean dispatcher.`);
  };

  // Simulated step-by-step collaborative agent pipeline run
  const triggerMultiAgentCollabSequence = async () => {
    if (isSimulating) return;

    // Reset some task states to show dynamic progress
    setIsSimulating(true);
    setSimulationStepIndex(0);

    // Filter agents that are enabled
    const disabledCount = agents.filter(a => !a.enabled).length;
    if (disabledCount > 4) {
      addLocalLog('director', 'Director AI', 'error', 'Kegagalan inisiasi: Terlalu banyak Agen dinonaktifkan dalam Registry!');
      setIsSimulating(false);
      return;
    }

    // Set all tasks from Task-5 onwards to pending
    setTasks(prev => prev.map(t => {
      if (t.id === 'task-5' || t.id === 'task-6' || t.id.startsWith('custom-task')) {
        return { ...t, status: 'pending', progress: 0, result: undefined };
      }
      return t;
    }));

    addLocalLog(
      'director',
      'Director AI',
      'info',
      'Memulai simulasi Autonomous Multi-Agent Campaign: "Legenda Maritim Nusantara v2".'
    );

    // Step 1: Director orchestrates
    setAgents(prev => prev.map(a => a.id === 'director' ? { ...a, status: 'processing' } : a));
    
    // Simulate steps asynchonously via timers
    setTimeout(() => {
      addLocalLog('director', 'Director AI', 'success', 'Rencana orkestrasi ditetapkan. Memanggil Story AI untuk naskah skenario.');
      setAgents(prev => prev.map(a => a.id === 'director' ? { ...a, status: 'idle' } : a));
      
      // Step 2: Story AI
      setAgents(prev => prev.map(a => a.id === 'story' ? { ...a, status: 'processing' } : a));
      setSimulationStepIndex(1);
    }, 1500);

    setTimeout(() => {
      const generatedScript = '"Kisah pelayaran armada phinisi menembus badai petir Samudra Hindia demi mencari pulau rempah legendaris Ruang-Sembilan."';
      setCollabContext(prev => ({
        ...prev,
        storyText: 'Ekspedisi armada Phinisi menerjang ombak raksasa di dekat pantai selatan Jawa, memperebutkan peta navigasi purbakala.',
        metadataTags: ['phinisi', 'maritime', 'mystic-sea', 'adventure']
      }));
      addLocalLog('story', 'Story AI', 'success', `Naskah laut terbentuk: ${generatedScript}`);
      setAgents(prev => {
        return prev.map(a => {
          if (a.id === 'story') {
            return {
              ...a,
              status: 'idle',
              performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 }
            };
          }
          return a;
        });
      });
      
      // Step 3: Prompt AI
      setAgents(prev => prev.map(a => a.id === 'prompt' ? { ...a, status: 'processing' } : a));
      setSimulationStepIndex(2);
    }, 3800);

    setTimeout(() => {
      const finalPrompt = 'Hyper-detailed cinematic photography of high-mast Phinisi ship battling majestic storm wave, realistic lightning arcs, cinematic bioluminescent water, volumetric mist, HDR 10-bit, Unreal Engine 5 details --ar 16:9';
      setCollabContext(prev => ({
        ...prev,
        enhancedPrompt: finalPrompt,
        motionIntensity: 90
      }));
      addLocalLog('prompt', 'Prompt AI', 'success', `Prompt sinematik dioptimalkan: "${finalPrompt.substring(0, 75)}..."`);
      setAgents(prev => {
        return prev.map(a => {
          if (a.id === 'prompt') {
            return {
              ...a,
              status: 'idle',
              performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 }
            };
          }
          return a;
        });
      });
      
      // Step 4: Image AI
      setAgents(prev => prev.map(a => a.id === 'image' ? { ...a, status: 'processing' } : a));
      setSimulationStepIndex(3);
    }, 6000);

    setTimeout(() => {
      // Simulate random transient error in Image Synthesis with automatic retry logic!
      addLocalLog('image', 'Image AI', 'warn', 'GPU Cluster VRAM meluap secara tak terduga. Menghubungi Workflow AI untuk restart pipeline.');
      addLocalLog('workflow', 'Workflow AI', 'info', 'Pemberitahuan kegagalan diterima. Mengalokasikan ulang cluster GPU sekunder secara otomatis.');
      
      setTimeout(() => {
        addLocalLog('image', 'Image AI', 'success', 'Sintesis Gambar Berhasil dipulihkan (Retry 1/3): Frame Master terpasang sempurna.');
        setCollabContext(prev => ({
          ...prev,
          imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200'
        }));
        setAgents(prev => prev.map(a => a.id === 'image' ? { 
          ...a, 
          status: 'idle',
          performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 } 
        } : a));
        
        // Step 5: QA AI verifikasi
        setAgents(prev => prev.map(a => a.id === 'qa' ? { ...a, status: 'processing' } : a));
        setSimulationStepIndex(4);
      }, 1500);

    }, 8500);

    setTimeout(() => {
      setCollabContext(prev => ({
        ...prev,
        qaVerification: 'verified',
        qaNotes: 'Tingkat akurasi desain kapal Phinisi Nusantara sesuai referensi maritim nasional. Resolusi 8K valid.'
      }));
      addLocalLog('qa', 'QA & Compliance AI', 'success', 'VERIFIKASI SUKSES: Tidak terdeteksi bias visual atau pelanggaran hak cipta.');
      setAgents(prev => prev.map(a => a.id === 'qa' ? { 
        ...a, 
        status: 'idle',
        performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 } 
      } : a));

      // Step 6: Audio AI & Voice AI paralel
      setAgents(prev => prev.map(a => (a.id === 'audio' || a.id === 'voice') ? { ...a, status: 'processing' } : a));
      setSimulationStepIndex(5);
    }, 12000);

    setTimeout(() => {
      setCollabContext(prev => ({
        ...prev,
        audioTone: 'Deru angin kencang bercampur hantaman ombak kayu Phinisi, diiringi instrumen gong kolosal.',
        voiceStyle: 'Bariton narator berat Indonesia, berlatar guntur klimaks.'
      }));
      addLocalLog('audio', 'Audio AI', 'success', 'Sintesis instrumen background maritim terselesaikan.');
      addLocalLog('voice', 'Voice AI', 'success', 'Voice dubbing dialek maritim selesai di-render (Sinkronisasi timeline ~12 detik).');
      
      setAgents(prev => prev.map(a => (a.id === 'audio' || a.id === 'voice') ? { 
        ...a, 
        status: 'idle',
        performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 } 
      } : a));

      // Step 7: Publishing AI
      setAgents(prev => prev.map(a => a.id === 'publishing' ? { ...a, status: 'processing' } : a));
      setSimulationStepIndex(6);
    }, 14500);

    setTimeout(() => {
      addLocalLog('publishing', 'Publishing AI', 'success', 'Rilis broadcast disusun. Metadata tags: #Phinisi #Storm #Cinematic #NusantaraVision terkirim ke CDN.');
      addLocalLog('director', 'Director AI', 'success', 'KOLABORASI SELESAI: Berhasil memproduksi dan mempublikasikan Scene badai laut!');
      
      setAgents(prev => prev.map(a => a.id === 'publishing' ? { 
        ...a, 
        status: 'idle',
        performance: { ...a.performance, tasksCompleted: a.performance.tasksCompleted + 1 } 
      } : a));

      // Update task components
      setTasks(prev => {
        return prev.map(t => {
          if (t.id === 'task-5') return { ...t, status: 'completed', progress: 100, result: 'Kamera drone meluncur 60 fps stabil' };
          if (t.id === 'task-6') return { ...t, status: 'completed', progress: 100, result: 'Soundtrack Seruling & Ombak kayu phinisi siap' };
          return t;
        });
      });

      setTaskCompletedCount(prev => prev + 2);
      setIsSimulating(false);
      setSimulationStepIndex(-1);
    }, 17000);
  };

  // Handler: Manual simulate single task action trigger
  const handleRunSingleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        addLocalLog('director', 'Director AI', 'info', `Memulai eksekusi task manual: "${t.title}"`);
        
        // Simulating progress run
        setTimeout(() => {
          setTasks(currentTasks => currentTasks.map(ct => {
            if (ct.id === id) {
              const targetAg = agents.find(a => a.id === ct.agentId);
              addLocalLog(ct.agentId, targetAg ? targetAg.name : 'Unknown Agent', 'success', `Sukses menyelesaikan tugas manual: "${ct.title}"`);
              return {
                ...ct,
                status: 'completed',
                progress: 100,
                result: 'Tugas manual selesaikan asinkron dengan 100% skor reliabilitas.'
              };
            }
            return ct;
          }));
          setTaskCompletedCount(v => v + 1);
        }, 1200);

        return { ...t, status: 'running', progress: 35 };
      }
      return t;
    }));
  };

  // Handler: Simulation of single node failure and retry
  const handleTriggerNodeFailure = () => {
    addLocalLog('workflow', 'Workflow AI', 'error', 'Peringatan: Terdeteksi degradasi performa pada Cluster Node #04 (GPU K-80-Offline).');
    setTaskFailedCount(prev => prev + 1);
    
    // Auto healing
    setTimeout(() => {
      addLocalLog('workflow', 'Workflow AI', 'success', 'Sistem penyembuhan otomatis diaktifkan. Berhasil memigrasikan tugas ke Cluster #11 (H100 PCIe-Online).');
    }, 1500);
  };

  // Handler: Clear entire log terminal
  const handleClearLogs = () => {
    setLogs([]);
  };

  const filteredLogs = logs.filter(lg => {
    if (logFilter === 'all') return true;
    return lg.level === logFilter;
  });

  return (
    <div id="ai-agent-studio-root" className="flex flex-col gap-6 font-sans text-slate-300">
      
      {/* HEADER BAR */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
            <Network className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black text-slate-100 uppercase tracking-wider">AI Multi-Agent System</h2>
              <span className="text-[9px] bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 px-2 py-0.5 rounded-full font-mono uppercase font-bold">
                Phase 14.0 — Live
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 leading-snug">
              Pusat orkestrasi kolaborasi multi-agen asinkron yang saling berbagi memori konteks untuk memproduksi materi sinematik Nusantara.
            </p>
          </div>
        </div>

        {/* Start Master Orchestration Run */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={triggerMultiAgentCollabSequence}
            disabled={isSimulating}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg ${
              isSimulating
                ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/20 cursor-wait'
                : 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-slate-950 hover:from-indigo-400 hover:to-cyan-400 font-extrabold shadow-cyan-500/10'
            }`}
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" /> Kolaborasi Berjalan...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-slate-950 fill-current" /> Jalankan Kolaborasi Agen
              </>
            )}
          </button>

          <button
            onClick={handleTriggerNodeFailure}
            className="px-3.5 py-2.5 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-xs text-rose-400 font-bold transition-all flex items-center justify-center gap-1.5"
            title="Simulasikan kegagalan jaringan atau node untuk menguji ketahanan auto-healing scheduler"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> Fail Node
          </button>
        </div>
      </div>

      {/* THREE COLS AREA FOR MOBILE OPTIMIZATION / RESPONSIVENESS (BENTO GRID) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT COLUMN: ACTIVE AGENTS REGISTRY (Span 5) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Agent Registry & Status</h3>
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-500">
                Total: {agents.length} Spesialis
              </span>
            </div>

            {/* Micro search inside registry */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-600 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Cari Agen..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-500/40"
              />
            </div>

            {/* List of Agents */}
            <div className="flex flex-col gap-2.5 max-h-[460px] overflow-y-auto pr-1">
              {agents
                .filter(ag => ag.name.toLowerCase().includes(searchTerm.toLowerCase()) || ag.role.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(ag => {
                  const isSelected = selectedAgentId === ag.id;
                  return (
                    <div
                      key={ag.id}
                      onClick={() => setSelectedAgentId(ag.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 ${
                        isSelected
                          ? 'bg-slate-950 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.04)]'
                          : 'bg-slate-950/40 border-slate-850/70 hover:bg-slate-900/60'
                      } ${!ag.enabled ? 'opacity-45' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl leading-none select-none">{ag.avatar}</span>
                          <div>
                            <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                              {ag.name}
                              {ag.id === 'director' && (
                                <span className="text-[8px] font-mono bg-violet-500/10 border border-violet-500/25 text-violet-400 px-1.5 py-0.2 rounded uppercase">
                                  Lead
                                </span>
                              )}
                            </h4>
                            <span className="text-[9.5px] text-slate-500 font-mono italic">{ag.role}</span>
                          </div>
                        </div>

                        {/* Status badge */}
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            ag.status === 'processing' 
                              ? 'bg-yellow-400 animate-pulse'
                              : ag.status === 'completed'
                              ? 'bg-emerald-400'
                              : ag.status === 'failed'
                              ? 'bg-rose-500'
                              : ag.status === 'maintenance'
                              ? 'bg-slate-700'
                              : 'bg-slate-450'
                          }`} />
                          <span className="text-[9px] font-mono font-bold capitalize text-slate-400">
                            {ag.status}
                          </span>
                        </div>
                      </div>

                      {/* Health & Priority bar preview */}
                      <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono mt-1 pt-1.5 border-t border-slate-900/50">
                        <div className="flex items-center gap-1">
                          <span>Health:</span>
                          <span className={`${ag.health > 90 ? 'text-emerald-400' : 'text-yellow-400'} font-bold`}>{ag.health}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Pri:</span>
                          <span className={`font-bold ${
                            ag.priority === 'Critical' 
                              ? 'text-rose-400' 
                              : ag.priority === 'High' 
                              ? 'text-amber-400'
                              : ag.priority === 'Medium'
                              ? 'text-cyan-400'
                              : 'text-slate-400'
                          }`}>{ag.priority}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

          </div>

          {/* ACTIVE SELECTED AGENT DETAIL CONTROL */}
          {selectedAgentId && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
              {(() => {
                const ag = agents.find(a => a.id === selectedAgentId);
                if (!ag) return null;
                return (
                  <>
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-slate-850">
                      <span className="text-2.5xl">{ag.avatar}</span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-100">{ag.name} Control Unit</h4>
                        <span className="text-[10px] text-slate-500 font-mono">ID: {ag.id} • Model: {ag.modelName}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {ag.description}
                    </p>

                    {/* Controls Row */}
                    <div className="flex flex-col gap-3 pt-1">
                      
                      {/* Toggle activation switch */}
                      <div className="flex items-center justify-between bg-slate-950/60 p-2.5 rounded-xl border border-slate-850/65">
                        <span className="text-xs font-semibold text-slate-300">Status Keaktifan</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold uppercase ${ag.enabled ? 'text-emerald-400' : 'text-slate-600'}`}>
                            {ag.enabled ? 'Enabled' : 'Disabled'}
                          </span>
                          <button
                            onClick={() => handleToggleAgent(ag.id)}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 outline-none ${
                              ag.enabled ? 'bg-cyan-500' : 'bg-slate-800'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ${
                                ag.enabled ? 'translate-x-4.5' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Dropdown switch Priority */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1 bg-slate-950/60 p-2.5 rounded-xl border border-slate-850/65">
                          <label className="text-[8.5px] font-mono text-slate-550 uppercase">PRIORITAS TUGAS</label>
                          <select
                            value={ag.priority}
                            onChange={e => handleAgentPriorityChange(ag.id, e.target.value as any)}
                            disabled={!ag.enabled}
                            className="bg-slate-950 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none disabled:opacity-40"
                          >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-1 bg-slate-950/60 p-2.5 rounded-xl border border-slate-850/65">
                          <label className="text-[8.5px] font-mono text-slate-550 uppercase">TEKNIS HEALTH</label>
                          <div className="flex items-center gap-1.5 mt-1">
                            <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${ag.health > 95 ? 'bg-emerald-400' : 'bg-yellow-400'}`} 
                                style={{ width: `${ag.health}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-slate-300 font-mono font-bold leading-none">{ag.health}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Detailed performance stats visualization */}
                      <div className="bg-slate-950 border border-slate-850 rounded-xl p-3 flex flex-col gap-2.5">
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">PERFORMANCE HISTOGRAM</span>
                        
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] font-mono">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Tasks Completed:</span>
                            <span className="text-slate-300 font-bold">{ag.performance.tasksCompleted}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Success Rate:</span>
                            <span className="text-emerald-400 font-bold">{ag.performance.successRate}%</span>
                          </div>
                          <div className="flex items-center justify-between col-span-2 border-t border-slate-900 pt-1.5 mt-0.5">
                            <span className="text-slate-500">Avg Latency Response:</span>
                            <span className="text-cyan-400 font-bold">{ag.performance.avgResponseTime} detik</span>
                          </div>
                          <div className="flex items-center justify-between col-span-2">
                            <span className="text-slate-500">Tokens Processed:</span>
                            <span className="text-violet-400 font-bold">{(ag.performance.tokensProcessed / 1000).toFixed(0)}k</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </>
                );
              })()}
            </div>
          )}

        </div>

        {/* MIDDLE COLUMN: TASK DISPATCHER & COLLABORATIVE OUTPUT (Span 4) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Central Collaboration Context Blackboard */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Shared Context Memory</h3>
              </div>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full font-mono">
                Memory Block A-9
              </span>
            </div>

            {/* Blackboard display fields */}
            <div className="flex flex-col gap-3 font-sans text-xs">
              
              {/* Draft scenario */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/65 flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-550 uppercase">SCRIPT BY STORY AI</span>
                <p className="text-slate-200 italic leading-relaxed">
                  "{collabContext.storyText}"
                </p>
              </div>

              {/* Enhanced Prompt */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/65 flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-550 uppercase">PROMPT DIRECTION BY PROMPT AI</span>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed select-all">
                  {collabContext.enhancedPrompt}
                </p>
              </div>

              {/* Grid representation */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850/65 flex flex-col gap-0.5">
                  <span className="text-[8px] font-mono text-slate-500 uppercase">QUALITY SCORE (QA)</span>
                  <span className="text-xs font-extrabold text-emerald-400 capitalize flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" /> {collabContext.qaVerification}
                  </span>
                </div>
                
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850/65 flex flex-col gap-1">
                  <span className="text-[8px] font-mono text-slate-500 uppercase">RENDER MOTION INTENSITY</span>
                  <span className="text-xs font-extrabold text-cyan-400 font-mono">
                    {collabContext.motionIntensity}% Intensity
                  </span>
                </div>
              </div>

              {/* Sound & Speak setup */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/65 flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 uppercase">
                  <span>Audio Orchestration & Vocal Dialects</span>
                  <span className="text-violet-400 font-bold">Stereo Master</span>
                </div>
                <div className="text-[11px] text-slate-400 flex flex-col gap-1">
                  <div>🎵 <strong className="text-slate-300">Tone: </strong> {collabContext.audioTone}</div>
                  <div>🎙️ <strong className="text-slate-300">Voice Dialect: </strong> {collabContext.voiceStyle}</div>
                </div>
              </div>

              {/* Visualized final payload representation */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850/65 flex flex-col gap-2">
                <span className="text-[8px] font-mono text-slate-500 uppercase">VISUAL STORYBOARD EMBED PREVIEW</span>
                <div className="relative rounded-lg overflow-hidden border border-slate-900 bg-slate-900 h-28 flex items-center justify-center">
                  <img 
                    src={collabContext.imageUrl} 
                    alt="Master Preview" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  
                  {isSimulating && (
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-yellow-400/90 text-slate-950 text-[9px] font-black rounded-md flex items-center gap-1 uppercase tracking-wider animate-pulse font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" /> Rendertime AI Sync
                    </div>
                  )}

                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-200 bg-slate-950/80 px-2 py-1 rounded border border-slate-850/40">
                      Viewport: 16:9 • Ultra Cinematic
                    </span>
                    <span className="text-[8px] text-slate-350 bg-slate-950/80 px-1.5 py-0.5 rounded">
                      Sec: {collabContext.motionIntensity / 10}s
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* TASK DISPATCHER QUEUE LIST */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4 flex-1">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Task Dispatcher Queue</h3>
              </div>
              <div className="flex gap-1.5 font-mono text-[9px] text-slate-400">
                <span className="text-emerald-400 font-bold">{taskCompletedCount} Done</span> • 
                <span className="text-rose-500 font-bold"> {taskFailedCount} Failed</span>
              </div>
            </div>

            {/* In-container scroll list of tasks */}
            <div className="flex flex-col gap-2.5 max-h-[380px] overflow-y-auto pr-1">
              {tasks.map(task => {
                return (
                  <div 
                    key={task.id} 
                    className={`p-3 rounded-xl border ${
                      task.status === 'running' 
                        ? 'bg-slate-950/90 border-cyan-500/30' 
                        : 'bg-slate-950/50 border-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h5 className="text-[11.5px] font-extrabold text-slate-200 leading-snug">
                          {task.title}
                        </h5>
                        <div className="flex items-center gap-2.5 mt-1 text-[9px] font-mono text-slate-500">
                          <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-850">
                            AGENT: {task.agentId.toUpperCase()}
                          </span>
                          <span className={`${
                            task.priority === 'Critical' 
                              ? 'text-rose-400' 
                              : task.priority === 'High' 
                              ? 'text-amber-400' 
                              : 'text-slate-400'
                          } font-extrabold`}>
                            PRIORITY: {task.priority}
                          </span>
                        </div>
                      </div>

                      {/* Status and Action Buttons */}
                      <div className="flex items-center gap-2">
                        {task.status === 'pending' && (
                          <button
                            onClick={() => handleRunSingleTask(task.id)}
                            className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] px-2 py-0.5 rounded text-cyan-400 font-bold"
                          >
                            Dispatch
                          </button>
                        )}
                        {task.status === 'running' && (
                          <span className="text-[10px] text-cyan-400 font-mono font-bold animate-pulse">
                            Processing ({task.progress}%)
                          </span>
                        )}
                        {task.status === 'completed' && (
                          <div className="text-[9.5px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-0.5 rounded flex items-center gap-1 uppercase font-mono">
                            <Check className="w-3 h-3" /> Ready
                          </div>
                        )}
                        {task.status === 'failed' && (
                          <div className="text-[9.5px] text-rose-500 font-bold bg-rose-500/10 border border-rose-500/25 px-1.5 py-0.5 rounded flex items-center gap-1 uppercase font-mono">
                            <AlertCircle className="w-3 h-3" /> Fail
                          </div>
                        )}

                        {/* Trash */}
                        <button 
                          onClick={() => handleDeleteTask(task.id)}
                          className="p-1 hover:bg-slate-900 text-slate-600 hover:text-rose-400 rounded transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Progress slider if running */}
                    {task.status === 'running' && (
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden mt-2.5">
                        <div 
                          className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-full" 
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    )}

                    {/* Dependencies Node tags */}
                    {task.dependencies.length > 0 && (
                      <div className="flex items-center gap-1 mt-2 text-[8.5px] font-mono text-slate-600">
                        <span>Requires:</span>
                        {task.dependencies.map(dep => (
                          <span key={dep} className="bg-slate-950 text-indigo-400 px-1 py-0.2 rounded border border-slate-850 text-[8px] font-bold">
                            {dep}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Output logs / payloads results */}
                    {task.result && (
                      <div className="mt-2 text-[10px] text-slate-400 italic bg-slate-950/40 p-2 rounded border border-slate-900/50 leading-snug">
                        💡 {task.result}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ADD CUSTOM TASK IN-BOX FORM */}
            <form onSubmit={handleAddCustomTask} className="mt-2 pt-3 border-t border-slate-850 flex flex-col gap-3 font-sans">
              <span className="text-[9.5px] font-mono text-slate-550 uppercase">KIRIM TUGAS SPESIFIK / CUSTOM TASK</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input 
                  type="text"
                  placeholder="Nama tugas (Menciptakan Asset/Audit, dll)..."
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-lg text-xs text-slate-300 placeholder-slate-650 focus:outline-none focus:border-indigo-500 w-full"
                />

                <select
                  value={newTaskAgentId}
                  onChange={e => setNewTaskAgentId(e.target.value as any)}
                  className="bg-slate-950 border border-slate-850 px-2 py-1.5 rounded-lg text-xs text-slate-300 focus:outline-none"
                >
                  {agents.map(ag => (
                    <option key={ag.id} value={ag.id}>{ag.name} ({ag.role})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div className="flex flex-col gap-0.5">
                  <select
                    value={newTaskPriority}
                    onChange={e => setNewTaskPriority(e.target.value as any)}
                    className="bg-slate-950 border border-slate-850 px-2 py-1 rounded-md text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                    <option value="Critical">Critical Priority</option>
                  </select>
                </div>

                <div className="flex flex-col gap-0.5">
                  <select
                    value={newTaskDependency}
                    onChange={e => setNewTaskDependency(e.target.value)}
                    className="bg-slate-950 border border-slate-850 px-2 py-1 rounded-md text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="none">No Dependency</option>
                    {tasks.map(t => (
                      <option key={t.id} value={t.id}>{t.title.substring(0, 18)}...</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 text-xs py-1.5 rounded-md font-bold text-slate-100 cursor-pointer disabled:opacity-40 transition-all flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4 text-slate-100" /> Dispatch Task
                </button>
              </div>

            </form>

          </div>

        </div>

        {/* RIGHT COLUMN: REAL-TIME SYSTEM MONITORING & LOGS (Span 3) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Dashboard live resource usage */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Gpu & Token Analytics</h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Meters gauges layout */}
            <div className="flex flex-col gap-3 font-mono text-xs">
              
              {/* CPU utilization meter */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Coordinator CPU Pool</span>
                  <span className="font-bold">{resourceStats.cpuWorkload}%</span>
                </div>
                <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-1000"
                    style={{ width: `${resourceStats.cpuWorkload}%` }}
                  />
                </div>
              </div>

              {/* GPU cluster load */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>H100 GPU Memory Load</span>
                  <span className={`font-bold ${resourceStats.gpuMemoryLoad > 85 ? 'text-amber-400' : 'text-slate-300'}`}>{resourceStats.gpuMemoryLoad}%</span>
                </div>
                <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-cyan-500 h-full transition-all duration-1000"
                    style={{ width: `${resourceStats.gpuMemoryLoad}%` }}
                  />
                </div>
              </div>

              {/* Grid metric labels */}
              <div className="grid grid-cols-2 gap-3 mt-1.5">
                <div className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex flex-col gap-0.5">
                  <span className="text-[8px] text-slate-500">ACTIVE POOL</span>
                  <span className="text-sm font-black text-slate-100">{resourceStats.activeThreads} Threads</span>
                </div>

                <div className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex flex-col gap-0.5">
                  <span className="text-[8px] text-slate-500">TOKEN GENERATION</span>
                  <span className="text-sm font-black text-slate-100 shrink-0">{resourceStats.tokenSpeed} t/sec</span>
                </div>
              </div>

              {/* Secure guard info banner */}
              <div className="p-3 bg-indigo-500/5 border border-indigo-500/20 text-[11px] font-sans rounded-xl text-slate-400 flex items-start gap-2 pt-2.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400 text-xs shrink-0 mt-0.5" />
                <div className="leading-snug">
                  <span className="font-bold text-slate-200">Sistem Puncak Kolaborasi Aman</span>: Pembatasan token internal diatur demi efisiensi resource. Node server diaudit secara acak.
                </div>
              </div>

            </div>

          </div>

          {/* REALTIME SYSTEM AUDIT LOGS (Terminal) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4 flex-1 min-h-[460px]">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-violet-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Agent Activity Logs</h3>
              </div>
              <button 
                onClick={handleClearLogs}
                className="text-[9.5px] hover:text-slate-100 text-slate-500 border border-slate-800 rounded font-mono px-1.5 py-0.5"
              >
                Clear
              </button>
            </div>

            {/* Log filter toggles */}
            <div className="flex gap-1.5 flex-wrap">
              {(['all', 'info', 'success', 'warn', 'error'] as const).map(f => {
                return (
                  <button
                    key={f}
                    onClick={() => setLogFilter(f)}
                    className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${
                      logFilter === f
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300 font-bold'
                        : 'bg-slate-950 border-slate-900 text-slate-500'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            {/* Streaming logs scroll block */}
            <div 
              ref={chatContainerRef}
              className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-3.5 font-mono text-[10.5px] overflow-y-auto max-h-[380px] flex flex-col gap-2.5 leading-relaxed"
            >
              {filteredLogs.length === 0 ? (
                <div className="text-slate-600 text-center py-10 italic">
                  Kosong. Tidak ada data log terekam untuk filter ini.
                </div>
              ) : (
                filteredLogs.map(lg => {
                  let badgeColor = 'text-slate-500';
                  if (lg.level === 'success') badgeColor = 'text-emerald-400';
                  if (lg.level === 'warn') badgeColor = 'text-amber-400';
                  if (lg.level === 'error') badgeColor = 'text-rose-500';

                  return (
                    <div key={lg.id} className="border-b border-slate-900/60 pb-1.5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between text-[9px] text-slate-600">
                        <span className="font-semibold text-indigo-400">{lg.agentName}</span>
                        <span>{lg.timestamp}</span>
                      </div>
                      <p className="text-slate-300">
                        <span className={`font-bold mr-1 ${badgeColor}`}>[{lg.level.toUpperCase()}]</span>
                        {lg.message}
                      </p>
                    </div>
                  );
                })
              )}
            </div>

            {/* Quick inject helper prompt */}
            <div className="flex gap-2 font-mono text-[9px] text-slate-500">
              <span className="font-bold">Info:</span>
              <span>Rantai asinkron terisolasi dan tervalidasi menggunakan hash payload.</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
