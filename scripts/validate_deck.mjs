#!/usr/bin/env node
/**
 * validate_deck.mjs
 *
 * Pre-build validator for modular `wwyd-question-v2` decks (`wwyd_questions/deck.json`).
 * Enforces:
 *   1. Schema & required fields (meta, source, board, question, reveal, chart, cheatsheet)
 *   2. Exact 14 effective Player tiles (concealed + melds*3 === 14) & valid opponent hand sizes
 *   3. Tile conservation (<= 4 copies per tile type, <= 1 per aka 5 0m/0p/0s)
 *   4. Valid tile codes & semantic spotlight bounds (pond_index / meld_index / player_tile)
 *   5. Terminology lint (0 sengenpai, 0 Hero, 0 Red 5 / 5mr / 5pr / 5sr / 5r in visible copy)
 *   6. Anti-spoiler check (0 game/log IDs inside Question slide fields)
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');
const CYTODEV_CANDIDATES = [
  path.join(ROOT, 'tools', 'WwydHandAudit', 'bin', 'Release', 'net11.0', 'WwydHandAudit.exe'),
  path.resolve(__dirname, '..', '..', 'tools', 'WwydHandAudit', 'bin', 'Release', 'net11.0', 'WwydHandAudit.exe'),
  path.resolve(__dirname, '..', '..', '..', 'tools', 'WwydHandAudit', 'bin', 'Release', 'net11.0', 'WwydHandAudit.exe'),
];
const CYTODEV_AUDIT_EXE = CYTODEV_CANDIDATES.find((p) => fs.existsSync(p)) || CYTODEV_CANDIDATES[0];
const FINDING_REF_RE = /^(?:standard-theories|replay-census|new_discovery|sideways_ukeire|furiten_riichi_dama|mahjong_theories|discovery_full):[A-Za-z0-9_.|/-]+$/;

function loadUpstreamSources(requireSources = false) {
  const specs = [
    ['std', 'tools/BuildHtmlReport/standard-theories.json'],
    ['census', 'tools/BuildHtmlReport/replay-census.json'],
    ['newDisc', 'docs/new_discovery_2022_2026.json'],
    ['sideways', 'docs/sideways_ukeire_2022_2026.json'],
    ['furiten', 'docs/furiten_riichi_dama_2022_2026.json'],
    ['refStats', 'wwyd_questions/reference_stats.json'],
  ];
  const out = { errors: [], hasDiscoveryFull: false, hasMahjongTheories: false };
  for (const [key, rel] of specs) {
    const abs = path.join(ROOT, rel);
    if (fs.existsSync(abs)) {
      try {
        out[key] = JSON.parse(fs.readFileSync(abs, 'utf8'));
      } catch (e) {
        out.errors.push(`[upstream] Failed to parse ${rel}: ${e.message}`);
        out[key] = null;
      }
    } else {
      out[key] = null;
      if (requireSources) {
        out.errors.push(`[upstream] Missing required upstream source JSON: ${rel}`);
      }
    }
  }
  out.hasDiscoveryFull = fs.existsSync(path.join(ROOT, 'docs', 'discovery_full_2024_2026.txt'));
  if (!out.hasDiscoveryFull && requireSources) {
    out.errors.push('[upstream] Missing required upstream source doc: docs/discovery_full_2024_2026.txt');
  }
  out.hasMahjongTheories = fs.existsSync(path.join(ROOT, 'docs', 'mahjong_theories_report.md'));
  if (!out.hasMahjongTheories && requireSources) {
    out.errors.push('[upstream] Missing required upstream source doc: docs/mahjong_theories_report.md');
  }

  // Precompute fast finding_ref lookup structures
  if (out.newDisc) {
    const ndKeys = new Set(['CORE_FIRST', 'interrupted_chi_study']);
    const nd = out.newDisc;
    for (const r of nd.r1_discard_theories || []) if (r?.id) ndKeys.add(r.id);
    const r1bKeys = Object.keys(nd.r1_wait_reading_tells?.rooms?.Houou?.tedashi_vs_tsumogiri || {});
    ndKeys.add('R1B');
    ndKeys.add('R1B_tedashi_vs_tsumogiri');
    ndKeys.add('R1B_wait_reading_tells');
    for (const k of r1bKeys) ndKeys.add(`R1B_${k}`);
    const r2Keys = Object.keys(nd.r2_playstyles?.rooms?.Houou || {});
    ndKeys.add('R2');
    for (const k of r2Keys) ndKeys.add(`R2_${k}`);
    for (const p of nd.r3_push_fold_and_houou?.push_fold || []) if (p?.id) ndKeys.add(p.id);
    for (const h of nd.r3_push_fold_and_houou?.houou_comparisons || []) if (h?.id) ndKeys.add(h.id);
    for (const ck of nd.r3_push_fold_and_houou?.cohort_keys || []) ndKeys.add(ck);
    for (const k of Object.keys(nd.r3_push_fold_and_houou?.pf_hypotheses || {})) ndKeys.add(k);
    for (const k of Object.keys(nd.r3_push_fold_and_houou?.houou_edge_contrasts || {})) ndKeys.add(k);
    const addRowKey = (rowKey) => {
      if (!rowKey || typeof rowKey !== 'string') return;
      const addWithActionTrim = (rk) => {
        ndKeys.add(rk);
        const lastBar = rk.lastIndexOf('|');
        if (lastBar > 0) ndKeys.add(rk.slice(0, lastBar));
      };
      addWithActionTrim(rowKey);
      const bar = rowKey.indexOf('|');
      if (bar > 0) addWithActionTrim(rowKey.slice(bar + 1));
    };
    for (const row of nd.r3_push_fold_and_houou?.push_fold_core_matrix || []) addRowKey(row?.key);
    for (const arr of Object.values(nd.r3_push_fold_and_houou?.pf_hypotheses || {})) {
      if (Array.isArray(arr)) for (const row of arr) addRowKey(row?.key);
    }
    for (const arr of Object.values(nd.r3_push_fold_and_houou?.houou_edge_contrasts || {})) {
      if (Array.isArray(arr)) for (const row of arr) addRowKey(row?.key);
    }
    out.ndKeys = ndKeys;
  }
  if (out.sideways?.rooms?.houou_8d_10d) {
    const swKeys = new Set(Object.keys(out.sideways.rooms.houou_8d_10d));
    for (const bg of Object.keys(out.sideways.rooms.houou_8d_10d.by_group || {})) {
      swKeys.add(bg);
      swKeys.add(`by_group/${bg}`);
    }
    out.swKeys = swKeys;
  }
  return out;
}

function resolveObjPath(root, pathStr) {
  let cur = root;
  for (const seg of pathStr.split('/')) {
    if (!cur || typeof cur !== 'object' || !(seg in cur)) return undefined;
    cur = cur[seg];
  }
  return cur;
}

function validateFindingRefAgainstUpstream(findingRef, upstream) {
  const colon = findingRef.indexOf(':');
  if (colon <= 0) return null;
  const ns = findingRef.slice(0, colon);
  const rest = findingRef.slice(colon + 1);
  const parts = rest.split('|');

  if (ns === 'standard-theories') {
    if (!upstream?.std) return null;
    for (const p of parts) {
      const ok = Boolean(
        upstream.std.bank?.[p]
        || upstream.std.annex?.[p]
        || upstream.std.categories?.[p]
        || (p.includes('/') && resolveObjPath(upstream.std, p) !== undefined)
      );
      if (!ok) return `standard-theories key "${p}" not found in standard-theories.json (bank/annex/categories)`;
    }
    return null;
  }
  if (ns === 'replay-census') {
    if (!upstream?.census) return null;
    for (const p of parts) {
      const ok = (p in upstream.census) || (p.includes('/') && resolveObjPath(upstream.census, p) !== undefined);
      if (!ok) return `replay-census key "${p}" not found in replay-census.json`;
    }
    return null;
  }
  if (ns === 'new_discovery') {
    if (!upstream?.newDisc || !upstream?.ndKeys) return null;
    if (upstream.ndKeys.has(rest)) return null;
    if (rest.includes('/') && resolveObjPath(upstream.newDisc, rest) !== undefined) return null;
    if (parts.length > 1 && parts.every((p) => upstream.ndKeys.has(p))) return null;
    return `new_discovery key "${rest}" not found in new_discovery_2022_2026.json`;
  }
  if (ns === 'sideways_ukeire') {
    if (!upstream?.sideways) return null;
    for (const p of parts) {
      const ok = upstream.swKeys?.has(p)
        || (p.includes('/') && resolveObjPath(upstream.sideways.rooms?.houou_8d_10d, p) !== undefined);
      if (!ok) return `sideways_ukeire key "${p}" not found in sideways_ukeire_2022_2026.json`;
    }
    return null;
  }
  if (ns === 'furiten_riichi_dama') {
    if (!upstream?.furiten?.rooms?.Houou) return null;
    for (const p of parts) {
      const ok = resolveObjPath(upstream.furiten.rooms.Houou, p) !== undefined;
      if (!ok) return `furiten_riichi_dama path "${p}" not found in furiten_riichi_dama_2022_2026.json (rooms.Houou)`;
    }
    return null;
  }
  if (ns === 'discovery_full') {
    if (!upstream?.hasDiscoveryFull) return null;
    for (const p of parts) {
      if (!/^(?:[1-9]|1[0-2]|sec(?:[1-9]|1[0-2])|C1b?|C[2-4])$/.test(p)) {
        return `discovery_full section "${p}" must be 1..12 or C1..C4 (incl. C1b) in discovery_full_2024_2026.txt`;
      }
    }
    return null;
  }
  if (ns === 'mahjong_theories') {
    if (!upstream?.hasMahjongTheories) return null;
    for (const p of parts) {
      if (!/^(?:sec)?(?:1|2|2b|2c|3|4|5|5b|6)$/i.test(p)) {
        return `mahjong_theories section "${p}" must be a valid section (sec1..sec6, sec2b, sec2c, sec5b) in mahjong_theories_report.md`;
      }
    }
    return null;
  }
  return null;
}

function resolveQuestionFile(deckDir, relFile) {
  const direct = path.resolve(deckDir, relFile);
  if (fs.existsSync(direct)) return direct;
  const nested = path.resolve(deckDir, 'questions', relFile);
  if (fs.existsSync(nested)) return nested;
  return direct;
}

export const CANONICAL_SECTIONS = [
  'Riichi Discard Reading',
  'Defense & Threat Reading',
  'Wait Selection & Shape',
  'Ukeire Sacrifices',
  'Calling & Kan',
  'Endgame & Placement',
  'Push/Fold Judgement',
  'Riichi vs Dama',
  'Guess the Wait',
];
export const TIER_ORDER = ['easy', 'medium', 'hard'];

export function resolveQuestionSection(q) {
  const sec = q?.meta?.section;
  if (sec === undefined || sec === null) return 'Riichi Discard Reading';
  return String(sec);
}

export function isPlacementContext(q) {
  if (q?.meta?.placement_context === true) return true;
  const cat = String(q?.meta?.category || '');
  const fam = String(q?.meta?.stat_family || '');
  if (/\b(?:PLACEMENT|ENDGAME|ALL[\s-]?LAST|RASU|ORAS)\b/i.test(cat)) return true;
  if (/^(?:south_|chase_stick_placement|last_wall_tenpai_discipline|south3_pressure)/i.test(fam)) return true;
  return false;
}

const VALID_TILES = new Set([
  '1m','2m','3m','4m','5m','6m','7m','8m','9m','0m','5mr',
  '1p','2p','3p','4p','5p','6p','7p','8p','9p','0p','5pr',
  '1s','2s','3s','4s','5s','6s','7s','8s','9s','0s','5sr',
  'E','S','W','N','P','F','C',
]);

const BASE_TILE = (t) => {
  if (t === '0m' || t === '5mr') return '5m';
  if (t === '0p' || t === '5pr') return '5p';
  if (t === '0s' || t === '5sr') return '5s';
  return t;
};

const AKA_KEY = (t) => {
  if (t === '0m' || t === '5mr') return '0m';
  if (t === '0p' || t === '5pr') return '0p';
  if (t === '0s' || t === '5sr') return '0s';
  return null;
};

function nextDoraFromIndicator(ind) {
  const b = BASE_TILE(ind);
  const m = /^([1-9])([mps])$/.exec(b);
  if (m) return `${m[1] === '9' ? 1 : Number(m[1]) + 1}${m[2]}`;
  const wrap = { E: 'S', S: 'W', W: 'N', N: 'E', P: 'F', F: 'C', C: 'P' };
  return wrap[b] || b;
}

function expectedRiichiBasePoints(han, fu, isDealer, isRon) {
  if (han >= 13) return isDealer ? [48000] : [32000];
  if (han >= 11) return isDealer ? [36000] : [24000];
  if (han >= 8) return isDealer ? [24000] : [16000];
  if (han >= 6) return isDealer ? [18000] : [12000];
  if (han === 5 || (han === 4 && fu >= 40) || (han === 3 && fu >= 70)) {
    return isDealer ? [12000] : [8000];
  }
  const base = fu * (2 ** (2 + han));
  if (isRon) {
    const exact = Math.ceil((base * (isDealer ? 6 : 4)) / 100) * 100;
    if ((han === 4 && fu === 30) || (han === 3 && fu === 60)) {
      return isDealer ? [11600, 12000] : [7700, 8000];
    }
    return [exact];
  }
  if (isDealer) {
    const each = Math.ceil((base * 2) / 100) * 100;
    if ((han === 4 && fu === 30) || (han === 3 && fu === 60)) return [each * 3, 12000];
    return [each * 3];
  }
  const child = Math.ceil(base / 100) * 100;
  const deal = Math.ceil((base * 2) / 100) * 100;
  if ((han === 4 && fu === 30) || (han === 3 && fu === 60)) return [child * 2 + deal, 8000];
  return [child * 2 + deal];
}

function yakuMinHan(yakuName, isOpen = false) {
  const k = String(yakuName || '').toLowerCase().trim().replace(/[\s-]+/g, '_');
  const map = {
    riichi: 1, daburi: 2, double_riichi: 2, daburu_riichi: 2, ippatsu: 1,
    tsumo: 1, menzen_tsumo: 1, pinfu: 1, tanyao: 1, iipeikou: 1,
    haitei: 1, houtei: 1, rinshan: 1, chankan: 1,
    yakuhai: 1, haku: 1, hatsu: 1, chun: 1, ton: 1, nan: 1, sha: 1, pei: 1,
    jikaze: 1, bakaze: 1, seat_wind: 1, round_wind: 1,
    dora: 1, akadora: 1, aka: 1, uradora: 1, ura: 1,
    toitoi: 2, sanankou: 2, sankantsu: 2, chiitoi: 2, chiitoitsu: 2,
    honroutou: 2, shousangen: 2, sanshoku_doukou: 2, ryanpeikou: 3,
    sanshoku: isOpen ? 1 : 2, sanshoku_doujun: isOpen ? 1 : 2,
    ittsu: isOpen ? 1 : 2, chanta: isOpen ? 1 : 2,
    honitsu: isOpen ? 2 : 3, junchan: isOpen ? 2 : 3,
    chinitsu: isOpen ? 5 : 6,
  };
  if (map[k] !== undefined) return map[k];
  if (/^(?:yakuhai|jikaze|bakaze|wind|dragon)/.test(k)) return 1;
  return null;
}

function collectStrings(obj, out = []) {
  if (typeof obj === 'string') out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === 'object') {
    for (const v of Object.values(obj)) collectStrings(v, out);
  }
  return out;
}

const VALID_ACTIONS = new Set(['Dahai', 'Reach', 'Chi', 'Pon', 'Pass', 'Ankan']);

const CANONICAL_34 = [
  '1m','2m','3m','4m','5m','6m','7m','8m','9m',
  '1p','2p','3p','4p','5p','6p','7p','8p','9p',
  '1s','2s','3s','4s','5s','6s','7s','8s','9s',
  'E','S','W','N','P','F','C',
];
const CODE_TO_IDX = new Map(CANONICAL_34.map((c, i) => [c, i]));
const ORPHAN_IDX = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];

function calcStandardShanten(counts, fixedMelds) {
  let best = 8;
  function dfs(idx, melds, pairs, taatsu) {
    while (idx < 34 && counts[idx] === 0) idx++;
    if (idx >= 34) {
      const totalMelds = melds + fixedMelds;
      const hasPair = pairs > 0 ? 1 : 0;
      const maxTaatsu = Math.max(0, 4 - totalMelds);
      const usedTaatsu = Math.min(taatsu + Math.max(0, pairs - 1), maxTaatsu);
      const sh = 8 - 2 * totalMelds - usedTaatsu - hasPair;
      if (sh < best) best = sh;
      return;
    }
    let rem = 0;
    for (let k = idx; k < 34; k++) rem += counts[k];
    const maxTotalMelds = Math.min(4, melds + fixedMelds + Math.floor(rem / 3));
    if (3 - maxTotalMelds >= best) return;

    const c = counts[idx];
    const isSuit = idx < 27;
    const pos = idx % 9;

    if (c >= 3) {
      counts[idx] -= 3;
      dfs(idx, melds + 1, pairs, taatsu);
      counts[idx] += 3;
    }
    if (isSuit && pos <= 6 && counts[idx + 1] > 0 && counts[idx + 2] > 0) {
      counts[idx]--; counts[idx + 1]--; counts[idx + 2]--;
      dfs(idx, melds + 1, pairs, taatsu);
      counts[idx]++; counts[idx + 1]++; counts[idx + 2]++;
    }
    if (c >= 2) {
      counts[idx] -= 2;
      dfs(idx, melds, pairs + 1, taatsu);
      counts[idx] += 2;
    }
    if (isSuit && pos <= 7 && counts[idx + 1] > 0) {
      counts[idx]--; counts[idx + 1]--;
      dfs(idx, melds, pairs, taatsu + 1);
      counts[idx]++; counts[idx + 1]++;
    }
    if (isSuit && pos <= 6 && counts[idx + 2] > 0) {
      counts[idx]--; counts[idx + 2]--;
      dfs(idx, melds, pairs, taatsu + 1);
      counts[idx]++; counts[idx + 2]++;
    }
    counts[idx] -= c;
    dfs(idx + 1, melds, pairs, taatsu);
    counts[idx] += c;
  }
  dfs(0, 0, 0, 0);
  return best;
}

function calcChiitoiShanten(counts, fixedMelds) {
  if (fixedMelds > 0) return 99;
  let pairs = 0;
  let unique = 0;
  for (let i = 0; i < 34; i++) {
    if (counts[i] >= 2) pairs++;
    if (counts[i] >= 1) unique++;
  }
  let sh = 6 - pairs;
  if (unique < 7) sh += (7 - unique);
  return sh;
}

function calcKokushiShanten(counts, fixedMelds) {
  if (fixedMelds > 0) return 99;
  let uniq = 0;
  let hasPair = false;
  for (const i of ORPHAN_IDX) {
    if (counts[i] >= 1) uniq++;
    if (counts[i] >= 2) hasPair = true;
  }
  return 13 - uniq - (hasPair ? 1 : 0);
}

function calcShanten(concealedRaw, openMeldCount) {
  const counts = new Int32Array(34);
  for (const raw of concealedRaw) {
    const idx = CODE_TO_IDX.get(BASE_TILE(raw));
    if (idx === undefined) return 99;
    counts[idx]++;
  }
  return Math.min(
    calcStandardShanten(counts, openMeldCount),
    calcChiitoiShanten(counts, openMeldCount),
    calcKokushiShanten(counts, openMeldCount),
  );
}

const ORPHAN_SET_CODES = new Set(['1m', '9m', '1p', '9p', '1s', '9s', 'E', 'S', 'W', 'N', 'P', 'F', 'C']);

function hasRonYaku(concealedRaw, melds, winTile, roundWind, seatWind) {
  const winIdx = CODE_TO_IDX.get(BASE_TILE(winTile));
  if (winIdx === undefined) return false;
  const c14 = new Int32Array(34);
  for (const t of concealedRaw || []) {
    const ci = CODE_TO_IDX.get(BASE_TILE(t));
    if (ci === undefined) return false;
    c14[ci]++;
  }
  if (c14[winIdx] >= 4) return false;
  c14[winIdx]++;

  const openGroups = [];
  const all14 = Int32Array.from(c14);
  let isClosed = true;
  for (const m of melds || []) {
    const mt = m.type || '';
    const open = mt !== 'Ankan' && mt !== 'ClosedKan';
    if (open) isClosed = false;
    const idxs = (m.tiles || []).map((t) => CODE_TO_IDX.get(BASE_TILE(t))).filter((i) => i !== undefined);
    for (const i of idxs) all14[i]++;
    if (idxs.length >= 3) {
      const sorted = [...idxs].sort((a, b) => a - b);
      if (mt === 'Chi') {
        openGroups.push({ kind: 'seq', baseIdx: sorted[0], open: true });
      } else if (/kan/i.test(mt)) {
        openGroups.push({ kind: 'kan', baseIdx: sorted[0], open });
      } else {
        openGroups.push({ kind: 'tri', baseIdx: sorted[0], open });
      }
    }
  }

  if ((melds || []).length === 0) {
    let pairs = 0;
    for (let i = 0; i < 34; i++) if (c14[i] === 2) pairs++;
    if (pairs === 7) return true; // Chiitoitsu
    let kokUni = 0;
    let kokSum = 0;
    for (const oi of ORPHAN_IDX) {
      if (c14[oi] >= 1) kokUni++;
      kokSum += c14[oi];
    }
    if (kokUni === 13 && kokSum === 14) return true; // Kokushi Musou
  }

  const windMap = { E: 27, S: 28, W: 29, N: 30 };
  const rwIdx = windMap[roundWind] ?? 27;
  const swIdx = windMap[seatWind] ?? 27;
  const isTermOrHonorIdx = (i) => i >= 27 || i % 9 === 0 || i % 9 === 8;

  let isTanyaoAll = true;
  let numSuitsMask = 0;
  let hasHonorsAll = false;
  for (let i = 0; i < 34; i++) {
    if (all14[i] <= 0) continue;
    if (isTermOrHonorIdx(i)) isTanyaoAll = false;
    if (i < 27) numSuitsMask |= (1 << Math.floor(i / 9));
    else hasHonorsAll = true;
  }
  const singleSuitOrAllHonor = numSuitsMask === 0 || numSuitsMask === 1 || numSuitsMask === 2 || numSuitsMask === 4;

  const evalDecomp = (cGroups, pairIdx) => {
    if (isTanyaoAll) return true;
    if (singleSuitOrAllHonor) return true; // Honitsu / Chinitsu / Tsuuiisou
    const groups = [...cGroups, ...openGroups];
    if (groups.length !== 4) return false;

    for (const g of groups) {
      if ((g.kind === 'tri' || g.kind === 'kan') && (g.baseIdx >= 31 || g.baseIdx === rwIdx || g.baseIdx === swIdx)) {
        return true; // Yakuhai
      }
    }
    if (groups.every((g) => g.kind !== 'seq')) return true; // Toitoi
    if (groups.filter((g) => g.kind === 'kan').length >= 3) return true; // Sankantsu

    let dragonTris = 0;
    for (const d of [31, 32, 33]) {
      if (groups.some((g) => (g.kind === 'tri' || g.kind === 'kan') && g.baseIdx === d)) dragonTris++;
    }
    if (dragonTris >= 3 || (dragonTris === 2 && pairIdx >= 31)) return true; // Shousangen / Daisangen

    let windTris = 0;
    for (const w of [27, 28, 29, 30]) {
      if (groups.some((g) => (g.kind === 'tri' || g.kind === 'kan') && g.baseIdx === w)) windTris++;
    }
    if (windTris >= 4 || (windTris === 3 && pairIdx >= 27 && pairIdx <= 30)) return true; // Suushii

    const seqs = groups.filter((g) => g.kind === 'seq');
    if (isClosed) {
      // Pinfu
      if (seqs.length === 4 && pairIdx < 31 && pairIdx !== rwIdx && pairIdx !== swIdx) {
        const pinfuWait = cGroups.some((g) =>
          g.kind === 'seq' && ((winIdx === g.baseIdx && g.baseIdx % 9 <= 5) || (winIdx === g.baseIdx + 2 && g.baseIdx % 9 >= 1))
        );
        if (pinfuWait) return true;
      }
      // Iipeikou / Ryanpeikou
      const seqCounts = new Map();
      for (const s of cGroups) {
        if (s.kind === 'seq') seqCounts.set(s.baseIdx, (seqCounts.get(s.baseIdx) || 0) + 1);
      }
      for (const cnt of seqCounts.values()) if (cnt >= 2) return true;
    }

    // Sanshoku Doujun
    for (let r = 0; r <= 6; r++) {
      if ([0, 9, 18].every((off) => seqs.some((s) => s.baseIdx === off + r))) return true;
    }
    // Sanshoku Doukou
    for (let r = 0; r <= 8; r++) {
      if ([0, 9, 18].every((off) => groups.some((g) => g.kind !== 'seq' && g.baseIdx === off + r))) return true;
    }
    // Ittsu
    for (const off of [0, 9, 18]) {
      if ([0, 3, 6].every((r) => seqs.some((s) => s.baseIdx === off + r))) return true;
    }
    // Chanta / Junchan
    if (isTermOrHonorIdx(pairIdx) && groups.every((g) => (g.kind === 'seq' ? (g.baseIdx % 9 === 0 || g.baseIdx % 9 === 6) : isTermOrHonorIdx(g.baseIdx)))) {
      return true;
    }
    // Sanankou
    const concealedTris = cGroups.filter((g) => !g.open && (g.kind === 'tri' || g.kind === 'kan'));
    const winFitsPairOrSeq = pairIdx === winIdx || cGroups.some((g) => g.kind === 'seq' && winIdx >= g.baseIdx && winIdx <= g.baseIdx + 2);
    const ankouCount = winFitsPairOrSeq
      ? concealedTris.length
      : concealedTris.length - (concealedTris.some((g) => g.baseIdx === winIdx) ? 1 : 0);
    if (ankouCount >= 3) return true;

    void hasHonorsAll;
    return false;
  };

  const cGroups = [];
  const tryMelds = (c, idx, pairIdx) => {
    while (idx < 34 && c[idx] === 0) idx++;
    if (idx === 34) return evalDecomp(cGroups, pairIdx);
    if (c[idx] >= 3) {
      c[idx] -= 3;
      cGroups.push({ kind: 'tri', baseIdx: idx, open: false });
      const ok = tryMelds(c, idx, pairIdx);
      cGroups.pop();
      c[idx] += 3;
      if (ok) return true;
    }
    if (idx < 27 && idx % 9 <= 6 && c[idx + 1] > 0 && c[idx + 2] > 0) {
      c[idx]--; c[idx + 1]--; c[idx + 2]--;
      cGroups.push({ kind: 'seq', baseIdx: idx, open: false });
      const ok = tryMelds(c, idx, pairIdx);
      cGroups.pop();
      c[idx]++; c[idx + 1]++; c[idx + 2]++;
      if (ok) return true;
    }
    return false;
  };

  for (let p = 0; p < 34; p++) {
    if (c14[p] < 2) continue;
    c14[p] -= 2;
    const ok = tryMelds(c14, 0, p);
    c14[p] += 2;
    if (ok) return true;
  }
  return false;
}

export function validateQuestion(q, fileLabel = q?.id || 'unknown', options = {}) {
  const errors = [];
  const warnings = [];
  const err = (msg) => errors.push(`[${fileLabel}] ${msg}`);
  const warn = (msg) => warnings.push(`[${fileLabel}] ${msg}`);
  const upstream = options?._upstream || loadUpstreamSources(Boolean(options?.requireSources));
  if (!options?._upstream && upstream.errors.length > 0) {
    for (const ue of upstream.errors) errors.push(`[${fileLabel}] ${ue}`);
  }

  // Hard em-dash ban across the entire question JSON (zero U+2014 allowed anywhere, checked before early returns)
  const allQuestionStrings = collectStrings(q).join('\n');
  if (allQuestionStrings.includes('\u2014')) {
    const cnt = (allQuestionStrings.match(/\u2014/g) || []).length;
    err(`Forbidden em-dash (U+2014) found ${cnt} time(s); remove all em-dashes`);
  }

  if (!q || typeof q !== 'object') {
    err('Question JSON must be an object');
    return { errors, warnings };
  }
  if (q.schema !== 'wwyd-question-v2') {
    err(`Expected schema "wwyd-question-v2", got "${q.schema}"`);
  }

  for (const k of ['id', 'meta', 'source', 'board', 'question', 'reveal', 'chart', 'cheatsheet']) {
    if (!q[k]) err(`Missing required top-level key "${k}"`);
  }
  if (errors.length) return { errors, warnings };

  if (q.meta.section !== undefined) {
    if (typeof q.meta.section !== 'string' || !CANONICAL_SECTIONS.includes(q.meta.section)) {
      err(`meta.section must be undefined or one of ${JSON.stringify(CANONICAL_SECTIONS)}, got ${JSON.stringify(q.meta.section)}`);
    }
  }
  if (q.meta.placement_context !== undefined && typeof q.meta.placement_context !== 'boolean') {
    err(`meta.placement_context must be a boolean when provided, got ${JSON.stringify(q.meta.placement_context)}`);
  }
  if (!q.meta.stat_family || typeof q.meta.stat_family !== 'string' || !/^[a-z0-9_]+$/.test(q.meta.stat_family)) {
    err(`meta.stat_family must be a lowercase snake_case slug (e.g. "aka5_half_suji"), got ${JSON.stringify(q.meta.stat_family)}`);
  }
  if (!['easy', 'medium', 'hard'].includes(q.meta.difficulty)) {
    err(`meta.difficulty must be "easy", "medium", or "hard", got ${JSON.stringify(q.meta.difficulty)}`);
  }
  if (q.meta.difficulty_score !== undefined) {
    if (!Number.isInteger(q.meta.difficulty_score) || q.meta.difficulty_score < 1 || q.meta.difficulty_score > 100) {
      err(`meta.difficulty_score must be an integer 1..100, got ${JSON.stringify(q.meta.difficulty_score)}`);
    }
  }
  if (q.meta.difficulty_reason !== undefined && typeof q.meta.difficulty_reason !== 'string') {
    err('meta.difficulty_reason must be a string when provided');
  }
  if (typeof q.meta.finding_ref !== 'string' || !FINDING_REF_RE.test(q.meta.finding_ref)) {
    err(`meta.finding_ref must match canonical format ${FINDING_REF_RE}, got ${JSON.stringify(q.meta.finding_ref)}`);
  } else {
    const refErr = validateFindingRefAgainstUpstream(q.meta.finding_ref, upstream);
    if (refErr) err(`Invalid meta.finding_ref "${q.meta.finding_ref}": ${refErr}`);
  }
  const baseHex = path.basename(String(fileLabel || ''), '.json');
  if (/^[0-9a-f]{8}$/i.test(baseHex) && q.id !== baseHex) {
    err(`q.id ("${q.id}") must match <8-hex>.json filename ("${baseHex}")`);
  }
  const actualRep = q.author_notes?.actual_replay;
  const padVal = actualRep?.player_actual_decision;
  const padOk = typeof padVal === 'string'
    ? padVal.trim().length > 0
    : Boolean(padVal && typeof padVal === 'object' && !Array.isArray(padVal) && typeof padVal.action === 'string' && padVal.action.trim().length > 0);
  if (!actualRep || typeof actualRep !== 'object' || Array.isArray(actualRep) || !padOk) {
    err('author_notes.actual_replay must be a non-null object with non-empty player_actual_decision');
  }
  if (resolveQuestionSection(q) === 'Push/Fold Judgement') {
    const cat = String(q.meta?.category || '');
    if (/^DEFENSE\b/i.test(cat) && !/PUSH|OFFENSE|OPEN|KEEP|TENPAI|1-SHANTEN/i.test(cat)) {
      err(`Push/Fold Judgement question must not have pure-defense meta.category "${cat}" (include PUSH / 1-SHANTEN / TENPAI)`);
    }
  }

  // P5 source.log_url, author_notes.log_url, and speaker_notes null-safety invariants
  if (q.source?.platform === 'Tenhou') {
    const expLogUrl = `https://tenhou.net/0/?log=${q.source.game_id}&tw=${q.board?.header?.player_seat}&ts=${q.source.round_index}`;
    if (q.source.log_url !== expLogUrl) {
      err(`Tenhou source.log_url must equal "${expLogUrl}", got ${JSON.stringify(q.source.log_url)}`);
    }
    if (!q.author_notes || q.author_notes.log_url !== q.source.log_url) {
      err(`Tenhou author_notes.log_url must equal source.log_url (${JSON.stringify(q.source.log_url)}), got ${JSON.stringify(q.author_notes?.log_url)}`);
    }
  } else if (q.source?.platform === 'MahjongSoul') {
    if (q.source.log_url !== null) {
      err(`MahjongSoul source.log_url must be null, got ${JSON.stringify(q.source.log_url)}`);
    }
    if (!q.author_notes || q.author_notes.log_url !== null) {
      err(`MahjongSoul author_notes.log_url must be null, got ${JSON.stringify(q.author_notes?.log_url)}`);
    }
  }
  if (typeof q.reveal?.speaker_notes === 'string' && /\|\s*null\s*\|/i.test(q.reveal.speaker_notes)) {
    err('reveal.speaker_notes must not contain literal "| null |"');
  }

  // Board header & 4 seats
  const bh = q.board.header;
  const seats = q.board.seats;
  if (!bh || !Array.isArray(seats) || seats.length !== 4) {
    err('board.header and exactly 4 board.seats are required');
    return { errors, warnings };
  }

  const roles = new Set(seats.map((s) => s.role));
  for (const r of ['player', 'shimocha', 'toimen', 'kamicha']) {
    if (!roles.has(r)) err(`Missing seat role "${r}"`);
  }

  const seatByRole = Object.fromEntries(seats.map((s) => [s.role, s]));
  const seatByIdx = Object.fromEntries(seats.map((s) => [s.seat, s]));

  // Tile validity & conservation counts
  const baseCounts = new Map();
  const akaCounts = new Map();
  const countPhysical = (t, ctx) => {
    if (!VALID_TILES.has(t)) {
      err(`Invalid tile code "${t}" in ${ctx}`);
      return;
    }
    if (t === '5mr' || t === '5pr' || t === '5sr') {
      warn(`Non-canonical red-5 code "${t}" in ${ctx} (prefer 0m/0p/0s)`);
    }
    const b = BASE_TILE(t);
    baseCounts.set(b, (baseCounts.get(b) || 0) + 1);
    const a = AKA_KEY(t);
    if (a) akaCounts.set(a, (akaCounts.get(a) || 0) + 1);
  };

  for (const t of bh.dora_indicators || []) countPhysical(t, 'dora_indicators');
  for (const t of bh.dora_tiles || []) {
    if (!VALID_TILES.has(t)) err(`Invalid dora_tile "${t}"`);
  }

  const isCallOffer = bh.decision_type === 'call_offer';
  if (isCallOffer) {
    if (!VALID_TILES.has(bh.offered_tile)) {
      err(`call_offer requires valid board.header.offered_tile, got ${JSON.stringify(bh.offered_tile)}`);
    }
    if (!seatByIdx[bh.offered_by_seat]) {
      err(`call_offer requires valid board.header.offered_by_seat (0..3), got ${JSON.stringify(bh.offered_by_seat)}`);
    } else if (seatByIdx[bh.offered_by_seat].is_player) {
      err('call_offer board.header.offered_by_seat cannot be the Player seat');
    }
    if (seatByRole.player?.riichi?.declared) {
      err('call_offer cannot occur while Player has declared Riichi');
    }
    if (!(Number(bh.live_wall_remaining) > 0)) {
      err(`call_offer requires board.header.live_wall_remaining > 0, got ${JSON.stringify(bh.live_wall_remaining)}`);
    }
  }

  for (const s of seats) {
    const melds = s.melds || [];
    const hand = s.concealed_hand || [];
    const kanCount = melds.filter((m) => /kan/i.test(m.type)).length;
    const effTiles = hand.length + melds.length * 3;

    if (s.is_player) {
      if (isCallOffer) {
        if (effTiles !== 13) {
          err(`call_offer Player effective tile count must be 13 (concealed=${hand.length} + melds*3=${melds.length * 3} = ${effTiles})`);
        }
        if (s.drawn_tile !== null && s.drawn_tile !== undefined) {
          err(`call_offer Player seat must have drawn_tile: null, got ${JSON.stringify(s.drawn_tile)}`);
        }
      } else {
        if (effTiles !== 14) {
          err(`Player effective tile count must be 14 (concealed=${hand.length} + melds*3=${melds.length * 3} = ${effTiles})`);
        }
        if (!s.drawn_tile) {
          err('Player seat must specify drawn_tile');
        } else if (!hand.includes(s.drawn_tile)) {
          err(`Player drawn_tile "${s.drawn_tile}" must be present in concealed_hand`);
        }
      }
    } else if (effTiles !== 13) {
      err(`Opponent seat ${s.seat} (${s.role}) effective tile count must be 13, got ${effTiles}`);
    }

    for (const t of hand) countPhysical(t, `seat ${s.seat} concealed_hand`);
    for (const m of melds) {
      for (const t of m.tiles || []) countPhysical(t, `seat ${s.seat} meld ${m.type}`);
    }
    for (const p of s.pond || []) {
      if (!VALID_TILES.has(p.tile)) err(`Invalid pond tile "${p.tile}" on seat ${s.seat}`);
      // Uncalled discards are physically in the pond; called discards are already counted in caller's meld
      if (p.called_by === null || p.called_by === undefined) {
        countPhysical(p.tile, `seat ${s.seat} pond turn ${p.turn}`);
      }
    }
    const riichiPondTiles = (s.pond || []).filter((p) => p.is_riichi_tile === true);
    if (riichiPondTiles.length > 1) {
      err(`Seat ${s.seat} (${s.role}) pond has ${riichiPondTiles.length} tiles with is_riichi_tile: true (at most 1 allowed)`);
    }
    if (s.riichi?.declared === true) {
      if (riichiPondTiles.length !== 1) {
        err(`Seat ${s.seat} (${s.role}) has riichi.declared=true, but pond has ${riichiPondTiles.length} is_riichi_tile: true tile(s)`);
      } else {
        const rp = riichiPondTiles[0];
        if (s.riichi.declaration_tile && rp.tile !== s.riichi.declaration_tile) {
          err(`Seat ${s.seat} (${s.role}) pond is_riichi_tile "${rp.tile}" does not match riichi.declaration_tile "${s.riichi.declaration_tile}"`);
        }
        if (Number.isInteger(s.riichi.turn) && Number.isInteger(rp.turn) && rp.turn !== s.riichi.turn) {
          err(`Seat ${s.seat} (${s.role}) pond is_riichi_tile turn ${rp.turn} does not match riichi.turn ${s.riichi.turn}`);
        }
      }
    }
    // Note: Kan adds a 4th tile inside meld.tiles already counted above; kanCount tracked for sanity
    void kanCount;
  }

  for (const [b, cnt] of baseCounts.entries()) {
    if (cnt > 4) err(`Tile conservation violated: "${b}" appears ${cnt} times (> 4)`);
  }
  for (const [a, cnt] of akaCounts.entries()) {
    if (cnt > 1) err(`Aka 5 conservation violated: "${a}" appears ${cnt} times (> 1)`);
  }

  // Question & Options checks
  const qSec = q.question;
  const isGuessWait = qSec.mode === 'guess_wait' || resolveQuestionSection(q) === 'Guess the Wait';
  if (!Array.isArray(qSec.brief) || qSec.brief.length === 0) err('question.brief must be a non-empty array');
  if (isGuessWait) {
    if (qSec.mode !== 'guess_wait') err('Guess the Wait section questions must set question.mode = "guess_wait"');
    const gw = qSec.guess_wait;
    if (!gw || typeof gw !== 'object') {
      err('guess_wait question requires question.guess_wait object');
    } else {
      if (!['kamicha', 'toimen', 'shimocha'].includes(gw.target_role)) {
        err(`guess_wait.target_role must be kamicha|toimen|shimocha, got ${JSON.stringify(gw.target_role)}`);
      } else {
        const targetSeat = seatByRole[gw.target_role];
        if (!targetSeat) {
          err(`guess_wait.target_role "${gw.target_role}" not found in board.seats`);
        } else {
          const targetSh = calcShanten(targetSeat.concealed_hand || [], (targetSeat.melds || []).length);
          const listedW = Array.isArray(targetSeat.waits) ? targetSeat.waits : [];
          if (targetSh !== 0 || listedW.length < 1 || listedW.length > 3) {
            err(`guess_wait target "${gw.target_role}" must be tenpai with 1..3 waits (shanten=${targetSh}, listed=${listedW.length})`);
          }
          const hhSeats = (q.reveal?.hidden_hands || []).map((h) => h.seat);
          if (!hhSeats.includes(targetSeat.seat)) {
            err(`guess_wait reveal.hidden_hands must include target seat ${targetSeat.seat} (${gw.target_role})`);
          }

          // Guess the Wait Causal Deducibility checks (pond/meld maturity & theory-to-wait link)
          const tPond = targetSeat.pond || [];
          const tMelds = targetSeat.melds || [];
          const openMelds = tMelds.filter((m) => m.type !== 'Ankan' && m.type !== 'ClosedKan');
          const turn = Number(bh.turn) || 0;
          const waitBase = listedW.map(BASE_TILE);
          const suitOf = (bt) => (bt.endsWith('m') ? 'm' : bt.endsWith('p') ? 'p' : bt.endsWith('s') ? 's' : 'z');
          const rankOf = (bt) => (/^([1-9])[mps]$/.test(bt) ? Number(bt[0]) : null);
          const waitSuits = new Set(waitBase.map(suitOf));
          const pondSuited = tPond.filter((p) => suitOf(BASE_TILE(p.tile)) !== 'z');
          const cutNumberedSuits = new Set(pondSuited.map((p) => suitOf(BASE_TILE(p.tile))));
          const offWaitSuited = pondSuited.filter((p) => !waitSuits.has(suitOf(BASE_TILE(p.tile))));
          const pondAndMeldSignals = tPond.length + tMelds.length;

          if (openMelds.length < 2) {
            if (turn <= 7 && (cutNumberedSuits.size < 2 || pondAndMeldSignals < 6 || pondSuited.length < 5 || offWaitSuited.length < 2)) {
              err(`guess_wait early Turn ${turn} pond lacks suit-narrowing maturity (cut_suits=${cutNumberedSuits.size}, signals=${pondAndMeldSignals}, suited=${pondSuited.length}, off_wait_suited=${offWaitSuited.length})`);
            } else if (offWaitSuited.length < 2) {
              err(`guess_wait closed/1-meld target lacks off-wait suit cuts to narrow the wait suit (off_wait_suited=${offWaitSuited.length} < 2)`);
            }
          }

          const fam = String(q.meta?.stat_family || '');
          const claimText = [
            q.meta?.title || '',
            q.meta?.category || '',
            gw.wait_shape || '',
            ...(qSec.brief || []),
            q.reveal?.verdict_headline || '',
            q.reveal?.verdict_sub || '',
            q.reveal?.trap_label || '',
          ].join('\n');

          // 1. Gyakugiri (4->*2 / 5->*2 vs 6->*8 / 5->*8)
          if (fam.includes('gyakugiri') || /\b(?:4\s*->\s*\*?2|5\s*->\s*\*?2|6\s*->\s*\*?8|5\s*->\s*\*?8|reverse[-\s]?order)\b/i.test(claimText)) {
            let foundCausalPair = false;
            let foundOppositeConflict = false;
            for (const s of ['m', 'p', 's']) {
              const tedIndices = [];
              tPond.forEach((p, idx) => {
                const bt = BASE_TILE(p.tile);
                if (!p.tsumogiri && suitOf(bt) === s) tedIndices.push({ idx, rank: rankOf(bt) });
              });
              for (let a = 0; a < tedIndices.length; a++) {
                for (let b = a + 1; b < tedIndices.length; b++) {
                  const r1 = tedIndices[a].rank;
                  const r2 = tedIndices[b].rank;
                  if ((r1 === 4 || r1 === 5) && r2 === 2) {
                    const isLowCausal = (waitBase.length === 2 && waitBase.includes(`1${s}`) && waitBase.includes(`4${s}`))
                      || (waitBase.length === 2 && waitBase.includes(`3${s}`) && waitBase.includes(`6${s}`))
                      || (waitBase.length === 1 && waitBase[0] === `3${s}`)
                      || (waitBase.length === 2 && waitBase.includes(`2${s}`) && !waitBase.includes(`5${s}`));
                    if (isLowCausal) foundCausalPair = true;
                    else if (waitSuits.has(s)) foundOppositeConflict = true;
                  }
                  if ((r1 === 5 || r1 === 6) && r2 === 8) {
                    const isHighCausal = (waitBase.length === 2 && waitBase.includes(`6${s}`) && waitBase.includes(`9${s}`))
                      || (waitBase.length === 2 && waitBase.includes(`4${s}`) && waitBase.includes(`7${s}`))
                      || (waitBase.length === 1 && waitBase[0] === `7${s}`)
                      || (waitBase.length === 2 && waitBase.includes(`8${s}`) && !waitBase.includes(`5${s}`));
                    if (isHighCausal) foundCausalPair = true;
                    else if (waitSuits.has(s)) foundOppositeConflict = true;
                  }
                }
              }
            }
            if (foundOppositeConflict || !foundCausalPair) {
              err(`guess_wait gyakugiri causal mismatch: waits=[${waitBase.join(',')}] do not causally match a 4->*2/5->*2 (1-4, 3-6, 2 shanpon, 3 kanchan) or 6->*8/5->*8 (6-9, 4-7, 8 shanpon, 7 kanchan) tedashi sequence`);
            }
          }

          // 2. Kuinobashi Chi (Chi X-Y-Z + outer tedashi -> shifted ryanmen)
          if (fam.includes('kuinobashi') || /\bkuinobashi\b/i.test(claimText)) {
            const hasCausalKuinobashi = tMelds.some((m) => {
              if (m.type !== 'Chi' || !Array.isArray(m.tiles) || m.tiles.length !== 3) return false;
              const bts = m.tiles.map(BASE_TILE);
              const s = suitOf(bts[0]);
              if (s === 'z' || !bts.every((t) => suitOf(t) === s)) return false;
              const ranks = bts.map(rankOf).sort((a, b) => a - b);
              const [x, y, z] = ranks;
              if (y !== x + 1 || z !== y + 1) return false;
              const hasLowerOuter = x > 1 && tPond.some((p) => !p.tsumogiri && BASE_TILE(p.tile) === `${x - 1}${s}`);
              const hasUpperOuter = z < 9 && tPond.some((p) => !p.tsumogiri && BASE_TILE(p.tile) === `${z + 1}${s}`);
              const matchesLowShift = hasUpperOuter && waitBase.length === 2 && waitBase.includes(`${x - 1}${s}`) && waitBase.includes(`${x + 2}${s}`);
              const matchesHighShift = hasLowerOuter && waitBase.length === 2 && waitBase.includes(`${z - 2}${s}`) && waitBase.includes(`${z + 1}${s}`);
              return matchesLowShift || matchesHighShift;
            });
            if (!hasCausalKuinobashi) {
              err(`guess_wait kuinobashi causal mismatch: requires Chi X-Y-Z + adjacent outer tedashi matching shifted ryanmen waits [${waitBase.join(',')}]`);
            }
          }

          // 3. Honitsu / Chinitsu flush (>= 6 off-suit cuts + single flush suit)
          const isChinitsuGw = fam.includes('chinitsu') || /\bchinitsu\b/i.test(claimText);
          const isHonitsuGw = !isChinitsuGw && (fam.includes('honitsu') || /\bhonitsu\b/i.test(claimText));
          if (isChinitsuGw || isHonitsuGw) {
            const waitNumSuits = [...waitSuits].filter((s) => s !== 'z');
            const meldNumSuits = new Set();
            let hasHonorMeld = false;
            for (const m of tMelds) {
              for (const t of m.tiles || []) {
                const ms = suitOf(BASE_TILE(t));
                if (ms === 'z') hasHonorMeld = true;
                else meldNumSuits.add(ms);
              }
            }
            const flushSuit = waitNumSuits[0] || [...meldNumSuits][0] || null;
            const offSuitCuts = flushSuit
              ? tPond.filter((p) => {
                  const ps = suitOf(BASE_TILE(p.tile));
                  return isChinitsuGw ? ps !== flushSuit : (ps !== 'z' && ps !== flushSuit);
                }).length
              : 0;
            if (!flushSuit || waitNumSuits.length !== 1 || (isChinitsuGw && (waitSuits.has('z') || hasHonorMeld)) || meldNumSuits.size > 1 || (meldNumSuits.size === 1 && !meldNumSuits.has(flushSuit)) || offSuitCuts < 6) {
              err(`guess_wait ${isChinitsuGw ? 'chinitsu' : 'honitsu'} causal mismatch: requires 1 flush suit (${flushSuit}), matching melds, and >= 6 off-suit cuts (found ${offSuitCuts})`);
            }
          }

          // 4. Matagi (*t tedashi + straddling ryanmen + >= 8 pond discards with off-suit cuts)
          if (fam.includes('matagi') || /\bmatagi\b/i.test(claimText)) {
            const rTile = tPond.find((p) => p.is_riichi_tile);
            const lastSuitedTed = [...tPond].reverse().find((p) => !p.tsumogiri && suitOf(BASE_TILE(p.tile)) !== 'z');
            const candTile = fam === 'gw_last_tedashi_matagi'
              ? (lastSuitedTed ? BASE_TILE(lastSuitedTed.tile) : null)
              : (rTile && !rTile.tsumogiri && suitOf(BASE_TILE(rTile.tile)) !== 'z' ? BASE_TILE(rTile.tile) : null);
            let isStraddling = false;
            if (candTile) {
              const cs = suitOf(candTile);
              const cr = rankOf(candTile);
              if (cr !== null && waitBase.length === 2) {
                if (cr - 2 >= 1 && cr + 1 <= 9 && waitBase.includes(`${cr - 2}${cs}`) && waitBase.includes(`${cr + 1}${cs}`)) isStraddling = true;
                if (cr - 1 >= 1 && cr + 2 <= 9 && waitBase.includes(`${cr - 1}${cs}`) && waitBase.includes(`${cr + 2}${cs}`)) isStraddling = true;
              }
            }
            if (!isStraddling || tPond.length < 8 || offWaitSuited.length < 2) {
              err(`guess_wait matagi causal mismatch: requires straddling matagi ryanmen around tedashi tile (${candTile || 'none'}), pond.length >= 8 (got ${tPond.length}), and >= 2 off-wait suited cuts (got ${offWaitSuited.length})`);
            }
          }

          // 5. Aida-yon-ken (2+7 or 3+8 tedashi -> 3-6 or 4-7 inner ryanmen)
          if (fam.includes('aida_yon_ken') || /\baida[-\s]?yon[-\s]?ken\b/i.test(claimText)) {
            const ws = [...waitSuits][0];
            const hasTed = (rk) => tPond.some((p) => !p.tsumogiri && BASE_TILE(p.tile) === `${rk}${ws}`);
            const valid27 = waitBase.length === 2 && ws !== 'z' && waitBase.includes(`3${ws}`) && waitBase.includes(`6${ws}`) && hasTed(2) && hasTed(7);
            const valid38 = waitBase.length === 2 && ws !== 'z' && waitBase.includes(`4${ws}`) && waitBase.includes(`7${ws}`) && hasTed(3) && hasTed(8);
            if (!valid27 && !valid38) {
              err(`guess_wait aida_yon_ken causal mismatch: waits [${waitBase.join(',')}] must be inner 3-6 (with 2+7 tedashi) or 4-7 (with 3+8 tedashi)`);
            }
          }

          // 6. Chiitoi river (>= 3 Row-1 tedashi simples before honor Riichi + live honor or Dora terminal tanki)
          if (fam.includes('chiitoi') || /\bchiitoi(?:tsu)?\b/i.test(claimText)) {
            const row1TedSimples = tPond.slice(0, 6).filter((p) => {
              if (p.tsumogiri) return false;
              const bt = BASE_TILE(p.tile);
              const rk = rankOf(bt);
              return rk !== null && rk >= 2 && rk <= 8;
            }).length;
            const rTile = tPond.find((p) => p.is_riichi_tile);
            const rIsHonor = Boolean(rTile && suitOf(BASE_TILE(rTile.tile)) === 'z');
            const doraSet = new Set((bh.dora_tiles || []).map(BASE_TILE));
            const wb = waitBase[0];
            const isValidTanki = waitBase.length === 1 && wb && (
              suitOf(wb) === 'z' ||
              (doraSet.has(wb) && (rankOf(wb) === 1 || rankOf(wb) === 9))
            );
            if (row1TedSimples < 3 || !rIsHonor || !isValidTanki) {
              err(`guess_wait chiitoi causal mismatch: requires >= 3 Row-1 tedashi simples (got ${row1TedSimples}), honor Riichi tile (got ${rTile?.tile || 'none'}), and honor/Dora-terminal tanki wait (got [${waitBase.join(',')}])`);
            }
          }

          // 7. 3-Pon Toitoi (3 open Pons locking shanpon + >= 6 pond discards)
          if (fam.includes('toitoi') || /\btoitoi\b/i.test(claimText)) {
            const ponCount = tMelds.filter((m) => m.type === 'Pon').length;
            if (ponCount < 3 || waitBase.length !== 2 || tPond.length < 6) {
              err(`guess_wait toitoi causal mismatch: requires 3 open Pons (got ${ponCount}), 2-tile shanpon wait (got ${waitBase.length}), and >= 6 pond discards (got ${tPond.length})`);
            }
          }
          if (!gw.target_label || typeof gw.target_label !== 'string') err('guess_wait.target_label is required');
          if (!gw.wait_shape || typeof gw.wait_shape !== 'string') err('guess_wait.wait_shape is required');
          if (!targetSeat.riichi?.declared && /\briichi\b/i.test(`${gw.target_label || ''}\n${qSec.guided_focus?.tag || ''}`)) {
            err(`guess_wait claims "Riichi" in target_label/guided_focus.tag for non-Riichi seat "${gw.target_role}"`);
          }
        }
      }
    }
    if (!Array.isArray(qSec.options)) err('guess_wait question.options must be an array (use [])');
  } else if (!Array.isArray(qSec.options) || qSec.options.length < 2 || qSec.options.length > 6) {
    err(`question.options must have between 2 and 6 options (got ${Array.isArray(qSec.options) ? qSec.options.length : 'non-array'})`);
  } else {
    const recOpts = qSec.options.filter((o) => o.is_recommended);
    if (recOpts.length !== 1) err(`question.options must have exactly 1 recommended option, got ${recOpts.length}`);
    const letters = 'ABCDEF';
    const seenOptKeys = new Map();
    for (let oi = 0; oi < qSec.options.length; oi++) {
      const opt = qSec.options[oi];
      const expId = letters[oi];
      if (opt.id !== expId) {
        err(`Option #${oi + 1} has id "${opt.id}", expected sequential "${expId}"`);
      }
      if (opt.action === 'Dahai' || opt.action === 'Reach') {
        const optKey = `${opt.action}:${opt.tile}`;
        if (seenOptKeys.has(optKey)) {
          err(`Duplicate option (${opt.action} ${opt.tile}) on ${opt.id} (already used by ${seenOptKeys.get(optKey)})`);
        } else {
          seenOptKeys.set(optKey, opt.id);
        }
      }
      if (!VALID_TILES.has(opt.tile)) err(`Invalid tile "${opt.tile}" in option ${opt.id}`);
      if (opt.action && !VALID_ACTIONS.has(opt.action)) {
        err(`Invalid action "${opt.action}" in option ${opt.id} (allowed: ${[...VALID_ACTIONS].join(', ')})`);
      }
      if (isCallOffer) {
        if (opt.action === 'Chi' || opt.action === 'Pon' || opt.action === 'Pass') {
          if (opt.tile !== bh.offered_tile) {
            err(`call_offer option ${opt.id} (${opt.action}) must have opt.tile === board.header.offered_tile ("${bh.offered_tile}"), got "${opt.tile}"`);
          }
        }
        if (opt.action === 'Chi' || opt.action === 'Pon') {
          const pHandCall = seatByRole.player?.concealed_hand || [];
          if (!opt.discard_tile || !VALID_TILES.has(opt.discard_tile)) {
            err(`call_offer ${opt.action} option ${opt.id} requires a valid discard_tile code, got ${JSON.stringify(opt.discard_tile)}`);
          } else {
            const counts = {};
            for (const t of pHandCall) counts[t] = (counts[t] || 0) + 1;
            if (!counts[opt.discard_tile]) {
              err(`call_offer ${opt.action} option ${opt.id} discard_tile "${opt.discard_tile}" is not in Player's concealed_hand`);
            } else {
              const remCounts = { ...counts };
              remCounts[opt.discard_tile]--;
              if (opt.action === 'Pon') {
                const bOff = BASE_TILE(opt.tile);
                let avail = 0;
                for (const [k, v] of Object.entries(remCounts)) {
                  if (BASE_TILE(k) === bOff) avail += v;
                }
                if (avail < 2) {
                  err(`call_offer Pon option ${opt.id} cannot legally discard "${opt.discard_tile}" and still have 2 copies of "${opt.tile}" for Pon`);
                }
              } else {
                const bOff = BASE_TILE(opt.tile);
                const rank = parseInt(bOff[0], 10);
                const suit = bOff[1];
                const hasBase = (r) => {
                  if (r < 1 || r > 9) return false;
                  const k1 = `${r}${suit}`;
                  const k0 = r === 5 ? `0${suit}` : null;
                  return (remCounts[k1] || 0) + (k0 ? (remCounts[k0] || 0) : 0) > 0;
                };
                const okSeq = [[rank - 2, rank - 1], [rank - 1, rank + 1], [rank + 1, rank + 2]].some(([a, b]) => hasBase(a) && hasBase(b));
                if (!okSeq) {
                  err(`call_offer Chi option ${opt.id} cannot legally discard "${opt.discard_tile}" and still complete a Chi on "${opt.tile}"`);
                }
              }

              // Post-call shanten vs "tenpai" / "1-shanten" title/subtitle check
              const dIdx = pHandCall.indexOf(opt.discard_tile);
              if (dIdx >= 0) {
                const afterDisc = pHandCall.slice(0, dIdx).concat(pHandCall.slice(dIdx + 1));
                const pMeldCall = (seatByRole.player?.melds || []).length;
                const bOffCall = BASE_TILE(opt.tile);
                const callCompletions = [];
                if (opt.action === 'Pon') {
                  const idxs = [];
                  afterDisc.forEach((t, i) => { if (BASE_TILE(t) === bOffCall) idxs.push(i); });
                  if (idxs.length >= 2) callCompletions.push({ i1: idxs[0], i2: idxs[1] });
                } else {
                  const cRank = parseInt(bOffCall[0], 10);
                  const cSuit = bOffCall[1];
                  for (const [a, b] of [[cRank - 2, cRank - 1], [cRank - 1, cRank + 1], [cRank + 1, cRank + 2]]) {
                    if (a < 1 || b > 9) continue;
                    const i1 = afterDisc.findIndex((t) => BASE_TILE(t) === `${a}${cSuit}`);
                    const i2 = afterDisc.findIndex((t) => BASE_TILE(t) === `${b}${cSuit}`);
                    if (i1 >= 0 && i2 >= 0) callCompletions.push({ i1, i2, a, b });
                  }
                }
                const optCopyRaw = `${opt.title || ''} ${opt.subtitle || ''}`;
                let targetCompletions = callCompletions;
                if (opt.action === 'Chi' && callCompletions.length > 1) {
                  const xyMatches = [...optCopyRaw.matchAll(/(?:\(|with\s+)([1-9])[mps]?\s*[-–]?\s*([1-9])[mps]?(?:\s*,|\s*\))/gi)];
                  for (const xm of xyMatches) {
                    const x = Number(xm[1]);
                    const y = Number(xm[2]);
                    const matched = callCompletions.filter((c) => (c.a === x && c.b === y) || (c.a === y && c.b === x));
                    if (matched.length > 0) {
                      targetCompletions = matched;
                      break;
                    }
                  }
                }
                if (targetCompletions.length > 0) {
                  const postCallShs = targetCompletions.map((c) => {
                    const rem = afterDisc.filter((_, idx) => idx !== c.i1 && idx !== c.i2);
                    return calcShanten(rem, pMeldCall + 1);
                  });
                  const scrubbedCallCopy = optCopyRaw.replace(/\b(?:instead\s+of|no|not|breaks?|out\s+of|drops?|loses?|forfeits?|misses?|rather\s+than|away\s+from|short\s+of)\s+(?:immediate\s+)?tenpai\b/gi, '');
                  const claimsTenpai = /\btenpai\b/i.test(scrubbedCallCopy);
                  const claims1Shanten = /\b1[-\s]?shanten\b/i.test(scrubbedCallCopy);
                  if (claimsTenpai && !postCallShs.includes(0)) {
                    err(`call_offer ${opt.action} option ${opt.id} (discard_tile="${opt.discard_tile}") claims "tenpai" in title/subtitle, but post-call shanten is [${postCallShs.join(',')}]`);
                  } else if (claims1Shanten && !claimsTenpai && !postCallShs.includes(1)) {
                    err(`call_offer ${opt.action} option ${opt.id} (discard_tile="${opt.discard_tile}") claims "1-shanten" in title/subtitle, but post-call shanten is [${postCallShs.join(',')}]`);
                  }
                }
              }
            }
          }
        }
        if (opt.action === 'Chi') {
          const pSeatIdx = seatByRole.player?.seat;
          if (typeof pSeatIdx === 'number' && bh.offered_by_seat !== (pSeatIdx + 3) % 4) {
            err(`call_offer Chi option ${opt.id} is only legal from kamicha (seat ${(pSeatIdx + 3) % 4}), got offered_by_seat=${bh.offered_by_seat}`);
          }
        }
      }
    }
    if (recOpts.length === 1 && q.reveal?.verdict_headline) {
      const recId = recOpts[0].id;
      const vhRe = new RegExp(`^${recId}(?:[:\\s\\/\\)]|$)`);
      if (!vhRe.test(String(q.reveal.verdict_headline).trim())) {
        err(`reveal.verdict_headline ("${q.reveal.verdict_headline}") must start with recommended option letter "${recId}"`);
      }
      if (recOpts[0].action === 'Reach' && !/\briichi\b/i.test(q.reveal?.verdict_headline || '')) {
        err(`reveal.verdict_headline ("${q.reveal.verdict_headline}") must include "Riichi" when recommended option ${recId} has action="Reach"`);
      }
    }

    // Deterministic board-derived post_discard_shanten helper
    const pSeatForSh = seatByRole.player;
    const pHandForSh = pSeatForSh?.concealed_hand || [];
    const pMeldCountForSh = (pSeatForSh?.melds || []).length;
    const postDiscardShanten = (tile) => {
      let idx = pHandForSh.indexOf(tile);
      if (idx < 0) idx = pHandForSh.findIndex((t) => BASE_TILE(t) === BASE_TILE(tile));
      if (idx < 0) return null;
      const rem = pHandForSh.slice(0, idx).concat(pHandForSh.slice(idx + 1));
      return calcShanten(rem, pMeldCountForSh);
    };

    // (c) Reach-question DAMA vs FOLD badge consistency check (computed directly from board)
    const hasReachOpt = qSec.options.some((o) => o.action === 'Reach');
    if (hasReachOpt) {
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai') continue;
        const postSh = postDiscardShanten(opt.tile);
        const titleStr = String(opt.title || '');
        const subStr = String(opt.subtitle || '');
        const saysDama = /\bstay\s+dama\b|\bdama\b/i.test(titleStr);
        const saysFold = /^\s*fold\b/i.test(titleStr) || /\bbreak\s+tenpai\b|\babandon\b/i.test(`${titleStr} ${subStr}`);
        if (saysDama && saysFold) {
          err(`Option ${opt.id} ("${titleStr}") mixes DAMA and FOLD wording on a Reach question`);
        }
        if (typeof postSh === 'number') {
          if (saysDama && postSh > 0) {
            err(`Option ${opt.id} ("${titleStr}") claims DAMA but post_discard_shanten=${postSh} (> 0)`);
          }
          if (saysFold && postSh === 0) {
            err(`Option ${opt.id} ("${titleStr}") claims FOLD/break tenpai but post_discard_shanten=0`);
          }
        }
      }
    }

    // (p) Deck-wide Dominated Red-5 (0m/0p/0s) Discard Ban: never cut red 5 when holding regular 5 of same suit
    const regular5ForAka = { '0m': '5m', '0p': '5p', '0s': '5s', '5mr': '5m', '5pr': '5p', '5sr': '5s' };
    for (const opt of qSec.options) {
      if ((opt.action === 'Dahai' || opt.action === 'Reach') && regular5ForAka[opt.tile]) {
        const reg5 = regular5ForAka[opt.tile];
        if (pHandForSh.includes(reg5)) {
          err(`Check (p) Dominated Red-5 Cut: Option ${opt.id} (${opt.action} ${opt.tile}) cuts red 5 while Player holds regular ${reg5} in concealed_hand`);
        }
      }
      if (isCallOffer && (opt.action === 'Chi' || opt.action === 'Pon') && opt.discard_tile && regular5ForAka[opt.discard_tile]) {
        const reg5 = regular5ForAka[opt.discard_tile];
        if (pHandForSh.includes(reg5)) {
          err(`Check (p) Dominated Red-5 Call Discard: Option ${opt.id} (${opt.action} discard ${opt.discard_tile}) cuts red 5 while Player holds regular ${reg5} in concealed_hand`);
        }
      }
    }

    // (q) Ukeire Sacrifices Genuine Trade-Off & Motive Integrity Guard
    if (resolveQuestionSection(q) === 'Ukeire Sacrifices') {
      const recOpt = qSec.options.find((o) => o.is_recommended);
      const trapOpt = qSec.options.find((o) => o.is_trap);
      const fam = String(q.meta?.stat_family || '');
      const activeRiichiCnt = seats.filter((s) => !s.is_player && s.riichi?.declared).length;
      if (pMeldCountForSh !== 0) {
        err(`Check (q) Ukeire Sacrifices must be strictly closed-hand (menzen), got ${pMeldCountForSh} open meld(s)`);
      }
      if (activeRiichiCnt > 0) {
        err(`Check (q) Ukeire Sacrifices must have 0 opponent Riichis, got ${activeRiichiCnt}`);
      }
      if (recOpt && trapOpt && pMeldCountForSh === 0) {
        const vis34 = new Int32Array(34);
        const addVis = (t) => { const idx = CODE_TO_IDX.get(BASE_TILE(t)); if (idx !== undefined) vis34[idx]++; };
        for (const d of bh.dora_indicators || []) addVis(d);
        for (const s of seats) {
          for (const pd of s.pond || []) if (pd.called_by === null || pd.called_by === undefined) addVis(pd.tile);
          for (const m of s.melds || []) for (const mt of m.tiles || []) addVis(mt);
        }
        const hand34 = new Int32Array(34);
        for (const t of pHandForSh) {
          const idx = CODE_TO_IDX.get(BASE_TILE(t));
          if (idx !== undefined) { hand34[idx]++; vis34[idx]++; }
        }
        const canMeldsStd = (c, i) => {
          while (i < 34 && c[i] === 0) i++;
          if (i === 34) return true;
          if (c[i] >= 3) { c[i] -= 3; if (canMeldsStd(c, i)) { c[i] += 3; return true; } c[i] += 3; }
          if (i < 27 && i % 9 <= 6 && c[i + 1] > 0 && c[i + 2] > 0) {
            c[i]--; c[i + 1]--; c[i + 2]--;
            if (canMeldsStd(c, i)) { c[i]++; c[i + 1]++; c[i + 2]++; return true; }
            c[i]++; c[i + 1]++; c[i + 2]++;
          }
          return false;
        };
        const isStdWin = (c) => {
          for (let p = 0; p < 34; p++) {
            if (c[p] < 2) continue;
            c[p] -= 2;
            if (canMeldsStd(c, 0)) { c[p] += 2; return true; }
            c[p] += 2;
          }
          return false;
        };
        const isChiiWin = (c) => {
          let pairs = 0;
          for (let i = 0; i < 34; i++) if (c[i] === 2) pairs++;
          return pairs === 7;
        };
        const canSeqOnly = (c, i, winIdx, gotRyanmen) => {
          while (i < 34 && c[i] === 0) i++;
          if (i === 34) return gotRyanmen;
          if (i >= 27 || i % 9 > 6 || c[i + 1] <= 0 || c[i + 2] <= 0) return false;
          c[i]--; c[i + 1]--; c[i + 2]--;
          const pos = i % 9;
          const ryanHit = gotRyanmen || (winIdx === i && pos <= 5) || (winIdx === i + 2 && pos >= 1);
          const ok = canSeqOnly(c, i, winIdx, ryanHit);
          c[i]++; c[i + 1]++; c[i + 2]++;
          return ok;
        };
        const windMap = { E: 27, S: 28, W: 29, N: 30 };
        const rwIdx = windMap[bh.round_wind] ?? 27;
        const swIdx = windMap[pSeatForSh?.wind] ?? 27;
        const isPinfuWin = (c, winIdx) => {
          for (let p = 0; p < 34; p++) {
            if (c[p] < 2) continue;
            if (p >= 31 || p === rwIdx || p === swIdx) continue;
            c[p] -= 2;
            if (canSeqOnly(c, 0, winIdx, false)) { c[p] += 2; return true; }
            c[p] += 2;
          }
          return false;
        };
        const isSanshokuWin = (c) => {
          const tryM = (a, i, seqs, tris) => {
            while (i < 34 && a[i] === 0) i++;
            if (i === 34) {
              for (let r = 0; r <= 6; r++) if (seqs.has(r) && seqs.has(9 + r) && seqs.has(18 + r)) return true;
              for (let r = 0; r <= 8; r++) if (tris.has(r) && tris.has(9 + r) && tris.has(18 + r)) return true;
              return false;
            }
            if (a[i] >= 3) {
              a[i] -= 3; const had = tris.has(i); tris.add(i);
              const ok = tryM(a, i, seqs, tris);
              if (!had) tris.delete(i); a[i] += 3;
              if (ok) return true;
            }
            if (i < 27 && i % 9 <= 6 && a[i + 1] > 0 && a[i + 2] > 0) {
              a[i]--; a[i + 1]--; a[i + 2]--; const had = seqs.has(i); seqs.add(i);
              const ok = tryM(a, i, seqs, tris);
              if (!had) seqs.delete(i); a[i]++; a[i + 1]++; a[i + 2]++;
              if (ok) return true;
            }
            return false;
          };
          for (let p = 0; p < 34; p++) {
            if (c[p] < 2) continue;
            c[p] -= 2;
            const ok = tryM(c, 0, new Set(), new Set());
            c[p] += 2;
            if (ok) return true;
          }
          return false;
        };
        const isTanyaoWin = (c) => {
          for (let i = 0; i < 34; i++) {
            if (c[i] > 0 && (i >= 27 || i % 9 === 0 || i % 9 === 8)) return false;
          }
          return true;
        };
        const hasYakuhaiWin = (c) => {
          for (const yi of [31, 32, 33, rwIdx, swIdx]) {
            if (c[yi] >= 3) return true;
          }
          return false;
        };
        const doraBaseSetQ = new Set((bh.dora_tiles || []).map(BASE_TILE));
        const eval1shTrade = (cutTile) => {
          const cutBt = BASE_TILE(cutTile);
          const ci = CODE_TO_IDX.get(cutBt);
          const c = Int32Array.from(hand34);
          c[ci]--;
          let isolated = hand34[ci] === 1;
          if (isolated && ci < 27) {
            const pos = ci % 9;
            const sb = ci - pos;
            for (let d = -2; d <= 2; d++) {
              if (d !== 0 && pos + d >= 0 && pos + d <= 8 && hand34[sb + pos + d] > 0) { isolated = false; break; }
            }
          }
          let doraCnt = 0;
          let removed = false;
          for (const t of pHandForSh) {
            if (!removed && t === cutTile) { removed = true; continue; }
            if (AKA_KEY(t)) doraCnt++;
            for (const dt of bh.dora_tiles || []) if (BASE_TILE(t) === BASE_TILE(dt)) doraCnt++;
          }
          const isDora = Boolean(AKA_KEY(cutTile) || doraBaseSetQ.has(cutBt));
          const isGuestWind = ci >= 27 && ci <= 30 && ci !== rwIdx && ci !== swIdx;
          let uk = 0, multiUk = 0, goodLiveUk = 0, pinfuUk = 0, sanshokuUk = 0, tanyaoUk = 0, yakuhaiUk = 0;
          for (let i = 0; i < 34; i++) {
            const rem = 4 - vis34[i];
            if (rem <= 0) continue;
            c[i]++;
            let bestW = 0, bestLive = 0, hasPinfu = false, hasSan = false, hasTan = false, hasYak = false;
            for (let d = 0; d < 34; d++) {
              if (c[d] <= 0) continue;
              c[d]--;
              let ws = 0, liveW = 0, pf = false, san = false, tan = false, yak = false;
              for (let w = 0; w < 34; w++) {
                if (c[w] >= 4) continue;
                c[w]++;
                if (isStdWin(c) || isChiiWin(c)) {
                  ws++;
                  liveW += Math.max(0, 4 - vis34[w] - (w === i ? 1 : 0));
                  if (!pf && isPinfuWin(c, w)) pf = true;
                  if (!san && isSanshokuWin(c)) san = true;
                  if (!tan && isTanyaoWin(c)) tan = true;
                  if (!yak && hasYakuhaiWin(c)) yak = true;
                }
                c[w]--;
              }
              c[d]++;
              if (ws > bestW || (ws === bestW && liveW > bestLive)) {
                bestW = ws; bestLive = liveW; hasPinfu = pf; hasSan = san; hasTan = tan; hasYak = yak;
              }
            }
            if (bestW > 0) {
              uk += rem;
              if (bestW >= 2) multiUk += rem;
              if (bestLive >= 5) goodLiveUk += rem;
              if (hasPinfu) pinfuUk += rem;
              if (hasSan) sanshokuUk += rem;
              if (hasTan) tanyaoUk += rem;
              if (hasYak) yakuhaiUk += rem;
            }
            c[i]--;
          }
          return { tile: cutTile, uk, multiUk, goodLiveUk, pinfuUk, sanshokuUk, tanyaoUk, yakuhaiUk, doraCnt, isolated, isDora, isGuestWind };
        };

        const rT = eval1shTrade(recOpt.tile);
        const tT = eval1shTrade(trapOpt.tile);
        if (tT.uk - rT.uk < 4) {
          err(`Check (q) Ukeire Sacrifices requires >= 4 live ukeire sacrificed vs trap (${trapOpt.tile}=${tT.uk} vs ${recOpt.tile}=${rT.uk})`);
        }
        if (rT.isolated && !rT.isDora && !tT.isolated && rT.multiUk >= tT.multiUk && rT.doraCnt >= tT.doraCnt) {
          err(`Check (q) Fake Isolated-vs-Connected Trade-Off: recommended isolated cut ${rT.tile} already beats/ties connected trap ${tT.tile} on multi-wait ukeire (${rT.multiUk} >= ${tT.multiUk}) and Dora (${rT.doraCnt} >= ${tT.doraCnt})`);
        }
        if (fam.startsWith('su_dora_') || fam === 'su_aka5_retention') {
          if (rT.isDora || rT.doraCnt < tT.doraCnt) {
            err(`Check (q) Dora-retention family "${fam}" recommended cut ${rT.tile} discards Dora or reduces Dora (${rT.doraCnt} < ${tT.doraCnt})`);
          }
          if (tT.isDora && rT.multiUk > tT.multiUk && rT.goodLiveUk > tT.goodLiveUk) {
            err(`Check (q) Zero-Tension Dora Trap: recommended ${rT.tile} already beats Dora-cutting trap ${tT.tile} on both multi-wait (${rT.multiUk} > ${tT.multiUk}) and good-wait (${rT.goodLiveUk} > ${tT.goodLiveUk}) ukeire`);
          }
        }
        if (fam.startsWith('su_pinfu_') && rT.pinfuUk === 0) {
          err(`Check (q) Pinfu family "${fam}" recommended cut ${rT.tile} has 0 Pinfu draws`);
        }
        const optExactTiles = new Set((qSec.options || []).map((o) => o.tile));
        for (const uCut of new Set(pHandForSh)) {
          if (optExactTiles.has(uCut)) continue;
          const uT = eval1shTrade(uCut);
          if (uT.uk === 0) continue;
          const keepsOrBeats = uT.uk >= rT.uk
            && uT.multiUk >= rT.multiUk
            && uT.goodLiveUk >= rT.goodLiveUk
            && uT.doraCnt >= rT.doraCnt
            && uT.pinfuUk >= rT.pinfuUk
            && uT.sanshokuUk >= rT.sanshokuUk
            && uT.tanyaoUk >= rT.tanyaoUk
            && uT.yakuhaiUk >= rT.yakuhaiUk;
          const strictlyBetter = uT.uk > rT.uk
            || uT.multiUk > rT.multiUk
            || uT.goodLiveUk > rT.goodLiveUk
            || uT.doraCnt > rT.doraCnt
            || uT.pinfuUk > rT.pinfuUk
            || uT.sanshokuUk > rT.sanshokuUk
            || uT.tanyaoUk > rT.tanyaoUk
            || (uT.isGuestWind && !rT.isGuestWind && !uT.isDora);
          if (keepsOrBeats && strictlyBetter) {
            err(`Check (q) Unlisted Dominator in Ukeire Sacrifices: unlisted cut ${uCut} (uk=${uT.uk}, multi=${uT.multiUk}, dora=${uT.doraCnt}, san=${uT.sanshokuUk}, tan=${uT.tanyaoUk}) dominates/ties recommended ${recOpt.tile} (uk=${rT.uk}, multi=${rT.multiUk}, dora=${rT.doraCnt}, san=${rT.sanshokuUk}, tan=${rT.tanyaoUk})`);
            break;
          }
        }
      }
    }
  }

  // (a), (b), (d), (f), (g) Live board defense-claim, genbutsu, musuji & fold-completeness checks
  if (!isGuessWait) {
    const pSeat = seatByRole.player;
    const riichiSeats = seats.filter((s) => !s.is_player && s.riichi?.declared);
    const openSeats = seats.filter((s) => !s.is_player && !s.riichi?.declared && (s.melds || []).length > 0);
    const pHand = pSeat?.concealed_hand || [];
    const pMeldCount = (pSeat?.melds || []).length;
    const handBase = [...new Set(pHand.map(BASE_TILE))];
    const HONORS = new Set(['E', 'S', 'W', 'N', 'P', 'F', 'C']);
    const dealerSeat = bh.dealer_seat;
    const seatOrder = (sIdx) => (sIdx - dealerSeat + 4) % 4;

    const postDiscardShanten = (tile) => {
      let idx = pHand.indexOf(tile);
      if (idx < 0) idx = pHand.findIndex((t) => BASE_TILE(t) === BASE_TILE(tile));
      if (idx < 0) return 99;
      return calcShanten(pHand.slice(0, idx).concat(pHand.slice(idx + 1)), pMeldCount);
    };
    let playerCurShanten = 99;
    if (isCallOffer) {
      playerCurShanten = calcShanten(pHand, pMeldCount);
    } else {
      for (let i = 0; i < pHand.length; i++) {
        const s = calcShanten(pHand.slice(0, i).concat(pHand.slice(i + 1)), pMeldCount);
        if (s < playerCurShanten) playerCurShanten = s;
      }
    }
    const rawHandShanten = calcShanten(pHand, pMeldCount);
    if (!isCallOffer && rawHandShanten < 0) {
      err(`Player hand is already winning (shanten=${rawHandShanten} < 0; missed Tsumo win)`);
    }

    // Fold-labeled Dahai options must strictly worsen shanten (True Fold vs Mawashi-Uchi q69 rule)
    if (!isCallOffer && Array.isArray(qSec.options)) {
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai') continue;
        const pSh = postDiscardShanten(opt.tile);
        const titleStr = String(opt.title || '');
        const subStr = String(opt.subtitle || '');
        const explicitFoldTitle = /^\s*fold\b|\bfold\s+(?:genbutsu|suji|kabe|[0-9][mps]|[ESWNPFC]|east|south|west|north|haku|hatsu|chun)\b|\bfull\s+betaori\b/i.test(titleStr)
          || /\btrue\s+fold\b|\bfull\s+betaori\b/i.test(subStr);
        if (explicitFoldTitle && pSh <= playerCurShanten) {
          err(`Option ${opt.id} ("${titleStr}") is labeled Fold/betaori but post_discard_shanten=${pSh} <= current_shanten=${playerCurShanten}`);
        }
      }
    }

    // Authoritative board-derived genByRole (always computed from board.seats[].pond + Riichi declaration turn & seat order)
    const genByRole = new Map();
    for (const r of riichiSeats) {
      const g = new Set((r.pond || []).map((p) => BASE_TILE(p.tile)));
      const rPondIdx = (r.pond || []).findIndex((p) => p.is_riichi_tile);
      const rDeclTurn = rPondIdx >= 0 ? r.pond[rPondIdx].turn : r.riichi?.turn;
      const rOrd = seatOrder(r.seat);
      for (const s of seats) {
        if (s.seat === r.seat) continue;
        const sOrd = seatOrder(s.seat);
        for (const p of s.pond || []) {
          if (typeof rDeclTurn === 'number' && typeof p.turn === 'number') {
            if (p.turn > rDeclTurn || (p.turn === rDeclTurn && sOrd > rOrd)) {
              g.add(BASE_TILE(p.tile));
            }
          }
        }
      }
      genByRole.set(r.role, g);
    }
    const openGenByRole = new Map();
    for (const o of openSeats) {
      openGenByRole.set(o.role, new Set((o.pond || []).map((p) => BASE_TILE(p.tile))));
    }
    const openSafeMask = (bt) => openSeats.filter((o) => openGenByRole.get(o.role).has(bt)).map((o) => o.role).sort().join(',');

    const isFullSujiVs = (bt, genSet) => {
      const m = /^([1-9])([mps])$/.exec(bt);
      if (!m) return false;
      const n = Number(m[1]);
      const suit = m[2];
      if (n === 1) return genSet.has(`4${suit}`);
      if (n === 2) return genSet.has(`5${suit}`);
      if (n === 3) return genSet.has(`6${suit}`);
      if (n === 4) return genSet.has(`1${suit}`) && genSet.has(`7${suit}`);
      if (n === 5) return genSet.has(`2${suit}`) && genSet.has(`8${suit}`);
      if (n === 6) return genSet.has(`3${suit}`) && genSet.has(`9${suit}`);
      if (n === 7) return genSet.has(`4${suit}`);
      if (n === 8) return genSet.has(`5${suit}`);
      if (n === 9) return genSet.has(`6${suit}`);
      return false;
    };
    const isHalfSujiVs = (bt, genSet) => {
      const m = /^([1-9])([mps])$/.exec(bt);
      if (!m) return false;
      const n = Number(m[1]);
      const suit = m[2];
      if (n === 4) return genSet.has(`1${suit}`) || genSet.has(`7${suit}`);
      if (n === 5) return genSet.has(`2${suit}`) || genSet.has(`8${suit}`);
      if (n === 6) return genSet.has(`3${suit}`) || genSet.has(`9${suit}`);
      return false;
    };

    const allGenInHand = riichiSeats.length > 0
      ? handBase.filter((t) => riichiSeats.every((r) => genByRole.get(r.role).has(t)))
      : [];
    const sujiInHand = riichiSeats.length > 0
      ? handBase.filter((t) => !allGenInHand.includes(t) && riichiSeats.every((r) => genByRole.get(r.role).has(t) || isFullSujiVs(t, genByRole.get(r.role))))
      : [];
    const honorsInHand = handBase.filter((t) => HONORS.has(t));
    const briefText = (qSec.brief || []).join(' ');

    // Visible tile counts & +-1 / +-2 ryanmen-blocking kabe/one-chance connectors
    const visCounts = new Map();
    const tableCounts = new Map();
    const addVis = (t, isHand = false) => {
      if (!VALID_TILES.has(t)) return;
      const b = BASE_TILE(t);
      visCounts.set(b, (visCounts.get(b) || 0) + 1);
      if (!isHand) tableCounts.set(b, (tableCounts.get(b) || 0) + 1);
    };
    for (const t of bh.dora_indicators || []) addVis(t, false);
    for (const t of pHand) addVis(t, true);
    for (const s of seats) {
      for (const m of s.melds || []) {
        for (const t of m.tiles || []) addVis(t, false);
      }
      for (const p of s.pond || []) {
        if (p.called_by === null || p.called_by === undefined) addVis(p.tile, false);
      }
    }
    const RYANMEN_KABE_SIDES = {
      1: { single: [2, 3] },
      2: { single: [3, 4] },
      3: { single: [4, 5] },
      4: { low: [2, 3], high: [5, 6], lowSuji: 1, highSuji: 7 },
      5: { low: [3, 4], high: [6, 7], lowSuji: 2, highSuji: 8 },
      6: { low: [4, 5], high: [7, 8], lowSuji: 3, highSuji: 9 },
      7: { single: [5, 6] },
      8: { single: [6, 7] },
      9: { single: [7, 8] },
    };
    const ryanmenConnectors = (bt) => {
      const m = /^([1-9])([mps])$/.exec(bt);
      if (!m) return [];
      const spec = RYANMEN_KABE_SIDES[Number(m[1])];
      const suit = m[2];
      const nums = spec.single ? spec.single : [...spec.low, ...spec.high];
      return nums.map((r) => `${r}${suit}`);
    };

    if (riichiSeats.length > 0 && /\b(?:zero|0|no)\s+(?:common\s+|double[-\s])?genbutsu\b/i.test(briefText)) {
      if (allGenInHand.length > 0) {
        err(`False "zero genbutsu" claim in question.brief: Player holds ALL_GENBUTSU tile(s) [${allGenInHand.join(', ')}]`);
      }
    }
    if (riichiSeats.length > 0 && /\b(?:zero|0|no)\s+(?:full\s+)?suji\b/i.test(briefText)) {
      if (sujiInHand.length > 0) {
        err(`False "zero suji" claim in question.brief: Player holds full suji tile(s) [${sujiInHand.join(', ')}]`);
      }
    }
    if (riichiSeats.length > 0) {
      const clauses = briefText.split(/[.;]+|,\s+(?=and\b)/i);
      for (const clause of clauses) {
        const claimsOneChance = /\b(?:zero|0|no)\s+(?:kabe(?:\s*(?:\/|or)\s*one[-\s]?chance)?|one[-\s]?chance(?:\s*(?:\/|or)\s*kabe)?)\b/i.test(clause)
          && /(?:one[-\s]?chance|1[-\s]?chance)/i.test(clause);
        const claimsFourOutKabe = /\b(?:zero|0|no)\s+(?:4[-\s]?out\s+(?:dead|kabe|tiles?)|kabe(?!\s*(?:\/|or)\s*one[-\s]?chance)|wall)\b/i.test(clause);
        if (!claimsOneChance && !claimsFourOutKabe) continue;

        const minVis = claimsOneChance ? 3 : 4;
        const nearMatch = clause.match(/\b(?:near|for|on)\s+([0-9][mps](?:\s*(?:,|or|and)\s*[0-9][mps])*)/i);
        const parenMatch = !nearMatch && clause.match(/([0-9][mps])\s*\([^)]*\b(?:zero|0|no)\s+(?:kabe|one[-\s]?chance|wall)/i);
        const scopedTiles = nearMatch
          ? [...new Set((nearMatch[1].match(/[0-9][mps]/g) || []).map(BASE_TILE))]
          : parenMatch
            ? [BASE_TILE(parenMatch[1])]
            : null;

        const isGlobalHandClaim = !scopedTiles && /\b(?:you|player)\s+hold\b|\bon\s+the\s+(?:entire\s+)?board\b/i.test(clause);
        if (!scopedTiles && !isGlobalHandClaim) continue;

        const targets = scopedTiles || handBase;
        const kabeHits = [];
        for (const bt of targets) {
          if (HONORS.has(bt)) continue;
          const hits = ryanmenConnectors(bt)
            .map((c) => ({ tile: c, vis: visCounts.get(c) || 0 }))
            .filter((x) => x.vis >= minVis);
          if (hits.length > 0) {
            kabeHits.push(`${bt}(${hits.map((x) => `${x.tile}=${x.vis}`).join(',')})`);
          }
        }
        if (kabeHits.length > 0) {
          err(`False "zero kabe/one-chance" claim in question.brief: Player hand has ${minVis}+-out neighbor(s) on [${kabeHits.join(', ')}]`);
          break;
        }
      }
    }
    const playerZeroHonorRe = /\b(?:player|you|holds?|holding|with)\b[^.]{0,90}\b(?:zero|0|no)\s+honors?\b/i;
    const oppPondHonorRe = /\b(?:row\s*1|pond|cut\s+from\s+hand|discards?)\b[^.]{0,80}\b(?:zero|0|no)\s+honors?\b/i;
    if (playerZeroHonorRe.test(briefText) && !oppPondHonorRe.test(briefText)) {
      if (honorsInHand.length > 0) {
        err(`False "zero honors" claim in question.brief: Player holds honor tile(s) [${honorsInHand.join(', ')}]`);
      }
    }

    // (b) Unmentioned ALL_GENBUTSU tile sitting in Player's hand on a pure-defense question
    const qSection = resolveQuestionSection(q);
    const doraSet = new Set((bh.dora_tiles || []).map(BASE_TILE));
    const handCounts = new Map();
    for (const t of pHand) {
      const b = BASE_TILE(t);
      handCounts.set(b, (handCounts.get(b) || 0) + 1);
    }
    const isPureDefense = /^DEFENSE\b/i.test(q.meta?.category || '') && !/PUSH|OFFENSE|OPEN|KEEP|TENPAI|1-SHANTEN/i.test(q.meta?.category || '');
    const optBaseTiles = new Set((qSec.options || []).map((o) => BASE_TILE(o.tile)));
    const tileMentionedInBrief = (bt) => {
      const aliases = { E: '(?:E|East)', S: '(?:S|South)', W: '(?:W|West)', N: '(?:N|North)', P: '(?:P|Haku|Wh|White)', F: '(?:F|Hatsu|Gr|Green)', C: '(?:C|Chun|Rd|Red)' };
      const pat = aliases[bt] || (bt === '5m' ? '(?:5m|0m)' : bt === '5p' ? '(?:5p|0p)' : bt === '5s' ? '(?:5s|0s)' : bt);
      return new RegExp(`\\b${pat}\\b`, 'i').test(briefText);
    };
    if (isPureDefense && riichiSeats.length > 0 && allGenInHand.length > 0 && playerCurShanten >= 2) {
      const unmentionedGen = allGenInHand.filter((t) => !optBaseTiles.has(t) && !tileMentionedInBrief(t));
      if (unmentionedGen.length > 0) {
        err(`Unmentioned ALL_GENBUTSU tile(s) [${unmentionedGen.join(', ')}] sitting in Player hand on pure-defense question`);
      }
    }

    // (d) Accurate "musuji" vs actual 1-chance (3 visible) / kabe (4 visible) connector lint (#251)
    for (const opt of qSec.options || []) {
      if (opt.action && opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
      const copy = `${opt.title || ''} ${opt.subtitle || ''}`;
      if (!/\bmusuji\b/i.test(copy)) continue;
      if (/\b(?:one[-\s]?chance|1[-\s]?chance|1c|kabe|wall|no[-\s]?chance|4[-\s]?out|dead)\b/i.test(copy)) continue;
      const bt = BASE_TILE(opt.tile);
      const hits = ryanmenConnectors(bt)
        .map((c) => ({ tile: c, vis: visCounts.get(c) || 0 }))
        .filter((x) => x.vis >= 3);
      if (hits.length > 0) {
        const desc = hits.map((x) => `${x.tile}=${x.vis} (${x.vis >= 4 ? 'kabe' : '1-chance'})`).join(', ');
        err(`Option ${opt.id} (${opt.tile}) labels tile "musuji" without noting connector 1-chance/kabe: ${desc}`);
      }
    }

    // Shared Unified Safety Tier Model, post-discard ukeire & open-caller safety helpers
    const postDiscardRem = (tile) => {
      let idx = pHand.indexOf(tile);
      if (idx < 0) idx = pHand.findIndex((t) => BASE_TILE(t) === BASE_TILE(tile));
      if (idx < 0) return null;
      return pHand.slice(0, idx).concat(pHand.slice(idx + 1));
    };
    const getWaits = (concealedRaw, openMeldCount) => {
      const counts = new Int32Array(34);
      for (const raw of concealedRaw) {
        const idx = CODE_TO_IDX.get(BASE_TILE(raw));
        if (idx === undefined) return [];
        counts[idx]++;
      }
      const waits = [];
      for (let i = 0; i < 34; i++) {
        if (counts[i] >= 4) continue;
        counts[i]++;
        const sh = Math.min(
          calcStandardShanten(counts, openMeldCount),
          calcChiitoiShanten(counts, openMeldCount),
          calcKokushiShanten(counts, openMeldCount),
        );
        if (sh === -1) waits.push(CANONICAL_34[i]);
        counts[i]--;
      }
      return waits;
    };
    const getDiscInfo = (rawTile) => {
      const rem = postDiscardRem(rawTile);
      if (!rem) return { sh: 99, ukeire: 0, waits: [], waitsKey: '' };
      const counts = new Int32Array(34);
      for (const t of rem) {
        const ci = CODE_TO_IDX.get(BASE_TILE(t));
        if (ci === undefined) return { sh: 99, ukeire: 0, waits: [], waitsKey: '' };
        counts[ci]++;
      }
      const sh = Math.min(
        calcStandardShanten(counts, pMeldCount),
        calcChiitoiShanten(counts, pMeldCount),
        calcKokushiShanten(counts, pMeldCount),
      );
      const waits = [];
      let ukeire = 0;
      for (let i = 0; i < 34; i++) {
        if (counts[i] >= 4) continue;
        counts[i]++;
        const nextSh = Math.min(
          calcStandardShanten(counts, pMeldCount),
          calcChiitoiShanten(counts, pMeldCount),
          calcKokushiShanten(counts, pMeldCount),
        );
        counts[i]--;
        if (nextSh < sh) {
          const live = Math.max(0, 4 - (visCounts.get(CANONICAL_34[i]) || 0));
          waits.push(CANONICAL_34[i]);
          ukeire += live;
        }
      }
      return { sh, ukeire, waits, waitsKey: waits.join(',') };
    };
    const openSafeRoles = (tile) => {
      const bt = BASE_TILE(tile);
      return new Set(openSeats.filter((o) => openGenByRole.get(o.role).has(bt)).map((o) => o.role));
    };
    const isSuperset = (setA, setB) => {
      for (const x of setB) {
        if (!setA.has(x)) return false;
      }
      return true;
    };
    const classifySafetyVsRiichi = (bt, genSet) => {
      if (genSet.has(bt)) return { tier: 0, label: 'GENBUTSU' };
      const isDora = doraSet.has(bt);
      const hCnt = handCounts.get(bt) || 0;
      if (HONORS.has(bt)) {
        const vis = visCounts.get(bt) || 0;
        const tVis = tableCounts.get(bt) || 0;
        if (vis >= 4) return { tier: 0.5, label: 'HONOR_4OUT' };
        if (vis === 3) return { tier: isDora ? 3.5 : 1, label: 'HONOR_3OUT' };
        if (tVis >= 1 && vis >= 2) return { tier: isDora ? 7.5 : 6.5, label: 'HONOR_1GIRE' };
        if (tVis === 0 && hCnt >= 2) return { tier: isDora ? 9.5 : 8.5, label: 'HONOR_0GIRE_PAIR' };
        return { tier: 9, label: 'HONOR_SHONPAI' };
      }
      const m = /^([1-9])([mps])$/.exec(bt);
      if (!m) return { tier: 14, label: 'UNKNOWN' };
      const r = Number(m[1]);
      const suit = m[2];
      const visR = (rr) => (rr >= 1 && rr <= 9 ? (visCounts.get(`${rr}${suit}`) || 0) : 0);
      const genR = (rr) => (rr >= 1 && rr <= 9 ? genSet.has(`${rr}${suit}`) : false);
      const spec = RYANMEN_KABE_SIDES[r];
      if (r === 1 || r === 9) {
        const sujiR = r === 1 ? 4 : 6;
        if (genR(sujiR)) return { tier: 2, label: 'SUJI_19' };
        if (spec.single.some((c) => visR(c) >= 4)) return { tier: 5, label: 'KABE_OUTER' };
        if (spec.single.some((c) => visR(c) === 3)) return { tier: 10, label: '1C_OUTER' };
        return { tier: 11 + (isDora ? 0.5 : 0), label: 'RAW_MUSUJI_19' };
      }
      if (r === 2 || r === 8) {
        if (genR(5)) return { tier: 4, label: 'SUJI_28' };
        if (spec.single.some((c) => visR(c) >= 4)) return { tier: 5, label: 'KABE_OUTER' };
        if (spec.single.some((c) => visR(c) === 3)) return { tier: 10, label: '1C_OUTER' };
        return { tier: 12 + (isDora ? 0.5 : 0), label: 'RAW_MUSUJI_28' };
      }
      if (r === 3 || r === 7) {
        const sujiR = r === 3 ? 6 : 4;
        if (spec.single.some((c) => visR(c) >= 4)) return { tier: 5.5, label: 'KABE_37' };
        if (genR(sujiR)) return { tier: 6, label: 'SUJI_37' };
        if (spec.single.some((c) => visR(c) === 3)) return { tier: 10, label: '1C_OUTER' };
        return { tier: 13 + (isDora ? 0.5 : 0), label: 'RAW_MUSUJI_37' };
      }
      const lowSuji = genR(spec.lowSuji);
      const highSuji = genR(spec.highSuji);
      const lowKabe = spec.low.some((c) => visR(c) >= 4);
      const highKabe = spec.high.some((c) => visR(c) >= 4);
      const lowBlocked = lowSuji || lowKabe;
      const highBlocked = highSuji || highKabe;
      if (lowSuji && highSuji) return { tier: 3, label: 'NAKASUJI_456' };
      if (lowBlocked && highBlocked) {
        if (hCnt >= 3) return { tier: 3.5, label: 'FULL_BLOCK_3INHAND' };
        return { tier: 8, label: 'FULL_BLOCK_456' };
      }
      if (lowBlocked || highBlocked) return { tier: 10, label: 'HALF_BLOCK' };
      return { tier: 14 + (isDora ? 0.5 : 0), label: 'RAW_MUSUJI_456' };
    };
    const evalTileSafety = (rawTile) => {
      const bt = BASE_TILE(rawTile);
      const openRoles = openSafeRoles(bt);
      if (riichiSeats.length === 0) {
        return {
          bt,
          worstTier: 0,
          per: [],
          labels: ['NO_RIICHI'],
          isRawMusuji: false,
          isAllGen: true,
          isFullSujiOrGen: true,
          openRoles,
        };
      }
      const per = riichiSeats.map((r) => classifySafetyVsRiichi(bt, genByRole.get(r.role)));
      const worstTier = Math.max(...per.map((p) => p.tier)) + (/^0[mps]$/.test(rawTile) ? 0.4 : 0);
      const isRawMusuji = per.some((p) => p.tier >= 11);
      const isAllGen = per.every((p) => p.tier === 0);
      const isFullSujiOrGen = per.every((p) => p.tier === 0 || p.label === 'SUJI_19' || p.label === 'SUJI_28' || p.label === 'SUJI_37' || p.label === 'NAKASUJI_456');
      return {
        bt,
        worstTier,
        per,
        labels: per.map((p) => p.label),
        isRawMusuji,
        isAllGen,
        isFullSujiOrGen,
        openRoles,
      };
    };
    const handEvalList = [...new Set(pHand)].map((t) => {
      const saf = evalTileSafety(t);
      const disc = getDiscInfo(t);
      return {
        tile: t,
        hCnt: handCounts.get(saf.bt) || 0,
        vis: visCounts.get(saf.bt) || 0,
        tVis: tableCounts.get(saf.bt) || 0,
        ...saf,
        ...disc,
      };
    });
    const unlistedByBase = new Map();
    for (const item of handEvalList) {
      if (optBaseTiles.has(item.bt)) continue;
      const prev = unlistedByBase.get(item.bt);
      if (!prev || item.worstTier < prev.worstTier) {
        unlistedByBase.set(item.bt, item);
      }
    }
    const unlistedHandEvals = [...unlistedByBase.values()];

    // 4-visible / 0-unseen dead-tile guard & Per-Wait Ron Yaku Parity (kata-agari & 0-Ron-yaku Dahai/Dama)
    const isKokushiDeadTilePossible = (bt) => {
      if (!ORPHAN_SET_CODES.has(bt)) return false;
      const deadOtherOrphan = [...ORPHAN_SET_CODES].some((o) => o !== bt && (visCounts.get(o) || 0) >= 4);
      if (deadOtherOrphan) return false;
      const closedThreats = riichiSeats.length > 0
        ? riichiSeats.filter((r) => (r.melds || []).length === 0 && !genByRole.get(r.role).has(bt))
        : seats.filter((s) => !s.is_player && (s.melds || []).length === 0 && !(s.pond || []).some((p) => BASE_TILE(p.tile) === bt));
      return closedThreats.length > 0;
    };

    if (!isCallOffer && Array.isArray(qSec.options)) {
      const deadTileRiskRe = /\b(?:risky|deals?\s+in(?:to)?|not\s+safe|unsafe|leaves?\s+houtei\s+live|deals?\s+houtei\s+into|not\s+genbutsu)\b/i;
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
        const optBt = BASE_TILE(opt.tile);
        const vis4 = (visCounts.get(optBt) || 0) >= 4;
        const optCopy = `${opt.title || ''} ${opt.subtitle || ''}`;
        if (vis4 && !isKokushiDeadTilePossible(optBt) && deadTileRiskRe.test(optCopy)) {
          err(`4-visible (0-unseen) option ${opt.id} (${opt.tile}) is falsely labeled risky/unsafe/not genbutsu ("${optCopy.slice(0, 90)}")`);
        }
        if (opt.action === 'Dahai') {
          const dInfo = getDiscInfo(opt.tile);
          const rem = postDiscardRem(opt.tile);
          if (dInfo.sh === 0 && dInfo.waits.length > 0 && rem) {
            const legalWaits = dInfo.waits.filter((w) => hasRonYaku(rem, pSeat?.melds || [], w, bh.round_wind, pSeat?.wind));
            const deadWaits = dInfo.waits.filter((w) => !legalWaits.includes(w));
            const totalLiveOuts = dInfo.waits.reduce((acc, w) => acc + Math.max(0, 4 - (visCounts.get(w) || 0)), 0);
            const legalLiveOuts = legalWaits.reduce((acc, w) => acc + Math.max(0, 4 - (visCounts.get(w) || 0)), 0);
            const hasTsumoDisclosure = /\b(?:tsumo[-\s]*only|no\s+ron\s+yaku|0\s+ron\s+yaku|yaku[-\s]*less|keiten|\d[\d,]*(?:-all|\/\d[\d,]*)\s*tsumo)\b|(?<!non[-\s])\bfuriten\b/i.test(optCopy);
            if (legalWaits.length === 0 && !hasTsumoDisclosure) {
              const claimsRonVal = /\b[1-9],?\d{3}\b/.test(optCopy) || /\bnon-furiten\b/i.test(optCopy) || (/\b(?:push|dama|stay\s+dama)\b/i.test(optCopy) && /\b\d+\s+live\s+outs?\b/i.test(optCopy)) || (opt.is_recommended && !/\bfold\b/i.test(optCopy));
              if (claimsRonVal) {
                err(`0-Ron-yaku Dahai option ${opt.id} (${opt.tile}, waits=[${dInfo.waits.join(',')}]) claims value/push without Tsumo-only / no-Ron-yaku disclosure ("${optCopy.slice(0, 90)}")`);
              }
            } else if (dInfo.waits.length >= 2 && legalWaits.length > 0 && legalWaits.length < dInfo.waits.length) {
              const liveOutM = /\b(\d+)\s+live\s+outs?\b/i.exec(optCopy);
              const mentionsKata = /\b(?:kata[-\s]?agari|no\s+(?:ron\s+)?yaku|tsumo[-\s]?only\s+on)\b/i.test(optCopy);
              if (liveOutM && Number(liveOutM[1]) === totalLiveOuts && Number(liveOutM[1]) !== legalLiveOuts && !mentionsKata) {
                err(`Kata-agari live-out parity mismatch on Dahai ${opt.id} (${opt.tile}): waits [${dInfo.waits.join(',')}] include 0-Ron-yaku wait(s) [${deadWaits.join(',')}]; quoted ${liveOutM[1]} live outs instead of ${legalLiveOuts} Ron-legal outs`);
              }
            }
          }
        }
      }

      if ((riichiSeats.length > 0 || openSeats.length > 0) && qSec.options.length < 6) {
        const dahaiReachOpts = qSec.options.filter((o) => o.action === 'Dahai' || o.action === 'Reach');
        const nonZeroRiskOpts = dahaiReachOpts.filter((o) => {
          const obt = BASE_TILE(o.tile);
          return (visCounts.get(obt) || 0) < 4 && evalTileSafety(o.tile).worstTier > 1;
        });
        if (nonZeroRiskOpts.length > 0) {
          const maxOptSh = Math.max(...dahaiReachOpts.map((o) => postDiscardShanten(o.tile)));
          const deadUnlisted = unlistedHandEvals.find((u) => u.vis >= 4 && !isKokushiDeadTilePossible(u.bt) && u.sh <= maxOptSh);
          if (deadUnlisted) {
            err(`Omitted 4-visible (0-unseen) 0% safe tile ${deadUnlisted.tile} (post_discard_shanten=${deadUnlisted.sh}) while non-0% options are offered`);
          }
        }
      }
    }

    // Conservative suji / double-suji claim check & live-ukeire claim check on Dahai/Reach options
    if (!isCallOffer && Array.isArray(qSec.options)) {
      const threatGenSets = riichiSeats.length > 0
        ? riichiSeats.map((r) => genByRole.get(r.role))
        : openSeats.map((o) => openGenByRole.get(o.role));
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
        const optBt = BASE_TILE(opt.tile);
        const optCopy = `${opt.title || ''} ${opt.subtitle || ''}`;
        if (/^[1-9][mps]$/.test(optBt) && threatGenSets.length > 0) {
          const scrubbedSuji = optCopy
            .replace(/\b(?:half|non|mu|ura|riichi[-\s]?tile)[-\s]?suji\b/gi, '')
            .replace(/\bsuji\s+(?:trap|wait|risk|cut|read|break)\b/gi, '');
          const dblM = /\bdouble[-\s]?suji\s+([0-9][mps])\b/i.exec(scrubbedSuji);
          const sngM = !dblM && /\bsuji\s+([0-9][mps])\b/i.exec(scrubbedSuji);
          if (dblM || sngM) {
            const claimedBt = BASE_TILE((dblM || sngM)[1]);
            if (claimedBt === optBt) {
              const fullSujiCnt = threatGenSets.filter((gs) => isFullSujiVs(optBt, gs)).length;
              const fullSujiOrGenCnt = threatGenSets.filter((gs) => isFullSujiVs(optBt, gs) || gs.has(optBt)).length;
              if (dblM && (fullSujiCnt < 1 || fullSujiOrGenCnt < 2)) {
                err(`Option ${opt.id} (${opt.tile}) claims "double-suji ${dblM[1]}" but is only full suji vs ${fullSujiCnt} threat(s) and suji/genbutsu vs ${fullSujiOrGenCnt} threat(s)`);
              } else if (sngM && fullSujiCnt < 1) {
                err(`Option ${opt.id} (${opt.tile}) claims "suji ${sngM[1]}" but is not full suji vs any active Riichi/open threat`);
              }
            }
          }
        }
        const ukMatch = /\b(\d+)\s+live\s+ukeire\b/i.exec(optCopy);
        if (ukMatch) {
          const actualUkeire = getDiscInfo(opt.tile).ukeire;
          if (Number(ukMatch[1]) !== actualUkeire) {
            err(`Option ${opt.id} (${opt.tile}) claims "${ukMatch[0]}" in title/subtitle, but actual post-discard live ukeire is ${actualUkeire}`);
          }
        }
      }
    }

    // Ankan shanten-worsening check & Uncontested shanten-worsening Dahai filler guard
    const postAnkanShanten = (tile) => {
      const bt = BASE_TILE(tile);
      const rem = pHand.filter((t) => BASE_TILE(t) !== bt);
      if (pHand.length - rem.length !== 4) return 99;
      return calcShanten(rem, pMeldCount + 1);
    };
    const isUpgradeBreakFamily = /(?:yakuless|yaku_less|furiten|karaten|tenpai_break|upgrade)/i.test(q.meta?.stat_family || '');
    if (!isCallOffer && Array.isArray(qSec.options)) {
      for (const opt of qSec.options) {
        if (opt.action === 'Ankan') {
          const pAnkSh = postAnkanShanten(opt.tile);
          if (pAnkSh > playerCurShanten) {
            if (opt.is_recommended) {
              err(`Recommended Ankan ${opt.id} (${opt.tile}) worsens shanten (${playerCurShanten} -> ${pAnkSh})`);
            } else if (opt.is_trap !== true) {
              err(`Ankan ${opt.id} (${opt.tile}) worsens shanten (${playerCurShanten} -> ${pAnkSh}) without is_trap: true`);
            }
          }
        } else if (riichiSeats.length === 0 && openSeats.length === 0 && opt.action === 'Dahai') {
          const pSh = postDiscardShanten(opt.tile);
          if (pSh > playerCurShanten && !isUpgradeBreakFamily) {
            if (!opt.is_trap) {
              err(`Uncontested option ${opt.id} (${opt.tile}) worsens shanten (${playerCurShanten} -> ${pSh}) without is_trap: true or upgrade stat_family`);
            } else if (playerCurShanten === 0 && /\b(?:fold\s+early|break\s+tenpai|drop\s+dora)\b/i.test(opt.title || '')) {
              err(`Uncontested filler tenpai-break option ${opt.id} (${opt.tile}, "${opt.title}") on uncontested board`);
            }
          }
        }
      }
    }

    // (f) & (g) Musuji option discipline & good-fold / same-shanten completeness across all vs-Riichi sections (and open-threat boards)
    const recOpt = Array.isArray(qSec.options) ? qSec.options.find((o) => o.is_recommended) : null;
    const isFoldRecommended = Boolean(recOpt && recOpt.action === 'Dahai' && postDiscardShanten(recOpt.tile) > playerCurShanten);
    const isPushEndgameOrRd = qSection === 'Push/Fold Judgement' || qSection === 'Endgame & Placement' || qSection === 'Riichi vs Dama';
    const isPureReadingSec = qSection === 'Riichi Discard Reading' || qSection === 'Defense & Threat Reading';
    const hasActiveCheckFGScope = !isCallOffer && Array.isArray(qSec.options)
      && (riichiSeats.length > 0 || (openSeats.length > 0 && (isPureDefense || isFoldRecommended || isPushEndgameOrRd || qSection === 'Defense & Threat Reading')));

    if (hasActiveCheckFGScope) {
      const isAkaSoba = (bt) => {
        const m = /^([3467])([mps])$/.exec(bt);
        if (!m) return false;
        const aka = `0${m[2]}`;
        const alt = `5${m[2]}r`;
        return riichiSeats.some((r) => (r.pond || []).some((pd) => pd.tile === aka || pd.tile === alt));
      };
      const isEarlySotogawa = (bt) => {
        const m = /^([1-9])([mps])$/.exec(bt);
        if (!m) return false;
        const n = Number(m[1]);
        const s = m[2];
        return riichiSeats.some((r) => (r.pond || []).some((pd, idx) => {
          if (idx > 5 || pd.tsumogiri) return false;
          const pm = /^([1-9])([mps])$/.exec(BASE_TILE(pd.tile));
          if (!pm || pm[2] !== s) return false;
          const pn = Number(pm[1]);
          if (n <= 2 && (pn === 3 || pn === 4)) return true;
          if (n === 3 && pn === 4) return true;
          if (n >= 8 && (pn === 6 || pn === 7)) return true;
          if (n === 7 && pn === 6) return true;
          return false;
        }));
      };
      const isAllOpenGen = (bt) => openSeats.length > 0 && openSeats.every((o) => openGenByRole.get(o.role).has(bt));
      const isSafeOpenHonor = (bt) => HONORS.has(bt) && !doraSet.has(bt)
        && ((visCounts.get(bt) || 0) >= 3 || ((tableCounts.get(bt) || 0) >= 1 && (visCounts.get(bt) || 0) >= 2));

      // (f) Musuji option discipline: no shanten-worsening raw musuji / Push-Endgame half-block / unmotivated open-threat filler
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai') continue;
        const bt = BASE_TILE(opt.tile);
        const pSh = postDiscardShanten(opt.tile);
        if (pSh <= playerCurShanten) continue;
        const oi = evalTileSafety(opt.tile);

        if (opt.is_recommended) {
          if (riichiSeats.length > 0 && oi.worstTier >= 11) {
            const isBetaoriBreak = (q.meta?.stat_family === 'def_betaori_toitsu_order' || q.meta?.stat_family === 'def_betaori_ankou_order')
              && (handCounts.get(bt) || 0) >= 2;
            const saferExists = handEvalList.some((u) => u.bt !== bt && u.worstTier < oi.worstTier && u.sh <= pSh);
            if (!isBetaoriBreak && !isPureReadingSec && saferExists) {
              err(`Recommended fold ${opt.id} (${opt.tile}) is raw musuji worsening shanten (${playerCurShanten} -> ${pSh}) when a safer tile exists`);
            }
          } else if (riichiSeats.length === 0 && openSeats.length > 0 && !isPureReadingSec && !isUpgradeBreakFamily && !HONORS.has(bt)) {
            const hasOpenDef = isAllOpenGen(bt) || ryanmenConnectors(bt).some((c) => (visCounts.get(c) || 0) >= 3);
            const saferOpenExists = handEvalList.some((u) => u.bt !== bt && (isAllOpenGen(u.bt) || isSafeOpenHonor(u.bt)) && u.sh <= pSh);
            if (!hasOpenDef && saferOpenExists) {
              err(`Recommended fold ${opt.id} (${opt.tile}) worsens shanten (${playerCurShanten} -> ${pSh}) without all-open-genbutsu/1C/kabe safety when a safer open-defense tile exists`);
            }
          }
          continue;
        }

        if (opt.is_trap === true || HONORS.has(bt)) continue;
        if (riichiSeats.length > 0) {
          if (isPushEndgameOrRd) {
            const hasSaferUnder85 = handEvalList.some((u) => u.bt !== bt && u.worstTier < oi.worstTier && u.worstTier <= 8.5 && u.sh <= pSh);
            if (oi.worstTier >= 10 && hasSaferUnder85) {
              err(`Option ${opt.id} (${opt.tile}) is non-safe fold (${oi.labels.join('/')}, tier=${oi.worstTier}) worsening shanten (${playerCurShanten} -> ${pSh}) without is_trap: true`);
            } else if (oi.worstTier >= 11) {
              const hasAnySafer = handEvalList.some((u) => u.bt !== bt && u.worstTier < oi.worstTier && u.sh <= pSh);
              if (hasAnySafer) {
                err(`Option ${opt.id} (${opt.tile}) is raw musuji worsening shanten (${playerCurShanten} -> ${pSh}) without is_trap: true`);
              }
            }
          } else if (oi.worstTier >= 11) {
            const trapBaseTiles = new Set(qSec.options.filter((o) => !o.is_recommended && o.is_trap === true).map((o) => BASE_TILE(o.tile)));
            const hasNonTrapSafer = handEvalList.some((u) => u.bt !== bt && u.worstTier < oi.worstTier && u.sh <= pSh && !trapBaseTiles.has(u.bt));
            if (!(isAkaSoba(bt) || isEarlySotogawa(bt)) || hasNonTrapSafer) {
              err(`Option ${opt.id} (${opt.tile}) is raw musuji worsening shanten (${playerCurShanten} -> ${pSh}) without is_trap: true on defense/reading question`);
            }
          }
        } else if (openSeats.length > 0 && (isPureDefense || isFoldRecommended || isPushEndgameOrRd || qSection === 'Defense & Threat Reading')) {
          const openGenMatch = isPushEndgameOrRd
            ? openSeats.every((o) => openGenByRole.get(o.role).has(bt))
            : openSeats.some((o) => openGenByRole.get(o.role).has(bt));
          const hasDefenseRole = openGenMatch || ryanmenConnectors(bt).some((c) => (visCounts.get(c) || 0) >= 3);
          if (!hasDefenseRole) {
            err(`Option ${opt.id} (${opt.tile}) is raw musuji worsening shanten (${playerCurShanten} -> ${pSh}) without is_trap: true on open-threat defense/fold question`);
          }
        }
      }

      // (g) Good-fold & same-shanten completeness when options.length < 6 (excluding tenpai-preserving cost/shape paradoxes)
      const optPostSh = (o) => {
        if (o.action === 'Ankan') return postAnkanShanten(o.tile);
        if (o.action === 'Dahai' || o.action === 'Reach') return postDiscardShanten(o.tile);
        return 99;
      };
      const isTenpaiCostParadox = qSec.options.every((o) =>
        (o.action === 'Dahai' || o.action === 'Reach' || o.action === 'Ankan') && optPostSh(o) === 0
      );
      const isPureReadingNoGenNoSuji = qSection === 'Riichi Discard Reading'
        && allGenInHand.length === 0
        && sujiInHand.length === 0
        && qSec.options.some((o) => o.is_trap === true);

      if (qSec.options.length < 6 && !isTenpaiCostParadox) {
        if (!isPureReadingNoGenNoSuji) {
          const optHasAllGen = riichiSeats.length > 0 && qSec.options.some((o) => riichiSeats.every((r) => genByRole.get(r.role).has(BASE_TILE(o.tile))));
          const optAllGenTiles = riichiSeats.length > 0 ? qSec.options.filter((o) => riichiSeats.every((r) => genByRole.get(r.role).has(BASE_TILE(o.tile)))) : [];
          const optAllGenFoldTiles = optAllGenTiles.filter((o) => postDiscardShanten(o.tile) > playerCurShanten);
          const allListedAllGenAreDora = optAllGenTiles.length > 0 && optAllGenTiles.every((o) => doraSet.has(BASE_TILE(o.tile)));
          const allListedAllGenFoldsAreDora = optAllGenFoldTiles.length > 0 && optAllGenFoldTiles.every((o) => doraSet.has(BASE_TILE(o.tile)));
          const minListedAllGenSh = optAllGenTiles.length > 0 ? Math.min(...optAllGenTiles.map((o) => postDiscardShanten(o.tile))) : 99;
          const dahaiOpts = qSec.options.filter((o) => o.action === 'Dahai');
          const maxOptSh = dahaiOpts.length > 0 ? Math.max(...dahaiOpts.map((o) => postDiscardShanten(o.tile))) : playerCurShanten;

          for (const u of unlistedHandEvals) {
            const bt = u.bt;
            const pSh = u.sh;
            const vis = u.vis;
            const tVis = u.tVis;
            const hCnt = u.hCnt;
            const mask = openSafeMask(bt);

            if (riichiSeats.length > 0) {
              const isAllGen = u.isAllGen;
              const isFullSuji = !isAllGen && u.isFullSujiOrGen;
              if (isAllGen) {
                if (!optHasAllGen) {
                  if (pSh <= maxOptSh) {
                    err(`Omitted good fold contender ${bt} (ALL_GENBUTSU, post_discard_shanten=${pSh}) while options.length=${qSec.options.length} (< 6)`);
                  }
                } else {
                  const tiedWithListed = optAllGenTiles.some((o) => postDiscardShanten(o.tile) <= pSh && isSuperset(openSafeRoles(o.tile), u.openRoles));
                  if (!tiedWithListed && pSh <= maxOptSh) {
                    err(`Omitted tactically distinct ALL_GENBUTSU contender ${bt} (post_discard_shanten=${pSh}, open_safe=[${mask}]) while options.length=${qSec.options.length} (< 6)`);
                  }
                }
              } else if (HONORS.has(bt) && vis >= 4 && !doraSet.has(bt) && pSh <= maxOptSh && (allListedAllGenAreDora || allListedAllGenFoldsAreDora || (optAllGenTiles.length > 0 && pSh < minListedAllGenSh) || !optHasAllGen)) {
                err(`Omitted 4-out/0-live non-Dora honor ${bt} (post_discard_shanten=${pSh}) while options.length=${qSec.options.length} (< 6)`);
              } else if (!optHasAllGen && pSh <= maxOptSh) {
                if (HONORS.has(bt) && (tVis >= 2 || (tVis >= 1 && hCnt >= 2))) {
                  err(`Omitted good fold contender ${bt} (2-gire/3-out honor, table=${tVis}, hand=${hCnt}) with no ALL_GENBUTSU in options and options.length=${qSec.options.length} (< 6)`);
                } else if (isFullSuji) {
                  err(`Omitted good fold contender ${bt} (FULL_SUJI, post_discard_shanten=${pSh}) with no ALL_GENBUTSU in options and options.length=${qSec.options.length} (< 6)`);
                }
              }
            } else if (openSeats.length > 0 && (isPureDefense || isFoldRecommended) && pSh <= maxOptSh) {
              if (HONORS.has(bt) && (tVis >= 2 || (tVis >= 1 && hCnt >= 2))) {
                err(`Omitted good fold contender ${bt} (open-defense 2-gire/3-out honor, table=${tVis}, hand=${hCnt}) while options.length=${qSec.options.length} (< 6)`);
              } else if (openSeats.every((o) => openGenByRole.get(o.role).has(bt))) {
                const tiedOpenGen = qSec.options.some((o) => openSeats.every((op) => openGenByRole.get(op.role).has(BASE_TILE(o.tile))) && postDiscardShanten(o.tile) === pSh);
                if (!tiedOpenGen) {
                  err(`Omitted good fold contender ${bt} (ALL_OPEN_GENBUTSU, post_discard_shanten=${pSh}) while options.length=${qSec.options.length} (< 6)`);
                }
              }
            }
          }
        }

        // OMITTED_SAFE_SAME_SHANTEN on Push/Fold Judgement, Endgame & Placement, Riichi vs Dama
        if (riichiSeats.length > 0 && isPushEndgameOrRd) {
          for (const opt of qSec.options) {
            if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
            const oi = evalTileSafety(opt.tile);
            const oSh = postDiscardShanten(opt.tile);
            if (oi.worstTier >= 11 && oSh === playerCurShanten) {
              const safeSame = unlistedHandEvals.find((u) => u.worstTier <= 6.5 && u.sh === playerCurShanten && isSuperset(u.openRoles, oi.openRoles));
              if (safeSame) {
                err(`Omitted safe same-shanten contender ${safeSame.tile} (${safeSame.labels.join('/')}, tier=${safeSame.worstTier}, sh=${safeSame.sh}) while ${opt.id} (${opt.tile}) is raw musuji at sh=${oSh}`);
                break;
              }
            }
          }
        }
      }
    }

    // (n) Strict Dominance & False "no safe honors" Guard across all vs-Riichi sections
    if (!isCallOffer && riichiSeats.length > 0 && Array.isArray(qSec.options)) {
      const isStrictlySaferTier = (saferTier, riskierTier) =>
        (saferTier === 8.5 && riskierTier >= 9) || saferTier < riskierTier - 0.5;
      const pMeldsForTradeoff = pSeat?.melds || [];
      const yakuHonorsForTradeoff = new Set(['P', 'F', 'C', bh.round_wind, pSeat?.wind].filter(Boolean));
      const tenpaiProfile = (rem, waits) => {
        if (!rem) return { doraAndAka: 0, waitCount: 0, hasTanyao: false, yakuhaiCount: 0, hasRyanmen: false, hasFlush: false, hasChiitoi: false };
        const allTiles = [...rem, ...pMeldsForTradeoff.flatMap((m) => m.tiles || [])];
        const doraAndAka = allTiles.filter((t) => doraSet.has(BASE_TILE(t)) || AKA_KEY(t) !== null).length;
        const isSimple = (t) => /^[2-8][mps]$/.test(BASE_TILE(t));
        const hasTanyao = allTiles.every(isSimple) && waits.some(isSimple);
        const cnt34 = new Int32Array(34);
        const remCnt34 = new Int32Array(34);
        for (const t of allTiles) {
          const ci = CODE_TO_IDX.get(BASE_TILE(t));
          if (ci !== undefined) cnt34[ci]++;
        }
        for (const t of rem) {
          const ci = CODE_TO_IDX.get(BASE_TILE(t));
          if (ci !== undefined) remCnt34[ci]++;
        }
        let yakuhaiCount = 0;
        for (const yh of yakuHonorsForTradeoff) {
          const ci = CODE_TO_IDX.get(yh);
          if (ci === undefined) continue;
          const mult = (yh === bh.round_wind && yh === pSeat?.wind) ? 2 : 1;
          if (cnt34[ci] >= 3 || (remCnt34[ci] === 2 && waits.includes(yh))) yakuhaiCount += mult;
        }
        let hasRyanmen = false;
        if (waits.length >= 2) {
          for (let a = 0; a < waits.length && !hasRyanmen; a++) {
            const ma = /^([1-9])([mps])$/.exec(waits[a]);
            if (!ma) continue;
            for (let b = a + 1; b < waits.length; b++) {
              const mb = /^([1-9])([mps])$/.exec(waits[b]);
              if (mb && ma[2] === mb[2] && Math.abs(Number(ma[1]) - Number(mb[1])) === 3) {
                hasRyanmen = true;
                break;
              }
            }
          }
        }
        const numSuits = new Set(allTiles.map(BASE_TILE).filter((b) => /[mps]$/.test(b)).map((b) => b.slice(-1)));
        const hasFlush = numSuits.size <= 1;
        const hasChiitoi = pMeldCount === 0 && calcChiitoiShanten(remCnt34, 0) === 0;
        return { doraAndAka, waitCount: waits.length, hasTanyao, yakuhaiCount, hasRyanmen, hasFlush, hasChiitoi };
      };
      const hasTenpaiTradeoffAdvantage = (recTile, altTile, rInfo, aInfo) => {
        const rp = tenpaiProfile(postDiscardRem(recTile), rInfo.waits);
        const ap = tenpaiProfile(postDiscardRem(altTile), aInfo.waits);
        if (rp.doraAndAka > ap.doraAndAka) return true;
        if (rp.waitCount > ap.waitCount) return true;
        if (rp.hasTanyao && !ap.hasTanyao) return true;
        if (rp.yakuhaiCount > ap.yakuhaiCount) return true;
        if (rp.hasRyanmen && !ap.hasRyanmen) return true;
        if (rp.hasFlush && !ap.hasFlush) return true;
        if (rp.hasChiitoi && !ap.hasChiitoi) return true;
        return false;
      };

      const dahaiOptsForN = qSec.options.filter((o) => o.action === 'Dahai' || o.action === 'Reach');
      const allOptsBreakIntoRawMusuji = dahaiOptsForN.length > 0 && dahaiOptsForN.every((o) =>
        getDiscInfo(o.tile).sh > playerCurShanten && evalTileSafety(o.tile).worstTier >= 11
      );
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
        if (!opt.is_recommended && opt.is_trap === true) continue;
        const oi = evalTileSafety(opt.tile);
        const oInfo = getDiscInfo(opt.tile);
        const dom = unlistedHandEvals.find((u) => {
          const allowShonpaiHonor = allOptsBreakIntoRawMusuji && HONORS.has(u.bt) && !doraSet.has(u.bt) && u.worstTier <= 9.5;
          if (u.worstTier > 8.5 && !allowShonpaiHonor) return false;
          if (!isStrictlySaferTier(u.worstTier, oi.worstTier)) return false;
          if (!isSuperset(u.openRoles, oi.openRoles)) return false;
          if (!(u.sh < oInfo.sh || (u.sh === oInfo.sh && u.ukeire >= oInfo.ukeire))) return false;
          if (opt.is_recommended && qSec.options.length === 6 && HONORS.has(u.bt) && doraSet.has(u.bt)) return false;
          return true;
        });
        if (dom) {
          err(`Strict dominance violation on ${opt.id} (${opt.tile}, tier=${oi.worstTier}, sh=${oInfo.sh}, uk=${oInfo.ukeire}): unlisted ${dom.tile} (${dom.labels.join('/')}, tier=${dom.worstTier}, sh=${dom.sh}, uk=${dom.ukeire}) strictly dominates it`);
        }
      }

      if (isPushEndgameOrRd && recOpt && (recOpt.action === 'Dahai' || recOpt.action === 'Reach')) {
        const roi = evalTileSafety(recOpt.tile);
        const rInfo = getDiscInfo(recOpt.tile);
        const listedDom = qSec.options.find((alt) => {
          if (alt.id === recOpt.id) return false;
          if (alt.action !== 'Dahai' && alt.action !== 'Reach') return false;
          if (BASE_TILE(alt.tile) === roi.bt) return false;
          const aoi = evalTileSafety(alt.tile);
          if (!isStrictlySaferTier(aoi.worstTier, roi.worstTier)) return false;
          if (!isSuperset(aoi.openRoles, roi.openRoles)) return false;
          const aInfo = getDiscInfo(alt.tile);
          if (!(aInfo.sh < rInfo.sh || (aInfo.sh === rInfo.sh && aInfo.ukeire >= rInfo.ukeire))) return false;
          if (rInfo.sh === 0 && aInfo.sh === 0 && aoi.worstTier > 0.5 && hasTenpaiTradeoffAdvantage(recOpt.tile, alt.tile, rInfo, aInfo)) {
            return false;
          }
          return true;
        });
        if (listedDom) {
          const aoi = evalTileSafety(listedDom.tile);
          const aInfo = getDiscInfo(listedDom.tile);
          err(`Listed strict dominance violation on recommended ${recOpt.id} (${recOpt.tile}, tier=${roi.worstTier}, sh=${rInfo.sh}, uk=${rInfo.ukeire}): listed ${listedDom.id} (${listedDom.tile}, ${aoi.labels.join('/')}, tier=${aoi.worstTier}, sh=${aInfo.sh}, uk=${aInfo.ukeire}) strictly dominates it`);
        }
      }

      if (/\b(?:zero|0|no)\s+safe\s+honors?\b/i.test(briefText)) {
        const unlistedSafeHonors = unlistedHandEvals
          .filter((u) => HONORS.has(u.bt) && u.tVis >= 1 && u.vis >= 2 && !doraSet.has(u.bt))
          .map((u) => u.bt);
        if (unlistedSafeHonors.length > 0) {
          err(`False "no safe honors" claim in question.brief: Player holds unlisted non-Dora 1-gire+ honor(s) [${unlistedSafeHonors.join(', ')}]`);
        }
      }
    }

    // (n-open) Strict Dominance Guard on openSeats-only boards (Push/Fold Judgement, Endgame & Placement, Riichi vs Dama, non-recommended Defense & Threat Reading)
    if (!isCallOffer && riichiSeats.length === 0 && openSeats.length > 0 && Array.isArray(qSec.options)
      && (isPushEndgameOrRd || qSection === 'Defense & Threat Reading')) {
      const isAllOpenGenN = (bt) => openSeats.every((o) => openGenByRole.get(o.role).has(bt));
      const openSafetyRank = (bt) => {
        if (isAllOpenGenN(bt)) return 0;
        if (HONORS.has(bt) && !doraSet.has(bt)) {
          const v = visCounts.get(bt) || 0;
          const tv = tableCounts.get(bt) || 0;
          if (v >= 4) return 0.5;
          if (v === 3) return 1;
          if (tv >= 1 && v >= 2) return 2;
        }
        return 9;
      };
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
        if (qSection === 'Defense & Threat Reading' && opt.is_recommended) continue;
        if (!opt.is_recommended && opt.is_trap === true) continue;
        const oi = evalTileSafety(opt.tile);
        const oInfo = getDiscInfo(opt.tile);
        const oRank = openSafetyRank(oi.bt);
        const dom = unlistedHandEvals.find((u) => {
          const uRank = openSafetyRank(u.bt);
          if (uRank >= 9 || uRank >= oRank) return false;
          if (!isSuperset(u.openRoles, oi.openRoles)) return false;
          if (!(u.sh < oInfo.sh || (u.sh === oInfo.sh && u.ukeire >= oInfo.ukeire))) return false;
          if (opt.is_recommended && qSec.options.length === 6 && HONORS.has(u.bt) && doraSet.has(u.bt)) return false;
          return true;
        });
        if (dom) {
          const domLabel = isAllOpenGenN(dom.bt) ? 'ALL_OPEN_GENBUTSU' : 'SAFE_OPEN_HONOR';
          err(`Open-threat strict dominance violation on ${opt.id} (${opt.tile}, open_safe=[${[...oi.openRoles].join(',')}], sh=${oInfo.sh}, uk=${oInfo.ukeire}): unlisted ${dom.tile} (${domLabel}, sh=${dom.sh}, uk=${dom.ukeire}) strictly dominates it`);
        }
      }
    }

    // (i) & (j) Score/placement context, karaten errors & strategy-book contextual warnings
    const is4OutHonor = (bt) => HONORS.has(bt) && (visCounts.get(bt) || 0) >= 4;
    const isAllGen = (bt) => riichiSeats.length > 0 && riichiSeats.every((r) => genByRole.get(r.role).has(bt));
    const isFullSujiVsAll = (bt) => riichiSeats.length > 0 && riichiSeats.every((r) => genByRole.get(r.role).has(bt) || isFullSujiVs(bt, genByRole.get(r.role)));

    let callForcesNonGenbutsu = false;
    if (isCallOffer && recOpt && (recOpt.action === 'Chi' || recOpt.action === 'Pon')) {
      const offBt = BASE_TILE(bh.offered_tile);
      const completions = [];
      if (recOpt.action === 'Pon') {
        const idxs = [];
        pHand.forEach((t, i) => {
          if (BASE_TILE(t) === offBt) idxs.push(i);
        });
        for (let a = 0; a < idxs.length; a++) {
          for (let b = a + 1; b < idxs.length; b++) {
            completions.push([idxs[a], idxs[b]]);
          }
        }
      } else if (recOpt.action === 'Chi') {
        const m = /^([1-9])([mps])$/.exec(offBt);
        if (m) {
          const n = Number(m[1]);
          const suit = m[2];
          for (const [n1, n2] of [[n - 2, n - 1], [n - 1, n + 1], [n + 1, n + 2]]) {
            if (n1 < 1 || n1 > 9 || n2 < 1 || n2 > 9) continue;
            const i1 = pHand.findIndex((t) => BASE_TILE(t) === `${n1}${suit}`);
            const i2 = pHand.findIndex((t) => BASE_TILE(t) === `${n2}${suit}`);
            if (i1 >= 0 && i2 >= 0) completions.push([i1, i2]);
          }
        }
      }
      if (completions.length > 0) {
        let hasSafeCompletion = false;
        for (const [i1, i2] of completions) {
          const rem = pHand.filter((_, idx) => idx !== i1 && idx !== i2);
          let minPostCallSh = 99;
          const postShByIdx = [];
          for (let d = 0; d < rem.length; d++) {
            const s = calcShanten(rem.slice(0, d).concat(rem.slice(d + 1)), pMeldCount + 1);
            postShByIdx.push(s);
            if (s < minPostCallSh) minPostCallSh = s;
          }
          for (let d = 0; d < rem.length; d++) {
            if (postShByIdx[d] === minPostCallSh) {
              const dBt = BASE_TILE(rem[d]);
              if (isAllGen(dBt) || is4OutHonor(dBt)) {
                hasSafeCompletion = true;
                break;
              }
            }
          }
          if (hasSafeCompletion) break;
        }
        callForcesNonGenbutsu = !hasSafeCompletion;
      }
    }

    const sortedScores = [...seats].map((s) => Number(s.score) || 0).sort((a, b) => b - a);
    const pScore = Number(pSeat?.score) || 0;
    const leadOver2nd = pScore - sortedScores[1];
    const gapTo4th = pScore - sortedScores[3];
    const gapTo1st = pScore - sortedScores[0];
    const gapTo3rd = pScore - sortedScores[2];
    const isPlacement = isPlacementContext(q);
    const isSouth34 = bh.round_wind === 'S' && bh.round_number >= 3;
    const hasReachOpt = Array.isArray(qSec.options) && qSec.options.some((o) => o.action === 'Reach');
    const hasFoldAlt = Array.isArray(qSec.options) && qSec.options.some((o) => o.action === 'Dahai' && postDiscardShanten(o.tile) > playerCurShanten);
    const recBt = recOpt?.tile ? BASE_TILE(recOpt.tile) : null;
    const recPostSh = recOpt?.tile ? postDiscardShanten(recOpt.tile) : 99;

    // Check (i).1: Runaway-lead non-genbutsu trap (any round, !isPlacement)
    if (!isPlacement && pSeat && recOpt && riichiSeats.length > 0 && allGenInHand.length > 0) {
      const isRunawayLead = pSeat.rank === 1 && (
        pScore >= 40000 ||
        leadOver2nd >= 15000 ||
        (isSouth34 && leadOver2nd >= 7000)
      );
      if (isRunawayLead) {
        const forbidFullSuji = pScore >= 40000 || (isSouth34 && leadOver2nd >= 7000);
        const recCutUnsafe = (recOpt.action === 'Dahai' || recOpt.action === 'Reach')
          && recBt
          && !isAllGen(recBt)
          && !is4OutHonor(recBt)
          && (forbidFullSuji || !isFullSujiVsAll(recBt));
        const recCallUnsafe = isCallOffer && (recOpt.action === 'Chi' || recOpt.action === 'Pon') && callForcesNonGenbutsu;
        if (recCutUnsafe || recCallUnsafe) {
          err(`Runaway/South-lead confound: non-placement 1st-place (${pScore}, +${leadOver2nd} vs 2nd) pushes/calls non-genbutsu while ALL_GENBUTSU [${allGenInHand.join(', ')}] exists`);
        }
      }
    }

    // Check (i).2: South 3/4 non-placement push / call / Riichi distortion
    if (!isPlacement && isSouth34 && pSeat && recOpt) {
      const isDecisionWithPushOrCall =
        (isCallOffer && (recOpt.action === 'Chi' || recOpt.action === 'Pon')) ||
        recOpt.action === 'Reach' ||
        recOpt.action === 'Ankan' ||
        (!isCallOffer && recOpt.action === 'Dahai' && recPostSh <= playerCurShanten && recBt && !isAllGen(recBt) && !is4OutHonor(recBt) && (hasFoldAlt || allGenInHand.length > 0 || hasReachOpt));
      if (isDecisionWithPushOrCall) {
        if ((pSeat.rank === 1 && (pScore >= 38000 || leadOver2nd >= 10000)) || (pSeat.rank <= 2 && gapTo4th >= 12000 && gapTo1st <= -15000)) {
          err(`South 3/4 cushion/runaway distortion: non-placement rank ${pSeat.rank} (${pScore}, ${gapTo1st >= 0 ? `+${leadOver2nd} vs 2nd` : `${gapTo1st} vs 1st`}, +${gapTo4th} vs 4th) pushes/calls/riichis`);
        }
        if (pSeat.rank === 1 && (riichiSeats.length > 0 || openSeats.length > 0) && leadOver2nd <= 8500 && gapTo4th >= 10000 && allGenInHand.length > 0) {
          err(`South 3/4 narrow-1st avoid-4th trap (Doppo #24): non-placement 1st (${pScore}, +${leadOver2nd} vs 2nd, +${gapTo4th} vs 4th) pushes/calls while ALL_GENBUTSU [${allGenInHand.join(', ')}] exists`);
        }
        if (bh.round_number === 4 && pSeat.rank === 4 && gapTo3rd < -2000) {
          err(`South 4 (All-Last) 4th-place desperation confound: non-placement 4th (${pScore}, ${gapTo3rd} vs 3rd) forces push regardless of neutral threshold`);
        }
      }
    }

    // Check (i).3: Karaten (0-live-out) recommended win option when draws remain
    if (!isCallOffer && recOpt && (recOpt.action === 'Dahai' || recOpt.action === 'Reach') && recPostSh === 0 && (bh.live_wall_remaining ?? 0) > 0) {
      const rem = postDiscardRem(recOpt.tile);
      if (rem) {
        const waits = getWaits(rem, pMeldCount);
        if (waits.length > 0 && waits.every((w) => (visCounts.get(w) || 0) >= 4)) {
          err(`Karaten (0-live-out) trap: recommended option ${recOpt.id} (${recOpt.tile}) waits on [${waits.join(', ')}] with 0 live copies while live_wall_remaining=${bh.live_wall_remaining}`);
        }
      }
    }

    // Check (j): Strategy-book heuristic & control-variable warnings
    const revForWarn = q.reveal;
    const revWarnEditorial = revForWarn
      ? collectStrings([
        revForWarn.verdict_headline,
        revForWarn.verdict_sub,
        revForWarn.trap_label,
        Array.isArray(revForWarn.spotlights) ? revForWarn.spotlights.flatMap((sp) => [sp.title || '', sp.body || '']) : [],
      ]).join('\n')
      : '';
    const revWarnText = revForWarn
      ? `${revWarnEditorial}\n${revForWarn.outcome_text || ''}`
      : '';
    const briefRevealText = `${briefText}\n${revWarnText}`;
    const isPushCallOrRiichiDama = isCallOffer || hasReachOpt || qSection === 'Push/Fold Judgement' || qSection === 'Riichi vs Dama';

    // j.1: Unannotated table bonuses (honba >= 4 or riichi_sticks >= 2 checked independently)
    if (isPushCallOrRiichiDama) {
      if ((bh.honba || 0) >= 4 && !/\b(?:honba|tsumibou|bonus)\b/i.test(briefRevealText)) {
        warn(`Unannotated table bonus (honba=${bh.honba}) on push/call/Riichi-vs-Dama question`);
      }
      if ((bh.riichi_sticks || 0) >= 2 && !/\b(?:sticks?|kyotaku|bonus)\b/i.test(briefRevealText)) {
        warn(`Unannotated table bonus (riichi_sticks=${bh.riichi_sticks}) on push/call/Riichi-vs-Dama question`);
      }
    }

    // j.2: East-round elevated lead
    if (!isPlacement && isPushCallOrRiichiDama && bh.round_wind === 'E' && pSeat && pSeat.rank === 1 && (pScore >= 38000 || leadOver2nd >= 15000)) {
      if (!/\b(?:lead|leading|1st|cushion)\b/i.test(briefRevealText)) {
        warn(`East-round elevated lead (${pScore}, +${leadOver2nd} vs 2nd) unmentioned in brief/reveal`);
      }
    }

    // j.3: Unmentioned multi-threat open hand (>= 1 Riichi + >= 1 open seat with >= 2 melds)
    const multiMeldOpenSeats = openSeats.filter((o) => (o.melds || []).length >= 2);
    if (isPushCallOrRiichiDama && riichiSeats.length >= 1 && multiMeldOpenSeats.length >= 1) {
      const hasOpenKeyword = /\b(?:open|melds?|pon|chi)\b/i.test(briefRevealText);
      const hasOpenRole = multiMeldOpenSeats.some((o) => new RegExp(`\\b${o.role}\\b`, 'i').test(briefRevealText));
      if (!hasOpenKeyword || !hasOpenRole) {
        warn(`Unmentioned multi-threat open hand (${multiMeldOpenSeats.map((o) => `${o.role}:${o.melds.length}m`).join(', ')}) alongside active Riichi`);
      }
    }

    // j.4 & j.5: Furiten & Ari-Ryanmen "8-out" check on tenpai options
    if (!isCallOffer && Array.isArray(qSec.options)) {
      const playerPondBase = new Set((pSeat?.pond || []).map((p) => BASE_TILE(p.tile)));
      for (const opt of qSec.options) {
        if (opt.action !== 'Dahai' && opt.action !== 'Reach') continue;
        if (postDiscardShanten(opt.tile) !== 0) continue;
        const rem = postDiscardRem(opt.tile);
        if (!rem) continue;
        const waits = getWaits(rem, pMeldCount);
        if (waits.length === 0) continue;

        // j.4: Unannotated furiten
        if (waits.some((w) => playerPondBase.has(w))) {
          const optAndCopy = `${opt.title || ''}\n${opt.subtitle || ''}\n${briefRevealText}`;
          if (!/\bfuriten\b/i.test(optAndCopy)) {
            warn(`Unannotated furiten on option ${opt.id} (${opt.tile}): wait(s) [${waits.join('/')}] appear in Player's pond`);
          }
        }

        // j.5: Ari-ryanmen (<= 6 max outs) mislabeled "8-out"
        if (waits.length === 2) {
          const m1 = /^([1-9])([mps])$/.exec(waits[0]);
          const m2 = /^([1-9])([mps])$/.exec(waits[1]);
          if (m1 && m2 && m1[2] === m2[2] && Math.abs(Number(m2[1]) - Number(m1[1])) === 3) {
            const selfWaitsInHand = rem.filter((t) => waits.includes(BASE_TILE(t))).length;
            const ariCopy = `${opt.title || ''} ${opt.subtitle || ''} ${briefText} ${revWarnEditorial}`;
            if (selfWaitsInHand >= 2 && /\b8[-\s]?(?:out|live)\b/i.test(ariCopy)) {
              warn(`Ari-ryanmen option ${opt.id} (${opt.tile}) holds ${selfWaitsInHand} wait copies in hand (<= 6 max live outs) but copy claims 8-out/8-live`);
            }
          }
        }
      }
    }

    // j.6: Late-turn 1-shanten non-genbutsu push (turn >= 11)
    if (
      !isPlacement &&
      !isCallOffer &&
      !isPureDefense &&
      recOpt &&
      recOpt.action === 'Dahai' &&
      playerCurShanten === 1 &&
      recPostSh === 1 &&
      riichiSeats.length > 0 &&
      (bh.turn || 0) >= 11 &&
      (hasFoldAlt || allGenInHand.length > 0 || qSection === 'Push/Fold Judgement') &&
      recBt &&
      !isAllGen(recBt) &&
      !is4OutHonor(recBt) &&
      !isFullSujiVsAll(recBt)
    ) {
      const lateAckText = [
        ...(Array.isArray(qSec.brief) ? qSec.brief.slice(1) : []),
        revWarnEditorial,
        q.chart?.table_rule || '',
        q.chart?.caveat || '',
      ].join('\n');
      if (!/\b(?:turn\s*1[1-9]|late|row\s*3|keiten|ryukyoku|endgame|(?:few|[0-9]|1[0-6])\s+(?:live\s+)?(?:tiles?\s+)?left)\b/i.test(lateAckText)) {
        warn(`Late-turn (turn=${bh.turn}) 1-shanten non-genbutsu push ${recOpt.id} (${recOpt.tile}) without explicit late-turn/remaining-wall acknowledgement`);
      }
    }

    // j.7: Dealer Riichi threat unmentioned on Push/Fold Judgement or Riichi vs Dama
    if ((qSection === 'Push/Fold Judgement' || qSection === 'Riichi vs Dama') && riichiSeats.some((r) => r.is_dealer)) {
      if (!/\b(?:dealer|oya|east\s+(?:seat|dealer|riichi|wind|shimocha|toimen|kamicha))\b/i.test(briefRevealText)) {
        warn('Dealer Riichi threat is active on Push/Fold Judgement / Riichi vs Dama question without explicit Dealer/Oya acknowledgement in brief/reveal');
      }
    }

    // (k) Chart-to-Hand Han / Wait-Shape / Meld-Count Alignment
    const chForAlign = q.chart || {};
    const spForAlign = q.reveal?.stat_preview || {};
    const chartHead = [chForAlign.slide_title || '', chForAlign.svg?.title || '', spForAlign.headline || ''].join('\n');
    const chartSvgCtrl = [chForAlign.svg?.title || '', chForAlign.controls || ''].join('\n');

    // k.1: Meld-count mismatch (chart locks onto 2+ meld open threat while board max opponent melds < 2)
    const hasActualLowMeldRow = (chForAlign.svg?.groups || []).some((g) =>
      (g.rows || []).some((r) => {
        const rowTxt = `${g.title || ''} ${g.subtitle || ''} ${r.label || ''}`;
        return /\b(?:0|1|single)[-\s]*(?:melds?|calls?|open)\b/i.test(rowTxt) && !/\b(?:0|1)\s*(?:vs\.?|\/|-)\s*2\+?/i.test(rowTxt);
      })
    );
    const hasMeldComparison = hasActualLowMeldRow && /\b(?:0|1)\s*-?\s*(?:melds?|calls?)\s+vs\.?\s*2\+?\s*-?\s*(?:melds?|calls?)|\b(?:1|single)\s+vs\.?\s*2\+?\s*(?:melds?|calls?)/i.test(chartSvgCtrl);
    const claims2PlusMeld = !hasMeldComparison && /(?:vs\.?\s*(?:1\+\s*open\s*opponent\s*with\s*)?2\+\s*melds?|2\+\s*Meld\s+Open\s+Threat|2-Meld\s+Open\s+Hands|2-Call\s+Open\s+Hands)/i.test(chartSvgCtrl);
    if (claims2PlusMeld) {
      const maxOppMelds = Math.max(0, ...seats.filter((s) => !s.is_player).map((s) => (s.melds || []).length));
      if (maxOppMelds < 2) {
        err(`Chart meld-count mismatch: chart locks onto 2+ meld open-threat cohort, but max opponent melds on board is ${maxOppMelds}`);
      }
    }

    // k.2 & k.3: Wait-shape (GoodWait vs BadWait) & Han-tier (4+ han / High / Mangan+) alignment on tenpai hands
    const tenpaiOptForAlign = (!isCallOffer && recOpt && (recOpt.action === 'Dahai' || recOpt.action === 'Reach') && postDiscardShanten(recOpt.tile) === 0)
      ? recOpt
      : (!isCallOffer && Array.isArray(qSec.options)
          ? qSec.options.find((o) => (o.action === 'Reach' || o.action === 'Dahai') && postDiscardShanten(o.tile) === 0)
          : null);
    if (tenpaiOptForAlign) {
      const alignRem = postDiscardRem(tenpaiOptForAlign.tile);
      if (alignRem) {
        const alignWaits = getWaits(alignRem, pMeldCount);
        if (alignWaits.length > 0) {
          const rawWaitOuts = alignWaits.reduce((acc, w) => acc + (4 - alignRem.filter((t) => BASE_TILE(t) === w).length), 0);
          const isActualBadWait = alignWaits.length === 1 || rawWaitOuts <= 4;
          const isActualGoodWait = alignWaits.length >= 2 && rawWaitOuts >= 6;

          const hasWaitVsComparison = /\b(?:Good[-\s]?Wait|Ryanmen)\b[^.\n]*\bvs\.?\b[^.\n]*\b(?:Bad[-\s]?Wait|Kanchan|Penchan|Tanki|Shanpon)\b|\b(?:Bad[-\s]?Wait|Kanchan|Penchan|Tanki|Shanpon)\b[^.\n]*\bvs\.?\b[^.\n]*\b(?:Good[-\s]?Wait|Ryanmen)\b/i.test(`${chartHead}\n${chartSvgCtrl}`);
          const claimsGoodWait = !hasWaitVsComparison && /(?:GoodWait|Good[-\s]?Wait\s+Tenpai|\(Good[-\s]?Wait\s+Tenpai\))/i.test(chartSvgCtrl) && !/\bBad[-\s]?Wait\b/i.test(chartSvgCtrl);
          const claimsBadWait = !hasWaitVsComparison && /(?:BadWait|Bad[-\s]?Wait\s+Tenpai|\|\s*Bad\s+Wait\b)/i.test(chartSvgCtrl) && !/\bGood[-\s]?Wait\b/i.test(chartSvgCtrl);
          if (claimsGoodWait && isActualBadWait) {
            err(`Chart wait-shape mismatch: chart locks onto GoodWait cohort, but Player tenpai (${tenpaiOptForAlign.tile}) waits on [${alignWaits.join(',')}] (${rawWaitOuts} max outs = BadWait)`);
          }
          if (claimsBadWait && isActualGoodWait) {
            err(`Chart wait-shape mismatch: chart locks onto BadWait cohort, but Player tenpai (${tenpaiOptForAlign.tile}) waits on [${alignWaits.join(',')}] (${rawWaitOuts} max outs = GoodWait)`);
          }

          const hasHanComparison = /(?:Low|Mid|1-3\s*han|Cheap)\s*vs\.?\s*(?:GoodWait\s*\|\s*High|BadWait\s*\|\s*High|4\+\s*han|Mangan)|(?:GoodWait|BadWait)\s*\|\s*High[^.\n]*\bvs\.?\b[^.\n]*(?:Low|Mid)/i.test(`${chartHead}\n${chartSvgCtrl}`);
          const claims4PlusHan = !hasHanComparison && (
            /(?:GoodWait|BadWait)\s*\|\s*High\b/i.test(chartSvgCtrl) ||
            /\b(?:Uncontested|Row-3|Early|Late)\s+(?:4\+\s*han|Mangan\+?)\s+(?:Good\s+Wait|Bad\s+Wait|Ryanmen)/i.test(chartHead)
          );
          const claims3PlusHan = !hasHanComparison && !claims4PlusHan && /\bPF_H1\b.*\bHigh[-\s]?Value\b/i.test(chartHead);
          const minRequiredHan = claims4PlusHan ? 4 : (claims3PlusHan ? 3 : 0);
          if (minRequiredHan > 0) {
            const pMelds = pSeat?.melds || [];
            const allPTiles = [...alignRem, ...pMelds.flatMap((m) => m.tiles || [])];
            const doraSetA = new Set((bh.dora_tiles || []).map(BASE_TILE));
            const akaCntA = allPTiles.filter((t) => AKA_KEY(t) !== null).length;
            const doraCntA = allPTiles.filter((t) => doraSetA.has(BASE_TILE(t))).length;
            const cnt34 = new Int32Array(34);
            const remCnt34 = new Int32Array(34);
            for (const t of allPTiles) {
              const ci = CODE_TO_IDX.get(BASE_TILE(t));
              if (ci !== undefined) cnt34[ci]++;
            }
            for (const t of alignRem) {
              const ci = CODE_TO_IDX.get(BASE_TILE(t));
              if (ci !== undefined) remCnt34[ci]++;
            }
            let maxHan = doraCntA + akaCntA;
            if (hasReachOpt && pMelds.length === 0) maxHan += 1; // Riichi
            // Yakuhai
            const yakuHonors = new Set(['P', 'F', 'C', bh.round_wind, pSeat?.wind].filter(Boolean));
            for (const yh of yakuHonors) {
              const idx = CODE_TO_IDX.get(yh);
              if (idx === undefined) continue;
              const mult = (yh === bh.round_wind && yh === pSeat?.wind) ? 2 : 1;
              if (cnt34[idx] >= 3) maxHan += mult;
              else if (remCnt34[idx] === 2 && alignWaits.includes(yh)) maxHan += mult;
            }
            // Tanyao
            const isSimpleBt = (bt) => /^[2-8][mps]$/.test(bt);
            if (allPTiles.every((t) => isSimpleBt(BASE_TILE(t))) && alignWaits.some(isSimpleBt)) maxHan += 1;
            // Pinfu (closed + non-yakuhai + >=2 suited waits)
            if (pMelds.length === 0 && !isActualBadWait) maxHan += 1;
            // Chiitoi
            if (pMelds.length === 0 && calcChiitoiShanten(remCnt34, 0) === 0) maxHan += 2;
            // Toitoi
            if (pMelds.every((m) => m.type === 'Pon' || /kan/i.test(m.type))) {
              let sing = 0;
              for (let i = 0; i < 34; i++) if (remCnt34[i] === 1) sing++;
              if (sing <= 1 && alignWaits.every((w) => remCnt34[CODE_TO_IDX.get(w)] === 2)) maxHan += 2;
            }
            // Honitsu / Chinitsu
            const numSuits = new Set(allPTiles.map((t) => BASE_TILE(t)).filter((b) => /[mps]$/.test(b)).map((b) => b.slice(-1)));
            if (numSuits.size === 1) {
              const hasHon = allPTiles.some((t) => HONORS.has(BASE_TILE(t)));
              maxHan += hasHon ? (pMelds.length === 0 ? 3 : 2) : (pMelds.length === 0 ? 6 : 5);
            }
            // Iipeikou / Ryanpeikou
            if (pMelds.length === 0) {
              let pairSeqSuits = 0;
              for (let s = 0; s < 3; s++) {
                let adj2 = 0;
                for (let r = 0; r < 9; r++) if (cnt34[s * 9 + r] >= 2) adj2++;
                if (adj2 >= 3) pairSeqSuits++;
              }
              if (pairSeqSuits > 0) maxHan += 1;
            }
            // Ittsu / Sanshoku / Chanta conservative upper bound
            for (let s = 0; s < 3; s++) {
              let hit = 0;
              for (let r = 0; r < 9; r++) {
                const bt = CANONICAL_34[s * 9 + r];
                if (cnt34[s * 9 + r] > 0 || alignWaits.includes(bt)) hit++;
              }
              if (hit === 9) maxHan += (pMelds.length === 0 ? 2 : 1);
            }
            for (let r = 0; r <= 6; r++) {
              let ok3 = true;
              for (let s = 0; s < 3; s++) {
                for (let d = 0; d < 3; d++) {
                  const idx = s * 9 + r + d;
                  if (cnt34[idx] === 0 && !alignWaits.includes(CANONICAL_34[idx])) ok3 = false;
                }
              }
              if (ok3) { maxHan += (pMelds.length === 0 ? 2 : 1); break; }
            }
            if (allPTiles.every((t) => !/^[456][mps]$/.test(BASE_TILE(t)))) {
              maxHan += (pMelds.length === 0 ? 2 : 1);
            }
            if (maxHan < minRequiredHan) {
              err(`Chart han-tier mismatch: chart locks onto ${minRequiredHan}+ han / High cohort, but Player hand (${tenpaiOptForAlign.tile}) reaches at most ${maxHan} han`);
            }
          }
        }
      }
    }

    // k.4: Furiten Riichi vs Dama Slide C check + Multi-Room KPI vs svg.groups conflation check
    if (qSection === 'Riichi vs Dama' && !isCallOffer && Array.isArray(qSec.options)) {
      const pPondSet = new Set((pSeat?.pond || []).map((p) => BASE_TILE(p.tile)));
      const tenpaiOpts = qSec.options.filter((o) => (o.action === 'Reach' || o.action === 'Dahai') && postDiscardShanten(o.tile) === 0);
      const furitenOpt = tenpaiOpts.find((o) => {
        if (!o.is_recommended && o.action !== 'Reach') return false;
        const rem = postDiscardRem(o.tile);
        if (!rem) return false;
        return getWaits(rem, pMeldCount).some((w) => pPondSet.has(w));
      });
      if (furitenOpt) {
        const chBlob = JSON.stringify([chForAlign, q.meta?.finding_ref]);
        const citesHe2 = /\bHE_2\b|313,880|191,914|426,403|656,193/i.test(chBlob);
        const hasFuritenCohort = /\bfuriten\b/i.test(`${chForAlign.slide_title || ''} ${chForAlign.controls || ''} ${chForAlign.svg?.title || ''}`);
        if (citesHe2 && !hasFuritenCohort) {
          const waits = getWaits(postDiscardRem(furitenOpt.tile), pMeldCount);
          err(`Furiten Riichi vs Dama chart mismatch: Player tenpai ${furitenOpt.id} (${furitenOpt.tile}, waits=[${waits.join('/')}]) is discard-furiten, but Slide C cites non-furiten HE_2 data without furiten-conditioned cohort`);
        }
      }
    }
    if ((qSection === 'Riichi vs Dama' || qSection === 'Endgame & Placement') && Array.isArray(chForAlign.kpis) && Array.isArray(chForAlign.svg?.groups)) {
      const extractPcts = (txt) => [...String(txt || '').matchAll(/\b\d+(?:\.\d+)?%/g)].map((m) => m[0]);
      const hououGrp = chForAlign.svg.groups.find((g) => /houou/i.test(g.title || ''));
      if (hououGrp) {
        const hououPcts = new Set(extractPcts(JSON.stringify(hououGrp)));
        for (const roomName of ['Throne', 'Jade']) {
          const roomRe = new RegExp(roomName, 'i');
          const kpi = chForAlign.kpis.find((k) => roomRe.test(k.room || ''));
          const grp = chForAlign.svg.groups.find((g) => roomRe.test(g.title || ''));
          if (!kpi || !grp) continue;
          const grpPcts = new Set(extractPcts(JSON.stringify(grp)));
          if (grpPcts.size === 0) continue;
          for (const pct of extractPcts(kpi.delta || '')) {
            if (parseFloat(pct) <= 0 || parseFloat(pct) >= 100) continue;
            if (hououPcts.has(pct) && !grpPcts.has(pct)) {
              err(`chart.kpis ("${kpi.room}") delta copies Houou percentage "${pct}" instead of ${roomName}'s own svg.groups figure`);
            }
          }
        }
      }
    }

    // k.5: Chart threat / rank / Riichi-count / PF_H5 Dealer-vs-Child alignment
    {
      const chHeadK5 = [chForAlign.slide_title || '', chForAlign.svg?.title || '', chForAlign.controls || ''].join('\n');
      const chTitlePlusHighlighted = [
        chForAlign.slide_title || '',
        chForAlign.svg?.title || '',
        ...(chForAlign.svg?.groups || []).flatMap((g) =>
          (g.rows || []).filter((r) => r.highlight).map((r) => `${g.title || ''} ${r.label || ''}`)
        ),
      ].join('\n');
      const hasTwoRiichiComp = /\b(?:0|1)\s*vs\.?\s*2\+?|\b2\+?\s*vs\.?\s*(?:0|1)\b/i.test(chTitlePlusHighlighted);
      if (!hasTwoRiichiComp && /\b(?:two|double|2\+?)[-\s]+riichi\b(?!\s*sticks?)/i.test(chTitlePlusHighlighted) && riichiSeats.length <= 1) {
        err(`Chart threat-count mismatch (Check k.5): Two/Double Riichi chart used on board with ${riichiSeats.length} active Riichi(s)`);
      }

      if (pSeat && typeof pSeat.rank === 'number') {
        const scrubbedRankSrc = chHeadK5
          .replace(/\b[1-4](?:st|nd|rd|th)-place\s+(?:rate|drop|capture|gain|finish|avoidance|risk|probability|cliff)\b/gi, '')
          .replace(/\b(?:direct\s+)?(?:ron|hit|win)\b[^.\n]{0,30}\bfrom\s+[1-4](?:st|nd|rd|th)(?:\s+place)?\b/gi, '')
          .replace(/\bwhen\s+[1-4](?:st|nd|rd|th)\s+riichi\b/gi, '');
        const subjRankRe = /(\([1-4](?:st|nd|rd|th)\s+place\)|\b[1-4](?:st|nd|rd|th)-place\s+Riichi\s+rate\b|\bfrom\s+[1-4](?:st|nd|rd|th)\b|\bwhen\s+[1-4](?:st|nd|rd|th)\b)/gi;
        const matchedRanks = new Set();
        let rm;
        while ((rm = subjRankRe.exec(scrubbedRankSrc)) !== null) {
          const dm = /([1-4])(?:st|nd|rd|th)/.exec(rm[0]);
          if (dm) matchedRanks.add(Number(dm[1]));
        }
        if (matchedRanks.size > 0 && !matchedRanks.has(pSeat.rank)) {
          err(`Chart rank mismatch (Check k.5): subject-rank phrases lock onto [${[...matchedRanks].join(',')}] while Player is rank ${pSeat.rank}`);
        }
      }

      if (qSection === 'Endgame & Placement' && pMeldCount > 0 && /\briichi\s+rate\b/i.test(`${chForAlign.slide_title || ''}\n${chForAlign.svg?.title || ''}`)) {
        err(`Chart capability mismatch (Check k.5): Endgame & Placement "Riichi rate" chart used on open-meld Player hand (${pMeldCount} meld(s))`);
      }

      if (/\bPF_H5\b/i.test(JSON.stringify([chForAlign, q.meta?.finding_ref]))) {
        const oppDealerRiichi = riichiSeats.some((r) => r.is_dealer);
        const playerIsDealer = Boolean(pSeat?.is_dealer);
        const primaryCohortStr = [
          chForAlign.slide_title || '',
          chForAlign.svg?.title || '',
          ...(chForAlign.svg?.groups || []).flatMap((g) => {
            const hl = (g.rows || []).filter((r) => r.highlight).map((r) => r.label || '');
            return hl.length > 0 ? [g.title || '', ...hl] : [];
          }),
        ].join('\n');
        const hasChildVsDealer = /\bchild\s+vs\.?\s+dealer\b/i.test(primaryCohortStr);
        const hasDealerVsChild = /\b(?:def)?dealer\s+vs\.?\s+child\b|\bdealer\s+push\b/i.test(primaryCohortStr);
        const hasChildVsChild = /\bchild\s+vs\.?\s+child\b/i.test(primaryCohortStr);
        const cohortCount = [hasChildVsDealer, hasDealerVsChild, hasChildVsChild].filter(Boolean).length;
        if (cohortCount === 1) {
          if (hasChildVsDealer && (playerIsDealer || !oppDealerRiichi)) {
            err(`PF_H5 Dealer/Child mismatch (Check k.5): chart primary cohort is "Child vs Dealer", but player.is_dealer=${playerIsDealer}, oppDealerRiichi=${oppDealerRiichi}`);
          }
          if (hasDealerVsChild && !playerIsDealer) {
            err(`PF_H5 Dealer/Child mismatch (Check k.5): chart primary cohort is "Dealer vs Child", but player.is_dealer=${playerIsDealer}`);
          }
          if (hasChildVsChild && (playerIsDealer || oppDealerRiichi)) {
            err(`PF_H5 Dealer/Child mismatch (Check k.5): chart primary cohort is "Child vs Child", but player.is_dealer=${playerIsDealer}, oppDealerRiichi=${oppDealerRiichi}`);
          }
        } else if (cohortCount > 1 && !(hasDealerVsChild && playerIsDealer && !oppDealerRiichi)) {
          // If multiple conflicting cohorts are claimed on primary/highlighted rows, verify at least one matches
          const anyMatch = (hasChildVsDealer && !playerIsDealer && oppDealerRiichi)
            || (hasDealerVsChild && playerIsDealer && !oppDealerRiichi)
            || (hasChildVsChild && !playerIsDealer && !oppDealerRiichi);
          if (!anyMatch) {
            err(`PF_H5 Dealer/Child mismatch (Check k.5): none of chart primary cohorts match player.is_dealer=${playerIsDealer}, oppDealerRiichi=${oppDealerRiichi}`);
          }
        }
      }
    }

    // (l) Push/Fold Non-Dominance on Push/Fold Judgement (Rule A)
    if (qSection === 'Push/Fold Judgement' && !isCallOffer && recOpt && (recOpt.action === 'Dahai' || recOpt.action === 'Reach') && recBt) {
      const getKabeStatus = (bt) => {
        const m = /^([1-9])([mps])$/.exec(bt);
        if (!m) return { fullVsAll: false, halfOnly: false, anyOneChanceOrKabe: false };
        const spec = RYANMEN_KABE_SIDES[Number(m[1])];
        const suit = m[2];
        if (spec.single) {
          const maxVis = Math.max(...spec.single.map((r) => visCounts.get(`${r}${suit}`) || 0));
          return { fullVsAll: maxVis >= 4, halfOnly: false, anyOneChanceOrKabe: maxVis >= 3 };
        }
        const lowVis = Math.max(...spec.low.map((r) => visCounts.get(`${r}${suit}`) || 0));
        const highVis = Math.max(...spec.high.map((r) => visCounts.get(`${r}${suit}`) || 0));
        const lowKabe = lowVis >= 4;
        const highKabe = highVis >= 4;
        const lowSujiT = `${spec.lowSuji}${suit}`;
        const highSujiT = `${spec.highSuji}${suit}`;
        const fullVsAll = riichiSeats.length > 0
          ? riichiSeats.every((r) => {
              const gs = genByRole.get(r.role);
              return gs.has(bt) || ((lowKabe || gs.has(lowSujiT)) && (highKabe || gs.has(highSujiT)));
            })
          : (lowKabe && highKabe);
        const halfOnly = (lowKabe || highKabe) && !fullVsAll;
        return { fullVsAll, halfOnly, anyOneChanceOrKabe: Math.max(lowVis, highVis) >= 3 };
      };
      const hasFullKabe = (bt) => getKabeStatus(bt).fullVsAll;
      const hasHalfKabe = (bt) => getKabeStatus(bt).halfOnly;
      const isHalfSujiVsAll = (bt) => riichiSeats.length > 0 && riichiSeats.every((r) => {
        const gs = genByRole.get(r.role);
        return gs.has(bt) || isFullSujiVs(bt, gs) || isHalfSujiVs(bt, gs);
      });
      const isRawMusujiTile = (bt) => {
        if (HONORS.has(bt)) return false;
        if (riichiSeats.some((r) => genByRole.get(r.role).has(bt) || isFullSujiVs(bt, genByRole.get(r.role)) || isHalfSujiVs(bt, genByRole.get(r.role)))) return false;
        if (getKabeStatus(bt).anyOneChanceOrKabe) return false;
        return true;
      };
      const genRiichiSeats = (bt) => riichiSeats.filter((r) => genByRole.get(r.role).has(bt));
      const openSafeCount = (bt) => openSeats.filter((o) => openGenByRole.get(o.role).has(bt)).length;
      const doraSetP = new Set((bh.dora_tiles || []).map(BASE_TILE));
      const yakuhaiHonorsP = new Set(['P', 'F', 'C', bh.round_wind, ...riichiSeats.map((r) => r.wind)].filter(Boolean));
      const riichiDangerScore = (rawTile) => {
        const bt = BASE_TILE(rawTile);
        const isDoraTile = doraSetP.has(bt) || /^0[mps]$/.test(rawTile);
        const doraPen = isDoraTile ? 8 : 0;
        if (isAllGen(bt) || is4OutHonor(bt)) return 0;
        if (HONORS.has(bt)) {
          const vis = visCounts.get(bt) || 0;
          const yakuPen = yakuhaiHonorsP.has(bt) ? 8 : 0;
          if (vis >= 3) return 10 + doraPen;
          if (vis === 2) return 22 + yakuPen + doraPen;
          if (vis === 1) return 34 + yakuPen + doraPen;
          return 44 + yakuPen + doraPen;
        }
        const m = /^([1-9])([mps])$/.exec(bt);
        const n = m ? Number(m[1]) : 5;
        const kSt = getKabeStatus(bt);
        if (isFullSujiVsAll(bt) || kSt.fullVsAll) {
          const base = isFullSujiVsAll(bt)
            ? ((n === 1 || n === 9) ? 8 : (n >= 4 && n <= 6) ? 12 : (n === 2 || n === 8) ? 14 : 18)
            : ((n === 1 || n === 9) ? 14 : (n === 2 || n === 8) ? 16 : (n === 3 || n === 7) ? 18 : 22);
          return base + doraPen;
        }
        if (isHalfSujiVsAll(bt) || kSt.halfOnly) {
          return (kSt.anyOneChanceOrKabe ? 34 : 42) + doraPen;
        }
        const rankBase = (n === 1 || n === 9) ? 30 : (n === 2 || n === 8) ? 50 : (n === 3 || n === 7) ? 60 : 75;
        const oneCBonus = kSt.anyOneChanceOrKabe ? -12 : 0;
        return rankBase + oneCBonus + doraPen;
      };

      // Case 1: Recommended play is a Push (keeps <= playerCurShanten, <= 1) vs listed Fold option(s)
      if (recPostSh <= 1 && recPostSh <= playerCurShanten) {
        const foldOpts = (qSec.options || []).filter((o) =>
          !o.is_recommended &&
          o.action === 'Dahai' &&
          (postDiscardShanten(o.tile) > playerCurShanten || /^\s*fold\b/i.test(o.title || '') || /\bbreak\s+(?:tenpai|shape|hand)\b|\babandon\b/i.test(`${o.title || ''} ${o.subtitle || ''}`))
        );
        for (const fOpt of foldOpts) {
          const fBt = BASE_TILE(fOpt.tile);
          const recGenSet = new Set(genRiichiSeats(recBt).map((r) => r.role));
          const fGenSet = new Set(genRiichiSeats(fBt).map((r) => r.role));
          const recGenCoversFold = [...fGenSet].every((r) => recGenSet.has(r));
          const recStrictlyMoreGen = recGenCoversFold && recGenSet.size > fGenSet.size;

          if (riichiSeats.length > 0) {
            if ((isAllGen(recBt) || is4OutHonor(recBt)) && !isAllGen(fBt) && !is4OutHonor(fBt)) {
              err(`Push/Fold dominance violation: recommended push ${recOpt.id} (${recOpt.tile}) is ALL_GENBUTSU/4-out-honor while fold option ${fOpt.id} (${fOpt.tile}) is unsafe`);
              break;
            }
            if (recStrictlyMoreGen) {
              err(`Push/Fold dominance violation: recommended push ${recOpt.id} (${recOpt.tile}) is genbutsu vs more Riichis than fold option ${fOpt.id} (${fOpt.tile})`);
              break;
            }
            if ((isFullSujiVsAll(recBt) || hasFullKabe(recBt) || hasHalfKabe(recBt)) && isRawMusujiTile(fBt) && fGenSet.size === 0) {
              const kind = isFullSujiVsAll(recBt) ? 'full-suji' : hasFullKabe(recBt) ? 'full-ryanmen-kabe' : 'half-kabe';
              err(`Push/Fold dominance violation: recommended push ${recOpt.id} (${recOpt.tile}) has ${kind} safety while fold option ${fOpt.id} (${fOpt.tile}) is raw musuji`);
              break;
            }
            const recRisk = riichiDangerScore(recOpt.tile);
            const fRisk = riichiDangerScore(fOpt.tile);
            const isMawashiVsBetaoriTie = q.meta?.stat_family === 'pf_mawashi_keep_1shanten_vs_betaori'
              && recRisk === 0
              && fRisk === 0
              && openSafeCount(recBt) === openSafeCount(fBt);
            if (!isMawashiVsBetaoriTie && recGenCoversFold && openSafeCount(recBt) >= openSafeCount(fBt) && (recRisk < fRisk || (recRisk === fRisk && (recRisk <= 45 || openSafeCount(recBt) > openSafeCount(fBt))))) {
              err(`Push/Fold dominance violation: recommended push ${recOpt.id} (${recOpt.tile}, risk=${recRisk}) is safer-or-tied than fold option ${fOpt.id} (${fOpt.tile}, risk=${fRisk})`);
              break;
            }
          } else if (openSeats.length > 0) {
            const recOpen = openSafeCount(recBt);
            const fOpen = openSafeCount(fBt);
            const recOpenDanger = riichiDangerScore(recOpt.tile);
            const fOpenDanger = riichiDangerScore(fOpt.tile);
            if (recOpen > fOpen || (recOpen === fOpen && (recOpenDanger < fOpenDanger || (recOpenDanger === fOpenDanger && recOpenDanger <= 45)))) {
              err(`Push/Fold dominance violation: recommended push ${recOpt.id} (${recOpt.tile}) is safer-or-tied than fold option ${fOpt.id} (${fOpt.tile}) vs open threat`);
              break;
            }
          }
        }
      }

      // Case 2: Recommended play is a Fold (recPostSh > playerCurShanten) dominated by a lower-shanten equally/more safe option
      if (recPostSh > playerCurShanten) {
        const recGenSet = new Set(genRiichiSeats(recBt).map((r) => r.role));
        const recOpen = openSafeCount(recBt);
        const recRisk = riichiDangerScore(recOpt.tile);
        const isStaleBoard = /\bpre-tedashi\b|\bbefore\s+[^.\n]*tedashi\b/i.test(`${briefText}\n${qSec.guided_focus?.tag || ''}\n${revWarnEditorial}`);
        for (const alt of qSec.options || []) {
          if (alt.is_recommended || alt.action !== 'Dahai') continue;
          const altSh = postDiscardShanten(alt.tile);
          if (altSh >= recPostSh) continue;
          const altBt = BASE_TILE(alt.tile);
          const altGenSet = new Set(genRiichiSeats(altBt).map((r) => r.role));
          const altCoversRec = [...recGenSet].every((r) => altGenSet.has(r));
          if (riichiSeats.length > 0) {
            if (altCoversRec && openSafeCount(altBt) >= recOpen && riichiDangerScore(alt.tile) <= recRisk && !isStaleBoard) {
              err(`Push/Fold dominated fold: recommended fold ${recOpt.id} (${recOpt.tile}, sh=${recPostSh}) is dominated by safer/tied lower-shanten option ${alt.id} (${alt.tile}, sh=${altSh})`);
              break;
            }
          } else if (openSeats.length > 0) {
            const altOpen = openSafeCount(altBt);
            const altHasClearSafety = is4OutHonor(altBt) || hasFullKabe(altBt) || (HONORS.has(altBt) && (visCounts.get(altBt) || 0) >= 2);
            const recHasClearSafety = is4OutHonor(recBt) || hasFullKabe(recBt) || (HONORS.has(recBt) && (visCounts.get(recBt) || 0) >= 2);
            if (altOpen > recOpen || (altOpen === recOpen && altHasClearSafety && !recHasClearSafety)) {
              err(`Push/Fold dominated fold: recommended fold ${recOpt.id} (${recOpt.tile}, sh=${recPostSh}) is dominated by safer/tied lower-shanten option ${alt.id} (${alt.tile}, sh=${altSh}) vs open threat`);
              break;
            }
          }
        }
      }
    }
  }

  // Anti-spoiler check on Question slide fields (no game_id, meta.title, or meta.category leaks)
  const qStrings = collectStrings(q.question).join('\n');
  const gameId = q.source?.game_id;
  if (/gm-00a9/i.test(qStrings) || (gameId && qStrings.includes(gameId))) {
    err('Spoiler detected: real game/log ID appears inside question.* fields');
  }
  const qVisibleStrings = collectStrings([q.question.brief, q.question.options, q.question.guided_focus, q.question.guided_hint]).join('\n').toLowerCase();
  if (q.meta?.title && qVisibleStrings.includes(q.meta.title.toLowerCase())) {
    err(`Spoiler detected: meta.title ("${q.meta.title}") appears inside question.brief/options`);
  }
  if (q.meta?.category && qVisibleStrings.includes(q.meta.category.toLowerCase())) {
    err(`Spoiler detected: meta.category ("${q.meta.category}") appears inside question.brief/options`);
  }

  // Reveal checks & semantic spotlight bounds
  const rev = q.reveal;
  if (!rev.verdict_headline) err('Missing reveal.verdict_headline');
  if (!rev.outcome_text) err('Missing reveal.outcome_text');
  if (typeof rev.trap_label !== 'string' || !rev.trap_label.trim()) {
    err('reveal.trap_label must be a non-empty string');
  } else if (/\bhigher-risk\s+choice\s+compared\s+with\b/i.test(rev.trap_label)) {
    err('reveal.trap_label uses banned boilerplate "higher-risk choice compared with"');
  }
  if (typeof rev.verdict_sub === 'string' && rev.verdict_sub.trim()) {
    const vSents = rev.verdict_sub
      .replace(/\bvs\./gi, 'vs__')
      .split(/(?<!\d)\.\s+(?=[A-Z0-9(])/)
      .map((s) => s.replace(/vs__/g, 'vs.').replace(/\.+$/, '').replace(/\s+/g, ' ').trim())
      .filter((s) => s.length >= 15);
    for (let si = 1; si < vSents.length; si++) {
      if (vSents[si].toLowerCase() === vSents[si - 1].toLowerCase()) {
        err(`reveal.verdict_sub contains consecutive duplicate sentence: "${vSents[si].slice(0, 80)}"`);
        break;
      }
    }
  }
  if (!Array.isArray(rev.hidden_hands)) err('reveal.hidden_hands must be an array');
  else {
    for (const hh of rev.hidden_hands) {
      if (!seatByIdx[hh.seat]) err(`reveal.hidden_hands references invalid seat ${hh.seat}`);
    }
  }
  if (!Array.isArray(rev.spotlights) || rev.spotlights.length === 0) {
    err('Missing reveal.spotlights');
  } else {
    for (let spi = 0; spi < rev.spotlights.length; spi++) {
      if (typeof rev.spotlights[spi]?.pin !== 'number' || !Number.isFinite(rev.spotlights[spi].pin)) {
        err(`reveal.spotlights[${spi}].pin must be a finite number, got ${JSON.stringify(rev.spotlights[spi]?.pin)}`);
      }
    }
    const seenCoords = new Map();
    const usedPlayerCopies = new Map();
    const playerHand = seatByRole.player?.concealed_hand || [];
    const validateSpotTarget = (target, pinLabel, isExtra) => {
      if (!target || typeof target !== 'object') {
        err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} must be an object`);
        return;
      }
      if (!target.seat) return;
      if (target.seat === 'center') {
        if (seenCoords.has('center')) {
          err(`Duplicate spotlight target "center" on pin #${pinLabel} (already used by pin #${seenCoords.get('center')})`);
        } else {
          seenCoords.set('center', pinLabel);
        }
        return;
      }
      const st = seatByRole[target.seat];
      if (!st) {
        err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} references invalid seat role "${target.seat}"`);
        return;
      }
      const hasCoord = target.pond_index !== undefined || target.meld_index !== undefined || target.player_tile !== undefined;
      if (isExtra && !hasCoord) {
        err(`Spotlight #${pinLabel} extra_target on seat "${target.seat}" must specify pond_index, meld_index, or player_tile`);
        return;
      }
      if (target.pond_index !== undefined) {
        if (!Number.isInteger(target.pond_index) || target.pond_index < 0 || target.pond_index >= st.pond.length) {
          err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} pond_index ${target.pond_index} out of bounds (pond len ${st.pond.length})`);
        } else {
          const key = `pond:${target.seat}:${target.pond_index}`;
          if (seenCoords.has(key)) {
            err(`Duplicate spotlight target "${key}" on pin #${pinLabel} (already used by pin #${seenCoords.get(key)})`);
          } else {
            seenCoords.set(key, pinLabel);
          }
        }
      }
      if (target.meld_index !== undefined) {
        if (!Number.isInteger(target.meld_index) || target.meld_index < 0 || target.meld_index >= st.melds.length) {
          err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} meld_index ${target.meld_index} out of bounds (melds len ${st.melds.length})`);
        } else {
          const key = `meld:${target.seat}:${target.meld_index}`;
          if (seenCoords.has(key)) {
            err(`Duplicate spotlight target "${key}" on pin #${pinLabel} (already used by pin #${seenCoords.get(key)})`);
          } else {
            seenCoords.set(key, pinLabel);
          }
        }
      }
      if (target.player_tile !== undefined) {
        if (!VALID_TILES.has(target.player_tile)) {
          err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} invalid player_tile "${target.player_tile}"`);
        } else {
          const totalCopies = playerHand.filter((t) => t === target.player_tile).length;
          const prevUsed = usedPlayerCopies.get(target.player_tile) || 0;
          if (prevUsed >= totalCopies) {
            err(`Spotlight #${pinLabel}${isExtra ? ' extra_target' : ''} targets player_tile "${target.player_tile}" copy #${prevUsed + 1}, but Player only holds ${totalCopies}`);
          } else {
            usedPlayerCopies.set(target.player_tile, prevUsed + 1);
            seenCoords.set(`player_tile:${target.player_tile}:${prevUsed}`, pinLabel);
          }
        }
      }
    };

    const extractSpotNamedTiles = (txt) => {
      const scrubbed = String(txt || '')
        .replace(/\b(?:East|South|West|North)\s+(?:[1-4]|Dealer|round|seat)\b/gi, ' ')
        .replace(/\bOptions?\s+[A-F](?:\s*(?:,|\/|and|or|vs\.?)\s*[A-F])*\b/gi, ' ')
        .replace(/\b[A-F]\s*(?=:|\()/g, ' ')
        .replace(/\b[A-F]\s*(?:\/|vs\.?)\s*[A-F]\b/g, ' ');
      const res = new Set();
      const honorWords = [
        [/\b(?:\*?East)\b/gi, 'E'], [/\b(?:\*?South)\b/gi, 'S'], [/\b(?:\*?West)\b/gi, 'W'], [/\b(?:\*?North)\b/gi, 'N'],
        [/\bhaku\b|\bwhite\s+(?:dragon|tile|pair|triplet)\b/gi, 'P'],
        [/\bhatsu\b|\bgreen\s+(?:dragon|tile|pair|triplet)\b/gi, 'F'],
        [/\bchun\b|\bred\s+(?:dragon|tile|pair|triplet)\b/gi, 'C'],
      ];
      for (const [re, code] of honorWords) {
        if (re.test(scrubbed)) res.add(code);
      }
      for (const m of scrubbed.matchAll(/\b([0-9][mps]|[ESWNPFC])\b/g)) {
        res.add(BASE_TILE(m[1]));
      }
      return [...res];
    };
    const spotSuitOrCode = (bt) => (/[mps]$/.test(bt) ? bt.slice(-1) : bt);

    for (const sp of rev.spotlights) {
      validateSpotTarget(sp, sp.pin, false);
      if (sp.extra_targets !== undefined) {
        if (!Array.isArray(sp.extra_targets)) {
          err(`Spotlight #${sp.pin} extra_targets must be an array`);
        } else {
          if (1 + sp.extra_targets.length > 3) {
            err(`Spotlight #${sp.pin} has ${1 + sp.extra_targets.length} total targets (max 3 allowed to prevent clutter)`);
          }
          for (const et of sp.extra_targets) {
            validateSpotTarget(et, sp.pin, true);
          }
        }
      }
      const pondTgts = [sp, ...(Array.isArray(sp.extra_targets) ? sp.extra_targets : [])]
        .filter((t) => t && t.seat && t.seat !== 'player' && t.seat !== 'center' && Number.isInteger(t.pond_index));
      if (pondTgts.length > 0) {
        const spTitle = String(sp.title || '');
        const spBody = String(sp.body || '');
        const pinnedEntries = pondTgts.map((t) => seatByRole[t.seat]?.pond?.[t.pond_index]).filter(Boolean);
        if (pinnedEntries.length > 0 && !/\b(?:untouched\s+suit|off-?suit)\b/i.test(`${spTitle} ${spBody}`)) {
          const riichiTitleM = /\bRiichi\s+Tile\s*\(\*?([0-9][mps]|[ESWNPFC]|East|South|West|North|Haku|Hatsu|Chun)\)/i.exec(spTitle);
          const fourCopM = /\bFour\s+Copies\s+of\s+([0-9][mps]|[ESWNPFC]|East|South|West|North|Haku|Hatsu|Chun)\b/i.exec(spTitle);
          const namedInTitle = extractSpotNamedTiles(spTitle);
          const namedInScope = namedInTitle.length > 0 ? namedInTitle : extractSpotNamedTiles(spBody);
          if (riichiTitleM) {
            const exp = extractSpotNamedTiles(riichiTitleM[1])[0];
            if (exp && !pinnedEntries.some((pe) => BASE_TILE(pe.tile) === exp && pe.is_riichi_tile)) {
              err(`Spotlight #${sp.pin} title names Riichi tile "${riichiTitleM[1]}", but pinned pond tile(s) [${pinnedEntries.map((pe) => pe.tile).join(',')}] do not match`);
            }
          } else if (fourCopM) {
            const exp = extractSpotNamedTiles(fourCopM[1])[0];
            if (exp && !pinnedEntries.some((pe) => BASE_TILE(pe.tile) === exp)) {
              err(`Spotlight #${sp.pin} title names "Four Copies of ${fourCopM[1]}", but pinned pond tile(s) [${pinnedEntries.map((pe) => pe.tile).join(',')}] do not match`);
            }
          } else if (namedInScope.length > 0) {
            const namedKeys = new Set(namedInScope.map(spotSuitOrCode));
            const matchesAnySuit = pinnedEntries.some((pe) => namedKeys.has(spotSuitOrCode(BASE_TILE(pe.tile))));
            if (!matchesAnySuit) {
              err(`Spotlight #${sp.pin} tile-identity mismatch: title/body names [${namedInScope.join(',')}], but pinned pond tile(s) [${pinnedEntries.map((pe) => pe.tile).join(',')}] share neither tile nor suit`);
            }
          }
        }
      }
    }
  }

  // (e) Distractor explanation coverage in reveal (verdict_sub, trap_label, spotlights[].title/body)
  if (Array.isArray(qSec.options) && rev) {
    const revTexts = [
      rev.verdict_sub || '',
      rev.trap_label || '',
      ...(Array.isArray(rev.spotlights) ? rev.spotlights.flatMap((sp) => [sp.title || '', sp.body || '']) : []),
    ].join('\n');
    for (const opt of qSec.options) {
      if (opt.is_recommended) continue;
      const id = opt.id;
      const distRe = new RegExp(
        `(?:^|[^A-Za-z0-9/])(?:` +
          `Option\\s+${id}\\b|` +
          `${id}\\s*[:(]|` +
          `${id}\\s+[0-9][mps]\\b|` +
          `(?:[A-F]\\/)*${id}(?:\\/[A-F])+(?=$|[^A-Za-z0-9/])|` +
          `(?:[A-F]\\/)+${id}(?:\\/[A-F])*(?=$|[^A-Za-z0-9/])|` +
          `${id}\\s+(?:or|and)\\s+[A-F]\\b|` +
          `\\b[A-F]\\s+(?:or|and)\\s+${id}\\b` +
        `)|(?<![A-F]\\s)\\(${id}\\)`
      );
      if (!distRe.test(revTexts)) {
        err(`Reveal lacks explicit formatted explanation for non-recommended option ${id} (${opt.tile}${opt.action ? ` ${opt.action}` : ''})`);
      }
    }
  }

  // (h) Chart & Cheatsheet required keys + graph-to-answer comparison rows & highlight + PF_H6 4th-rate check
  const ch = q.chart;
  if (!ch.slide_title || !Array.isArray(ch.kpis) || ch.kpis.length !== 3) {
    err('chart.slide_title and exactly 3 chart.kpis are required');
  } else {
    for (let ki = 0; ki < ch.kpis.length; ki++) {
      const kpi = ch.kpis[ki];
      if (!kpi || typeof kpi !== 'object') {
        err(`chart.kpis[${ki}] must be an object`);
        continue;
      }
      if (typeof kpi.headline !== 'string' || !kpi.headline.trim()) {
        err(`chart.kpis[${ki}] requires non-empty string "headline" (do not use "value")`);
      }
      if (typeof kpi.color !== 'string' || !kpi.color.trim()) {
        err(`chart.kpis[${ki}] requires non-empty string "color"`);
      }
      if (typeof kpi.delta_good !== 'boolean') {
        err(`chart.kpis[${ki}] requires boolean "delta_good"`);
      }
    }
    const isWave0Legacy = /^q(?:0?\d{1,2}|100|101)_/i.test(path.basename(q.author_notes?.legacy_file || fileLabel));
    const isExplicitlyPooled = /\b(?:pooled|combined|all\s+3\s+rooms?|99k|2\.60m|2\.6m)\b|\[c[1-4]\]/i.test(JSON.stringify([ch, q.meta?.finding_ref]));
    if (!isWave0Legacy && !isExplicitlyPooled) {
      const kpiRoomsStr = ch.kpis.map((k) => k.room || '').join(' | ');
      if (!/houou/i.test(kpiRoomsStr) || !/throne/i.test(kpiRoomsStr) || !/jade/i.test(kpiRoomsStr)) {
        err('chart.kpis must show 3 strictly separate room cards (Houou, Throne, Jade) unless explicitly pooled ([C1]..[C4])');
      } else {
        for (const kpi of ch.kpis) {
          const kTxt = `${kpi.room || ''} ${kpi.headline || ''} ${kpi.delta || ''} ${kpi.sub || ''}`;
          if (!/\b(?:n|nboth)\s*=\s*[0-9]/i.test(kTxt) && !/\b[0-9]+(?:\.[0-9]+)?[km]\b|\b[0-9]{1,3}(?:,[0-9]{3})+\s+(?:games|riichis|hands|pairs|spots)\b/i.test(kTxt)) {
            err(`chart.kpis ("${kpi.room}") lacks sample size (n = ...)`);
          }
        }
      }
    }
  }
  if (!ch.svg || !Array.isArray(ch.svg.groups) || ch.svg.groups.length === 0) {
    err('chart.svg.groups must be a non-empty array');
  } else {
    const isWave0Legacy = /^q(?:0?\d{1,2}|100|101)_/i.test(path.basename(q.author_notes?.legacy_file || fileLabel));
    const isExplicitlyPooled = /\b(?:pooled|combined|all\s+3\s+rooms?|99k|2\.60m|2\.6m)\b|\[c[1-4]\]/i.test(JSON.stringify([ch, q.meta?.finding_ref]));
    let totalChartRows = 0;
    let hasChartHighlight = false;
    let maxAbsRowVal = 0;
    for (const grp of ch.svg.groups) {
      if (!isWave0Legacy && !isExplicitlyPooled && /(?:throne|houou)\s*(?:&|\/|and|\+)\s*jade|(?:houou)\s*(?:&|\/|and|\+)\s*throne/i.test(grp.title || '')) {
        err(`chart.svg.groups merges rooms ("${grp.title}") instead of reporting Houou, Throne, and Jade separately`);
      }
      for (const row of grp.rows || []) {
        totalChartRows++;
        if (typeof row.color !== 'string' || !row.color.trim()) {
          err(`chart.svg.groups ("${grp.title || ''}") row "${row.label || ''}" requires non-empty string "color"`);
        }
        if (row.highlight === true) hasChartHighlight = true;
        const rv = Math.abs(Number(row.value) || 0);
        if (rv > maxAbsRowVal) maxAbsRowVal = rv;
      }
    }
    const xMaxNum = Number(ch.svg.x_max);
    if (Number.isFinite(xMaxNum) && xMaxNum > 0 && maxAbsRowVal > xMaxNum * 1.05) {
      err(`chart.svg.x_max overflow: max(|row.value|)=${maxAbsRowVal} exceeds x_max * 1.05 (${(xMaxNum * 1.05).toFixed(2)}, x_max=${xMaxNum})`);
    }
    if (String(ch.svg.unit || '').length > 16) {
      err(`chart.svg.unit ("${ch.svg.unit}") exceeds 16 chars (len=${String(ch.svg.unit || '').length}), risking x-axis tick label overlap`);
    }
    if (totalChartRows < 2) {
      err(`chart.svg.groups must contain >= 2 comparison rows (found ${totalChartRows})`);
    }
    if (!hasChartHighlight) {
      err('chart.svg.groups must have at least one row with highlight: true');
    }
  }
  if (/\bPF_H6\b/i.test(JSON.stringify([ch, q.meta?.finding_ref]))) {
    const pfChartText = JSON.stringify([ch.svg, ch.kpis, ch.table_rule]);
    const has4thFold = /\b(?:4th|fourth)\b/i.test(pfChartText) && /\bfold(?:_betaori|\s+betaori|\s+4th)?\b/i.test(pfChartText);
    if (!has4thFold) {
      err('PF_H6 chart must report Fold / Fold_Betaori 4th-place rate across Houou/Throne');
    }
  }

  // Chart-data consistency & standalone-safe upstream JSON cross-checks
  {
    const chartRefStr = JSON.stringify([q.meta?.finding_ref, ch.provenance, ch.slide_title, ch.kpis, ch.table_rule, ch.caveat]);
    for (const grp of ch.svg?.groups || []) {
      const rows = grp.rows || [];
      const rowVals = rows.map((r) => Number(r.value));
      if (rowVals.includes(60) && rowVals.includes(39)) {
        err(`Chart SVG group "${grp.title || ''}" uses hardcoded 60/39 dummy bar values`);
      }
      for (const r of rows) {
        const disp = String(r.display || '');
        if (/^\s*-\s*\d+(?:,\d{3})*(?:\.\d+)?(?:\s*(?:pp|pts?|%|EV))?(?:\s|$)/i.test(disp) && Number(r.value) > 0) {
          err(`Chart SVG row "${r.label || ''}" plots negative display "${disp}" as positive bar magnitude (${r.value})`);
        }
        if (/\[\s*-?\d[^,\]]*,\s*(?:\.{2,}|\?|N\/A)?\s*\]|\(\s*-?\d[^,\)]*,\s*\)/.test(disp)) {
          err(`Chart SVG row "${r.label || ''}" has truncated lower-bound interval "${disp}"`);
        }
      }
    }
    if (/\b(?:PF_H4|PF_H5|PF_H6|HE_2)\b/.test(JSON.stringify([q.meta?.finding_ref, ch.provenance, ch.slide_title]))) {
      const disclosed7d8d = /\b(?:7d\/8d|7-8d|7–8d|7\/8d|7d–8d|7d-8d)\b/i.test(JSON.stringify([ch.table_rule, ch.caveat, ch.kpis, ch.provenance]));
      if (!disclosed7d8d) {
        err('Houou_7d8d metric (PF_H4/PF_H5/PF_H6/HE_2) lacks explicit 7d/8d cohort label in chart table_rule/caveat/kpis');
      }
    }
    const isJadeNonFinalStudy = /\b(?:new_discovery|sideways_ukeire|furiten_riichi_dama|PF_H4|PF_H5|PF_H6|HE_2)\b/i.test(JSON.stringify([q.meta?.finding_ref, ch.provenance]));
    if (isJadeNonFinalStudy) {
      const jadeKpi = (ch.kpis || []).find((k) => /\bjade\b/i.test(k.room || ''));
      if (jadeKpi) {
        const jkStr = `${jadeKpi.headline || ''} ${jadeKpi.delta || ''} ${jadeKpi.sub || ''}`;
        if (/\bEV\b/i.test(jkStr) && !/\b(?:N\/A|n\/a)\b/.test(jkStr)) {
          const hasNfLabel = /\b(?:nf\s*EV|non-final(?:-round)?(?:\s*EV)?)\b/i.test(`${jkStr} ${ch.table_rule || ''} ${ch.caveat || ''}`);
          if (!hasNfLabel) {
            err(`Jade KPI reports EV ("${jadeKpi.headline}") on non-final-round dataset without "nf EV" / "non-final-round" disclosure`);
          }
        }
      }
    }

    if (upstream?.census) {
      const rcOffers = upstream.census.offers;
      if (rcOffers && /\b(?:offers|13\+\s*ukeire|-5\.64|-8\.54|-8\.09)\b/i.test(chartRefStr)) {
        const callRates = ['Houou', 'Throne', 'Jade']
          .map((rm) => rcOffers[rm]?.['2024']?.natural?.win?.p?.[3])
          .filter(Number.isFinite);
        for (const r of (ch.svg?.groups || []).flatMap((g) => g.rows || [])) {
          const txt = `${r.label || ''} ${r.display || ''}`;
          if (/\bpass\b/i.test(txt)) {
            const pctM = /(\d+(?:\.\d+)?)%/.exec(txt);
            if (pctM && callRates.some((cr) => Math.abs(cr - Number(pctM[1])) <= 0.15)) {
              err(`replay-census offers p[3] (Call rate ${pctM[1]}%) mislabeled as "Pass" in row "${txt}"`);
            }
          }
        }
      }
      const rcCallPrice = upstream.census.callPrice;
      if (rcCallPrice && /\bgenbutsu\b/i.test(chartRefStr) && /\b(?:callPrice|tenpai\s+call|632|605|656|694|842)\b/i.test(chartRefStr)) {
        const badOtherEv = ['Houou', 'Throne', 'Jade']
          .flatMap((rm) => [rcCallPrice[rm]?.['2024']?.main?.[12]?.net?.d?.[0], rcCallPrice[rm]?.['2024']?.main?.[15]?.net?.d?.[0]])
          .filter(Number.isFinite)
          .map((v) => Math.round(v));
        const goodGenEv = ['Houou', 'Throne', 'Jade']
          .flatMap((rm) => [rcCallPrice[rm]?.['2024']?.main?.[0]?.net?.d?.[0], rcCallPrice[rm]?.['2024']?.main?.[3]?.net?.d?.[0]])
          .filter(Number.isFinite)
          .map((v) => Math.round(v));
        const hlNums = (ch.kpis || []).flatMap((k) => [...String(k.headline || '').matchAll(/\b(\d+)\b/g)].map((m) => Number(m[1])));
        if (hlNums.some((n) => badOtherEv.includes(n)) && !hlNums.some((n) => goodGenEv.includes(n))) {
          err(`callPrice chart claims Genbutsu cohort while plotting main[12]/[15] "Other discard" EV [${hlNums.join(',')}] instead of main[0]/[3] Genbutsu EV [${goodGenEv.join(',')}]`);
        }
      }
    }
    if (upstream?.std?.bank?.yakSouthThirdClose && /\byakSouthThirdClose\b/i.test(String(q.meta?.finding_ref || ''))) {
      for (const kpi of ch.kpis || []) {
        if (/\b4th\b/i.test(`${kpi.headline || ''} ${kpi.delta || ''}`) && /\+\d+(?:\.\d+)?\s*pp\b/.test(String(kpi.headline || ''))) {
          err(`yakSouthThirdClose sign inversion: 4th-place rate change headline "${kpi.headline}" must not claim positive increase for Pon`);
        }
      }
    }
    if (upstream?.sideways && /\bsideways_ukeire\b/i.test(String(q.meta?.finding_ref || ''))) {
      for (const rm of ['Throne', 'Jade']) {
        const kpi = (ch.kpis || []).find((k) => new RegExp(`\\b${rm}\\b`, 'i').test(k.room || ''));
        if (kpi && /^\s*[+-]?0(?:\.0+)?\s*(?:%|pp|pts|EV)\b/i.test(String(kpi.headline || ''))) {
          err(`sideways_ukeire stale sentinel: ${rm} KPI headline "${kpi.headline}" prints 0 instead of N/A or measured value`);
        }
      }
    }
    if (upstream?.furiten && /\bfuriten_riichi_dama\b/i.test(String(q.meta?.finding_ref || ''))) {
      for (const rm of ['Throne', 'Jade']) {
        const kpi = (ch.kpis || []).find((k) => new RegExp(`\\b${rm}\\b`, 'i').test(k.room || ''));
        if (kpi && /^\s*[+-]?0(?:\.0+)?\s*(?:%|pp|pts|EV)\b/i.test(String(kpi.headline || ''))) {
          err(`furiten_riichi_dama stale sentinel: ${rm} KPI headline "${kpi.headline}" prints 0 instead of N/A or measured value`);
        }
      }
    }
  }

  // (o) chart.kpis vs chart.svg.groups & reveal.stat_preview numeric consistency (same-cohort/same-metric contradictions)
  if (Array.isArray(ch.kpis) && Array.isArray(ch.svg?.groups)) {
    const isWave0Kpi = /^q(?:0?\d{1,2}|100|101)_/i.test(path.basename(q.author_notes?.legacy_file || fileLabel));
    const isPooledKpi = /\b(?:pooled|combined|all\s+3\s+rooms?|99k|2\.60m|2\.6m)\b|\[c[1-4]\]/i.test(JSON.stringify([ch, q.meta?.finding_ref]));
    if (!isWave0Kpi && !isPooledKpi && /^\s*%/.test(String(ch.svg?.unit || ''))) {
      for (const room of ['Houou', 'Throne', 'Jade']) {
        const kpi = ch.kpis.find((k) => new RegExp(`\\b${room}\\b`, 'i').test(k.room || ''));
        const grp = ch.svg.groups.find((g) => new RegExp(`\\b${room}\\b`, 'i').test(g.title || '') && !/throne\s*[&/+]\s*jade|houou\s*[&/+]/i.test(g.title || ''));
        if (!kpi || !grp) continue;
        const kPcts = [...String(kpi.headline || '').matchAll(/(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1]));
        const gNums = [...new Set([
          ...(grp.rows || []).map((r) => Number(r.value)).filter(Number.isFinite),
          ...[...JSON.stringify(grp).matchAll(/(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1])),
        ])];
        if (kPcts.length > 0 && gNums.length > 0) {
          const unmatched = kPcts.filter((kp) => {
            if (gNums.some((gn) => Math.abs(gn - kp) <= 0.15)) return false;
            for (let i = 0; i < gNums.length; i++) {
              for (let j = i + 1; j < gNums.length; j++) {
                if (Math.abs(Math.abs(gNums[i] - gNums[j]) - kp) <= 0.2) return false;
              }
            }
            return true;
          });
          if (unmatched.length > 0) {
            err(`chart.kpis ("${kpi.room}") headline "${kpi.headline}" contradicts ${room} svg.groups percentages [${gNums.join(', ')}]`);
          }
        }
      }
    }
  }
  if (rev?.stat_preview?.headline && ch) {
    const spHl = String(rev.stat_preview.headline);
    const spPcts = [...spHl.matchAll(/(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1]));
    const spPps = [...spHl.matchAll(/(-?\d+(?:\.\d+)?)\s*pp\b/gi)].map((m) => Number(m[1]));
    const svgRowVals = (ch.svg?.groups || []).flatMap((g) => (g.rows || []).map((r) => Number(r.value)).filter(Number.isFinite));
    const chAllNums = [...JSON.stringify([ch.kpis, ch.svg, ch.table_rule, ch.caveat]).matchAll(/-?\d+(?:,\d{3})*(?:\.\d+)?/g)]
      .map((m) => Number(m[0].replace(/,/g, '')))
      .filter(Number.isFinite);
    const hasDerivedDiff = (target, tol) => {
      for (let i = 0; i < svgRowVals.length; i++) {
        for (let j = i + 1; j < svgRowVals.length; j++) {
          if (Math.abs(Math.abs(svgRowVals[i] - svgRowVals[j]) - target) <= tol) return true;
        }
      }
      return false;
    };
    const badSpPcts = spPcts.filter((p) => !chAllNums.some((cn) => Math.abs(cn - p) <= 0.15) && !hasDerivedDiff(p, 0.2));
    if (badSpPcts.length > 0) {
      err(`reveal.stat_preview.headline ("${spHl}") cites percentage(s) [${badSpPcts.join(', ')}%] absent from chart.kpis/svg`);
    }
    const badSpPps = spPps.filter((pp) => {
      const a = Math.abs(pp);
      return !chAllNums.some((cn) => Math.abs(Math.abs(cn) - a) <= 0.15) && !hasDerivedDiff(a, 0.25);
    });
    if (badSpPps.length > 0) {
      err(`reveal.stat_preview.headline ("${spHl}") cites pp delta(s) [${badSpPps.join(', ')} pp] absent from chart.kpis/svg`);
    }
  }

  // Extended Check (o): Cross-slide cohort/metric consistency (verdict_sub, trap_label, cheatsheet, difficulty_reason, HE_2 turn bands, Fold-vs-Push EV)
  if (ch && rev) {
    const chAllNumsExt = [...JSON.stringify([ch.kpis, ch.svg, ch.table_rule, ch.caveat, rev.stat_preview]).matchAll(/-?\d+(?:,\d{3})*(?:\.\d+)?/g)]
      .map((m) => Number(m[0].replace(/,/g, '')))
      .filter(Number.isFinite);
    const svgValsExt = (ch.svg?.groups || []).flatMap((g) => (g.rows || []).map((r) => Number(r.value)).filter(Number.isFinite));
    const hasChartNum = (target, tol) => {
      if (chAllNumsExt.some((cn) => Math.abs(Math.abs(cn) - Math.abs(target)) <= tol)) return true;
      for (let i = 0; i < svgValsExt.length; i++) {
        for (let j = i + 1; j < svgValsExt.length; j++) {
          if (Math.abs(Math.abs(svgValsExt[i] - svgValsExt[j]) - Math.abs(target)) <= tol) return true;
        }
      }
      return false;
    };

    // 1. HE_2 turn-band alignment across finding_ref, chart, reveal, and cheatsheet
    const isHe2Context = /\bHE_2\b/.test(JSON.stringify([q.meta?.finding_ref, ch.provenance, ch.slide_title, ch.svg?.title]));
    if (isHe2Context) {
      const extractSingleBand = (str) => {
        const s = String(str || '');
        if (/every\s+turn\s+band|all\s+(?:3|4)\s+turn\s+bands|across\s+T1-4/i.test(s)) return [];
        const norm = s.replace(/\bT13Plus\b/g, 'T13+');
        const matches = [...new Set([...norm.matchAll(/\b(T(?:1-4|5-8|9-12|13\+))/g)].map((m) => m[1]))];
        return matches.length === 1 ? matches : [];
      };
      const bandEntries = [
        ['meta.finding_ref', extractSingleBand(q.meta?.finding_ref)],
        ['chart.title/footnote', extractSingleBand(`${ch.slide_title || ''} ${ch.svg?.title || ''} ${ch.svg?.footnote || ''}`)],
        ['reveal.verdict_sub/trap_label', extractSingleBand(`${rev.verdict_sub || ''} ${rev.trap_label || ''}`)],
        ['cheatsheet.metric', extractSingleBand(q.cheatsheet?.metric || '')],
      ].filter(([, b]) => b.length === 1);
      const distinctBands = [...new Set(bandEntries.map(([, b]) => b[0]))];
      if (distinctBands.length > 1) {
        const detail = bandEntries.map(([lbl, b]) => `${lbl}=${b[0]}`).join(', ');
        err(`Check (o) HE_2 turn-band cohort mismatch (${detail})`);
      }
    }

    // 2. Signed EV, signed pp, and empirical % cross-check across verdict_sub, trap_label, cheatsheet.metric, difficulty_reason
    const proseTargets = [
      ['reveal.verdict_sub', rev.verdict_sub || ''],
      ['reveal.trap_label', rev.trap_label || ''],
      ['cheatsheet.metric', q.cheatsheet?.metric || ''],
      ['meta.difficulty_reason', q.meta?.difficulty_reason || ''],
    ];
    for (const [srcName, srcText] of proseTargets) {
      if (!srcText) continue;
      for (const m of srcText.matchAll(/(?<![0-9.])([+-]\s*\d{1,3}(?:,\d{3})+|[+-]\s*\d{3,5})\s*(?:pts?\s*)?(?:nf\s*)?EV\b/gi)) {
        const v = Number(m[1].replace(/[\s,]/g, ''));
        if (Number.isFinite(v) && !hasChartNum(v, 5)) {
          err(`Check (o) ${srcName} quotes "${m[0]}" absent from chart.kpis/svg/caveat`);
          break;
        }
      }
      for (const m of srcText.matchAll(/(?<![0-9.])([+-]\s*\d+(?:\.\d+)?)\s*pp\b/gi)) {
        const v = Number(m[1].replace(/\s/g, ''));
        if (Number.isFinite(v) && !hasChartNum(v, 0.25)) {
          err(`Check (o) ${srcName} quotes "${m[0]}" absent from chart.kpis/svg/caveat`);
          break;
        }
      }
      for (const m of srcText.matchAll(/(\d+(?:\.\d+)?)%\s+(?:vs\.?\s*\d+(?:\.\d+)?%\s+)?(?:win|4th|fourth|deal-in|DI|fold|push|kan|pon|chi|riichi|dama)\b/gi)) {
        const v = Number(m[1]);
        if (Number.isFinite(v) && !hasChartNum(v, 0.25)) {
          err(`Check (o) ${srcName} quotes "${m[0]}" absent from chart.kpis/svg/caveat`);
          break;
        }
      }
    }

    // 3. Stale difficulty_reason contradictions on Pon/Call EV and negative 4th-place reductions
    const diffReason = String(q.meta?.difficulty_reason || '');
    if (diffReason) {
      const recKpiHl = String(ch.kpis?.[0]?.headline || '');
      if (/-\d+(?:\.\d+)?\s*pp\s*(?:4th|fourth)/i.test(recKpiHl) && /\b(?:costing|loses?|drops?|gives?\s+up)\b[^.\n]{0,40}-\d+(?:\.\d+)?\s*pp/i.test(diffReason)) {
        err(`Check (o) meta.difficulty_reason inverts negative 4th-place reduction ("costing ... -pp") vs chart KPI "${recKpiHl}"`);
      }
      if (/\+\d+\s*EV\s*\(Pon\s*-\s*Pass\)/i.test(recKpiHl) && /\b(?:opening|calling|pon)\b[^.\n]{0,40}\byields?\s*-\d[\d,]*\s*EV\b/i.test(diffReason) && !/\bvs\.?\s*-\d|\bover\s+pass/i.test(diffReason)) {
        err(`Check (o) meta.difficulty_reason cites raw negative self-selected EV ("yields -EV") while chart KPI "${recKpiHl}" recommends Pon - Pass`);
      }
    }

    // 4. Highlighted Fold row showing worse EV than Push row without 4th-place / selection-bias justification
    const foldPushJustification = /\b(?:4th[-\s]?place|fourth[-\s]?place|4th\s+rate|selection\s+bias|self[-\s]?selected)\b/i.test(`${ch.table_rule || ''} ${ch.caveat || ''} ${ch.svg?.footnote || ''}`);
    if (!foldPushJustification) {
      for (const grp of ch.svg?.groups || []) {
        const rows = grp.rows || [];
        const extractRowEv = (r) => {
          const txt = `${r.display || ''} ${r.tag || ''}`;
          const em = /(-?\d[\d,]*)\s*(?:nf\s*)?EV\b/i.exec(txt);
          if (em) return Number(em[1].replace(/,/g, ''));
          if (/\b(?:EV|pts)\b/i.test(String(ch.svg?.unit || '')) && Number.isFinite(Number(r.value))) return Number(r.value);
          return null;
        };
        const foldRow = rows.find((r) => r.highlight === true && /\bfold\b/i.test(r.label || ''));
        const pushRow = rows.find((r) => r.highlight !== true && /\bpush\b/i.test(r.label || ''));
        if (foldRow && pushRow) {
          const fEv = extractRowEv(foldRow);
          const pEv = extractRowEv(pushRow);
          if (fEv !== null && pEv !== null && fEv < pEv) {
            err(`Check (o) chart.svg ("${grp.title || ''}") highlights Fold (${fEv} EV) below Push (${pEv} EV) without 4th-place rate or selection-bias justification`);
            break;
          }
        }
      }
    }
  }

  // (m) Phantom Ura-Dora & Han/Fu/Points replay/reveal math check
  const replayWhs = q.author_notes?.actual_replay?.winning_hands || [];
  let anyPhysicalValidUra = false;
  for (let wi = 0; wi < replayWhs.length; wi++) {
    const wh = replayWhs[wi];
    const yakuLower = (wh.yaku_names || []).map((y) => String(y).toLowerCase().trim());
    const wSeat = seatByIdx[wh.winner_seat] || null;
    const isWinnerRiichi = wh.is_riichi === true
      || yakuLower.includes('riichi')
      || yakuLower.includes('double_riichi')
      || yakuLower.includes('daburi')
      || Boolean(wSeat?.riichi?.declared);
    const uraInds = Array.isArray(wh.ura_indicators) ? wh.ura_indicators : [];

    // Score math check on winning_hands[]
    if (typeof wh.han === 'number' && typeof wh.fu === 'number' && typeof wh.base_hand_points === 'number' && wh.han >= 1 && wh.fu >= 20) {
      const wIsDealer = wh.winner_seat === bh.dealer_seat;
      const expPts = expectedRiichiBasePoints(wh.han, wh.fu, wIsDealer, wh.is_ron !== false);
      if (!expPts.includes(wh.base_hand_points)) {
        err(`actual_replay.winning_hands[${wi}] score mismatch: ${wh.han} han ${wh.fu} fu (dealer=${wIsDealer}, ron=${wh.is_ron !== false}) expects [${expPts.join('/')}] pts, got ${wh.base_hand_points}`);
      }
    }

    // Yaku minimum han consistency check (non-Riichi winners may call melds after decision turn, lowering open yaku by 1 han)
    const canBeOpen = !isWinnerRiichi;
    let minYakuSum = 0;
    let knownMinCount = 0;
    for (const yn of yakuLower) {
      const yh = yakuMinHan(yn, canBeOpen);
      if (yh !== null) {
        minYakuSum += yh;
        knownMinCount++;
      }
    }
    if (typeof wh.han === 'number' && wh.han > 0 && knownMinCount > 0 && minYakuSum > wh.han) {
      err(`actual_replay.winning_hands[${wi}] han mismatch: yaku [${yakuLower.join(', ')}] require >= ${minYakuSum} han, got han=${wh.han}`);
    }

    // Phantom uradora check
    const hasUraYaku = yakuLower.includes('uradora');
    if (hasUraYaku) {
      if (!isWinnerRiichi || uraInds.length === 0) {
        err(`Phantom "uradora" in actual_replay.winning_hands[${wi}]: isWinnerRiichi=${isWinnerRiichi}, ura_indicators=${JSON.stringify(uraInds)}`);
      } else if (wSeat && ((wSeat.riichi?.declared && uraInds.length === 1 && !yakuLower.some((y) => y.includes('rinshan'))) || wh.winning_turn === bh.turn)) {
        const uraTargets = uraInds.map(nextDoraFromIndicator);
        const handTiles = [
          ...(wSeat.concealed_hand || []),
          ...(wSeat.melds || []).flatMap((m) => m.tiles || []),
          ...(wh.winning_turn === bh.turn && wSeat.is_player ? [] : (wh.winning_tile ? [wh.winning_tile] : [])),
        ].filter(Boolean).map(BASE_TILE);
        const hits = handTiles.filter((t) => uraTargets.includes(t)).length;
        if (hits === 0) {
          err(`Phantom "uradora" in actual_replay.winning_hands[${wi}]: 0 physical hits in frozen hand against ura_indicators=[${uraInds.join(', ')}] (targets=[${uraTargets.join(', ')}])`);
        } else {
          anyPhysicalValidUra = true;
        }
      } else {
        anyPhysicalValidUra = true;
      }
    }
  }

  // Reveal Win-Type, Tsumo Rounded Points, Ura-dora & inline han-vs-yaku / Tsumo-split consistency checks
  if (replayWhs.length === 1 && rev) {
    const wh0 = replayWhs[0];
    const outcomeStr = String(rev.outcome_text || '');
    if (wh0.is_ron === true && /\bwon\s+by\s+tsumo\b/i.test(outcomeStr)) {
      err('actual_replay.winning_hands[0].is_ron=true, but reveal.outcome_text claims "won by Tsumo"');
    }
    if (wh0.is_ron === false && /\bwon\s+by\s+ron\b/i.test(outcomeStr)) {
      err('actual_replay.winning_hands[0].is_ron=false (Tsumo), but reveal.outcome_text claims "won by Ron"');
    }
    if (wh0.is_ron === false) {
      const tsumoRoundMap = new Map([[1100, '1,000'], [2700, '2,600'], [4000, '3,900'], [6000, '5,800'], [7900, '7,700']]);
      const unroundedStr = tsumoRoundMap.get(wh0.base_hand_points);
      if (unroundedStr) {
        const roundedStr = wh0.base_hand_points.toLocaleString('en-US');
        const actualPayStr = typeof wh0.actual_payment_received === 'number' ? wh0.actual_payment_received.toLocaleString('en-US') : '';
        const unroundedRe = new RegExp(`\\b${unroundedStr.replace(/,/g, ',?')}\\b`);
        const trueTotalRe = new RegExp(`\\b${roundedStr.replace(/,/g, ',?')}\\b`);
        const actualPayRe = actualPayStr ? new RegExp(`\\b${actualPayStr.replace(/,/g, ',?')}\\b`) : null;
        const revFields = [
          { label: 'reveal.outcome_text', text: outcomeStr },
          ...(Array.isArray(rev.hidden_hands) ? rev.hidden_hands.map((h, i) => ({ label: `reveal.hidden_hands[${i}].value_badge`, text: String(h.value_badge || '') })) : []),
        ];
        for (const rf of revFields) {
          if (unroundedRe.test(rf.text) && !trueTotalRe.test(rf.text) && !(actualPayRe && actualPayRe.test(rf.text))) {
            err(`Tsumo rounded points mismatch in ${rf.label}: base_hand_points=${wh0.base_hand_points}, but prints unrounded Ron figure "${unroundedStr}" without "${roundedStr}"`);
          }
        }
      }
    }
  }

  if (rev) {
    const revOutcomeAndBadges = [
      rev.outcome_text || '',
      ...(Array.isArray(rev.hidden_hands) ? rev.hidden_hands.map((h) => h.value_badge || '') : []),
      ...(Array.isArray(rev.spotlights) ? rev.spotlights.flatMap((sp) => [sp.title || '', sp.body || '']) : []),
    ].join('\n');
    const uraClaimRe = /\b(?:ura[-\s]?dora|uradora|ura\s*[1-9][0-9]*|\+\s*ura\b)/i;
    const uraNegOrHypRe = /\b(?:no|0|zero|without|miss(?:ed|es)?|extra|potential|chance|upside|add(?:s|ed)?)\s+(?:ura[-\s]?dora|uradora|ura\b)|\bura[-\s]?dora\s+(?:chance|upside|hit|miss|flip)/i;
    if (replayWhs.length > 0 && !anyPhysicalValidUra) {
      const revLines = revOutcomeAndBadges.split(/\n+/);
      for (const ln of revLines) {
        if (uraClaimRe.test(ln) && !uraNegOrHypRe.test(ln)) {
          err(`Phantom Ura-dora claim in reveal text ("${ln.trim().slice(0, 110)}") when actual_replay has 0 valid ura-dora hits`);
          break;
        }
      }
    }

    // Named ura-dora tile check on frozen Player hand (even when winning_hands is empty!)
    const pSeatRev = seatByRole.player;
    const outcomeStr = String(rev.outcome_text || '');
    const revNamedSrc = [outcomeStr, ...(Array.isArray(rev.hidden_hands) ? rev.hidden_hands.map((h) => h.value_badge || '') : [])].join('\n');
    const playerWonClaim = /\bplayer\s+(?:declared\s+(?:furiten\s+)?riichi|won\b)/i.test(outcomeStr)
      && !/\b(?:shimocha|toimen|kamicha|dealer)\b[^.\n]{0,40}\b(?:won|drew|tsumo|ron)\b[^.\n]{0,60}\bura[-\s]?dora\b/i.test(outcomeStr);
    const playerFrozen = Boolean(pSeatRev && (pSeatRev.riichi?.declared === true || /\bplayer\s+declared\s+(?:furiten\s+)?riichi\b/i.test(outcomeStr)));
    if (playerWonClaim && playerFrozen) {
      const aliasMap = {
        east: 'E', south: 'S', west: 'W', north: 'N',
        haku: 'P', wh: 'P', white: 'P',
        hatsu: 'F', gr: 'F', green: 'F',
        chun: 'C', rd: 'C', red: 'C',
      };
      const normNamedTile = (tok) => {
        const low = tok.toLowerCase();
        if (aliasMap[low]) return aliasMap[low];
        if (/^[0-9][mps]$/.test(low)) return BASE_TILE(low);
        if (/^[ESWNPFC]$/.test(tok)) return tok;
        return null;
      };
      const namedMatch = revNamedSrc.match(/\bura[-\s]?dora\s+(?:(?:tile|on)\s+)?(East|South|West|North|Haku|Hatsu|Chun|Wh|Gr|Rd|[0-9][mps]|[ESWNPFC])\b/i);
      if (namedMatch) {
        const namedBt = normNamedTile(namedMatch[1]);
        if (namedBt) {
          const drawnTiles = [...outcomeStr.matchAll(/\bdrew\s+(East|South|West|North|Haku|Hatsu|Chun|Wh|Gr|Rd|[0-9][mps]|[ESWNPFC])\b/gi)]
            .map((m) => normNamedTile(m[1]))
            .filter(Boolean);
          const pHandTiles = [
            ...(pSeatRev.concealed_hand || []),
            ...(pSeatRev.melds || []).flatMap((m) => m.tiles || []),
            ...drawnTiles,
          ].map(BASE_TILE);
          const nextD = nextDoraFromIndicator(namedBt);
          if (!pHandTiles.includes(namedBt) && !pHandTiles.includes(nextD)) {
            err(`Phantom named ura-dora "${namedMatch[1]}" in reveal: neither "${namedBt}" nor next-dora "${nextD}" is in Player's frozen hand`);
          }
        }
      }
    }

    // Inline "X han Y fu (yaku list)" and "X-han Y-fu ... A/B" Tsumo split sanity check in reveal
    const inlineBadgeTexts = [
      rev.outcome_text || '',
      ...(Array.isArray(rev.hidden_hands) ? rev.hidden_hands.map((h) => h.value_badge || '') : []),
    ];
    for (const bt of inlineBadgeTexts) {
      const hm = /\b(\d+)[-\s]*han(?:\s+(\d+)[-\s]*fu)?\s*\(([^)]+)\)/i.exec(bt);
      if (hm) {
        const claimedHan = Number(hm[1]);
        const inside = hm[3];
        if (/\b(?:riichi|tsumo|pinfu|tanyao|aka|dora|ura)\b/i.test(inside)) {
          const toks = inside.split(/[,+·]/).map((s) => s.trim()).filter(Boolean);
          let minClaimed = 0;
          for (const tok of toks) {
            const numM = /^(?:dora|aka(?:dora)?|ura(?:dora)?)\s*(\d+)$/i.exec(tok);
            if (numM) {
              minClaimed += Number(numM[1]);
            } else if (/^(?:riichi|ippatsu|tsumo|pinfu|tanyao|iipeikou|haku|hatsu|chun|east|south|west|north|aka(?:dora)?|dora|ura(?:dora)?)$/i.test(tok)) {
              minClaimed += 1;
            }
          }
          if (minClaimed > claimedHan) {
            err(`Reveal han/yaku math mismatch: "${hm[0].slice(0, 90)}" lists yaku requiring >= ${minClaimed} han, got ${claimedHan} han`);
          }
        }
      }
      const splitM = /\b(\d+)[-\s]*han\s+(\d+)[-\s]*fu\b[^.\n]{0,80}?\b([1-9][0-9]{0,2}(?:,[0-9]{3})?|[0-9]{3,5})\s*\/\s*([1-9][0-9]{0,2}(?:,[0-9]{3})?|[0-9]{3,5})\b/i.exec(bt);
      if (splitM) {
        const sh = Number(splitM[1]);
        const sf = Number(splitM[2]);
        const lo = Number(splitM[3].replace(/,/g, ''));
        const hi = Number(splitM[4].replace(/,/g, ''));
        if (sh >= 1 && sf >= 20 && lo < hi) {
          let expSplits;
          if (sh >= 13) expSplits = [[8000, 16000]];
          else if (sh >= 11) expSplits = [[6000, 12000]];
          else if (sh >= 8) expSplits = [[4000, 8000]];
          else if (sh >= 6) expSplits = [[3000, 6000]];
          else if (sh === 5 || (sh === 4 && sf >= 40) || (sh === 3 && sf >= 70)) expSplits = [[2000, 4000]];
          else {
            const b = sf * (2 ** (2 + sh));
            const exact = [Math.ceil(b / 100) * 100, Math.ceil((b * 2) / 100) * 100];
            expSplits = ((sh === 4 && sf === 30) || (sh === 3 && sf === 60)) ? [exact, [2000, 4000]] : [exact];
          }
          if (!expSplits.some(([c, d]) => c === lo && d === hi)) {
            const expStr = expSplits.map(([c, d]) => `${c.toLocaleString('en-US')}/${d.toLocaleString('en-US')}`).join(' or ');
            err(`Reveal inline Tsumo split mismatch: ${sh} han ${sf} fu expects ${expStr}, got ${lo}/${hi}`);
          }
        }
      }
    }
  }
  if (!ch.controls || !String(ch.table_rule || '').trim() || !String(ch.caveat || '').trim()) {
    err('chart.controls, chart.table_rule, and chart.caveat are required');
  }
  if (!rev?.stat_preview || !String(rev.stat_preview.headline || '').trim()) {
    err('reveal.stat_preview.headline is required');
  }
  if (!q.cheatsheet?.rule || !q.cheatsheet?.metric) {
    err('cheatsheet.rule and cheatsheet.metric are required');
  }

  // Terminology lint across all visible editorial text (exclude author_notes & source URLs)
  const visibleCopy = collectStrings([q.meta, q.question, q.reveal, q.chart, q.cheatsheet]).join('\n');
  const lintRules = [
    ['sengenpai / 宣言牌', /sengenpai|宣言牌/gi],
    ['Hero (use Player)', /\bhero\b/gi],
    ['Red 5 / 5mr / 5pr / 5sr / 5r (use 0m/0p/0s or aka 5)', /red[\s-]5|\b5mr\b|\b5pr\b|\b5sr\b|\b5r\b/gi],
    ['Blind Board / Blind Mode / Guided Hint / Guided Mode (use Guide Off / Guide On)', /\bblind[\s-]+(board|mode)\b|\bguided[\s-]+(hint|mode)\b/gi],
    ['Trailing tile underscore shorthand (e.g. 8m_, S_)', /(?:^|[^A-Za-z0-9_])\*?(?:[0-9][mps]|[ESWNPFC])_(?![A-Za-z0-9])/g],
    ['Raw called shorthand (c)', /\(c\)/g],
    ['Non-tabletop jargon public/pub/tot/Bayes/Bayesian (use shonpai, X out, X live, on table)', /\b(?:public|pub|tot|bayes|bayesian)\b/gi],
    ['Non-standard Kan phrasing "exclusive kan" (use Ankan / Daiminkan / Shouminkan + extra ura-dora)', /\bexclusive\s+kan/gi],
    ['Non-standard "1-chance" (use "one-chance" per STYLE.md)', /\b1-chance\b/gi],
    ['Hyphenated "aka-dora" / "Aka-N" (use "aka dora" / "Aka N" per STYLE.md)', /\baka-dora\b|\baka-\d+/gi],
    ['Unedited generator boilerplate string', /either risks live musuji or loses shape\/ukeire|gives up either tenpai EV or wait quality\/value|also cut musuji or rank lower on safety|TWO-SIDED \/ PAIR WAIT|\?\s*No,/g],
  ];
  for (const [desc, re] of lintRules) {
    const m = visibleCopy.match(re);
    if (m && m.length) {
      err(`Terminology lint failed (${desc}): found ${JSON.stringify(m.slice(0, 5))}`);
    }
  }

  // Editorial hygiene lint (leaked study/code tokens, 1-suji, duplicate words, --, .), unbalanced parens, brief[0] sync)
  const slideProseStrings = collectStrings([q.question, q.reveal, ch.slide_title, ch.svg, q.cheatsheet]);
  for (const s of slideProseStrings) {
    const fileRefMatch = s.match(/\b(?:replay-census|standard-theories)(?:\.json)?\b/i);
    if (fileRefMatch) {
      err(`Editorial hygiene lint failed: leaked internal filename "${fileRefMatch[0]}" in user-facing slide prose`);
      break;
    }
  }
  const userFacingSchemaStrings = collectStrings([q.question, q.reveal, ch.slide_title, ch.kpis, ch.svg, ch.caveat, ch.table_rule, q.cheatsheet]);
  const rawSchemaKeyRe = /\b(?:Fold_Betaori|Push_Aggressive|Push_DeclareRiichi|0_GoodWait|0_BadWait|1_Good1Shanten|1_Std1Shanten|Houou_7d8d|2PlusDora|nf_ev|all_ev)\b/;
  for (const s of userFacingSchemaStrings) {
    const skm = rawSchemaKeyRe.exec(s);
    if (skm) {
      err(`Editorial hygiene lint failed: raw study schema key "${skm[0]}" in user-facing slide copy ("${s.slice(0, 80)}")`);
    }
  }
  const editorialStrings = collectStrings([q.meta.title, q.meta.category, q.meta.difficulty_reason, q.question, q.reveal, q.chart, q.cheatsheet]);
  const leakedCodeRe = /\b(?:callWall|oneSource|pushShow|boardEvidence|waitStudy|smallerPush|costPlace|openSource|twoRiichi|earlyOpp)\b|\b(?:ranks|outer|m|p)\[[^\]]+\]/;
  for (const s of editorialStrings) {
    const cm = leakedCodeRe.exec(s);
    if (cm) {
      err(`Editorial hygiene lint failed: leaked code token "${cm[0]}" in "${s.slice(0, 80)}"`);
    }
    const badSujiM = /\bsuji\s+(?:7\/9|8\/9|2\/9|3\/9|9\/9)(?![0-9/])|\b(?:7\/9|8\/9|2\/9|3\/9|9\/9)[-\s]+suji\b/i.exec(s);
    if (badSujiM) {
      err(`Invalid suji notation "${badSujiM[0]}" (valid suji pairs are 1/4, 2/5, 3/6, 4/7, 5/8, 6/9, 1/9, 2/8, 3/7 only) in "${s.slice(0, 80)}"`);
    }
    const zeroDrawM = /\b0\s+(?:Pinfu|Tanyao|Sanshoku|Ittsu|Iipeikou|Yakuhai|Toitoi|Chiitoi)\s+draws?\b/i.exec(s);
    if (zeroDrawM) {
      err(`Template garble "${zeroDrawM[0]}" in "${s.slice(0, 80)}"`);
    }
    if (/\bchanges\s+ukeire\s+or\s+risk\s+vs\b/i.test(s) || /\bTable\s+cue\s+at\b/.test(s) || /\(that\s+tile\)/i.test(s)) {
      err(`Template-garble / placeholder phrase in "${s.slice(0, 80)}"`);
    }
    if (/\b1-suji\b/i.test(s)) {
      err(`Editorial hygiene lint failed: non-standard "1-suji" (use "half-suji") in "${s.slice(0, 80)}"`);
    }
    const dw = /\b([A-Za-z]{2,})\s+\1\b/i.exec(s);
    if (dw && !/^(?:Wh|Gr|Rd)$/i.test(dw[1])) {
      err(`Editorial hygiene lint failed: duplicate consecutive word "${dw[0]}" in "${s.slice(0, 80)}"`);
    }
    if (s.includes('--')) {
      err(`Editorial hygiene lint failed: double hyphen "--" in "${s.slice(0, 80)}"`);
    }
    if (s.includes('.)')) {
      err(`Editorial hygiene lint failed: period before closing parenthesis ".)" in "${s.slice(0, 80)}"`);
    }
    let bal = 0;
    let negBal = false;
    for (const c of s) {
      if (c === '(') bal++;
      else if (c === ')') {
        bal--;
        if (bal < 0) { negBal = true; break; }
      }
    }
    if (negBal || bal !== 0) {
      err(`Editorial hygiene lint failed: unbalanced parentheses in "${s.slice(0, 80)}"`);
    }
  }
  const revealProseStrings = collectStrings([
    q.reveal?.verdict_headline,
    q.reveal?.verdict_sub,
    q.reveal?.trap_label,
    q.reveal?.outcome_text,
    (q.reveal?.spotlights || []).map((sp) => [sp.title, sp.body]),
    q.reveal?.stat_preview,
  ]);
  for (const rs of revealProseStrings) {
    const ym = /\b(?:you|your|you're|you've|you'll)\b/i.exec(rs);
    if (ym) {
      err(`Editorial voice lint failed: Reveal prose uses "${ym[0]}" instead of "Player" in "${rs.slice(0, 80)}"`);
    }
  }
  if (typeof qSec.guided_hint === 'string') {
    const scrubbedHint = qSec.guided_hint
      .replace(/\bOptions?\s+[A-F](?:\s*(?:,|\/|and|or|vs\.?)\s*[A-F])*\b/gi, '')
      .replace(/\b[A-F]\s*(?:\/|vs\.?)\s*[A-F]\b/g, '');
    const hintTileM = /\b[0-9][mps]\b|\b[SWNP]\b(?!\s*=)|\b(?:cut|discard|hold|keep|push|fold|compare|between|on|at)\s+[EFC]\b/.exec(scrubbedHint);
    if (hintTileM) {
      err(`question.guided_hint leaks specific tile code "${hintTileM[0]}" ("${qSec.guided_hint.slice(0, 90)}")`);
    }
  }
  if (Array.isArray(qSec.brief) && qSec.brief.length > 0) {
    const b0 = String(qSec.brief[0] || '');
    const rLabel = String(bh.round_label || '');
    const turnVal = bh.turn;
    if (rLabel && !b0.includes(rLabel)) {
      err(`question.brief[0] ("${b0.slice(0, 90)}") omits board.header.round_label "${rLabel}"`);
    }
    if (turnVal !== undefined && turnVal !== null && !new RegExp(`\\bTurn\\s+${turnVal}\\b`, 'i').test(b0)) {
      err(`question.brief[0] ("${b0.slice(0, 90)}") omits board.header.turn "Turn ${turnVal}"`);
    }
  }

  return { errors, warnings };
}

export function validateDeck(deckPath = path.join(ROOT, 'wwyd_questions', 'deck.json'), { runCytodev = true, requireSources = false } = {}) {
  const absDeck = path.resolve(deckPath);
  if (!fs.existsSync(absDeck)) {
    throw new Error(`Deck manifest not found: ${absDeck}`);
  }
  const upstream = loadUpstreamSources(requireSources);
  const deckDir = path.dirname(absDeck);
  const rawManifestText = fs.readFileSync(absDeck, 'utf8');
  const manifest = JSON.parse(rawManifestText);
  const allErrors = [...upstream.errors];
  const allWarnings = [];
  const questions = [];

  if (rawManifestText.includes('\u2014')) {
    const cnt = (rawManifestText.match(/\u2014/g) || []).length;
    allErrors.push(`[deck.json] Forbidden em-dash (U+2014) found ${cnt} time(s); remove all em-dashes`);
  }
  const glossaryCopy = collectStrings(manifest.glossary_slides || []).join('\n');
  const glossBadTerms = glossaryCopy.match(/\b(?:public|pub|tot|bayes|bayesian)\b/gi);
  if (glossBadTerms && glossBadTerms.length) {
    allErrors.push(`[deck.json] Glossary terminology lint failed (public/pub/tot/Bayes/Bayesian): found ${JSON.stringify(glossBadTerms.slice(0, 5))}`);
  }

  if (manifest.default_guide !== undefined && !['off', 'half', 'on'].includes(manifest.default_guide)) {
    allErrors.push(`[deck.json] manifest.default_guide must be "off", "half", or "on" (got ${JSON.stringify(manifest.default_guide)})`);
  }

  if (!Array.isArray(manifest.questions) || manifest.questions.length === 0) {
    allErrors.push('[deck.json] manifest.questions must be a non-empty array');
  } else {
    const seenIds = new Set();
    const seenGameIds = new Map();
    const seenHandKeys = new Map();
    const familyCounts = new Map();
    let prevFamily = null;
    let prevFile = null;
    let maxSectionIdx = 0;
    const sectionMaxTier = new Map();
    const sectionBounds = new Map();

    for (let qIdx = 0; qIdx < manifest.questions.length; qIdx++) {
      const relFile = manifest.questions[qIdx];
      const qPath = resolveQuestionFile(deckDir, relFile);
      if (!fs.existsSync(qPath)) {
        allErrors.push(`[deck.json] Question file not found: ${relFile}`);
        continue;
      }
      let q;
      try {
        q = JSON.parse(fs.readFileSync(qPath, 'utf8'));
      } catch (e) {
        allErrors.push(`[${relFile}] Invalid JSON: ${e.message}`);
        continue;
      }
      if (q.id && seenIds.has(q.id)) {
        allErrors.push(`[${relFile}] Duplicate question id "${q.id}"`);
      }
      if (q.id) seenIds.add(q.id);

      // Unique source.game_id and (game_id, round_index, turn) check
      const gid = q.source?.game_id;
      if (gid) {
        const handKey = `${gid}|r${q.source?.round_index ?? ''}|t${q.board?.header?.turn ?? ''}`;
        if (seenHandKeys.has(handKey)) {
          allErrors.push(`[${relFile}] Duplicate decision point (${handKey}) already used in ${seenHandKeys.get(handKey)}`);
        } else {
          seenHandKeys.set(handKey, relFile);
        }
        if (seenGameIds.has(gid)) {
          allErrors.push(`[${relFile}] Duplicate source.game_id "${gid}" already used in ${seenGameIds.get(gid)}`);
        } else {
          seenGameIds.set(gid, relFile);
        }
      }

      // Contiguous canonical section order & per-section monotonic difficulty checks
      const sec = resolveQuestionSection(q);
      const secIdx = CANONICAL_SECTIONS.indexOf(sec);
      if (secIdx >= 0) {
        if (secIdx < maxSectionIdx) {
          allErrors.push(`[${relFile}] Non-contiguous or out-of-order section "${sec}" after "${CANONICAL_SECTIONS[maxSectionIdx]}" (expected canonical order: ${CANONICAL_SECTIONS.join(' -> ')})`);
        }
        maxSectionIdx = Math.max(maxSectionIdx, secIdx);
        if (!sectionBounds.has(sec)) {
          sectionBounds.set(sec, { title: sec, count: 0, start_index: qIdx, end_index: qIdx });
        }
        const b = sectionBounds.get(sec);
        b.count++;
        b.end_index = qIdx;
      }
      const diff = q.meta?.difficulty;
      const tRank = TIER_ORDER.indexOf(diff);
      if (tRank >= 0) {
        const prevTier = sectionMaxTier.get(sec) ?? 0;
        if (tRank < prevTier) {
          allErrors.push(`[${relFile}] Non-monotonic difficulty "${diff}" within section "${sec}" (expected easy -> medium -> hard)`);
        }
        sectionMaxTier.set(sec, Math.max(prevTier, tRank));
      }

      // stat_family rules: <= 3 per family, zero back-to-back repeats
      const fam = q.meta?.stat_family;
      if (fam) {
        const nextCount = (familyCounts.get(fam) || 0) + 1;
        familyCounts.set(fam, nextCount);
        if (prevFamily && fam === prevFamily) {
          allErrors.push(`[${relFile}] Back-to-back stat_family "${fam}" repeats immediately after ${prevFile}`);
        }
        prevFamily = fam;
        prevFile = relFile;
      }

      const res = validateQuestion(q, relFile, { _upstream: upstream });
      allErrors.push(...res.errors);
      allWarnings.push(...res.warnings);
      questions.push({ file: relFile, data: q });
    }

    if (Array.isArray(manifest.sections)) {
      const actualSecs = CANONICAL_SECTIONS.map((t) => sectionBounds.get(t)).filter(Boolean);
      if (manifest.sections.length !== actualSecs.length) {
        allErrors.push(`[deck.json] manifest.sections length (${manifest.sections.length}) does not match actual non-empty sections (${actualSecs.length})`);
      } else {
        for (let si = 0; si < actualSecs.length; si++) {
          const exp = actualSecs[si];
          const got = manifest.sections[si];
          if (!got || got.title !== exp.title || got.count !== exp.count || got.start_index !== exp.start_index || got.end_index !== exp.end_index) {
            allErrors.push(`[deck.json] manifest.sections[${si}] mismatch: expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`);
          }
        }
      }
    }

    for (const [fam, cnt] of familyCounts.entries()) {
      if (cnt > 3) {
        allErrors.push(`[deck.json] stat_family "${fam}" has ${cnt} questions (maximum allowed is 3)`);
      }
    }
  }

  // Terminology lint on deck manifest text (title, subtitle, glossary)
  const manifestCopy = collectStrings([
    manifest.title,
    manifest.subtitle,
    manifest.glossary_slides,
  ]).join('\n');
  for (const [desc, re] of [
    ['sengenpai / 宣言牌', /sengenpai|宣言牌/gi],
    ['Hero (use Player)', /\bhero\b/gi],
    ['Red 5 / 5mr / 5pr / 5sr / 5r', /red[\s-]5|\b5mr\b|\b5pr\b|\b5sr\b|\b5r\b/gi],
    ['Blind Board / Blind Mode / Guided Hint / Guided Mode (use Guide Off / Guide On)', /\bblind[\s-]+(board|mode)\b|\bguided[\s-]+(hint|mode)\b/gi],
  ]) {
    const m = manifestCopy.match(re);
    if (m && m.length) {
      allErrors.push(`[deck.json] Terminology lint failed (${desc}): found ${JSON.stringify(m.slice(0, 5))}`);
    }
  }

  // Authoritative Cytodev.RiichiMahjong.Net shanten/wait/option audit (runs automatically when compiled exe exists)
  let cytodevSummary = null;
  if (runCytodev && allErrors.length === 0 && fs.existsSync(CYTODEV_AUDIT_EXE)) {
    const needsNestedProxy = Array.isArray(manifest.questions) && manifest.questions.length > 0
      && !fs.existsSync(path.resolve(deckDir, manifest.questions[0]))
      && fs.existsSync(path.resolve(deckDir, 'questions', manifest.questions[0]));
    let deckForCytodev = absDeck;
    let tmpDir = null;
    try {
      if (needsNestedProxy) {
        tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wwyd-val-deck-'));
        deckForCytodev = path.join(tmpDir, 'deck.json');
        const resolvedList = manifest.questions.map((rf) => resolveQuestionFile(deckDir, rf));
        fs.writeFileSync(deckForCytodev, JSON.stringify({ schema: 'wwyd-deck-v2', questions: resolvedList }), 'utf8');
      }
      const out = execFileSync(CYTODEV_AUDIT_EXE, ['--deck', deckForCytodev, '--check'], {
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
        timeout: 180000,
      });
      cytodevSummary = out.trim().split(/\r?\n/).pop() || 'PASS';
    } catch (e) {
      const combined = `${e.stdout || ''}\n${e.stderr || ''}`.trim();
      const lines = combined ? combined.split(/\r?\n/).filter(Boolean) : [e.message];
      for (const line of lines.slice(0, 20)) {
        allErrors.push(`[Cytodev.RiichiMahjong.Net] ${line}`);
      }
    } finally {
      if (tmpDir) { try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {} }
    }
  }

  return { manifest, questions, errors: allErrors, warnings: allWarnings, cytodevSummary, ok: allErrors.length === 0 };
}

export function validateSingleFile(filePath, { runCytodev = true, requireSources = false } = {}) {
  const absFile = path.resolve(filePath);
  if (!fs.existsSync(absFile)) {
    throw new Error(`Question file not found: ${absFile}`);
  }
  const fileLabel = path.relative(ROOT, absFile);
  let q;
  try {
    q = JSON.parse(fs.readFileSync(absFile, 'utf8'));
  } catch (e) {
    return {
      question: null,
      errors: [`[${fileLabel}] Invalid JSON: ${e.message}`],
      warnings: [],
      cytodevSummary: null,
      ok: false,
    };
  }
  const res = validateQuestion(q, fileLabel, { requireSources });
  const allErrors = [...res.errors];
  const allWarnings = [...res.warnings];

  let cytodevSummary = null;
  if (runCytodev && allErrors.length === 0 && fs.existsSync(CYTODEV_AUDIT_EXE)) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wwyd-val-single-'));
    const tmpDeck = path.join(tmpDir, 'deck.json');
    try {
      fs.writeFileSync(tmpDeck, JSON.stringify({ schema: 'wwyd-deck-v2', questions: [absFile] }), 'utf8');
      const out = execFileSync(CYTODEV_AUDIT_EXE, ['--deck', tmpDeck, '--check'], {
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
        timeout: 180000,
      });
      cytodevSummary = out.trim().split(/\r?\n/).pop() || 'PASS';
    } catch (e) {
      const combined = `${e.stdout || ''}\n${e.stderr || ''}`.trim();
      const lines = combined ? combined.split(/\r?\n/).filter(Boolean) : [e.message];
      for (const line of lines.slice(0, 20)) {
        allErrors.push(`[Cytodev.RiichiMahjong.Net] ${line}`);
      }
    } finally {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
    }
  }

  return { question: q, errors: allErrors, warnings: allWarnings, cytodevSummary, ok: allErrors.length === 0 };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const fileIdx = process.argv.indexOf('--file');
  const deckIdx = process.argv.indexOf('--deck');
  const runCytodev = !process.argv.includes('--skip-cytodev');
  const requireSources = process.argv.includes('--require-sources');

  if (fileIdx >= 0) {
    const fileArg = process.argv[fileIdx + 1];
    if (!fileArg) {
      console.error('ERROR: --file requires a path argument');
      process.exit(1);
    }
    const res = validateSingleFile(fileArg, { runCytodev, requireSources });
    for (const w of res.warnings) console.warn('WARN:', w);
    for (const e of res.errors) console.error('ERROR:', e);
    if (res.cytodevSummary) console.log(`Cytodev.RiichiMahjong.Net: ${res.cytodevSummary}`);
    console.log(`Validated 1 question (${path.relative(ROOT, path.resolve(fileArg))}): ${res.errors.length} error(s), ${res.warnings.length} warning(s).`);
    if (!res.ok) process.exit(1);
  } else {
    const deckArg = deckIdx >= 0 ? process.argv[deckIdx + 1] : path.join(ROOT, 'wwyd_questions', 'deck.json');
    const res = validateDeck(deckArg, { runCytodev, requireSources });
    for (const w of res.warnings) console.warn('WARN:', w);
    for (const e of res.errors) console.error('ERROR:', e);
    if (res.cytodevSummary) console.log(`Cytodev.RiichiMahjong.Net: ${res.cytodevSummary}`);
    console.log(`Validated ${res.questions.length} question(s) in ${path.relative(ROOT, path.resolve(deckArg))}: ${res.errors.length} error(s), ${res.warnings.length} warning(s).`);
    if (!res.ok) process.exit(1);
  }
}
