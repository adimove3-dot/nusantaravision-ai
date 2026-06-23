import React, { useState, useRef, useEffect } from 'react';
import { TimelineTrack, Keyframe } from '../types';
import { Play, Pause, Square, Key, Music, Volume2, Video, Camera, Plus, Trash2, Sliders } from 'lucide-react';

interface TimelineEditorProps {
  tracks: TimelineTrack[];
  onUpdateTracks: (updated: TimelineTrack[]) => void;
  playheadPosition: number;
  onUpdatePlayhead: React.Dispatch<React.SetStateAction<number>>;
}

export default function TimelineEditor({
  tracks,
  onUpdateTracks,
  playheadPosition,
  onUpdatePlayhead
}: TimelineEditorProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'tracks' | 'keyframes'>('tracks');
  const [selectedKeyframe, setSelectedKeyframe] = useState<Keyframe | null>(null);
  
  // Base duration of timeline in seconds (e.g., 15s)
  const maxTimelineDuration = 15;
  const timelineRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Playback loop
  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      const loop = (time: number) => {
        const delta = (time - lastTimeRef.current) / 1000;
        lastTimeRef.current = time;
        
        onUpdatePlayhead((prev) => {
          let next = prev + delta;
          if (next >= maxTimelineDuration) {
            if (isLooping) {
              return 0;
            } else {
              setIsPlaying(false);
              return maxTimelineDuration;
            }
          }
          return next;
        });
        
        animationFrameRef.current = requestAnimationFrame(loop);
      };
      animationFrameRef.current = requestAnimationFrame(loop);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, isLooping, onUpdatePlayhead]);

  const handleTimelineScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const computedSec = Math.max(0, Math.min(maxTimelineDuration, (clickX / rect.width) * maxTimelineDuration));
    onUpdatePlayhead(parseFloat(computedSec.toFixed(2)));
  };

  // Draggable playhead
  const handlePlayheadMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const clickX = moveEvent.clientX - rect.left;
      const computedSec = Math.max(0, Math.min(maxTimelineDuration, (clickX / rect.width) * maxTimelineDuration));
      onUpdatePlayhead(parseFloat(computedSec.toFixed(2)));
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Add Keyframe preset helper variables
  const [keyframes, setKeyframes] = useState<Keyframe[]>([
    { id: 'k1', time: 1.5, value: 1.2, type: 'zoom' },
    { id: 'k2', time: 3.8, value: 45, type: 'pan' },
    { id: 'k3', time: 6.0, value: 180, type: 'rotation' },
    { id: 'k4', time: 10.5, value: 0.9, type: 'motion_intensity' }
  ]);

  const handleAddKeyframe = () => {
    const newKeyframe: Keyframe = {
      id: `kf-${Date.now()}`,
      time: Math.round(playheadPosition * 10) / 10,
      value: 1.0,
      type: 'zoom'
    };
    setKeyframes([...keyframes, newKeyframe]);
    setSelectedKeyframe(newKeyframe);
  };

  const handleUpdateKeyframeValue = (id: string, value: number) => {
    setKeyframes(keyframes.map(k => k.id === id ? { ...k, value } : k));
    if (selectedKeyframe && selectedKeyframe.id === id) {
      setSelectedKeyframe({ ...selectedKeyframe, value });
    }
  };

  const handleUpdateKeyframeType = (id: string, type: 'zoom' | 'pan' | 'rotation' | 'motion_intensity') => {
    setKeyframes(keyframes.map(k => k.id === id ? { ...k, type } : k));
    if (selectedKeyframe && selectedKeyframe.id === id) {
      setSelectedKeyframe({ ...selectedKeyframe, type });
    }
  };

  const handleRemoveKeyframe = (id: string) => {
    setKeyframes(keyframes.filter(k => k.id !== id));
    if (selectedKeyframe?.id === id) {
      setSelectedKeyframe(null);
    }
  };

  // Icon switcher for tracks
  const getTrackIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4 text-purple-400" />;
      case 'camera': return <Camera className="w-4 h-4 text-emerald-400" />;
      case 'audio_music': return <Music className="w-4 h-4 text-blue-400" />;
      default: return <Volume2 className="w-4 h-4 text-pink-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4 font-sans text-slate-200">
      
      {/* Playback Controls & Settings */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          {/* Controls */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-lg transition-all ${
              isPlaying ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => {
              setIsPlaying(false);
              onUpdatePlayhead(0);
            }}
            className="p-2 bg-slate-800 hover:bg-slate-705 border border-slate-700 rounded-lg text-slate-350 transition-colors"
          >
            <Square className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsLooping(!isLooping)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
              isLooping 
                ? 'bg-blue-500/15 border-blue-500/30 text-blue-400' 
                : 'bg-slate-800/60 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            Loop Playback: {isLooping ? 'Aktif' : 'Nonaktif'}
          </button>

          {/* Timestamp details */}
          <div className="ml-2 font-mono text-sm bg-slate-950/80 px-3 py-1 rounded-lg border border-slate-850">
            <span className="text-emerald-400 font-bold">{playheadPosition.toFixed(2)}s</span>
            <span className="text-slate-650 mx-1.5">/</span>
            <span className="text-slate-500">{maxTimelineDuration.toFixed(2)}s</span>
          </div>
        </div>

        {/* Tab Selection (Tracks config vs. Advanced keyframe interpolation) */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('tracks')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'tracks'
                ? 'bg-slate-800 text-slate-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Track Layer Multi
          </button>
          <button
            onClick={() => setActiveTab('keyframes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'keyframes'
                ? 'bg-slate-800 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" /> Keyframe Editor ({keyframes.length})
          </button>
        </div>
      </div>

      {activeTab === 'tracks' ? (
        <div className="flex flex-col gap-3">
          {/* Header Timing axis labels */}
          <div className="grid grid-cols-[160px_1fr] items-center text-[10px] font-mono font-bold text-slate-500 border-b border-slate-850 pb-2">
            <div className="pl-2">JUDUL TRACK</div>
            <div className="relative h-4 flex justify-between pr-4 select-none">
              {Array.from({ length: maxTimelineDuration + 1 }).map((_, i) => (
                <div key={`axis-${i}`} className="absolute" style={{ left: `${(i / maxTimelineDuration) * 100}%` }}>
                  <span>{i}s</span>
                  <div className="w-[1px] h-1.5 bg-slate-800 mx-auto mt-0.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Track Rows container */}
          <div className="flex flex-col gap-2.5 relative">
            {/* Draggable Red Playhead vertical line */}
            <div 
              className="absolute top-0 bottom-0 z-30 pointer-events-none transition-transform duration-75"
              style={{
                left: `calc(160px + (100% - 160px) * (${playheadPosition} / ${maxTimelineDuration}))`
              }}
            >
              <div className="w-[2px] h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] relative">
                <div 
                  onMouseDown={handlePlayheadMouseDown}
                  className="absolute -top-1 -left-[5px] w-3 h-3 bg-red-600 border border-white rounded-full cursor-col-resize pointer-events-auto" 
                />
              </div>
            </div>

            {tracks.map((track) => (
              <div 
                key={track.id} 
                className="grid grid-cols-[160px_1fr] items-stretch min-h-12 bg-slate-950/60 border border-slate-850/60 rounded-xl overflow-hidden shadow-sm"
              >
                {/* Track label cell */}
                <div className="bg-slate-950 px-3 py-2.5 flex items-center gap-2 border-r border-slate-900">
                  {getTrackIcon(track.type)}
                  <span className="text-xs font-bold text-slate-300 tracking-wide truncate max-w-[110px]">{track.name}</span>
                </div>

                {/* Track blocks column */}
                <div 
                  ref={timelineRef}
                  onClick={handleTimelineScrub}
                  className="relative h-full bg-slate-900/40 p-1 cursor-crosshair group duration-100"
                >
                  {/* Subtle Audio Waveform Grid for Music & SFX Tracks */}
                  {track.type.startsWith('audio') && (
                    <div className="absolute inset-x-2 inset-y-1.5 flex items-center justify-between gap-[3px] opacity-25 pointer-events-none">
                      {Array.from({ length: 42 }).map((_, waveIdx) => (
                        <div 
                          key={`wave-${track.id}-${waveIdx}`} 
                          className={`w-1 rounded-sm ${track.type === 'audio_music' ? 'bg-blue-400' : 'bg-pink-400'}`}
                          style={{ height: `${Math.sin(waveIdx * 0.4) * 15 + 20 + Math.random() * 8}px` }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Dynamic Blocks */}
                  {track.items.map((item) => {
                    const blockLeft = (item.start / maxTimelineDuration) * 100;
                    const blockWidth = (item.duration / maxTimelineDuration) * 100;
                    return (
                      <div
                        key={item.id}
                        className="absolute top-1 bottom-1 rounded-lg px-2.5 py-1.5 text-[10.5px] font-semibold border shadow-md flex items-center justify-between truncate cursor-grab"
                        style={{
                          left: `${blockLeft}%`,
                          width: `${blockWidth}%`,
                          backgroundColor: `${track.color}15`,
                          borderColor: `${track.color}40`,
                          color: track.color
                        }}
                      >
                        <span className="font-sans truncate">{item.title}</span>
                        <span className="text-[9px] font-mono opacity-60">({item.duration}s)</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-slate-550 italic pl-2.5 flex justify-between">
            <span>💡 Transisi video dihitung otomatis berdasarkan tumpang tindih visual track.</span>
            <span>Gunakan tombol play untuk melihat simulasi playhead.</span>
          </div>
        </div>
      ) : (
        /* Keyframe Matrix Panel */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Keyframe List Column */}
          <div className="md:col-span-1 border border-slate-850 bg-slate-950/70 p-4 rounded-xl flex flex-col gap-3 h-[250px] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-850">
              <span className="text-xs font-bold text-slate-350 tracking-wide uppercase">Daftar Keyframe</span>
              <button
                onClick={handleAddKeyframe}
                className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold rounded-md border border-emerald-500/20 flex items-center gap-1 transition-all"
              >
                <Plus className="w-3 h-3" /> Tambah @ {playheadPosition.toFixed(1)}s
              </button>
            </div>

            {keyframes.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500 font-sans italic">Belum ada keyframe ditambahkan.</div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {keyframes
                  .sort((a,b) => a.time - b.time)
                  .map((k) => (
                    <button
                      key={k.id}
                      onClick={() => setSelectedKeyframe(k)}
                      className={`w-full px-3 py-2 rounded-lg text-left text-xs flex items-center justify-between border transition-all ${
                        selectedKeyframe?.id === k.id
                          ? 'bg-emerald-505/10 border-emerald-500/40 text-emerald-300 font-bold'
                          : 'bg-slate-900/60 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rotate-45 bg-emerald-400 rounded-sm"></span>
                        <span className="font-mono text-[11px]">{k.time.toFixed(1)}s</span>
                        <span className="capitalize text-[10px] opacity-80">({k.type})</span>
                      </div>
                      <span className="font-mono text-[10.5px] opacity-70">Val: {k.value}</span>
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Keyframe Config Column */}
          <div className="md:col-span-2 border border-slate-850 bg-slate-950/70 p-4 rounded-xl flex flex-col justify-between h-[250px]">
            {selectedKeyframe ? (
              <div className="flex flex-col gap-3.5 h-full relative">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-200">PROPERTI KEYFRAME @ {selectedKeyframe.time} VELOSITAS</span>
                  </div>
                  <button
                    onClick={() => handleRemoveKeyframe(selectedKeyframe.id)}
                    className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded-lg text-slate-500 transition-colors"
                    title="Hapus Keyframe"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Properties Slider Edit form */}
                <div className="flex flex-col gap-3 flex-1 justify-center">
                  <div className="grid grid-cols-3 gap-3">
                    <label className="text-xs text-slate-400 font-semibold self-center">Tipe Parameter</label>
                    <div className="col-span-2 flex flex-wrap gap-1.5">
                      {(['zoom', 'pan', 'rotation', 'motion_intensity'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => handleUpdateKeyframeType(selectedKeyframe.id, t)}
                          className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold border transition-all ${
                            selectedKeyframe.type === t
                              ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300'
                              : 'bg-slate-900 border-slate-800 text-slate-400'
                          }`}
                        >
                          {t.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Value slide adjustment */}
                  <div className="grid grid-cols-3 gap-3 mt-1">
                    <label className="text-xs text-slate-400 font-semibold self-center">Intensitas Nilai</label>
                    <div className="col-span-2 flex items-center gap-3">
                      <input
                        type="range"
                        min={selectedKeyframe.type === 'rotation' ? '0' : '0.1'}
                        max={selectedKeyframe.type === 'rotation' ? '360' : '5.0'}
                        step={selectedKeyframe.type === 'rotation' ? '5' : '0.1'}
                        value={selectedKeyframe.value}
                        onChange={(e) => handleUpdateKeyframeValue(selectedKeyframe.id, parseFloat(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                      />
                      <span className="font-mono text-xs font-semibold bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-emerald-400 min-w-[50px] text-center">
                        {selectedKeyframe.value}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 bg-slate-900/60 p-2 rounded-lg border border-slate-850/60 leading-relaxed font-sans">
                  <strong>ℹ️ Efek Interpolasi:</strong> NusantaraVision AI secara dinamis menerapkan kurva Bézier S-curve yang menghasilkan pergerakan transisi yang lembut, meminimalisir frame jitter pada cinematic rendering.
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 font-sans gap-2 text-center">
                <Sliders className="w-8 h-8 text-slate-600 animate-pulse" />
                <span className="text-xs italic">Pilih salah satu keyframe di tab kiri atau set playhead posisi lalu klik "Tambah" untuk melihat visualisasi dan mengedit korelasi kinematik.</span>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
