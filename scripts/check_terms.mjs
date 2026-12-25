#!/usr/bin/env node
/**
 * check_terms.mjs - allowlist terminology check for the WWYD deck.
 *
 * Every prose string in wwyd_questions/*.json (and the glossary in deck.json) must
 * use only approved vocabulary. Instead of banning known bad words, this check lists
 * what IS allowed (terms_vocabulary.json) and flags everything else, so a new casual
 * word ("shedding", "trimming", ...) fails even if nobody thought to ban it.
 *
 * Rules
 *   1. dragon-code  Dragons are Haku / Hatsu / Chun in prose and Wh / Gr / Rd in tile lists.
 *                   The image codes F / C / P must not appear as tiles (bare "FF", "PPP", "Pon C", "Dora is F", "8m/C").
 *   2. tile-verb    The word right before a tile (a tile code, honors, terminals, simples,
 *                   genbutsu, tiles) must be on `tile_preceders` (discard, cut, keep, ...).
 *   3. vocabulary   Every word must be on `words` (standard English used in the deck plus
 *                   the glossary's Japanese terms). New words are added deliberately.
 *   4. punctuation  No "!" and no curly apostrophe in prose.
 *   5. casing       Terms in `canonical_case` must use that casing, except in ALL-CAPS labels.
 *
 * Usage
 *   node tools/BuildWwydSlides/check_terms.mjs [--deck wwyd_questions/deck.json]
 *   node tools/BuildWwydSlides/check_terms.mjs --file wwyd_questions/q01_....json
 *   node tools/BuildWwydSlides/check_terms.mjs --suggest   # list unknown words to review
 *
 * The style sheet behind the vocabulary: tools/BuildWwydSlides/STYLE.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');
const DEFAULT_DECK = path.join(ROOT, 'wwyd_questions', 'deck.json');
const VOCAB_PATH = path.join(__dirname, 'terms_vocabulary.json');

// Fields that never reach the slides as prose.
const SKIP_PREFIXES = ['.source', '.author_notes', '.schema', '.id', '.questions', '.sections', '.meta.finding_ref'];

const WORD_RE = /[A-Za-z]+(?:['\-][A-Za-z]+)*/g;
const TILE_TOKEN_RE = /^(?:[ESWN]{1,4}|(?:Wh|Gr|Rd){1,4})$/;
const TILE_OBJECT_RE = /(?:^|[\s(])(?:\*?\d+[mps]\b|(?:Wh|Gr|Rd)\b|[ESWN](?=[\s,.;:)]|$)|honou?rs?\b|terminals?\b|simples?\b|genbutsu\b|tiles?\b)/g;
const DRAGON_CODE_RES = [
  /(?<![A-Za-z0-9*])([FCP])\1{1,3}(?![A-Za-z0-9])/g,                         // FF, PPP, CCC
  /\b(?:Pon|Dora(?: is)?|draws|drew|Discard|cut|Cut) \(?([FCP])(?![A-Za-z0-9(:])(?! \()/g, // Pon C, Dora is F, Discard P (not option "Cut C (3s)")
  /\d[mps]\/([FCP])(?![A-Za-z0-9])/g,                                        // 8m/C
  /(?<![A-Za-z0-9])([FCP])\/\d[mps]/g,                                        // F/6s
  /\b[ESWN], ([FCP])(?![A-Za-z0-9])/g,                                       // S, F, 1m
  /(?<![A-Za-z0-9])(?<!option )([FCP]), (?:[ESWN]\b|\d[mps])/g,              // F, 7s (not "option C, 4m")
];

function walk(o, p, out) {
  if (Array.isArray(o)) o.forEach((v, i) => walk(v, `${p}[${i}]`, out));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, `${p}.${k}`, out);
  else if (typeof o === 'string') out.push([p, o]);
  return out;
}

function isProse(p, s) {
  return !SKIP_PREFIXES.some((x) => p.startsWith(x)) && /\s/.test(s.trim()) && /[A-Za-z]{2}/.test(s);
}

function wordAllowed(w, words) {
  const lw = w.toLowerCase();
  if (words.has(lw) || TILE_TOKEN_RE.test(w)) return true;
  const base = lw.replace(/'s$/, '');
  if (words.has(base)) return true;
  // hyphenated compounds are fine when every part is allowed ("early-sotogawa")
  if (lw.includes('-')) return lw.split('-').every((part) => !part || words.has(part) || TILE_TOKEN_RE.test(part));
  return false;
}

function checkSources(sources, { vocabPath = VOCAB_PATH } = {}) {
  const vocab = JSON.parse(fs.readFileSync(vocabPath, 'utf8'));
  const words = new Set(vocab.words.map((w) => w.toLowerCase()));
  const preceders = new Set(vocab.tile_preceders.map((w) => w.toLowerCase()));
  const canon = vocab.canonical_case || {};

  const findings = [];
  const unknown = new Map();
  for (const [file, label, data] of sources) {
    for (const [p, s] of walk(data, '', [])) {
      if (SKIP_PREFIXES.some((x) => p.startsWith(x))) continue;
      // Short labels and chart tags are checked for punctuation even without spaces.
      if (s.includes('!')) findings.push({ file, label, path: p, rule: 'punctuation', msg: `exclamation mark in "${s.slice(0, 40)}"` });
      if (s.includes('\u2019')) findings.push({ file, label, path: p, rule: 'punctuation', msg: 'curly apostrophe; use a straight one' });
      if (!isProse(p, s)) continue;
      const add = (rule, msg) => findings.push({ file, label, path: p, rule, msg });
      const allCaps = s === s.toUpperCase();

      for (const re of DRAGON_CODE_RES) {
        for (const m of s.matchAll(re)) add('dragon-code', `"${m[0]}" - dragons are Haku / Hatsu / Chun (Wh / Gr / Rd in tile lists)`);
      }

      for (const m of s.matchAll(TILE_OBJECT_RE)) {
        const before = s.slice(0, m.index + (m[0].length - m[0].trimStart().length)).match(/([A-Za-z][A-Za-z'\-]*)\s+(?:the |a |an |two |both |all |isolated |edge |outer |inner |central |early |late |live |safe |extra |spare |single |double )?\(?$/);
        if (before && !preceders.has(before[1].toLowerCase())) {
          add('tile-verb', `"${before[1]} ${m[0].trim()}" - "${before[1]}" is not an approved word before a tile`);
        }
      }

      for (const w of s.match(WORD_RE) || []) {
        if (!wordAllowed(w, words)) {
          add('vocabulary', `"${w}" is not in the approved vocabulary`);
          unknown.set(w.toLowerCase(), (unknown.get(w.toLowerCase()) || 0) + 1);
        }
        const want = canon[w.toLowerCase()];
        if (want && !allCaps && w !== want && w !== w.toUpperCase() + '' && w.toLowerCase() === want.toLowerCase()) {
          add('casing', `"${w}" should be written "${want}"`);
        }
      }

    }
  }
  return { ok: findings.length === 0, findings, unknown };
}

function resolveQuestionFile(deckDir, relFile) {
  const direct = path.resolve(deckDir, relFile);
  if (fs.existsSync(direct)) return direct;
  const nested = path.resolve(deckDir, 'questions', relFile);
  if (fs.existsSync(nested)) return nested;
  return direct;
}

export function checkTerms(deckPath = DEFAULT_DECK, { vocabPath = VOCAB_PATH } = {}) {
  const deckDir = path.dirname(path.resolve(deckPath));
  const deck = JSON.parse(fs.readFileSync(deckPath, 'utf8'));

  const sources = [['deck.json', 'glossary', deck]];
  (deck.questions || []).forEach((f, i) => {
    const data = JSON.parse(fs.readFileSync(resolveQuestionFile(deckDir, f), 'utf8'));
    sources.push([f, `WWYD ${String(i + 1).padStart(2, '0')}`, data]);
  });

  return checkSources(sources, { vocabPath });
}

export function checkTermsFile(filePath, { vocabPath = VOCAB_PATH } = {}) {
  const absFile = path.resolve(filePath);
  if (!fs.existsSync(absFile)) {
    throw new Error(`Question file not found: ${absFile}`);
  }
  const relFile = path.relative(ROOT, absFile);
  const data = JSON.parse(fs.readFileSync(absFile, 'utf8'));
  const label = data?.id || path.basename(absFile);
  return checkSources([[relFile, label, data]], { vocabPath });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const fileIdx = process.argv.indexOf('--file');
  const idx = process.argv.indexOf('--deck');
  let res;
  if (fileIdx >= 0) {
    const fileArg = process.argv[fileIdx + 1];
    if (!fileArg) {
      console.error('ERROR: --file requires a path argument');
      process.exit(1);
    }
    res = checkTermsFile(fileArg);
  } else {
    const deckPath = idx >= 0 ? process.argv[idx + 1] : DEFAULT_DECK;
    res = checkTerms(deckPath);
  }
  const { ok, findings, unknown } = res;
  if (process.argv.includes('--suggest')) {
    console.log(JSON.stringify([...unknown.entries()].sort((a, b) => b[1] - a[1]), null, 1));
  }
  for (const f of findings) console.log(`${f.label} (${f.file}) ${f.path}: [${f.rule}] ${f.msg}`);
  console.log(ok ? 'Terminology check passed.' : `Terminology check failed: ${findings.length} finding(s).`);
  process.exit(ok ? 0 : 1);
}
