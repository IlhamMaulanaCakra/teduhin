import { Message } from "../types";

export interface MemoryItem {
  id: string;
  personaId: string;
  date: string; // e.g. "1 Des 2026"
  emotion: string;
  snippet: string;
}

const THREADS_KEY = "teduhin_threads_v1";
const MEMORY_KEY = "teduhin_memory_v1";

export function loadPersistedThreads(): Record<string, Message[]> | null {
  try {
    const raw = localStorage.getItem(THREADS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Record<string, Message[]>;
  } catch {
    return null;
  }
}

export function savePersistedThreads(threads: Record<string, Message[]>): void {
  try {
    // Cap stored messages per persona to last 40 to keep storage light
    const trimmed: Record<string, Message[]> = {};
    for (const [key, list] of Object.entries(threads)) {
      trimmed[key] = list.slice(-40);
    }
    localStorage.setItem(THREADS_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCrossSessionMemory(): MemoryItem[] {
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordCrossSessionMemory(
  personaId: string,
  userText: string,
  primaryEmotion: string
): MemoryItem[] {
  const clean = userText.replace(/\s+/g, " ").trim();
  if (clean.length < 10) return loadCrossSessionMemory();

  const existing = loadCrossSessionMemory();
  const dateStr = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const newItem: MemoryItem = {
    id: `mem-${Date.now()}`,
    personaId,
    date: dateStr,
    emotion: primaryEmotion,
    snippet: clean.length > 130 ? `${clean.slice(0, 127)}...` : clean,
  };

  // Keep last 8 memory notes across sessions
  const updated = [...existing, newItem].slice(-8);
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function formatMemoryForPrompt(personaId: string): string {
  const items = loadCrossSessionMemory();
  if (items.length === 0) return "";

  // Prioritize same-persona notes, then general recent notes
  const samePersona = items.filter((i) => i.personaId === personaId).slice(-4);
  const others = items.filter((i) => i.personaId !== personaId).slice(-3);
  const combined = [...others, ...samePersona].slice(-6);

  return combined
    .map((item) => `- [${item.date} | Emosi: ${item.emotion}] "${item.snippet}"`)
    .join("\n");
}

export function clearCrossSessionMemory(): void {
  try {
    localStorage.removeItem(MEMORY_KEY);
    localStorage.removeItem(THREADS_KEY);
  } catch {
    // ignore
  }
}
