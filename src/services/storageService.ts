import type { AppSettings, IdeaThread } from '../types/idea';

const THREADS_KEY = 'ideamachine_threads_v1';
const SETTINGS_KEY = 'ideamachine_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  userName: 'Creator',
  selectedModel: 'gemini-4-hydrogen',
};

export function loadThreads(): IdeaThread[] {
  try {
    const raw = localStorage.getItem(THREADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as IdeaThread[]) : [];
  } catch {
    return [];
  }
}

export function saveThreads(threads: IdeaThread[]): void {
  try {
    localStorage.setItem(THREADS_KEY, JSON.stringify(threads));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    const validModels = new Set([
      'gemini-4-hydrogen',
      'gemini-4-neon',
      'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
    ]);
    const selectedModel =
      parsed.selectedModel && validModels.has(parsed.selectedModel)
        ? parsed.selectedModel
        : 'gemini-4-hydrogen';
    return {
      userName: typeof parsed.userName === 'string' && parsed.userName.trim() ? parsed.userName : 'Creator',
      selectedModel,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

