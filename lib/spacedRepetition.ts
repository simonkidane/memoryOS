import { SRConcept, TransformMode } from '@/types';

const STORAGE_KEY = 'memoryos_sr';
const PROCESSED_KEY = 'memoryos_sr_processed';

function getProcessed(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    return new Set(JSON.parse(localStorage.getItem(PROCESSED_KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

/** Returns true if this (contentId, mode) pair has already had concepts extracted. */
export function isContentModeProcessed(contentId: string, mode: TransformMode): boolean {
  return getProcessed().has(`${contentId}_${mode}`);
}

/** Mark a (contentId, mode) pair as processed so it won't be extracted again. */
export function markContentModeProcessed(contentId: string, mode: TransformMode): void {
  const processed = getProcessed();
  processed.add(`${contentId}_${mode}`);
  localStorage.setItem(PROCESSED_KEY, JSON.stringify([...processed]));
}

const FORMAT_CYCLE: TransformMode[] = ['quiz', 'tiktok', 'panic', 'simplify'];

function nextFormat(current: TransformMode): TransformMode {
  const idx = FORMAT_CYCLE.indexOf(current);
  return FORMAT_CYCLE[(idx + 1) % FORMAT_CYCLE.length];
}

type StoredConcept = Omit<SRConcept, 'format'> & { format?: TransformMode };

function load(): SRConcept[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as StoredConcept[];
    // Migrate legacy concepts that predate the format field by defaulting to 'simplify'
    return raw.map(c => ({ format: 'simplify' as TransformMode, ...c }));
  } catch {
    return [];
  }
}

function save(concepts: SRConcept[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(concepts));
}

/**
 * Stable djb2-style hash → base-36 string used as a deterministic concept ID.
 * Same content always produces the same ID so addConcept is idempotent.
 */
export function generateConceptId(content: string): string {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    hash = (Math.imul(31, hash) + content.charCodeAt(i)) | 0;
  }
  return `sr_${Math.abs(hash).toString(36)}`;
}

export type NewConcept = Pick<SRConcept, 'id' | 'content' | 'format'> & {
  payload?: SRConcept['payload'];
};

export function addConcept(concept: NewConcept): void {
  const concepts = load();
  if (concepts.some(c => c.id === concept.id)) return;
  save([
    ...concepts,
    {
      id: concept.id,
      content: concept.content,
      format: concept.format,
      payload: concept.payload,
      dueDate: Date.now(),
      interval: 1,
      easeFactor: 2.5,
      repetitions: 0,
    },
  ]);
}

export function getDueConcepts(): SRConcept[] {
  const now = Date.now();
  return load().filter(c => c.dueDate <= now);
}

export interface DueCountByFormat {
  tiktok: number;
  quiz: number;
  simplify: number;
  panic: number;
  total: number;
}

export function getDueCountByFormat(): DueCountByFormat {
  const due = getDueConcepts();
  const counts: DueCountByFormat = { tiktok: 0, quiz: 0, simplify: 0, panic: 0, total: due.length };
  for (const c of due) {
    counts[c.format] = (counts[c.format] ?? 0) + 1;
  }
  return counts;
}

/**
 * SM-2 algorithm.
 * quality: 0–5
 *   >= 3 → correct response (item advances, EF increases)
 *   <  3 → incorrect response (item resets to interval 1, format rotates for variety)
 */
export function recordReview(id: string, quality: number): void {
  const concepts = load();
  const idx = concepts.findIndex(c => c.id === id);
  if (idx === -1) return;

  const c = concepts[idx];
  const q = Math.max(0, Math.min(5, quality));
  let { repetitions, easeFactor, interval, format, payload } = c;

  if (q >= 3) {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
    easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  } else {
    repetitions = 0;
    interval = 1;
    // Rotate format so the student encounters the concept differently next time.
    // Keep the payload so the review component can still extract useful content.
    format = nextFormat(format);
    // If the new format is quiz but no quiz payload exists, clear payload to
    // avoid rendering a stale QuizQuestion in the wrong context.
    if (format === 'quiz' && !(typeof payload === 'object' && payload !== null && 'options' in payload)) {
      payload = undefined;
    }
  }

  concepts[idx] = {
    ...c,
    repetitions,
    easeFactor,
    interval,
    format,
    payload,
    dueDate: Date.now() + interval * 24 * 60 * 60 * 1000,
  };

  save(concepts);
}
