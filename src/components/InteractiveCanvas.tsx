import React, { useState, useRef, MouseEvent, WheelEvent, useEffect } from 'react';
import { StoryboardScene } from '../types';
import { ZoomIn, ZoomOut, Maximize, Lock, Unlock, Eye, HelpCircle, Move, Plus, Compass } from 'lucide-react';

interface InteractiveCanvasProps {
  scenes: StoryboardScene[];
  selectedSceneId: string | null;
  onSelectScene: (id: string | null) => void;
  onUpdateScenePosition: (id: string, x: number, y: number) => void;
  onAddSceneAtPosition: (x: number, y: number) => void;
}

export default function InteractiveCanvas({
  scenes,
  selectedSceneId,
  onSelectScene,
  onUpdateScenePosition,
  onAddSceneAtPosition
}: InteractiveCanvasProps) {
  const [zoom, setZoom] = useState<number>(0.85); // 85% by default
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 80, y: 50 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [interactiveMode, setInteractiveMode] = useState<'pan' | 'select' | 'add'>('select');

  const canvasRef = useRef<HTMLDivElement>(null);

  // Mouse Wheel Zoom
  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const scaleFactor = 0.05;
    let newZoom = zoom;
    if (e.deltaY < 0) {
      newZoom = Math.min(zoom + scaleFactor, 2.0);
    } else {
      newZoom = Math.max(zoom - scaleFactor, 0.2);
    }
    setZoom(parseFloat(newZoom.toFixed(2)));
  };

  const startPanOrDrag = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === canvasRef.current || interactiveMode === 'pan' || e.button === 1) {
      setIsPanning(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      e.preventDefault();
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isPanning) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    } else if (draggedNodeId) {
      // Move Node
      const dx = (e.clientX - dragStart.x) / zoom;
      const dy = (e.clientY - dragStart.y) / zoom;
      const targetScene = scenes.find(s => s.id === draggedNodeId);
      if (targetScene) {
        onUpdateScenePosition(draggedNodeId, Math.round(targetScene.position.x + dx), Math.round(targetScene.position.y + dy));
        setDragStart({ x: e.clientX, y: e.clientY });
      }
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    setDraggedNodeId(null);
  };

  const startNodeDrag = (e: MouseEvent, sceneId: string) => {
    e.stopPropagation();
    setDraggedNodeId(sceneId);
    setDragStart({ x: e.clientX, y: e.clientY });
    onSelectScene(sceneId);
  };

  const resetCanvas = () => {
    setZoom(0.85);
    setPan({ x: 100, y: 70 });
  };

  // Add scene on double click
  const handleDoubleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const clickX = (e.clientX - rect.left - pan.x) / zoom;
      const clickY = (e.clientY - rect.top - pan.y) / zoom;
      onAddSceneAtPosition(Math.round(clickX), Math.round(clickY));
    }
  };

  // Render SVG Path connections between sequential scenes
  const renderConnections = () => {
    const sortedScenes = [...scenes].sort((a, b) => a.index - b.index);
    const paths: React.ReactNode[] = [];

    for (let i = 0; i < sortedScenes.length - 1; i++) {
      const current = sortedScenes[i];
      const next = sortedScenes[i + 1];

      // Node width is ~280px, height ~240px
      const x1 = current.position.x + 280;
      const y1 = current.position.y + 110;
      const x2 = next.position.x;
      const y2 = next.position.y + 110;

      // Handle curve
      const dx = Math.abs(x2 - x1) * 0.4;
      const pathData = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

      paths.push(
        <g key={`path-${current.id}-${next.id}`}>
          {/* Shadow Path */}
          <path
            d={pathData}
            fill="none"
            stroke="rgba(16, 185, 129, 0.1)"
            strokeWidth="10"
            className="transition-all duration-300"
          />
          {/* Main glowing line */}
          <path
            d={pathData}
            fill="none"
            stroke={selectedSceneId === current.id ? '#10B981' : '#3B82F6'}
            strokeWidth="3.5"
            strokeDasharray={current.status === 'rendering' ? '6,6' : '0'}
            className={`${current.status === 'rendering' ? 'animate-[dash_2s_linear_infinite]' : ''} transition-all duration-300`}
          />
          {/* Direction indicator bubble */}
          <circle
            cx={x1 + (x2 - x1) / 2}
            cy={y1 + (y2 - y1) / 2}
            r="5"
            className="fill-cyan-400 animate-pulse"
          />
        </g>
      );
    }
    return paths;
  };

  return (
    <div className="relative w-full h-[520px] bg-slate-950/70 border border-slate-800 rounded-2xl overflow-hidden group select-none flex flex-col justify-between">
      {/* Top Controls Overlay */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
        {/* Info & Mode Tool toggles */}
        <div className="flex items-center gap-2 pointer-events-auto bg-slate-900/95 border border-slate-800 px-3 py-1.5 rounded-xl shadow-2xl backdrop-blur-md">
          <Compass className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-300 mr-2 tracking-wide font-sans">WORKSPACE KANVAS</span>
          
          <div className="h-4 w-[1px] bg-slate-800 mx-1"></div>

          <button
            onClick={() => setInteractiveMode('select')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              interactiveMode === 'select'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Model Interaksi Standar (Pilih & Geser Node)"
          >
            Pointer
          </button>
          
          <button
            onClick={() => setInteractiveMode('pan')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              interactiveMode === 'pan'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Klik Dan Tarik Background Untuk Geser Kanvas"
          >
            <Move className="w-3.5 h-3.5" /> Geser
          </button>
        </div>

        {/* Feedback / Zoom display */}
        <div className="bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-3 text-xs text-slate-400 backdrop-blur-md pointer-events-auto">
          <span>X: <strong className="text-slate-200 font-mono">{pan.x}px</strong></span>
          <span>Y: <strong className="text-slate-200 font-mono">{pan.y}px</strong></span>
          <span className="text-emerald-400 font-mono font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-md">{Math.round(zoom * 100)}%</span>
        </div>
      </div>

      {/* Actual Infinite Canvas Surface */}
      <div
        id="infinite-workspace-canvas"
        ref={canvasRef}
        onWheel={handleWheel}
        onMouseDown={startPanOrDrag}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        className={`w-full h-full relative cursor-grab active:cursor-grabbing transition-colors duration-200 ${
          interactiveMode === 'pan' ? 'cursor-move' : ''
        }`}
        style={{
          backgroundImage: `radial-gradient(ellipse at center, rgba(30,41,59,0.15) 0%, rgba(15,23,42,0.95) 100%), 
                            radial-gradient(rgba(148,163,184,0.1) 1.5px, transparent 1.5px)`,
          backgroundSize: `100% 100%, ${32 * zoom}px ${32 * zoom}px`,
          backgroundPosition: `0 0, ${pan.x}px ${pan.y}px`,
        }}
      >
        {/* Scaled/Panned Container */}
        <div
          className="absolute origin-top-left"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* Render Connections SVGs behind scene cards */}
          <svg className="absolute top-0 left-0 pointer-events-none overflow-visible w-1 h-1">
            {renderConnections()}
          </svg>

          {/* Render Storyboard Node Cards */}
          {scenes.map((scene) => {
            const isSelected = selectedSceneId === scene.id;
            return (
              <div
                key={scene.id}
                id={`scene-node-${scene.id}`}
                onMouseDown={(e) => {
                  if (interactiveMode === 'select') {
                    startNodeDrag(e, scene.id);
                  }
                }}
                style={{
                  left: `${scene.position.x}px`,
                  top: `${scene.position.y}px`,
                  width: '280px',
                }}
                className={`absolute group bg-slate-900 border-[1.5px] rounded-xl overflow-hidden shadow-2xl transition-all duration-150 ${
                  isSelected
                    ? 'border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.25)] ring-1 ring-emerald-400/30'
                    : 'border-slate-800 hover:border-slate-700 hover:shadow-[0_4px_16px_rgba(0,0,0,0.4)]'
                }`}
              >
                {/* Node Header Row */}
                <div className="bg-slate-950 px-3 py-2 flex items-center justify-between border-b border-slate-900 select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-slate-800 text-slate-300 font-mono text-xs font-bold rounded-md flex items-center justify-center border border-slate-700">
                      #{scene.index}
                    </span>
                    <span className="text-[11px] font-bold text-slate-200 max-w-[140px] truncate">
                      {scene.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      {scene.duration} Detik
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      scene.status === 'rendered' ? 'bg-emerald-400' :
                      scene.status === 'rendering' ? 'bg-amber-400 animate-pulse' :
                      scene.status === 'failed' ? 'bg-red-400' : 'bg-slate-500'
                    }`} />
                  </div>
                </div>

                {/* Node Preview Image */}
                <div className="relative h-32 bg-slate-950 flex items-center justify-center overflow-hidden">
                  {scene.imageUrl ? (
                    <img
                      src={scene.imageUrl}
                      alt={scene.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="text-[10px] font-mono text-slate-500 italic mb-1">Menunggu Rendering</div>
                      <div className="w-1.5 h-1.5 mx-auto bg-slate-700 rounded-full animate-bounce"></div>
                    </div>
                  )}

                  {/* Camera path label hover layer */}
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 px-2 py-0.5 rounded text-[9px] font-mono text-cyan-300 backdrop-blur-sm border border-cyan-500/20">
                    🎥 {scene.cameraMovement}
                  </div>
                </div>

                {/* Node Prompt Textbox Snippet */}
                <div className="p-3 bg-slate-900">
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                    {scene.prompt}
                  </p>
                  
                  {/* Style Chip & Model Identifier */}
                  <div className="mt-2.5 flex items-center justify-between gap-1 select-none text-[8.5px] font-mono">
                    <span className="text-cyan-400 bg-cyan-950/50 border border-cyan-900/40 px-1.5 py-0.5 rounded">
                      {scene.imageStyle}
                    </span>
                    <span className="text-slate-500 font-sans">
                      {scene.modelId.split('-')[0].toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Canvas Utility Corner Dashboard */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10 bg-slate-900/95 border border-slate-800 px-3 py-1.5 rounded-2xl shadow-2xl backdrop-blur-md">
        <button
          onClick={() => setZoom(Math.max(zoom - 0.1, 0.2))}
          className="p-1.5 text-slate-450 hover:text-emerald-400 hover:bg-slate-800 transition-colors rounded-lg"
          title="Zoom Out (Perkecil Skala Kanvas)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-xs font-mono font-bold text-slate-400 min-w-[32px] text-center">{Math.round(zoom * 100)}%</span>
        <button
          onClick={() => setZoom(Math.min(zoom + 0.1, 2.0))}
          className="p-1.5 text-slate-450 hover:text-emerald-400 hover:bg-slate-800 transition-colors rounded-lg"
          title="Zoom In (Perbesar Skala Kanvas)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <div className="h-4 w-[1px] bg-slate-800 mx-1"></div>
        <button
          onClick={resetCanvas}
          className="p-1.5 text-slate-450 hover:text-emerald-400 hover:bg-slate-800 transition-colors rounded-lg flex items-center justify-center"
          title="Reset Posisi & Zoom Kanvas Default"
        >
          <Maximize className="w-4 h-4" />
        </button>
        <div className="h-4 w-[1px] bg-slate-800 mx-1"></div>
        <button
          onClick={() => onAddSceneAtPosition(100, 400 + scenes.length * 80)}
          className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all rounded-lg flex items-center justify-center"
          title="Tambah Node Storyboard Baru"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Helper floating hint banner */}
      <div className="bg-slate-950/90 border-t border-slate-900 px-4 py-2 flex items-center justify-between text-[11px] text-slate-500 font-sans select-none pointer-events-auto">
        <div className="flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
          <span>Double-click background kanvas kosong untuk menambahkan Scene baru di koordinat kursor.</span>
        </div>
        <span className="hidden sm:inline font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-400">
          Scroll Mouse wheel = ZOOM • Klik-Seret = PAN
        </span>
      </div>
    </div>
  );
}
