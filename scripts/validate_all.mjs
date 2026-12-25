#!/usr/bin/env node
/**
 * validate_all.mjs
 *
 * Unified mandatory WWYD validation gate that runs EVERY validator in one pass:
 *   1. validate_deck.mjs (Checks (a)-(q), schema, tile conservation, defense/red-5/ukeire dominance, chart math, em-dash ban)
 *   2. Cytodev.RiichiMahjong.Net (WwydHandAudit.exe --check; runs automatically whenever the compiled binary is present)
 *   3. check_terms.mjs (STYLE.md & terms_vocabulary.json allowlist, dragon codes, tile verbs, casing, punctuation)
 *   4. board_check.cjs replay DB diff against mahjong.db (runs automatically on --file / --files when mahjong.db is readable,
 *      or on the full deck when --verify-db is passed)
 *
 * Usage:
 *   node validate_all.mjs [--deck wwyd_questions/deck.json] [--skip-cytodev] [--verify-db] [--require-sources]
 *   node validate_all.mjs --file wwyd_questions/<id>.json [--skip-cytodev] [--require-sources]
 *   node validate_all.mjs --files <a.json> <b.json> ... [--skip-cytodev] [--require-sources]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validateDeck, validateSingleFile } from './validate_deck.mjs';
import { checkTerms, checkTermsFile } from './check_terms.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');

const BOARD_CHECK_CANDIDATES = [
  path.join(ROOT, 'tools', 'WwydVet', 'board_check.cjs'),
  path.resolve(__dirname, '..', '..', 'tools', 'WwydVet', 'board_check.cjs'),
  path.resolve(__dirname, '..', '..', '..', 'tools', 'WwydVet', 'board_check.cjs'),
];
const BOARD_CHECK_SCRIPT = BOARD_CHECK_CANDIDATES.find((p) => fs.existsSync(p)) || null;
const MAHJONG_DB_PATH = 'E:/Projects/MahjongResearch/mahjong.db';

function runBoardCheck(filePaths) {
  if (!BOARD_CHECK_SCRIPT || !filePaths.length) {
    return { ran: false, skippedReason: 'board_check.cjs not present (CI/standalone layout)', issues: [] };
  }
  if (!fs.existsSync(MAHJONG_DB_PATH)) {
    return { ran: false, skippedReason: 'mahjong.db not accessible in this environment', issues: [] };
  }
  const tmpOut = path.join(os.tmpdir(), `wwyd-board-check-${Date.now()}.json`);
  try {
    const basenames = filePaths.map((fp) => path.basename(fp));
    const CHUNK_SIZE = 250;
    const results = [];
    for (let i = 0; i < basenames.length; i += CHUNK_SIZE) {
      const chunk = basenames.slice(i, i + CHUNK_SIZE);
      execFileSync(process.execPath, [BOARD_CHECK_SCRIPT, tmpOut, ...chunk], {
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
        timeout: 300000,
      });
      const chunkResults = JSON.parse(fs.readFileSync(tmpOut, 'utf8'));
      results.push(...chunkResults);
    }
    const issues = [];
    for (const r of results) {
      if (r.error) {
        issues.push(`[board_check] ${r.file}: ${r.error.split('\n')[0]}`);
      } else if (Array.isArray(r.issues) && r.issues.length > 0) {
        for (const iss of r.issues) {
          issues.push(`[board_check] ${r.file} ${iss.field}: replay=${JSON.stringify(iss.replay)} question=${JSON.stringify(iss.question)}`);
        }
      }
    }
    return { ran: true, count: results.length, issues };
  } catch (e) {
    const msg = `${e.stdout || ''}\n${e.stderr || ''}\n${e.message || ''}`;
    if (/SQLITE_CANTOPEN|unable to open database/i.test(msg)) {
      return { ran: false, skippedReason: 'mahjong.db read blocked by sandbox (run with DB access to verify replay diff)', issues: [] };
    }
    return { ran: true, count: filePaths.length, issues: [`[board_check] execution failed: ${msg.trim().split(/\r?\n/).slice(0, 5).join(' | ')}`] };
  } finally {
    try { if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut); } catch {}
  }
}

function main() {
  const args = process.argv.slice(2);
  const runCytodev = !args.includes('--skip-cytodev');
  const verifyDb = args.includes('--verify-db');
  const requireSources = args.includes('--require-sources');
  const fileIdx = args.indexOf('--file');
  const filesIdx = args.indexOf('--files');
  const deckIdx = args.indexOf('--deck');

  let totalErrors = 0;

  if (fileIdx >= 0 || filesIdx >= 0) {
    const targets = [];
    if (fileIdx >= 0) {
      if (!args[fileIdx + 1]) { console.error('ERROR: --file requires a path'); process.exit(1); }
      targets.push(path.resolve(args[fileIdx + 1]));
    }
    if (filesIdx >= 0) {
      for (let i = filesIdx + 1; i < args.length && !args[i].startsWith('--'); i++) {
        targets.push(path.resolve(args[i]));
      }
    }
    if (targets.length === 0) { console.error('ERROR: no question files provided'); process.exit(1); }

    for (const fp of targets) {
      const val = validateSingleFile(fp, { runCytodev, requireSources });
      for (const w of val.warnings) console.warn('WARN:', w);
      for (const e of val.errors) { console.error('ERROR:', e); totalErrors++; }
      const terms = checkTermsFile(fp);
      if (!terms.ok) {
        for (const f of terms.findings) {
          console.error(`TERMS: ${f.label} (${f.file}) ${f.path}: [${f.rule}] ${f.msg}`);
          totalErrors++;
        }
      }
      if (val.cytodevSummary) console.log(`Cytodev (${path.basename(fp)}): ${val.cytodevSummary}`);
    }

    const dbRes = runBoardCheck(targets);
    if (dbRes.ran) {
      for (const iss of dbRes.issues) { console.error('ERROR:', iss); totalErrors++; }
      console.log(`board_check.cjs: checked ${dbRes.count} file(s), ${dbRes.issues.length} issue(s).`);
    } else {
      console.log(`board_check.cjs: skipped (${dbRes.skippedReason}).`);
    }

    console.log(`validate_all: ${targets.length} file(s), ${totalErrors} total error(s).`);
    process.exit(totalErrors === 0 ? 0 : 1);
  }

  const defaultDeckCandidates = [
    path.join(ROOT, 'wwyd_questions', 'deck.json'),
    path.resolve(__dirname, '..', 'data', 'deck.json'),
  ];
  const deckPath = deckIdx >= 0
    ? path.resolve(args[deckIdx + 1])
    : (defaultDeckCandidates.find((p) => fs.existsSync(p)) || defaultDeckCandidates[0]);

  // 1 & 2. Full deck validator + Cytodev.RiichiMahjong.Net
  const val = validateDeck(deckPath, { runCytodev, requireSources });
  for (const w of val.warnings) console.warn('WARN:', w);
  for (const e of val.errors) { console.error('ERROR:', e); totalErrors++; }
  if (val.cytodevSummary) {
    console.log(`Cytodev.RiichiMahjong.Net: ${val.cytodevSummary}`);
  } else if (runCytodev && val.ok) {
    console.log('Cytodev.RiichiMahjong.Net: skipped (WwydHandAudit.exe not present in this repo/environment).');
  }
  console.log(`validate_deck.mjs: ${val.questions.length} question(s), ${val.errors.length} error(s), ${val.warnings.length} warning(s).`);

  // 3. Terminology allowlist check
  const terms = checkTerms(deckPath);
  if (!terms.ok) {
    for (const f of terms.findings) {
      console.error(`TERMS: ${f.label} (${f.file}) ${f.path}: [${f.rule}] ${f.msg}`);
      totalErrors++;
    }
  }
  console.log(terms.ok ? 'check_terms.mjs: Terminology check passed.' : `check_terms.mjs: FAILED with ${terms.findings.length} finding(s).`);

  // 4. Optional full-deck DB replay diff
  if (verifyDb) {
    const deckDir = path.dirname(deckPath);
    const qPaths = val.questions.map((q) => {
      const p1 = path.resolve(deckDir, q.file);
      return fs.existsSync(p1) ? p1 : path.resolve(deckDir, 'questions', q.file);
    });
    const dbRes = runBoardCheck(qPaths);
    if (dbRes.ran) {
      for (const iss of dbRes.issues) { console.error('ERROR:', iss); totalErrors++; }
      console.log(`board_check.cjs: checked ${dbRes.count} file(s), ${dbRes.issues.length} issue(s).`);
    } else {
      console.log(`board_check.cjs: skipped (${dbRes.skippedReason}).`);
    }
  }

  console.log(`validate_all: ${totalErrors === 0 ? 'ALL CHECKS PASSED' : `FAILED with ${totalErrors} error(s)`}.`);
  process.exit(totalErrors === 0 ? 0 : 1);
}

main();
