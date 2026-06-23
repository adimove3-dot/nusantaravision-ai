import { useState } from 'react';
import { COMPREHENSIVE_MODELS } from '../data/presets';
import { Sparkles, HelpCircle, Layers, Sliders, RefreshCw, Send, Check } from 'lucide-react';

interface PromptBuilderProps {
  onGenerateScene: (prompt: string, modelId: string, style: string) => void;
  activeProjectRatio: string;
}

export default function PromptBuilder({
  onGenerateScene,
  activeProjectRatio
}: PromptBuilderProps) {
  const [modelId, setModelId] = useState<string>('gemini-2-pro');
  const [prompt, setPrompt] = useState<string>('Wide establishing cinematic shot of Batavia Harbor in the year 2077, glowing holographic sails, heavy rain cascading onto neon pavements');
  const [negPrompt, setNegPrompt] = useState<string>('bad physics, blurry eyes, disfigured face, cartoon rendering');
  const [styleName, setStyleName] = useState<string>('Neo-Noir Cyberpunk Studio');
  const [boosterActive, setBoosterActive] = useState<boolean>(false);
  const [isSuccessfullyBoosted, setIsSuccessfullyBoosted] = useState<boolean>(false);

  const activeModel = COMPREHENSIVE_MODELS.find(m => m.id === modelId) || COMPREHENSIVE_MODELS[0];

  // Preset styles list
  const stylePresets = [
    { name: 'Neo-Noir Cyberpunk Studio', desc: 'Saturasi neon tinggi, hujan lebat, tebal kabut kroma.' },
    { name: 'Photorealistic Cinematic', desc: 'Gradasi filmis kodak, f/1.4 blur bokeh, seimbang.' },
    { name: 'Traditional Nusantara Ghibli', desc: 'Animes klasik bernuansa budaya lokal, hangat.' },
    { name: 'Dark Sci-Fi Surrealism', desc: 'Suasana magis monolitik, arsitektur misterius.' }
  ];

  const handleBoostPromptWithGemini = () => {
    setBoosterActive(true);
    setIsSuccessfullyBoosted(false);
    
    setTimeout(() => {
      // Simulate rewriting prompt to make it incredibly detailed
      const dynamicPrompt = `${prompt}, captured with IMAX 70mm lens, volumetric cinematic lighting, ray-traced ambient occlusion, master composition, unreal engine 5.4 rendering, hyper-photorealistic Indonesian futuristic architecture, hyper-detailed textiles, warm color grade.`;
      setPrompt(dynamicPrompt);
      setBoosterActive(false);
      setIsSuccessfullyBoosted(true);
      
      // Reset indicator
      setTimeout(() => setIsSuccessfullyBoosted(false), 3000);
    }, 1200);
  };

  const handleCreateSceneTrigger = () => {
    if (!prompt) return;
    onGenerateScene(prompt, modelId, styleName);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-5 font-sans text-slate-200">
      
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-cyan-500/15 border border-cyan-400/20 text-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-wide uppercase">AI PROMPT BUILDER</h3>
            <p className="text-[11px] text-slate-500 font-sans">Gabungkan input teks terarah dengan model AI kelas dunia untuk memicu storyboard rendering.</p>
          </div>
        </div>

        {/* Model Selector dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-[10.5px] font-mono text-slate-500 font-normal">Provider:</span>
          <select
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
          >
            {COMPREHENSIVE_MODELS.map((model) => (
              <option key={model.id} value={model.id}>
                [{model.provider}] {model.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Main interactive Prompt Box (Column: 7) */}
        <div className="md:col-span-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wide flex justify-between">
              <span>Instruksi Visual Utama (Prompt)</span>
              <span className="text-[9.5px] text-cyan-400">Rasio Project: {activeProjectRatio}</span>
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Deskripsikan visual yang dibayangkan... (e.g. Gerbang Batavia penuh hologram neon dengan hiasan Batik berkelip di tengah hujan rintik)"
              className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-450 rounded-xl p-3.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 leading-relaxed font-sans placeholder:text-slate-600 shadow-inner"
            />
          </div>

          {/* Negative prompt slider/box */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Perkecil Elemen (Negative Prompt)</span>
            <input
              type="text"
              value={negPrompt}
              onChange={(e) => setNegPrompt(e.target.value)}
              placeholder="e.g. extra limbs, low resolution, 3D render look..."
              className="w-full bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-lg text-xs font-sans text-slate-350 focus:outline-none placeholder:text-slate-705"
            />
          </div>

          {/* Booster actions buttons */}
          <div className="flex items-center justify-between gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850">
            <p className="text-[9.5px] text-slate-500 max-w-[280px] leading-tight font-sans">
              Optimalkan draf sederhana dengan **Gemini Prompt-Booster** untuk melengkapi pencahayaan, arah lensa, dan tekstur film.
            </p>
            <button
              onClick={handleBoostPromptWithGemini}
              disabled={boosterActive}
              className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold border flex items-center gap-1.5 select-none transition-all cursor-pointer ${
                isSuccessfullyBoosted 
                  ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300' 
                  : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20'
              }`}
            >
              {boosterActive ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Meramu...
                </>
              ) : isSuccessfullyBoosted ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Berhasil Dioptimasi!
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" /> Booster Gemini
                </>
              )}
            </button>
          </div>
        </div>

        {/* Style selection card catalog (Column: 4) */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Katalog Gaya Visual</span>
          
          <div className="grid grid-cols-1 gap-2 border border-slate-850 bg-slate-950/70 p-3 rounded-xl h-[240px] overflow-y-auto">
            {stylePresets.map((style) => {
              const isSelected = styleName === style.name;
              return (
                <button
                  key={style.name}
                  onClick={() => setStyleName(style.name)}
                  className={`px-3 py-2.5 rounded-lg text-left text-xs border transition-all ${
                    isSelected
                      ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-bold'
                      : 'bg-slate-900 border-slate-850 text-slate-450 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5 font-bold text-[11.5px] tracking-wide font-sans">
                    <span>{style.name}</span>
                    {isSelected && <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />}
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

      {/* Button to shoot scene gen to panel */}
      <button
        onClick={handleCreateSceneTrigger}
        disabled={!prompt}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold py-3 px-4 rounded-xl shadow-[0_0_24px_rgba(6,182,212,0.15)] transition-all flex items-center justify-center gap-2 cursor-pointer border border-cyan-400/25 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
      >
        <Send className="w-4 h-4 text-slate-950" /> Kirim Instruksi Ke Storyboard Workspace
      </button>

    </div>
  );
}
