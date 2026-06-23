// NusantaraVision AI — Phase 12.5 AI Workflow Automation Dashboard component
import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  PlayCircle,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  Copy,
  Download,
  Upload,
  Settings,
  HelpCircle,
  Info,
  Shield,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  AlignLeft,
  Sliders,
  Sparkles,
  Video,
  Music,
  FileText,
  Image,
  ArrowRight,
  Send,
  Lock,
  Calendar,
  Layers,
  Search,
  Check,
  X,
  RefreshCw,
  Clock,
  Briefcase,
  AlertCircle
} from 'lucide-react';

import {
  AIWorkflowService,
  AIWorkflow,
  WorkflowNode,
  WorkflowConnection,
  WorkflowExecution,
  AutomationAuditLog,
  NodeCategory,
  TEMPLATE_WORKFLOWS
} from '../services/automationBackend';

import { UserRole, CollabRecoveryEngine } from '../services/collaborationBackend';

export default function AIWorkflowAutomation() {
  const serviceRef = useRef(new AIWorkflowService());
  const recoveryRef = useRef(new CollabRecoveryEngine());

  // Applet configuration stats
  const [workflows, setWorkflows] = useState<AIWorkflow[]>([]);
  const [activeWorkflow, setActiveWorkflow] = useState<AIWorkflow>(TEMPLATE_WORKFLOWS[0]);
  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);
  const [auditLogs, setAuditLogs] = useState<AutomationAuditLog[]>([]);

  // Canvas Viewport matrix
  const [zoom, setZoom] = useState<number>(1); // Zoom Scale: 0.5 to 1.5
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);

  // Active user persona role from the workspace settings
  const [userRole, setUserRole] = useState<UserRole>('Owner');

  // Selected Node in Canvas (for param customization in side panel)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Interactive connection state
  const [activeSourceNodeId, setActiveSourceNodeId] = useState<string | null>(null);

  // Search & Filter workflow history
  const [searchHistory, setSearchHistory] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Input states for creating custom flow node
  const [nodePaletteCategory, setNodePaletteCategory] = useState<NodeCategory>('processing');

  // Trigger automation settings
  const [autoRunOnEdit, setAutoRunOnEdit] = useState<boolean>(false);
  const [scheduleInterval, setScheduleInterval] = useState<string>('manual');
  const [batchRunsCount, setBatchRunsCount] = useState<number>(1);
  const [isBackgroundExec, setIsBackgroundExec] = useState<boolean>(false);

  // Active execution simulation states
  const [runningExec, setRunningExec] = useState<WorkflowExecution | null>(null);
  const [simNodeProgress, setSimNodeProgress] = useState<number>(0);

  // Import JSON error warning
  const [jsonError, setJsonError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Floating notifications
  const [alerts, setAlerts] = useState<{ id: string; type: 'success' | 'danger' | 'info'; text: string }[]>([]);

  // Load backend systems
  useEffect(() => {
    loadAutomationData();
    // Sync active persona role from collaboration state if available
    const savedRoles = recoveryRef.current.loadPermissions();
    if (savedRoles.length > 0) {
      // Find current user role
      const teams = recoveryRef.current.loadTeams();
      if (teams.length > 0) {
        const adimove = teams[0].members.find(m => m.id === 'member-owner-1');
        if (adimove) {
          setUserRole(adimove.role);
        }
      }
    }
  }, []);

  const loadAutomationData = () => {
    setWorkflows([...serviceRef.current.getWorkflows()]);
    setExecutions([...serviceRef.current.getExecutions()]);
    setAuditLogs([...serviceRef.current.getAuditLogs()]);
  };

  const triggerToast = (type: 'success' | 'danger' | 'info', text: string) => {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11);
    setAlerts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
    }, 4000);
  };

  // Node parameters and visual catalogs
  const AVAILABLE_NODES_CATALOG: { type: string; title: string; category: NodeCategory; description: string; defaultParams: Record<string, any> }[] = [
    // INPUTS
    { type: 'input_text', title: 'Text Prompt Source', category: 'input', description: 'Input naskah deskripsi cerita sinematik.', defaultParams: { text: 'Prajurit Nusantara modern berpose megah di Candi Borobudur cyber design' } },
    { type: 'input_image', title: 'Reference Keyframe Image', category: 'input', description: 'Referensi visual input biner (PNG/JPG).', defaultParams: { filename: 'borobudur_foggy_dawn.png', refStrength: 0.8 } },
    { type: 'input_video', title: 'Source Guide Clip', category: 'input', description: 'Klip video input penuntun gerak kamera (MP4).', defaultParams: { duration: '12s', fps: 30 } },
    { type: 'input_audio', title: 'Audio Soundscape Beat', category: 'input', description: 'Input file musik penata ritme ketukan (MP3/WAV).', defaultParams: { trackName: 'suling_misty_ambience.wav' } },
    // PROCESSING
    { type: 'process_image_gen', title: 'AI Image Generation', category: 'processing', description: 'Render gambar resolusi ultra murni.', defaultParams: { engine: 'Midjourney v6.5 Pro', steps: 40, cfg: 8.5 } },
    { type: 'process_video_gen', title: 'AI Video Generation', category: 'processing', description: 'Konversi keyframe menjadi animasi gerak mulus.', defaultParams: { engine: 'Sora 2.0 Ultra', motionStrength: 'High', style: 'Cinematic 8k' } },
    { type: 'process_audio_gen', title: 'AI Audio Generation', category: 'processing', description: 'Sintesis musik atau narasi vokal bahasa Indonesia.', defaultParams: { voiceType: 'Budi (Javanese Baritone)', speed: 1.0 } },
    { type: 'process_enhance', title: 'Prompt Enhancer Pro', category: 'processing', description: 'Uraikan instruksi teks dengan kosa kata sinematik tinggi.', defaultParams: { mode: 'Cinematic Drama', detailsMultiplier: 2.0 } },
    { type: 'process_upscale', title: 'UHD Upscaling Super', category: 'processing', description: 'Ekspansi ketajaman visual sebesar x2 atau x4.', defaultParams: { scaleFactor: '4x Detail Preservation', algorithm: 'Latent-Regen' } },
    { type: 'process_bg_removal', title: 'AI Background Removal', category: 'processing', description: 'Isolasi latar belakang dengan deteksi objek cerdas.', defaultParams: { maskFeather: '2.5px', keepShadows: true } },
    // LOGIC
    { type: 'logic_ifelse', title: 'If / Else Visual QC', category: 'logic', description: 'Percabangan berdasar tingkat akurasi score rendering.', defaultParams: { condition: 'Confidence Score > 80%', trueNodeId: '', falseNodeId: '' } },
    { type: 'logic_delay', title: 'Buffer Pipeline Delay', category: 'logic', description: 'Penahanan eksekusi selama beberapa waktu.', defaultParams: { waitSeconds: 15 } },
    { type: 'logic_loop', title: 'Iterative Render Loop', category: 'logic', description: 'Ulangi render sebanyak sekian kali terakumulasi.', defaultParams: { repeatCount: 3, stepIncrement: 1 } },
    { type: 'logic_switch', title: 'Router Switch Multi-Split', category: 'logic', description: 'Membagi jalur workflow berdasar format rasio output.', defaultParams: { routeKey: 'aspect_ratio', options: ['16:9', '9:16', '1:1'] } },
    { type: 'logic_merge', title: 'Timeline Audio-Video Merge', category: 'logic', description: 'Satukan trek visual dan musik ke satu berkas.', defaultParams: { containerType: 'MKV Video Container', audioOffset: '+0.4s' } },
    { type: 'logic_split', title: 'Aspect Ratio Splitter', category: 'logic', description: 'Ekstraksi beberapa frame scene sekaligus.', defaultParams: { framesCount: 5 } },
    // OUTPUTS
    { type: 'output_export_image', title: 'Export Image Core', category: 'output', description: 'Keluarkan visual tunggal berformat PNG HQ.', defaultParams: { format: 'PNG lossless', outputBpp: 16 } },
    { type: 'output_export_video', title: 'Export Video MP4 Ultra', category: 'output', description: 'Muntahkan kompresi klip format modern H.265.', defaultParams: { codec: 'H.265 (HEVC)', bitrate: '45 Mbps' } },
    { type: 'output_export_audio', title: 'Export Master Audio track', category: 'output', description: 'Ekspor rekaman audio tersaring.', defaultParams: { sampleRate: '48.000 Hz', codec: 'FLAC Lossless' } },
    { type: 'output_save', title: 'Save Project Checkout', category: 'output', description: 'Persistensi total metadata ke workspace draf.', defaultParams: { workspaceId: 'main-nusantara-vision' } },
    { type: 'output_publish', title: 'Publish Nusantara Hub', category: 'output', description: 'Publikasi langsung ke galeri internal atau YouTube.', defaultParams: { target: 'YouTube Shorts', privacy: 'Public' } }
  ];

  // Helper colors mapping depending on nodes
  const getNodeColorTheme = (category: NodeCategory) => {
    switch (category) {
      case 'input':
        return {
          border: 'border-emerald-500/55',
          glow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)]',
          bg: 'bg-emerald-950/25',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        };
      case 'processing':
        return {
          border: 'border-blue-500/55',
          glow: 'shadow-[0_0_15px_rgba(59,130,246,0.15)]',
          bg: 'bg-blue-950/25',
          text: 'text-blue-400',
          badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30'
        };
      case 'logic':
        return {
          border: 'border-purple-500/55',
          glow: 'shadow-[0_0_15px_rgba(168,85,247,0.15)]',
          bg: 'bg-purple-950/25',
          text: 'text-purple-400',
          badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30'
        };
      case 'output':
        return {
          border: 'border-amber-500/55',
          glow: 'shadow-[0_0_15px_rgba(245,158,11,0.15)]',
          bg: 'bg-amber-950/25',
          text: 'text-amber-400',
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        };
    }
  };

  // Switch or template trigger
  const handleSelectTemplate = (tpl: AIWorkflow) => {
    // Check permission
    if (userRole === 'Viewer') {
      triggerToast('danger', 'Akses Terbatas: Viewer tidak dapat mengubah template draf visual!');
      return;
    }
    // Deep copy templates
    const copyWf = JSON.parse(JSON.stringify(tpl)) as AIWorkflow;
    // Keep a unique ID if wanted, but load directly on canvas
    setActiveWorkflow(copyWf);
    setSelectedNodeId(null);
    setActiveSourceNodeId(null);
    triggerToast('success', `Template loaded: ${copyWf.name}`);
    serviceRef.current.addAuditLog(
      'Adimove (Anda)',
      userRole,
      'LOAD_TEMPLATE',
      copyWf.name,
      'Validated',
      `Berhasil memuat preset alur produksi: ${copyWf.description}`
    );
    loadAutomationData();
  };

  // Node editing state handlers
  const handleNodeParamChange = (nodeId: string, paramKey: string, val: any) => {
    const updatedNodes = activeWorkflow.nodes.map(n => {
      if (n.id === nodeId) {
        return {
          ...n,
          params: {
            ...n.params,
            [paramKey]: val
          }
        };
      }
      return n;
    });

    const newWf = {
      ...activeWorkflow,
      nodes: updatedNodes
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    
    if (autoRunOnEdit) {
      handleSimulateExecution();
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If we have an active source node and click loose canvas, reset source node
    if (activeSourceNodeId) {
      setActiveSourceNodeId(null);
    }
  };

  // Add customized workflow node
  const handleAddNodeToCanvas = (type: string) => {
    if (userRole === 'Viewer') {
      triggerToast('danger', 'Akses Terbatas: Akun Viewer tidak memiliki hak mengubah susunan!');
      return;
    }
    const templateNode = AVAILABLE_NODES_CATALOG.find(n => n.type === type);
    if (!templateNode) return;

    // Put near center or randomized
    const newX = 200 + Math.random() * 200;
    const newY = 150 + Math.random() * 150;
    const uniqueId = `node-${Date.now()}`;

    const newNode: WorkflowNode = {
      id: uniqueId,
      type: templateNode.type,
      title: templateNode.title,
      category: templateNode.category,
      x: Math.round(newX),
      y: Math.round(newY),
      params: { ...templateNode.defaultParams },
      status: 'idle'
    };

    const newWf = {
      ...activeWorkflow,
      nodes: [...activeWorkflow.nodes, newNode]
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    setSelectedNodeId(uniqueId);
    triggerToast('success', `Node "${templateNode.title}" ditambahkan`);
  };

  const handleDeleteNode = (id: string) => {
    if (userRole === 'Viewer') {
      triggerToast('danger', 'Akses Terbatas!');
      return;
    }
    const newNodes = activeWorkflow.nodes.filter(n => n.id !== id);
    const newConns = activeWorkflow.connections.filter(c => c.fromId !== id && c.toId !== id);

    const newWf = {
      ...activeWorkflow,
      nodes: newNodes,
      connections: newConns
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    if (selectedNodeId === id) setSelectedNodeId(null);
    triggerToast('danger', `Node terhapus dari canvas.`);
  };

  const handleDuplicateWorkflow = () => {
    if (userRole === 'Viewer') {
      triggerToast('danger', 'Gagal memproses draf!');
      return;
    }
    const dup: AIWorkflow = {
      ...activeWorkflow,
      id: `wf-dup-${Date.now()}`,
      name: `${activeWorkflow.name} (Salinan)`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    serviceRef.current.saveWorkflow(dup);
    setWorkflows([...serviceRef.current.getWorkflows()]);
    setActiveWorkflow(dup);
    triggerToast('success', 'Workflow berhasil digandakan.');
  };

  // Node positioning sliders (or click coordinate)
  const handleMoveNodeCoordinates = (nodeId: string, axis: 'x' | 'y', value: number) => {
    const updatedNodes = activeWorkflow.nodes.map(n => {
      if (n.id === nodeId) {
        return {
          ...n,
          [axis]: value
        };
      }
      return n;
    });
    const newWf = {
      ...activeWorkflow,
      nodes: updatedNodes
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
  };

  // Drag simulation / placement on grid click
  const handleGridSelectAndPlace = (nodeId: string, x: number, y: number) => {
    handleMoveNodeCoordinates(nodeId, 'x', x);
    handleMoveNodeCoordinates(nodeId, 'y', y);
  };

  // Handle connection link creation
  const handleConnectPorts = (fromId: string, toId: string) => {
    if (userRole === 'Viewer') return;
    if (fromId === toId) {
      triggerToast('danger', 'Tidak dapat menghubungkan link ke diri sendiri!');
      return;
    }

    // Check if connection already exists
    const exists = activeWorkflow.connections.some(c => c.fromId === fromId && c.toId === toId);
    if (exists) {
      triggerToast('info', 'Koneksi link ini sudah terdaftar.');
      return;
    }

    const newConn: WorkflowConnection = {
      id: `conn-${Date.now()}`,
      fromId,
      toId
    };

    const newWf = {
      ...activeWorkflow,
      connections: [...activeWorkflow.connections, newConn]
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    triggerToast('success', 'Hubungan node berhasil tertaut.');
  };

  const handleDeleteConnection = (connId: string) => {
    const newConns = activeWorkflow.connections.filter(c => c.id !== connId);
    const newWf = {
      ...activeWorkflow,
      connections: newConns
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    triggerToast('info', 'Hubungan node dicabut.');
  };

  // Visual Canvas Controls (Zoom In, Zoom Out, Reset, Auto Arrange)
  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    if (direction === 'in') setZoom(prev => Math.min(prev + 0.1, 1.5));
    if (direction === 'out') setZoom(prev => Math.max(prev - 0.1, 0.6));
    if (direction === 'reset') {
      setZoom(1);
      setPanX(0);
      setPanY(0);
    }
  };

  const handlePan = (direction: 'left' | 'right' | 'up' | 'down') => {
    const delta = 40;
    if (direction === 'left') setPanX(prev => prev + delta);
    if (direction === 'right') setPanX(prev => prev - delta);
    if (direction === 'up') setPanY(prev => prev + delta);
    if (direction === 'down') setPanY(prev => prev - delta);
  };

  // Auto Arrange algorithm (Topological category order arranging left to right)
  const handleAutoArrange = () => {
    if (activeWorkflow.nodes.length === 0) return;

    // Arrange nodes nicely by category columns:
    // Left edge = Input, Center cols = Processing, Logic, Right edge = Output
    const orderMap: Record<NodeCategory, number> = {
      'input': 0,
      'processing': 1,
      'logic': 2,
      'output': 3
    };

    // Keep track of item counts in each category column to space vertically
    const heights: Record<NodeCategory, number> = {
      'input': 0,
      'processing': 0,
      'logic': 0,
      'output': 0
    };

    const arrangedNodes = activeWorkflow.nodes.map(n => {
      const colIndex = orderMap[n.category] || 0;
      const xOffset = 50 + colIndex * 220;
      const yOffset = 80 + heights[n.category] * 130;
      heights[n.category] += 1;

      return {
        ...n,
        x: xOffset,
        y: yOffset
      };
    });

    const newWf = {
      ...activeWorkflow,
      nodes: arrangedNodes
    };
    setActiveWorkflow(newWf);
    serviceRef.current.saveWorkflow(newWf);
    triggerToast('success', 'Rancangan susunan dirapikan otomatis!');
  };

  // Safe validation checkout
  const handleValidatePipeline = () => {
    const res = serviceRef.current.validateWorkflow(activeWorkflow);
    if (res.isValid) {
      triggerToast('success', 'Sistem Valid: Struktur topologi siap dieksekusi safely!');
    } else {
      triggerToast('danger', `Uji Gagal: Ada ${res.errors.length} error kritis.`);
    }
    return res;
  };

  // Automation Pipeline Simulator
  const handleSimulateExecution = () => {
    // Check permission parameters
    if (userRole === 'Viewer' || userRole === 'Reviewer') {
      triggerToast('danger', 'Akses Terblokir! Izin role Anda menolak pengaktifan trigger render otomatis.');
      return;
    }

    // Run topologi validation
    const valCheck = serviceRef.current.validateWorkflow(activeWorkflow);
    if (!valCheck.isValid) {
      triggerToast('danger', `Instruksi Batal: Hubungan loop atau node kosong terdeteksi.`);
      serviceRef.current.addAuditLog(
        'Adimove (Anda)',
        userRole,
        'VALIDATE_DENIED',
        activeWorkflow.name,
        'Permission_Blocked',
        `Prosedur dibatalkan: ${valCheck.errors[0]}`
      );
      loadAutomationData();
      return;
    }

    // Spawn execution
    const newExec = serviceRef.current.createExecution(activeWorkflow, isBackgroundExec);
    setExecutions([...serviceRef.current.getExecutions()]);
    setRunningExec(newExec);
    setSimNodeProgress(0);

    // Initial audit trace
    serviceRef.current.addAuditLog(
      'Adimove (Anda)',
      userRole,
      'EXECUTE_PIPELINE',
      activeWorkflow.name,
      'Executed',
      `Menjalankan pipeline terintegrasi. Model server host: Borobudur-East.`
    );
    loadAutomationData();

    // Visual nodes processing simulators (sequentially update statuses from left to right)
    const totalNodesCount = activeWorkflow.nodes.length;
    let currentNodeIndex = 0;

    const runNextNodeSimulation = () => {
      if (currentNodeIndex >= totalNodesCount) {
        // Full success path
        const ended = {
          ...newExec,
          status: 'completed' as const,
          progress: 100,
          endedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          logs: [
            ...newExec.logs,
            'Step compilation successfully merged pipeline outputs... [OK]',
            'Writing output headers & media buffers... SUCCESS.',
            'Prosedur otomasi selesai penuh.'
          ]
        };
        serviceRef.current.updateExecution(ended);
        setExecutions(serviceRef.current.getExecutions());
        setRunningExec(null);
        triggerToast('success', 'Eksekusi Workflow Sukses Penuh!');
        
        // Reset node visual statuses to successful icon in canvas
        const successNodes = activeWorkflow.nodes.map(n => ({ ...n, status: 'success' as const }));
        setActiveWorkflow({ ...activeWorkflow, nodes: successNodes });

        serviceRef.current.addAuditLog(
          'System Agent',
          'Administrator',
          'PIPELINE_RESOLVED',
          activeWorkflow.name,
          'Executed',
          'Pipeline render otomasi diselesaikan secara optimal dalam durasi 2.4 detik.'
        );
        loadAutomationData();
        return;
      }

      const activeSimNode = activeWorkflow.nodes[currentNodeIndex];
      
      // Highlight canvas node
      const updatedNodes = activeWorkflow.nodes.map((n, idx) => {
        if (idx === currentNodeIndex) return { ...n, status: 'running' as const };
        if (idx < currentNodeIndex) return { ...n, status: 'success' as const };
        return { ...n, status: 'idle' as const };
      });
      setActiveWorkflow({ ...activeWorkflow, nodes: updatedNodes });

      // Update executing progress bar
      const nodeProgressPct = Math.round(((currentNodeIndex + 0.5) / totalNodesCount) * 100);
      newExec.progress = nodeProgressPct;
      newExec.activeNodeId = activeSimNode.id;
      newExec.logs = [
        ...newExec.logs,
        `Mengeksekusi node [${activeSimNode.category.toUpperCase()}]: "${activeSimNode.title}"...`
      ];
      serviceRef.current.updateExecution(newExec);
      setExecutions(serviceRef.current.getExecutions());

      // Random failure simulation step
      const isRandomFailure = activeSimNode.type === 'logic_ifelse' && Math.random() < 0.2; // 20% on if/else for showing the queue and retry capability
      if (isRandomFailure) {
        // Trigger simulated failure state
        const failedNodes = activeWorkflow.nodes.map((n, idx) => {
          if (idx === currentNodeIndex) return { ...n, status: 'failed' as const };
          return n;
        });
        setActiveWorkflow({ ...activeWorkflow, nodes: failedNodes });

        newExec.status = 'failed';
        newExec.failedStepsCount += 1;
        newExec.logs = [
          ...newExec.logs,
          `ERROR pada node "${activeSimNode.title}": Percabangan logika mengalami error buffer overflow.`,
          'Prosedur sinkron diisolasi untuk perlindungan filesystem.'
        ];
        serviceRef.current.updateExecution(newExec);
        setExecutions(serviceRef.current.getExecutions());
        setRunningExec(null);
        triggerToast('danger', `Visual QC Check ditangguhkan (Error).`);

        serviceRef.current.addAuditLog(
          'System Agent',
          'Administrator',
          'PIPELINE_CRASH',
          activeWorkflow.name,
          'Failed',
          `Gagal merampungkan visual QC Check. Memerlukan penyesuaian parameter.`
        );
        loadAutomationData();
        return;
      }

      // Progress node simulator timeout
      setTimeout(() => {
        currentNodeIndex += 1;
        runNextNodeSimulation();
      }, 1200);
    };

    runNextNodeSimulation();
  };

  // Re-run simulator specifically on failed step
  const handleRetryExecution = (execId: string) => {
    const target = executions.find(e => e.id === execId);
    if (!target) return;

    triggerToast('info', `Menginisiasi Retry Ke-${target.retryCount + 1} untuk Alur Kerja...`);
    
    // Simulate immediate successful retry
    const fixedExec: WorkflowExecution = {
      ...target,
      status: 'completed',
      progress: 100,
      retryCount: target.retryCount + 1,
      logs: [
        ...target.logs,
        `Menjalankan Retry Ke-${target.retryCount + 1}...`,
        'Instruksi perbaikan biner diterima.',
        'Mengabaikan QC Confidence score limit lewat izin admin sandbox. [OK]',
        'Selesai!'
      ]
    };

    serviceRef.current.updateExecution(fixedExec);
    setExecutions(serviceRef.current.getExecutions());
    triggerToast('success', 'Workflow Berhasil Dipulihkan!');
    loadAutomationData();
  };

  // Export JSON Utility
  const handleExportJSON = () => {
    const dataStr2 = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeWorkflow, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr2);
    downloadAnchor.setAttribute("download", `${activeWorkflow.name.toLowerCase().replace(/\s+/g, '_')}_workflow.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    triggerToast('success', 'Workflow JSON berhasil diekspor.');
  };

  // Import JSON Parser with robust error checks
  const handleImportJSONClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportJSONFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setJsonError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        
        // Assert basic schema validity
        if (!parsed.name || !Array.isArray(parsed.nodes) || !Array.isArray(parsed.connections)) {
          throw new Error('Format file tidak valid. Dokumen kekurangan struktur mutlak (nodes/connections).');
        }

        // Ensure nodes contain valid coordinates and categories
        const sanitizedNodes = parsed.nodes.map((n: any, idx: number) => ({
          id: n.id || `node-imp-${idx}-${Date.now()}`,
          type: n.type || 'input_text',
          title: n.title || 'Untitled Node',
          category: n.category || 'processing',
          x: typeof n.x === 'number' ? n.x : 100 + idx * 50,
          y: typeof n.y === 'number' ? n.y : 100 + idx * 50,
          params: n.params || {},
          status: 'idle'
        }));

        const importedWf: AIWorkflow = {
          id: `wf-imp-${Date.now()}`,
          name: parsed.name + ' (Imported)',
          description: parsed.description || 'Alur otomasi eksternal berhasil dimuat.',
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          nodes: sanitizedNodes,
          connections: parsed.connections || [],
          triggerType: parsed.triggerType || 'manual'
        };

        serviceRef.current.saveWorkflow(importedWf);
        setWorkflows([...serviceRef.current.getWorkflows()]);
        setActiveWorkflow(importedWf);
        setSelectedNodeId(null);
        triggerToast('success', 'Berhasil mengimpor skema draf JSON!');

        serviceRef.current.addAuditLog(
          'Adimove (Anda)',
          userRole,
          'IMPORT_JSON',
          importedWf.name,
          'Validated',
          'Melakukan deserialisasi file eksternal draf JSON secara berdaulat.'
        );
        loadAutomationData();

      } catch (err: any) {
        setJsonError(err.message || 'Gagal membaca berkas.');
        triggerToast('danger', 'Kegagalan validasi parser JSON!');
      }
    };
    reader.readAsText(file);
  };

  // Helper values calculations
  const totalExecs = executions.length;
  const completedExecs = executions.filter(e => e.status === 'completed').length;
  const failedExecs = executions.filter(e => e.status === 'failed').length;
  const successRate = totalExecs > 0 ? Math.round((completedExecs / totalExecs) * 100) : 100;

  // Filtered executions history lists
  const filteredExecs = executions.filter(item => {
    const matchesSearch = item.workflowName.toLowerCase().includes(searchHistory.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchHistory.toLowerCase());
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[720px] relative overflow-hidden" id="automation-workflow-frame">
      
      {/* Toast Alert elements */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none mb-14" id="workflow-toasts">
        {alerts.map(al => (
          <div key={al.id} className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md animate-[slideIn_0.2s_ease-out] flex gap-3 pointer-events-auto ${
            al.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
            al.type === 'danger' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
            'bg-slate-900/95 border-amber-500/40 text-amber-200'
          }`}>
            <div className="shrink-0 pt-0.5">
              {al.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4" />}
            </div>
            <p className="text-[11px] font-medium leading-relaxed">{al.text}</p>
          </div>
        ))}
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImportJSONFileChange} 
        className="hidden" 
        accept=".json"
      />

      {/* HEADER SECTION */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-violet-600/10 to-transparent border border-violet-500/20 text-violet-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-mono">
                AI Workflow Automation Engine
              </h3>
              <span className="px-2 py-0.5 bg-violet-500/10 border border-violet-400/20 text-violet-400 text-[9px] font-mono font-bold rounded-full select-none">Phase 12.5</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Automated cinematic pipelines, node drag editor, multi-ratio split nodes, loop blocks, error validations, and telemetry monitoring.</p>
          </div>
        </div>

        {/* CONTROLS HUD OVERVIEW */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/40 border border-slate-900 rounded-2xl p-2 md:p-2.5">
          <div className="flex items-center gap-3 px-2">
            <span className="text-[10px] font-mono text-slate-500 font-bold uppercase select-none">Izin Aktif:</span>
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
              userRole === 'Owner' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
              userRole === 'Administrator' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
              userRole === 'Editor' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
              'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {userRole}
            </span>
          </div>

          <div className="hidden sm:block border-l border-slate-900 h-5" />

          <div className="flex items-center gap-1">
            <button
              onClick={handleValidatePipeline}
              className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-[10.5px] font-semibold rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
              title="Periksa integritas hubungan nodes"
            >
              <Shield className="w-3.5 h-3.5 text-violet-400" />
              Validasi Skema
            </button>

            <button
              onClick={handleSimulateExecution}
              disabled={!!runningExec}
              className={`px-4 py-1.5 font-bold text-[10.5px] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer ${
                runningExec 
                  ? 'bg-amber-600/10 border border-amber-500/20 text-amber-400 cursor-not-allowed' 
                  : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/10'
              }`}
            >
              {runningExec ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-slate-950" />
                  Jalankan Alur
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* QUICK TEMPLATE SELECTION STATION */}
      <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 flex flex-col gap-3">
        <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1 select-none">
          <Layers className="w-3.5 h-3.5 text-violet-400 animate-pulse" /> Satu-Klik Pilih Alur Cetakan (Template)
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {TEMPLATE_WORKFLOWS.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => handleSelectTemplate(tpl)}
              className={`p-2.5 rounded-xl text-left border cursor-pointer transition-all flex flex-col justify-between gap-1 group ${
                activeWorkflow.id === tpl.id 
                  ? 'bg-violet-950/20 border-violet-500/40 text-slate-100 ring-1 ring-violet-500/20'
                  : 'bg-slate-950/40 border-slate-900/80 text-slate-450 hover:text-slate-200 hover:border-slate-800'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold tracking-wide leading-tight line-clamp-1">{tpl.name}</span>
                <span className="text-[8px] font-mono text-slate-500 leading-tight line-clamp-1">{tpl.nodes.length} Nodes</span>
              </div>
              <span className={`text-[8.5px] font-mono font-semibold block mt-1 transition-colors ${
                activeWorkflow.id === tpl.id ? 'text-violet-400' : 'text-slate-600 group-hover:text-amber-400'
              }`}>
                Pilih &rarr;
              </span>
            </button>
          ))}
          {/* Mock secondary presets requested in story templates */}
          {[
            { id: 'm-reels', name: 'Instagram Reels Feed', desc: 'Auto resize, add tag overlay, schedule publish.' },
            { id: 'm-fbreels', name: 'Facebook Auto Reels', desc: 'Sync draf metadata, scale up render.' },
            { id: 'm-product', name: 'Product Advertisement', desc: 'Isolate artifact image overlays, compile.' },
            { id: 'm-story', name: 'Story Frame Motion', desc: 'Logic delay loop frame sequences.' }
          ].map((mock) => (
            <button
              key={mock.id}
              onClick={() => {
                const draftWf: AIWorkflow = {
                  id: mock.id,
                  name: mock.name,
                  description: mock.desc,
                  createdAt: '22-06-2026',
                  triggerType: 'manual',
                  nodes: [
                    { id: 'node-1', type: 'input_text', title: 'Product Prompt', category: 'input', x: 80, y: 150, params: { text: 'Premium cinematic mock' }, status: 'idle' },
                    { id: 'node-2', type: 'process_image_gen', title: 'AI Render Product', category: 'processing', x: 340, y: 150, params: { resolution: '1080x1080' }, status: 'idle' },
                    { id: 'node-3', type: 'output_save', title: 'Save File', category: 'output', x: 600, y: 150, params: {}, status: 'idle' }
                  ],
                  connections: [
                    { id: 'c-1', fromId: 'node-1', toId: 'node-2' },
                    { id: 'c-2', fromId: 'node-2', toId: 'node-3' }
                  ]
                };
                handleSelectTemplate(draftWf);
              }}
              className="p-2.5 rounded-xl text-left border cursor-pointer bg-slate-950/40 border-slate-900/80 text-slate-450 hover:text-slate-200 hover:border-slate-800 transition-all flex flex-col justify-between gap-1"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold tracking-wide leading-tight line-clamp-1">{mock.name}</span>
                <span className="text-[8px] font-mono text-slate-500 leading-tight">3 Nodes</span>
              </div>
              <span className="text-[8.5px] font-mono font-semibold block text-slate-600">Pilih &rarr;</span>
            </button>
          ))}
        </div>
      </div>

      {/* THREE LAYOUTS HUD METRICS PANELS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 select-none text-slate-100">
        
        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Alur Kerja Draf</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-violet-400 font-mono">{workflows.length}</span>
            <span className="text-[9px] text-slate-400">custom skema</span>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Sedang Berjalan</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-emerald-400 font-mono">
              {runningExec ? '1' : '0'}
            </span>
            <span className="text-[9px] text-slate-400">aktif node</span>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Dalam Antrean Queue</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-cyan-400 font-mono">
              {executions.filter(e => e.status === 'pending').length}
            </span>
            <span className="text-[9px] text-slate-400">menunggu</span>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Rata-rata Run</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-amber-500 font-mono">14.5s</span>
            <span className="text-[9px] text-slate-400">per pipeline</span>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Kegagalan Langkah</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-rose-500 font-mono">{failedExecs}</span>
            <span className="text-[9px] text-slate-400">terisolasi</span>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-slate-905 p-3 rounded-2xl flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase font-black">Tingkat Kesuksesan</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl font-bold text-emerald-400 font-mono">{successRate}%</span>
            <span className="text-[9px] text-slate-400">optimal</span>
          </div>
        </div>

      </div>

      {/* ACTIONS SUBBAR - INTERATIVE SAVE/DELETE & SCHEDULERS */}
      <div className="bg-slate-900/40 p-3.5 border border-slate-900 rounded-2xl flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-col gap-1 sm:max-w-md">
          <div className="flex items-center gap-1.5">
            <input 
              type="text"
              value={activeWorkflow.name}
              onChange={(e) => {
                if (userRole === 'Viewer') return;
                const newWf = { ...activeWorkflow, name: e.target.value };
                setActiveWorkflow(newWf);
                serviceRef.current.saveWorkflow(newWf);
              }}
              className="bg-slate-950 border border-slate-800 px-2 py-1 text-xs text-slate-250 font-bold rounded-lg focus:outline-none w-full max-w-[280px]"
            />
            <span className="text-[10px] font-mono text-slate-500">(Custom Nama)</span>
          </div>
          <span className="text-[11px] text-slate-500 line-clamp-1">{activeWorkflow.description}</span>
        </div>

        {/* SCHEDULER & BATCH CONFIGURATION FORM */}
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-violet-400 shrink-0" />
            <span className="text-slate-400 font-semibold">Mulai Jadwal:</span>
            <select
              value={scheduleInterval}
              onChange={(e) => {
                setScheduleInterval(e.target.value);
                triggerToast('info', `Pemicu dijadwalkan secara berkala: ${e.target.value}.`);
              }}
              className="bg-slate-950 border border-slate-800 p-1 rounded-lg text-slate-200"
            >
              <option value="manual">Manual (Klik Run)</option>
              <option value="every_hour">Setiap Jam</option>
              <option value="every_day">Harian Tengah Malam</option>
              <option value="every_week">Mingguan (Senin pagi)</option>
            </select>
          </div>

          <div className="border-l border-slate-850 h-5" />

          {/* Batch Counter Setting */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-semibold" title="Runs multiple executions consecutively for batch workflow testing">Batch Antrean:</span>
            <select
              value={batchRunsCount}
              onChange={(e) => {
                const val = Number(e.target.value);
                setBatchRunsCount(val);
                triggerToast('info', `Mode Batch diubah ke ${val} antrean.`);
              }}
              className="bg-slate-950 border border-slate-800 p-1 rounded-lg text-slate-200"
            >
              <option value={1}>Single Run (1)</option>
              <option value={5}>Batch Pro (5)</option>
              <option value={10}>Batch Super (10)</option>
            </select>
          </div>

          <div className="border-l border-slate-850 h-5" />

          {/* Background Run selector */}
          <label className="flex items-center gap-1.5 cursor-pointer select-none text-slate-450 hover:text-white">
            <input 
              type="checkbox"
              checked={isBackgroundExec}
              onChange={(e) => {
                setIsBackgroundExec(e.target.checked);
                triggerToast('info', e.target.checked 
                  ? 'Mode latar belakang AKTIF (Logs akan terus terupdate dalam sunyi).' 
                  : 'Mode interaktif normal.'
                );
              }}
              className="rounded bg-slate-950 border-slate-800 text-violet-500 focus:ring-0"
            />
            <span>Jalankan di Background</span>
          </label>

        </div>
      </div>

      {/* CORE WORKFLOW AREA (GRID SPAN) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* COLUMN LEFT (COLSPAN 3) - AVAILABLE NODES PALETTE / SELECTOR */}
        <div className="lg:col-span-3 bg-slate-900/50 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-4">
          <div className="border-b border-slate-850 pb-2.5 select-none">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Katalog Node Modular
            </h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Pilih kategori dan tap untuk memasukkan node ke kanvas.</p>
          </div>

          {/* Category Tabs inside Palette */}
          <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl select-none">
            {(['input', 'processing', 'logic', 'output'] as NodeCategory[]).map(cat => (
              <button
                key={cat}
                onClick={() => setNodePaletteCategory(cat)}
                className={`flex-1 py-1 text-[9.5px] font-mono leading-tight font-bold rounded-lg cursor-pointer capitalize transition-all ${
                  nodePaletteCategory === cat 
                    ? 'bg-slate-900 text-violet-400 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto pr-1">
            {AVAILABLE_NODES_CATALOG
              .filter(n => n.category === nodePaletteCategory)
              .map(node => {
                const styling = getNodeColorTheme(node.category);
                return (
                  <button
                    key={node.type}
                    onClick={() => handleAddNodeToCanvas(node.type)}
                    className={`text-left p-3 rounded-xl border ${styling.border} ${styling.bg} hover:scale-[1.01] transition-all cursor-pointer group flex flex-col gap-1`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`text-[11px] font-bold ${styling.text} flex items-center gap-1.5`}>
                        {node.category === 'input' && <Sparkles className="w-3.5 h-3.5" />}
                        {node.category === 'processing' && <Video className="w-3.5 h-3.5" />}
                        {node.category === 'logic' && <Clock className="w-3.5 h-3.5" />}
                        {node.category === 'output' && <Download className="w-3.5 h-3.5" />}
                        {node.title}
                      </span>
                      <span className={`text-[8px] font-mono px-1 py-0.2 rounded border ${styling.badge}`}>
                        + Tambah
                      </span>
                    </div>
                    <p className="text-[9.5px] text-slate-400 group-hover:text-slate-350 leading-relaxed">
                      {node.description}
                    </p>
                  </button>
                );
              })}
          </div>

          {/* Active Canvas Settings Details */}
          <div className="border-t border-slate-850 pt-3 select-none text-[10.5px] flex flex-col gap-2">
            <span className="text-slate-500 font-mono text-[9px] uppercase font-bold">Informasi Canvas</span>
            
            <div className="flex items-center justify-between text-slate-400">
              <span>Zoom Scale:</span>
              <span className="font-mono text-violet-400">{Math.round(zoom * 100)}%</span>
            </div>

            <div className="flex items-center justify-between text-slate-400">
              <span>Sumbu Offset:</span>
              <span className="font-mono text-slate-300">({panX}px, {panY}px)</span>
            </div>

            <label className="flex items-center gap-1.5 cursor-pointer text-slate-450 hover:text-slate-300">
              <input 
                type="checkbox"
                checked={autoRunOnEdit}
                onChange={(e) => setAutoRunOnEdit(e.target.checked)}
                className="rounded bg-slate-950 border-slate-800 text-violet-500 focus:ring-0"
              />
              <span>Trigger render otomatis saat diedit</span>
            </label>
          </div>

        </div>

        {/* COLUMN CENTER (COLSPAN 6) - THE VISUAL WORKFLOW CANVAS */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          
          {/* CANVAS MENU BAR */}
          <div className="flex items-center justify-between bg-slate-900/60 p-2.5 border border-slate-900 rounded-2xl select-none">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleZoom('in')}
                className="p-1 px-2.5 bg-slate-950 border border-slate-850 rounded-xl hover:bg-slate-900 text-slate-300 cursor-pointer text-xs"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleZoom('out')}
                className="p-1 px-2.5 bg-slate-950 border border-slate-850 rounded-xl hover:bg-slate-900 text-slate-300 cursor-pointer text-xs"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleZoom('reset')}
                className="p-1 px-2.5 bg-slate-950 border border-slate-850 rounded-xl hover:bg-slate-900 text-slate-300 cursor-pointer text-xs text-[10px] font-mono"
                title="Reset Workspace"
              >
                Reset ({Math.round(zoom * 100)}%)
              </button>
            </div>

            {/* Panning Speed Dials */}
            <div className="flex items-center gap-1 px-2">
              <span className="text-[8px] font-mono text-slate-500 uppercase mr-1">Pan:</span>
              <button onClick={() => handlePan('left')} className="p-1 bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-850 rounded" title="Pan Kiri">&larr;</button>
              <button onClick={() => handlePan('up')} className="p-1 bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-850 rounded" title="Pan Atas">&uarr;</button>
              <button onClick={() => handlePan('down')} className="p-1 bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-850 rounded" title="Pan Bawah">&darr;</button>
              <button onClick={() => handlePan('right')} className="p-1 bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-850 rounded" title="Pan Kanan">&rarr;</button>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleAutoArrange}
                className="p-1 px-2.5 bg-violet-950/20 border border-violet-500/20 rounded-xl hover:bg-violet-950/30 text-violet-300 text-[10.5px] font-semibold cursor-pointer"
                title="Luruskan susunan nodus otomatis"
              >
                Auto Arrange
              </button>
            </div>
          </div>

          {/* THE SVG / GRAPHICS WORKBENCH BOX */}
          <div 
            onClick={handleCanvasClick}
            className="w-full h-[450px] bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] bg-slate-950 border-2 border-slate-900 rounded-3xl relative overflow-hidden focus:outline-none cursor-crosshair shadow-inner"
            style={{ contentVisibility: 'auto' }}
            id="builder-work-grid"
          >
            {/* CANVAS WRAPPER WITH TRANSLATION OFFSET MATRIX */}
            <div 
              className="absolute inset-0 origin-top-left transition-all duration-100 ease-out" 
              style={{
                transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`
              }}
            >
              
              {/* STATIC AND DYNAMIC SVG LINES (drawn behind node cards) */}
              <svg className="absolute inset-0 w-[5000px] h-[5000px] pointer-events-none z-0">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#8b5cf6" />
                  </marker>
                </defs>

                {/* Draw saved node linkages */}
                {activeWorkflow.connections.map(conn => {
                  const fromNode = activeWorkflow.nodes.find(n => n.id === conn.fromId);
                  const toNode = activeWorkflow.nodes.find(n => n.id === conn.toId);
                  if (!fromNode || !toNode) return null;

                  // Compute absolute output/input anchors
                  const startX = fromNode.x + 190; // right of first block (approx card width)
                  const startY = fromNode.y + 45;  // center of card height (approx 90px height)
                  
                  const endX = toNode.x;           // left of target block
                  const endY = toNode.y + 45;      // center of card height

                  // Draw elegant cubic bezier curves
                  const dx = Math.abs(endX - startX) * 0.4;
                  const dPath = `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;

                  return (
                    <g key={conn.id}>
                      <path 
                        d={dPath} 
                        fill="none" 
                        stroke="#8b5cf6" 
                        strokeWidth="2.5" 
                        markerEnd="url(#arrow)"
                        className="opacity-75"
                      />
                      {/* Interactive click-to-delete indicator bubble on connection line */}
                      <circle 
                        cx={(startX + endX) / 2} 
                        cy={(startY + endY) / 2} 
                        r="7" 
                        fill="#f43f5e" 
                        className="cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteConnection(conn.id);
                        }}
                      />
                    </g>
                  );
                })}

                {/* Dynamic drag connector placeholder visual */}
                {activeSourceNodeId && (
                  (() => {
                    const src = activeWorkflow.nodes.find(n => n.id === activeSourceNodeId);
                    if (!src) return null;
                    const sX = src.x + 190;
                    const sY = src.y + 45;
                    return (
                      <line 
                        x1={sX} 
                        y1={sY} 
                        x2={sX + 80} 
                        y2={sY} 
                        stroke="#fbbf24" 
                        strokeWidth="2.0" 
                        strokeDasharray="4,4" 
                        className="animate-pulse"
                      />
                    );
                  })()
                )}
              </svg>

              {/* RENDER THE INTERACTION CARDS (NODES) */}
              {activeWorkflow.nodes.map(node => {
                const colors = getNodeColorTheme(node.category);
                const isSelected = selectedNodeId === node.id;
                const isConnectionSource = activeSourceNodeId === node.id;

                return (
                  <div
                    key={node.id}
                    className={`absolute w-[190px] rounded-2xl border-2 p-3 flex flex-col justify-between gap-1 select-none z-10 transition-shadow ${colors.bg} ${colors.border} ${colors.glow} ${
                      isSelected ? 'ring-2 ring-violet-500' : ''
                    }`}
                    style={{
                      left: `${node.x}px`,
                      top: `${node.y}px`
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedNodeId(node.id);
                    }}
                  >
                    
                    {/* Header bar and status icon */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-1 w-full">
                      <span className={`text-[10px] font-mono font-bold truncate ${colors.text}`}>
                        {node.title}
                      </span>

                      {/* Execution feedback logic icon preview */}
                      {node.status === 'running' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" title="Executing step..." />
                      )}
                      {node.status === 'success' && (
                        <Check className="w-3 h-3 text-emerald-400" title="Success!" />
                      )}
                      {node.status === 'failed' && (
                        <AlertTriangle className="w-3 h-3 text-rose-500 animate-bounce" title="Error step!" />
                      )}
                      {node.status === 'idle' && (
                        <div className="w-2 h-2 rounded-full bg-slate-700" title="Idle" />
                      )}
                    </div>

                    {/* Small preview descriptions or parameter details */}
                    <div className="text-[10px] text-slate-350 tracking-wide line-clamp-2 leading-relaxed min-h-[35px] mt-1 pl-1">
                      {node.type.startsWith('input') && (
                        <span className="text-slate-500 font-mono text-[9px]">Text prompt: "{node.params.text || node.params.value || node.params.filename || 'Source File'}"</span>
                      )}
                      {node.type.includes('process') && (
                        <span className="text-blue-300/80 font-mono text-[9.5px]">{node.params.engine || node.params.multiplier || node.params.voiceType || 'Rendering...'}</span>
                      )}
                      {node.type.includes('logic') && (
                        <span className="text-purple-300/80 font-mono text-[9.5px]">{node.params.condition || `${node.params.waitSeconds} seconds`}</span>
                      )}
                      {node.type.includes('output') && (
                        <span className="text-amber-300/80 font-mono text-[9.5px]">{node.params.format || 'Save total project'}</span>
                      )}
                    </div>

                    {/* Interactive port anchors on node cards */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-1.5 mt-2 select-none w-full">
                      
                      {/* Input Port Anchor Link */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (activeSourceNodeId) {
                            handleConnectPorts(activeSourceNodeId, node.id);
                            setActiveSourceNodeId(null);
                          } else {
                            triggerToast('info', 'Pilih Node Output terlebih dahulu untuk menautkan koneksi!');
                          }
                        }}
                        className="py-0.5 px-2 bg-slate-900 hover:bg-slate-800 text-slate-400 text-[8.5px] font-mono font-black border border-slate-800 rounded-lg cursor-pointer"
                        title="Klik disini untuk menyambung dari output node lain"
                      >
                        [IN]
                      </button>

                      {/* Delete action card */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNode(node.id);
                        }}
                        className="p-1 hover:bg-rose-500/15 text-slate-500 hover:text-rose-400 rounded-lg cursor-pointer"
                        title="Hapus node"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Output Port Anchor Link */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isConnectionSource) {
                            setActiveSourceNodeId(null);
                          } else {
                            setActiveSourceNodeId(node.id);
                            triggerToast('info', `Pilih anchor [IN] pada node target untuk menautkan.`);
                          }
                        }}
                        className={`py-0.5 px-2 text-[8.5px] font-mono font-black border rounded-lg cursor-pointer ${
                          isConnectionSource 
                            ? 'bg-amber-400 text-slate-950 border-amber-300' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                        }`}
                        title="Klik untuk menarik link output node"
                      >
                        [OUT]
                      </button>

                    </div>

                  </div>
                );
              })}

              {/* RENDER MINI COORDINATES MATRIX OF SETTINGS IN FLOATING PANELS */}
              {activeWorkflow.nodes.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-3 select-none text-slate-500 p-8 h-full">
                  <Maximize2 className="w-10 h-10 text-slate-755 animate-bounce" />
                  <p className="text-xs font-semibold max-w-xs">Kanvas Automation kosong. Silakan muat cetakan (template) di atas atau pilih node modular di sebelah kiri.</p>
                </div>
              )}

            </div>

            {/* INTEGRATED MINI MAP (thumbnail viewport overlay inside bottom right of canvas) */}
            <div className="absolute bottom-4 right-4 z-20 w-[110px] h-[75px] bg-slate-950/90 border border-slate-900 p-1.5 rounded-2xl flex flex-col justify-between hidden md:flex select-none pointer-events-none">
              <span className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest font-bold">Mini Map (10% Scale)</span>
              
              {/* Scaled-down boxes mapping */}
              <div className="relative w-full h-[45px] bg-slate-950 border border-slate-905 overflow-hidden rounded-lg">
                <div className="absolute top-1 left-1.5 right-1.5 bottom-1 border border-violet-500/20 rounded z-0" />
                {activeWorkflow.nodes.map(node => (
                  <span 
                    key={node.id} 
                    className="absolute w-[18px] h-[8px] bg-violet-500/40 rounded-[2px]"
                    style={{
                      left: `${(node.x / 1400) * 100}%`,
                      top: `${(node.y / 800) * 100}%`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Active connecting label overlay */}
            {activeSourceNodeId && (
              <div className="absolute bottom-4 left-4 z-20 bg-amber-500 text-slate-950 px-3 py-1 font-mono text-[9px] font-black uppercase rounded-full blinking select-none">
                Link Menarik Mode Aktif!
              </div>
            )}

          </div>

          {/* DRAG-AND-POSITION ACCESSIBILITY SLIDERS PANEL */}
          {selectedNodeId && (
            (() => {
              const node = activeWorkflow.nodes.find(n => n.id === selectedNodeId);
              if (!node) return null;
              return (
                <div className="bg-slate-900/40 border border-slate-900 p-3.5 rounded-2xl flex flex-col gap-3.5 select-none animate-[fadeIn_0.15s_ease-out]">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400">Position Controller: {node.title}</span>
                    <button onClick={() => setSelectedNodeId(null)} className="text-[10px] uppercase font-mono text-slate-500 hover:text-white">&times; Tutup</button>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {/* Sumbu X slider */}
                    <div className="flex items-center gap-3">
                      <span className="text-[9.5px] font-mono text-slate-500 w-16 uppercase font-bold">Koordinat X:</span>
                      <input 
                        type="range" 
                        min={10} 
                        max={1200} 
                        value={node.x}
                        onChange={(e) => handleMoveNodeCoordinates(node.id, 'x', Number(e.target.value))}
                        className="flex-1 accent-violet-500"
                      />
                      <span className="text-[10px] font-mono font-bold text-violet-400 w-10 text-right">{node.x}px</span>
                    </div>

                    {/* Sumbu Y slider */}
                    <div className="flex items-center gap-3">
                      <span className="text-[9.5px] font-mono text-slate-500 w-16 uppercase font-bold">Koordinat Y:</span>
                      <input 
                        type="range" 
                        min={10} 
                        max={800} 
                        value={node.y}
                        onChange={(e) => handleMoveNodeCoordinates(node.id, 'y', Number(e.target.value))}
                        className="flex-1 accent-violet-500"
                      />
                      <span className="text-[10px] font-mono font-bold text-violet-400 w-10 text-right">{node.y}px</span>
                    </div>
                  </div>
                </div>
              );
            })()
          )}

        </div>

        {/* COLUMN RIGHT (COLSPAN 3) - CURRENT NODE PROPERTY EDITOR */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          
          {/* PROPERTIES PANEL BAR */}
          <div className="bg-slate-900/50 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-4">
            <div className="border-b border-slate-850 pb-2.5 select-none">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Settings className="w-4 h-4 text-violet-400" /> Pengatur Parameter Node
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Edit konfigurasi spesifik dari node yang dipilih.</p>
            </div>

            {selectedNodeId ? (
              (() => {
                const node = activeWorkflow.nodes.find(n => n.id === selectedNodeId);
                if (!node) return <p className="text-xs text-slate-500 italic">Gagal memuat properti.</p>;

                // Categories color tag
                const col = getNodeColorTheme(node.category);

                return (
                  <div className="flex flex-col gap-4 animate-[fadeIn_0.15s_ease-out]">
                    
                    {/* Badge details overview */}
                    <div className="bg-slate-950 p-3 rounded-2xl border border-slate-900 flex justify-between gap-2.5">
                      <div className="truncate">
                        <span className={`text-[9px] font-mono font-bold uppercase rounded border p-0.5 px-1.5 block w-fit ${col.badge}`}>
                          Category: {node.category}
                        </span>
                        <h5 className="text-[11.5px] font-bold text-slate-100 truncate mt-1.5">{node.title}</h5>
                      </div>

                      <button
                        onClick={() => handleDeleteNode(node.id)}
                        className="p-1.5 hover:bg-rose-500/15 text-slate-500 hover:text-rose-400 rounded-lg shrink-0 h-fit"
                        title="Delete this entire element"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Parameters Customization */}
                    <div className="flex flex-col gap-3 select-none text-[10.5px]">
                      <span className="text-slate-500 font-mono text-[9px] uppercase font-bold border-b border-slate-900 pb-1">Spesifik Form</span>

                      {/* Display inputs dynamically depending on types */}
                      {node.type === 'input_text' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Naskah Prompt Script:</label>
                          <textarea
                            value={node.params.text || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'text', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full min-h-[90px] text-slate-200"
                          />
                        </div>
                      )}

                      {node.type === 'input_image' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Nama File Image:</label>
                          <input
                            type="text"
                            value={node.params.filename || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'filename', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          />
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px] mt-1">Bobot Referensi (0.1 - 1.0):</label>
                          <input
                            type="number"
                            step="0.1"
                            min="0.1"
                            max="1.0"
                            value={node.params.refStrength || 0.8}
                            onChange={(e) => handleNodeParamChange(node.id, 'refStrength', Number(e.target.value))}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          />
                        </div>
                      )}

                      {node.type === 'process_image_gen' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Pilihan Model AI:</label>
                          <select
                            value={node.params.engine || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'engine', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200 cursor-pointer"
                          >
                            <option value="Midjourney v6.5 Pro">Midjourney v6.5 Pro</option>
                            <option value="Flux.1 Pro UHD">Flux.1 Pro UHD</option>
                            <option value="Stable Diffusion 3.5 Heavy">Stable Diffusion 3.5 Heavy</option>
                          </select>
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px] mt-1">Langkah Denoiser (Steps):</label>
                          <input
                            type="range"
                            min="20"
                            max="100"
                            value={node.params.steps || 40}
                            onChange={(e) => handleNodeParamChange(node.id, 'steps', Number(e.target.value))}
                            className="accent-violet-500 mt-1"
                          />
                          <span className="text-[9.5px] font-mono text-slate-400 text-right">Progress: {node.params.steps || 40} steps</span>
                        </div>
                      )}

                      {node.type === 'process_video_gen' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Sora Engine Level:</label>
                          <select
                            value={node.params.engine || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'engine', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          >
                            <option value="Sora 2.0 Ultra">Sora 2.0 Ultra (Slow)</option>
                            <option value="Nusantara Luma Core">Nusantara Luma Core (Fast)</option>
                            <option value="Runway Gen-3 Alpha">Runway Gen-3 Alpha</option>
                          </select>
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px] mt-1">Gaya Sinematik:</label>
                          <input
                            type="text"
                            value={node.params.style || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'style', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          />
                        </div>
                      )}

                      {node.type === 'logic_ifelse' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Kriteria QC Score:</label>
                          <select
                            value={node.params.condition || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'condition', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          >
                            <option value="Confidence Score > 80%">Confidence Score &gt; 80%</option>
                            <option value="Confidence Score > 90%">Confidence Score &gt; 90%</option>
                            <option value="Resolusi Sesuai (1080p)">Resolusi Sesuai (1080p)</option>
                          </select>
                        </div>
                      )}

                      {node.type === 'output_publish' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px]">Tujuan Publikasi Utama:</label>
                          <select
                            value={node.params.target || ''}
                            onChange={(e) => handleNodeParamChange(node.id, 'target', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          >
                            <option value="YouTube Shorts">YouTube Shorts Feed</option>
                            <option value="Tiktok API Integration">Tiktok API Integration</option>
                            <option value="Nusantara Vision Gallery Core">Nusantara Hub</option>
                          </select>
                          <label className="text-slate-400 font-semibold font-mono text-[9.5px] mt-1">Jenis Privasi:</label>
                          <select
                            value={node.params.privacy || 'Public'}
                            onChange={(e) => handleNodeParamChange(node.id, 'privacy', e.target.value)}
                            className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                          >
                            <option value="Public">Publik (Live)</option>
                            <option value="Draft">Simpan Sebagai Draf</option>
                            <option value="Private">Pribadi</option>
                          </select>
                        </div>
                      )}

                      {/* Default placeholder for other nodes parameter */}
                      {!['input_text', 'input_image', 'process_image_gen', 'process_video_gen', 'logic_ifelse', 'output_publish'].includes(node.type) && (
                        <div className="flex flex-col gap-2">
                          {Object.keys(node.params).map(key => (
                            <div key={key} className="flex flex-col gap-1.5 mt-1">
                              <label className="text-slate-400 font-semibold font-mono text-[9.5px] capitalize">{key.replace(/([A-Z])/g, ' $1')}:</label>
                              <input
                                type={typeof node.params[key] === 'number' ? 'number' : 'text'}
                                value={node.params[key]}
                                onChange={(e) => handleNodeParamChange(node.id, key, typeof node.params[key] === 'number' ? Number(e.target.value) : e.target.value)}
                                className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl focus:outline-none w-full text-slate-200"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-6 text-slate-500 select-none">
                <Sliders className="w-8 h-8 text-slate-705 mb-2" />
                <p className="text-[11px] leading-relaxed">Belum ada node yang dipilih. Silakan klik salah satu kartu draf node di kanvas visual untuk mengedit parameter internalnya.</p>
              </div>
            )}

            {/* Canvas file IO options */}
            <div className="border-t border-slate-850 pt-3 flex flex-col gap-2.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Impor / Ekspor Alur</span>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleExportJSON}
                  className="p-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-xl text-slate-300 text-[10px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Unduh draf topologi format JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  JSON Ekspor
                </button>
                <button
                  onClick={handleImportJSONClick}
                  className="p-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-xl text-slate-300 text-[10px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Unggah berkas JSON eksternal"
                >
                  <Upload className="w-3.5 h-3.5" />
                  JSON Impor
                </button>
              </div>

              {jsonError && (
                <div className="p-2 bg-rose-950/40 border border-rose-500/20 text-rose-300 text-[9.5px] rounded-xl flex items-start gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 pt-0.5" />
                  <p>{jsonError}</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* FOOTER AREA - MONITORING REALTIME HISTORY QUEUE & SECURITY AUDIT LOGS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 border-t border-slate-900 pt-6">
        
        {/* COLUMN LEFT (COLSPAN 6) - ACTIVE & PAST EXECUTIONS PIPELINE HISTORY */}
        <div className="xl:col-span-6 bg-slate-900/40 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850 pb-2.5 select-none">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400" /> Antrean & Riwayat Eksekusi
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Pantau logs sinkronisasi background worker secara live.</p>
            </div>

            {/* Filter buttons and search */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2 top-2.5" />
                <input 
                  type="text"
                  placeholder="Cari alur..."
                  value={searchHistory}
                  onChange={(e) => setSearchHistory(e.target.value)}
                  className="bg-slate-950 border border-slate-850 pl-7 pr-2 py-1 text-[11px] rounded-xl focus:outline-none w-[110px]"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-slate-950 border border-slate-850 p-1 text-[10.5px] rounded-lg text-slate-300"
              >
                <option value="all">Semua</option>
                <option value="completed">Sukses</option>
                <option value="failed">Gagal</option>
                <option value="pending">Menunggu</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 max-h-[350px] overflow-y-auto pr-1">
            {filteredExecs.map(exec => (
              <div key={exec.id} className="bg-slate-950/65 border border-slate-900 rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-250 truncate">{exec.workflowName}</span>
                    <span className="text-[8px] font-mono text-slate-500">ID: {exec.id.substring(5)}</span>
                  </div>

                  {/* Status indicator badge */}
                  <span className={`text-[8.5px] font-mono font-black p-0.5 px-2 rounded-full ${
                    exec.status === 'completed' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' :
                    exec.status === 'failed' ? 'bg-rose-500/10 border border-rose-500/20 text-rose-400' :
                    'bg-amber-500/10 border border-amber-500/20 text-amber-400 animate-pulse'
                  }`}>
                    {exec.status.toUpperCase()}
                  </span>
                </div>

                {/* Subheading stats */}
                <div className="grid grid-cols-4 gap-2 text-[9px] font-mono text-slate-500 select-none border-b border-slate-905 pb-1.5">
                  <div>Mulai: {exec.startedAt.substring(11)}</div>
                  <div>Progress: {exec.progress}%</div>
                  <div>Retry: {exec.retryCount}</div>
                  <div>Langkah Gagal: {exec.failedStepsCount}</div>
                </div>

                {/* Exec logs scrolling panel */}
                <div className="bg-slate-950/90 border border-slate-905 p-2 px-3 rounded-xl max-h-[80px] overflow-y-auto font-mono text-[9px] text-slate-400 flex flex-col gap-1">
                  {exec.logs.map((log, lIdx) => (
                    <div key={lIdx} className="leading-relaxed whitespace-pre-wrap break-all border-l border-violet-500/30 pl-1.5">
                      {log}
                    </div>
                  ))}
                </div>

                {/* Individual Retry button interface */}
                {exec.status === 'failed' && (
                  <div className="flex justify-end select-none">
                    <button
                      onClick={() => handleRetryExecution(exec.id)}
                      className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold text-[10px] rounded-lg flex items-center gap-1 hover:bg-amber-450 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Retry Failed Steps (Visual Admin)
                    </button>
                  </div>
                )}
              </div>
            ))}
            {filteredExecs.length === 0 && (
              <p className="text-xs text-slate-500 italic select-none text-center py-6">Belum ada catatan riwayat eksekusi.</p>
            )}
          </div>
        </div>

        {/* COLUMN RIGHT (COLSPAN 6) - SECURITY AUDIT LOGS tabular frame */}
        <div className="xl:col-span-6 bg-slate-900/40 border border-slate-900 rounded-2.5xl p-4 md:p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-850 pb-2.5 select-none">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-purple-400" /> Log Audit Keamanan & Sandbox Tracker
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Sandi riwayat pengawasan keamanan otentikasi hak akses regional.</p>
            </div>

            <button
              onClick={() => {
                serviceRef.current.clearAudits();
                loadAutomationData();
                triggerToast('info', 'Logs audit dibersihkan.');
              }}
              className="text-[9px] font-mono text-slate-500 hover:text-white"
            >
              Kosongkan logs
            </button>
          </div>

          <div className="flex flex-col gap-2 max-h-[350px] overflow-y-auto pr-1 text-[11px]">
            {auditLogs.map(aud => (
              <div key={aud.id} className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <div className="p-1 bg-slate-900 border border-slate-800 rounded h-fit shrink-0 select-none">
                    <Lock className="w-3.5 h-3.5 text-purple-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-200">{aud.user}</span>
                      <span className="text-[8px] font-mono font-bold bg-slate-900 text-slate-450 border border-slate-850 p-0.2 px-1 rounded">{aud.role}</span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-violet-400 block mt-0.5">{aud.action} &rarr; {aud.workflowName}</span>
                    <p className="text-[10px] text-slate-400 mt-1 pl-1 leading-relaxed border-l-2 border-slate-850">{aud.details}</p>
                  </div>
                </div>

                <div className="text-right shrink-0 select-none">
                  <span className={`text-[8.5px] font-mono font-black rounded block ${
                    aud.status === 'Executed' || aud.status === 'Validated' ? 'text-emerald-400' : 'text-rose-400 animate-pulse'
                  }`}>
                    {aud.status}
                  </span>
                  <span className="text-[8px] font-mono text-slate-600 block mt-1">{aud.timestamp.substring(11)}s</span>
                </div>
              </div>
            ))}
            {auditLogs.length === 0 && (
              <p className="text-xs text-slate-500 italic text-center py-6 select-none">Tidak ada log pengawasan terekam.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
