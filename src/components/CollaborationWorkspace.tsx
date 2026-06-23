// NusantaraVision AI — Phase 12.4 Cloud Collaboration & Team Workspace panel

import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  Shield, 
  Key, 
  MessageSquare, 
  AlertTriangle, 
  Activity, 
  Cloud, 
  Clock, 
  Trash2, 
  CheckCircle2, 
  Smartphone, 
  Laptop, 
  Tablet, 
  History, 
  RefreshCw, 
  Send, 
  Check, 
  X, 
  Lock, 
  Unlock, 
  Database, 
  Wifi, 
  ArrowRight,
  Server,
  Plus,
  PlayCircle,
  Eye,
  Settings,
  Bell,
  Sliders,
  Sparkles,
  Info,
  Layers,
  HelpCircle,
  Download,
  AlertCircle
} from 'lucide-react';
import { 
  AICollaborationService, 
  TeamWorkspace, 
  TeamMember, 
  UserRole, 
  RolePermissions, 
  CommentThread, 
  SystemNotification, 
  CollaborationActivity, 
  CloudBackupPoint, 
  ActiveSession,
  SyncConflict
} from '../services/collaborationBackend';

export default function CollaborationWorkspace() {
  // Service instance
  const serviceRef = useRef(new AICollaborationService());

  // Workspace active project placeholder definition
  const ACTIVE_PROJECT_ID = 'project-preset-util';

  // State collections
  const [teams, setTeams] = useState<TeamWorkspace[]>([]);
  const [permissions, setPermissions] = useState<RolePermissions[]>([]);
  const [comments, setComments] = useState<CommentThread[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [auditLogs, setAuditLogs] = useState<CollaborationActivity[]>([]);
  const [backups, setBackups] = useState<CloudBackupPoint[]>([]);
  const [sessions, setSessions] = useState<ActiveSession[]>([]);

  // Navigation Filter
  const [collabSubTab, setCollabSubTab] = useState<'dashboard' | 'team' | 'sync' | 'reviews' | 'security' | 'backups'>('dashboard');

  // Interactive Form fields
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  
  // Create team form
  const [showCreateTeamModal, setShowCreateTeamModal] = useState<boolean>(false);
  const [newTeamName, setNewTeamName] = useState<string>('');

  // Invite member form
  const [showInviteModal, setShowInviteModal] = useState<boolean>(false);
  const [inviteName, setInviteName] = useState<string>('');
  const [inviteEmail, setInviteEmail] = useState<string>('');
  const [inviteRole, setInviteRole] = useState<UserRole>('Editor');

  // Comment Thread Form
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [commentType, setCommentType] = useState<'scene' | 'timeline'>('scene');
  const [targetScene, setTargetScene] = useState<string>('scene-1');
  const [targetTime, setTargetTime] = useState<number>(5.0);
  const [commentReplyTexts, setCommentReplyTexts] = useState<Record<string, string>>({});

  // Backup Form State
  const [backupName, setBackupName] = useState<string>('Backup_Rancangan_Utama_v2');
  const [backupDesc, setBackupDesc] = useState<string>('Penyelarasan storyboard render transisi sora v2');

  // Sync Conflict state simulator variables
  const [activeConflict, setActiveConflict] = useState<SyncConflict | null>(null);
  const [syncProgress, setSyncProgress] = useState<number>(-1); // -1 means inactive
  const [syncStatusText, setSyncStatusText] = useState<string>('');

  // Auto worker interval sim toggle
  const [isSimulatedWorkerActive, setIsSimulatedWorkerActive] = useState<boolean>(true);

  // Status Alerts Toast
  const [alert, setAlert] = useState<{ type: 'success' | 'danger' | 'info'; title: string; desc: string } | null>(null);

  // Active User Persona (Who is acting in this client simulation)
  const [activeUserRole, setActiveUserRole] = useState<UserRole>('Owner');

  // Load backend variables
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    serviceRef.current.refresh();
    const allTeams = serviceRef.current.getTeams();
    setTeams([...allTeams]);
    if (allTeams.length > 0 && !selectedTeamId) {
      setSelectedTeamId(allTeams[0].id);
    }
    setPermissions(serviceRef.current.getPermissions());
    setComments(serviceRef.current.getComments(ACTIVE_PROJECT_ID));
    setNotifications(serviceRef.current.getNotifications());
    setAuditLogs(serviceRef.current.getLogs());
    setBackups(serviceRef.current.getBackups());
    setSessions(serviceRef.current.getSessions());
  };

  // Toast notifier utility
  const triggerNotification = (type: 'success' | 'danger' | 'info', title: string, desc: string) => {
    setAlert({ type, title, desc });
    setTimeout(() => {
      setAlert(null);
    }, 4500);
  };

  // Worker background simulation stream (mimics live collaborative actions)
  useEffect(() => {
    if (!isSimulatedWorkerActive) return;

    // Simulation events stack
    const simulationEvents = [
      () => {
        // Sarah post a comment reply
        const currentComments = serviceRef.current.getComments(ACTIVE_PROJECT_ID);
        const unresolved = currentComments.filter(c => !c.isResolved);
        if (unresolved.length > 0) {
          const randomThread = unresolved[Math.floor(Math.random() * unresolved.length)];
          const sarah: TeamMember = {
            id: 'member-admin-1',
            name: 'Sarah Dian',
            email: 'sarah.d@nusantaravision.ai',
            role: 'Administrator',
            avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
            status: 'Online',
            joinedAt: '2026-06-15 11:30',
            lastActive: 'Baru saja'
          };
          serviceRef.current.replyToThread(
            randomThread.id, 
            'Penyesuaian transisi ramp-speed di timeline keyframe selesai diunggah. Silakan tinjau kembali rekan-rekan.', 
            sarah
          );
          loadAllData();
          triggerNotification('info', 'Balasan Live Review', 'Sarah Dian mengomentari utas review proyek.');
        }
      },
      () => {
        // Mock automatic cloud backup
        serviceRef.current.createCloudBackup(
          `AutoBackup_${Date.now().toString().substring(7)}`, 
          'Pencadangan inkremental aman terjadwal oleh sistem cloud', 
          'Cloud Agent Node', 
          true
        );
        loadAllData();
        triggerNotification('success', 'Backup Otomatis Selesai', 'Server mengompilasi snapshot cadangan terenkripsi baru.');
      },
      () => {
        // John joining live stream mock
        serviceRef.current.addNotification(
          'member_joined', 
          'Panggilan Live Kolaborasi', 
          'Wati Lestari masuk ke ruang peninjauan visual utama.'
        );
        serviceRef.current.addLog('Wati Lestari', 'Login', 'Menghubungkan device socket session', 'Success');
        loadAllData();
        triggerNotification('info', 'Reviewer Menghubung', 'Wati Lestari sekarang sedang meninjau scene.');
      }
    ];

    const interval = setInterval(() => {
      // Pick random event from array stream
      const randomEvent = simulationEvents[Math.floor(Math.random() * simulationEvents.length)];
      randomEvent();
    }, 28000); // Trigger every 28 seconds to balance activity without overwhelming layout

    return () => clearInterval(interval);
  }, [isSimulatedWorkerActive]);

  // Current User helper (for comments and actions payload construction)
  const getCurrentUserPersonaObject = (): TeamMember => {
    return {
      id: 'member-owner-1',
      name: 'Adimove (Anda)',
      email: 'adimove3@gmail.com',
      role: activeUserRole,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      status: 'Online',
      joinedAt: '2026-06-15 09:00',
      lastActive: 'Baru saja'
    };
  };

  // --- Handlers ---
  const handleCreateTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;

    const newT = serviceRef.current.createTeam(newTeamName, 'member-owner-1');
    setNewTeamName('');
    setShowCreateTeamModal(false);
    setSelectedTeamId(newT.id);
    loadAllData();
    triggerNotification('success', 'Tim Kolaborasi Baru', `Tim "${newTeamName}" berhasil dideklarasikan.`);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim() || !selectedTeamId) return;

    serviceRef.current.inviteTeamMember(selectedTeamId, inviteName, inviteEmail, inviteRole);
    setInviteName('');
    setInviteEmail('');
    setShowInviteModal(false);
    loadAllData();
    triggerNotification('success', 'Undangan Terkirim', `Berhasil mengundang ${inviteName} ke tim.`);
  };

  const handleRemoveMember = (memberId: string) => {
    if (memberId === 'member-owner-1') {
      triggerNotification('danger', 'Akses Diblokir', 'Anda tidak dapat menghapus Owner tim sendiri!');
      return;
    }
    serviceRef.current.removeTeamMember(selectedTeamId, memberId);
    loadAllData();
    triggerNotification('danger', 'Anggota Dikeluarkan', 'Anggota tim berhasil dicabut dari akses workspace.');
  };

  const handleChangeMemberRole = (memberId: string, role: UserRole) => {
    if (memberId === 'member-owner-1') {
      triggerNotification('danger', 'Akses Diblokir', 'Owner tim harus tetap memiliki role Owner.');
      return;
    }
    serviceRef.current.changeMemberRole(selectedTeamId, memberId, role);
    loadAllData();
    triggerNotification('success', 'Hak Akses Dikompromisasi', `Hak akses didelegasikan sebagai ${role}`);
  };

  const handlePermissionToggle = (role: UserRole, key: keyof RolePermissions) => {
    if (role === 'Owner') {
      triggerNotification('info', 'Blokir Konfigurasi', 'Izin Owner bernilai absolut dan tidak dapat diskors.');
      return;
    }
    const targetPerm = permissions.find(p => p.role === role);
    if (!targetPerm) return;

    const updatedValue = !targetPerm[key];
    serviceRef.current.updateRolePermission(role, { [key]: updatedValue });
    loadAllData();
    triggerNotification('success', 'Izin Grand Kontrol', `Uraian hak akses "${String(key)}" untuk role ${role} disesuaikan.`);
  };

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const author = getCurrentUserPersonaObject();
    
    // Check permission
    const currentPerm = permissions.find(p => p.role === activeUserRole);
    if (currentPerm && !currentPerm.canEditProject && !currentPerm.canApproveReview) {
      triggerNotification('danger', 'Akses Ditolak', 'Izin role Anda tidak mendukung penulisan review komentar!');
      return;
    }

    serviceRef.current.addCommentThread(
      ACTIVE_PROJECT_ID,
      newCommentText,
      author,
      commentType === 'scene' ? targetScene : undefined,
      commentType === 'timeline' ? targetTime : undefined
    );

    setNewCommentText('');
    loadAllData();
    triggerNotification('success', 'Komentar Terbit', 'Saran tinjauan berhasil ditautkan pada koordinat aset.');
  };

  const handleReplySubmit = (threadId: string) => {
    const text = commentReplyTexts[threadId];
    if (!text || !text.trim()) return;

    const author = getCurrentUserPersonaObject();
    serviceRef.current.replyToThread(threadId, text, author);
    
    setCommentReplyTexts(prev => ({ ...prev, [threadId]: '' }));
    loadAllData();
    triggerNotification('success', 'Balasan Utas Selesai', 'Tanggapan kooperatif berhasil diunggah.');
  };

  const handleResolveThread = (threadId: string) => {
    serviceRef.current.resolveThread(threadId, getCurrentUserPersonaObject().name);
    loadAllData();
    triggerNotification('success', 'Masalah Selesai', 'Utas review diselesaikan dan di-archive.');
  };

  const handleSessionCloseBtn = (sessId: string) => {
    serviceRef.current.terminateSession(sessId);
    loadAllData();
  };

  // Cloud Backup and rollbacks
  const handleCreateBackupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!backupName.trim()) return;

    // Check permissions
    const currentPerm = permissions.find(p => p.role === activeUserRole);
    if (currentPerm && !currentPerm.canCreateBackup) {
      triggerNotification('danger', 'Akses Ditolak', 'Izin role Anda membatasi pembuatan backup sistem.');
      return;
    }

    serviceRef.current.createCloudBackup(backupName, backupDesc, getCurrentUserPersonaObject().name);
    setBackupName('Backup_Rancangan_Utama_v2');
    setBackupDesc('');
    loadAllData();
    triggerNotification('success', 'Sistem Dicadangkan', 'Arsip biner berhasil didistribusikan ke server pusat.');
  };

  const handleBackupRestore = (backupId: string) => {
    const ok = serviceRef.current.restoreCloudBackup(backupId, getCurrentUserPersonaObject().name);
    if (ok) {
      loadAllData();
      triggerNotification('success', 'Sistem Berhasil Rollback', 'Seluruh database kolaborasi dikembalikan ke checkpoint ini.');
    }
  };

  const handleBackupDelete = (backupId: string) => {
    serviceRef.current.deleteBackupPoint(backupId);
    loadAllData();
  };

  // Sync simulator trigger with automated visual bars
  const handleSimulateSync = () => {
    // Check permission
    const currentPerm = permissions.find(p => p.role === activeUserRole);
    if (currentPerm && !currentPerm.canTriggerSync) {
      triggerNotification('danger', 'Akses Ditolak', 'Role Anda tidak diizinkan mengeksekusi sinkronisasi biner.');
      return;
    }

    setSyncProgress(0);
    setSyncStatusText('Membuka terowongan TLS 1.3...');
    setActiveConflict(null);
    
    // Micro steps progress loop
    setTimeout(() => {
      setSyncProgress(25);
      setSyncStatusText('Memindai timestamp file lokal (MD5 Checksums)...');
      
      setTimeout(() => {
        setSyncProgress(55);
        setSyncStatusText('Mencocokkan file storyboard dan timeline keyframe dengan server...');
        
        // Randomly trigger conflict for interactive demonstration or proceed with success
        setTimeout(() => {
          const triggersConflict = Math.random() > 0.3; // 70% chance to showcase conflict resolution matrix
          if (triggersConflict) {
            setSyncProgress(80);
            setSyncStatusText('Konflik Terdeteksi! Memerlukan intervensi pengembang...');
            
            const localPayload = JSON.stringify({
              videoName: "Candi_Borobudur_Matahari_Terbit.png",
              generationNode: "Midjourney v6.1 Pro",
              renderSettings: {
                steps: 50,
                cfgScale: 11.5,
                seed: 847291039,
                atmosphere: "Nebula Sunrise"
              }
            }, null, 2);

            const remotePayload = JSON.stringify({
              videoName: "Candi_Borobudur_Matahari_Terbit.png",
              generationNode: "Midjourney v6.5 Ultimate",
              renderSettings: {
                steps: 80,
                cfgScale: 8.0,
                seed: 847291039,
                atmosphere: "Volumetric Magenta Dawn"
              }
            }, null, 2);

            const conflictDetail = serviceRef.current.triggerCloudSyncDemo(
              'Candi_Borobudur_Config.json',
              localPayload,
              remotePayload
            );
            setActiveConflict(conflictDetail);
          } else {
            setSyncProgress(100);
            setSyncStatusText('Sinkronisasi Berhasil! Semua node terintegrasi secara mutlak.');
            serviceRef.current.addLog(getCurrentUserPersonaObject().name, 'Sync', 'Sinkronisasi cloud inkremental sukses penuh', 'Success');
            serviceRef.current.addNotification('sync_completed', 'Prosedur Sinkron Selesai', 'Master repositori biner cloud berhasil dimutakhirkan.');
            loadAllData();
            setTimeout(() => setSyncProgress(-1), 3500);
          }
        }, 1200);
      }, 1000);
    }, 800);
  };

  // Handle manual selection on conflict resolution matrix
  const handleResolveConflictDecision = (decision: 'keep_local' | 'keep_remote' | 'merge') => {
    setSyncProgress(100);
    setActiveConflict(null);
    
    let logsMsg = '';
    if (decision === 'keep_local') logsMsg = 'Menyelesaikan konflik sinkronisasi: Mempertahankan revisi lokal.';
    if (decision === 'keep_remote') logsMsg = 'Menyelesaikan konflik sinkronisasi: Mengutamakan file master remote.';
    if (decision === 'merge') logsMsg = 'Menyelesaikan konflik sinkronisasi: Rekonsiliasi merger properti.';

    setSyncStatusText(`Penyelesaian konflik terdaftar: ${logsMsg}`);
    serviceRef.current.addLog(getCurrentUserPersonaObject().name, 'Sync', logsMsg, 'Success');
    serviceRef.current.addNotification('sync_completed', 'Penyamaan Repositori Sukses', 'Konflik biner berhasil diselesaikan.');
    loadAllData();
    
    setTimeout(() => {
      setSyncProgress(-1);
    }, 4000);
  };

  const getNotificationIcon = (type: SystemNotification['type']) => {
    switch (type) {
      case 'member_joined': return <Users className="w-4 h-4 text-emerald-400" />;
      case 'member_left': return <UserMinus className="w-4 h-4 text-rose-400" />;
      case 'comment_added': return <MessageSquare className="w-4 h-4 text-cyan-400" />;
      case 'sync_completed': return <Cloud className="w-4 h-4 text-blue-400" />;
      case 'permission_changed': return <Shield className="w-4 h-4 text-purple-400" />;
      default: return <AlertCircle className="w-4 h-4 text-amber-400" />;
    }
  };

  // Filter team members based on selected team dropdown value
  const activeTeamObject = teams.find(t => t.id === selectedTeamId) || teams[0] || {
    id: 'team-indopilot',
    name: 'Nusantara Vision - Utama',
    createdAt: '2026-06-15 09:00',
    ownerId: 'member-owner-1',
    members: []
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-5 md:p-6 shadow-2xl flex flex-col gap-6 font-sans text-slate-100 min-h-[700px] relative overflow-hidden" id="collab-workspace-backplane">
      
      {/* Dynamic alert alert layout */}
      {alert && (
        <div className={`fixed bottom-6 right-6 z-50 max-w-sm border-2 p-4 rounded-2xl shadow-2xl animate-[slideIn_0.3s_ease-out] flex gap-3 items-start backdrop-blur-md ${
          alert.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
          alert.type === 'danger' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
          'bg-slate-900/90 border-blue-500/40 text-blue-200'
        }`}>
          <div className="p-1.5 rounded-lg bg-white/10 shrink-0">
            {alert.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          </div>
          <div>
            <span className="text-xs font-bold font-mono block">{alert.title}</span>
            <p className="text-[10px] text-white/75 mt-0.5 leading-relaxed">{alert.desc}</p>
          </div>
        </div>
      )}

      {/* Main Command Header Panel */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-tr from-emerald-500/10 to-transparent border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-md font-bold text-slate-100 tracking-wider uppercase font-sans">
                Team Workspace & Cloud Collaboration
              </h3>
              <span className="p-[1px] px-2 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[9px] font-mono font-bold rounded-full">Phase 12.4</span>
            </div>
            <p className="text-[11.5px] text-slate-500 font-sans mt-0.5">Dual-mode visual synchronization, split-pane conflict diff resolution, audit tracking, granular roles, secure sessions.</p>
          </div>
        </div>

        {/* Persona Simulator & Speed Dial panel */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-900/40 border border-slate-900 rounded-2xl p-2 select-none">
          <div className="flex items-center gap-1.5 px-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">Act-As Persona:</span>
            <select
              value={activeUserRole}
              onChange={(e) => {
                setActiveUserRole(e.target.value as UserRole);
                triggerNotification('info', 'Persona Diganti', `Anda sekarang bertindak dengan izin keamanan seorang "${e.target.value}".`);
              }}
              className="bg-slate-950 border border-slate-800 p-1 text-[10px] rounded-lg text-emerald-400 font-bold outline-none"
            >
              <option value="Owner">Owner (Izin Penuh)</option>
              <option value="Administrator">Administrator</option>
              <option value="Editor">Editor (Creative Node)</option>
              <option value="Reviewer">Reviewer (Peninjau)</option>
              <option value="Viewer">Viewer (Hanya Lihat)</option>
            </select>
          </div>

          <div className="border-l border-slate-905 h-5 hidden md:block" />

          <button
            onClick={() => setIsSimulatedWorkerActive(prev => !prev)}
            className={`px-2.5 py-1 text-[10px] rounded-lg border font-mono font-bold cursor-pointer transition-all flex items-center gap-1 ${
              isSimulatedWorkerActive 
                ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' 
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title="Automatically triggers live mock sync payloads, socket streams, and reviewer comments in the background"
          >
            <Wifi className={`w-3 h-3 ${isSimulatedWorkerActive ? 'animate-pulse' : ''}`} />
            Mock Socket Stream: {isSimulatedWorkerActive ? 'LIVE' : 'PAUSED'}
          </button>
        </div>
      </div>

      {/* Workspace Subheading Navigation Links */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-900 pb-1.5 select-none">
        {[
          { id: 'dashboard', label: 'Dashboard Utama', count: null },
          { id: 'team', label: 'Kelola Tim & Izin Role', count: activeTeamObject.members.length },
          { id: 'sync', label: 'Cloud Sync & Konflik', count: activeConflict ? '!' : null },
          { id: 'reviews', label: 'Review Adegan & Timeline', count: comments.filter(c => !c.isResolved).length },
          { id: 'security', label: 'Keamanan & Lembar Audit', count: null },
          { id: 'backups', label: 'Cloud Backup Vault', count: backups.length || null }
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setCollabSubTab(tb.id as any);
              loadAllData();
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl text-left cursor-pointer transition-all flex items-center gap-1.5 border border-transparent ${
              collabSubTab === tb.id 
                ? 'bg-slate-900 font-bold text-amber-400 border-slate-850' 
                : 'text-slate-450 hover:text-white hover:bg-slate-900/40'
            }`}
          >
            {tb.id === 'dashboard' && <Activity className="w-3.5 h-3.5" />}
            {tb.id === 'team' && <Users className="w-3.5 h-3.5" />}
            {tb.id === 'sync' && <Cloud className="w-3.5 h-3.5" />}
            {tb.id === 'reviews' && <MessageSquare className="w-3.5 h-3.5" />}
            {tb.id === 'security' && <Lock className="w-3.5 h-3.5" />}
            {tb.id === 'backups' && <History className="w-3.5 h-3.5" />}
            <span>{tb.label}</span>
            {tb.count !== null && (
              <span className={`text-[8.5px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                tb.id === 'sync' ? 'bg-rose-500 text-white animate-bounce' : 'bg-slate-950 text-slate-400 border border-slate-850'
              }`}>
                {tb.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* CORE COLLABORATION VIEWPORTS CONTAINER */}
      <div className="grid grid-cols-1 gap-6">
        
        {/* VIEW 1: COLLABORATION DASHBOARD OVERVIEW */}
        {collabSubTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Column Left (Colspan 8) - Summary, feed, active scene monitoring */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Dynamic Notification Banner / Status box */}
              <div className="bg-gradient-to-r from-emerald-950/20 to-slate-900/30 border border-emerald-500/20 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-350 uppercase tracking-wider font-mono">Workspace Terkoneksi & Aman</h4>
                    <p className="text-[11.5px] text-slate-400 mt-0.5 leading-relaxed">Berjalan di server regional secure cloud cluster **Borobudur-East**. Sesi transmisi terlindungi dengan enkripsi AES-256 GCM.</p>
                  </div>
                </div>
                <button
                  onClick={handleSimulateSync}
                  className="px-3.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-[10.5px] border border-emerald-500/25 rounded-xl cursor-pointer transition-colors shrink-0"
                >
                  Jalankan Sinkronisasi Proyek
                </button>
              </div>

              {/* Live Workspace Teams widget */}
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-500" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Tim Aktif & Status Live</h4>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Sineas kolaborator yang berpartisipasi saat ini pada file master.</p>
                    </div>
                  </div>
                  
                  {/* Switch Team Selector representator */}
                  <div className="flex items-center gap-1.5">
                    <select
                      value={selectedTeamId}
                      onChange={(e) => {
                        setSelectedTeamId(e.target.value);
                        loadAllData();
                      }}
                      className="bg-slate-950 border border-slate-850 p-1 px-2.5 text-xs rounded-xl outline-none"
                    >
                      {teams.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => setShowCreateTeamModal(true)}
                      className="p-1.5 bg-slate-950 border border-slate-850 text-slate-300 rounded-lg hover:bg-slate-900 cursor-pointer"
                      title="Buat Tim Baru"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Team Grid Members preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {activeTeamObject.members.map(member => (
                    <div key={member.id} className="bg-slate-950/40 hover:bg-slate-950 border border-slate-900 rounded-xl p-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 truncate">
                        <div className="relative shrink-0 select-none">
                          <img 
                            src={member.avatarUrl} 
                            alt={member.name} 
                            className="w-10 h-10 object-cover rounded-full border border-slate-800"
                            referrerPolicy="no-referrer"
                          />
                          <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-slate-950 ${
                            member.status === 'Online' ? 'bg-emerald-400' :
                            member.status === 'Away' ? 'bg-amber-400' :
                            'bg-slate-600'
                          }`} />
                        </div>
                        <div className="truncate flex flex-col">
                          <span className="text-xs font-bold text-slate-200 truncate">{member.name}</span>
                          <span className="text-[9.5px] font-mono text-slate-500 truncate mt-0.5">{member.email}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`text-[8.5px] font-mono p-0.5 px-2 font-black rounded-full select-none ${
                          member.role === 'Owner' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                          member.role === 'Administrator' ? 'bg-purple-500/10 border border-purple-500/30 text-purple-400' :
                          member.role === 'Editor' ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400' :
                          member.role === 'Reviewer' ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400' :
                          'bg-slate-500/10 border border-slate-500/30 text-slate-400'
                        }`}>
                          {member.role}
                        </span>
                        <span className="text-[7.5px] font-mono text-slate-600 block mt-1">{member.lastActive}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Invite trigger link button */}
                <div className="border-t border-slate-850 pt-3 flex justify-end">
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="px-3.5 py-1 text-[11px] bg-amber-500 text-slate-950 font-bold rounded-xl flex items-center gap-1 cursor-pointer hover:bg-amber-400 transition-colors"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Undang Rekan Kerja
                  </button>
                </div>

              </div>

              {/* Pending comments quick lists */}
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-sidebar-line-grey pb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-cyan-400" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Tinjauan Tim & Scene Updates</h4>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Tanggapan belum terselesaikan pada timeline dan storyboard.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setCollabSubTab('reviews')}
                    className="text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    Buka Diskusi <ArrowRight className="w-3" />
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {comments.slice(0, 2).map(thread => (
                    <div key={thread.id} className="bg-slate-950/50 border border-slate-900 rounded-xl p-3.5 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                        <div className="flex items-center gap-2">
                          <img 
                            src={thread.authorAvatar} 
                            alt={thread.authorName} 
                            className="w-6 h-6 rounded-full object-cover shrink-0" 
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-slate-200">{thread.authorName}</span>
                            <span className="text-[8px] font-mono text-slate-500">{thread.createdAt}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-[8px] select-none">
                          {thread.sceneId && (
                            <span className="p-0.5 px-1 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded">
                              Scene: {thread.sceneId}
                            </span>
                          )}
                          {thread.timelineTime && (
                            <span className="p-0.5 px-1 bg-amber-950 border border-amber-900 text-amber-400 rounded">
                              Timeline: {thread.timelineTime}s
                            </span>
                          )}
                          <span className={`p-0.5 px-1 rounded ${
                            thread.isResolved ? 'bg-emerald-950/80 border border-emerald-900 text-emerald-400' : 'bg-rose-950/80 border border-rose-900 text-rose-400 animate-pulse'
                          }`}>
                            {thread.isResolved ? 'RESOLVED' : 'UNRESOLVED'}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed pl-1.5 italic">
                        "{thread.content}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Column Right (Colspan 4) - Feed logger side bar and metrics */}
            <div className="lg:col-span-4 flex flex-col gap-6">

              {/* Feed Alert Panel notifications */}
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 flex flex-col gap-4 select-none">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                  <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-cyan-400" /> Kolportase Notifikasi
                  </span>
                  <button
                    onClick={() => {
                      serviceRef.current.markAllNotificationsAsRead();
                      loadAllData();
                      triggerNotification('info', 'Notifikasi Dibaca', 'Semua notifikasi ditandai telah dibaca.');
                    }}
                    className="text-[9px] text-slate-500 hover:text-white"
                  >
                    Tandai dibaca
                  </button>
                </div>

                <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
                  {notifications.map(no => (
                    <div key={no.id} className={`p-2.5 rounded-xl border flex gap-2 w-full transition-all ${
                      no.isRead ? 'bg-slate-950/40 border-slate-900/60 opacity-60' : 'bg-slate-950 border-slate-850/70'
                    }`}>
                      <div className="p-1.5 bg-slate-900 rounded-lg shrink-0 h-fit">
                        {getNotificationIcon(no.type)}
                      </div>
                      <div className="truncate flex flex-col">
                        <span className="text-[10.5px] font-bold text-slate-200">{no.title}</span>
                        <p className="text-[9px] text-slate-450 mt-0.5 leading-relaxed break-words whitespace-normal">{no.description}</p>
                        <span className="text-[7.5px] font-mono text-slate-600 block mt-1">{no.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Active Devices session list panel */}
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 flex flex-col gap-3.5">
                <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-400 hover:rotate-12 transition-transform" /> Monitor Perangkat Aktif
                </span>

                <div className="flex flex-col gap-2">
                  {sessions.map(se => (
                    <div key={se.id} className="bg-slate-950/60 p-2.5 border border-slate-900 rounded-xl flex items-center justify-between gap-3 select-none">
                      <div className="flex gap-2 truncate">
                        <div className="p-1.5 bg-slate-900/80 rounded-lg shrink-0">
                          {se.device.toLowerCase().includes('mac') || se.device.toLowerCase().includes('windows') ? (
                            <Laptop className="w-4 h-4 text-slate-400" />
                          ) : (
                            <Smartphone className="w-4 h-4 text-emerald-400" />
                          )}
                        </div>
                        <div className="truncate flex flex-col">
                          <span className="text-[10.5px] font-bold text-slate-200 truncate">{se.userName}</span>
                          <span className="text-[8.5px] text-slate-500 truncate mt-0.5 font-mono">{se.device}</span>
                        </div>
                      </div>

                      {se.isCurrent ? (
                        <span className="text-[8px] font-mono font-bold text-emerald-400 bg-emerald-500/10 p-0.5 px-1.5 rounded-full">Sesi Ini</span>
                      ) : (
                        <button
                          onClick={() => handleSessionCloseBtn(se.id)}
                          className="text-[9px] font-mono text-rose-450 hover:text-rose-400 font-bold"
                          title="Terminate remote session securely"
                        >
                          Diskonstr
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: TEAMS AND GRANULAR PERMISSIONS ROLES VIEW */}
        {collabSubTab === 'team' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Column Left (Colspan 5) - Add Member / Members List Panel */}
            <div className="lg:col-span-5 bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Daftar Anggota Tim</h4>
                  <p className="text-[10px] text-slate-500">Mutakhirkan peran hak akses kawan kerja.</p>
                </div>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="p-1.5 bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 rounded-lg transition-colors cursor-pointer"
                  title="Undang Member Berkas Baru"
                >
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {activeTeamObject.members.map(mb => (
                  <div key={mb.id} className="bg-slate-950/55 p-3.5 border border-slate-900 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 truncate">
                      <img 
                        src={mb.avatarUrl} 
                        alt={mb.name} 
                        className="w-9 h-9 object-cover rounded-full border border-slate-800" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="truncate flex flex-col">
                        <span className="text-xs font-bold text-slate-200 truncate">{mb.name}</span>
                        <span className="text-[9.5px] font-mono text-slate-500 truncate">{mb.email}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 select-none">
                      {mb.id !== 'member-owner-1' ? (
                        <>
                          <select
                            value={mb.role}
                            onChange={(e) => handleChangeMemberRole(mb.id, e.target.value as UserRole)}
                            className="bg-slate-900 border border-slate-800 p-0.5 text-[10px] text-slate-350 rounded-lg outline-none cursor-pointer"
                          >
                            <option value="Administrator">Administrator</option>
                            <option value="Editor">Editor</option>
                            <option value="Reviewer">Reviewer</option>
                            <option value="Viewer">Viewer</option>
                          </select>
                          <button
                            onClick={() => handleRemoveMember(mb.id)}
                            className="p-1 hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 rounded-lg cursor-pointer transition-colors"
                            title="Hapus member"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 p-0.5 px-2 rounded-full border border-amber-500/20 font-bold uppercase select-none">Owner</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column Right (Colspan 7) - Configurable Permissions Matrix Grid */}
            <div className="lg:col-span-7 bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
              <div className="border-b border-slate-850 pb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-purple-400" /> Matriks Izin Granular Per-Role
                </h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Konfigurasikan perizinan eksekusi cloud di bawah kepemimpinan Owner.</p>
              </div>

              {/* Matrix Table */}
              <div className="overflow-x-auto select-none">
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-500 text-[10px] uppercase font-mono tracking-wider font-semibold">
                      <th className="py-2 pr-4">Otoritas / Hak Akses</th>
                      <th className="py-2 text-center px-1">Admin</th>
                      <th className="py-2 text-center px-1 text-blue-400">Editor</th>
                      <th className="py-2 text-center px-1 text-cyan-400">Review</th>
                      <th className="py-2 text-center px-1 text-slate-400">Viewer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850/40">
                    {[
                      { key: 'canEditProject', desc: 'Skenario/Adegan' },
                      { key: 'canEditTimeline', desc: 'Timeline Keyframe' },
                      { key: 'canUploadAssets', desc: 'Ingestion Media Aset' },
                      { key: 'canManageTeam', desc: 'Undang Anggota Baru' },
                      { key: 'canDeleteAssets', desc: 'Basmi Aset Permanen' },
                      { key: 'canCreateBackup', desc: 'Buat Cloud Backup Point' },
                      { key: 'canTriggerSync', desc: 'Kompilasi Sinkron TLS' }
                    ].map(it => (
                      <tr key={it.key} className="hover:bg-slate-950/20">
                        <td className="py-2.5 font-semibold text-slate-300 pr-4">{it.desc}</td>
                        
                        {/* Admin column */}
                        <td className="py-2.5 text-center px-1">
                          <input 
                            type="checkbox"
                            checked={permissions.find(p => p.role === 'Administrator')?.[it.key as keyof RolePermissions] as boolean || false}
                            onChange={() => handlePermissionToggle('Administrator', it.key as any)}
                            className="bg-transparent text-emerald-500 border-slate-800 rounded focus:ring-0 cursor-pointer"
                          />
                        </td>

                        {/* Editor column */}
                        <td className="py-2.5 text-center px-1">
                          <input 
                            type="checkbox"
                            checked={permissions.find(p => p.role === 'Editor')?.[it.key as keyof RolePermissions] as boolean || false}
                            onChange={() => handlePermissionToggle('Editor', it.key as any)}
                            className="bg-transparent text-blue-500 border-slate-800 rounded focus:ring-0 cursor-pointer"
                          />
                        </td>

                        {/* Reviewer column */}
                        <td className="py-2.5 text-center px-1">
                          <input 
                            type="checkbox"
                            checked={permissions.find(p => p.role === 'Reviewer')?.[it.key as keyof RolePermissions] as boolean || false}
                            onChange={() => handlePermissionToggle('Reviewer', it.key as any)}
                            className="bg-transparent text-cyan-500 border-slate-800 rounded focus:ring-0 cursor-pointer"
                          />
                        </td>

                        {/* Viewer column */}
                        <td className="py-2.5 text-center px-1">
                          <input 
                            type="checkbox"
                            checked={permissions.find(p => p.role === 'Viewer')?.[it.key as keyof RolePermissions] as boolean || false}
                            onChange={() => handlePermissionToggle('Viewer', it.key as any)}
                            className="bg-transparent text-slate-500 border-slate-800 rounded focus:ring-0 cursor-pointer"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Warning label info */}
              <div className="flex gap-2.5 bg-slate-950 p-3 rounded-xl border border-slate-900 mt-2 select-none">
                <Info className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-[10px] text-slate-500 leading-relaxed">
                  Perubahan hak akses di atas disinkronkan secara atomik ke seluruh instansi. Pengguna yang sedang aktif dan terkena pencabutan izin akan mengalami freeze kontrol di panel masing-masing seketika.
                </span>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 3: CLOUD PROJECT SYNC AND SPLIT CONFLICT RESOLVER */}
        {collabSubTab === 'sync' && (
          <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Sync trigger progress station */}
            <div className="bg-slate-900/50 border border-slate-900 rounded-3xl p-5 md:p-6 flex flex-col gap-4 max-w-2xl mx-auto w-full">
              <div className="flex flex-col items-center justify-center text-center gap-2 select-none">
                <Cloud className={`w-10 h-10 ${syncProgress >= 0 && syncProgress < 100 ? 'animate-bounce text-amber-500' : 'text-blue-400'}`} />
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200">Kompilator Visual Sync Node</h4>
                <p className="text-[11px] text-slate-500 max-w-md">Sinkronisasikan draf timeline keyframe, scene storyboard, dan prompt master agar tetap kompatibel di repositori pusat.</p>
              </div>

              {/* Progress UI indicator bar */}
              {syncProgress >= 0 && (
                <div className="bg-slate-950 p-4 border border-slate-850 rounded-2xl flex flex-col gap-2 shadow-inner">
                  <div className="flex items-center justify-between font-mono text-[9px] text-slate-400 select-none">
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-3 h-3 animate-spin text-amber-500" />
                      {syncStatusText}
                    </span>
                    <span className="font-bold text-amber-500">{syncProgress}%</span>
                  </div>
                  
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-300" style={{ width: `${syncProgress}%` }} />
                  </div>
                </div>
              )}

              {/* Manual buttons */}
              {syncProgress === -1 && (
                <div className="flex flex-col sm:flex-row gap-2 justify-center mt-2">
                  <button
                    onClick={handleSimulateSync}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg text-slate-950 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" /> Mulai Sinkronisasi Repositori
                  </button>
                </div>
              )}
            </div>

            {/* SPLIT_SCREEN CONFLICT RESOLVER CANVAS PANEL Representation */}
            {activeConflict && (
              <div className="bg-slate-900/70 border border-rose-500/20 rounded-3xl p-4 md:p-6 flex flex-col gap-5 shadow-2xl">
                
                {/* Conflict header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-500/10 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-2xl animate-pulse">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest bg-rose-500/10 p-0.5 px-2 rounded-md">TABRAKAN KONFLIK</span>
                        <span className="text-[11px] text-slate-500 font-mono font-bold">File: {activeConflict.name}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">Dua kolaborator mengedit konfigurasi node yang sama. Selesaikan integrasi di bawah ini:</p>
                    </div>
                  </div>

                  <div className="flex gap-2 overflow-x-auto shrink-0 select-none">
                    <button
                      onClick={() => handleResolveConflictDecision('keep_local')}
                      className="px-3.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 font-bold text-[10.5px] border border-blue-500/25 rounded-xl cursor-pointer transition-colors"
                    >
                      Ambil Draft Lokal
                    </button>
                    <button
                      onClick={() => handleResolveConflictDecision('keep_remote')}
                      className="px-3.5 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-bold text-[10.5px] border border-purple-500/25 rounded-xl cursor-pointer transition-colors"
                    >
                      Ambil Remote Master
                    </button>
                    <button
                      onClick={() => handleResolveConflictDecision('merge')}
                      className="px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-[10.5px] rounded-xl cursor-pointer shadow-md transition-all"
                    >
                      Gabungkan (Merge Sync)
                    </button>
                  </div>
                </div>

                {/* Diff comparative grid block */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
                  
                  {/* Left Local Diff card */}
                  <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-blue-400 rounded-full" />
                        <span className="text-xs font-bold text-slate-300">DRAFT REVISI LOKAL</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-slate-500 block">{activeConflict.localValue.modifiedBy}</span>
                        <span className="text-[8px] text-slate-650 block">Modifikasi: {activeConflict.localValue.modifiedAt}</span>
                      </div>
                    </div>

                    <pre className="text-[10px] text-blue-350 bg-slate-1000 p-3 rounded-xl border border-blue-950/20 overflow-x-auto leading-relaxed max-h-[220px]">
                      {activeConflict.localValue.content}
                    </pre>
                  </div>

                  {/* Right Remote Diff card */}
                  <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-purple-400 rounded-full border border-black" />
                        <span className="text-xs font-bold text-slate-300">MASTER REVISI REMOTE</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-slate-500 block">{activeConflict.remoteValue.modifiedBy}</span>
                        <span className="text-[8px] text-slate-650 block">Modifikasi: {activeConflict.remoteValue.modifiedAt}</span>
                      </div>
                    </div>

                    <pre className="text-[10px] text-purple-350 bg-slate-1000 p-3 rounded-xl border border-purple-950/20 overflow-x-auto leading-relaxed max-h-[220px]">
                      {activeConflict.remoteValue.content}
                    </pre>
                  </div>

                </div>

              </div>
            )}

          </div>
        )}

        {/* VIEW 4: COMMENTS, REVIEWS & FEEDBACK DISCUSSION ENGINE */}
        {collabSubTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Column Left (Colspan 4) - Post a scene or timeline comment review comment form */}
            <div className="lg:col-span-4 bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 h-fit flex flex-col gap-4">
              <div className="border-b border-slate-850 pb-2 leading-tight">
                <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1">
                  <Plus className="w-4 h-4 text-cyan-400" /> Sematkan Catatan Baru
                </span>
                <p className="text-[10px] text-slate-500 mt-1">Bubuhkan coretan review langsung ke titik koordinat timeline sora video.</p>
              </div>

              <form onSubmit={handleAddCommentSubmit} className="flex flex-col gap-4 text-xs">
                
                <div className="flex bg-slate-950 border border-slate-850 rounded-xl p-0.5 select-none">
                  <button
                    type="button"
                    onClick={() => setCommentType('scene')}
                    className={`py-1 w-1/2 rounded-lg text-[10.5px] font-bold ${commentType === 'scene' ? 'bg-slate-900 text-cyan-400' : 'text-slate-500'}`}
                  >
                    Komentar Adegan
                  </button>
                  <button
                    type="button"
                    onClick={() => setCommentType('timeline')}
                    className={`py-1 w-1/2 rounded-lg text-[10.5px] font-bold ${commentType === 'timeline' ? 'bg-slate-900 text-amber-400' : 'text-slate-500'}`}
                  >
                    Komentar Timeline
                  </button>
                </div>

                {commentType === 'scene' ? (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Target Scene ID</span>
                    <select
                      value={targetScene}
                      onChange={(e) => setTargetScene(e.target.value)}
                      className="bg-slate-950 border border-slate-850 p-2 text-white rounded-xl outline-none text-xs"
                    >
                      <option value="scene-1">Adegan 1: Candi Borobudur Fajar</option>
                      <option value="scene-2">Adegan 2: Cyberpunk Jakarta Traffic</option>
                      <option value="scene-3">Adegan 3: Penari Tradisional Hologram</option>
                    </select>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Posisi Detik Timeline (seconds)</span>
                    <input 
                      type="number"
                      step="0.1"
                      min="0"
                      max="120"
                      value={targetTime}
                      onChange={(e) => setTargetTime(parseFloat(e.target.value))}
                      className="bg-slate-950 border border-slate-850 p-2 text-white rounded-xl outline-none font-mono text-xs"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Isi Masukan Tinjauan</span>
                  <textarea 
                    rows={4}
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Sematkan saran koreksi atau tinjauan detail adegan..."
                    className="bg-slate-950 border border-slate-850 p-2.5 rounded-xl outline-none text-white leading-relaxed resize-none focus:border-cyan-500 text-xs"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 font-bold text-xs text-slate-950 rounded-xl cursor-pointer shadow-lg transition-colors"
                >
                  Publikasikan Catatan Review
                </button>

              </form>
            </div>

            {/* Column Right (Colspan 8) - Interactive Collapsible Thread list */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest pl-1">
                Utas Komentar & Diskusi Tinjauan ({comments.length})
              </span>

              <div className="flex flex-col gap-4 max-h-[580px] overflow-y-auto pr-1">
                {comments.length === 0 ? (
                  <div className="border border-dashed border-slate-900 bg-slate-950/25 py-24 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-500 text-xs text-center select-none font-sans">
                    <MessageSquare className="w-8 h-8 text-slate-700 animate-pulse" />
                    <span>Lembung review kosong</span>
                    <span className="text-[10px] text-slate-600">Sematkan catatan pada formulir kiri untuk memulai diskusi.</span>
                  </div>
                ) : (
                  comments.map(thread => (
                    <div 
                      key={thread.id} 
                      className={`border rounded-2xl p-4.5 flex flex-col gap-3.5 transition-all ${
                        thread.isResolved 
                          ? 'bg-slate-950/30 border-slate-900/40 opacity-70' 
                          : 'bg-slate-900/45 border-slate-900'
                      }`}
                    >
                      
                      {/* Thread Header card */}
                      <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                        <div className="flex items-center gap-2.5">
                          <img 
                            src={thread.authorAvatar} 
                            alt={thread.authorName} 
                            className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-850" 
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-slate-200">{thread.authorName}</span>
                              <span className="text-[8.5px] font-mono bg-slate-950 border border-slate-850 text-slate-500 rounded p-[1px] px-1.5 font-bold uppercase">{thread.role}</span>
                            </div>
                            <span className="text-[8.5px] font-mono text-slate-650 block mt-0.5">{thread.createdAt}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 select-none">
                          <div className="flex gap-1">
                            {thread.sceneId && (
                              <span className="text-[8.5px] font-mono font-bold p-0.5 px-1.5 bg-indigo-950/70 text-indigo-400 border border-indigo-900/40 rounded">Scene: {thread.sceneId}</span>
                            )}
                            {thread.timelineTime && (
                              <span className="text-[8.5px] font-mono font-bold p-0.5 px-1.5 bg-amber-950/70 text-amber-400 border border-amber-900/40 rounded">Timeline: {thread.timelineTime}s</span>
                            )}
                          </div>

                          {!thread.isResolved ? (
                            <button
                              onClick={() => handleResolveThread(thread.id)}
                              className="px-2 py-0.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded font-mono font-bold text-[8.5px] cursor-pointer transition-colors"
                            >
                              Selesaikan Utas
                            </button>
                          ) : (
                            <div className="flex items-center gap-1 text-[8.5px] font-mono text-emerald-400 bg-emerald-500/10 p-0.5 px-1.5 rounded border border-emerald-500/20 font-semibold">
                              <Check className="w-3 h-3" /> Resolved oleh {thread.resolvedBy}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Content text */}
                      <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans font-medium pl-1 italic">
                        "{thread.content}"
                      </p>

                      {/* Comment Replies Stack */}
                      {thread.replies.length > 0 && (
                        <div className="bg-slate-950/50 rounded-xl p-3 border border-slate-905 flex flex-col gap-3">
                          {thread.replies.map(rep => (
                            <div key={rep.id} className="flex gap-2.5 items-start">
                              <img 
                                src={rep.authorAvatar} 
                                alt={rep.authorName} 
                                className="w-5.5 h-5.5 rounded-full object-cover shrink-0 mt-0.5" 
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-grow">
                                <span className="text-[10.5px] font-bold text-slate-200">{rep.authorName}</span>
                                <span className="text-[7.5px] font-mono text-slate-650 ml-1.5">{rep.createdAt}</span>
                                <p className="text-[10.5px] text-slate-400 leading-relaxed mt-0.5 whitespace-normal break-all">
                                  {rep.content}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Quick reply Input box */}
                      {!thread.isResolved && (
                        <div className="flex items-center gap-2 bg-slate-950 border border-slate-900 p-1.5 rounded-xl mt-1">
                          <input 
                            type="text" 
                            placeholder="Tulis balasan koordinasi..."
                            value={commentReplyTexts[thread.id] || ''}
                            onChange={(e) => setCommentReplyTexts({ ...commentReplyTexts, [thread.id]: e.target.value })}
                            onKeyDown={(e) => e.key === 'Enter' && handleReplySubmit(thread.id)}
                            className="bg-transparent border-none text-[10.5px] text-white outline-none w-full px-2"
                          />
                          <button
                            onClick={() => handleReplySubmit(thread.id)}
                            className="p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                    </div>
                  ))
                )}
              </div>

            </div>

          </div>
        )}

        {/* VIEW 5: SECURITY AUDIT LOGS & SESSION TERMINATION CENTER */}
        {collabSubTab === 'security' && (
          <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Quick dashboard metrics row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-3.5 px-4.5 flex items-center justify-between select-none">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Enkripsi Biner TLS</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">TLS 1.3 - AES GCM</span>
                </div>
                <div className="p-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-lg">
                  <Lock className="w-4 h-4 animate-pulse" />
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-3.5 px-4.5 flex items-center justify-between select-none">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Kredibilitas Audit</span>
                  <span className="text-sm font-bold text-cyan-400 font-mono">100% Secure Node</span>
                </div>
                <div className="p-2 bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 rounded-lg">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-3.5 px-4.5 flex items-center justify-between select-none">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">IP Geolocation Whitelist</span>
                  <span className="text-sm font-bold text-purple-400 font-mono">South East Asia Pool</span>
                </div>
                <div className="p-2 bg-purple-500/15 border border-purple-500/30 text-purple-400 rounded-lg">
                  <Server className="w-4 h-4" />
                </div>
              </div>

            </div>

            {/* Audit Logs Table block */}
            <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Buku Besar Audit (Security Logs)</h4>
                  <p className="text-[10px] text-slate-500">Rekaman otomatis koordinat otentikasi sesi dan manipulasi metadata.</p>
                </div>
                <button
                  onClick={() => {
                    serviceRef.current.clearAuditLogs();
                    loadAllData();
                    triggerNotification('danger', 'Audit Logs Direset', 'Catatan lembar audit logs dikosongkan.');
                  }}
                  className="px-3 py-1 bg-rose-500/10 border border-rose-500/25 text-rose-400 font-bold hover:bg-rose-500/20 text-[9.5px] rounded-xl cursor-pointer transition-colors select-none"
                >
                  Bersihkan Laporan Audit
                </button>
              </div>

              {/* Table wrapper */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11.5px] min-w-[700px] border-collapse select-none">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-500 text-[10px] uppercase font-mono font-semibold tracking-wider">
                      <th className="py-2.5">Waktu Stamp</th>
                      <th className="py-2.5">Aktor Pengguna</th>
                      <th className="py-2.5">Mutasi / Sektor</th>
                      <th className="py-2.5">Uraian Tindakan</th>
                      <th className="py-2.5 font-mono">IP Address</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850/40">
                    {auditLogs.map(l => (
                      <tr key={l.id} className="hover:bg-slate-950/25">
                        <td className="py-3 font-mono text-[10px] text-slate-450">{l.timestamp}</td>
                        <td className="py-3 font-semibold text-slate-200">{l.user}</td>
                        <td className="py-3 shrink-0">
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            l.category === 'Security' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                            l.category === 'Sync' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            l.category === 'Team' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                            'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          }`}>
                            {l.category}
                          </span>
                        </td>
                        <td className="py-3 text-slate-350">{l.action}</td>
                        <td className="py-3 font-mono text-[10px] text-slate-550">{l.ipAddress}</td>
                        <td className="py-3 font-mono text-[10px]">
                          <span className={l.status === 'Success' ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}>
                            {l.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 6: CLOUD BACKUP HISTORY & RECOVERY POINT ROLLBACKS */}
        {collabSubTab === 'backups' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-[fadeIn_0.2s_ease-out]">
            
            {/* Column Left (Colspan 4) - Register manual backup checkpoint form */}
            <div className="lg:col-span-4 bg-slate-900/50 border border-slate-900 rounded-2xl p-4 md:p-5 h-fit flex flex-col gap-4">
              <div className="border-b border-sidebar-line-grey pb-2">
                <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                  <History className="w-4 h-4 text-amber-500" /> Tulis Backup Point Baru
                </span>
                <p className="text-[10px] text-slate-500 mt-1">Simpan snapshot biner database kawan kerja untuk evakuasi jika terjadi malfungsi.</p>
              </div>

              <form onSubmit={handleCreateBackupSubmit} className="flex flex-col gap-4 text-xs font-sans">
                
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Label Backup Checkpoint</span>
                  <input 
                    type="text"
                    value={backupName}
                    onChange={(e) => setBackupName(e.target.value)}
                    placeholder="e.g. Backup_Indomp4_rev3"
                    className="bg-slate-950 border border-slate-850 p-2 text-white rounded-xl outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">Uraian Transparansi Perubahan</span>
                  <textarea 
                    rows={4}
                    value={backupDesc}
                    onChange={(e) => setBackupDesc(e.target.value)}
                    placeholder="Sebutkan deskripsi perihal checkpoint cadangan biner ini..."
                    className="bg-slate-950 border border-slate-850 p-2 text-white rounded-xl outline-none resize-none leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-405 hover:to-amber-500 font-bold text-xs rounded-xl shadow-lg cursor-pointer text-slate-950 transition-colors"
                >
                  Eksekusi Snapshot Cadangan Cloud
                </button>

              </form>
            </div>

            {/* Column Right (Colspan 8) - Rollback history index list */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest pl-1">
                Gudang Pencadangan Kawan Kerja ({backups.length})
              </span>

              <div className="flex flex-col gap-3 max-h-[580px] overflow-y-auto pr-1">
                {backups.length === 0 ? (
                  <div className="border border-dashed border-slate-900 bg-slate-950/25 py-24 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-500 text-xs text-center select-none">
                    <History className="w-8 h-8 text-slate-700 animate-pulse" />
                    <span>Belum ada poin backup terdaftar</span>
                    <span className="text-[10px] text-slate-600">Tekan tombol form samping untuk menerbitkan rollback checkpoint manual pertama.</span>
                  </div>
                ) : (
                  backups.map(bk => (
                    <div key={bk.id} className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="truncate flex-grow">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-slate-200">{bk.name}</span>
                          <span className={`text-[8px] font-mono font-semibold px-1.5 py-0.2 rounded ${
                            bk.isAuto ? 'bg-cyan-950/80 border border-cyan-900 text-cyan-400' : 'bg-amber-950/80 border border-amber-900 text-amber-400'
                          }`}>
                            {bk.isAuto ? 'SISTEM LOG AUTO' : 'PENGGUNA MANUAL'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-450 mt-1 truncate max-w-lg leading-relaxed">{bk.description}</p>
                        
                        <div className="flex items-center gap-2 mt-2 font-mono text-[8.5px] text-slate-605 select-none">
                          <span>Ukuran: {bk.sizeMb}</span>
                          <span>|</span>
                          <span>Timestamp: {bk.timestamp}</span>
                          <span>|</span>
                          <span>Inisiasi: {bk.createdBy}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 self-start sm:self-center shrink-0">
                        <button
                          onClick={() => handleBackupRestore(bk.id)}
                          className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500/15 to-emerald-500/25 text-emerald-400 border border-emerald-500/20 hover:border-emerald-500/40 text-[10px] font-bold rounded-xl cursor-pointer transition-colors"
                          title="Restore whole database back to this snapshot point"
                        >
                          Terapkan Rollback
                        </button>
                        <button
                          onClick={() => handleBackupDelete(bk.id)}
                          className="p-1.5 hover:bg-rose-500/10 hover:text-rose-450 rounded-lg text-slate-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>

          </div>
        )}

      </div>

      {/* MODAL 1: CREATE NEW TEAM SIMULATOR */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full flex flex-col gap-4 shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Deklarasikan Tim Kolaborasi Baru</span>
              <button onClick={() => setShowCreateTeamModal(false)} className="p-1 hover:bg-slate-950 text-slate-500 hover:text-white rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTeamSubmit} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase">Nama Tim / Workspace</span>
                <input 
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  placeholder="e.g. Cinema ID Production"
                  className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white text-xs"
                  required
                />
              </div>

              <div className="flex gap-2 justify-end mt-1 select-none">
                <button
                  type="button"
                  onClick={() => setShowCreateTeamModal(false)}
                  className="px-3 py-1 bg-slate-950 text-slate-500 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1 bg-amber-500 text-slate-950 font-bold rounded-lg"
                >
                  Instansiasi Tim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INVITE NEW MEMBER */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-md w-full flex flex-col gap-4 shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Undang Rekan Kreatif Baru</span>
              <button onClick={() => setShowInviteModal(false)} className="p-1 hover:bg-slate-950 text-slate-500 hover:text-white rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="flex flex-col gap-4 text-xs font-sans">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase">Nama Lengkap Rekan</span>
                <input 
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Budi Susanto"
                  className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white text-xs"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase">Alamat Email Korespondensi</span>
                <input 
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="budi.s@nusantaravision.ai"
                  className="bg-slate-950 border border-slate-850 p-2 rounded-xl outline-none text-white text-xs"
                  required
                />
              </div>

              <div className="flex flex-col gap-1 mb-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase">Delegasi Struktur Role Utama</span>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="bg-slate-950 border border-slate-850 p-2 rounded-xl text-white text-xs outline-none cursor-pointer"
                >
                  <option value="Administrator">Administrator (Delegasi Tim)</option>
                  <option value="Editor">Editor (Creative Artist)</option>
                  <option value="Reviewer">Reviewer (Umpan Balik Client)</option>
                  <option value="Viewer">Viewer (Hanya Tinjauan Pasif)</option>
                </select>
              </div>

              <div className="flex gap-2 justify-end mt-2 select-none">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-3 py-1 bg-slate-950 text-slate-500 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 font-bold rounded-lg text-slate-950"
                >
                  Kirim Undangan TLS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
