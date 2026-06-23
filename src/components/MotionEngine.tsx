import { useState, useEffect, useRef } from 'react';
import { Sparkles, Wind, Disc, Shield, RefreshCw, Zap, Move } from 'lucide-react';

export default function MotionEngine() {
  // Sliders for Character Animation
  const [fluidity, setFluidity] = useState<number>(85); // 0-100%
  const [microExpressions, setMicroExpressions] = useState<number>(60); // 0-100%
  const [motionStyle, setMotionStyle] = useState<'realistic' | 'hyper-action' | 'stylized'>('realistic');

  // Sliders for Physics Motion
  const [windForce, setWindForce] = useState<number>(4.2); // m/s
  const [gravity, setGravity] = useState<number>(9.8); // m/s2
  const [elasticity, setElasticity] = useState<number>(65); // % bounce
  const [clothSim, setClothSim] = useState<boolean>(true);

  // Transition selected
  const [transitionStyle, setTransitionStyle] = useState<'seamless-zoom' | 'whip-pan' | 'glitch-warp' | 'fade-to-black'>('seamless-zoom');

  // Interactive Particle simulator loop responding to Physics Sliders
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; color: string }> = [];
    const count = 30;

    // Initialize particles
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 3.5 + 1.5,
        color: i % 2 === 0 ? '#10B981' : '#3B82F6'
      });
    }

    let animId: number;
    const render = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.25)'; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Apply Gravity (vy increased)
        const gravityEffect = (gravity - 9.8) * 0.05 + 0.1; // adjust scalar
        p.vy += gravityEffect * 0.1;

        // Apply Wind force (drifts horizontal vx)
        const windEffect = windForce * 0.05;
        p.vx += windEffect * 0.05;

        // Apply fluidity drag
        const drag = (100 - fluidity) * 0.005;
        p.vx *= (1 - drag);
        p.vy *= (1 - drag);

        p.x += p.vx;
        p.y += p.vy;

        // Bounce off borders with 'elasticity'
        const bounceCoeff = elasticity / 100;
        if (p.x < 0) {
          p.x = 0;
          p.vx = -p.vx * bounceCoeff;
        } else if (p.x > canvas.width) {
          p.x = canvas.width;
          p.vx = -p.vx * bounceCoeff;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy = -p.vy * bounceCoeff;
        } else if (p.y > canvas.height) {
          p.y = canvas.height;
          p.vy = -p.vy * bounceCoeff;
        }

        // Draw particle representation
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        // Glow effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // Draw subtle webbing mesh bonds if clothSim activated
      if (clothSim) {
        ctx.beginPath();
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
            if (dist < 45) {
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
            }
          }
        }
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.12)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [windForce, gravity, elasticity, fluidity, clothSim]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-6 font-sans text-slate-200">
      
      {/* Header section with status tags */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-purple-500/15 border border-purple-400/20 text-purple-400 rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-wide uppercase">AI MOTION & PHYSICS ENGINE</h3>
            <p className="text-[11px] text-slate-500 font-sans">Simulasikan persendian karakter, fisika partikel fuid, dan sinkronisasi transisi kamera.</p>
          </div>
        </div>

        {/* Multi style presets */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850">
          {(['realistic', 'hyper-action', 'stylized'] as const).map((style) => (
            <button
              key={style}
              onClick={() => setMotionStyle(style)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                motionStyle === style
                  ? 'bg-purple-500/15 text-purple-400 border border-purple-500/20 shadow-md'
                  : 'text-slate-500 hover:text-slate-350'
              }`}
            >
              {style.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Simulator Canvas vs Slider Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Particle visual simulation box */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Simulator Fisika Nusantara (Real-Time Physics)</span>
            <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Live Physics
            </span>
          </label>

          <div className="relative rounded-xl overflow-hidden border border-slate-850 aspect-[4/3] max-h-[220px] bg-slate-950 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={400}
              height={300}
              className="w-full h-full"
            />
            {/* Overlay indicators detailing wind vector */}
            <div className="absolute top-3 right-3 bg-slate-900/95 border border-slate-800 rounded-lg px-2.5 py-1 text-[9.5px] font-mono text-slate-400 flex items-center gap-1.5 backdrop-blur">
              <Wind className="w-3.5 h-3.5 text-cyan-400" />
              <span>Vektor Angin: <strong className="text-slate-200">{windForce.toFixed(1)} m/s</strong></span>
            </div>
            
            <div className="absolute bottom-3 left-3 bg-slate-905/90 px-2 py-0.5 rounded text-[9px] font-mono text-slate-500">
              Uji interaksi dengan menggeser slider samping!
            </div>
          </div>
        </div>

        {/* Sizable Adjusters */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Parameter Fisika & Dinamika</h4>

          <div className="flex flex-col gap-4 bg-slate-950/80 p-4 rounded-xl border border-slate-850">
            {/* Anim Joint fluidity slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-450 uppercase font-mono">Keluwesan Sendi Karakter (Fluidity)</span>
                <span className="text-purple-400 font-bold">{fluidity}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={fluidity}
                onChange={(e) => setFluidity(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Micro expression tracker slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-450 uppercase font-mono">Ekspresi Mikro Wajah (Facial Detail)</span>
                <span className="text-purple-400 font-bold">{microExpressions}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={microExpressions}
                onChange={(e) => setMicroExpressions(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Wind modifier force slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-450 uppercase font-mono">Kekuatan Angin (Atmospheric Drift)</span>
                <span className="text-cyan-400 font-bold">{windForce.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                step="0.5"
                value={windForce}
                onChange={(e) => setWindForce(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Gravity constant force slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-450 uppercase font-mono">Gravitasi Lingkungan (Vektor G)</span>
                <span className="text-cyan-400 font-bold">{gravity.toFixed(1)} m/s²</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                step="0.2"
                value={gravity}
                onChange={(e) => setGravity(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Elasticity bounce dynamic slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-450 uppercase font-mono">Hukum Pantul Objek (Elasticity)</span>
                <span className="text-purple-400 font-bold">{elasticity}% Coefficient</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={elasticity}
                onChange={(e) => setElasticity(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-purple-400"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Grid selector for Camera Transitions */}
      <div className="border-t border-slate-800 pt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Gaya Transisi Kamera (Camera Transition Presets)
          </label>
          {/* Cloth sim option check constraint */}
          <button
            onClick={() => setClothSim(!clothSim)}
            className={`px-3 py-1.5 text-[10.5px] rounded-lg font-bold border flex items-center gap-1.5 transition-all ${
              clothSim ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-950 border-slate-850 text-slate-500'
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> Simulasi Helai Kain & Rambut: {clothSim ? 'Aktif' : 'Mati'}
          </button>
        </div>

        {/* Transition tiles selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'seamless-zoom', name: 'Seamless Zoom', desc: 'Pemangkasan zoom in cepat lalu transisi frame halus.', color: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10' },
            { id: 'whip-pan', name: 'Whip Pan', desc: 'Gerakan pan horizontal secepat kilat dengan efek motion blur tebal.', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10' },
            { id: 'glitch-warp', name: 'Glitch Chromatic Warp', desc: 'Peredaman piksel warna warni berserakan selama 0.3 dtk.', color: 'border-pink-500/40 text-pink-300 bg-pink-500/10' },
            { id: 'fade-to-black', name: 'Fade To Deep Black', desc: 'Transisi klasik melarutkan kegelapan puitis.', color: 'border-slate-800 text-slate-400 bg-slate-950' }
          ].map((style) => {
            const isSel = transitionStyle === style.id;
            return (
              <button
                key={style.id}
                onClick={() => setTransitionStyle(style.id as any)}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  isSel 
                    ? `${style.color} ring-1 ring-emerald-400/20 shadow-[0_4px_12px_rgba(0,0,0,0.5)]`
                    : 'bg-slate-950 border-slate-850/85 text-slate-450 hover:bg-slate-900 hover:border-slate-800'
                }`}
              >
                <div className="font-bold text-xs flex items-center justify-between mb-1 truncate">
                  <span className="truncate">{style.name}</span>
                  {isSel && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                </div>
                <p className="text-[10px] text-slate-500 leading-snug">
                  {style.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
