/**
 * Educational approximation of how LLM tokenizers break text into sub-word chunks.
 * Splits whitespace-delimited words, punctuation, digits in 2–3 char groups, common
 * English prefixes/suffixes, and long Bangla words so learners see that tokens are
 * pieces of text (not letters and not always whole words).
 */
export function splitIntoTokens(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  const pieces = trimmed.match(/\d{1,3}|[A-Za-z]+|[\u0980-\u09FF]+|[^\s\w\u0980-\u09FF]/g) ?? [];
  const out: string[] = [];
  for (const p of pieces) {
    if (/^[A-Za-z]{8,}$/.test(p)) {
      const m = p.match(/^(un|re|pre|dis)?([A-Za-z]{3,}?)(ing|tion|able|ment|ness|ed|ly)?$/i);
      if (m && (m[1] || m[3])) {
        if (m[1]) out.push(m[1]);
        out.push(m[2]);
        if (m[3]) out.push(m[3]);
        continue;
      }
    }
    if (/^[\u0980-\u09FF]{7,}$/.test(p)) {
      const mid = Math.ceil(p.length / 2);
      out.push(p.slice(0, mid), p.slice(mid));
      continue;
    }
    out.push(p);
  }
  return out;
}
