// NusantaraVision AI — Phase 12.4 Cloud Collaboration & Team Workspace

export type UserRole = 'Owner' | 'Administrator' | 'Editor' | 'Reviewer' | 'Viewer';

export interface RolePermissions {
  role: UserRole;
  canEditProject: boolean;
  canUploadAssets: boolean;
  canEditTimeline: boolean;
  canManageTeam: boolean;
  canDeleteAssets: boolean;
  canApproveReview: boolean;
  canTriggerSync: boolean;
  canCreateBackup: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  status: 'Online' | 'Offline' | 'Away';
  joinedAt: string;
  lastActive: string;
  activeDevice?: string;
}

export interface TeamWorkspace {
  id: string;
  name: string;
  createdAt: string;
  ownerId: string;
  members: TeamMember[];
}

export interface CommentReply {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface CommentThread {
  id: string;
  projectId: string;
  sceneId?: string; // Scene-specific comments
  timelineTime?: number; // Timeline track specific comments (timestamp in seconds)
  authorId: string;
  authorName: string;
  authorAvatar: string;
  role: UserRole;
  content: string;
  createdAt: string;
  isResolved: boolean;
  resolvedBy?: string;
  replies: CommentReply[];
}

export interface SyncConflict {
  id: string;
  type: 'project' | 'asset' | 'prompt' | 'timeline';
  targetId: string;
  name: string;
  localValue: {
    modifiedBy: string;
    modifiedAt: string;
    content: string; // Serialized settings/properties
  };
  remoteValue: {
    modifiedBy: string;
    modifiedAt: string;
    content: string;
  };
}

export interface SystemNotification {
  id: string;
  type: 'member_joined' | 'member_left' | 'project_updated' | 'comment_added' | 'sync_completed' | 'permission_changed' | 'security_alert';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
}

export interface CollaborationActivity {
  id: string;
  timestamp: string;
  user: string;
  category: 'Login' | 'Project' | 'Asset' | 'Sync' | 'Export' | 'Comment' | 'Team' | 'Security' | 'Backup';
  action: string;
  ipAddress: string;
  device: string;
  status: 'Success' | 'Warning' | 'Blocked';
}

export interface CloudBackupPoint {
  id: string;
  name: string;
  description: string;
  timestamp: string;
  sizeMb: string;
  createdBy: string;
  isAuto: boolean;
  // Deep serialized sandbox state
  workspaceState: {
    teams: TeamWorkspace[];
    permissions: RolePermissions[];
    threads: CommentThread[];
    notifications: SystemNotification[];
  };
}

export interface ActiveSession {
  id: string;
  userId: string;
  userName: string;
  device: string;
  location: string;
  ipAddress: string;
  startedAt: string;
  isCurrent: boolean;
}

// Preset Default configurable Role Permissions Matrix
const DEFAULT_ROLE_PERMISSIONS: RolePermissions[] = [
  {
    role: 'Owner',
    canEditProject: true,
    canUploadAssets: true,
    canEditTimeline: true,
    canManageTeam: true,
    canDeleteAssets: true,
    canApproveReview: true,
    canTriggerSync: true,
    canCreateBackup: true
  },
  {
    role: 'Administrator',
    canEditProject: true,
    canUploadAssets: true,
    canEditTimeline: true,
    canManageTeam: true,
    canDeleteAssets: true,
    canApproveReview: true,
    canTriggerSync: true,
    canCreateBackup: true
  },
  {
    role: 'Editor',
    canEditProject: true,
    canUploadAssets: true,
    canEditTimeline: true,
    canManageTeam: false,
    canDeleteAssets: false,
    canApproveReview: false,
    canTriggerSync: true,
    canCreateBackup: true
  },
  {
    role: 'Reviewer',
    canEditProject: false,
    canUploadAssets: false,
    canEditTimeline: false,
    canManageTeam: false,
    canDeleteAssets: false,
    canApproveReview: true,
    canTriggerSync: false,
    canCreateBackup: false
  },
  {
    role: 'Viewer',
    canEditProject: false,
    canUploadAssets: false,
    canEditTimeline: false,
    canManageTeam: false,
    canDeleteAssets: false,
    canApproveReview: false,
    canTriggerSync: false,
    canCreateBackup: false
  }
];

// Preset Team Workspaces
const PRESET_TEAMS: TeamWorkspace[] = [
  {
    id: 'team-indopilot',
    name: 'Nusantara Vision - Utama',
    createdAt: '2026-06-15 09:00',
    ownerId: 'member-owner-1',
    members: [
      {
        id: 'member-owner-1',
        name: 'Adimove (Anda)',
        email: 'adimove3@gmail.com',
        role: 'Owner',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
        status: 'Online',
        joinedAt: '2026-06-15 09:00',
        lastActive: 'Baru saja',
        activeDevice: 'MacBook Pro - Jakarta'
      },
      {
        id: 'member-admin-1',
        name: 'Sarah Dian',
        email: 'sarah.d@nusantaravision.ai',
        role: 'Administrator',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
        status: 'Away',
        joinedAt: '2026-06-15 11:30',
        lastActive: '10m lalu',
        activeDevice: 'iPad Air - Depok'
      },
      {
        id: 'member-editor-1',
        name: 'Budi Hartono',
        email: 'budi.h@nusantaravision.ai',
        role: 'Editor',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
        status: 'Online',
        joinedAt: '2026-06-16 14:15',
        lastActive: 'Aktif saat ini',
        activeDevice: 'Windows Workstation - Bandung'
      },
      {
        id: 'member-reviewer-1',
        name: 'Wati Lestari',
        email: 'wati.reviewer@cinema.id',
        role: 'Reviewer',
        avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop',
        status: 'Offline',
        joinedAt: '2026-06-18 10:00',
        lastActive: '5 jam lalu',
        activeDevice: 'iPhone 15 - Surabaya'
      }
    ]
  }
];

// Preset Active Sessions
const PRESET_SESSIONS: ActiveSession[] = [
  {
    id: 'sess-1',
    userId: 'member-owner-1',
    userName: 'Adimove (Anda)',
    device: 'Chrome Browser v127 (Mac OS X)',
    location: 'Jakarta Selatan, Indonesia',
    ipAddress: '182.253.140.22',
    startedAt: '2026-06-22 08:30',
    isCurrent: true
  },
  {
    id: 'sess-2',
    userId: 'member-owner-1',
    userName: 'Adimove (Anda)',
    device: 'Mobile Safari (iPhone 15 Pro)',
    location: 'Jakarta Selatan, Indonesia',
    ipAddress: '114.124.200.77',
    startedAt: '2026-06-22 07:15',
    isCurrent: false
  }
];

// Preset comments threads (timeline comments and scene comments)
const PRESET_COMMENTS: CommentThread[] = [
  {
    id: 'thread-1',
    projectId: 'project-preset-util',
    sceneId: 'scene-1',
    authorId: 'member-reviewer-1',
    authorName: 'Wati Lestari',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop',
    role: 'Reviewer',
    content: 'Pencahayaan oranye fajar di bagian atas candi sangat fantastis! Namun pertimbangkan untuk menambahkan kepulan kabut tebal di bagian bawah lembah agar lebih dramatis.',
    createdAt: '2026-06-21 15:40',
    isResolved: false,
    replies: [
      {
        id: 'rep-1',
        authorId: 'member-editor-1',
        authorName: 'Budi Hartono',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
        content: '@Wati Lestari setuju! Saya akan merekam visual uap embun pagi menggunakan overlay render pada video transisi.',
        createdAt: '2026-06-21 16:12'
      }
    ]
  },
  {
    id: 'thread-2',
    projectId: 'project-preset-util',
    timelineTime: 8.5, // 8.5 seconds mark on timeline
    authorId: 'member-admin-1',
    authorName: 'Sarah Dian',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    role: 'Administrator',
    content: 'Transisi volume dubbing / voiceover disini harus di-fade down secara perlahan (sekitar -3dB) agar efek musik suling bambu dapat masuk lebih terdengar.',
    createdAt: '2026-06-22 01:05',
    isResolved: true,
    resolvedBy: 'Budi Hartono',
    replies: []
  }
];

// In-Memory & LocalStorage Core Replication
export class CollabRecoveryEngine {
  private TEAMS_KEY = 'nv_collab_teams';
  private PERMISSIONS_KEY = 'nv_collab_permissions';
  private COMMENTS_KEY = 'nv_collab_comments';
  private NOTIFICATIONS_KEY = 'nv_collab_notifications';
  private LOGS_KEY = 'nv_collab_logs';
  private BACKUPS_KEY = 'nv_collab_backups';
  private SESSIONS_KEY = 'nv_collab_sessions';

  public saveTeams(teams: TeamWorkspace[]) {
    localStorage.setItem(this.TEAMS_KEY, JSON.stringify(teams));
  }
  public loadTeams(): TeamWorkspace[] {
    const data = localStorage.getItem(this.TEAMS_KEY);
    if (!data) {
      this.saveTeams(PRESET_TEAMS);
      return [...PRESET_TEAMS];
    }
    return JSON.parse(data);
  }

  public savePermissions(perms: RolePermissions[]) {
    localStorage.setItem(this.PERMISSIONS_KEY, JSON.stringify(perms));
  }
  public loadPermissions(): RolePermissions[] {
    const data = localStorage.getItem(this.PERMISSIONS_KEY);
    if (!data) {
      this.savePermissions(DEFAULT_ROLE_PERMISSIONS);
      return [...DEFAULT_ROLE_PERMISSIONS];
    }
    return JSON.parse(data);
  }

  public saveComments(comments: CommentThread[]) {
    localStorage.setItem(this.COMMENTS_KEY, JSON.stringify(comments));
  }
  public loadComments(): CommentThread[] {
    const data = localStorage.getItem(this.COMMENTS_KEY);
    if (!data) {
      this.saveComments(PRESET_COMMENTS);
      return [...PRESET_COMMENTS];
    }
    return JSON.parse(data);
  }

  public saveNotifications(noti: SystemNotification[]) {
    localStorage.setItem(this.NOTIFICATIONS_KEY, JSON.stringify(noti));
  }
  public loadNotifications(): SystemNotification[] {
    const data = localStorage.getItem(this.NOTIFICATIONS_KEY);
    if (!data) {
      const initial: SystemNotification[] = [
        {
          id: 'not-1',
          type: 'member_joined',
          title: 'Partner Baru Terkoneksi',
          description: 'Sineas Budi Hartono bergabung ke dalam tim Nusantara Vision - Utama.',
          timestamp: '2026-06-22 01:20',
          isRead: false
        },
        {
          id: 'not-2',
          type: 'sync_completed',
          title: 'Data Proyek Sinkron',
          description: 'Timline scene Candi Borobudur berhasil disinkronkan ke server pusat.',
          timestamp: '2026-06-22 03:45',
          isRead: true
        }
      ];
      this.saveNotifications(initial);
      return initial;
    }
    return JSON.parse(data);
  }

  public saveLogs(logs: CollaborationActivity[]) {
    localStorage.setItem(this.LOGS_KEY, JSON.stringify(logs));
  }
  public loadLogs(): CollaborationActivity[] {
    const data = localStorage.getItem(this.LOGS_KEY);
    if (!data) {
      const initial: CollaborationActivity[] = [
        {
          id: 'log-1',
          timestamp: '2026-06-22 04:30',
          user: 'Budi Hartono',
          category: 'Sync',
          action: 'Mengeksekusi sinkronisasi aset storyboard dan timeline',
          ipAddress: '202.80.212.19',
          device: 'Vivaldi Browser (Windows 11)',
          status: 'Success'
        },
        {
          id: 'log-2',
          timestamp: '2026-06-22 05:01',
          user: 'Adimove (Anda)',
          category: 'Login',
          action: 'Melakukan autentikasi token cloud session',
          ipAddress: '182.253.140.22',
          device: 'MacBook Pro - Chrome Browser',
          status: 'Success'
        }
      ];
      this.saveLogs(initial);
      return initial;
    }
    return JSON.parse(data);
  }

  public saveBackups(backups: CloudBackupPoint[]) {
    localStorage.setItem(this.BACKUPS_KEY, JSON.stringify(backups));
  }
  public loadBackups(): CloudBackupPoint[] {
    const data = localStorage.getItem(this.BACKUPS_KEY);
    return data ? JSON.parse(data) : [];
  }

  public saveSessions(sessions: ActiveSession[]) {
    localStorage.setItem(this.SESSIONS_KEY, JSON.stringify(sessions));
  }
  public loadSessions(): ActiveSession[] {
    const data = localStorage.getItem(this.SESSIONS_KEY);
    if (!data) {
      this.saveSessions(PRESET_SESSIONS);
      return [...PRESET_SESSIONS];
    }
    return JSON.parse(data);
  }
}

// Collaboration Manager API System
export class AICollaborationService {
  private teams: TeamWorkspace[] = [];
  private permissions: RolePermissions[] = [];
  private comments: CommentThread[] = [];
  private notifications: SystemNotification[] = [];
  private logs: CollaborationActivity[] = [];
  private backups: CloudBackupPoint[] = [];
  private sessions: ActiveSession[] = [];
  private recovery = new CollabRecoveryEngine();

  constructor() {
    this.refresh();
  }

  public refresh() {
    this.teams = this.recovery.loadTeams();
    this.permissions = this.recovery.loadPermissions();
    this.comments = this.recovery.loadComments();
    this.notifications = this.recovery.loadNotifications();
    this.logs = this.recovery.loadLogs();
    this.backups = this.recovery.loadBackups();
    this.sessions = this.recovery.loadSessions();
  }

  private persist() {
    this.recovery.saveTeams(this.teams);
    this.recovery.savePermissions(this.permissions);
    this.recovery.saveComments(this.comments);
    this.recovery.saveNotifications(this.notifications);
    this.recovery.saveLogs(this.logs);
    this.recovery.saveBackups(this.backups);
    this.recovery.saveSessions(this.sessions);
  }

  // --- TEAM OPERATIONS ---
  public getTeams(): TeamWorkspace[] {
    return this.teams;
  }

  public createTeam(name: string, ownerId: string): TeamWorkspace {
    const newTeam: TeamWorkspace = {
      id: `team-${Date.now()}`,
      name,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      ownerId,
      members: [
        {
          id: ownerId,
          name: 'Adimove (Anda)',
          email: 'adimove3@gmail.com',
          role: 'Owner',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
          status: 'Online',
          joinedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          lastActive: 'Baru saja'
        }
      ]
    };
    this.teams.push(newTeam);
    this.addLog('Adimove (Anda)', 'Team', `Membuat tim kolaborasi workspace baru: "${name}"`);
    this.persist();
    return newTeam;
  }

  public inviteTeamMember(teamId: string, name: string, email: string, role: UserRole): TeamMember | null {
    const team = this.teams.find(t => t.id === teamId);
    if (!team) return null;

    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name,
      email,
      role,
      avatarUrl: name.toLowerCase().includes('sarah') 
        ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      status: 'Online',
      joinedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      lastActive: 'Aktif saat ini'
    };

    team.members.push(newMember);
    this.addLog('Adimove (Anda)', 'Team', `Mengundang member "${name}" sebagai role ${role} ke tim`);
    this.addNotification('member_joined', 'Kolaborator Bergabung', `${name} bergabung ke dalam ruangan kerja tim.`);
    this.persist();
    return newMember;
  }

  public removeTeamMember(teamId: string, memberId: string) {
    const team = this.teams.find(t => t.id === teamId);
    if (!team) return;

    const target = team.members.find(m => m.id === memberId);
    if (!target) return;

    team.members = team.members.filter(m => m.id !== memberId);
    this.addLog('Adimove (Anda)', 'Team', `Mengeluarkan member "${target.name}" dari tim`);
    this.addNotification('member_left', 'Kolaborator Keluar', `${target.name} telah dikeluarkan atau keluar dari tim.`);
    this.persist();
  }

  public changeMemberRole(teamId: string, memberId: string, newRole: UserRole) {
    const team = this.teams.find(t => t.id === teamId);
    if (!team) return;

    team.members = team.members.map(m => {
      if (m.id === memberId) {
        this.addLog('Adimove (Anda)', 'Team', `Mengubah hak akses "${m.name}" menjadi ${newRole}`);
        this.addNotification('permission_changed', 'Hak Akses Berubah', `Role pengguna ${m.name} diubah menjadi ${newRole}`);
        return { ...m, role: newRole };
      }
      return m;
    });
    this.persist();
  }

  // --- PERMISSIONS MANAGEMENT ---
  public getPermissions(): RolePermissions[] {
    return this.permissions;
  }

  public updateRolePermission(role: UserRole, updates: Partial<RolePermissions>) {
    this.permissions = this.permissions.map(p => {
      if (p.role === role) {
        this.addLog('Adimove (Anda)', 'Security', `Mengonfigurasi ulang izin keamanan untuk role: ${role}`);
        this.addNotification('permission_changed', 'Konfigurasi Hak Akses Modifikasi', `Matriks izin keamanan untuk role "${role}" telah dimodifikasi.`);
        return { ...p, ...updates };
      }
      return p;
    });
    this.persist();
  }

  // --- COMMENTS & REVIEWS ---
  public getComments(projectId: string): CommentThread[] {
    return this.comments.filter(c => c.projectId === projectId);
  }

  public addCommentThread(
    projectId: string, 
    content: string, 
    author: TeamMember, 
    sceneId?: string, 
    timelineTime?: number
  ): CommentThread {
    const newThread: CommentThread = {
      id: `thread-${Date.now()}`,
      projectId,
      sceneId,
      timelineTime,
      authorId: author.id,
      authorName: author.name,
      authorAvatar: author.avatarUrl,
      role: author.role,
      content,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isResolved: false,
      replies: []
    };

    this.comments.push(newThread);
    this.addLog(author.name, 'Comment', `Menambahkan komentar baru di ${timelineTime ? `timeline menit ke-${timelineTime}s` : 'adegan rendering'}`);
    this.addNotification('comment_added', 'Komentar Baru Disematkan', `${author.name} menyematkan komentar baru: "${content.substring(0, 30)}..."`);
    this.persist();
    return newThread;
  }

  public replyToThread(threadId: string, content: string, author: TeamMember) {
    this.comments = this.comments.map(c => {
      if (c.id === threadId) {
        const newReply: CommentReply = {
          id: `rep-${Date.now()}`,
          authorId: author.id,
          authorName: author.name,
          authorAvatar: author.avatarUrl,
          content,
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
        this.addLog(author.name, 'Comment', `Membalas komentar utas review`);
        return {
          ...c,
          replies: [...c.replies, newReply]
        };
      }
      return c;
    });
    this.persist();
  }

  public resolveThread(threadId: string, resolvedByName: string) {
    this.comments = this.comments.map(c => {
      if (c.id === threadId) {
        this.addLog(resolvedByName, 'Comment', 'Menyelesaikan utas peninjauan / review item');
        return {
          ...c,
          isResolved: true,
          resolvedBy: resolvedByName
        };
      }
      return c;
    });
    this.persist();
  }

  // --- NOTIFICATIONS GATEWAY ---
  public getNotifications(): SystemNotification[] {
    return this.notifications;
  }

  public addNotification(type: SystemNotification['type'], title: string, description: string) {
    const next: SystemNotification = {
      id: `not-${Date.now()}`,
      type,
      title,
      description,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isRead: false
    };
    this.notifications = [next, ...this.notifications];
    this.persist();
  }

  public markAllNotificationsAsRead() {
    this.notifications = this.notifications.map(n => ({ ...n, isRead: true }));
    this.persist();
  }

  // --- LOGGING & SECURITY HISTORY ---
  public getLogs(): CollaborationActivity[] {
    return this.logs;
  }

  public addLog(
    user: string, 
    category: CollaborationActivity['category'], 
    action: string, 
    status: CollaborationActivity['status'] = 'Success'
  ) {
    const newLog: CollaborationActivity = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user,
      category,
      action,
      ipAddress: user.includes('Anda') || user.includes('Adimove') ? '182.253.140.22' : '202.80.212.19',
      device: user.includes('Anda') || user.includes('Adimove') ? 'MacBook Pro - Chrome' : 'Windows 11 PC - Firefox',
      status
    };
    this.logs = [newLog, ...this.logs];
    this.persist();
  }

  public clearAuditLogs() {
    this.logs = [];
    this.addLog('Adimove (Anda)', 'Security', 'Pembersihan lembar audit log oleh Administrator', 'Warning');
    this.persist();
  }

  // --- DEVICE & SESSION MONITORING ---
  public getSessions(): ActiveSession[] {
    return this.sessions;
  }

  public terminateSession(sessionId: string) {
    const target = this.sessions.find(s => s.id === sessionId);
    if (!target) return;

    this.sessions = this.sessions.filter(s => s.id !== sessionId);
    this.addLog('Adimove (Anda)', 'Security', `Memutuskan paksa koneksi sesi perangkat: ${target.device}`, 'Warning');
    this.addNotification('security_alert', 'Koneksi Sesi Diputus', `Sesi dari perangkat "${target.device}" di-terminate.`);
    this.persist();
  }

  // --- DATABASE AND CLOUD BACKUP ENGINE ---
  public getBackups(): CloudBackupPoint[] {
    return this.backups;
  }

  public createCloudBackup(name: string, description: string, creatorName: string, isAuto: boolean = false): CloudBackupPoint {
    const backupObj: CloudBackupPoint = {
      id: `backup-${Date.now()}`,
      name,
      description,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sizeMb: (12.4 + Math.random() * 5).toFixed(1) + ' MB',
      createdBy: creatorName,
      isAuto,
      workspaceState: {
        teams: JSON.parse(JSON.stringify(this.teams)),
        permissions: JSON.parse(JSON.stringify(this.permissions)),
        threads: JSON.parse(JSON.stringify(this.comments)),
        notifications: JSON.parse(JSON.stringify(this.notifications))
      }
    };

    this.backups = [backupObj, ...this.backups];
    this.addLog(creatorName, 'Backup', `Membuat cadangan server cloud ${isAuto ? 'otomatis' : 'secara manual'}: "${name}"`);
    this.persist();
    return backupObj;
  }

  public restoreCloudBackup(backupId: string, restorerName: string): boolean {
    const target = this.backups.find(b => b.id === backupId);
    if (!target) return false;

    // Restore deep copy state data
    this.teams = JSON.parse(JSON.stringify(target.workspaceState.teams));
    this.permissions = JSON.parse(JSON.stringify(target.workspaceState.permissions));
    this.comments = JSON.parse(JSON.stringify(target.workspaceState.threads));
    this.notifications = JSON.parse(JSON.stringify(target.workspaceState.notifications));

    this.addLog(restorerName, 'Backup', `Melakukan pemulihan sistem (recovery rollback) menggunakan poin backup: "${target.name}"`);
    this.addNotification('sync_completed', 'Pemulihan Sistem Sukses', `Workspace berhasil dipulihkan menggunakan file cadangan.`);
    this.persist();
    return true;
  }

  public deleteBackupPoint(backupId: string) {
    this.backups = this.backups.filter(b => b.id !== backupId);
    this.persist();
  }

  // --- ENCRYPTED INTERACTION ENVELOPE SYNC (CONFLIC GENERATOR FOR DEMO) ---
  public triggerCloudSyncDemo(
    modifiedFile: string, 
    localContent: string, 
    remoteContent: string
  ): SyncConflict {
    const conflict: SyncConflict = {
      id: `conflict-${Date.now()}`,
      type: 'project',
      targetId: 'project-preset-util',
      name: modifiedFile,
      localValue: {
        modifiedBy: 'Adimove (Anda)',
        modifiedAt: 'Baru saja',
        content: localContent
      },
      remoteValue: {
        modifiedBy: 'Budi Hartono (Editor)',
        modifiedAt: '3 menit lalu',
        content: remoteContent
      }
    };
    return conflict;
  }
}
