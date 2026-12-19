import { INITIAL_FEEDBACK, INITIAL_ITEMS } from '../data/sampleData';
import type { ClaimRequest, FeedbackEntry, FoundItem, Language, Theme } from '../types';

export const STORAGE_KEYS = {
  ITEMS: 'findit_items_v1',
  CLAIMS: 'findit_claims_v1',
  DEMO_STAGE: 'findit_demo_stage_v1',
  FEEDBACK: 'findit_feedback_v1',
  THEME: 'findit_theme',
  LANG: 'findit_language',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function safeWrite(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadItems(): FoundItem[] {
  const parsed = safeRead<unknown>(STORAGE_KEYS.ITEMS, null);
  if (Array.isArray(parsed) && parsed.length > 0) {
    return parsed as FoundItem[];
  }
  return INITIAL_ITEMS.map((item) => ({ ...item }));
}

export function saveItems(items: FoundItem[]): boolean {
  return safeWrite(STORAGE_KEYS.ITEMS, items);
}

export function loadClaims(): ClaimRequest[] {
  const parsed = safeRead<unknown>(STORAGE_KEYS.CLAIMS, []);
  return Array.isArray(parsed) ? (parsed as ClaimRequest[]) : [];
}

export function saveClaims(claims: ClaimRequest[]): boolean {
  return safeWrite(STORAGE_KEYS.CLAIMS, claims);
}

export function loadDemoStage(): 'submitted' | 'review' | 'ready' {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.DEMO_STAGE);
    if (raw === 'submitted' || raw === 'review' || raw === 'ready') return raw;
  } catch {
    // ignore storage errors
  }
  return 'review';
}

export function saveDemoStage(stage: 'submitted' | 'review' | 'ready'): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.DEMO_STAGE, stage);
  } catch {
    // ignore storage errors
  }
}

export function loadFeedback(): FeedbackEntry[] {
  const parsed = safeRead<unknown>(STORAGE_KEYS.FEEDBACK, null);
  if (Array.isArray(parsed)) {
    return parsed as FeedbackEntry[];
  }
  return INITIAL_FEEDBACK.map((entry) => ({ ...entry }));
}

export function saveFeedback(entries: FeedbackEntry[]): boolean {
  return safeWrite(STORAGE_KEYS.FEEDBACK, entries);
}

export function loadTheme(): Theme {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.THEME);
    if (raw === 'dark' || raw === 'light') return raw;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function saveTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // ignore storage errors
  }
}

export function loadLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.LANG);
    if (raw === 'en' || raw === 'hi' || raw === 'mr') return raw;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.LANG, lang);
  } catch {
    // ignore storage errors
  }
}

export function resetAllDemoData(): {
  items: FoundItem[];
  claims: ClaimRequest[];
  feedback: FeedbackEntry[];
} {
  const items = INITIAL_ITEMS.map((item) => ({ ...item }));
  const claims: ClaimRequest[] = [];
  const feedback = INITIAL_FEEDBACK.map((entry) => ({ ...entry }));
  safeWrite(STORAGE_KEYS.ITEMS, items);
  safeWrite(STORAGE_KEYS.CLAIMS, claims);
  safeWrite(STORAGE_KEYS.FEEDBACK, feedback);
  saveDemoStage('review');
  return { items, claims, feedback };
}
