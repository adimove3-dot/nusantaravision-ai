import { useState } from 'react';
import { CameraPathPreset, CameraPathNode } from '../types';
import { COMPREHENSIVE_MODELS } from '../data/presets';
import { PRESET_CAMERA_PATH } from '../data/presets';
import { Target, Compass, Sliders, Play, Plus, Eye, Award, CheckCircle } from 'lucide-react';

interface CameraDirectorProps {
  selectedPresetId: string;
  onSelectPreset: (id: string) => void;
  onUpdateNodes?: (nodes: CameraPathNode[]) => void;
}

export default function CameraDirector({
  selectedPresetId,
  onSelectPreset,
}: CameraDirectorProps) {
  const activePreset = PRESET_CAMERA_PATH.find(p => p.id === selectedPresetId) || PRESET_CAMERA_PATH[0];
  const [nodes, setNodes] = useState<CameraPathNode[]>(activePreset.nodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(activePreset.nodes[0]?.id || null);
  const [vibration, setVibration] = useState<'none' | 'handheld' | 'drone' | 'extreme'>('drone');
  const [focalLength, setFocalLength] = useState<number>(35); // 35mm default cinematic
  const [speedCurve, setSpeedCurve] = useState<'linear' | 'ease-in' | 'ease-out' | 'ease-in-out'>('ease-in-out');

  // Interactive Shot Planner List
  const [shotPlans, setShotPlans] = useState([
    { id: 'sp-1', type: 'Establishing Shot', camera: '3D Drone Sweep', lens: '24mm Wide-Angle', description: 'Menangkap atmosfer megah pesisir pantai Jakarta utara dengan detail air yang memantulkan neon.' },
    { id: 'sp-2', type: 'Medium Over-the-shoulder', camera: 'Slow Dolly In', lens: '50mm Anamorphic', description: 'Tatapan mata tajam Hacker saat meretas simpul panel. Efek bokeh luar biasa di latar belakang.' },
    { id: 'sp-3', type: 'Dutch Angle Action Tracking', camera: 'Low-Altitude Chasing', lens: '35mm Prime Lens', description: 'Mengikuti gerak lincah motor futuristik menyalip di flyover dengan tambahan motion blur dinamis.' }
  ]);

  const [newShotType, setNewShotType] = useState('Dolly Zoom');
  const [newShotDesc, setNewShotDesc] = useState('');

  const activeNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const handleUpdateNodeParam = (param: keyof CameraPathNode, val: number) => {
    const updated = nodes.map(n => n.id === activeNode.id ? { ...n, [param]: val } : n);
    setNodes(updated);
  };

  const handleAddShotPlan = () => {
    if (!newShotDesc) return;
    setShotPlans([
      ...shotPlans,
      {
        id: `sp-${Date.now()}`,
        type: newShotType,
        camera: 'Custom Vector Track',
        lens: `${focalLength}mm Prime`,
        description: newShotDesc
      }
    ]);
    setNewShotDesc('');
  };

  // Switch preset
  const handlePresetChange = (presetId: string) => {
    onSelectPreset(presetId);
    const selected = PRESET_CAMERA_PATH.find(p => p.id === presetId);
    if (selected) {
      setNodes(selected.nodes);
      setSelectedNodeId(selected.nodes[0]?.id || null);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-6 font-sans text-slate-200">
      
      {/* Header section with Preset selection dropdown */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500/15 border border-emerald-400/20 text-emerald-400 rounded-xl flex items-center justify-center shadow-lg">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-wide uppercase">AI CAMERA DIRECTOR</h3>
            <p className="text-[11px] text-slate-500 font-sans">Sutradarai pergerakan kamera virtual 3D dalam sirkuit spline otomatis.</p>
          </div>
        </div>

        {/* Preset Dropper selector */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400 font-bold">PRESET GERAKAN:</span>
          <select
            value={selectedPresetId}
            onChange={(e) => handlePresetChange(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-300 focus:outline-none focus:border-emerald-500/40"
          >
            {PRESET_CAMERA_PATH.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Visual Spline Editor & Parameters Node Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Plot Node Spline Canvas (Visual Path Pre-render) (Column: 7) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Visualisasi Lintasan Kamera 3D</span>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/10">Bézier Spline Render</span>
          </label>

          <div className="relative h-[250px] bg-slate-950/80 border border-slate-850 rounded-xl overflow-hidden flex flex-col justify-between p-4">
            
            {/* Legend info grid */}
            <div className="absolute top-3 left-3 bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1 text-[10px] text-slate-450 z-10 flex flex-col gap-0.5">
              <span>Preset: <strong>{activePreset.category}</strong></span>
              <p className="text-[9.5px] max-w-[280px] text-slate-500 leading-tight border-t border-slate-800 pt-1 mt-1">
                {activePreset.description}
              </p>
            </div>

            {/* Simulated Plot Screen using SVG */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <svg className="w-full h-full overflow-visible">
                {/* Horizontal reference lines */}
                <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="rgba(148,163,184,0.06)" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Curve connection */}
                <path
                  d={`M ${nodes.map((n, i) => `${(i / (nodes.length - 1)) * 100}%, ${100 - (n.y / 100) * 100}%`).join(' L ')}`}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  className="transition-all duration-300 dropdown-shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                />

                {/* Nodes markers on path */}
                {nodes.map((node, index) => {
                  const nodeX = `${(index / (nodes.length - 1)) * 100}%`;
                  const nodeY = `${100 - (node.y / 100) * 100}%`;
                  const isNodeSelected = node.id === selectedNodeId;
                  
                  return (
                    <g key={node.id} className="cursor-pointer" onClick={() => setSelectedNodeId(node.id)}>
                      <circle
                        cx={nodeX}
                        cy={nodeY}
                        r={isNodeSelected ? '10' : '7'}
                        className={`transition-all ${
                          isNodeSelected 
                            ? 'fill-emerald-400 stroke-white stroke-2' 
                            : 'fill-slate-900 stroke-emerald-500/60 stroke-[1.5]'
                        }`}
                      />
                      <text
                        x={nodeX}
                        y={`calc(100 - ${(node.y / 100) * 100}% - 14px)`}
                        className="text-[9.5px] font-mono fill-slate-400 text-anchor-middle font-bold"
                        textAnchor="middle"
                      >
                        N#{index + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom metadata tags */}
            <div className="mt-auto flex justify-between text-[9px] font-mono text-slate-500 z-10">
              <span>Sirkuit awal (0s)</span>
              <span>Sirkuit akhir (Full Scene)</span>
            </div>

            {/* Interactive play Simulation overlay */}
            <button className="absolute bottom-3 right-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-2.5 py-1 text-[10px] rounded-lg font-mono font-bold flex items-center gap-1.5 transition-all">
              <Play className="w-3 h-3 text-emerald-400" /> Simulasi Kamera
            </button>
          </div>

          {/* Quick Override parameters for Camera Body */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-850">
            {/* Speed curve dropdown */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">AKSELERASI SPUL</span>
              <select
                value={speedCurve}
                onChange={(e: any) => setSpeedCurve(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs select-none focus:outline-none"
              >
                <option value="ease-in-out">Ease In Out (Halus)</option>
                <option value="linear">Linear (Konstan)</option>
                <option value="ease-in">Ease In (Akut)</option>
                <option value="ease-out">Ease Out (Lambat)</option>
              </select>
            </div>

            {/* Vibration dropdown */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">GETARAN LENSA</span>
              <select
                value={vibration}
                onChange={(e: any) => setVibration(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs select-none focus:outline-none"
              >
                <option value="drone">Kestabilan Drone (2%)</option>
                <option value="handheld">Handheld Kasual (10%)</option>
                <option value="extreme">Instabilitas Tempur (35%)</option>
                <option value="none">Stabil Gila / Gimbal Block (0%)</option>
              </select>
            </div>

            {/* Focal lens numeric adjustment */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">LENSA UTAMA (FOCAL)</span>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="15"
                  max="85"
                  value={focalLength}
                  onChange={(e) => setFocalLength(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-850 appearance-none pointer cursor-pointer accent-emerald-400"
                />
                <span className="text-xs font-mono font-bold text-emerald-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  {focalLength}mm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Node Properties & Param Sliders (Column: 5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Kalibrasi Koordinat Node</span>
            <span className="text-[10px] font-bold text-slate-350 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
              N#{nodes.indexOf(activeNode) + 1} Terpilih
            </span>
          </label>

          <div className="border border-slate-850 bg-slate-950/70 p-4 rounded-xl flex flex-col gap-4">
            
            {/* Grid coordinates panel change properties of specific node */}
            <div className="flex flex-col gap-3">
              {/* Pitch Tilt slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-450 uppercase">PITCH (Tilt Atas/Bawah)</span>
                  <span className="text-emerald-400 font-bold">{activeNode.pitch}°</span>
                </div>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  value={activeNode.pitch}
                  onChange={(e) => handleUpdateNodeParam('pitch', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-450"
                />
              </div>

              {/* Yaw tilt slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-450 uppercase">YAW (Pan Swivel Orbit)</span>
                  <span className="text-emerald-400 font-bold">{activeNode.yaw}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={activeNode.yaw}
                  onChange={(e) => handleUpdateNodeParam('yaw', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>

              {/* Zoom scale depth */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-450 uppercase">ZOOM SCALE (Focal Scale)</span>
                  <span className="text-emerald-400 font-bold">{activeNode.z.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="4.0"
                  step="0.1"
                  value={activeNode.z}
                  onChange={(e) => handleUpdateNodeParam('z', parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>

              {/* Y curve height position on spline */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-450 uppercase">ALTITUDE (Tinggi Jalur)</span>
                  <span className="text-emerald-400 font-bold">{activeNode.y}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={activeNode.y}
                  onChange={(e) => handleUpdateNodeParam('y', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>
            </div>

            {/* Tension Bezier guide curve */}
            <div className="bg-slate-900 border border-slate-850 p-2.5 rounded-lg text-[10px] text-slate-500 leading-relaxed font-sans">
              🛠️ <strong>Fisika Gerak:</strong> Gimbal stabilizer diaktifkan secara otomatis. Roll kompensasi diredam untuk menjamin visual tidak membuat penonton vertigo.
            </div>
          </div>
        </div>

      </div>

      {/* Narrative Shot Planner tool (Visual Cue cards) */}
      <div className="flex flex-col gap-3.5 border-t border-slate-800 pt-4">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>Rencana Shot Narrative (Shot Planner)</span>
          <span className="text-[10px] text-slate-500 font-sans">Detail instruksi framing kamera untuk setiap transisi storyboard.</span>
        </label>

        {/* Dynamic List cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {shotPlans.map((plan, i) => (
            <div key={plan.id} className="bg-slate-950/80 border border-slate-850 p-3.5 rounded-xl hover:border-slate-800 transition-colors flex flex-col gap-2 relative group-hover:scale-102">
              <div className="flex justify-between items-center bg-slate-900/40 px-2 py-1 rounded border border-slate-850">
                <span className="text-[10px] font-mono font-bold text-emerald-300">Shot #{i + 1}</span>
                <span className="text-[9px] text-slate-500 font-sans uppercase font-bold">{plan.type}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                {plan.description}
              </p>
              <div className="mt-auto pt-2 border-t border-slate-900 flex justify-between text-[9px] font-mono text-slate-500">
                <span>🎥 {plan.camera}</span>
                <span>📸 {plan.lens}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Input add element form */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 bg-slate-950/40 p-3 rounded-xl border border-slate-850">
          <div className="sm:col-span-1">
            <select
              value={newShotType}
              onChange={(e) => setNewShotType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
            >
              <option value="Establishing Shot">Establishing Wide</option>
              <option value="Close-Up">Close-Up Detail</option>
              <option value="Tracking Chase">Tracking Chaser</option>
              <option value="Dolly Zoom">Dolly Zoom</option>
              <option value="Panoramic Sweep">Panoramic Sweep</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <input
              type="text"
              placeholder="Deskripsikan arahan kamera... (e.g. Gerakan menyamping perlahan memotong gapura)"
              value={newShotDesc}
              onChange={(e) => setNewShotDesc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/20"
            />
          </div>
          <button
            onClick={handleAddShotPlan}
            className="w-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-bold py-1.5 rounded-lg border border-emerald-500/20 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" /> Rencanakan Shot
          </button>
        </div>
      </div>

    </div>
  );
}
