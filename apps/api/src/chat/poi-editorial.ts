import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isRecord, type CatalogPoi } from '@ai-travel/domain';
import type { PoiEditorial } from '../ai/prompts/chat.prompt';

/** Default editorial handoff for the 71 Đà Nẵng – Hội An POIs, relative to apps/api. */
export const DEFAULT_EDITORIAL_FILE = '../../data/poi/handoff/poi-71-editorial-completed.json';

const text = (value: unknown, max: number) =>
  typeof value === 'string' && value.trim() ? value.trim().replace(/\s+/g, ' ').slice(0, max) : undefined;
const list = (value: unknown, max: number) =>
  Array.isArray(value) ? value.map((v) => text(v, 160)).filter((v): v is string => !!v).slice(0, max) : [];

/** Pure parse of the editorial handoff document into id → prompt-ready content. */
export function parseEditorial(document: unknown): Map<string, PoiEditorial & { name?: string }> {
  const out = new Map<string, PoiEditorial & { name?: string }>();
  const pois = isRecord(document) && Array.isArray(document.pois) ? document.pois : [];
  for (const p of pois) {
    if (!isRecord(p) || typeof p.id !== 'string') continue;
    const entry = {
      name: text(p.name, 200),
      summary: text(p.summary, 240),
      address: text(p.address, 160),
      highlights: list(p.highlights, 3),
      experiences: list(p.experiences, 3),
      visitNotes: text(p.visitNotes, 240),
    };
    if (entry.summary || entry.address || entry.highlights.length || entry.experiences.length || entry.visitNotes)
      out.set(p.id, entry);
  }
  return out;
}

/**
 * Keeps only entries whose id AND name match the published catalog, so editorial text from
 * another snapshot can never be attached to a different place.
 */
export function matchEditorial(
  editorial: ReadonlyMap<string, PoiEditorial & { name?: string }>,
  pois: readonly CatalogPoi[],
): Map<string, PoiEditorial> {
  const out = new Map<string, PoiEditorial>();
  for (const poi of pois) {
    const entry = editorial.get(poi.id);
    if (!entry || (entry.name && entry.name !== poi.name)) continue;
    const { name: _name, ...content } = entry;
    out.set(poi.id, content);
  }
  return out;
}

/** Read once at startup. Missing or invalid file → empty map; chat still answers from catalog facts. */
export function loadEditorialFile(path = process.env.CHAT_POI_EDITORIAL_FILE || DEFAULT_EDITORIAL_FILE) {
  try {
    return parseEditorial(JSON.parse(readFileSync(resolve(path), 'utf8')));
  } catch {
    console.warn('[ChatEditorial] editorial file unavailable; answering from catalog facts only');
    return new Map<string, PoiEditorial & { name?: string }>();
  }
}
