import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Paintbrush, 
  Sliders, 
  CornerUpRight, 
  Download, 
  Trash2, 
  FolderPlus, 
  Check, 
  Plus, 
  Search, 
  Grid, 
  List, 
  Star, 
  RefreshCw, 
  X, 
  FileJson, 
  FolderArchive, 
  Layers, 
  Zap, 
  HelpCircle,
  Eye,
  SlidersHorizontal,
  Info,
  Play,
  RotateCcw,
  Copy,
  ChevronRight,
  TrendingUp,
  Flame,
  MousePointerClick
} from 'lucide-react';
import JSZip from 'jszip';
import { hasActiveApiKey } from '../utils/aiProviders';

interface GeneratedImage {
  id: string;
  prompt: string;
  negativePrompt: string;
  style: string;
  imageUrl: string;
  mode: 'Text-to-Image' | 'Image-to-Image' | 'Sketch-to-Image' | 'Inpainting' | 'Outpainting';
  seed: string;
  cfgScale: number;
  samplingSteps: number;
  aspectRatio: string;
  resolution: string;
  upscaler: string;
  isFavorite: boolean;
  date: string;
  promptWeight: number;
}

interface QueuedTask {
  id: string;
  prompt: string;
  style: string;
  mode: string;
  progress: number;
  status: 'Waiting' | 'Running' | 'Completed' | 'Failed';
  aspectRatio: string;
  seed: string;
  eta: number; // seconds
}

// Preset positive prompts to fuel the creative studio
const PROMPT_PRESETS = [
  {
    title: 'Surreal Cloud Temple',
    prompt: 'Breathtaking ancient temple floating inside majestic golden cumulus clouds, high latitude visual architecture with Javanese stupa structures, celestial sunbeams, cinematic volumetric lighting, Unreal Engine 5 render.',
    negative: 'blurry, modern buildings, low quality, noise, deformed, cars'
  },
  {
    title: 'Neo-Jakarta Cyberpunk Gateway',
    prompt: 'Atmospheric Batavia cyberpunk alley in 2077, glowing Indonesian Batik laser holograms hanging, towering megastructures reflecting on wet asphalt from rain, deep teal and orange tint, extreme focal detail.',
    negative: 'ugly, deformed hands, duplicate, vintage photo, low-res landscape'
  },
  {
    title: 'Fantasy Elven Borobudur',
    prompt: 'Ethereal fantasy Borobudur sanctuary populated by ancient light elven elders, glowing blue runes carved into volcanic rocks, giant luminescent cherry blossom roots intertwined, epic fantasy masterwork, 8k digital art.',
    negative: 'bad human anatomy, extra legs, bad perspective, monochromatic'
  },
  {
    title: 'Anime Shinto Horizon',
    prompt: 'Stunning Makoto Shinkai style digital painting of a high-tech train station overlooking Bali hills, towering clouds towering over the turquoise ocean, lens flare, saturated hand-painted sunset colors, masterpiece.',
    negative: 'realistic photograph, 3d, monochrome, dark theme, low resolution'
  },
  {
    title: 'Retro-Futuristic Apollo Lander',
    prompt: 'Vaporwave aesthetics moon base, chrome structures with pink and violet neon trims, Apollo lander wrapped in gold foil, giant tropical palm tree inside glass oxygen domes, grid-mapped floor, retro 1980s retro-future.',
    negative: 'photorealistic, medieval, grimy, muddy colors, pixelated'
  }
];

// Styles Library presets
const STYLE_LIBRARY = [
  { 
    id: 'Photorealistic', 
    name: 'Photorealistic', 
    desc: 'Ultra-realistic detail, natural sensor noise, 35mm lens rendering', 
    keywords: '8k resolution, raw photo, realistic textures, highly detailed, photorealistic',
    thumb: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Cinematic', 
    name: 'Cinematic', 
    desc: 'Anamorphic lens flare, high contrast shadows, blockbuster grade grading', 
    keywords: 'cinematic lighting, anamorphic lens flare, 35mm film grain, cinematic composition, award-winning cinematography',
    thumb: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Anime', 
    name: 'Anime & Manga', 
    desc: 'Crisp cel-shaded character illustrations and atmospheric skies', 
    keywords: 'anime visual key, Studio Ghibli, hand drawn digital illustration, colorful cel shading, beautiful dynamic skies',
    thumb: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Fantasy', 
    name: 'Fantasy Magic', 
    desc: 'Ethereal concept art matching RPG screens and epic fairy tales', 
    keywords: 'high fantasy concept art, mystical glow, epic landscape, intricate digital painting, majestic colors',
    thumb: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Cyberpunk', 
    name: 'Cyberpunk Retro', 
    desc: 'Over-saturated magenta and cyan glowing neons, wet city aesthetics', 
    keywords: 'cyberpunk neon glowing streets, rainy night shadows, holographic advertising, futuristic metropolis',
    thumb: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Watercolor', 
    name: 'Watercolor Blend', 
    desc: 'Soft paper textures, delicate paint splatters, flowing pastel pigments', 
    keywords: 'watercolor painting, soft canvas texture, flowing gradients, artistic pigment bleed, cozy aesthetic',
    thumb: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Oil Painting', 
    name: 'Classic Oil Paint', 
    desc: 'Thick impasto brush strokes, Renaissance textures, rich warm pigment', 
    keywords: 'oil on canvas painting, thick impasto textures, classical fine art, heavy brush strokes, rustic feel',
    thumb: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: 'Pixel Art', 
    name: 'Retro Pixel Art', 
    desc: 'Crisp 16-bit color charts and vintage console screen structures', 
    keywords: '8-bit retro pixel art style, hand-placed pixels, vibrant game color pallete, low resolution grid',
    thumb: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=300&auto=format&fit=crop&q=70'
  },
  { 
    id: '3D Render', 
    name: '3D Octane Render', 
    desc: 'Crisp volumetric glass, subsurface scattering, futuristic clay toys', 
    keywords: 'octane 3d render, claymation style, polished surfaces, subsurface scattering depth, volumetric glass, soft shadow',
    thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=70'
  }
];

// Beautiful Unsplash stock images mapped to search tags for extreme realism
const STYLE_IMAGE_STOCKS: { [key: string]: string[] } = {
  'Photorealistic': [
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501183007986-d0d080b147f9?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80'
  ],
  'Cinematic': [
    'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80'
  ],
  'Anime': [
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80'
  ],
  'Fantasy': [
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1535663116196-4d2222d4c062?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500627869374-13cd993b1115?w=800&auto=format&fit=crop&q=80'
  ],
  'Cyberpunk': [
    'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1504051771394-dd2e66b2e08f?w=800&auto=format&fit=crop&q=80'
  ],
  'Watercolor': [
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80'
  ],
  'Oil Painting': [
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579783928121-7a13d66a2a6a?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1459908676235-d5f02a50184b?w=800&auto=format&fit=crop&q=80'
  ],
  'Pixel Art': [
    'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80'
  ],
  '3D Render': [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&auto=format&fit=crop&q=80'
  ]
};

const INITIAL_IMAGES: GeneratedImage[] = [
  {
    id: 'img-1',
    prompt: 'Ultra high-definition Javanese cyber punk street with ancient stupa structures and electric hover vehicles.',
    negativePrompt: 'blurry, distorted, painting look, deformed, ugly',
    style: 'Cyberpunk',
    imageUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=800&auto=format&fit=crop&q=80',
    mode: 'Text-to-Image',
    seed: '143920492',
    cfgScale: 8.5,
    samplingSteps: 35,
    aspectRatio: '16:9',
    resolution: '1920x1080',
    upscaler: 'None',
    isFavorite: true,
    date: '2026-06-22 09:12',
    promptWeight: 1.2
  },
  {
    id: 'img-2',
    prompt: 'Photorealistic portait of Indonesian elite creative lead wearing glowing cyberpunk high collar vest, deep dark brown eyes',
    negativePrompt: 'oversaturate, illustration, 3d render, poor quality',
    style: 'Photorealistic',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    mode: 'Image-to-Image',
    seed: '948201948',
    cfgScale: 7.0,
    samplingSteps: 40,
    aspectRatio: '1:1',
    resolution: '1024x1024',
    upscaler: 'RealESRGAN-2x',
    isFavorite: false,
    date: '2026-06-22 09:45',
    promptWeight: 1.0
  },
  {
    id: 'img-3',
    prompt: 'Watercolor painting representing lush Bali ricefields under golden epic sun rays, ancient magical vibes.',
    negativePrompt: 'neon, futuristic, dark, black and white',
    style: 'Watercolor',
    imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&fit=crop&q=80',
    mode: 'Text-to-Image',
    seed: '573920184',
    cfgScale: 6.5,
    samplingSteps: 25,
    aspectRatio: '16:9',
    resolution: '1920x1080',
    upscaler: 'None',
    isFavorite: true,
    date: '2026-06-22 10:02',
    promptWeight: 1.1
  }
];

export default function AIImageStudio() {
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

  // Current active mode
  const [activeMode, setActiveMode] = useState<'txt2img' | 'img2img' | 'sketch2img' | 'inpainting' | 'outpainting'>('txt2img');

  // Prompts & Style states
  const [positivePrompt, setPositivePrompt] = useState<string>('');
  const [negativePrompt, setNegativePrompt] = useState<string>('');
  const [promptWeight, setPromptWeight] = useState<number>(1.2);
  const [activeStyle, setActiveStyle] = useState<string>('Cinematic');
  const [promptHistory, setPromptHistory] = useState<string[]>([
    'Cyberpunk batik jacket model overlooking Jakarta skyline in rain',
    'Ethereal floating stupa over mist, photorealistic high contrast',
    'Pixel art representation of ancient Borobudur gate, glowing lanterns'
  ]);
  const [favoritePrompts, setFavoritePrompts] = useState<Array<{ text: string; keywords: string }>>([
    { text: 'Cinematic wide frame of flying Garuda bird made of glowing blue plasma energy', keywords: 'Fantasy, Cinematic' },
    { text: 'A digital oil portrait of Indonesian warrior with golden cyber crown', keywords: 'Oil Painting, Fantasy' }
  ]);

  // Generation Settings
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '2:3'>('16:9');
  const [seed, setSeed] = useState<string>('Random');
  const [cfgScale, setCfgScale] = useState<number>(7.5);
  const [samplingSteps, setSamplingSteps] = useState<number>(30);
  const [batchCount, setBatchCount] = useState<number>(1);
  const [upscaler, setUpscaler] = useState<'None' | 'RealESRGAN-2x' | 'RealESRGAN-4x' | 'Supreme-AI-4K'>('None');

  // Image Gallery & version states
  const [images, setImages] = useState<GeneratedImage[]>(INITIAL_IMAGES);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStyle, setFilterStyle] = useState<string>('All');
  
  // Versions Comparator fields
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareImageA, setCompareImageA] = useState<GeneratedImage | null>(null);
  const [compareImageB, setCompareImageB] = useState<GeneratedImage | null>(null);
  const [wipePosition, setWipePosition] = useState<number>(50); // percentage for hover wipe slider

  // Queue Processing list
  const [queue, setQueue] = useState<QueuedTask[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Drawing Canvas refs for Sketch/Inpainting
  const sketchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const [brushColor, setBrushColor] = useState<string>('#10B981');
  const [brushSize, setBrushSize] = useState<number>(8);
  const [sketchInfluence, setSketchInfluence] = useState<number>(0.7);

  // Inpainting specific States
  const inpaintCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inpaintImage, setInpaintImage] = useState<string | null>('https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=82');
  const [img2imgBase, setImg2imgBase] = useState<string | null>('https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=82');
  const [denoisingStrength, setDenoisingStrength] = useState<number>(0.65);

  // Outpainting Directions
  const [outpaintSides, setOutpaintSides] = useState<{ top: boolean; bottom: boolean; left: boolean; right: boolean }>({
    top: false,
    bottom: false,
    left: true,
    right: true
  });

  // Telemetry simulation values
  const [vramUsage, setVramUsage] = useState<number>(12.4);
  const [gpuTemp, setGpuTemp] = useState<number>(68);
  const [activeGpuNode, setActiveGpuNode] = useState<string>('Nusantara-A100-Nodes-04');

  // Interactive interval to fluctuate telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setVramUsage(prev => {
        const delta = (Math.random() - 0.5) * 0.4;
        return Math.max(8.0, Math.min(15.9, parseFloat((prev + delta).toFixed(2))));
      });
      setGpuTemp(prev => {
        const delta = Math.round((Math.random() - 0.5) * 2);
        return Math.max(60, Math.min(82, prev + delta));
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Set up blank canvas on whiteboard mounting
  useEffect(() => {
    if (activeMode === 'sketch2img' && sketchCanvasRef.current) {
      initSketchCanvas();
    }
    if (activeMode === 'inpainting' && inpaintCanvasRef.current) {
      initInpaintCanvas();
    }
  }, [activeMode, sketchCanvasRef.current, inpaintCanvasRef.current, inpaintImage]);

  const initSketchCanvas = () => {
    const canvas = sketchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const initInpaintCanvas = () => {
    const canvas = inpaintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (inpaintImage) {
      const img = new Image();
      img.src = inpaintImage;
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
    }
  };

  // Sketch Drawing Functions
  const handleSketchMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    drawSketch(e);
  };

  const handleSketchMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    drawSketch(e);
  };

  const drawSketch = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = sketchCanvasRef.current || inpaintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get mouse positions relative to canvas bounding box
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';

    if (activeMode === 'inpainting') {
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)'; // Semi-transparent red overlay as mask
    } else {
      ctx.strokeStyle = brushColor;
    }

    if (e.type === 'mousedown') {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const handleSketchMouseUp = () => {
    isDrawingRef.current = false;
  };

  const clearSketch = () => {
    initSketchCanvas();
  };

  const clearInpaintMask = () => {
    initInpaintCanvas();
  };

  // Custom presets triggerer
  const handleSelectPreset = (preset: typeof PROMPT_PRESETS[0]) => {
    setPositivePrompt(preset.prompt);
    setNegativePrompt(preset.negative);
  };

  // Preset Style applier
  const handleSelectStyle = (styleId: string) => {
    setActiveStyle(styleId);
    const styleObj = STYLE_LIBRARY.find(s => s.id === styleId);
    if (styleObj && positivePrompt.length > 0) {
      // Append if not exists
      if (!positivePrompt.includes(styleObj.keywords)) {
        // Remove prior style keywords if matching
        let cleanPrompt = positivePrompt;
        STYLE_LIBRARY.forEach(s => {
          cleanPrompt = cleanPrompt.replace(`, ${s.keywords}`, '').replace(s.keywords, '');
        });
        setPositivePrompt(`${cleanPrompt.trim()}, ${styleObj.keywords}`);
      }
    } else if (styleObj) {
      setPositivePrompt(styleObj.keywords);
    }
  };

  // Image Drag-and-drop and uploads
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'img2img' | 'inpaint') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      if (type === 'img2img') {
        setImg2imgBase(url);
      } else {
        setInpaintImage(url);
      }
    }
  };

  // Start Generation Core
  const handleTriggerGenerate = () => {
    if (!positivePrompt) return;

    // Create tasks based on Batch Count
    const newTasks: QueuedTask[] = [];
    const seedVal = seed === 'Random' ? String(Math.floor(Math.random() * 999999999)) : seed;

    for (let i = 0; i < batchCount; i++) {
      const currentSeed = String(Number(seedVal) + i);
      newTasks.push({
        id: `task-${Date.now()}-${i}`,
        prompt: positivePrompt,
        style: activeStyle,
        mode: activeMode === 'txt2img' ? 'Text-to-Image' 
            : activeMode === 'img2img' ? 'Image-to-Image'
            : activeMode === 'sketch2img' ? 'Sketch-to-Image'
            : activeMode === 'inpainting' ? 'Inpainting' : 'Outpainting',
        progress: 0,
        status: 'Waiting',
        aspectRatio: aspectRatio,
        seed: currentSeed,
        eta: samplingSteps * 0.15 + 2 // ETA in seconds
      });
    }

    setQueue(prev => [...prev, ...newTasks]);
    
    // Add to prompt history list
    if (!promptHistory.includes(positivePrompt)) {
      setPromptHistory(prev => [positivePrompt, ...prev.slice(0, 15)]);
    }

    // Trigger processing
    setIsProcessing(true);
  };

  // Simulated queue scheduler loop
  useEffect(() => {
    if (queue.length === 0) {
      setIsProcessing(false);
      return;
    }

    const running = queue.find(t => t.status === 'Running');
    if (running) return; // Wait for active job to finish

    const nextWaitingIdx = queue.findIndex(t => t.status === 'Waiting');
    if (nextWaitingIdx === -1) {
      setIsProcessing(false);
      return;
    }

    // High performance model tick to run queue sequentially or concurrently
    const taskToRun = queue[nextWaitingIdx];
    
    // Set status to Running
    setQueue(prev => prev.map(t => t.id === taskToRun.id ? { ...t, status: 'Running', progress: 5 } : t));

    let progressIntervalTick = 0;
    const totalSteps = samplingSteps;
    const intervalTimer = setInterval(() => {
      progressIntervalTick += 1;
      const percent = Math.min(99, Math.round((progressIntervalTick / totalSteps) * 100));
      
      setQueue(prev => prev.map(t => {
        if (t.id === taskToRun.id) {
          return { ...t, progress: percent };
        }
        return t;
      }));

      // Complete generator
      if (progressIntervalTick >= totalSteps) {
        clearInterval(intervalTimer);
        
        // Formulated Unsplash mock select that matches visual style
        const imageBucket = STYLE_IMAGE_STOCKS[taskToRun.style] || STYLE_IMAGE_STOCKS['Cinematic'];
        const selectedImg = imageBucket[Math.floor(Math.random() * imageBucket.length)];

        const completedImage: GeneratedImage = {
          id: `img-gen-${Date.now()}`,
          prompt: taskToRun.prompt,
          negativePrompt: negativePrompt || 'low resolution, blurred, dark shadows, deformed perspective',
          style: taskToRun.style,
          imageUrl: selectedImg,
          mode: taskToRun.mode as any,
          seed: taskToRun.seed,
          cfgScale: cfgScale,
          samplingSteps: samplingSteps,
          aspectRatio: taskToRun.aspectRatio,
          resolution: taskToRun.aspectRatio === '16:9' ? '1920x1080' 
                   : taskToRun.aspectRatio === '9:16' ? '1080x1920'
                   : '1024x1024',
          upscaler: upscaler,
          isFavorite: false,
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          promptWeight: promptWeight
        };

        // Add to images state and remove/complete task
        setImages(prev => [completedImage, ...prev]);
        setQueue(prev => prev.filter(t => t.id !== taskToRun.id));
      }
    }, 70); // Rapid tick for fluid feedback

  }, [queue, isProcessing]);

  // Gallery manipulation Actions
  const handleToggleFavorite = (id: string) => {
    setImages(prev => prev.map(img => img.id === id ? { ...img, isFavorite: !img.isFavorite } : img));
  };

  const handleDeleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
    if (compareImageA?.id === id) setCompareImageA(null);
    if (compareImageB?.id === id) setCompareImageB(null);
  };

  // Star / unstar prompt string favorites
  const handleTogglePromptFavorite = (promptText: string) => {
    const isFav = favoritePrompts.some(p => p.text === promptText);
    if (isFav) {
      setFavoritePrompts(prev => prev.filter(p => p.text !== promptText));
    } else {
      setFavoritePrompts(prev => [...prev, { text: promptText, keywords: activeStyle }]);
    }
  };

  // Interactive comparative view launcher
  const handleOpenComparison = (img: GeneratedImage) => {
    setCompareImageA(img);
    // Find another image from same style/prompt or any other to compare
    const match = images.find(i => i.id !== img.id && i.style === img.style) || images.find(i => i.id !== img.id);
    if (match) {
      setCompareImageB(match);
    }
    setCompareMode(true);
  };

  // PNG/JPG/WEBP Canvas Exporter
  const handleDownloadSingleImage = async (img: GeneratedImage, format: 'png' | 'jpeg' | 'webp') => {
    try {
      // Create canvas context to export with correct image format headers
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const imageNode = new Image();
      imageNode.src = img.imageUrl;
      imageNode.crossOrigin = 'anonymous'; // Avoid CORS tainted canvas problems
      imageNode.onload = () => {
        canvas.width = imageNode.naturalWidth || 1024;
        canvas.height = imageNode.naturalHeight || 1024;
        if (ctx) {
          ctx.drawImage(imageNode, 0, 0);
          const mime = format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';
          const dataUrl = canvas.toDataURL(mime);
          
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = `NusantaraVision_Image_${img.id}.${format}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
      };
    } catch (e) {
      // Fallback straight standard browser tab download
      const a = document.createElement('a');
      a.href = img.imageUrl;
      a.target = '_blank';
      a.download = `NusantaraVision_${img.id}.jpg`;
      a.click();
    }
  };

  // ZIP Batch exporter using JSZip to wrap all images in a zip stream
  const handleExportBatchZip = async () => {
    const zip = new JSZip();
    const activeResults = getFilteredImages();
    
    if (activeResults.length === 0) return;

    // Load each image in canvas array
    const folder = zip.folder('Nusantara_AI_Images');
    
    const fetchPromises = activeResults.map(async (img, index) => {
      try {
        const response = await fetch(img.imageUrl);
        const blob = await response.blob();
        folder?.file(`NusantaraImage_${index + 1}_ID-${img.id}.jpg`, blob);
      } catch (e) {
        // Fallback or text mapping
      }
    });

    await Promise.all(fetchPromises);
    
    // Add batch JSON metadata as well 
    const metaDataString = JSON.stringify(activeResults.map(i => ({
      id: i.id,
      prompt: i.prompt,
      seed: i.seed,
      cfgScale: i.cfgScale,
      steps: i.samplingSteps,
      aspectRatio: i.aspectRatio,
      resolution: i.resolution,
      style: i.style
    })), null, 2);
    zip.file('metadata_manifest.json', metaDataString);

    // Generate blob and auto-trigger file saver
    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NusantaraVision_ImageBatch_Export.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Single metadata JSON exporter
  const handleExportMetadataJson = (img: GeneratedImage) => {
    const meta = {
      applet: 'NusantaraVision AI Workspace Console',
      phase: '12.0 - AI Image Studio',
      imageMeta: {
        id: img.id,
        prompt: img.prompt,
        negativePrompt: img.negativePrompt,
        style: img.style,
        mode: img.mode,
        seed: img.seed,
        cfgScale: img.cfgScale,
        steps: img.samplingSteps,
        aspectRatio: img.aspectRatio,
        resolution: img.resolution,
        promptWeight: img.promptWeight,
        upscaler: img.upscaler,
        generatedTimestamp: img.date
      }
    };

    const blob = new Blob([JSON.stringify(meta, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NusantaraVision_Metadata_Image_${img.id}.json`;
    a.click();
  };

  // Filter and search gallery logic
  const getFilteredImages = () => {
    return images.filter(img => {
      const matchSearch = img.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          img.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          img.mode.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchStyle = filterStyle === 'All' ? true : img.style === filterStyle;
      return matchSearch && matchStyle;
    });
  };

  const filteredImages = getFilteredImages();

  return (
    <div className="flex flex-col gap-6" id="ai-image-studio-workspace">
      
      {/* HUD Controller Head Panel */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 font-mono text-[10px] font-bold rounded-md uppercase tracking-wider">PHASE 12.0 READY</span>
            <h2 className="text-md font-bold text-slate-100 tracking-wider font-sans select-none flex items-center gap-1.5 uppercase">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" /> AI Image Studio Workspace
            </h2>
          </div>
          <p className="text-[11px] text-slate-550 mt-1">Multi-modal generative engine incorporating Sketch-to-Image, Prompt presets, real-time VRAM monitors, and version wipes.</p>
        </div>

        {/* Telemetry GPU Stats HUD */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[9px] uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> GPU Active Node
            </div>
            <div className="text-cyan-400 font-bold truncate max-w-[170px]">{activeGpuNode}</div>
          </div>
          
          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[9px] uppercase tracking-widest">GPU Temp</div>
            <div className="text-rose-400 font-bold">{gpuTemp}°C</div>
          </div>

          <div className="bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl font-mono text-[10.5px]">
            <div className="text-slate-500 text-[9px] uppercase tracking-widest">VRAM Reserve</div>
            <div className="text-emerald-400 font-bold">{vramUsage} / 16.0 GB</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Direct control inputs & Settings block (Col Span: 5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Main Gen Modalities Switch Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 flex flex-col gap-3.5 shadow-xl">
            <span className="text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase select-none">AI Generative Engine Mode</span>
            
            <div className="grid grid-cols-5 bg-slate-950/70 p-1 rounded-xl gap-0.5 border border-slate-850">
              {[
                { id: 'txt2img', label: 'T2I', desc: 'Text-to-Image', icon: <Sparkles className="w-3.5 h-3.5" /> },
                { id: 'img2img', label: 'I2I', desc: 'Image-to-Image', icon: <ImageIcon className="w-3.5 h-3.5" /> },
                { id: 'sketch2img', label: 'Sketch', desc: 'Sketch-to-Image', icon: <Paintbrush className="w-3.5 h-3.5" /> },
                { id: 'inpainting', label: 'Inpaint', desc: 'Inpainting Mash', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                { id: 'outpainting', label: 'Outpaint', desc: 'Outpainting borders', icon: <CornerUpRight className="w-3.5 h-3.5" /> }
              ].map((m) => {
                const isActive = activeMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMode(m.id as any)}
                    className={`flex flex-col items-center justify-center py-2.5 px-0.5 rounded-lg border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-tr from-cyan-500/10 to-emerald-500/10 border-cyan-500/35 text-cyan-400 shadow-sm'
                        : 'border-transparent text-slate-500 hover:text-slate-350 hover:bg-slate-900/50'
                    }`}
                    title={m.desc}
                  >
                    {m.icon}
                    <span className="text-[9.5px] font-bold mt-1 tracking-wider uppercase">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub-inputs dependent on modalities */}
            <div className="bg-slate-950/30 p-3 rounded-xl border border-slate-850/50">
              {activeMode === 'txt2img' && (
                <div className="text-[10.5px] text-emerald-400/80 font-sans leading-relaxed flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" /> Mode standard text-to-image. Tulis positive prompt untuk meracik imajinasi kreatif.
                </div>
              )}

              {activeMode === 'img2img' && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] text-cyan-400 font-bold">Image-to-Image Source</span>
                    <label className="text-[9.5px] font-mono text-emerald-400 hover:underline cursor-pointer">
                      Ganti Foto <input type="file" onChange={(e) => handleFileUpload(e, 'img2img')} className="hidden" accept="image/*" />
                    </label>
                  </div>
                  
                  {img2imgBase ? (
                    <div className="relative h-28 w-full bg-slate-950 rounded-lg overflow-hidden border border-slate-800 flex items-center justify-center">
                      <img src={img2imgBase} alt="Base img2img" className="h-full object-contain" />
                    </div>
                  ) : (
                    <div className="border border-dashed border-slate-800 p-6 rounded-lg text-center text-[11px] text-slate-500 select-none">
                      Silakan upload gambar awal sebagai blueprint panduan.
                    </div>
                  )}

                  <div className="flex flex-col gap-1 mt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono select-none">
                      <span className="text-slate-450 uppercase">Denoising Strength (Akurasi Kemiripan)</span>
                      <span className="text-cyan-400 font-bold">{denoisingStrength}</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="1.0"
                      step="0.05"
                      value={denoisingStrength}
                      onChange={(e) => setDenoisingStrength(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 my-1 cursor-ew-resize"
                    />
                    <div className="flex justify-between text-[8px] text-slate-650 font-mono">
                      <span>Mirip Asli (0.1)</span>
                      <span>Lebih Kreatif (1.0)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeMode === 'sketch2img' && (
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10.5px] text-emerald-400 font-bold">Whiteboard Interactive Sketchpad</span>
                    <button
                      onClick={clearSketch}
                      className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-red-400 hover:bg-slate-850"
                    >
                      Clear Canvas
                    </button>
                  </div>

                  <div className="flex justify-center">
                    <canvas
                      ref={sketchCanvasRef}
                      width={300}
                      height={180}
                      className="border border-slate-800 rounded bg-slate-950 cursor-crosshair touch-none"
                      onMouseDown={handleSketchMouseDown}
                      onMouseMove={handleSketchMouseMove}
                      onMouseUp={handleSketchMouseUp}
                      onMouseLeave={handleSketchMouseUp}
                    />
                  </div>

                  {/* Brush controls */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9.5px] font-mono text-slate-500">BRUSH COLOR</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {['#10B981', '#3B82F6', '#EC4899', '#EF4444', '#F59E0B', '#FFFFFF'].map((color) => (
                          <button
                            key={color}
                            onClick={() => setBrushColor(color)}
                            className={`w-4 h-4 rounded-full border transition-transform ${brushColor === color ? 'scale-120 border-white' : 'border-transparent'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[9.5px] font-mono text-slate-500">
                        <span>BRUSH SIZE</span>
                        <span className="text-white">{brushSize}px</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="24"
                        value={brushSize}
                        onChange={(e) => setBrushSize(parseInt(e.target.value))}
                        className="w-full accent-emerald-400 cursor-ew-resize"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[9.5px] font-mono text-slate-500">
                      <span>SKETCH INFLUENCE WEIGHT</span>
                      <span className="text-emerald-400">{(sketchInfluence * 100).toFixed(0)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="0.9"
                      step="0.05"
                      value={sketchInfluence}
                      onChange={(e) => setSketchInfluence(parseFloat(e.target.value))}
                      className="w-full accent-emerald-400 cursor-ew-resize"
                    />
                  </div>
                </div>
              )}

              {activeMode === 'inpainting' && (
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10.5px] text-amber-400 font-bold">Inpaint Mask Painter (Sikat Area)</span>
                    <div className="flex gap-1.5">
                      <label className="text-[8.5px] font-mono bg-slate-900 hover:bg-slate-850 px-2 py-0.5 rounded cursor-pointer">
                        Ganti Foto <input type="file" onChange={(e) => handleFileUpload(e, 'inpaint')} className="hidden" accept="image/*" />
                      </label>
                      <button
                        onClick={clearInpaintMask}
                        className="text-[8.5px] font-mono bg-slate-900 px-2 py-0.5 rounded text-red-400 hover:bg-slate-850"
                      >
                        Reset Background
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-center relative">
                    <canvas
                      ref={inpaintCanvasRef}
                      width={300}
                      height={180}
                      className="border border-slate-800 rounded bg-slate-950 cursor-crosshair touch-none"
                      onMouseDown={handleSketchMouseDown}
                      onMouseMove={handleSketchMouseMove}
                      onMouseUp={handleSketchMouseUp}
                      onMouseLeave={handleSketchMouseUp}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 pb-1">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-slate-500">BRUSH/MASK SIZE</span>
                      <input
                        type="range"
                        min="5"
                        max="35"
                        value={brushSize}
                        onChange={(e) => setBrushSize(parseInt(e.target.value))}
                        className="w-full accent-amber-500 cursor-ew-resize"
                      />
                    </div>
                    <div className="text-[9px] text-slate-500 flex flex-col justify-center leading-snug">
                      <span>• Gosok daerah gambar yang ingin diganti (ditandai merah transparan).</span>
                      <span>• Tulis di Prompt visual apa yang dicangkokkan di area tersebut.</span>
                    </div>
                  </div>
                </div>
              )}

              {activeMode === 'outpainting' && (
                <div className="flex flex-col gap-3.5">
                  <span className="text-[10.5px] text-purple-400 font-bold">Outpainting Canvas Expansion Directions</span>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'top', label: 'Batas Atas (Top)' },
                      { id: 'bottom', label: 'Batas Bawah (Bottom)' },
                      { id: 'left', label: 'Sisi Kiri (Left)' },
                      { id: 'right', label: 'Sisi Kanan (Right)' }
                    ].map((dir) => {
                      const isActive = outpaintSides[dir.id as keyof typeof outpaintSides];
                      return (
                        <button
                          key={dir.id}
                          onClick={() => setOutpaintSides(prev => ({ ...prev, [dir.id]: !isActive }))}
                          className={`py-2 px-1 border rounded-lg text-center text-[9px] font-bold cursor-pointer transition-all ${
                            isActive
                              ? 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                              : 'border-slate-850 bg-slate-950/40 text-slate-500 hover:bg-slate-900'
                          }`}
                        >
                          {dir.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="border border-dashed border-slate-800 p-3.5 rounded-lg text-center text-[10px] text-slate-500 select-none">
                    Mesin AI Nusantara akan memperluas frame outpainting keluar dengan detail latar belakang yang konsisten.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Prompt Studio Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 flex flex-col gap-4 shadow-xl">
            <div className="flex justify-between items-center select-none border-b border-slate-850 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-450 tracking-white uppercase select-none">Prompt Studio Consoles</span>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleTogglePromptFavorite(positivePrompt)}
                  disabled={!positivePrompt}
                  className={`p-1 rounded-lg text-slate-500 hover:text-amber-400 disabled:opacity-40`}
                  title="Simpan Prompt ke Favorit"
                >
                  <Star className={`w-4 h-4 ${favoritePrompts.some(p => p.text === positivePrompt) ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 font-sans">
              
              {/* Positive Prompt Text Area */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10.5px] font-mono text-slate-450">
                  <span className="text-emerald-400 font-bold uppercase tracking-wider">Positive Prompt</span>
                  <span>{positivePrompt.length} char</span>
                </div>
                <textarea
                  placeholder="Deskripsikan visual imajinatif Anda di sini..."
                  value={positivePrompt}
                  onChange={(e) => setPositivePrompt(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Negative Prompt Text Area */}
              <div className="flex flex-col gap-1">
                <span className="text-[10.5px] font-mono text-rose-400 font-bold uppercase tracking-wider">Negative Prompt</span>
                <textarea
                  placeholder="Materi yang ingin dikecualikan (e.g., blurry, bad hands, low resolution)..."
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-700 focus:outline-none"
                />
              </div>

              {/* Slider weight and Presets switcher */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[10.5px] font-mono">
                  <span className="text-slate-500">PROMPT GUIDANCE WEIGHT (CFG)</span>
                  <span className="text-emerald-400 font-bold">{cfgScale}</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="18.0"
                  step="0.5"
                  value={cfgScale}
                  onChange={(e) => setCfgScale(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-ew-resize"
                />
              </div>

              {/* Preset Prompts Buttons */}
              <div className="flex flex-col gap-2 border-t border-slate-850 pt-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">Creative Presets (Tinggal Klik)</span>
                
                <div className="flex flex-wrap gap-1.5 mt-0.5">
                  {PROMPT_PRESETS.map((preset) => (
                    <button
                      key={preset.title}
                      onClick={() => handleSelectPreset(preset)}
                      className="px-2 py-1 bg-slate-950 border border-slate-850/80 hover:bg-slate-855 rounded-lg text-[10px] text-slate-350 flex items-center gap-1 transition-colors hover:border-cyan-500 cursor-pointer"
                    >
                      <Plus className="w-3 h-3 text-cyan-400" /> {preset.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt History list */}
              {promptHistory.length > 0 && (
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">History Prompt Terakhir</span>
                  <div className="max-h-24 overflow-y-auto flex flex-col gap-1 mt-1 pr-1 bg-slate-950/40 p-1.5 rounded-lg border border-slate-850/40">
                    {promptHistory.map((hist, idx) => (
                      <div
                        key={idx}
                        onClick={() => setPositivePrompt(hist)}
                        className="text-[10px] text-slate-400 truncate hover:text-white cursor-pointer hover:bg-slate-900 p-1 px-1.5 rounded transition-colors"
                      >
                        {hist}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Favorites Prompt Drawer */}
              {favoritePrompts.length > 0 && (
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">Favorit Terkunci</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {favoritePrompts.map((fav, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          setPositivePrompt(fav.text);
                        }}
                        className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full hover:bg-slate-850 cursor-pointer"
                      >
                        {fav.text.substring(0, 30)}...
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Generation Settings Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 flex flex-col gap-4 shadow-xl select-none">
            <span className="text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase border-b border-slate-850 pb-2">Generation Configurations</span>
            
            <div className="flex flex-col gap-3 font-sans text-xs">
              
              {/* Aspect Ratio buttons */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Aspect Ratio Choice</span>
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { id: '1:1', label: '1:1', desc: 'Square' },
                    { id: '16:9', label: '16:9', desc: 'Cinema' },
                    { id: '9:16', label: '9:16', desc: 'Portrait' },
                    { id: '4:3', label: '4:3', desc: 'Photo' },
                    { id: '2:3', label: '2:3', desc: 'Mobile' }
                  ].map((r) => {
                    const isActive = aspectRatio === r.id;
                    return (
                      <button
                        key={r.id}
                        onClick={() => setAspectRatio(r.id as any)}
                        className={`flex flex-col items-center py-1.5 border rounded-lg transition-all cursor-pointer ${
                          isActive
                            ? 'bg-slate-950 border-cyan-400 text-cyan-400 font-bold'
                            : 'border-slate-850 bg-slate-950/40 text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <span className="text-[11px]">{r.label}</span>
                        <span className="text-[7.5px] uppercase font-mono text-slate-600 font-normal">{r.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seed customizable input */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">SEED ID</span>
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={seed}
                      onChange={(e) => setSeed(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1 px-2.5 text-xs text-slate-200 focus:outline-none"
                    />
                    <button
                      onClick={() => setSeed('Random')}
                      className="p-1 px-2 bg-slate-950 hover:bg-slate-850 border border-slate-850 rounded text-[10px] font-mono hover:text-cyan-400"
                      title="Set to Random Seed"
                    >
                      Rand
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">SAMPLING STEPS</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="15"
                      max="120"
                      step="5"
                      value={samplingSteps}
                      onChange={(e) => setSamplingSteps(parseInt(e.target.value))}
                      className="w-full accent-cyan-400 cursor-ew-resize"
                    />
                    <span className="text-xs font-mono font-bold text-slate-250 w-6.5 shrink-0 text-right">{samplingSteps}</span>
                  </div>
                </div>
              </div>

              {/* Batch count & Upscaling */}
              <div className="grid grid-cols-2 gap-4.5">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    <span>Batch Count</span>
                    <span className="text-cyan-400 font-bold">{batchCount}x</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="4"
                    value={batchCount}
                    onChange={(e) => setBatchCount(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 mt-1 cursor-ew-resize"
                  />
                  <span className="text-[8.5px] text-slate-550 select-none">Jumlah generate gambar sekali klik</span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Upscaler Model</span>
                  <select
                    value={upscaler}
                    onChange={(e) => setUpscaler(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-1.5 text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="None">Direct Render (1x)</option>
                    <option value="RealESRGAN-2x">RealESRGAN Detail-2x</option>
                    <option value="RealESRGAN-4x">RealESRGAN Anime-4x</option>
                    <option value="Supreme-AI-4K">Supreme-AI Elite-4K</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Validation warning when no API key exists */}
            {!apiKeyExists && (
              <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-center gap-2">
                <Info className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="font-medium">Please configure an AI Provider first.</span>
              </div>
            )}

            {/* Core trigger Button */}
            <button
              onClick={handleTriggerGenerate}
              disabled={isProcessing || !positivePrompt || !apiKeyExists}
              className={`w-full py-3.5 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 disabled:opacity-40 rounded-xl text-slate-950 text-xs font-black uppercase tracking-widest shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> Generasi AI Aktif...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-slate-950 fill-slate-950" /> Kirim ke Pipeline GPU
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column: Style library, Queue, Live Gallery (Col Span: 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Style Library Horizontal Ribbon preset */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
            <div className="flex justify-between items-center select-none border-b border-slate-850 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">Vibrant Styles Presets Library</span>
              <span className="text-[10px] font-bold text-cyan-400 font-mono">Gaya Terpilih: {activeStyle || 'Bawaan/Sesuai Prompt'}</span>
            </div>

            {/* Custom Carousel Slider grid */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto pr-1">
              {STYLE_LIBRARY.map((style) => {
                const isSelected = activeStyle === style.id;
                return (
                  <div
                    key={style.id}
                    onClick={() => handleSelectStyle(style.id)}
                    className={`cursor-pointer border rounded-xl overflow-hidden bg-slate-950 relative hover:border-cyan-500/50 transition-all text-left flex flex-col justify-between ${
                      isSelected ? 'ring-2 ring-cyan-500 border-transparent shadow-[0_0_12px_rgba(6,182,212,0.3)]' : 'border-slate-850'
                    }`}
                  >
                    <div className="h-11 w-full relative">
                      <img src={style.thumb} alt={style.name} className="w-full h-full object-cover opacity-85" referrerPolicy="no-referrer" />
                      {isSelected && (
                        <div className="absolute inset-0 bg-cyan-950/25 flex items-center justify-center">
                          <Check className="w-4 h-4 text-cyan-400 stroke-[3px]" />
                        </div>
                      )}
                    </div>
                    <div className="p-1.5 select-none">
                      <h5 className="font-bold text-[9.5px] truncate text-slate-200">{style.name}</h5>
                      <p className="text-[7.5px] text-slate-500 truncate leading-none mt-0.5">{style.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Processing Queue hud */}
          {queue.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col gap-3">
              <div className="flex justify-between items-center select-none">
                <span className="text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">Active AI Generation Queue</span>
                <span className="text-[9.5px] font-mono text-cyan-400 font-bold">{queue.length} Pekerjaan Antre</span>
              </div>

              <div className="flex flex-col gap-2.5">
                {queue.map((task) => (
                  <div key={task.id} className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex flex-col gap-2 relative">
                    <div className="flex items-center justify-between text-[11px] font-sans">
                      <div className="truncate pr-4">
                        <span className="font-bold text-slate-300">[{task.mode}]</span> <span className="text-slate-400 font-mono text-[10px] italic">"{task.prompt.substring(0, 50)}..."</span>
                      </div>
                      <div className="shrink-0">
                        {task.status === 'Running' ? (
                          <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-[9px] font-mono font-bold animate-pulse">Running {task.progress}%</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-600 text-[9px] font-mono">Waiting</span>
                        )}
                      </div>
                    </div>

                    {/* Progress indicators anim */}
                    {task.status === 'Running' && (
                      <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-850">
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full transition-all duration-100"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    )}

                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-650 select-none pb-0.5">
                      <span>Seed: {task.seed} • Ratio: {task.aspectRatio}</span>
                      <div className="flex items-center gap-2">
                        {task.status === 'Running' && <span>Pipeline: {activeGpuNode}</span>}
                        <button
                          onClick={() => setQueue(prev => prev.filter(t => t.id !== task.id))}
                          className="text-rose-400 hover:text-rose-300 hover:underline"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Comparison Component Wipe Bar overlay modal */}
          {compareMode && compareImageA && compareImageB && (
            <div className="bg-slate-900 border-2 border-cyan-500/30 rounded-2xl p-4 shadow-2xl flex flex-col gap-3 relative">
              <button
                onClick={() => setCompareMode(false)}
                className="absolute top-3 right-3 p-1 text-slate-400 hover:text-white bg-slate-950 border border-slate-850 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="border-b border-slate-850 pb-2">
                <span className="text-[10px] font-mono font-bold text-amber-400 tracking-wider uppercase">Interactive Version Slider Compare Tool</span>
                <p className="text-[9.5px] text-slate-500 leading-snug">Seka bar pembatas horizontal untuk membandingkan perbedaan detail rendering dari dua generasi.</p>
              </div>

              {/* Slider Wipe Canvas Container */}
              <div
                className="relative h-[310px] w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pos = ((e.clientX - rect.left) / rect.width) * 100;
                  setWipePosition(Math.max(0, Math.min(100, Math.round(pos))));
                }}
              >
                {/* Image A (Base underneath) */}
                <img
                  src={compareImageB.imageUrl}
                  alt="Version B"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Visual Label B (Bottom Right) */}
                <div className="absolute right-3 bottom-3 z-10 p-1.5 px-3 bg-slate-950/70 rounded border border-slate-800 font-mono text-[9px] text-slate-400">
                  VER B Seed: {compareImageB.seed} ({compareImageB.aspectRatio})
                </div>

                {/* Image A (Cropped overlay) */}
                <div
                  className="absolute inset-0 overflow-hidden border-r border-cyan-400"
                  style={{ width: `${wipePosition}%` }}
                >
                  <img
                    src={compareImageA.imageUrl}
                    alt="Version A"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: '100vw', maxWidth: 'none' }} // avoid scaling distortion when clipping width
                  />
                  
                  {/* Visual Label A (Bottom Left) */}
                  <div className="absolute left-3 bottom-3 z-10 p-1.5 px-3 bg-slate-950/70 rounded border border-slate-800 font-mono text-[9px] text-cyan-400">
                    VER A Seed: {compareImageA.seed} ({compareImageA.aspectRatio})
                  </div>
                </div>

                {/* Separator Line Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 pointer-events-none"
                  style={{ left: `${wipePosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-cyan-400 text-slate-950 rounded-full flex items-center justify-center shadow-lg font-bold text-[10px]">
                    ↔
                  </div>
                </div>
              </div>

              {/* Compare detailed properties metadata row */}
              <div className="grid grid-cols-2 gap-4 pb-1 text-[10.5px]">
                <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-850">
                  <span className="text-cyan-400 block font-mono text-[9.5px]">DETAIL VERSI A:</span>
                  <div className="truncate text-slate-200 mt-0.5 font-bold">"{compareImageA.prompt}"</div>
                  <div className="text-slate-500 text-[9px] mt-1">Steps: {compareImageA.samplingSteps} • Upscale: {compareImageA.upscaler} • CFG: {compareImageA.cfgScale}</div>
                </div>

                <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-850">
                  <span className="text-slate-400 block font-mono text-[9.5px]">DETAIL VERSI B:</span>
                  <div className="truncate text-slate-200 mt-0.5 font-bold">"{compareImageB.prompt}"</div>
                  <div className="text-slate-500 text-[9px] mt-1">Steps: {compareImageB.samplingSteps} • Upscale: {compareImageB.upscaler} • CFG: {compareImageB.cfgScale}</div>
                </div>
              </div>
            </div>
          )}

          {/* Image Gallery Workspace Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            
            {/* Gallery Top Navigation bar & filters search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-slate-850 pb-3">
              <span className="text-xs font-bold text-slate-250 uppercase tracking-widest pl-1">Interactive Prompt Gallery</span>
              
              <div className="flex flex-wrap items-center gap-2">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Cari prompt / gaya..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-slate-950 border border-slate-850 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 placeholder-slate-600 truncate max-w-[130px] sm:max-w-[150px]"
                  />
                </div>

                {/* Filter Selector */}
                <select
                  value={filterStyle}
                  onChange={(e) => setFilterStyle(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg text-xs px-2 py-1 text-slate-400 focus:outline-none"
                >
                  <option value="All">Semua Gaya</option>
                  <option value="Photorealistic">Photorealistic</option>
                  <option value="Cinematic">Cinematic</option>
                  <option value="Anime & Manga">Anime</option>
                  <option value="Fantasy Magic">Fantasy</option>
                  <option value="Cyberpunk Retro">Cyberpunk</option>
                  <option value="Watercolor Blend">Watercolor</option>
                  <option value="Classic Oil Paint">Oil Painting</option>
                  <option value="Retro Pixel Art">Pixel Art</option>
                  <option value="3D Octane Render">3D Render</option>
                </select>

                {/* View Switcher Toggles */}
                <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-850">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-slate-850/80 text-cyan-400' : 'text-slate-500'}`}
                    title="Grid View"
                  >
                    <Grid className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-slate-850/80 text-cyan-400' : 'text-slate-500'}`}
                    title="List View"
                  >
                    <List className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Batch Exports and Download Section */}
            <div className="flex items-center justify-between pb-1 select-none text-[10.5px]">
              <span className="text-slate-500">{filteredImages.length} hasil terpampang</span>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportBatchZip}
                  className="px-2.5 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/25 rounded-md font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  title="Unduh seluruh gambar yang tersaring dalam berkas ZIP"
                >
                  <FolderArchive className="w-3.5 h-3.5" /> Batch ZIP Export
                </button>
              </div>
            </div>

            {/* Gallery Rendering Modes */}
            {filteredImages.length === 0 ? (
              <div className="py-16 border border-dashed border-slate-850 rounded-xl text-center flex flex-col items-center justify-center gap-2 text-slate-600">
                <ImageIcon className="w-8 h-8 opacity-40 text-slate-500" />
                <span className="text-xs">Tidak ada hasil yang sesuai dengan kriteria pencarian / gaya.</span>
              </div>
            ) : viewMode === 'grid' ? (
              
              /* GRID VIEW MODE */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredImages.map((img) => (
                  <div
                    key={img.id}
                    className="group border border-slate-850 bg-slate-950 rounded-xl overflow-hidden relative flex flex-col shadow-inner hover:border-cyan-500/30 transition-all"
                  >
                    {/* Visual aspect placeholder wrapper */}
                    <div 
                      className={`relative w-full overflow-hidden bg-slate-900/60`}
                      style={{ aspectRatio: img.aspectRatio === '16:9' ? '16/9' : img.aspectRatio === '9:16' ? '9/16' : '1/1' }}
                    >
                      <img src={img.imageUrl} alt={img.prompt} className="w-full h-full object-cover group-hover:scale-101 transition-transform" referrerPolicy="no-referrer" />
                      
                      {/* Floating actions menu overlay */}
                      <div className="absolute top-2 right-2 flex gap-1.5 z-10 opacity-100 group-hover:opacity-100 transition-opacity">
                        {/* Compare Version Trigger */}
                        <button
                          onClick={() => handleOpenComparison(img)}
                          className="p-1 px-1.5 bg-slate-950/80 hover:bg-slate-900 rounded-md border border-slate-800 text-[9.5px] font-mono font-bold text-cyan-400 shadow-md backdrop-blur-sm transition-transform hover:scale-105"
                          title="Bandingkan Versi Generasi"
                        >
                          Compare
                        </button>

                        {/* Favorite button */}
                        <button
                          onClick={() => handleToggleFavorite(img.id)}
                          className="p-1 px-1.5 bg-slate-950/80 hover:bg-slate-900 rounded-md border border-slate-800 text-slate-400 hover:text-amber-400 shadow-md backdrop-blur-sm"
                          title="Favorite"
                        >
                          <Star className={`w-3.5 h-3.5 ${img.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>

                        {/* Delete single button */}
                        <button
                          onClick={() => handleDeleteImage(img.id)}
                          className="p-1 px-1.5 bg-slate-950/80 hover:bg-slate-900 text-red-400 border border-slate-800 rounded-md shadow-md backdrop-blur-sm"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Mode and style labels */}
                      <div className="absolute left-2.5 bottom-2.5 flex flex-wrap gap-1">
                        <span className="text-[8.5px] font-mono bg-slate-950/80 text-cyan-400 px-1.5 py-0.5 rounded border border-slate-850 backdrop-blur-sm uppercase">
                          {img.mode}
                        </span>
                        <span className="text-[8.5px] font-mono bg-cyan-500/10 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/20 backdrop-blur-sm font-bold">
                          {img.style}
                        </span>
                      </div>
                    </div>

                    {/* Meta parameter detail summary below */}
                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-3 bg-slate-950">
                      <div>
                        {/* Prompt title */}
                        <p className="text-xs text-slate-300 leading-snug font-medium select-text">
                          "{img.prompt}"
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono mt-1 select-none">
                          Neg: {img.negativePrompt.substring(0, 35)}...
                        </p>
                      </div>

                      {/* Technical Specs & Export drop down */}
                      <div className="border-t border-slate-850/70 pt-2 flex flex-col gap-2 font-mono text-[9px] text-slate-500">
                        <div className="flex justify-between items-center text-[10px] select-none text-slate-550">
                          <span>Seed: <strong>{img.seed}</strong></span>
                          <span>Dims: <strong>{img.resolution}</strong></span>
                          <span>Steps: <strong>{img.samplingSteps}</strong></span>
                        </div>

                        {/* Trigger single format triggers */}
                        <div className="flex gap-1 border-t border-slate-850/50 pt-2 justify-between">
                          <div className="flex gap-1">
                            {['png', 'jpeg', 'webp'].map((type) => (
                              <button
                                key={type}
                                onClick={() => handleDownloadSingleImage(img, type as any)}
                                className="px-1.5 py-0.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded hover:text-white uppercase text-[8.5px]"
                                title={`Download berkas format ${type.toUpperCase()}`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => handleExportMetadataJson(img)}
                            className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-0.5"
                            title="Unduh metadata konfigurasi JSON"
                          >
                            <FileJson className="w-3 h-3" /> Metadata JSON
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              
              /* LIST VIEW MODE WITH DETAILED GRID COLUMNS */
              <div className="flex flex-col gap-2.5">
                {filteredImages.map((img) => (
                  <div
                    key={img.id}
                    className="border border-slate-850 bg-slate-950 p-3 rounded-xl flex flex-col sm:flex-row gap-4 items-center shadow-inner hover:border-cyan-500/20"
                  >
                    {/* Compact Image Block */}
                    <div className="w-24 h-15 sm:w-32 sm:h-20 shrink-0 rounded bg-slate-900 overflow-hidden border border-slate-850">
                      <img src={img.imageUrl} alt={img.prompt} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between h-full gap-2">
                      <div className="font-sans">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-cyan-400 font-semibold">{img.mode}</span>
                          <span className="text-[9px] font-mono bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded text-cyan-300 font-bold">{img.style}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-200 truncate mt-1 leading-snug">"{img.prompt}"</p>
                        <p className="text-[10px] text-slate-500 font-mono truncate mt-0.5">Seed: {img.seed} • CFG: {img.cfgScale} • Steps: {img.samplingSteps} • AspectRatio: {img.aspectRatio}</p>
                      </div>

                      {/* Download array */}
                      <div className="flex items-center justify-between border-t border-slate-850/60 pt-2 text-[9.5px]">
                        <div className="flex items-center gap-1.5 font-mono">
                          <span className="text-slate-550 select-none">Ekspor Berkas:</span>
                          {['png', 'jpeg', 'webp'].map((type) => (
                            <button
                              key={type}
                              onClick={() => handleDownloadSingleImage(img, type as any)}
                              className="px-1.5 py-0.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded uppercase hover:text-white"
                            >
                              {type}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleExportMetadataJson(img)}
                            className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-0.5 font-mono"
                          >
                            <FileJson className="w-3 h-3" /> JSON Meta
                          </button>
                          <div className="w-[1px] h-3.5 bg-slate-850" />
                          <button
                            onClick={() => handleToggleFavorite(img.id)}
                            className={`p-1 rounded hover:bg-slate-850 ${img.isFavorite ? 'text-amber-400' : 'text-slate-500'}`}
                          >
                            <Star className={`w-3.5 h-3.5 ${img.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleDeleteImage(img.id)}
                            className="p-1 rounded text-red-400 hover:bg-slate-850"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
