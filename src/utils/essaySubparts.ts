import { Question } from '../types/curriculum';

export interface EssaySubpart {
  /** Normalized lowercase subpart key, e.g. "a", "b", "c", "d", "e", "g" */
  key: string;
  /** Display label as written in the prompt, e.g. "a)", "b)" */
  label: string;
  /** Sub-question stem following the label */
  text: string;
}

const SUBPART_LINE_RE = /^([a-zđ])\)\s+(.+)$/i;
const SERIALIZED_HEADER_RE = /^\s*([a-zđ])\)\s?(.*)$/i;

/**
 * Extracts structured a), b), c), d)... sub-parts from an essay question prompt.
 * Only activates when there are at least 2 distinct sub-parts starting with "a)"
 * so single notes or unrelated prose never split accidentally.
 */
export function extractEssaySubparts(prompt: string): EssaySubpart[] {
  const rawLines = prompt.split(/\r?\n/);
  const items: EssaySubpart[] = [];
  const seenKeys = new Set<string>();

  for (const rawLine of rawLines) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(SUBPART_LINE_RE);
    if (!match) continue;

    const key = match[1].toLowerCase();
    const label = `${key})`;
    const text = match[2].trim();
    if (!text || seenKeys.has(key)) continue;

    seenKeys.add(key);
    items.push({ key, label, text });
  }

  if (items.length < 2 || items[0]?.key !== 'a') {
    return [];
  }

  return items;
}

/**
 * Returns true when a question is an essay with 2+ a)/b)/c)/d) sub-parts
 * that should render an individual writing box for each sub-part.
 */
export function shouldUseMultiPartEssay(question: Question): boolean {
  if (question.type !== 'essay') return false;
  return extractEssaySubparts(question.prompt).length >= 2;
}

/**
 * Serializes per-subpart student writing back into a single EssayAnswer.text string
 * ("a) ...\nb) ...\nc) ...") for full backwards compatibility with gradingEngine,
 * Firestore saved sessions, and Admin Student Progress views.
 *
 * Empty/whitespace-only boxes are omitted so blank answers serialize to "" and
 * never inflate word counts or falsely trigger attempted state.
 */
export function serializeEssaySubparts(
  subparts: EssaySubpart[],
  values: Record<string, string>,
): string {
  const chunks: string[] = [];
  for (const part of subparts) {
    const raw = (values[part.key] ?? '').trim();
    if (!raw) continue;
    chunks.push(`${part.label} ${raw}`);
  }
  return chunks.join('\n');
}

/**
 * Parses a saved EssayAnswer.text string back into per-subpart box values,
 * preserving multi-line student solutions inside each sub-part.
 * Any legacy un-prefixed text before the first sub-part marker is placed into
 * the first sub-part so existing saved student work is never lost.
 */
export function parseEssaySubparts(
  text: string,
  subparts: EssaySubpart[],
): Record<string, string> {
  const result: Record<string, string> = {};
  const validKeys = new Set<string>();
  for (const part of subparts) {
    result[part.key] = '';
    validKeys.add(part.key);
  }

  if (!text || !text.trim() || subparts.length === 0) {
    return result;
  }

  const lines = text.split(/\r?\n/);
  let currentKey: string | null = null;
  const buffers: Record<string, string[]> = {};

  for (const line of lines) {
    const headerMatch = line.match(SERIALIZED_HEADER_RE);
    if (headerMatch) {
      const candidateKey = headerMatch[1].toLowerCase();
      if (validKeys.has(candidateKey)) {
        currentKey = candidateKey;
        if (!buffers[currentKey]) {
          buffers[currentKey] = [];
        }
        buffers[currentKey].push(headerMatch[2]);
        continue;
      }
    }

    const targetKey = currentKey ?? subparts[0].key;
    if (!buffers[targetKey]) {
      buffers[targetKey] = [];
    }
    buffers[targetKey].push(line);
  }

  for (const part of subparts) {
    if (buffers[part.key]) {
      result[part.key] = buffers[part.key].join('\n').trim();
    }
  }

  return result;
}
