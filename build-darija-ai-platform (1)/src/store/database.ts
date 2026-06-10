// Local storage based database collections

export interface Recording {
  id: string;
  userId?: string;
  audioBlob?: string; // base64
  transcription_text: string;
  dialect: string;
  confidence: number;
  duration_seconds: number;
  created_at: string;
}

export interface Translation {
  id: string;
  userId?: string;
  source_text: string;
  translated_text: string;
  source_lang: string;
  target_lang: string;
  created_at: string;
}

export interface VoiceContribution {
  id: string;
  userId: string;
  userName?: string;
  audioBlob?: string;
  phrase_text: string;
  dialect: string;
  validated: boolean;
  created_at: string;
}

export interface AssistantMessage {
  id: string;
  userId?: string;
  user_message: string;
  bot_response: string;
  created_at: string;
}

export interface WaitlistEntry {
  id: string;
  email: string;
  created_at: string;
}

function getCollection<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch { return []; }
}

function saveCollection<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Recordings
export function addRecording(r: Omit<Recording, 'id' | 'created_at'>): Recording {
  const items = getCollection<Recording>('darija_recordings');
  const record: Recording = { ...r, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  items.push(record);
  saveCollection('darija_recordings', items);
  return record;
}

export function getRecordings(userId?: string): Recording[] {
  const items = getCollection<Recording>('darija_recordings');
  if (userId) return items.filter(r => r.userId === userId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return items.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

// Translations
export function addTranslation(t: Omit<Translation, 'id' | 'created_at'>): Translation {
  const items = getCollection<Translation>('darija_translations');
  const record: Translation = { ...t, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  items.push(record);
  saveCollection('darija_translations', items);
  return record;
}

export function getTranslations(userId?: string): Translation[] {
  const items = getCollection<Translation>('darija_translations');
  if (userId) return items.filter(t => t.userId === userId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return items.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

// Voice Contributions
export function addVoiceContribution(v: Omit<VoiceContribution, 'id' | 'created_at' | 'validated'>): VoiceContribution {
  const items = getCollection<VoiceContribution>('darija_contributions');
  const record: VoiceContribution = { ...v, id: crypto.randomUUID(), validated: false, created_at: new Date().toISOString() };
  items.push(record);
  saveCollection('darija_contributions', items);
  return record;
}

export function getVoiceContributions(userId?: string): VoiceContribution[] {
  const items = getCollection<VoiceContribution>('darija_contributions');
  if (userId) return items.filter(v => v.userId === userId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return items.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function getTopContributors(): { userName: string; count: number }[] {
  const items = getCollection<VoiceContribution>('darija_contributions');
  const counts: Record<string, { name: string; count: number }> = {};
  items.forEach(v => {
    if (!counts[v.userId]) counts[v.userId] = { name: v.userName || 'Anonymous', count: 0 };
    counts[v.userId].count++;
  });
  return Object.values(counts).sort((a, b) => b.count - a.count).slice(0, 5).map(c => ({ userName: c.name, count: c.count }));
}

// Assistant Messages
export function addAssistantMessage(m: Omit<AssistantMessage, 'id' | 'created_at'>): AssistantMessage {
  const items = getCollection<AssistantMessage>('darija_assistant');
  const record: AssistantMessage = { ...m, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  items.push(record);
  saveCollection('darija_assistant', items);
  return record;
}

export function getAssistantMessages(userId?: string): AssistantMessage[] {
  const items = getCollection<AssistantMessage>('darija_assistant');
  if (userId) return items.filter(m => m.userId === userId).sort((a, b) => a.created_at.localeCompare(b.created_at));
  return items.sort((a, b) => a.created_at.localeCompare(b.created_at));
}

// Waitlist
export function addToWaitlist(email: string): { success: boolean; error?: string } {
  const items = getCollection<WaitlistEntry>('darija_waitlist');
  if (items.find(w => w.email === email.toLowerCase())) {
    return { success: false, error: 'Email already on waitlist' };
  }
  items.push({ id: crypto.randomUUID(), email: email.toLowerCase(), created_at: new Date().toISOString() });
  saveCollection('darija_waitlist', items);
  return { success: true };
}

// Stats
export function getStats() {
  const recordings = getCollection<Recording>('darija_recordings');
  const translations = getCollection<Translation>('darija_translations');
  const contributions = getCollection<VoiceContribution>('darija_contributions');
  
  const totalDuration = [...recordings, ...contributions].reduce((sum, r) => {
    if ('duration_seconds' in r) return sum + (r as Recording).duration_seconds;
    return sum + 5; // estimate 5s per contribution
  }, 0);

  const uniqueContributors = new Set(contributions.map(c => c.userId)).size;

  return {
    totalRecordings: recordings.length,
    totalTranslations: translations.length,
    totalContributions: contributions.length,
    totalDurationHours: Math.round(totalDuration / 3600 * 10) / 10,
    uniqueContributors,
  };
}
