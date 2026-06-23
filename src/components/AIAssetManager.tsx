// NusantaraVision AI — Phase 12.3 Advanced AI Asset Manager & Media Library Panel Component

import React, { useState, useEffect, useRef } from 'react';
import { 
  Folder, 
  FolderLock, 
  FolderPlus, 
  Trash2, 
  Archive, 
  Star, 
  Search, 
  Grid, 
  List, 
  Plus, 
  Download, 
  RefreshCw, 
  FileText, 
  Image, 
  Video, 
  Music, 
  Mic, 
  Code, 
  Database, 
  Copy, 
  Edit3, 
  AlertTriangle, 
  Heart, 
  Info, 
  Settings, 
  X, 
  Check, 
  CheckCircle2, 
  Sliders, 
  Gauge, 
  History, 
  Terminal,
  Clock,
  ChevronRight,
  Filter,
  Eye,
  FileCode,
  ArrowRight,
  Shield,
  Upload,
  Layers,
  Sparkles
} from 'lucide-react';
import { 
  AIAssetService, 
  AIAsset, 
  MediaFolder, 
  AssetType, 
  StorageMetrics, 
  SystemSnapshot, 
  AssetVersion 
} from '../services/assetBackend';

export default function AIAssetManager() {
  // Service Instance
  const serviceRef = useRef(new AIAssetService());

  // UI States
  const [assets, setAssets] = useState<AIAsset[]>([]);
  const [folders, setFolders] = useState<MediaFolder[]>([]);
  const [snapshots, setSnapshots] = useState<SystemSnapshot[]>([]);
  const [metrics, setMetrics] = useState<StorageMetrics>({
    totalCapacityGb: 250,
    usedCapacityGb: 24.5,
    cacheUsageGb: 12.8,
    assetCount: 0,
    projectCount: 8,
    freeCapacityGb: 225.5
  });

  // Navigation Filter States
  const [selectedFolderId, setSelectedFolderId] = useState<string>('all'); // 'all', 'favorites', 'archive', 'trash', or specific folder ID
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'All' | AssetType>('All');
  const [sortField, setSortField] = useState<'name' | 'size' | 'date'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Interactive Create Folder states
  const [showCreateFolder, setShowCreateFolder] = useState<boolean>(false);
  const [newFolderName, setNewFolderName] = useState<string>('');
  const [newFolderColor, setNewFolderColor] = useState<string>('emerald');

  // Ingestion Drawer state
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [uploadFormData, setUploadFormData] = useState({
    name: 'Teaser_Vocal_Reef.mp3',
    type: 'Voice' as AssetType,
    folderId: 'root',
    fileSize: '3.1 MB',
    fileSizeInBytes: 3.1 * 1024 * 1024,
    resolution: '',
    duration: 34,
    aiProvider: 'ElevenLabs Reader Pro',
    promptUsed: 'Indonesian cultural introduction with premium cinematic slow tempo voice'
  });

  // Selected asset detail previewing drawer
  const [selectedAsset, setSelectedAsset] = useState<AIAsset | null>(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState<boolean>(false);

  // Version history comparison tool states
  const [compareVersionId, setCompareVersionId] = useState<string>('');

  // Snapshot Workspace state
  const [snapshotComment, setSnapshotComment] = useState<string>('');
  const [snapshotName, setSnapshotName] = useState<string>('Snapshot_Rancangan_Skenario');

  // Export control panel states
  const [exportFormat, setExportFormat] = useState<string>('MP4');
  const [exportCompiledResult, setExportCompiledResult] = useState<{
    success: boolean;
    packageName: string;
    fileSize: string;
    jsonMetadata: string;
  } | null>(null);

  // Status Alerts
  const [alertText, setAlertText] = useState<{ type: 'success' | 'danger' | 'info'; title: string; desc: string } | null>(null);

  // Mount loading effect hook
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    serviceRef.current.refresh();
    const allNorm = serviceRef.current.getAssets();
    const allRaw = serviceRef.current.getAllRawAssets();

    // Determine target assets to view based on custom category pointers
    if (selectedFolderId === 'favorites') {
      setAssets(allRaw.filter(a => a.isFavorite && !a.isDeleted));
    } else if (selectedFolderId === 'archive') {
      setAssets(allRaw.filter(a => a.isArchived && !a.isDeleted));
    } else if (selectedFolderId === 'trash') {
      setAssets(serviceRef.current.getDeletedAssets());
    } else if (selectedFolderId === 'all') {
      setAssets(allNorm.filter(a => !a.isArchived));
    } else {
      setAssets(allNorm.filter(a => a.folderId === selectedFolderId && !a.isArchived));
    }

    setFolders(serviceRef.current.getFolders());
    setSnapshots(serviceRef.current.getSnapshots());
    setMetrics(serviceRef.current.getStorageMetrics());
  };

  // Trigger Alerts helper hook representation
  const triggerNotificationAlert = (type: 'success' | 'danger' | 'info', title: string, desc: string) => {
    setAlertText({ type, title, desc });
    setTimeout(() => {
      setAlertText(null);
    }, 5000);
  };

  // folder ops handlers
  const handleCreateFolderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    serviceRef.current.createFolder(newFolderName, newFolderColor);
    setNewFolderName('');
    setShowCreateFolder(false);
    loadAllData();
    triggerNotificationAlert('success', 'Folder Ditambahkan', `Folder "${newFolderName}" berhasil diinisialisasi.`);
  };

  const handleArchiveFolderBtn = (folderId: string, currentStatus: boolean) => {
    serviceRef.current.archiveFolder(folderId, !currentStatus);
    loadAllData();
    triggerNotificationAlert('success', 'Status Folder Diubah', `Folder berhasil ${!currentStatus ? 'diarsipkan' : 'dipulihkan'}`);
  };

  const handleDeleteFolderBtn = (folderId: string) => {
    serviceRef.current.deleteFolder(folderId);
    if (selectedFolderId === folderId) {
      setSelectedFolderId('all');
    }
    loadAllData();
    triggerNotificationAlert('danger', 'Folder Dihapus', 'Folder dihapus permanen. Aset didalamnya dievakuasi ke Root Workspace.');
  };

  // adding asset simulator
  const handleAddAssetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto resolution for type
    let finalRes = uploadFormData.resolution;
    if (uploadFormData.type === 'Video') finalRes = '3840 x 2160';
    if (uploadFormData.type === 'Image') finalRes = '1920 x 1080';

    const formattedBytes = uploadFormData.type === 'Video' ? 45 * 1024 * 1024 : 12 * 1024 * 1024;
    const formattedSize = uploadFormData.type === 'Video' ? '45.2 MB' : '12.4 MB';

    serviceRef.current.addAsset({
      name: uploadFormData.name,
      type: uploadFormData.type,
      folderId: uploadFormData.folderId,
      fileSize: formattedSize,
      fileSizeInBytes: formattedBytes,
      resolution: finalRes || undefined,
      duration: uploadFormData.type === 'Video' || uploadFormData.type === 'Audio' || uploadFormData.type === 'Music' || uploadFormData.type === 'Voice' ? uploadFormData.duration : undefined,
      aiProvider: uploadFormData.aiProvider,
      promptUsed: uploadFormData.promptUsed,
      generationSettings: {
        aspectRatio: '16:9',
        steps: 30,
        seed: Math.floor(Math.random() * 999999999)
      }
    });

    setShowUploadModal(false);
    loadAllData();
    triggerNotificationAlert('success', 'Aset Berhasil Diunggah', `Media ${uploadFormData.name} siap dikreasi.`);
  };

  // asset click drawer
  const handleOpenDetails = (asset: AIAsset) => {
    setSelectedAsset(asset);
    setCompareVersionId('');
    setExportCompiledResult(null);
    setShowDetailsDrawer(true);
  };

  const handleToggleFavoriteAsset = (id: string) => {
    serviceRef.current.toggleFavorite(id);
    const updated = serviceRef.current.getAssets().find(a => a.id === id) || serviceRef.current.getAllRawAssets().find(a => a.id === id);
    if (updated) setSelectedAsset(updated);
    loadAllData();
  };

  const handleToggleArchiveAsset = (id: string) => {
    serviceRef.current.toggleArchived(id);
    const updated = serviceRef.current.getAssets().find(a => a.id === id) || serviceRef.current.getAllRawAssets().find(a => a.id === id);
    if (updated) setSelectedAsset(updated);
    loadAllData();
    triggerNotificationAlert('info', 'Status Aset Berubah', 'Aset berhasil diarsipkan/dipulihkan.');
  };

  const handleMoveAssetFolder = (id: string, folderId: string) => {
    serviceRef.current.moveAsset(id, folderId);
    const updated = serviceRef.current.getAssets().find(a => a.id === id) || serviceRef.current.getAllRawAssets().find(a => a.id === id);
    if (updated) setSelectedAsset(updated);
    loadAllData();
    triggerNotificationAlert('success', 'Lokasi Aset Dipindah', 'Aset berhasil dideposisikan ke folder baru.');
  };

  const handleDuplicateAsset = (id: string) => {
    const copy = serviceRef.current.duplicateAsset(id);
    loadAllData();
    if (copy) {
      triggerNotificationAlert('success', 'Gandaan Aset Siap', `Instansi duplikat ${copy.name} masuk lumbung.`);
    }
  };

  const handleTrashAsset = (id: string) => {
    serviceRef.current.moveToTrash(id);
    setShowDetailsDrawer(false);
    setSelectedAsset(null);
    loadAllData();
    triggerNotificationAlert('danger', 'Aset Dibuang', 'Aset diletakkan di dalam Trash Bin.');
  };

  const handleRestoreDeleted = (id: string) => {
    serviceRef.current.restoreDeletedAsset(id);
    loadAllData();
    triggerNotificationAlert('success', 'Aset Dipulihkan', 'Aset dikembalikan ke folder asalnya.');
  };

  const handlePermanentlyDelete = (id: string) => {
    serviceRef.current.deletePermanently(id);
    loadAllData();
    triggerNotificationAlert('danger', 'Aset Dihapus Selamanya', 'Aset dibasmi secara permanen.');
  };

  // Snapshot mechanisms
  const handleCreateSnapshotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapshotName.trim()) return;

    serviceRef.current.createSnapshot(snapshotName, snapshotComment);
    setSnapshotComment('');
    loadAllData();
    triggerNotificationAlert('success', 'Snapshot State Dibuat', `Poin pemulihan "${snapshotName}" direkam.`);
  };

  const handleRestoreSnapshotBtn = (id: string) => {
    const ok = serviceRef.current.restoreSnapshot(id);
    if (ok) {
      loadAllData();
      triggerNotificationAlert('success', 'Snapshot Dipulihkan', 'Basis data aset berhasil di-rollback ke poin snapshot tersebut.');
    }
  };

  const handleDeleteSnapshot = (id: string) => {
    serviceRef.current.deleteSnapshot(id);
    loadAllData();
  };

  // commits new mock version to simulate iteration
  const handleAddNewVersionSubmit = (assetId: string) => {
    const target = assets.find(a => a.id === assetId);
    if (!target) return;

    serviceRef.current.commitNewVersion(assetId, {
      fileSize: target.type === 'Video' ? '49.8 MB' : '14.2 MB',
      fileSizeInBytes: target.type === 'Video' ? 49.8 * 1024 * 1024 : 14.2 * 1024 * 1024,
      resolution: target.type === 'Video' ? '3840 x 2160' : '5120 x 2880',
      duration: target.duration,
      promptUsed: `${target.promptUsed || ''} with ultra-ambient chromatic volumetric light pass, hyper-detailed render finish`,
      aiProvider: target.aiProvider,
      generationSettings: {
        steps: 100,
        cfgScale: 11.5
      },
      comment: 'Updated using Nusantara-Pro-GenX compiler engine'
    });

    const refreshed = serviceRef.current.getAssets().find(a => a.id === assetId);
    if (refreshed) setSelectedAsset(refreshed);
    loadAllData();
    triggerNotificationAlert('success', 'Iterasi Versi Berhasil', 'Checkpoint koordinat versi baru telah diterbitkan.');
  };

  const handleRestoreVersion = (assetId: string, versionId: string) => {
    serviceRef.current.restoreSpecificVersion(assetId, versionId);
    const refreshed = serviceRef.current.getAssets().find(a => a.id === assetId);
    if (refreshed) setSelectedAsset(refreshed);
    loadAllData();
    triggerNotificationAlert('success', 'Versi Dikembalikan', 'Koordinat properti digeser kembali ke checkpoint versi.');
  };

  // Compile Export compilation package
  const handleCompileExport = (assetId: string) => {
    const res = serviceRef.current.prepareExportPackage(assetId, exportFormat);
    setExportCompiledResult(res);
    triggerNotificationAlert('success', 'Paket Siap Diekspor', `Integrasi metadata biner ${exportFormat} selesai dikompilasi.`);
  };

  // Filter & Search Logic
  const getProcessedAssets = () => {
    let list = [...assets];

    // Typo-tolerant search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(a => 
        a.name.toLowerCase().includes(q) || 
        (a.promptUsed || '').toLowerCase().includes(q) ||
        (a.aiProvider || '').toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Type Filter
    if (typeFilter !== 'All') {
      list = list.filter(a => a.type === typeFilter);
    }

    // Sorting block
    list.sort((a, b) => {
      let valA: any = a.name.toLowerCase();
      let valB: any = b.name.toLowerCase();

      if (sortField === 'size') {
        valA = a.fileSizeInBytes;
        valB = b.fileSizeInBytes;
      } else if (sortField === 'date') {
        valA = new Date(a.createdAt).getTime();
        valB = new Date(b.createdAt).getTime();
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  };

  const processedAssets = getProcessedAssets();

  const getAssetTypeIcon = (type: AssetType) => {
    switch (type) {
      case 'Image': return <Image className="w-4 h-4 text-cyan-400" />;
      case 'Video': return <Video className="w-4 h-4 text-emerald-400" />;
      case 'Audio': 
      case 'Music': return <Music className="w-4 h-4 text-indigo-400" />;
      case 'Voice': return <Mic className="w-4 h-4 text-purple-400" />;
      case 'Prompt File': return <Code className="w-4 h-4 text-amber-400" />;
      case 'Storyboard': return <Layers className="w-4 h-4 text-fuchsia-400" />;
      default: return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  // Auto handle sidebar category selection to refresh data
  useEffect(() => {
    loadAllData();
  }, [selectedFolderId]);

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[700px] relative overflow-hidden" id="asset-manager-backplane">
      
      {/* Alert toast notification panel */}
      {alertText && (
        <div className={`absolute top-4 right-4 z-50 max-w-sm border-2 p-4 rounded-xl shadow-2xl animate-[slideIn_0.3s_ease-out] flex gap-3 items-start backdrop-blur-md ${
          alertText.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
          alertText.type === 'danger' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
          'bg-slate-900/90 border-blue-500/40 text-blue-200'
        }`}>
          <div className="p-2 rounded-lg bg-white/10 shrink-0">
            {alertText.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          </div>
          <div>
            <h4 className="text-xs font-bold font-mono">{alertText.title}</h4>
            <p className="text-[10.5px] text-white/70 mt-1 leading-relaxed">{alertText.desc}</p>
          </div>
        </div>
      )}

      {/* Main Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-amber-500/10 to-transparent border border-amber-500/20 text-amber-500 rounded-xl flex items-center justify-center shadow-lg">
            <FolderLock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-sans">
                AI Asset Manager & Media Library
              </h3>
              <span className="p-[1px] px-2 bg-amber-500/10 border border-amber-400/20 text-amber-400 text-[9px] font-mono font-bold rounded-full">Phase 12.3</span>
            </div>
            <p className="text-[11.5px] text-slate-500 font-sans mt-0.5">Automated workspace bento grids, snapshot version restore matrices, and metadata compilation controllers.</p>
          </div>
        </div>

        {/* Global actions: Add Asset, Take snapshot */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-[11px] rounded-xl shadow-lg border border-amber-400/20 flex items-center gap-1.5 cursor-pointer transition-all duration-150"
            title="Saves a new mock AI asset output into the repository"
          >
            <Plus className="w-3.5 h-3.5" /> Ingest New Asset
          </button>
        </div>
      </div>

      {/* Unified Storage Capacity & Project Diagnostics Dashboard Panel */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-900/40 border border-slate-900 p-3.5 rounded-2xl select-none">
        
        <div className="flex flex-col gap-1.5 p-2 px-3 border-r border-slate-900">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Gauge className="w-3 h-3 text-amber-500" /> Space Used
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold font-mono text-amber-500">{metrics.usedCapacityGb} GB</span>
            <span className="text-[8.5px] text-slate-500">/ 250GB</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-1 border border-slate-850/30">
            <div className="bg-amber-500 h-full" style={{ width: `${(metrics.usedCapacityGb / 250) * 100}%` }} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 p-2 px-3 border-r border-slate-900">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Database className="w-3 h-3 text-cyan-400" /> Free Space
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold font-mono text-cyan-400">{metrics.freeCapacityGb} GB</span>
            <span className="text-[8.5px] text-slate-500">Available</span>
          </div>
          <span className="text-[8.5px] text-slate-500 truncate mt-1">High-speed SSD Storage</span>
        </div>

        <div className="flex flex-col gap-1.5 p-2 px-3 lg:border-r border-slate-900">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Terminal className="w-3 h-3 text-emerald-400" /> Cache Usage
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold font-mono text-emerald-400">{metrics.cacheUsageGb} GB</span>
            <span className="text-[8.5px] text-slate-500">VRAM Buffer</span>
          </div>
          <span className="text-[8.5px] text-slate-500 truncate mt-1">Automatic garbage sweep</span>
        </div>

        <div className="flex flex-col gap-1.5 p-2 px-3 border-r border-slate-900">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Layers className="w-3 h-3 text-indigo-400" /> Count Assets
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold font-mono text-indigo-400">{metrics.assetCount} AI Items</span>
            <span className="text-[8.5px] text-slate-500">Registered</span>
          </div>
          <span className="text-[8.5px] text-slate-500 truncate mt-1">9 distinct types mapped</span>
        </div>

        <div className="flex flex-col gap-1.5 p-2 px-3">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-purple-400" /> Workspace Count
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold font-mono text-purple-400">{metrics.projectCount} Projects</span>
            <span className="text-[8.5px] text-slate-500">Active Pool</span>
          </div>
          <span className="text-[8.5px] text-slate-500 truncate mt-1">Cross-timeline bindings</span>
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Sidebar Section (Column: 3) Folder hierarchy navigation panel */}
        <div className="xl:col-span-3 flex flex-col gap-4 select-none">
          
          <div className="flex items-center justify-between border-b border-slate-900 pb-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Folder className="w-4 h-4 text-emerald-400" /> Workspace Folders
            </span>
            <button
              onClick={() => setShowCreateFolder(!showCreateFolder)}
              className="p-1 hover:bg-slate-900 rounded-lg text-amber-500 transition-colors cursor-pointer"
              title="Add localized folder container"
            >
              <FolderPlus className="w-4 h-4" />
            </button>
          </div>

          {/* Folder Creation Slider Popover */}
          {showCreateFolder && (
            <form onSubmit={handleCreateFolderSubmit} className="bg-slate-900 border border-slate-800 p-3 rounded-2xl flex flex-col gap-3">
              <span className="text-[9px] font-bold font-mono text-slate-450 uppercase">Nama Folder Baru</span>
              <input 
                type="text"
                placeholder="e.g. Suara_Dubbing_Dua"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl outline-none text-white focus:border-amber-500"
                required
              />
              
              <div className="flex flex-col gap-1">
                <span className="text-[8.5px] font-bold font-mono text-slate-500 uppercase">Preset Color Vibe</span>
                <div className="flex gap-1.5 mt-0.5">
                  {(['emerald', 'blue', 'indigo', 'fuchsia', 'amber'] as string[]).map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewFolderColor(c)}
                      className={`w-5 h-5 rounded-full border transition-all ${
                        c === 'emerald' ? 'bg-emerald-500' :
                        c === 'blue' ? 'bg-blue-500' :
                        c === 'indigo' ? 'bg-indigo-500' :
                        c === 'fuchsia' ? 'bg-fuchsia-500' :
                        'bg-amber-500'
                      } ${newFolderColor === c ? 'ring-2 ring-white border-transparent scale-110' : 'border-black/50 opacity-60'}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-1">
                <button
                  type="button"
                  onClick={() => setShowCreateFolder(false)}
                  className="px-2.5 py-1 text-[10px] bg-slate-950 rounded-lg text-slate-450 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 text-[10px] bg-emerald-500 text-slate-950 font-bold rounded-lg cursor-pointer"
                >
                  Buat
                </button>
              </div>
            </form>
          )}

          {/* Core Categories & Folders List Stack */}
          <div className="flex flex-col gap-1.5">
            
            {/* Standard Filters group */}
            {[
              { id: 'all', name: 'Semua Media', count: metrics.assetCount, icon: <Database className="w-4 h-4" /> },
              { id: 'favorites', name: 'Favorit / Starred', count: assets.filter(a => a.isFavorite).length, icon: <Star className="w-4 h-4 text-yellow-400" /> },
              { id: 'archive', name: 'Arsip Room', count: null, icon: <Archive className="w-4 h-4 text-emerald-400" /> },
              { id: 'trash', name: 'Trash Bin', count: serviceRef.current.getDeletedAssets().length, icon: <Trash2 className="w-4 h-4 text-rose-400 animate-pulse" /> }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedFolderId(cat.id)}
                className={`px-3 py-2 flex items-center justify-between text-xs font-semibold rounded-xl text-left border cursor-pointer transition-all ${
                  selectedFolderId === cat.id 
                    ? 'bg-slate-900 border-slate-800 text-amber-400 font-bold' 
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {cat.icon}
                  <span>{cat.name}</span>
                </div>
                {cat.count !== null && (
                  <span className="text-[9.5px] font-mono px-1.5 py-0.5 bg-slate-950 border border-slate-850 text-slate-500 rounded font-normal">
                    {cat.count}
                  </span>
                )}
              </button>
            ))}

            <span className="text-[9px] font-mono text-slate-500 pl-2 mt-4 font-black uppercase tracking-wider">Lumbung Folder Anda</span>

            {/* Custom folders items loop */}
            {folders.map(f => (
              <div
                key={f.id}
                className={`group px-3 py-2 flex items-center justify-between text-xs font-semibold rounded-xl text-left border transition-all ${
                  selectedFolderId === f.id 
                    ? 'bg-gradient-to-r from-slate-900 to-transparent border-slate-800 text-amber-400 font-bold' 
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <button
                  onClick={() => setSelectedFolderId(f.id)}
                  className="flex items-center gap-2.5 text-left flex-grow cursor-pointer"
                >
                  <span className={`w-2 h-2 rounded-full ${
                    f.color === 'blue' ? 'bg-blue-400' :
                    f.color === 'indigo' ? 'bg-indigo-400' :
                    f.color === 'fuchsia' ? 'bg-fuchsia-400' :
                    f.color === 'amber' ? 'bg-amber-400' :
                    'bg-emerald-400'
                  }`} />
                  <span className="truncate max-w-[130px]">{f.name}</span>
                </button>

                <div className="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 transition-opacity">
                  <button
                    onClick={() => handleArchiveFolderBtn(f.id, f.isArchived)}
                    className="p-1 hover:bg-slate-950 text-slate-500 hover:text-white rounded"
                    title={f.isArchived ? 'Draf folder dari arsip' : 'Arsipkan folder'}
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteFolderBtn(f.id)}
                    className="p-1 hover:bg-slate-950 text-slate-500 hover:text-rose-400 rounded"
                    title="Hapus folder & evakuasi isinya"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

          </div>

          {/* Quick Snapshot Manager Panel inside Sidebar */}
          <div className="border-t border-slate-900 pt-3 flex flex-col gap-2.5">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <History className="w-4 h-4 text-cyan-400" /> Snapshot Backups
            </span>

            <form onSubmit={handleCreateSnapshotSubmit} className="bg-slate-900/60 border border-slate-850 p-2.5 rounded-xl flex flex-col gap-2">
              <input 
                type="text" 
                value={snapshotName}
                onChange={(e) => setSnapshotName(e.target.value)}
                placeholder="Nama Snapshot Backup"
                className="bg-slate-950 border border-slate-850 p-1.5 text-[10.5px] rounded-lg outline-none text-white"
                required
              />
              <button
                type="submit"
                className="w-full py-1 text-[10.5px] bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/20 rounded-lg cursor-pointer transition-all duration-150"
              >
                Simpan Backup State
              </button>
            </form>

            <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-1">
              {snapshots.length === 0 ? (
                <span className="text-[9.5px] text-slate-600 block pl-2 italic">Belum ada snapshot terpasang</span>
              ) : (
                snapshots.map(sn => (
                  <div key={sn.id} className="bg-slate-900/40 p-2 border border-slate-900 rounded-lg flex items-center justify-between gap-2">
                    <div className="truncate flex-grow">
                      <div className="flex items-center gap-1 truncate">
                        <span className="text-[10px] font-bold text-slate-350 truncate">{sn.name}</span>
                        <span className="text-[8px] font-mono px-1 bg-slate-950 text-slate-500 rounded">({sn.assetCountSnapshot})</span>
                      </div>
                      <span className="text-[7.5px] font-mono text-slate-650 block mt-0.5">{sn.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleRestoreSnapshotBtn(sn.id)}
                        className="p-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-bold rounded text-[8px] cursor-pointer"
                        title="Terapkan snapshot"
                      >
                        Restore
                      </button>
                      <button
                        onClick={() => handleDeleteSnapshot(sn.id)}
                        className="p-1 hover:text-rose-400 text-slate-650 rounded cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right Side Browser Panel (Column: 9) */}
        <div className="xl:col-span-9 flex flex-col gap-4">
          
          {/* Main Searching & Filter toolbar */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 bg-slate-900/50 border border-slate-900 p-3 rounded-2xl">
            
            {/* Search inputs */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl flex-grow w-full lg:w-auto">
              <Search className="w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Cari aset, tag, prompt, model generator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-white border-none outline-none focus:ring-0 w-full"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white">
                  <X className="w-4.5 h-4.5" />
                </button>
              )}
            </div>

            {/* Selector filter metrics */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              
              <div className="flex bg-slate-950 border border-slate-850 p-0.5 rounded-lg select-none">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1 px-2.5 rounded text-xs ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  <Grid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1 px-2.5 rounded text-xs ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Type Category selection */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="bg-slate-950 border border-slate-850 p-1.5 px-2.5 rounded-lg text-xs outline-none text-slate-300 focus:border-amber-500"
              >
                <option value="All">Semua Tipe Aset</option>
                <option value="Image">Gambar (Images)</option>
                <option value="Video">Video (Clips)</option>
                <option value="Music">Musik (Background)</option>
                <option value="Voice">Voice / Narator</option>
                <option value="Prompt File">Master Prompts</option>
                <option value="Storyboard">Storyboard Grids</option>
              </select>

              {/* Sort Order Selector */}
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as any)}
                className="bg-slate-950 border border-slate-850 p-1.5 px-2.5 rounded-lg text-xs outline-none text-slate-300 focus:border-amber-500"
              >
                <option value="date">Tanggal Modifikasi</option>
                <option value="name">Abjad Nama</option>
                <option value="size">Ukuran Berkas Size</option>
              </select>

              <button
                onClick={() => setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')}
                className="p-1.5 bg-slate-950 border border-slate-850 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer text-slate-300"
                title="Arah urutan file"
              >
                <RefreshCw className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180 transition-transform' : 'transition-transform'}`} />
              </button>

            </div>

          </div>

          {/* Asset Bento Grid Canvas */}
          {processedAssets.length === 0 ? (
            <div className="border border-dashed border-slate-900 bg-slate-950/20 py-28 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-500 text-sm select-none">
              <Database className="w-8 h-8 text-slate-700 animate-pulse" />
              <span>Tidak ada output aset multimedia yang cocok di folder id "{selectedFolderId}"</span>
              <span className="text-[10.5px] text-slate-600">Tekan 'Ingest New Asset' di kanan atas untuk menambahkan properti.</span>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[620px] overflow-y-auto pr-1">
              {processedAssets.map(asset => {
                const isTrash = selectedFolderId === 'trash';
                return (
                  <div
                    key={asset.id}
                    onClick={() => !isTrash && handleOpenDetails(asset)}
                    className={`group bg-slate-900 border hover:bg-slate-900 transition-all rounded-2xl p-3 flex flex-col gap-3.5 relative select-none ${
                      isTrash ? 'border-zinc-800' : 'hover:border-amber-500/30 border-slate-850'
                    } ${!isTrash ? 'cursor-pointer' : ''}`}
                  >
                    
                    {/* Media thumbnail card frame */}
                    <div className="bg-slate-950 h-[125px] rounded-xl overflow-hidden relative border border-slate-900/50 flex items-center justify-center">
                      {asset.thumbnailUrl ? (
                        <img 
                          src={asset.thumbnailUrl} 
                          alt={asset.name} 
                          className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-2">
                          {getAssetTypeIcon(asset.type)}
                          <span className="text-[8.5px] font-mono text-slate-650 uppercase tracking-widest">{asset.type}</span>
                        </div>
                      )}

                      {/* Top quick badges overlay */}
                      <div className="absolute top-2 left-2 right-2 flex items-center justify-between select-none">
                        <span className="p-0.5 px-2 bg-slate-950/90 border border-slate-850 text-[8.5px] font-bold rounded-md font-mono text-slate-400">
                          {asset.fileSize}
                        </span>

                        {!isTrash && (
                          <div className="flex gap-1">
                            {asset.isFavorite && (
                              <span className="p-[3px] bg-yellow-500/20 border border-yellow-400/40 text-yellow-400 rounded-md">
                                <Star className="w-3 h-3 fill-yellow-400" />
                              </span>
                            )}
                            {asset.isArchived && (
                              <span className="p-[3px] bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 rounded-md">
                                <Archive className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Custom duration label */}
                      {asset.duration && (
                        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-slate-950/85 text-[8.5px] font-semibold text-slate-400 rounded font-mono">
                          {Math.floor(asset.duration / 60)}:{(asset.duration % 60).toString().padStart(2, '0')} min
                        </div>
                      )}
                    </div>

                    {/* Metadata details list */}
                    <div className="flex flex-col gap-1.5 flex-grow">
                      <div className="flex items-center gap-1.5 justify-between">
                        <span className="text-xs font-bold text-slate-200 truncate pr-2 max-w-[150px] md:max-w-[180px]" title={asset.name}>
                          {asset.name}
                        </span>
                        <span className="p-0.5 px-1 bg-slate-950 border border-slate-850 text-slate-500 font-mono text-[8px] rounded self-start uppercase">
                          {asset.type}
                        </span>
                      </div>

                      <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed italic height-[30px]" title={asset.promptUsed}>
                        "{asset.promptUsed || 'Tidak ada draf parameters'}"
                      </p>
                    </div>

                    {/* Footer tags and model nodes */}
                    <div className="flex items-center justify-between border-t border-slate-950 pt-2 text-[8.5px] font-mono select-none">
                      <span className="text-blue-400">{asset.aiProvider || 'Manual Uploader'}</span>
                      <span className="text-slate-650">{asset.createdAt.split(' ')[0]}</span>
                    </div>

                    {/* Trash Operations Popover actions overlay (If viewed in trash mode) */}
                    {isTrash && (
                      <div className="absolute inset-0 bg-slate-950/90 rounded-2xl flex flex-col items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity duration-150 p-4">
                        <span className="text-[10.5px] font-bold text-slate-300">Target Trash bin management:</span>
                        <div className="flex gap-2 w-full mt-1.5">
                          <button
                            onClick={() => handleRestoreDeleted(asset.id)}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-1.5 px-3 rounded-lg text-[10px] flex-grow cursor-pointer transition-colors"
                          >
                            Pulihkan Aset
                          </button>
                          <button
                            onClick={() => handlePermanentlyDelete(asset.id)}
                            className="bg-rose-500/25 hover:bg-rose-500/40 text-rose-350 font-semibold py-1.5 px-2 rounded-lg text-[10px] border border-rose-500/20 cursor-pointer transition-colors"
                            title="Hapus selamanya"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          ) : (
            // Sleek list view configuration
            <div className="bg-slate-900 border border-slate-850 rounded-2xl p-2.5 max-h-[620px] overflow-y-auto flex flex-col gap-1.5">
              {processedAssets.map(asset => {
                const isTrash = selectedFolderId === 'trash';
                return (
                  <div
                    key={asset.id}
                    onClick={() => !isTrash && handleOpenDetails(asset)}
                    className="p-3 bg-slate-950/60 hover:bg-slate-950 border border-transparent hover:border-slate-850 rounded-xl flex items-center justify-between gap-4 cursor-pointer select-none transition-all group"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center shrink-0 border border-slate-850">
                        {getAssetTypeIcon(asset.type)}
                      </div>

                      <div className="truncate flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-slate-200 group-hover:text-amber-400 transition-colors truncate max-w-[200px] md:max-w-[320px]">
                          {asset.name}
                        </span>
                        <span className="text-[9.5px] font-mono text-slate-500 truncate italic">
                          "{asset.promptUsed || 'No user parameter log metadata'}"
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[10px] text-slate-500">
                      <span className="hidden md:inline px-1 bg-slate-900 text-blue-400 rounded-md border border-slate-850/30 text-[9px] uppercase font-bold">
                        {asset.aiProvider || 'Upload Biner'}
                      </span>
                      <span>{asset.fileSize}</span>
                      <span>{asset.createdAt.split(' ')[0]}</span>

                      {isTrash && (
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleRestoreDeleted(asset.id); }}
                            className="bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 font-bold p-1 px-2 text-[9px] rounded-md border border-emerald-500/20 cursor-pointer"
                          >
                            Restore
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handlePermanentlyDelete(asset.id); }}
                            className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* Popover Form Container Drawer Panel: Ingesting Assets details */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-md w-full flex flex-col gap-4 shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 select-none">
              <span className="text-sm font-bold tracking-wider text-slate-100 flex items-center gap-1.5 uppercase">
                <Upload className="w-5 h-5 text-amber-500" /> Ingestion Asset Media Simulator
              </span>
              <button onClick={() => setShowUploadModal(false)} className="p-1 hover:bg-slate-950 rounded-lg text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAssetSubmit} className="flex flex-col gap-4 text-xs font-sans">
              
              <div className="flex flex-col gap-1">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Nama Berkas</span>
                <input 
                  type="text"
                  value={uploadFormData.name}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, name: e.target.value })}
                  placeholder="e.g. video_teaser.mp4"
                  className="bg-slate-950 border border-slate-850 p-2 text-xs rounded-xl outline-none text-white focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                
                <div className="flex flex-col gap-1">
                  <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Tipe Mutunya</span>
                  <select
                    value={uploadFormData.type}
                    onChange={(e: any) => setUploadFormData({ ...uploadFormData, type: e.target.value })}
                    className="bg-slate-950 border border-slate-850 p-2 rounded-xl text-white outline-none"
                  >
                    <option value="Image">Gambar/Ilustrasi</option>
                    <option value="Video">Video Render Segment</option>
                    <option value="Audio">Audio SFX</option>
                    <option value="Voice">Voice Narasi</option>
                    <option value="Music">Lagu Latar</option>
                    <option value="Prompt File">Master Script Prompt</option>
                    <option value="Storyboard">Storyboard Presets</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Tujuan Target Folder</span>
                  <select
                    value={uploadFormData.folderId}
                    onChange={(e: any) => setUploadFormData({ ...uploadFormData, folderId: e.target.value })}
                    className="bg-slate-950 border border-slate-850 p-2 rounded-xl text-white outline-none"
                  >
                    <option value="root">Root Workspace</option>
                    {folders.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Penyedia AI / Node</span>
                  <input 
                    type="text"
                    value={uploadFormData.aiProvider}
                    onChange={(e) => setUploadFormData({ ...uploadFormData, aiProvider: e.target.value })}
                    placeholder="Sora, Midjourney, dll."
                    className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Durasi Video/Audio (detik)</span>
                  <input 
                    type="number"
                    value={uploadFormData.duration}
                    onChange={(e) => setUploadFormData({ ...uploadFormData, duration: parseInt(e.target.value) || 0 })}
                    placeholder="Waktu Durasi"
                    className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-bold">Induk Prompt / Log Deskripsi</span>
                <textarea 
                  value={uploadFormData.promptUsed}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, promptUsed: e.target.value })}
                  placeholder="Kandungan prompt generator..."
                  rows={3}
                  className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-xl shadow-lg border border-amber-400/20 cursor-pointer"
              >
                Kompilasi ke Lumbung Media Library
              </button>

            </form>

          </div>
        </div>
      )}

      {/* Popover Detail Viewer/Drawer Sidebar Component (Right Drawer layout logic) */}
      {showDetailsDrawer && selectedAsset && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-xl flex flex-col h-full shadow-2xl relative animate-[slideLeft_0.25s_ease-out] select-text overflow-y-auto">
            
            {/* Drawer Header Area with metadata name */}
            <div className="p-4 md:p-6 border-b border-slate-800 flex items-center justify-between select-none">
              <div>
                <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-widest block mb-0.5">DETAIL SELEKSI ASET</span>
                <h4 className="text-sm font-bold text-slate-200 truncate pr-4 max-w-[320px] md:max-w-[420px]">{selectedAsset.name}</h4>
              </div>
              <button 
                onClick={() => setShowDetailsDrawer(false)}
                className="p-1 hover:bg-slate-950 rounded-lg text-slate-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive Drawer Panel Body Content */}
            <div className="p-4 md:p-6 flex flex-col gap-5 text-xs font-sans">
              
              {/* Media Player / Frame Sandbox depending on asset model */}
              <div className="bg-slate-950 border border-slate-850/60 rounded-2xl p-3 flex flex-col gap-3 min-h-[160px] relative shrink-0">
                {selectedAsset.type === 'Video' ? (
                  <div className="flex flex-col gap-2">
                    <video
                      src={selectedAsset.downloadUrl || "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-41584-large.mp4"}
                      controls
                      className="w-full h-[180px] object-cover rounded-xl"
                    />
                    <span className="text-[9px] text-slate-500 text-center select-none">Simulated Live Video backplane preview engine.</span>
                  </div>
                ) : selectedAsset.type === 'Image' && selectedAsset.thumbnailUrl ? (
                  <div className="flex flex-col gap-2 select-none">
                    <img 
                      src={selectedAsset.thumbnailUrl} 
                      alt={selectedAsset.name} 
                      className="w-full h-[180px] object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : selectedAsset.type === 'Audio' || selectedAsset.type === 'Music' || selectedAsset.type === 'Voice' ? (
                  <div className="flex flex-col gap-3 py-4 items-center justify-center">
                    <Music className="w-10 h-10 text-indigo-400 animate-[spin_5s_linear_infinite]" />
                    <audio src={selectedAsset.downloadUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"} controls className="w-full max-w-sm mt-1" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 select-none">
                    {getAssetTypeIcon(selectedAsset.type)}
                    <span className="text-[10px] uppercase font-mono tracking-widest mt-2 block text-slate-400">{selectedAsset.type} CONTAINER</span>
                    <span className="text-[9px] text-slate-650 mt-1">Draf berkas kode log, storyboard bento, atau skrip prompt</span>
                  </div>
                )}

                {/* Starred action & metadata sizing pills overlay */}
                <div className="flex items-center justify-between select-none">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleFavoriteAsset(selectedAsset.id)}
                      className={`p-1.5 rounded-lg border flex items-center gap-1.5 cursor-pointer ${
                        selectedAsset.isFavorite 
                          ? 'bg-yellow-500/15 border-yellow-400/30 text-yellow-400' 
                          : 'bg-slate-900 border-slate-850 text-slate-500 hover:text-white'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${selectedAsset.isFavorite ? 'fill-yellow-400' : ''}`} /> Favorit
                    </button>

                    <button
                      onClick={() => handleToggleArchiveAsset(selectedAsset.id)}
                      className={`p-1.5 rounded-lg border flex items-center gap-1.5 cursor-pointer ${
                        selectedAsset.isArchived 
                          ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-400 font-semibold' 
                          : 'bg-slate-900 border-slate-850 text-slate-500 hover:text-white'
                      }`}
                    >
                      <Archive className="w-3.5 h-3.5" /> Arsipkan
                    </button>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleDuplicateAsset(selectedAsset.id)}
                      className="p-1.5 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg flex items-center gap-1 cursor-pointer"
                      title="Gandakan aset"
                    >
                      <Copy className="w-3.5 h-3.5" /> Duplikat
                    </button>

                    <button
                      onClick={() => handleTrashAsset(selectedAsset.id)}
                      className="p-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-rose-300 rounded-lg flex items-center gap-1 cursor-pointer"
                      title="Buang ke tong sampah"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus
                    </button>
                  </div>
                </div>

              </div>

              {/* Ingress relocation manager */}
              <div className="grid grid-cols-2 gap-4 select-none bg-slate-950/40 p-3 rounded-2xl border border-slate-900">
                <div className="flex flex-col gap-1">
                  <span className="text-[8.5px] font-mono font-bold text-slate-500 uppercase">PINDAHKAN FOLDER LOKAL</span>
                  <select
                    value={selectedAsset.folderId}
                    onChange={(e: any) => handleMoveAssetFolder(selectedAsset.id, e.target.value)}
                    className="bg-slate-950 border border-slate-850 p-2 text-[11px] rounded-xl text-slate-300"
                  >
                    <option value="root">Root Workspace</option>
                    {folders.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[8.5px] font-mono font-bold text-slate-500 uppercase">INTEGRITY SECURITY VERIFIED</span>
                  <div className="bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-2 text-[10.5px] text-emerald-300 font-mono rounded-xl flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 shrink-0" />
                    <span>SECURE_SANDBOX_V1</span>
                  </div>
                </div>
              </div>

              {/* Tab options slider or details listings */}
              <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl flex flex-col gap-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-slate-850 pb-2 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-amber-500" /> METADATA SPESIFIKASI & LOG GENERASI
                </span>

                <div className="grid grid-cols-2 gap-3 pb-2 text-[11px]">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Tipe Berkas</span>
                    <span className="font-bold text-slate-200">{selectedAsset.type} format</span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Ukuran Fisik</span>
                    <span className="font-bold text-slate-200 font-mono">{selectedAsset.fileSize}</span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Tanggal Buat</span>
                    <span className="font-bold text-slate-200 font-mono">{selectedAsset.createdAt}</span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Tanggal Mod_At</span>
                    <span className="font-bold text-amber-500 font-mono">{selectedAsset.modifiedAt}</span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Resolusi Bawaan</span>
                    <span className="font-bold text-cyan-400 font-mono">{selectedAsset.resolution || 'Proses Biner'}</span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[8.5px] font-mono uppercase">Arsitektur AI Node</span>
                    <span className="font-bold text-purple-400">{selectedAsset.aiProvider || 'Unggahan User'}</span>
                  </div>
                </div>

                {/* Prompt Used section */}
                {selectedAsset.promptUsed && (
                  <div className="flex flex-col gap-1 border-t border-slate-850 pt-3 select-text">
                    <span className="text-[9px] font-mono text-slate-500 uppercase font-black">PROMPT GENERASI LOG (BISA DI-SALIN)</span>
                    <div className="bg-slate-950 p-2.5 rounded-xl text-[10.5px] text-slate-300 font-mono relative">
                      <p className="leading-relaxed leading-6 selection:bg-amber-600 select-all font-sans italic text-slate-350">
                        "{selectedAsset.promptUsed}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Version control sub-module list manager */}
              <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2 select-none">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <History className="w-4 h-4 text-cyan-400 animate-pulse" /> VERSION CONTROL HISTORY
                  </span>
                  <button
                    onClick={() => handleAddNewVersionSubmit(selectedAsset.id)}
                    className="p-1 px-2.5 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 font-bold border border-cyan-500/20 rounded-md text-[9px] cursor-pointer"
                    title="Creates a simulated mock version with tweaked settings"
                  >
                    + Commit Ver Baru
                  </button>
                </div>

                <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto pr-1">
                  {selectedAsset.versions.map((ver, vIdx) => {
                    const isCurrent = vIdx === 0;
                    return (
                      <div 
                        key={ver.id}
                        className={`p-2 rounded-xl flex items-center justify-between gap-3 ${
                          isCurrent ? 'bg-slate-950 border border-slate-850' : 'bg-slate-950/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[10.5px] text-slate-200">Versi {ver.versionNumber}</span>
                            {isCurrent && (
                              <span className="text-[8px] bg-emerald-500/10 border border-emerald-400/25 px-1 rounded font-bold text-emerald-400">AKTIF</span>
                            )}
                          </div>
                          <span className="text-[9px] text-slate-500 block">Selesai: {ver.modifiedAt} • {ver.fileSize}</span>
                          <span className="text-[9.5px] text-slate-400 font-mono font-medium leading-relaxed block mt-1">"{ver.comment}"</span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 select-none">
                          <button
                            onClick={() => setCompareVersionId(compareVersionId === ver.id ? '' : ver.id)}
                            className={`p-1 px-1.5 rounded text-[8.5px] font-bold cursor-pointer ${
                              compareVersionId === ver.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 hover:text-white text-slate-450'
                            }`}
                          >
                            Bandingkan
                          </button>

                          {!isCurrent && (
                            <button
                              onClick={() => handleRestoreVersion(selectedAsset.id, ver.id)}
                              className="p-1 px-1.5 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 font-bold rounded text-[8.5px] cursor-pointer"
                            >
                              Restore
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Compare Versions side-by-side panel */}
                {compareVersionId && (
                  <div className="bg-slate-950 border border-amber-500/20 p-3 rounded-2xl flex flex-col gap-2 animate-[slideDown_0.2s_ease-out]">
                    <span className="text-[9px] font-mono text-slate-500 uppercase font-black flex items-center gap-1.5 justify-between">
                      <span>METADATA DIFFERENCE MATRIX</span>
                      <button onClick={() => setCompareVersionId('')} className="hover:text-white">utup</button>
                    </span>

                    <div className="grid grid-cols-2 gap-4 text-[10.5px] mt-1.5">
                      <div className="flex flex-col gap-1 border-r border-slate-900 pr-2">
                        <span className="text-slate-500 font-mono text-[8.5px] font-bold">VERSI TERPILIH ({selectedAsset.versions.find(v => v.id === compareVersionId)?.versionNumber})</span>
                        <div className="flex flex-col gap-1 mt-0.5">
                          <span className="font-bold text-white">Size: {selectedAsset.versions.find(v => v.id === compareVersionId)?.fileSize}</span>
                          <span className="text-zinc-400 font-semibold">Res: {selectedAsset.versions.find(v => v.id === compareVersionId)?.resolution || 'N/A'}</span>
                          <p className="text-[9.5px] font-serif text-slate-500 line-clamp-2">Prompt: "{selectedAsset.versions.find(v => v.id === compareVersionId)?.promptUsed || 'No user parameters'}"</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 pl-2">
                        <span className="text-slate-500 font-mono text-[8.5px] font-bold">VERSI TERBARU (AKTIF)</span>
                        <div className="flex flex-col gap-1 mt-0.5">
                          <span className="font-bold text-amber-500">Size: {selectedAsset.fileSize}</span>
                          <span className="text-cyan-400 font-semibold">Res: {selectedAsset.resolution || 'N/A'}</span>
                          <p className="text-[9.5px] font-serif text-slate-400 line-clamp-2">Prompt: "{selectedAsset.promptUsed || 'No user parameters'}"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Export control panel console center */}
              <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl flex flex-col gap-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Download className="w-4 h-4 text-emerald-400 animate-bounce" /> KOMPILASI EXPORT CENTER & MEDIATOR
                </span>

                <div className="flex gap-2 items-center select-none">
                  <span className="text-[10px] text-slate-500 shrink-0 uppercase font-mono">Format Ekspor:</span>
                  <div className="grid grid-cols-5 gap-1 bg-slate-950 p-1 border border-slate-850 rounded-lg flex-grow">
                    {['PNG', 'JPG', 'WEBP', 'MP4', 'ZIP'].map(fmt => (
                      <button
                        key={fmt}
                        onClick={() => { setExportFormat(fmt); setExportCompiledResult(null); }}
                        className={`py-1 text-[9.5px] font-mono font-bold rounded-md transition-colors cursor-pointer ${
                          exportFormat === fmt 
                            ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-400' 
                            : 'text-slate-500 hover:text-slate-200'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleCompileExport(selectedAsset.id)}
                  className="w-full mt-1.5 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-xs rounded-xl shadow-lg cursor-pointer transition-colors"
                >
                  Kompilasi Package file & JSON Metadata
                </button>

                {/* Compiled downloadable results output drawer */}
                {exportCompiledResult && (
                  <div className="bg-slate-950 border border-slate-850 p-3 rounded-2xl flex flex-col gap-3 mt-1 animate-[fadeIn_0.2s_ease-out]">
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-slate-400 text-[11px] font-bold font-mono">
                          {exportCompiledResult.packageName}
                        </span>
                        <span className="text-[9.5px] text-slate-650 font-mono block">Size: {exportCompiledResult.fileSize}</span>
                      </div>

                      <a
                        href={exportCompiledResult.downloadUrl}
                        download
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3.5 py-1.5 rounded-lg text-[10.5px] cursor-pointer shadow-lg inline-flex items-center gap-1 select-none"
                      >
                        <Download className="w-3.5 h-3.5" /> Unduh Berkas
                      </a>
                    </div>

                    {/* Expandable compile parameters console preview block */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono text-slate-650 uppercase font-black">JSON METADATA MANIFEST INTEGRATION:</span>
                      <pre className="bg-slate-900 border border-slate-850 text-emerald-400 font-mono text-[9.5px] p-2.5 h-[130px] overflow-y-auto rounded-xl">
                        {exportCompiledResult.jsonMetadata}
                      </pre>
                    </div>

                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
