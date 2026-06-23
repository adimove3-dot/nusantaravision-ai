import { useState } from 'react';
import { AuditLog, NodeStatus } from '../types';
import { INITIAL_AUDIT_LOGS, INITIAL_NODES } from '../data/presets';
import { Activity, ShieldCheck, Key, RefreshCw, Layers, CheckCircle, Smartphone, AlertTriangle, Database } from 'lucide-react';

interface ClusterMonitorProps {
  logs: AuditLog[];
  onAddLog: (action: string, details: string) => void;
}

export default function ClusterMonitor({
  logs,
  onAddLog
}: ClusterMonitorProps) {
  const [nodes, setNodes] = useState<NodeStatus[]>(INITIAL_NODES);
  const [activeLogs, setActiveLogs] = useState<AuditLog[]>(logs.length > 0 ? logs : INITIAL_AUDIT_LOGS);
  const [geminiKeySet, setGeminiKeySet] = useState<boolean>(true);
  const [stripeKeySet, setStripeKeySet] = useState<boolean>(false);
  const [isRefreshingNodes, setIsRefreshingNodes] = useState<boolean>(false);

  // Connection diagnostice trigger
  const handleRefreshNodes = () => {
    setIsRefreshingNodes(true);
    onAddLog('REFRESH_CLUSTER_NODES', 'Menghubungi ping server cluster regional Jakarta & Medan');
    
    setTimeout(() => {
      setNodes(prev => prev.map(n => ({
        ...n,
        load: Math.round(Math.max(10, Math.min(99, n.load + (Math.random() - 0.5) * 15))),
        vramTemp: Math.round(50 + Math.random() * 25)
      })));
      setIsRefreshingNodes(false);
    }, 1000);
  };

  // Deployment readiness state checkers
  const readinessCheckpoints = [
    { label: 'Scene Storyboard Integrity', value: 'Selesai disusun', status: 'success' },
    { label: 'Camera Spline Curve Velocity Match', value: 'Kurva Bézier Stabil', status: 'success' },
    { label: 'Audio SFX/Voc Track Timing Sinc', value: 'Sinkronisasi 100% Ok', status: 'success' },
    { label: 'GPU Cluster Load Threshold', value: '75% Kapasitas Terpakai', status: 'warning' },
    { label: 'H.264 Encoder Pipeline Calibration', value: 'Validasi Profil Berhasil', status: 'success' }
  ];

  return (
    <div className="flex flex-col gap-6 font-sans text-slate-200">
      
      {/* Grid: Live GPU Node Telemetry vs Readiness Vault */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Live Cluster Monitor */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-805 pb-3">
            <div className="flex items-center gap-2.5">
              <Activity className="w-5 h-5 text-emerald-400" />
              <div>
                <h3 className="text-sm font-bold tracking-wide uppercase">LIVE CLUSTER MONITOR</h3>
                <p className="text-[10.5px] text-slate-500">Pemantauan beban komputasi GPU Nusantara AI Engine.</p>
              </div>
            </div>
            <button
              onClick={handleRefreshNodes}
              disabled={isRefreshingNodes}
              className="p-1.5 bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshingNodes ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
          </div>

          {/* GPU list grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {nodes.map((node) => {
              const isWarning = node.load > 85;
              const isOff = node.load === 0;
              return (
                <div key={node.id} className="bg-slate-950/80 border border-slate-850 p-3 rounded-xl flex flex-col gap-2 relative">
                  <div className="flex justify-between items-center bg-slate-900/40 px-2 py-1 rounded">
                    <span className="text-[10.5px] font-mono text-slate-350 font-bold truncate max-w-[120px]">{node.name}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{node.region}</span>
                  </div>

                  <p className="text-[9px] font-mono text-slate-500 truncate">{node.gpuModel}</p>

                  <div className="flex justify-between items-center text-xs mt-1.5 font-semibold">
                    <span className="text-slate-400 font-sans">Beban Node:</span>
                    <span className={isWarning ? 'text-amber-500' : isOff ? 'text-slate-650' : 'text-emerald-400'}>
                      {node.load}%
                    </span>
                  </div>

                  {/* VRAM heat indicator bar */}
                  <div className="relative w-full h-1 bg-slate-900 overflow-hidden rounded-full">
                    <div
                      className={`h-full ${isWarning ? 'bg-amber-400' : isOff ? 'bg-slate-800' : 'bg-emerald-400'}`}
                      style={{ width: `${node.load}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-0.5">
                    <span>Suhu VRAM:</span>
                    <span className={node.vramTemp > 70 ? 'text-amber-500' : 'text-slate-450'}>
                      {node.vramTemp}°C
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Readiness Vault checklist */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex items-center gap-2.5 border-b border-slate-805 pb-3">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="text-sm font-bold tracking-wide uppercase">DEPLOYMENT & READINESS VAULT</h3>
              <p className="text-[10.5px] text-slate-500">Validasi orkestrasi elemen film sebelum memulai master rendering.</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {readinessCheckpoints.map((check, i) => {
              const isWarning = check.status === 'warning';
              return (
                <div key={`rc-${i}`} className="flex items-center justify-between border-b border-slate-850/60 pb-2 text-xs">
                  <span className="text-slate-350 font-sans">{check.label}</span>
                  <div className="flex items-center gap-2 font-mono text-[10.5px]">
                    <span className={isWarning ? 'text-amber-400' : 'text-slate-450'}>{check.value}</span>
                    {isWarning ? (
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deployment trigger lock warning */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 rounded-xl p-3 text-[10.5px] leading-relaxed font-sans">
            🚀 <strong>Siap Ekspor:</strong> Orkestrasi memenuhi parameter Nusantara-Vision. Anda dapat memulai ekspor film dan memproduksi master asset secara aman.
          </div>
        </div>

      </div>

      {/* API Manager and Core Credentials */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
        <div className="flex items-center gap-2.5 border-b border-slate-805 pb-3">
          <Key className="w-5 h-5 text-purple-400" />
          <div>
            <h3 className="text-sm font-bold tracking-wide uppercase">API KEY MANAGER & EXTERNAL PROVIDERS</h3>
            <p className="text-[10.5px] text-slate-500">Kelola status otorisasi integrasi model AI pihak ketiga.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Gemini row */}
          <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 text-xs font-black font-mono">G</div>
              <div>
                <div className="text-xs font-bold text-slate-200">Google Gemini API Key</div>
                <div className="text-[10px] text-slate-500 font-mono">GEMINI_API_KEY (Secured)</div>
              </div>
            </div>

            {/* Check status */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">Connected</span>
            </div>
          </div>

          {/* Sora/OpenAI row */}
          <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center border border-pink-500/20 text-pink-400 text-xs font-black font-mono">S</div>
              <div>
                <div className="text-xs font-bold text-slate-200">OpenAI Sora API Integration</div>
                <div className="text-[10px] text-slate-500 font-mono">SORA_SECRET_KEY (Preset Local)</div>
              </div>
            </div>

            {/* Check status */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-cyan-400 font-semibold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/10">Active Simulation</span>
            </div>
          </div>
        </div>
      </div>

      {/* History & Audit Trail */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">History & Audit Trail (Aktifitas Kunci)</span>

        <div className="bg-slate-950 border border-slate-850 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-350">
            <thead>
              <tr className="bg-slate-900 text-[10px] font-mono font-bold text-slate-500 border-b border-slate-850 p-2 select-none uppercase">
                <th className="p-3">WAKTU</th>
                <th className="p-3">AKTOR</th>
                <th className="p-3">AKSI KUNCI</th>
                <th className="p-3">DETAIL AKTIFITAS</th>
                <th className="p-3">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60">
              {logs.map((log) => {
                const isErr = log.status === 'error';
                const isWarn = log.status === 'warning';
                return (
                  <tr key={log.id} className="hover:bg-slate-900/20 font-sans border-b border-slate-900/40">
                    <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                    <td className="p-3 text-slate-400">{log.user}</td>
                    <td className="p-3 font-mono text-purple-400 text-[11px] font-bold">{log.action}</td>
                    <td className="p-3 text-slate-300 font-serif text-[11px] italic">{log.details}</td>
                    <td className="p-3">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        isErr ? 'bg-red-500/15 text-red-500 border border-red-500/10' :
                        isWarn ? 'bg-amber-500/15 text-amber-500 border border-amber-500/10' :
                        'bg-emerald-500/15 text-emerald-400 border border-emerald-500/10'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
