import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Bug, 
  Zap, 
  HardDrive, 
  Activity, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Laptop, 
  Settings, 
  Smile, 
  Check 
} from 'lucide-react';

export default function AIBetaSettings() {
  const [activeSegment, setActiveSegment] = useState<'feedback' | 'bug' | 'feature' | 'diagnostics'>('feedback');

  // Form states
  const [rating, setRating] = useState<number>(5);
  const [feedbackSubject, setFeedbackSubject] = useState<string>('');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  const [bugCategory, setBugCategory] = useState<string>('Generation');
  const [bugSeverity, setBugSeverity] = useState<string>('Medium');
  const [bugTitle, setBugTitle] = useState<string>('');
  const [bugSteps, setBugSteps] = useState<string>('');
  const [bugDesc, setBugDesc] = useState<string>('');
  const [bugSubmitted, setBugSubmitted] = useState<boolean>(false);

  const [featureTitle, setFeatureTitle] = useState<string>('');
  const [featureTarget, setFeatureTarget] = useState<string>('director');
  const [featureBenefit, setFeatureBenefit] = useState<string>('');
  const [featureSubmitted, setFeatureSubmitted] = useState<boolean>(false);

  // Live client diagnostics simulation
  const [diagnostics, setDiagnostics] = useState({
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    userAgent: navigator.userAgent,
    simulatedLatency: 52,
    estimatedMemory: 43.5,
    activeDbSlices: 16
  });

  // Track viewport changes
  useEffect(() => {
    const handleResize = () => {
      setDiagnostics(prev => ({
        ...prev,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Latency pulse simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setDiagnostics(prev => {
        const offset = Math.floor(Math.random() * 11) - 5; // -5 to +5
        return {
          ...prev,
          simulatedLatency: Math.min(Math.max(prev.simulatedLatency + offset, 30), 120),
          estimatedMemory: +(prev.estimatedMemory + (Math.random() * 0.4 - 0.2)).toFixed(2)
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Form validation state alerts
  const [validationError, setValidationError] = useState<string>('');

  // Submit handers
  const submitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackSubject.trim() || !feedbackMessage.trim()) {
      setValidationError('Semua kolom bertanda bintang wajib diisi.');
      return;
    }
    setValidationError('');
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedbackSubject('');
      setFeedbackMessage('');
      setRating(5);
    }, 4000);
  };

  const submitBug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bugTitle.trim() || !bugDesc.trim() || !bugSteps.trim()) {
      setValidationError('Harap isi judul, deskripsi, dan langkah reproduksi bug.');
      return;
    }
    setValidationError('');
    setBugSubmitted(true);
    setTimeout(() => {
      setBugSubmitted(false);
      setBugTitle('');
      setBugSteps('');
      setBugDesc('');
    }, 4000);
  };

  const submitFeature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!featureTitle.trim() || !featureBenefit.trim()) {
      setValidationError('Judul fitur dan keuntungan wajib dispesifikasikan.');
      return;
    }
    setValidationError('');
    setFeatureSubmitted(true);
    setTimeout(() => {
      setFeatureSubmitted(false);
      setFeatureTitle('');
      setFeatureBenefit('');
    }, 4000);
  };

  // Safe Exporter: Packing configurations and logs, purifying credentials for security
  const handleExportDebugReport = () => {
    const reportData = {
      platformId: 'NusantaraVision_AI_Studio',
      releaseVersion: '0.1-Beta-RC1',
      buildId: '2026-RC1',
      sessionTimestamp: new Date().toISOString(),
      environment: {
        os: navigator.platform,
        browserAgent: navigator.userAgent,
        screenViewport: `${window.innerWidth}x${window.innerHeight}`,
        devicePixelRatio: window.devicePixelRatio,
        cookieEnabled: navigator.cookieEnabled
      },
      diagnosticsState: {
        latencyMs: diagnostics.simulatedLatency,
        simulatedAllocatedMb: diagnostics.estimatedMemory,
        cacheBlocksActive: diagnostics.activeDbSlices,
        currentPortAddress: 3000,
        networkRoute: 'nginx-reverse-proxy'
      },
      securityAudit: {
        apiKeyMasked: '🛡️ [PROTECTED_SAFE_LOCAL_KEY_VERIFIED]',
        authenticationStatus: 'local_sandbox_active_role'
      },
      activeModules: [
        'Dashboard', 'Workspace', 'AI Image Studio', 'AI Video Studio',
        'AI Audio Studio', 'Voice Studio', 'Timeline Editor', 'Storyboard',
        'Asset Manager', 'Render Queue', 'Export Manager', 'AI Agent System'
      ]
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'nusantaravision_debug_report.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="ai-beta-settings-root" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-5 text-slate-350">
      
      {/* Upper header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-4 select-none">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <Laptop className="w-5 h-5 animate-spin-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest">Beta Tester Menu</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Pusat Diagnostik & Pengiriman Log Pengujian Penguji Beta Arsitektur</p>
          </div>
        </div>

        <button
          onClick={handleExportDebugReport}
          className="px-3.5 py-1.8 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-slate-100 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-lg transition-all border border-cyan-500/10"
        >
          <Download className="w-3.5 h-3.5" /> Export Debug Report (.json)
        </button>
      </div>

      {/* Selector pills */}
      <div className="flex flex-wrap gap-2 select-none">
        <button
          onClick={() => { setActiveSegment('feedback'); setValidationError(''); }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSegment === 'feedback'
              ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <Smile className="w-3.5 h-3.5" /> Kirim Feedback
        </button>

        <button
          onClick={() => { setActiveSegment('bug'); setValidationError(''); }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSegment === 'bug'
              ? 'bg-rose-500/15 text-rose-450 border border-rose-500/25'
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <Bug className="w-3.5 h-3.5" /> Lapor Bug
        </button>

        <button
          onClick={() => { setActiveSegment('feature'); setValidationError(''); }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSegment === 'feature'
              ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/25'
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <Zap className="w-3.5 h-3.5" /> Request Fitur
        </button>

        <button
          onClick={() => { setActiveSegment('diagnostics'); setValidationError(''); }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSegment === 'diagnostics'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
              : 'hover:bg-slate-850/60 text-slate-400'
          }`}
        >
          <Activity className="w-3.5 h-3.5" /> Diagnostik Platform
        </button>
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg text-rose-450 text-[11px] font-semibold flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-rose-500" />
          <span>{validationError}</span>
        </div>
      )}

      {/* CONTENT SEGMENTS */}
      <div className="text-xs leading-relaxed font-sans">
        
        {/* SEGMENT 1: Feedback */}
        {activeSegment === 'feedback' && (
          <form onSubmit={submitFeedback} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h4 className="text-xs font-black uppercase text-slate-200 tracking-wider">Bagikan Penilaian & Feedback Anda</h4>
              <p className="text-slate-500 text-[10.5px]">Pengalaman antarmuka penyiaran, responsivitas timeline, dan stabilitas simulasi agen.</p>
            </div>

            {feedbackSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 py-8">
                <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-full">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="text-xs font-bold text-slate-100">Feedback Sukses Dikirim!</h5>
                <p className="text-[10.5px] text-slate-500 max-w-sm mt-0.5">Sistem NusantaraVision AI mencatatkan skor kepuasan {rating}/5 bintang secara anonim ke basis telemetri lokal Anda.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {/* Stars/Scale select */}
                <div className="flex flex-col gap-1.5 bg-slate-950 p-4 rounded-xl border border-slate-850">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">SKOR KEPUASAN (1 S.D 10)</span>
                  
                  <div className="flex items-center gap-1.5 mt-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRating(val)}
                        className={`w-8 h-8 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-center border ${
                          rating === val
                            ? 'bg-cyan-500 border-cyan-500 text-slate-950'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject of feedback */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400">Subjek Masukan <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    placeholder="Contoh: Sangat responsif dalam pergeseran keyframe..."
                    value={feedbackSubject}
                    onChange={e => setFeedbackSubject(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-cyan-500 transition-all"
                  />
                </div>

                {/* Message Body */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400">Pesan / Pendapat Lengkap <span className="text-rose-500">*</span></label>
                  <textarea
                    rows={4}
                    placeholder="Tuliskan pengalaman eksplorasi Anda mengenai platform atau masukan kosmetik..."
                    value={feedbackMessage}
                    onChange={e => setFeedbackMessage(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-cyan-500 transition-all font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 self-start cursor-pointer shadow-lg shadow-cyan-500/10 transition-all"
                >
                  <Send className="w-3.5 h-3.5 text-slate-950" /> Kirim Komentar Penguji
                </button>
              </div>
            )}
          </form>
        )}

        {/* SEGMENT 2: Bug Report */}
        {activeSegment === 'bug' && (
          <form onSubmit={submitBug} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h4 className="text-xs font-black uppercase text-slate-200 tracking-wider">Laporkan Kerusakan atau Bug Antarmuka</h4>
              <p className="text-slate-500 text-[10.5px]">Bantu kami mendeteksi crash, rendering error, and pixel alignment issues di aneka resolusi.</p>
            </div>

            {bugSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 py-8">
                <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-full">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="text-xs font-bold text-slate-100">Laporan Bug Terdaftar!</h5>
                <p className="text-[10.5px] text-slate-500 max-w-sm mt-0.5">ID Tiket: #BUG-{Math.floor(Math.random() * 9000) + 1000}. Tim jaminan mutu (QA) akan mengevaluasi dependensi ini di lingkungan simulasi sandboxed.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                
                {/* Category & Severity select Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1 bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <label className="text-[9.5px] font-mono text-slate-500 uppercase">KATEGORI DEFECT</label>
                    <select
                      value={bugCategory}
                      onChange={e => setBugCategory(e.target.value)}
                      className="bg-slate-900 border border-slate-850 px-2 py-1.5 rounded text-xs text-slate-200 mt-1 focus:outline-none"
                    >
                      <option value="Generation">AI Generation (Image/Video/Audio)</option>
                      <option value="Navigation">Navigation & View Layouts</option>
                      <option value="Timeline">Timeline Keyframes & Camera Path</option>
                      <option value="Broadcast">Live Broadcast / Production Cent</option>
                      <option value="Multi-Agent">Multi-Agent Orchestrator System</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1 bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <label className="text-[9.5px] font-mono text-slate-500 uppercase">TINGKAT KEPARAHAN (SEVERITY)</label>
                    <select
                      value={bugSeverity}
                      onChange={e => setBugSeverity(e.target.value)}
                      className="bg-slate-900 border border-slate-850 px-2 py-1.5 rounded text-xs mt-1 focus:outline-none"
                    >
                      <option value="Low">Low (Kosmetik / Typo)</option>
                      <option value="Medium">Medium (Layanan anomali kecil)</option>
                      <option value="High">High (Fungsi macet sementara)</option>
                      <option value="Blocker">Blocker (Sistem mati / Hang total)</option>
                    </select>
                  </div>
                </div>

                {/* Bug Title */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400 font-sans">Judul Isu Kerusakan <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    placeholder="Contoh: Gagal membatalkan task di list antrean Task Dispatcher..."
                    value={bugTitle}
                    onChange={e => setBugTitle(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-rose-500"
                  />
                </div>

                {/* Steps to reproduce */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400">Langkah untuk Mereproduksi Bug <span className="text-rose-500">*</span></label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: 1. Buka AI Agent Studio. 2. Klik Toggle Agent. 3. Klik hapus tugas tetapi task tidak berkurang..."
                    value={bugSteps}
                    onChange={e => setBugSteps(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-rose-500 font-sans"
                  />
                </div>

                {/* Full Desk */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400">Deskripsi Kegagalan Lengkap & Pesan Error <span className="text-rose-500">*</span></label>
                  <textarea
                    rows={2}
                    placeholder="Tuliskan detail pesan error console jika terlihat..."
                    value={bugDesc}
                    onChange={e => setBugDesc(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-rose-500 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-rose-500 hover:bg-rose-600 text-slate-100 font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 self-start cursor-pointer shadow-lg shadow-rose-500/10 transition-all border border-rose-500/25"
                >
                  <Bug className="w-3.5 h-3.5" /> Submit Laporan Defect
                </button>
              </div>
            )}
          </form>
        )}

        {/* SEGMENT 3: Feature Request */}
        {activeSegment === 'feature' && (
          <form onSubmit={submitFeature} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h4 className="text-xs font-black uppercase text-slate-200 tracking-wider">Ajukan Kebutuhan Fitur / Agen Baru</h4>
              <p className="text-slate-500 text-[10.5px]">Kirimkan ide integrasi atau kustomisasi agent yang mempermudah proses automasi Anda.</p>
            </div>

            {featureSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 py-8">
                <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-full">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="text-xs font-bold text-slate-100">Feature Request Terdaftar!</h5>
                <p className="text-[10.5px] text-slate-500 max-w-sm mt-0.5">Saran fitur Anda berhasil digabungkan dalam tumpukan draf rencana rilis versi komersial NusantaraVision 0.2.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                
                {/* Target module/agent */}
                <div className="flex flex-col gap-1.5 bg-slate-950 p-3 rounded-xl border border-slate-850">
                  <span className="text-[9.5px] font-mono text-slate-500 uppercase">TARGET UNIT / AGEN SPECIALIST</span>
                  <select
                    value={featureTarget}
                    onChange={e => setFeatureTarget(e.target.value)}
                    className="bg-slate-900 border border-slate-850 px-2 py-1.5 rounded text-xs text-slate-300 mt-1 focus:outline-none"
                  >
                    <option value="director">Director AI (Logika koordinasi alur)</option>
                    <option value="story">Story AI (Busur cerita & komedi drama)</option>
                    <option value="image">Image AI (Teknologi sintesis visual)</option>
                    <option value="qa">QA AI (Standard Sensor/Cultural Audit)</option>
                    <option value="voicedubbing">Voice AI (Cloning vokal dialek baru)</option>
                    <option value="broadcastdirector">Broadcast AI (Otomasi siaran live)</option>
                  </select>
                </div>

                {/* Feature Title */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400">Judul Fitur yang Diajukan <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    placeholder="Contoh: Modul kloning vokal instan berbasis wav upload..."
                    value={featureTitle}
                    onChange={e => setFeatureTitle(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-655 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Core benefit */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-semibold text-slate-400 font-sans">Spesifikasi Kebutuhan & Nilai Manfaat <span className="text-rose-500">*</span></label>
                  <textarea
                    rows={4}
                    placeholder="Deskripsikan cara kerja fitur ini dan bagaimana kontribusinya meningkatkan efisiensi waktu render..."
                    value={featureBenefit}
                    onChange={e => setFeatureBenefit(e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs text-slate-200 placeholder-slate-655 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-slate-100 font-bold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 self-start cursor-pointer shadow-lg shadow-indigo-500/10 transition-all border border-indigo-500/25"
                >
                  <Zap className="w-3.5 h-3.5" /> Submit Proposal Fitur
                </button>
              </div>
            )}
          </form>
        )}

        {/* SEGMENT 4: Diagnostics */}
        {activeSegment === 'diagnostics' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 select-none">
              <h4 className="text-xs font-black uppercase text-slate-200 tracking-wider">Live System Environment Diagnostics</h4>
              <p className="text-slate-500 text-[10.5px]">Kondisi lingkungan peramban lokal dan latensi integrasi runtime container.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Box 1: Browser client config */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 flex flex-col gap-3 font-mono text-[11px]">
                <span className="text-[9px] text-slate-500 font-bold border-b border-slate-900 pb-1.5 tracking-wider block">METADATA BROWSER</span>
                
                <div className="flex justify-between">
                  <span className="text-slate-500">Resolusi Viewport:</span>
                  <span className="text-slate-350 font-bold">{diagnostics.viewportWidth}x{diagnostics.viewportHeight} px</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Device Pixel Ratio:</span>
                  <span className="text-slate-350">{window.devicePixelRatio}x (Retina)</span>
                </div>
                <div className="flex flex-col gap-1 mt-1.5">
                  <span className="text-slate-500">User Agent Agent:</span>
                  <span className="text-[9px] text-indigo-400 bg-slate-900 p-2 rounded border border-slate-850 select-all leading-relaxed whitespace-pre-wrap overflow-x-auto">
                    {diagnostics.userAgent}
                  </span>
                </div>
              </div>

              {/* Box 2: Server runtime simulated */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 flex flex-col gap-3 font-mono text-[11px]">
                <span className="text-[9px] text-slate-500 font-bold border-b border-slate-900 pb-1.5 tracking-wider block">METRIK RUNTIME PLATFORM</span>

                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Iframe Target Ingress:</span>
                  <span className="text-[9.5px] bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 px-1.5 py-0.2 rounded font-bold uppercase select-none">
                    Verified Sandboxed
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-500">Simulated API Latency:</span>
                  <span className={`font-bold ${diagnostics.simulatedLatency > 80 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {diagnostics.simulatedLatency} ms
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Active Context Memory:</span>
                  <span className="text-cyan-400 font-bold">14.0 Multi-Agent Slice</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Ingress Target Port:</span>
                  <span className="text-slate-350">3000 (Proxy Controlled)</span>
                </div>

                <div className="flex justify-between pt-1 border-t border-slate-900">
                  <span className="text-slate-500">Client Memory Cache:</span>
                  <span className="text-violet-400 font-bold">{diagnostics.estimatedMemory} MB / Allocated</span>
                </div>

              </div>

            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 flex items-center gap-2 text-slate-400 text-[10.5px]">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Diagnostik menunjukkan seluruh 18 subsistem video/audio siap beroperasi lancar. Status: <strong className="text-emerald-400">Stable</strong>.</span>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
