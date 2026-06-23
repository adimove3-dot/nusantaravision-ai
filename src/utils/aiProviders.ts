export interface AIProviderConfig {
  id: string;
  name: string;
  enabled: boolean;
  apiKey: string;
  lastTested: string;
  status: 'connected' | 'failed' | 'untested' | 'inactive';
  selectedModel: string;
  models: string[];
}

export const INITIAL_PROVIDERS: AIProviderConfig[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    enabled: true,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'gemini-2.5-flash',
    models: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-1.5-flash', 'gemini-1.5-pro']
  },
  {
    id: 'veo',
    name: 'Google Veo',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'veo-2-generate',
    models: ['veo-2-generate', 'veo-1-generate', 'veo-cinematic-v2']
  },
  {
    id: 'imagen',
    name: 'Google Imagen',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'imagen-3-generation',
    models: ['imagen-3-generation', 'imagen-2-generation', 'imagen-ultra-hd']
  },
  {
    id: 'openai',
    name: 'OpenAI',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'gpt-4o',
    models: ['gpt-4o', 'gpt-4o-mini', 'o1-mini', 'sora-video-alpha']
  },
  {
    id: 'claude',
    name: 'Claude',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'claude-3-5-sonnet',
    models: ['claude-3-5-sonnet', 'claude-3-5-haiku', 'claude-3-opus']
  },
  {
    id: 'grok',
    name: 'Grok',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'grok-2-beta',
    models: ['grok-2-beta', 'grok-2-vision', 'grok-ultra']
  },
  {
    id: 'stability',
    name: 'Stability AI',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'sd3.5-large',
    models: ['sd3.5-large', 'stable-diffusion-xl', 'stable-video-diffusion']
  },
  {
    id: 'pika',
    name: 'Pika',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'pika-v2.0',
    models: ['pika-v2.0', 'pika-v1.5', 'pika-effects']
  },
  {
    id: 'kling',
    name: 'Kling',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'kling-v1.6-pro',
    models: ['kling-v1.6-pro', 'kling-v1.5-high', 'kling-cinematic-1080p']
  },
  {
    id: 'luma',
    name: 'Luma',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'luma-dream-machine',
    models: ['luma-dream-machine', 'luma-ray-v2']
  },
  {
    id: 'hailuo',
    name: 'Hailuo',
    enabled: false,
    apiKey: '',
    lastTested: 'Belum diuji',
    status: 'untested',
    selectedModel: 'hailuo-minimax-v2',
    models: ['hailuo-minimax-v2', 'hailuo-video-1080p']
  }
];

export function getStoredProviders(): AIProviderConfig[] {
  const data = localStorage.getItem('nv_ai_providers_list');
  if (data) {
    try {
      const parsed = JSON.parse(data) as AIProviderConfig[];
      // Map to ensure all initial providers are present even if storage is older
      const mergedArr = INITIAL_PROVIDERS.map(initial => {
        const found = parsed.find(p => p.id === initial.id);
        if (found) {
          return {
            ...initial,
            ...found,
            apiKey: found.apiKey || ''
          };
        }
        return initial;
      });
      return mergedArr;
    } catch {
      return INITIAL_PROVIDERS;
    }
  }
  return INITIAL_PROVIDERS;
}

export function saveStoredProviders(providers: AIProviderConfig[]): void {
  localStorage.setItem('nv_ai_providers_list', JSON.stringify(providers));
  // Dispatch a custom event to notify other components
  window.dispatchEvent(new Event('nv_ai_providers_updated'));
}

export function hasActiveApiKey(): boolean {
  const providers = getStoredProviders();
  // An API key exists if at least one enabled provider has a non-empty apiKey
  return providers.some(p => p.enabled && p.apiKey && p.apiKey.trim().length > 0);
}

export function getActiveProvidersData() {
  const providers = getStoredProviders();
  const enabledProviders = providers.filter(p => p.enabled);
  const connectedProviders = enabledProviders.filter(p => p.status === 'connected');
  const failedProviders = enabledProviders.filter(p => p.status === 'failed');
  
  // Default provider is the first enabled provider with a valid key, or Gemini by default
  const defaultProvider = providers.find(p => p.id === 'gemini') || providers[0];
  
  // Active provider (first enabled connected provider, or fallback)
  const activeProvider = enabledProviders.find(p => p.status === 'connected') || enabledProviders[0] || defaultProvider;

  return {
    connectedCount: connectedProviders.length,
    failedCount: failedProviders.length,
    defaultProvider: defaultProvider.name,
    activeProviderName: activeProvider.name + ' (' + activeProvider.selectedModel + ')'
  };
}
