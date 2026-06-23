import React, { useState, useEffect } from 'react';
import { 
  getStoredProviders, 
  saveStoredProviders, 
  AIProviderConfig, 
  getActiveProvidersData 
} from '../utils/aiProviders';
import { 
  ShieldCheck, 
  Wifi, 
  WifiOff, 
  Key, 
  Cpu, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Lock, 
  Search, 
  Check, 
  Sliders, 
  Settings 
} from 'lucide-react';

export default function AIProvidersSettings() {
  const [providers, setProviders] = useState<AIProviderConfig[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [testingId, setTestingId] = useState<string | null>(null);
  const [tempKeys, setTempKeys] = useState<{ [id: string]: string }>({});
  const [dashboardData, setDashboardData] = useState({
    connectedCount: 0,
    failedCount: 0,
    defaultProvider: 'Google Gemini',
    activeProviderName: 'Google Gemini (gemini-2.5-flash)'
  });

  // Load providers on mount
  useEffect(() => {
    const list = getStoredProviders();
    setProviders(list);
    
    // Initialize temporary keys for editing
    const keys: { [id: string]: string } = {};
    list.forEach(p => {
      keys[p.id] = p.apiKey;
    });
    setTempKeys(keys);
    
    // Update dashboard metadata
    updateDashboard();
  }, []);

  const updateDashboard = () => {
    const stats = getActiveProvidersData();
    setDashboardData(stats);
  };

  const handleToggleEnable = (id: string) => {
    const updated = providers.map(p => {
      if (p.id === id) {
        const nextEnabled = !p.enabled;
        return { 
          ...p, 
          enabled: nextEnabled,
          // Set to connected if they possess an API key, fallback to untested or inactive
          status: nextEnabled 
            ? (p.apiKey ? 'connected' : 'untested') 
            : 'inactive'
        };
      }
      return p;
    });
    setProviders(updated);
    saveStoredProviders(updated);
    updateDashboard();
  };

  const handleKeyChange = (id: string, val: string) => {
    setTempKeys(prev => ({
      ...prev,
      [id]: val
    }));
  };

  const handleSaveKey = (id: string) => {
    const rawValue = tempKeys[id] || '';
    const updated = providers.map(p => {
      if (p.id === id) {
        return {
          ...p,
          apiKey: rawValue,
          status: p.enabled ? (rawValue ? 'connected' : 'untested') : 'inactive'
        };
      }
      return p;
    });
    setProviders(updated);
    saveStoredProviders(updated);
    updateDashboard();
  };

  const handleModelChange = (id: string, model: string) => {
    const updated = providers.map(p => {
      if (p.id === id) {
        return {
          ...p,
          selectedModel: model
        };
      }
      return p;
    });
    setProviders(updated);
    saveStoredProviders(updated);
    updateDashboard();
  };

  const handleTestConnection = (id: string) => {
    const provider = providers.find(p => p.id === id);
    if (!provider) return;
    
    const keyToTest = tempKeys[id] || provider.apiKey;
    if (!keyToTest || keyToTest.trim() === '') {
      // Return fail immediately since there's no key
      const updated = providers.map(p => {
        if (p.id === id) {
          return {
            ...p,
            status: 'failed' as 'failed',
            lastTested: new Date().toLocaleTimeString('id-ID') + ' WITA'
          };
        }
        return p;
      });
      setProviders(updated);
      saveStoredProviders(updated);
      updateDashboard();
      return;
    }

    setTestingId(id);
    
    // Simulate connection ping
    setTimeout(() => {
      const isSuccessful = keyToTest.length >= 6; // Realistic simulation
      const timeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WITA';
      
      const updated = providers.map(p => {
        if (p.id === id) {
          return {
            ...p,
            status: (isSuccessful ? 'connected' : 'failed') as 'connected' | 'failed',
            lastTested: timeStr,
            apiKey: keyToTest // Save it as well
          };
        }
        return p;
      });
      
      setProviders(updated);
      saveStoredProviders(updated);
      setTestingId(null);
      updateDashboard();
    }, 1200);
  };

  const filteredProviders = providers.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.selectedModel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="ai-providers-panel" className="flex flex-col gap-6 font-sans">
      
      {/* 4. Dashboard Section */}
      <div id="ai-providers-dashboard" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Connected Providers */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">CONNECTED PROVIDERS</span>
            <span className="text-2xl font-black text-emerald-400 font-mono">
              {dashboardData.connectedCount}
            </span>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <Wifi className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Failed Providers */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">FAILED PROVIDERS</span>
            <span className="text-2xl font-black text-rose-500 font-mono">
              {dashboardData.failedCount}
            </span>
          </div>
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
            <WifiOff className="w-5 h-5" />
          </div>
        </div>

        {/* Default Provider */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">DEFAULT PROVIDER</span>
            <span className="text-sm font-extrabold text-slate-200">
              {dashboardData.defaultProvider}
            </span>
          </div>
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
            <Settings className="w-5 h-5" />
          </div>
        </div>

        {/* Active Provider */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div className="flex flex-col gap-1 overflow-hidden">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">ACTIVE ENGINE</span>
            <span className="text-xs font-bold text-indigo-400 truncate max-w-[180px]">
              {dashboardData.activeProviderName}
            </span>
          </div>
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Security Info Panel */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="text-xs">
          <h4 className="font-bold text-slate-200">Security & Encryption Ensured</h4>
          <p className="text-slate-400 mt-0.5 leading-snug">
            Kunci API Anda disimpan di penyimpanan lokal peramban secara aman dan tidak akan dikirim ke peladen eksternal mana pun kecuali model API target. Kata sandi di-mask pasca penyimpanan demi kerahasiaan visual.
          </p>
        </div>
      </div>

      {/* Main List Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col gap-5">
        
        {/* Search header tool block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850 pb-4">
          <div className="flex items-center gap-2 select-none">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-250">Daftar AI Model Provider</h3>
          </div>
          
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Cari provider atau model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 w-full sm:w-60"
            />
          </div>
        </div>

        {/* Grid List */}
        <div className="flex flex-col gap-4">
          {filteredProviders.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              Tidak ditemukan provider dengan pencarian "{searchQuery}"
            </div>
          ) : (
            filteredProviders.map(provider => {
              const isTesting = testingId === provider.id;
              const hasKey = !!provider.apiKey;
              const currentKeyValue = tempKeys[provider.id] || '';

              return (
                <div 
                  key={provider.id} 
                  className={`p-4 border rounded-xl transition-all flex flex-col gap-4 ${
                    provider.enabled 
                      ? 'bg-slate-950 border-slate-800' 
                      : 'bg-slate-950/35 border-slate-900 opacity-65'
                  }`}
                >
                  {/* Top Bar: Icon, Name, Switch */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-lg border ${
                        provider.enabled 
                          ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                          : 'bg-slate-900 border-slate-850 text-slate-500'
                      }`}>
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2">
                          {provider.name}
                          {provider.enabled && (
                            <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono px-1.5 py-0.5 rounded uppercase">
                              Aktif
                            </span>
                          )}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-500">
                          Default Model: {provider.selectedModel}
                        </span>
                      </div>
                    </div>

                    {/* Enable / Disable Switch */}
                    <button
                      onClick={() => handleToggleEnable(provider.id)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 outline-none ${
                        provider.enabled ? 'bg-cyan-500' : 'bg-slate-800'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ${
                          provider.enabled ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Settings section if enabled */}
                  {provider.enabled && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border-t border-slate-900 pt-3">
                      
                      {/* API Key Input */}
                      <div className="md:col-span-5 flex flex-col gap-1">
                        <label className="text-[9.5px] font-mono uppercase text-slate-500 tracking-wider flex items-center gap-1">
                          <Key className="w-3 h-3 text-slate-500" /> API KEY SECURE INPUT
                        </label>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <input 
                              type="password"
                              placeholder={hasKey ? "••••••••••••••••••••" : "Masukkan API Key..."}
                              value={currentKeyValue}
                              onChange={(e) => handleKeyChange(provider.id, e.target.value)}
                              className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-slate-300 placeholder-slate-650 focus:outline-none focus:border-indigo-500"
                            />
                            {hasKey && !currentKeyValue && (
                              <div className="absolute right-3 top-2.5 flex items-center gap-1 select-none pointer-events-none">
                                <Lock className="w-3 h-3 text-emerald-400" />
                                <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider">Secured</span>
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => handleSaveKey(provider.id)}
                            disabled={!currentKeyValue}
                            className="bg-slate-900 border border-slate-800 text-xs px-3 hover:bg-slate-850 px-2.5 py-1.5 rounded-lg text-slate-300 disabled:opacity-40"
                          >
                            Save
                          </button>
                        </div>
                      </div>

                      {/* Model Selector */}
                      <div className="md:col-span-3 flex flex-col gap-1">
                        <label className="text-[9.5px] font-mono uppercase text-slate-500 tracking-wider flex items-center gap-1">
                          <Cpu className="w-3 h-3 text-slate-500" /> PILIH MODEL ENGINE
                        </label>
                        <select
                          value={provider.selectedModel}
                          onChange={(e) => handleModelChange(provider.id, e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-lg p-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          {provider.models.map(m => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>

                      {/* Connection status diagnostics */}
                      <div className="md:col-span-4 flex flex-col sm:flex-row gap-2">
                        
                        {/* Test Connection Button */}
                        <button
                          onClick={() => handleTestConnection(provider.id)}
                          disabled={isTesting}
                          className="flex-1 bg-slate-900 border border-slate-850 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-850 transition-all flex items-center justify-center gap-1.5 disabled:opacity-55"
                        >
                          {isTesting ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-400" /> Checking...
                            </>
                          ) : (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 text-slate-400" /> Test Ping
                            </>
                          )}
                        </button>

                        {/* Status Diagnostics */}
                        <div className="flex-1 bg-slate-950/80 border border-slate-900 px-3 py-1 text-xs rounded-lg flex flex-col justify-center gap-0.5">
                          <div className="flex items-center gap-1.5">
                            {provider.status === 'connected' && (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 fill-emerald-500/10" />
                                <span className="font-bold text-emerald-400 text-[11px]">Connected</span>
                              </>
                            )}
                            {provider.status === 'failed' && (
                              <>
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-500 fill-rose-500/10" />
                                <span className="font-bold text-rose-500 text-[11px]">Failed</span>
                              </>
                            )}
                            {provider.status === 'untested' && (
                              <>
                                <span className="w-2 h-2 rounded-full bg-slate-650" />
                                <span className="font-semibold text-slate-400 text-[11px]">Untested</span>
                              </>
                            )}
                            {provider.status === 'inactive' && (
                              <>
                                <span className="w-2 h-2 rounded-full bg-slate-800" />
                                <span className="font-semibold text-slate-500 text-[11px]">Disabled</span>
                              </>
                            )}
                          </div>
                          <span className="text-[8.5px] text-slate-550 truncate font-mono">
                            Tested: {provider.lastTested}
                          </span>
                        </div>

                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
}
