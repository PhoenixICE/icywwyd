(async function() {
/**
 * board_renderer.mjs
 *
 * 100% Data-Driven Dark Broadcast traditional table-rotated Mahjong board & AMOS
 * tile renderer (`wwyd-question-v2`, v3 Stream Edition).
 *
 * Visual invariants enforced:
 *  - Traditional 4-seat pond rotation:
 *      Player (bottom):   0 deg  (L -> R, rows grow DOWN)
 *      Shimocha (right): -90 deg (B -> T, rows grow RIGHT)
 *      Toimen (top):     180 deg (R -> L, rows grow UP)
 *      Kamicha (left):   +90 deg (T -> B, rows grow LEFT)
 *  - Center-nested sideways Riichi tiles flush toward center compass box (#53).
 *  - Smooth felt ponds with ZERO Row-1 background box (#58).
 *  - Seat compass arrows pointing to each opponent's table position (#60):
 *      ↑ TOIMEN · SHIMOCHA → · ← KAMICHA (clean PLAYER label at bottom).
 *  - Deduplicated seat/call headers + authentic seat-rotated 4-corner open calls (#51).
 *  - Rotation-invariant overlays: screen-space TOP-LEFT upright corner index
 *    (`0m/0p/0s`, `1m-9m`, `E/S/W/N`, `Wh/Gr/Rd`) + TOP-RIGHT gold Dora pip `◆` (#47).
 *  - Player hand dock splices ONE copy of `drawn_tile` out of `concealed_hand`
 *    so standing + drawn + melds*3 === 14 ALWAYS.
 */
const WIND_KANJI = { E: '東', S: '南', W: '西', N: '北' };
const WIND_NAME = { E: 'East', S: 'South', W: 'West', N: 'North' };
const TILE_META = {
  '1m': { idx: '1m', file: '1m.png', suit: 'm', red: false },
  '2m': { idx: '2m', file: '2m.png', suit: 'm', red: false },
  '3m': { idx: '3m', file: '3m.png', suit: 'm', red: false },
  '4m': { idx: '4m', file: '4m.png', suit: 'm', red: false },
  '5m': { idx: '5m', file: '5m.png', suit: 'm', red: false },
  '0m': { idx: '0m', file: '5mr.png', suit: 'm', red: true },
  '5mr': { idx: '0m', file: '5mr.png', suit: 'm', red: true },
  '6m': { idx: '6m', file: '6m.png', suit: 'm', red: false },
  '7m': { idx: '7m', file: '7m.png', suit: 'm', red: false },
  '8m': { idx: '8m', file: '8m.png', suit: 'm', red: false },
  '9m': { idx: '9m', file: '9m.png', suit: 'm', red: false },

  '1p': { idx: '1p', file: '1p.png', suit: 'p', red: false },
  '2p': { idx: '2p', file: '2p.png', suit: 'p', red: false },
  '3p': { idx: '3p', file: '3p.png', suit: 'p', red: false },
  '4p': { idx: '4p', file: '4p.png', suit: 'p', red: false },
  '5p': { idx: '5p', file: '5p.png', suit: 'p', red: false },
  '0p': { idx: '0p', file: '5pr.png', suit: 'p', red: true },
  '5pr': { idx: '0p', file: '5pr.png', suit: 'p', red: true },
  '6p': { idx: '6p', file: '6p.png', suit: 'p', red: false },
  '7p': { idx: '7p', file: '7p.png', suit: 'p', red: false },
  '8p': { idx: '8p', file: '8p.png', suit: 'p', red: false },
  '9p': { idx: '9p', file: '9p.png', suit: 'p', red: false },

  '1s': { idx: '1s', file: '1s.png', suit: 's', red: false },
  '2s': { idx: '2s', file: '2s.png', suit: 's', red: false },
  '3s': { idx: '3s', file: '3s.png', suit: 's', red: false },
  '4s': { idx: '4s', file: '4s.png', suit: 's', red: false },
  '5s': { idx: '5s', file: '5s.png', suit: 's', red: false },
  '0s': { idx: '0s', file: '5sr.png', suit: 's', red: true },
  '5sr': { idx: '0s', file: '5sr.png', suit: 's', red: true },
  '6s': { idx: '6s', file: '6s.png', suit: 's', red: false },
  '7s': { idx: '7s', file: '7s.png', suit: 's', red: false },
  '8s': { idx: '8s', file: '8s.png', suit: 's', red: false },
  '9s': { idx: '9s', file: '9s.png', suit: 's', red: false },

  E: { idx: 'E', file: 'E.png', suit: 'z', red: false },
  S: { idx: 'S', file: 'S.png', suit: 'z', red: false },
  W: { idx: 'W', file: 'W.png', suit: 'z', red: false },
  N: { idx: 'N', file: 'N.png', suit: 'z', red: false },
  P: { idx: 'Wh', file: 'P.png', suit: 'z', red: false },
  F: { idx: 'Gr', file: 'F.png', suit: 'z', red: false },
  C: { idx: 'Rd', file: 'C.png', suit: 'z', red: false },
  back: { idx: '', file: 'back.png', suit: 'back', red: false },
};
const REQUIRED_AMOS_FILES = [...new Set(Object.values(TILE_META).map((m) => m.file))];
function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmtScore(n) {
  return Number(n).toLocaleString('en-US');
}
function fmtDelta(d) {
  if (d === 0) return '±0';
  return d > 0 ? `+${d.toLocaleString('en-US')}` : `−${Math.abs(d).toLocaleString('en-US')}`;
}
function ordinal(rank) {
  return rank === 1 ? '1st' : rank === 2 ? '2nd' : rank === 3 ? '3rd' : '4th';
}
function isAkaTile(code) {
  return code === '0m' || code === '0p' || code === '0s' || code === '5mr' || code === '5pr' || code === '5sr';
}
function baseRankTile(code) {
  if (code === '0m' || code === '5mr') return '5m';
  if (code === '0p' || code === '5pr') return '5p';
  if (code === '0s' || code === '5sr') return '5s';
  return code;
}
function isDoraTile(code, doraTiles) {
  if (!doraTiles || !doraTiles.length) return false;
  const base = baseRankTile(code);
  return doraTiles.includes(base) || doraTiles.includes(code);
}
function tileSrc(code, tileAssets) {
  const meta = TILE_META[code] || TILE_META.back;
  if (tileAssets && tileAssets.map && tileAssets.map[code]) {
    return tileAssets.map[code];
  }
  const basePath = (tileAssets && tileAssets.basePath) || '../assets/tiles/amos_normalized';
  return `${basePath}/${meta.file}`;
}
function renderTileImg(code, tileAssets) {
  const meta = TILE_META[code] || TILE_META.back;
  const tileCode = meta.file.replace(/\.png$/i, '');
  if (tileAssets && tileAssets.embedded) {
    return `<img class="tile-img" data-tile-code="${esc(tileCode)}" alt="${esc(code)}" draggable="false" decoding="async" />`;
  }
  const src = tileSrc(code, tileAssets);
  return `<img class="tile-img" src="${src}" data-tile-code="${esc(tileCode)}" alt="${esc(code)}" draggable="false" decoding="async" />`;
}

/**
 * Render an upright standalone AMOS tile (Player hand, HUD dora, reveal hand, option cards, legend).
 */
function renderUprightTile(code, {
  w = 44,
  h = 62,
  doraTiles = [],
  tileAssets,
  showIndex = true,
  indexSize = 11,
  rotated = false,
  tedashi = null,
  riichiOrder = 0,
  calledByWind = null,
  extraClass = '',
  highlightColor = null,
} = {}) {
  const meta = TILE_META[code] || TILE_META.back;
  const dora = code !== 'back' && isDoraTile(code, doraTiles);
  const src = tileSrc(code, tileAssets);

  const slotW = rotated ? h : w;
  const slotH = rotated ? w : h;
  const rotDeg = rotated ? -90 : 0;

  const isTsumogiri = tedashi === false;
  const isTedashi = tedashi === true;
  const isGhost = Boolean(calledByWind);

  const classes = [
    'tile-slot',
    isTedashi ? 'is-tedashi' : '',
    isTsumogiri ? 'is-tsumogiri' : '',
    isGhost ? 'is-ghost' : '',
    riichiOrder === 1 ? 'riichi-halo-1' : riichiOrder === 2 ? 'riichi-halo-2' : '',
    extraClass,
  ].filter(Boolean).join(' ');

  const borderStyle = highlightColor ? `box-shadow: 0 0 0 2.5px ${highlightColor}, 0 0 12px ${highlightColor}88;` : '';
  const idxClass = meta.red ? 'tile-idx is-red5' : `tile-idx suit-${meta.suit}`;
  const tileKey = code && code !== 'back' ? baseRankTile(code) : '';
  const keyAttr = tileKey ? ` data-tile-key="${esc(tileKey)}"` : '';

  return `
    <div class="${classes}"${keyAttr} style="width:${slotW}px;height:${slotH}px;${borderStyle}">
      <div class="tile-art-wrap" style="width:${w}px;height:${h}px;transform:translate(-50%,-50%) rotate(${rotDeg}deg);">
        ${renderTileImg(code, tileAssets)}
        ${isTedashi ? '<span class="tedashi-bar"></span>' : ''}
        ${isTsumogiri ? '<span class="tsumogiri-wash"></span><span class="tsumogiri-notch"></span>' : ''}
        ${isGhost ? '<span class="ghost-wash"></span>' : ''}
      </div>
      ${showIndex && meta.idx ? `<span class="${idxClass}" style="font-size:${indexSize}px;">${esc(meta.idx)}</span>` : ''}
      ${dora ? '<span class="dora-gem" title="Active Dora">◆</span>' : ''}
      ${calledByWind ? `<span class="ghost-caller">→${esc(calledByWind)}</span>` : ''}
    </div>
  `;
}

/**
 * Render an open meld (Chi / Pon / Kan) rotated to match the seat's table orientation
 * (0 deg Player, 180 deg Toimen, -90 deg Shimocha vertical, +90 deg Kamicha vertical)
 * while ALWAYS pinning upright corner index to screen-space TOP-LEFT and gold Dora pip to TOP-RIGHT.
 */
function renderMeld(meld, ownerSeat, {
  role = 'player', // 'player' | 'toimen' | 'shimocha' | 'kamicha'
  tw = 42,
  th = 59,
  doraTiles = [],
  tileAssets,
  indexSize = 11,
} = {}) {
  const rel = ((meld.from_seat - ownerSeat) % 4 + 4) % 4;
  const tiles = [...meld.tiles];
  let rotIdx = 0;
  if (meld.type === 'Chi') {
    rotIdx = 0;
    const ci = tiles.indexOf(meld.called_tile);
    if (ci > 0) {
      const [ct] = tiles.splice(ci, 1);
      tiles.unshift(ct);
    }
  } else if (rel === 3) {
    rotIdx = 0;
  } else if (rel === 2) {
    rotIdx = 1;
  } else if (rel === 1) {
    rotIdx = tiles.length - 1;
  }
  if (meld.called_tile && tiles[rotIdx] !== meld.called_tile) {
    const ci = tiles.indexOf(meld.called_tile);
    if (ci >= 0) {
      const tmp = tiles[rotIdx];
      tiles[rotIdx] = tiles[ci];
      tiles[ci] = tmp;
    }
  }

  const isAnkan = meld.type === 'Ankan' || meld.type === 'ClosedKan';
  const items = tiles.map((code, i) => ({
    code,
    isFaceDown: isAnkan && (i === 0 || i === tiles.length - 1),
    isClaimed: !isAnkan && i === rotIdx,
  }));

  const ordered = (role === 'toimen' || role === 'shimocha') ? [...items].reverse() : items;

  const htmlTiles = ordered.map((it) => {
    const code = it.isFaceDown ? 'back' : it.code;
    const meta = TILE_META[code] || TILE_META.back;
    const src = tileSrc(code, tileAssets);
    const dora = !it.isFaceDown && isDoraTile(code, doraTiles);
    const idxCls = meta.red ? 'tile-idx is-red5' : `tile-idx suit-${meta.suit}`;

    let slotW, slotH, artRot;
    if (role === 'player') {
      slotW = it.isClaimed ? th : tw;
      slotH = it.isClaimed ? tw : th;
      artRot = it.isClaimed ? -90 : 0;
    } else if (role === 'toimen') {
      slotW = it.isClaimed ? th : tw;
      slotH = it.isClaimed ? tw : th;
      artRot = it.isClaimed ? 90 : 180;
    } else if (role === 'shimocha') {
      slotW = it.isClaimed ? tw : th;
      slotH = it.isClaimed ? th : tw;
      artRot = it.isClaimed ? 0 : -90;
    } else {
      slotW = it.isClaimed ? tw : th;
      slotH = it.isClaimed ? th : tw;
      artRot = it.isClaimed ? 0 : 90;
    }

    const tileKey = !it.isFaceDown && code && code !== 'back' ? baseRankTile(code) : '';
    const keyAttr = tileKey ? ` data-tile-key="${esc(tileKey)}"` : '';

    return `
      <div class="tile-slot"${keyAttr} style="width:${slotW}px;height:${slotH}px;">
        <div class="tile-art-wrap" style="width:${tw}px;height:${th}px;transform:translate(-50%,-50%) rotate(${artRot}deg);">
          ${renderTileImg(code, tileAssets)}
        </div>
        ${!it.isFaceDown && meta.idx ? `<span class="${idxCls}" style="font-size:${indexSize}px;">${esc(meta.idx)}</span>` : ''}
        ${dora ? '<span class="dora-gem" title="Active Dora">◆</span>' : ''}
      </div>
    `;
  }).join('');

  return `<div class="meld-group meld-role-${role}" title="${esc(meld.type)} ${esc(meld.tiles.join('-'))}">${htmlTiles}</div>`;
}

/**
 * Splice out ONE copy of `drawn_tile` from `concealed_hand` so standing + drawn + melds*3 === 14
 * (or for `decision_type === 'call_offer'`, return clean 13 standing tiles with `drawn: null`!).
 */
function splitPlayerHand(playerSeat, boardHeader = null) {
  const standing = [...playerSeat.concealed_hand];
  if (boardHeader?.decision_type === 'call_offer') {
    const totalEff = standing.length + (playerSeat.melds?.length || 0) * 3;
    if (totalEff !== 13) {
      throw new Error(`call_offer Player effective tile count mismatch: got ${totalEff} (expected 13)`);
    }
    return { standing, drawn: null, isCallOffer: true };
  }
  let drawn = playerSeat.drawn_tile;
  if (drawn) {
    const idx = standing.lastIndexOf(drawn);
    if (idx >= 0) standing.splice(idx, 1);
  } else if (standing.length % 3 === 2) {
    drawn = standing.pop();
  }
  const totalEff = standing.length + (drawn ? 1 : 0) + (playerSeat.melds?.length || 0) * 3;
  if (totalEff !== 14) {
    throw new Error(`Player effective tile count mismatch: got ${totalEff}`);
  }
  return { standing, drawn, isCallOffer: false };
}
function mapSeatsByRole(board) {
  const byRole = {};
  const byIndex = {};
  for (const s of board.seats) {
    byIndex[s.seat] = s;
    byRole[s.role] = s;
  }
  return { byRole, byIndex };
}

/**
 * Compute screen-space tile placements for a seat's traditional table-rotated pond.
 * Sideways Riichi tiles nest flush toward the inner center-facing edge of their row (#53).
 */
function layoutRotatedPond(seat, role, { cx0, cy0, cw, ch, tw, th, g = 2, rg = 3, gap = 8 }) {
  const pond = seat.pond || [];
  // Authentic Riichi Mahjong pond: strictly max 3 rows (1..6, 7..12, 13+ continuing on Row 3, NEVER Row 4!)
  const rows = [];
  if (pond.length > 0) rows.push(pond.slice(0, 6).map((entry, c) => ({ entry, pondIdx: c, row: 0, col: c })));
  if (pond.length > 6) rows.push(pond.slice(6, 12).map((entry, c) => ({ entry, pondIdx: 6 + c, row: 1, col: c })));
  if (pond.length > 12) rows.push(pond.slice(12).map((entry, c) => ({ entry, pondIdx: 12 + c, row: 2, col: c })));

  const localTiles = [];
  for (let r = 0; r < rows.length; r++) {
    let lx = 0;
    const ly = r * (th + rg);
    for (const item of rows[r]) {
      if (item.entry.is_riichi_tile) {
        localTiles.push({
          ...item,
          lx,
          ly, // flush to inner/center-facing edge (Player top, Toimen bottom on Row 1, Shimocha left, Kamicha right)
          lw: th,
          lh: tw,
          localRot: -90,
        });
        lx += th + g;
      } else {
        localTiles.push({
          ...item,
          lx,
          ly,
          lw: tw,
          lh: th,
          localRot: 0,
        });
        lx += tw + g;
      }
    }
  }

  const mapBox = (lx, ly, lw, lh, localRot) => {
    if (role === 'player') {
      const ox = cx0;
      const oy = cy0 + ch + gap;
      return { sx: ox + lx, sy: oy + ly, sw: lw, sh: lh, rot: localRot };
    }
    if (role === 'shimocha') {
      const ox = cx0 + cw + gap;
      const oy = cy0 + ch;
      return { sx: ox + ly, sy: oy - (lx + lw), sw: lh, sh: lw, rot: -90 + localRot };
    }
    if (role === 'toimen') {
      const ox = cx0 + cw;
      const oy = cy0 - gap;
      return { sx: ox - (lx + lw), sy: oy - (ly + lh), sw: lw, sh: lh, rot: 180 + localRot };
    }
    const ox = cx0 - gap;
    const oy = cy0;
    return { sx: ox - (ly + lh), sy: oy + lx, sw: lh, sh: lw, rot: 90 + localRot };
  };

  const placed = localTiles.map((lt) => ({
    ...lt,
    ...mapBox(lt.lx, lt.ly, lt.lw, lt.lh, lt.localRot),
  }));

  const rowTicks = rows.map((_, r) => {
    const label = String(r * 6 + 1);
    const ly = r * (th + rg) + Math.floor(th / 2) - 7;
    if (role === 'player') return { label, x: cx0 - 16, y: cy0 + ch + gap + ly };
    if (role === 'shimocha') return { label, x: cx0 + cw + gap + r * (th + rg) + Math.floor(th / 2) - 7, y: cy0 + ch + 4 };
    if (role === 'toimen') return { label, x: cx0 + cw + 4, y: cy0 - gap - (r * (th + rg) + Math.floor(th / 2) + 7) };
    return { label, x: cx0 - gap - (r * (th + rg) + Math.floor(th / 2) + 7), y: cy0 - 16 };
  });

  let bounds;
  if (placed.length > 0) {
    const minX = Math.min(...placed.map((p) => p.sx));
    const minY = Math.min(...placed.map((p) => p.sy));
    const maxX = Math.max(...placed.map((p) => p.sx + p.sw));
    const maxY = Math.max(...placed.map((p) => p.sy + p.sh));
    bounds = { x: minX - 6, y: minY - 6, w: maxX - minX + 12, h: maxY - minY + 12 };
  } else {
    bounds = { x: cx0, y: cy0, w: cw, h: ch };
  }

  return { tiles: placed, rowTicks, bounds };
}

/**
 * Render the complete Dark Broadcast Board Stage (v3 Stream Edition) strictly from a `wwyd-question-v2` object.
 */
function renderBoard(q, {
  variant = 'question', // 'question' | 'reveal'
  replayOnly = false,
  tileAssets,
} = {}) {
  const isReveal = variant === 'reveal';
  const { byRole, byIndex } = mapSeatsByRole(q.board);
  const bh = q.board.header;
  const doraTiles = bh.dora_tiles || [];
  const player = byRole.player;

  const maxPondLen = Math.max(
    byRole.player.pond.length,
    byRole.shimocha.pond.length,
    byRole.toimen.pond.length,
    byRole.kamicha.pond.length
  );
  const has3Rows = maxPondLen > 12;

  const W = isReveal ? 1200 : 1300;
  const H = isReveal ? (replayOnly ? 910 : 776) : 1018;

  const hudH = isReveal ? 40 : 44;
  const dockH = isReveal ? 132 : 162;
  const tw = isReveal ? (has3Rows ? 36 : 42) : 45;
  const th = isReveal ? (has3Rows ? 50 : 58) : 63;
  const g = 2;
  const rg = isReveal ? 2 : 3;
  const gap = isReveal ? 6 : 8;
  const cw = isReveal ? (has3Rows ? 206 : 246) : 284;
  const ch = isReveal ? (has3Rows ? 202 : 242) : 284;

  const feltH = H - hudH - dockH;
  const cx0 = Math.round((W - cw) / 2);
  // Shift central 4-seat pond pool slightly downward (#84) for generous Middle-Top Toimen panel clearance
  const cy0 = Math.round((feltH - ch) / 2) + (isReveal ? 18 : 24);

  const pondLayouts = {
    player: layoutRotatedPond(byRole.player, 'player', { cx0, cy0, cw, ch, tw, th, g, rg, gap }),
    shimocha: layoutRotatedPond(byRole.shimocha, 'shimocha', { cx0, cy0, cw, ch, tw, th, g, rg, gap }),
    toimen: layoutRotatedPond(byRole.toimen, 'toimen', { cx0, cy0, cw, ch, tw, th, g, rg, gap }),
    kamicha: layoutRotatedPond(byRole.kamicha, 'kamicha', { cx0, cy0, cw, ch, tw, th, g, rg, gap }),
  };

  // Expand primary spotlight + optional extra_targets[] (#180) so every target carries the exact same cue pin
  const expandedSpotlights = [];
  if (isReveal && Array.isArray(q.reveal?.spotlights)) {
    for (const sp of q.reveal.spotlights) {
      expandedSpotlights.push(sp);
      if (Array.isArray(sp.extra_targets)) {
        for (const et of sp.extra_targets) {
          expandedSpotlights.push({ ...et, pin: sp.pin });
        }
      }
    }
  }

  // Purely semantic spotlight mapping on pond tiles for Slide B
  const pondSpotlights = new Map();
  for (const sp of expandedSpotlights) {
    if (sp.seat && sp.pond_index !== undefined) {
      pondSpotlights.set(`${sp.seat}:${sp.pond_index}`, sp);
    }
  }

  // Render pond tiles + row ticks directly on smooth felt (ZERO Row-1 green box, #58)
  // Pond spotlight pins are collected into a dedicated top overlay layer (z-index: 90, #85) so NO tile can occlude them!
  const isCallOfferBoard = bh.decision_type === 'call_offer';
  let pondsHtml = '';
  let spotlightPinsHtml = '';
  const pondIdxSize = isReveal ? (has3Rows ? 11 : 13) : 14;

  for (const role of ['toimen', 'kamicha', 'shimocha', 'player']) {
    const seat = byRole[role];
    const layout = pondLayouts[role];
    const offeredPondIdx = (isCallOfferBoard && seat.seat === bh.offered_by_seat && seat.pond.length > 0)
      ? seat.pond.length - 1
      : -1;

    for (const tk of layout.rowTicks) {
      pondsHtml += `<span class="row-tick" style="left:${tk.x}px;top:${tk.y}px;">${tk.label}</span>`;
    }

    for (const pt of layout.tiles) {
      const e = pt.entry;
      const meta = TILE_META[e.tile] || TILE_META.back;
      const isTedashi = !e.tsumogiri;
      const isTsumogiri = Boolean(e.tsumogiri);
      const isGhost = e.called_by !== null && e.called_by !== undefined;
      const callerWind = isGhost && byIndex[e.called_by] ? byIndex[e.called_by].wind : null;
      // Point the caller badge toward where the caller sits on screen (player bottom, shimocha right, toimen top, kamicha left).
      const callerArrow = isGhost && byIndex[e.called_by]
        ? ({ player: '↓', shimocha: '→', toimen: '↑', kamicha: '←' }[byIndex[e.called_by].role] || '→')
        : '';
      const dora = isDoraTile(e.tile, doraTiles);
      const rOrd = e.is_riichi_tile ? (seat.riichi?.order || 1) : 0;
      const sp = pondSpotlights.get(`${role}:${pt.pondIdx}`);
      const isOfferedPond = pt.pondIdx === offeredPondIdx;

      const cls = [
        'ptile-slot',
        isTedashi ? 'is-tedashi' : 'is-tsumogiri',
        isGhost ? 'is-ghost' : '',
        rOrd === 1 ? 'riichi-halo-1' : rOrd === 2 ? 'riichi-halo-2' : '',
        isOfferedPond ? 'is-offered-pond-tile' : '',
        sp ? 'has-spotlight cue-highlight' : '',
      ].filter(Boolean).join(' ');

      const idxCls = meta.red ? 'tile-idx is-red5' : `tile-idx suit-${meta.suit}`;
      const tileKey = e.tile && e.tile !== 'back' ? baseRankTile(e.tile) : '';
      const keyAttr = tileKey ? ` data-tile-key="${esc(tileKey)}"` : '';
      const cueAttr = sp ? ` data-cue-pin="${esc(sp.pin)}"` : '';

      pondsHtml += `
        <div class="${cls}"${keyAttr}${cueAttr} style="left:${pt.sx}px;top:${pt.sy}px;width:${pt.sw}px;height:${pt.sh}px;">
          <div class="tile-art-wrap" style="width:${tw}px;height:${th}px;transform:translate(-50%,-50%) rotate(${pt.rot}deg);">
            ${renderTileImg(e.tile, tileAssets)}
            ${isTedashi ? '<span class="tedashi-bar"></span>' : ''}
            ${isTsumogiri ? '<span class="tsumogiri-wash"></span><span class="tsumogiri-notch"></span>' : ''}
          </div>
          <span class="${idxCls}" style="font-size:${pondIdxSize}px;">${esc(meta.idx)}</span>
          ${dora ? '<span class="dora-gem">◆</span>' : ''}
          ${callerWind ? `<span class="ghost-caller">${callerArrow}${esc(callerWind)}</span>` : ''}
        </div>
      `;
      if (sp) {
        spotlightPinsHtml += `<span class="spotlight-pin spotlight-pin-abs" data-cue-pin="${esc(sp.pin)}" style="left:${pt.sx - 12}px;top:${pt.sy - 12}px;">${esc(sp.pin)}</span>`;
      }
    }
  }

  // Guided Hint focus box (100% declarative from question.guided_focus.target)
  let guidedBoxHtml = '';
  const gf = q.question?.guided_focus;
  if (!isReveal && gf) {
    let rect;
    if (gf.target === 'center') {
      rect = { x: cx0 - 8, y: cy0 - 8, w: cw + 16, h: ch + 16 };
    } else if (gf.target === 'shimocha_with_melds') {
      const b = pondLayouts.shimocha.bounds;
      rect = { x: b.x, y: 8, w: W - b.x - 10, h: (b.y + b.h) - 8 };
    } else if (pondLayouts[gf.target]) {
      rect = pondLayouts[gf.target].bounds;
    } else {
      rect = { x: cx0 - 8, y: cy0 - 8, w: cw + 16, h: ch + 16 };
    }
    guidedBoxHtml = `
      <div class="guided-focus-frame" style="left:${rect.x}px;top:${rect.y}px;width:${rect.w}px;height:${rect.h}px;">
        <span class="guided-focus-tag">${esc(gf.tag)}</span>
      </div>
    `;
  }

  // Center Spotlight ring on Slide B
  let extraSpotHtml = '';
  for (const sp of expandedSpotlights) {
    if (sp.seat === 'center') {
      extraSpotHtml += `<div class="center-spot-ring cue-highlight" data-cue-pin="${esc(sp.pin)}" style="left:${cx0 - 4}px;top:${cy0 - 4}px;width:${cw + 8}px;height:${ch + 8}px;"><span class="spotlight-pin big-pin" data-cue-pin="${esc(sp.pin)}">${esc(sp.pin)}</span></div>`;
    }
  }

  // Enlarged Stream Center Compass Box
  const renderCenterSeat = (role) => {
    const s = byRole[role];
    const delta = s.score - player.score;
    const isDealer = s.is_dealer;
    const r = s.riichi || {};
    const rBadge = r.declared
      ? `<span class="c-riichi r${r.order || 1}">R#${r.order || 1}${r.ippatsu_live ? '⚡' : ''}</span>`
      : '';
    const dBadge = isDealer ? '<span class="c-dlr">親</span>' : '';
    const cssRole = role === 'player' ? 'hero' : role;
    return `
      <div class="c-seat c-${cssRole} ${s.is_player ? 'is-hero-seat' : ''} ${isDealer ? 'is-dealer-seat' : ''}">
        <div class="c-seat-top">
          <span class="c-wind ${isDealer ? 'dealer' : ''}">${WIND_KANJI[s.wind]}${s.wind}</span>
          ${dBadge}
          <span class="c-rank r-${s.rank}">${ordinal(s.rank)}</span>
          ${rBadge}
        </div>
        <div class="c-seat-score">${fmtScore(s.score)}</div>
        <div class="c-seat-sub">${s.is_player ? `PLAYER · ${s.dan_label}` : `${fmtDelta(delta)}`}</div>
      </div>
    `;
  };

  const renderRiichiStick = (role) => {
    const s = byRole[role];
    if (!s.riichi?.declared) return '';
    const ord = s.riichi.order || 1;
    const cssRole = role === 'player' ? 'hero' : role;
    return `<div class="rstick rstick-${cssRole} ord-${ord}"><span class="rstick-dot"></span></div>`;
  };

  const wallUrgency = bh.live_wall_remaining <= 3 ? 'wall-crit' : bh.live_wall_remaining <= 16 ? 'wall-warn' : '';

  const centerBoxHtml = `
    <div class="center-box ${has3Rows && isReveal ? 'center-compact' : ''}" style="left:${cx0}px;top:${cy0}px;width:${cw}px;height:${ch}px;">
      ${renderRiichiStick('toimen')}
      ${renderRiichiStick('kamicha')}
      ${renderRiichiStick('shimocha')}
      ${renderRiichiStick('player')}
      ${renderCenterSeat('toimen')}
      <div class="c-mid-row">
        ${renderCenterSeat('kamicha')}
        <div class="c-core">
          <div class="c-round">${esc(bh.round_label)}</div>
          <div class="c-wall ${wallUrgency}">${bh.live_wall_remaining} left</div>
        </div>
        ${renderCenterSeat('shimocha')}
      </div>
      ${renderCenterSeat('player')}
    </div>
  `;

  // Crisp inline vector compass arrows (#60/#79/#80/#87): 100% immune to CSS writing-mode glyph rotation!
  // Shimocha's vertical panel has transform:rotate(180deg), so a LEFT path inside it renders pointing RIGHT (→)!
  const arrowSvg = (dir) => {
    const path = dir === 'up'
      ? 'M8 13V3M4 7l4-4 4 4'
      : dir === 'left'
        ? 'M13 8H3M7 4L3 8l4 4'
        : 'M3 8h10M9 4l4 4-4 4';
    return `<svg class="perim-arrow-svg" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="${path}" stroke="#FBBF24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  };
  const formatSeatHeader = (role, s) => {
    if (role === 'toimen') return `${arrowSvg('up')} <strong>TOIMEN</strong> · ${WIND_NAME[s.wind]} (${WIND_KANJI[s.wind]})`;
    if (role === 'shimocha') return `<strong>SHIMOCHA</strong> · ${WIND_NAME[s.wind]} (${WIND_KANJI[s.wind]}) ${arrowSvg('left')}`;
    return `${arrowSvg('left')} <strong>KAMICHA</strong> · ${WIND_NAME[s.wind]} (${WIND_KANJI[s.wind]})`;
  };

  // STRICT 4-CORNER SEAT-ROTATED OPEN MELDS: borderless direct on felt (#175)
  const renderCornerMelds = (role) => {
    const s = byRole[role];
    if (!s.melds || s.melds.length === 0) return '';

    const count = s.melds.length;
    const isVert = role === 'shimocha' || role === 'kamicha';
    const mTw = isReveal
      ? (isVert ? (count >= 3 ? 28 : 32) : (count >= 3 ? 31 : 36))
      : (isVert ? (count >= 3 ? 34 : 40) : (count >= 3 ? 38 : 44));
    const mTh = isReveal
      ? (isVert ? (count >= 3 ? 40 : 45) : (count >= 3 ? 44 : 50))
      : (isVert ? (count >= 3 ? 48 : 56) : (count >= 3 ? 53 : 62));
    const mIdx = isReveal ? 11 : 13;

    const meldSpots = expandedSpotlights.filter((sp) => sp.seat === role && sp.meld_index !== undefined);

    const cornerPosClass = role === 'toimen'
      ? 'corner-tl'
      : role === 'shimocha'
        ? 'corner-tr corner-vert'
        : 'corner-bl corner-vert';

    const indexedMelds = s.melds.map((m, origIdx) => ({ m, origIdx }));
    // Authentic Riichi call ordering: melds[0] (first call) sits at that seat's FAR RIGHT.
    // Toimen (180°, top-left) far right = screen left (keep order);
    // Shimocha (-90°, top-right) far right = screen top (keep order);
    // Kamicha (+90°, bottom-left) far right = screen bottom (reverse top-to-bottom).
    const orderedMelds = role === 'kamicha' ? [...indexedMelds].reverse() : indexedMelds;
    const meldsHtml = orderedMelds.map(({ m, origIdx }) => {
      const sp = meldSpots.find((x) => x.meld_index === origIdx);
      return `<div class="corner-meld-item ${sp ? 'meld-spotlight cue-highlight' : ''}" data-meld-idx="${origIdx}"${sp ? ` data-cue-pin="${esc(sp.pin)}"` : ''}>
        ${renderMeld(m, s.seat, { role, tw: mTw, th: mTh, doraTiles, tileAssets, indexSize: mIdx })}
        ${sp ? `<span class="spotlight-pin meld-pin" data-cue-pin="${esc(sp.pin)}">${esc(sp.pin)}</span>` : ''}
      </div>`;
    }).join('');

    return `
      <div class="corner-melds ${cornerPosClass}">
        <div class="corner-row ${isVert ? 'corner-col' : ''}">${meldsHtml}</div>
      </div>
    `;
  };

  // ALWAYS-CENTERED SEAT PANELS ON ALL SIDES (open OR closed, zero jumping! #87)
  // When Shimocha/Kamicha has open melds in its corner, offset its centered seat panel cleanly inward so zero overlap!
  const renderPerimeterTag = (role) => {
    const s = byRole[role];
    const hasMelds = Boolean(s.melds && s.melds.length > 0);
    const r = s.riichi || {};
    const badges = [
      s.is_dealer ? '<span class="pill pill-dealer">DEALER</span>' : '',
      r.declared ? `<span class="pill pill-r${r.order || 1}">RIICHI #${r.order || 1} T${r.turn}</span>` : '',
      r.ippatsu_live ? '<span class="pill pill-ipp">IPPATSU</span>' : '',
    ].filter(Boolean).join('');

    if (role === 'toimen') {
      return `
        <div class="perim-chip perim-top-center" style="top:10px;">
          <div class="perim-line">${formatSeatHeader(role, s)}</div>
          ${badges ? `<div class="perim-badges">${badges}</div>` : ''}
        </div>
      `;
    }

    const posClass = role === 'kamicha' ? 'perim-left perim-vert' : 'perim-right perim-vert';
    const topPx = cy0 + Math.round(ch / 2);
    const sideOffset = hasMelds ? (isReveal ? 74 : 84) : 14;
    const sideStyle = role === 'kamicha' ? `left:${sideOffset}px;` : `right:${sideOffset}px;`;

    return `
      <div class="perim-chip ${posClass}" style="top:${topPx}px;${sideStyle}">
        <div class="perim-line">${formatSeatHeader(role, s)}</div>
        ${badges ? `<div class="perim-badges">${badges}</div>` : ''}
      </div>
    `;
  };

  // Compact Top Board HUD Bar (#84)
  const hudTileW = isReveal ? 24 : 26;
  const hudTileH = isReveal ? 34 : 36;
  const hudIdx = isReveal ? 9 : 10;
  const indHtml = (bh.dora_indicators || []).map((t) => renderUprightTile(t, { w: hudTileW, h: hudTileH, tileAssets, showIndex: true, indexSize: hudIdx })).join('');
  const doraHtml = (bh.dora_tiles || []).map((t) => renderUprightTile(t, { w: hudTileW, h: hudTileH, doraTiles: [], tileAssets, showIndex: true, indexSize: hudIdx })).join('');

  const wallPillText = bh.live_wall_remaining === 0
    ? '⚡ 0 LEFT · FINAL'
    : `${bh.live_wall_remaining} LEFT`;

  const topHudHtml = `
    <div class="board-hud" style="height:${hudH}px;">
      <div class="hud-left">
        <span class="hud-round">${esc(bh.round_label)}</span>
        <span class="hud-meta">${bh.honba} Honba</span>
        <span class="hud-meta kyotaku">${bh.riichi_sticks} Kyotaku</span>
      </div>
      <div class="hud-dora">
        <span class="hud-dora-lbl">IND</span>
        ${indHtml}
        <span class="hud-arrow">→</span>
        <span class="hud-dora-lbl dora-gold">DORA ◆</span>
        ${doraHtml}
      </div>
      <div class="hud-right">
        <span class="hud-turn">T${bh.turn}</span>
        <span class="hud-wall ${wallUrgency}">${wallPillText}</span>
      </div>
    </div>
  `;

  // Player Hand Dock (14-tile self-turn OR clean 13-tile call_offer!)
  const { standing, drawn, isCallOffer } = splitPlayerHand(player, bh);
  const heroTw = isReveal ? 46 : 63;
  const heroTh = isReveal ? 64 : 88;
  const heroIdx = isReveal ? 13 : 15;
  const heroMeldTw = isReveal ? 38 : 48;
  const heroMeldTh = isReveal ? 53 : 67;
  const heroMeldIdx = isReveal ? 11 : 13;

  // Mahjong Soul-style floating action popup buttons (CHI / PON / KAN / SKIP) with A/B badges (#163)
  const popupOptIds = new Set();
  const popupItems = [];
  const ankanOpt = q.question.options.find((o) => o.action === 'Ankan');

  if (isCallOffer) {
    const chiOpts = q.question.options.filter((o) => o.action === 'Chi');
    const ponOpts = q.question.options.filter((o) => o.action === 'Pon');
    const passOpt = q.question.options.find((o) => o.action === 'Pass');
    if (chiOpts.length) {
      chiOpts.forEach((o) => popupOptIds.add(o.id));
      popupItems.push({ kind: 'chi', label: 'CHI', tile: chiOpts[0].tile, opt: chiOpts.length === 1 ? chiOpts[0] : null, opts: chiOpts });
    }
    if (ponOpts.length) {
      ponOpts.forEach((o) => popupOptIds.add(o.id));
      popupItems.push({ kind: 'pon', label: 'PON', tile: ponOpts[0].tile, opt: ponOpts.length === 1 ? ponOpts[0] : null, opts: ponOpts });
    }
    if (passOpt) popupOptIds.add(passOpt.id);
    popupItems.push({ kind: 'skip', label: 'SKIP', tile: null, opt: passOpt || null, opts: passOpt ? [passOpt] : [] });
  } else if (ankanOpt) {
    popupOptIds.add(ankanOpt.id);
    popupItems.push({ kind: 'kan', label: 'KAN', tile: ankanOpt.tile, opt: ankanOpt, opts: [ankanOpt] });
    const otherOpts = q.question.options.filter((o) => o.action !== 'Ankan');
    if (otherOpts.length === 1) {
      // 2-option Riichi Ankan vs Skip: map the single Skip option directly onto the SKIP button
      popupOptIds.add(otherOpts[0].id);
      popupItems.push({ kind: 'skip', label: 'SKIP', tile: null, opt: otherOpts[0], opts: [otherOpts[0]] });
    } else {
      // Multi-discard non-Ankan spot (e.g. q83): show authentic unbadged SKIP button while B/C/D sit on Player's hand tiles
      popupItems.push({ kind: 'skip', label: 'SKIP', tile: null, opt: null, opts: [] });
    }
  }

  const popupTileW = isReveal ? 24 : 30;
  const popupTileH = isReveal ? 34 : 42;
  const popupTileIdx = isReveal ? 9 : 11;
  const callOfferHintHtml = (!isReveal && isCallOffer)
    ? '<div class="mjs-call-discard-hint" data-call-discard-hint></div>'
    : '';
  const actionPopupHtml = popupItems.length
    ? `<div class="mjs-action-popup ${isReveal ? 'mjs-popup-reveal' : ''}">
        ${callOfferHintHtml}
        <div class="mjs-popup-btns">
        ${popupItems.map((it) => {
          const opt = it.opt;
          const optsList = it.opts || (opt ? [opt] : []);
          const isRec = isReveal && optsList.some((o) => o.is_recommended);
          const isTrap = isReveal && !isRec && optsList.some((o) => o.is_trap);
          const stateCls = isRec ? 'mjs-btn-rec' : (isTrap ? 'mjs-btn-trap' : '');
          const pinCls = isReveal
            ? (isRec ? 'mjs-opt-pin pin-rec' : (isTrap ? 'mjs-opt-pin pin-trap' : 'mjs-opt-pin pin-neutral'))
            : 'mjs-opt-pin pin-neutral';
          const badgeLabel = optsList.length ? optsList.map((o) => o.id).join('/') : '';
          const badgeHtml = badgeLabel ? `<span class="${pinCls}">${esc(badgeLabel)}</span>` : '';
          const tileHtml = it.tile
            ? `<span class="mjs-btn-tile">${renderUprightTile(it.tile, { w: popupTileW, h: popupTileH, doraTiles, tileAssets, showIndex: true, indexSize: popupTileIdx })}</span>`
            : '';
          const tileIdxStr = it.tile ? (TILE_META[it.tile]?.idx || it.tile) : '';
          const resolvedAction = (optsList[0]?.action) || (it.kind === 'skip' ? 'Pass' : (it.kind === 'chi' ? 'Chi' : it.kind === 'pon' ? 'Pon' : it.kind));
          const pickAttrs = !isReveal
            ? ` data-pick-popup="1" data-pick-action="${esc(resolvedAction)}" data-pick-tile="${esc(it.tile || '')}" data-pick-opt-id="${esc(opt?.id || '')}" data-pick-label="${esc(it.label + (tileIdxStr ? ' ' + tileIdxStr : ''))}" role="button" tabindex="0"`
            : '';
          return `
            <div class="mjs-btn mjs-btn-${it.kind} ${stateCls}"${pickAttrs}>
              ${badgeHtml}
              ${tileHtml}
              <span class="mjs-btn-lbl">${it.label}</span>
            </div>
          `;
        }).join('')}
        </div>
      </div>`
    : '';

  const tileOptionMap = new Map();
  if (!isCallOffer) {
    for (const opt of q.question.options) {
      if (popupOptIds.has(opt.id)) continue;
      if (!tileOptionMap.has(opt.tile)) tileOptionMap.set(opt.tile, []);
      tileOptionMap.get(opt.tile).push(opt);
    }
  } else {
    for (const opt of q.question.options) {
      if ((opt.action === 'Chi' || opt.action === 'Pon') && opt.discard_tile) {
        if (!tileOptionMap.has(opt.discard_tile)) tileOptionMap.set(opt.discard_tile, []);
        tileOptionMap.get(opt.discard_tile).push(opt);
      }
    }
  }

  const assignedPins = new Map();
  for (const [tileCode, opts] of tileOptionMap.entries()) {
    if (!isCallOffer && drawn === tileCode && !standing.includes(tileCode)) {
      assignedPins.set('drawn', opts);
    } else {
      const idx = standing.indexOf(tileCode);
      if (idx >= 0) assignedPins.set(`s:${idx}`, opts);
      else if (!isCallOffer && drawn === tileCode) assignedPins.set('drawn', opts);
    }
  }

  const playerSpotlightMap = new Map();
  for (const sp of expandedSpotlights) {
    if (sp.seat === 'player' && sp.player_tile) {
      const freeStandingIdx = standing.findIndex((t, i) => t === sp.player_tile && !playerSpotlightMap.has(`s:${i}`));
      if (drawn === sp.player_tile && !standing.includes(sp.player_tile) && !playerSpotlightMap.has('drawn')) {
        playerSpotlightMap.set('drawn', sp);
      } else if (freeStandingIdx >= 0) {
        playerSpotlightMap.set(`s:${freeStandingIdx}`, sp);
      } else if (drawn === sp.player_tile && !playerSpotlightMap.has('drawn')) {
        playerSpotlightMap.set('drawn', sp);
      }
    }
  }

  const renderPlayerSlot = (code, slotKey, isDrawn = false) => {
    const opts = assignedPins.get(slotKey);
    const sp = playerSpotlightMap.get(slotKey);
    let pinHtml = '';
    let hlColor = null;

    if (opts && opts.length) {
      const label = opts.map((o) => o.id).join('/');
      const hasRec = opts.some((o) => o.is_recommended);
      const isTrap = isReveal && !hasRec && opts.some((o) => o.is_trap);
      const pinCls = isReveal
        ? (hasRec ? 'opt-pin pin-rec' : isTrap ? 'opt-pin pin-trap' : 'opt-pin pin-neutral')
        : 'opt-pin pin-neutral';
      if (isReveal && hasRec) hlColor = '#34D399';
      else if (isReveal && isTrap) hlColor = '#F87171';
      pinHtml = `<span class="${pinCls}">${esc(label)}</span>`;
    }

    const canPickTile = !isReveal;
    const tileIdxLabel = TILE_META[code]?.idx || code;
    const pickTileAttrs = canPickTile
      ? ` data-pick-tile="${esc(code)}" data-pick-slot="${esc(slotKey)}" data-pick-label="${esc(tileIdxLabel)}" role="button" tabindex="0"`
      : '';

    return `
      <div class="hero-tile-col ${isDrawn ? 'is-drawn-col' : ''} ${canPickTile ? 'is-pickable-tile' : ''}"${pickTileAttrs}>
        ${isDrawn ? '<span class="drawn-tag">DRAWN</span>' : '<span class="drawn-spacer"></span>'}
        <div class="hero-tile-wrap ${sp ? 'hero-tile-spotlight cue-highlight' : ''}"${sp ? ` data-cue-pin="${esc(sp.pin)}"` : ''}>
          ${canPickTile ? `<span class="pick-tag">${isCallOffer ? 'DISCARD' : 'YOUR PICK'}</span>` : ''}
          ${renderUprightTile(code, {
            w: heroTw,
            h: heroTh,
            doraTiles,
            tileAssets,
            showIndex: true,
            indexSize: heroIdx,
            highlightColor: hlColor,
          })}
          ${sp ? `<span class="spotlight-pin hero-spot-pin" data-cue-pin="${esc(sp.pin)}">${esc(sp.pin)}</span>` : ''}
        </div>
        <div class="pin-slot">${pinHtml}</div>
      </div>
    `;
  };

  const standingHtml = standing.map((t, i) => renderPlayerSlot(t, `s:${i}`, false)).join('');
  const drawnHtml = drawn ? renderPlayerSlot(drawn, 'drawn', true) : '';
  // Authentic Riichi call ordering: Player's first call (melds[0]) sits at FAR RIGHT; later calls stack left.
  const playerMeldsHtml = (player.melds && player.melds.length)
    ? `<div class="hero-melds-box">
         <div class="hero-melds-list">
           ${player.melds.map((m, origIdx) => ({ m, origIdx })).reverse().map(({ m, origIdx }) => `<div class="hero-meld-item" data-meld-idx="${origIdx}">${renderMeld(m, player.seat, { role: 'player', tw: heroMeldTw, th: heroMeldTh, doraTiles, tileAssets, indexSize: heroMeldIdx })}</div>`).join('')}
         </div>
       </div>`
    : '';

  const pRiichi = player.riichi || {};
  const playerRiichiBadges = [
    pRiichi.declared ? `<span class="hero-riichi-pill r${pRiichi.order || 1}">RIICHI #${pRiichi.order || 1} T${pRiichi.turn}</span>` : '',
    pRiichi.ippatsu_live ? '<span class="pill pill-ipp">IPPATSU</span>' : '',
  ].filter(Boolean).join('');

  const playerDockHtml = `
    <div class="hero-dock ${pRiichi.declared ? 'is-player-riichi' : ''}" style="height:${dockH}px;">
      <div class="hero-dock-meta">
        <div class="hero-badge-group">
          <span class="hero-badge">PLAYER · ${WIND_NAME[player.wind].toUpperCase()} (${WIND_KANJI[player.wind]})</span>
          ${playerRiichiBadges}
        </div>
        <span class="hero-meta-txt">${player.shanten === 0 ? 'TENPAI' : `${player.shanten}-SHANTEN`} · ${player.dan_label} · ${ordinal(player.rank)} (${fmtScore(player.score)})</span>
        <span class="hero-pond-spacer"></span>
      </div>
      <div class="hero-tiles-row">
        <div class="hero-hand-main">
          <div class="hero-standing">${standingHtml}</div>
          ${drawnHtml ? `<div class="hero-drawn-gap"></div>${drawnHtml}` : ''}
        </div>
        ${playerMeldsHtml}
      </div>
    </div>
  `;

  const callActionList = isCallOffer
    ? [...new Set(q.question.options.filter((o) => o.action === 'Chi' || o.action === 'Pon').map((o) => o.action))]
    : [];
  const callOfferAttrs = isCallOffer
    ? ` data-call-offer="1" data-call-actions="${esc(callActionList.join(','))}" data-offered-tile="${esc(bh.offered_tile || '')}"`
    : '';

  return `
    <div class="board-stage ${isReveal ? 'board-reveal' : 'board-question'}"${callOfferAttrs} style="width:${W}px;height:${H}px;">
      ${topHudHtml}
      <div class="felt-arena">
        ${pondsHtml}
        ${centerBoxHtml}
        ${renderCornerMelds('toimen')}
        ${renderCornerMelds('shimocha')}
        ${renderCornerMelds('kamicha')}
        ${renderPerimeterTag('toimen')}
        ${renderPerimeterTag('kamicha')}
        ${renderPerimeterTag('shimocha')}
        ${guidedBoxHtml}
        ${actionPopupHtml}
        ${extraSpotHtml}
        ${spotlightPinsHtml ? `<div class="spotlight-overlay">${spotlightPinsHtml}</div>` : ''}
      </div>
      ${playerDockHtml}
    </div>
  `;
}

/**
 * charts_renderer.mjs
 *
 * 100% Data-Driven Pure-SVG Dark Broadcast chart renderer for Slide C.
 * Reads declarative `chart.svg` specs directly from `wwyd_questions/qXX_*.json`
 * (zero per-question hardcoded data or switch statements).
 */

function estChartMonoW(str, fontSize) {
  return String(str ?? '').length * (fontSize * 0.65);
}

function estChartSansW(str, fontSize) {
  const s = String(str ?? '');
  let units = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if ('MW@#%&mw'.includes(ch)) units += 0.80;
    else if ((ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || '→\u2014–+=/×%'.includes(ch)) units += 0.63;
    else if ("iljtfrI1.,:;|!()[]'\" ".includes(ch)) units += 0.37;
    else units += 0.56;
  }
  return units * fontSize * 1.04;
}

function wrapChartLines(text, maxW, fontSize, estFn) {
  const s = String(text ?? '').trim();
  if (!s || estFn(s, fontSize) <= maxW) return [s];
  const words = s.split(/\s+/);
  if (words.length < 2) return [s];
  let bestIdx = 1;
  let bestMax = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' ');
    const l2 = words.slice(i).join(' ');
    const m = Math.max(estFn(l1, fontSize), estFn(l2, fontSize));
    if (m < bestMax) {
      bestMax = m;
      bestIdx = i;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function buildAutoXTicks(xMin, xMax) {
  const span = Math.max(1e-9, xMax - xMin);
  const rawStep = span / 5;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const mults = [1, 2, 2.5, 5, 10];
  let step = mag * 10;
  for (const m of mults) {
    const cand = m * mag;
    if (span / cand <= 6) {
      step = cand;
      break;
    }
  }
  const startIdx = Math.ceil((xMin - 1e-9) / step);
  const endIdx = Math.floor((xMax + 1e-9) / step);
  const ticks = [];
  for (let k = startIdx; k <= endIdx; k++) {
    const raw = k * step;
    const v = Math.abs(raw) < 1e-9 ? 0 : Math.round(raw * 1e6) / 1e6;
    ticks.push(v);
  }
  if (xMin <= 0 && xMax >= 0 && !ticks.includes(0)) ticks.push(0);
  ticks.sort((a, b) => a - b);
  return ticks.length ? ticks : [0, xMax];
}

/**
 * Render a stream-readable grouped horizontal bar chart SVG (1200 x 686+)
 * from a declarative `chart.svg` spec:
 *   { title, x_max, x_ticks, unit, legend: [{label, color, opacity?}],
 *     groups: [{ title, subtitle, rows: [{ label, value, display, color, bold?, highlight?, opacity?, tag?, tag_color? }] }],
 *     footnote }
 */
function renderChartSvg(spec) {
  const {
    title = '',
    x_max: xMax = 10,
    x_ticks: rawXTicks,
    unit = '%',
    legend = [],
    groups = [],
    footnote = '',
  } = spec;

  const W = 1200;
  const maxTextW = W - 28;
  const padL = 330;

  // Title layout (word-wrap onto 2 lines when > ~105 chars or wider than W - 28 at 15.5px)
  let titleLines = [title];
  let titleFont = 20;
  let titleLineStep = 0;
  let titleExtraH = 0;
  const estT20 = estChartSansW(title, 20);
  if (title.length > 105 || estT20 > maxTextW) {
    const singleScale = Math.floor((20 * maxTextW / Math.max(1, estT20)) * 10) / 10;
    if (title.length <= 105 && singleScale >= 15.5) {
      titleFont = singleScale;
    } else {
      titleLines = wrapChartLines(title, maxTextW, 17.5, estChartSansW);
      if (titleLines.length > 1) {
        const maxTW = Math.max(...titleLines.map((ln) => estChartSansW(ln, 17.5)));
        titleFont = maxTW > maxTextW ? Math.max(11, Math.floor((17.5 * maxTextW / maxTW) * 10) / 10) : 17.5;
        titleLineStep = Math.round(titleFont * 1.2);
        titleExtraH = titleLineStep;
      } else {
        titleFont = Math.max(11, singleScale);
      }
    }
  }

  // Footnote layout (word-wrap cleanly onto 2 lines when wider than W - 28, scale down to 9.5+ if still wide)
  let footLines = footnote ? [footnote] : [];
  let footFont = 14;
  let footLineStep = 0;
  let footExtraH = 0;
  if (footnote) {
    const estF14 = estChartSansW(footnote, 14);
    if (estF14 > maxTextW) {
      if (estChartSansW(footnote, 12) <= maxTextW) {
        footFont = Math.floor((14 * maxTextW / estF14) * 10) / 10;
      } else {
        footLines = wrapChartLines(footnote, maxTextW, 12.5, estChartSansW);
        const maxFW = Math.max(...footLines.map((ln) => estChartSansW(ln, 12.5)));
        footFont = maxFW > maxTextW ? Math.max(9.5, Math.floor((12.5 * maxTextW / maxFW) * 10) / 10) : 12.5;
        const maxFW2 = Math.max(...footLines.map((ln) => estChartSansW(ln, footFont)));
        if (maxFW2 > maxTextW) {
          footFont = Math.max(7.5, Math.floor((footFont * maxTextW / maxFW2) * 10) / 10);
        }
        if (footLines.length > 1) {
          footLineStep = Math.round(footFont * 1.32);
          footExtraH = footLineStep;
        }
      }
    }
  }

  const H = 686 + titleExtraH + footExtraH;
  const padT = 82 + titleExtraH;
  const padB = (footnote ? 58 : 40) + footExtraH;
  const plotH = H - padT - padB;

  const allRowValues = groups.flatMap((g) =>
    (g.rows || []).map((r) => Number(r.value)).filter((v) => Number.isFinite(v))
  );
  const hasExplicitTicks = Array.isArray(rawXTicks) && rawXTicks.length > 0;
  const explicitTickVals = hasExplicitTicks
    ? rawXTicks.map(Number).filter((v) => Number.isFinite(v))
    : [];
  const xMin = spec.x_min !== undefined
    ? Number(spec.x_min)
    : Math.min(0, ...explicitTickVals, ...allRowValues);
  const xMaxEff = Math.max(xMax, ...explicitTickVals, ...allRowValues, xMin + 1e-9);
  const span = Math.max(1e-9, xMaxEff - xMin);
  const xTicks = hasExplicitTicks ? explicitTickVals : buildAutoXTicks(xMin, xMaxEff);

  const totalRows = groups.reduce((acc, g) => acc + (g.rows ? g.rows.length : 0), 0);
  const groupGaps = Math.max(0, groups.length - 1);
  const groupLayout = groups.map((g) => {
    const gTitleW = estChartSansW(g.title || '', 17);
    const gTitleFont = gTitleW > maxTextW ? Math.max(10, Math.floor((17 * maxTextW / gTitleW) * 10) / 10) : 17;
    const gSubW = estChartMonoW(g.subtitle || '', 13.5);
    const stackSub = Boolean(g.subtitle) && (estChartSansW(g.title || '', gTitleFont) + gSubW + 32 > maxTextW);
    return { g, gTitleFont, stackSub, headerH: stackSub ? 44 : 30 };
  });
  const totalHeaderH = groupLayout.reduce((acc, gl) => acc + gl.headerH, 0);
  const availH = plotH - totalHeaderH - groupGaps * 14;
  const rowPitch = Math.min(42, Math.max(23, Math.floor(availH / Math.max(1, totalRows))));
  const barH = Math.max(16, Math.min(26, rowPitch - 7));
  const labelFont = totalRows >= 16 ? 15.5 : 17.5;
  const valFont = totalRows >= 16 ? 15.5 : 17.5;
  const tagFont = totalRows >= 16 ? 13.5 : 15;

  // Dynamic right padding so long bar values + right-side tags get clean room inside W - 14
  let maxReqPadR = 176;
  for (const grp of groups) {
    for (const r of grp.rows || []) {
      const rv = Number.isFinite(Number(r.value)) ? Number(r.value) : 0;
      const frac = rv < 0
        ? Math.max(0, Math.min(1, (0 - xMin) / span))
        : Math.max(0, Math.min(1, (rv - xMin) / span));
      if (frac <= 0.05 || frac >= 0.99) continue;
      const valText = r.display || `${r.value}${unit}`;
      const rightW = 10 + estChartMonoW(valText, valFont) + (r.tag ? (10 + estChartMonoW(r.tag, tagFont)) : 0);
      const maxPlotWForRow = (W - 14 - padL - rightW) / frac;
      const reqPadR = (W - padL) - maxPlotWForRow;
      if (reqPadR > maxReqPadR) maxReqPadR = reqPadR;
    }
  }
  const padR = Math.min(280, Math.max(176, Math.ceil(maxReqPadR)));
  const plotW = W - padL - padR;

  const scaleX = (v) => padL + Math.max(0, Math.min(1, (v - xMin) / span)) * plotW;
  const xZero = scaleX(0);

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" class="chart-svg">`;

  // Row 1: Chart title (1 or 2 lines, never clips at right edge)
  if (titleLines.length === 1) {
    svg += `<text x="14" y="26" fill="#F8FAFC" font-size="${titleFont}" font-weight="800" font-family="'Segoe UI', Inter, sans-serif">${esc(titleLines[0])}</text>`;
  } else {
    svg += `<text x="14" y="22" fill="#F8FAFC" font-size="${titleFont}" font-weight="800" font-family="'Segoe UI', Inter, sans-serif">${esc(titleLines[0])}</text>`;
    svg += `<text x="14" y="${22 + titleLineStep}" fill="#F8FAFC" font-size="${titleFont}" font-weight="800" font-family="'Segoe UI', Inter, sans-serif">${esc(titleLines[1])}</text>`;
  }

  // Row 2: Legend cleanly below title (auto-scales if wide so right-most legend item never clips)
  if (legend.length) {
    const rawLegW = legend.reduce((acc, it) => acc + estChartSansW(it.label || '', 14.5) + 36, 0);
    const legScale = rawLegW > maxTextW ? Math.max(0.65, (W - 32) / rawLegW) : 1;
    const legFont = Math.floor(14.5 * legScale * 10) / 10;
    let lx = 14;
    for (const it of legend) {
      svg += `<rect x="${Math.round(lx)}" y="${42 + titleExtraH}" width="14" height="14" rx="3" fill="${esc(it.color)}" opacity="${it.opacity ?? 1}"/>`;
      svg += `<text x="${Math.round(lx + 20)}" y="${54 + titleExtraH}" fill="#E2E8F0" font-size="${legFont}" font-weight="700" font-family="'Segoe UI', Inter, sans-serif">${esc(it.label)}</text>`;
      lx += estChartSansW(it.label || '', legFont) + 34 * legScale;
    }
  }

  // Vertical gridlines & axis ticks (select non-overlapping labels using rendered mono width >= 12px clearance)
  const sortedTicks = [...new Set(xTicks.map(Number).filter((v) => Number.isFinite(v)))].sort((a, b) => a - b);
  const tickItems = sortedTicks.map((tk) => {
    const x = scaleX(tk);
    const labelText = `${tk}${unit}`;
    const w = estChartMonoW(labelText, 14);
    return { tk, x, labelText, left: x - w / 2, right: x + w / 2 };
  });
  for (const it of tickItems) {
    const isZero = it.tk === 0;
    svg += `<line x1="${it.x}" y1="${padT - 8}" x2="${it.x}" y2="${H - padB + 4}" stroke="${isZero ? '#334155' : '#1E293B'}" stroke-width="${isZero ? '1.8' : '1.3'}" stroke-dasharray="${isZero ? '' : '4 4'}"/>`;
  }
  const TICK_CLEAR_PX = 12;
  const keptTickIdx = new Set();
  if (tickItems.length > 0) {
    const zeroIdx = tickItems.findIndex((it) => it.tk === 0);
    const fitsFrame = (it) => it.left >= 4 && it.right <= W - 4;
    const clears = (a, b) => (a.right + TICK_CLEAR_PX <= b.left) || (b.right + TICK_CLEAR_PX <= a.left);

    if (zeroIdx >= 0) {
      keptTickIdx.add(zeroIdx);
      const lastIdx = tickItems.length - 1;
      const hasRightAnchor = lastIdx > zeroIdx && fitsFrame(tickItems[lastIdx]) && clears(tickItems[zeroIdx], tickItems[lastIdx]);
      if (hasRightAnchor) keptTickIdx.add(lastIdx);
      let prevRight = tickItems[zeroIdx].right;
      for (let i = zeroIdx + 1; i < (hasRightAnchor ? lastIdx : tickItems.length); i++) {
        const it = tickItems[i];
        if (!fitsFrame(it)) continue;
        if (it.left >= prevRight + TICK_CLEAR_PX && (!hasRightAnchor || it.right + TICK_CLEAR_PX <= tickItems[lastIdx].left)) {
          keptTickIdx.add(i);
          prevRight = it.right;
        }
      }

      const hasLeftAnchor = zeroIdx > 0 && fitsFrame(tickItems[0]) && clears(tickItems[0], tickItems[zeroIdx]);
      if (hasLeftAnchor) keptTickIdx.add(0);
      let prevLeft = tickItems[zeroIdx].left;
      for (let i = zeroIdx - 1; i > (hasLeftAnchor ? 0 : -1); i--) {
        const it = tickItems[i];
        if (!fitsFrame(it)) continue;
        if (it.right + TICK_CLEAR_PX <= prevLeft && (!hasLeftAnchor || tickItems[0].right + TICK_CLEAR_PX <= it.left)) {
          keptTickIdx.add(i);
          prevLeft = it.left;
        }
      }
    } else {
      const lastIdx = tickItems.length - 1;
      const firstFits = fitsFrame(tickItems[0]);
      if (firstFits) keptTickIdx.add(0);
      const hasRightAnchor = lastIdx > 0 && fitsFrame(tickItems[lastIdx]) && (!firstFits || clears(tickItems[0], tickItems[lastIdx]));
      if (hasRightAnchor) keptTickIdx.add(lastIdx);
      let prevRight = firstFits ? tickItems[0].right : -Infinity;
      for (let i = firstFits ? 1 : 0; i < (hasRightAnchor ? lastIdx : tickItems.length); i++) {
        const it = tickItems[i];
        if (!fitsFrame(it)) continue;
        if (it.left >= prevRight + TICK_CLEAR_PX && (!hasRightAnchor || it.right + TICK_CLEAR_PX <= tickItems[lastIdx].left)) {
          keptTickIdx.add(i);
          prevRight = it.right;
        }
      }
    }
  }
  for (let i = 0; i < tickItems.length; i++) {
    if (!keptTickIdx.has(i)) continue;
    const it = tickItems[i];
    svg += `<text x="${it.x}" y="${H - padB + 24}" fill="#CBD5E1" font-size="14" font-weight="700" text-anchor="middle" font-family="'Cascadia Mono', Consolas, monospace">${esc(it.labelText)}</text>`;
  }

  // Groups and bars
  let y = padT;
  for (const { g: grp, gTitleFont, stackSub, headerH } of groupLayout) {
    svg += `<text x="14" y="${y + 18}" fill="#F8FAFC" font-size="${gTitleFont}" font-weight="800" font-family="'Segoe UI', Inter, sans-serif">${esc(grp.title)}</text>`;
    if (grp.subtitle) {
      const estSubW = estChartMonoW(grp.subtitle, 13.5);
      const subFont = estSubW > maxTextW ? Math.max(9.5, Math.floor((13.5 * maxTextW / estSubW) * 10) / 10) : 13.5;
      if (stackSub) {
        svg += `<text x="14" y="${y + 36}" fill="#94A3B8" font-size="${subFont}" font-weight="600" font-family="'Cascadia Mono', Consolas, monospace">${esc(grp.subtitle)}</text>`;
      } else {
        svg += `<text x="${W - 14}" y="${y + 18}" fill="#CBD5E1" font-size="${subFont}" font-weight="600" text-anchor="end" font-family="'Cascadia Mono', Consolas, monospace">${esc(grp.subtitle)}</text>`;
      }
    }
    y += headerH;

    for (const r of grp.rows || []) {
      const rv = Number.isFinite(Number(r.value)) ? Number(r.value) : 0;
      const isNeg = rv < 0;
      const vx = scaleX(rv);
      const bx = isNeg ? vx : xZero;
      const bw = isNeg
        ? Math.max(2, xZero - vx)
        : (xMin === 0 ? Math.max(5, vx - xZero) : Math.max(rv > 0 ? 2 : 0, vx - xZero));
      const by = y + Math.floor((rowPitch - barH) / 2);
      const cy = y + Math.floor(rowPitch / 2) + 5;

      const maxLabelW = padL - 22;
      const estLabelW = estChartSansW(r.label || '', labelFont);
      const rLabelFont = estLabelW > maxLabelW
        ? Math.max(10, Math.floor((labelFont * maxLabelW / estLabelW) * 10) / 10)
        : labelFont;

      svg += `<rect x="${padL}" y="${by}" width="${plotW}" height="${barH}" rx="5" fill="#0F172A" opacity="0.72"/>`;
      svg += `<text x="${padL - 12}" y="${cy}" fill="${r.bold ? '#F8FAFC' : '#E2E8F0'}" font-size="${rLabelFont}" font-weight="${r.bold ? '800' : '600'}" text-anchor="end" font-family="'Segoe UI', Inter, sans-serif">${esc(r.label)}</text>`;
      svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${barH}" rx="5" fill="${esc(r.color)}" opacity="${r.opacity ?? 1}"/>`;

      if (r.highlight) {
        svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${barH}" rx="5" fill="none" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.6"/>`;
      }

      const valText = r.display || `${r.value}${unit}`;
      const valX = isNeg ? (xZero + 10) : (bx + bw + 10);
      const rightLimit = W - 14;
      const availTotal = Math.max(40, rightLimit - valX);
      const estValW = estChartMonoW(valText, valFont);

      let rValFont = valFont;
      if (r.tag) {
        const estTagW = estChartMonoW(r.tag, tagFont);
        let gap = 10;
        let rTagFont = tagFont;
        if (estValW + gap + estTagW > availTotal) {
          gap = 8;
          const remForTag = availTotal - estValW - gap;
          if (remForTag >= estChartMonoW(r.tag, 9.5)) {
            rTagFont = Math.floor((tagFont * remForTag / estTagW) * 10) / 10;
          } else {
            const scale = availTotal / Math.max(1, estValW + gap + estTagW);
            rValFont = Math.max(9, Math.floor(valFont * scale * 10) / 10);
            const remAfterVal = Math.max(20, availTotal - estChartMonoW(valText, rValFont) - gap);
            rTagFont = Math.max(8, Math.floor((tagFont * remAfterVal / estTagW) * 10) / 10);
          }
        }
        const tagX = Math.min(
          W - 12 - estChartMonoW(r.tag, rTagFont),
          valX + estChartMonoW(valText, rValFont) + gap
        );
        svg += `<text x="${valX}" y="${cy}" fill="${r.bold ? '#FFFFFF' : '#F1F5F9'}" font-size="${rValFont}" font-weight="800" font-family="'Cascadia Mono', Consolas, monospace">${esc(valText)}</text>`;
        svg += `<text x="${tagX}" y="${cy}" fill="${esc(r.tag_color || '#34D399')}" font-size="${rTagFont}" font-weight="800" font-family="'Cascadia Mono', Consolas, monospace">${esc(r.tag)}</text>`;
      } else {
        if (estValW > availTotal) {
          rValFont = Math.max(9.5, Math.floor((valFont * availTotal / estValW) * 10) / 10);
        }
        svg += `<text x="${valX}" y="${cy}" fill="${r.bold ? '#FFFFFF' : '#F1F5F9'}" font-size="${rValFont}" font-weight="800" font-family="'Cascadia Mono', Consolas, monospace">${esc(valText)}</text>`;
      }

      y += rowPitch;
    }
    y += 14;
  }

  if (footLines.length === 1) {
    svg += `<text x="14" y="${H - 8}" fill="#CBD5E1" font-size="${footFont}" font-weight="600" font-family="'Segoe UI', Inter, sans-serif">${esc(footLines[0])}</text>`;
  } else if (footLines.length > 1) {
    svg += `<text x="14" y="${H - 8 - footLineStep}" fill="#CBD5E1" font-size="${footFont}" font-weight="600" font-family="'Segoe UI', Inter, sans-serif">${esc(footLines[0])}</text>`;
    svg += `<text x="14" y="${H - 8}" fill="#CBD5E1" font-size="${footFont}" font-weight="600" font-family="'Segoe UI', Inter, sans-serif">${esc(footLines[1])}</text>`;
  }

  svg += '</svg>';
  return svg;
}

const SECTION_SPECS = [{"key":"discard-reading","title":"Riichi Discard Reading","shortLabel":"Discard Reading","badge":"DISCARD READING"},{"key":"defense-reading","title":"Defense & Threat Reading","shortLabel":"Defense & Threats","badge":"DEFENSE & THREATS"},{"key":"wait-shape","title":"Wait Selection & Shape","shortLabel":"Waits & Shape","badge":"WAITS & SHAPE"},{"key":"ukeire-sacrifices","title":"Ukeire Sacrifices","shortLabel":"Ukeire Sacrifices","badge":"UKEIRE SACRIFICES"},{"key":"calling-kan","title":"Calling & Kan","shortLabel":"Calling & Kan","badge":"CALLING & KAN"},{"key":"endgame-placement","title":"Endgame & Placement","shortLabel":"Endgame","badge":"ENDGAME & PLACEMENT"},{"key":"push-fold","title":"Push/Fold Judgement","shortLabel":"Push/Fold","badge":"PUSH/FOLD JUDGEMENT"},{"key":"riichi-dama","title":"Riichi vs Dama","shortLabel":"Riichi vs Dama","badge":"RIICHI VS DAMA"},{"key":"guess-wait","title":"Guess the Wait","shortLabel":"Guess the Wait","badge":"GUESS THE WAIT"}];
const RISK_REF_FAMILIES = new Set(["cheap_open_tenpai_push","smaller_push_1shanten","one_shanten_ukeire_threshold","last_wall_tenpai_discipline","only_genbutsu_depletion"]);
const RISK_REF_TEXT_RE = /<\s*8%|8[–-]<?16%|≥\s*16%|open ryanmen/i;
const SHANTEN_CANONICAL_34 = ["1m","2m","3m","4m","5m","6m","7m","8m","9m","1p","2p","3p","4p","5p","6p","7p","8p","9p","1s","2s","3s","4s","5s","6s","7s","8s","9s","E","S","W","N","P","F","C"];
const SHANTEN_CODE_TO_IDX = new Map(SHANTEN_CANONICAL_34.map((c, i) => [c, i]));
const SHANTEN_ORPHAN_IDX = [0,8,9,17,18,26,27,28,29,30,31,32,33];
function shantenBaseTile(t) {
  if (t === '0m' || t === '5mr') return '5m';
  if (t === '0p' || t === '5pr') return '5p';
  if (t === '0s' || t === '5sr') return '5s';
  return t;
}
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
  for (const i of SHANTEN_ORPHAN_IDX) {
    if (counts[i] >= 1) uniq++;
    if (counts[i] >= 2) hasPair = true;
  }
  return 13 - uniq - (hasPair ? 1 : 0);
}
function calcHandShanten(concealedRaw, openMeldCount) {
  const counts = new Int32Array(34);
  for (const raw of concealedRaw) {
    const idx = SHANTEN_CODE_TO_IDX.get(shantenBaseTile(raw));
    if (idx === undefined) return 99;
    counts[idx]++;
  }
  return Math.min(
    calcStandardShanten(counts, openMeldCount),
    calcChiitoiShanten(counts, openMeldCount),
    calcKokushiShanten(counts, openMeldCount),
  );
}
function computeFoldTiles(q) {
  const opts = q?.question?.options || [];
  if (!opts.some((o) => o.action === 'Reach')) return null;
  const seats = q?.board?.seats || [];
  const pSeat = seats.find((s) => s.is_player) || seats.find((s) => s.role === 'player');
  const hand = pSeat?.concealed_hand || [];
  const meldCount = (pSeat?.melds || []).length;
  if (!hand.length) return null;
  const foldTiles = [];
  for (const opt of opts) {
    if (opt.action !== 'Dahai') continue;
    let idx = hand.indexOf(opt.tile);
    if (idx < 0) idx = hand.findIndex((t) => shantenBaseTile(t) === shantenBaseTile(opt.tile));
    if (idx < 0) return null;
    const rem = hand.slice(0, idx).concat(hand.slice(idx + 1));
    const postSh = calcHandShanten(rem, meldCount);
    if (postSh > 0 && !foldTiles.includes(opt.tile)) {
      foldTiles.push(opt.tile);
    }
  }
  return foldTiles;
}
function resolveSectionSpec(q) {
  const raw = q?.meta?.section ? String(q.meta.section).trim() : 'Riichi Discard Reading';
  return SECTION_SPECS.find((s) => s.title === raw) || SECTION_SPECS[0];
}
function renderDiffPill(difficulty, compact = false, { interactive = false, qid = '', wwydNum = 0 } = {}) {
  const d = difficulty === 'easy' || difficulty === 'medium' || difficulty === 'hard' ? difficulty : '';
  if (!d) return '';
  const label = d === 'easy' ? '★ EASY' : d === 'medium' ? (compact ? '★★ MED' : '★★ MEDIUM') : '★★★ HARD';
  if (interactive && qid) {
    return `<button type="button" class="diff-pill diff-badge diff-${d}" data-qid="${esc(qid)}" data-wwyd-num="${wwydNum}" data-orig-diff="${d}" title="Click to change difficulty (Easy → Medium → Hard) and save">${label}</button>`;
  }
  return `<span class="diff-pill diff-${d}">${label}</span>`;
}
function renderSlideHeader({ pill, pillClass = '', sectionBadge = null, sectionKey = '', difficulty = null, qid = '', wwydNum = 0, title, rightPill, slideNum, totalSlides }) {
  const numTag = slideNum && totalSlides ? `${String(slideNum).padStart(2, '0')}/${totalSlides}` : '';
  const rightText = [rightPill, numTag].filter(Boolean).join(' · ');
  const sectionHtml = sectionBadge ? `<span class="section-pill section-${esc(sectionKey)}">${esc(sectionBadge)}</span>` : '';
  const diffHtml = difficulty ? renderDiffPill(difficulty, false, { interactive: Boolean(qid), qid, wwydNum }) : '';
  return `
    <header class="slide-header">
      <div class="header-left">
        <span class="phase-pill ${pillClass}">${esc(pill)}</span>
        ${sectionHtml}
        ${diffHtml}
        <h1 class="slide-title">${esc(title)}</h1>
      </div>
      <div class="header-right">
        ${rightText ? `<span class="prov-pill">${esc(rightText)}</span>` : ''}
      </div>
    </header>
  `;
}
function classifyDefaultRefTab(q) {
  if (RISK_REF_FAMILIES.has(q.meta?.stat_family)) return 'risk';
  const blob = `${q.reveal?.stat_preview?.headline || ''} ${q.reveal?.stat_preview?.sub || ''} ${q.cheatsheet?.rule || ''} ${q.chart?.table_rule || ''}`;
  return RISK_REF_TEXT_RE.test(blob) ? 'risk' : 'baselines';
}
function noteTag(q, qIdx) {
  return `WWYD ${String(qIdx + 1).padStart(2, '0')} · src ${q.id}`;
}
function gwBaseTile(t) {
  if (t === '0m' || t === '5mr') return '5m';
  if (t === '0p' || t === '5pr') return '5p';
  if (t === '0s' || t === '5sr') return '5s';
  return t;
}
function gwTileSuit(t) {
  const b = gwBaseTile(t || '');
  if (b.endsWith('m')) return 'm';
  if (b.endsWith('p')) return 'p';
  if (b.endsWith('s')) return 's';
  return 'z';
}
function computeTargetDeadGenbutsu(board, targetSeat) {
  const dead = new Set();
  if (!board || !targetSeat) return dead;
  for (const p of targetSeat.pond || []) dead.add(gwBaseTile(p.tile));
  if (targetSeat.riichi?.declared) {
    const dealerSeat = board.header?.dealer_seat ?? 0;
    const seatOrder = (sIdx) => (sIdx - dealerSeat + 4) % 4;
    const rPondIdx = (targetSeat.pond || []).findIndex((p) => p.is_riichi_tile);
    const rDeclTurn = rPondIdx >= 0 ? targetSeat.pond[rPondIdx].turn : targetSeat.riichi?.turn;
    const rOrd = seatOrder(targetSeat.seat);
    for (const s of board.seats || []) {
      if (s.seat === targetSeat.seat) continue;
      const sOrd = seatOrder(s.seat);
      for (const p of s.pond || []) {
        if (typeof rDeclTurn === 'number' && typeof p.turn === 'number') {
          if (p.turn > rDeclTurn || (p.turn === rDeclTurn && sOrd > rOrd)) {
            dead.add(gwBaseTile(p.tile));
          }
        }
      }
    }
  }
  return dead;
}
function renderGuessWaitPicker(gw, deadGenbutsu, doraTiles, tileAssets) {
  const suits = [
    { key: 'm', name: 'Manzu', sub: '1-9m', sample: '5m' },
    { key: 'p', name: 'Pinzu', sub: '1-9p', sample: '5p' },
    { key: 's', name: 'Souzu', sub: '1-9s', sample: '5s' },
    { key: 'z', name: 'Honors', sub: 'Winds/Drg', sample: 'E' },
  ];
  const suitTiles = {
    m: ['1m', '2m', '3m', '4m', '5m', '6m', '7m', '8m', '9m'],
    p: ['1p', '2p', '3p', '4p', '5p', '6p', '7p', '8p', '9p'],
    s: ['1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s'],
    z: ['E', 'S', 'W', 'N', 'P', 'F', 'C'],
  };
  const suitBtns = suits.map((s) => `
    <button type="button" class="gw-suit-btn gw-suit-${s.key}" data-gw-suit="${s.key}" aria-pressed="false">
      <div class="gw-suit-ico">${renderUprightTile(s.sample, { w: 28, h: 39, tileAssets, showIndex: false })}</div>
      <div class="gw-suit-txt">
        <span class="gw-suit-name">${s.name}</span>
        <span class="gw-suit-sub">${s.sub}</span>
      </div>
    </button>
  `).join('');

  const gridsHtml = Object.entries(suitTiles).map(([sk, list]) => {
    const tileBtns = list.map((t) => {
      const isDead = deadGenbutsu.has(t);
      const disp = TILE_META[t]?.idx || t;
      return `
        <button type="button" class="gw-tile-btn${isDead ? ' is-dead-gen' : ''}" data-gw-tile="${esc(t)}" data-gw-tile-suit="${sk}" data-gw-label="${esc(disp)}" aria-pressed="false">
          ${renderUprightTile(t, { w: 38, h: 53, doraTiles, tileAssets, showIndex: true, indexSize: 11 })}
          ${isDead ? '<span class="gw-dead-tag">GEN</span>' : ''}
        </button>
      `;
    }).join('');
    return `<div class="gw-tile-grid${sk === 'm' ? ' is-active' : ''}" data-gw-suit-grid="${sk}">${tileBtns}</div>`;
  }).join('');

  return `
    <div class="gw-picker" data-gw-picker>
      <div class="gw-step">
        <div class="gw-step-head">
          <span class="gw-step-num">1</span>
          <span class="gw-step-title">WHAT SUIT?</span>
          <span class="gw-step-hint">Pick 1 suit (or 2 for shanpon)</span>
        </div>
        <div class="gw-suit-row">${suitBtns}</div>
      </div>
      <div class="gw-step gw-step-tiles">
        <div class="gw-step-head">
          <span class="gw-step-num">2</span>
          <span class="gw-step-title">WHAT NUMBER / TILE?</span>
          <span class="gw-step-hint">Optional (1-3 tiles)</span>
        </div>
        <div class="gw-grids-wrap">${gridsHtml}</div>
      </div>
      <div class="gw-summary-bar">
        <span class="gw-summary-txt" data-gw-summary>Your read: Pick a suit above (number optional)</span>
        <button type="button" class="gw-clear-btn" data-gw-clear>Clear</button>
      </div>
    </div>
  `;
}
function buildRevealNotes(q, qIdx) {
  return `[${noteTag(q, qIdx)} Reveal] Recommended: ${q.reveal.verdict_headline}. Actual replay (${q.source.game_id}${q.source.log_url ? ` | ${q.source.log_url}` : ''}): ${q.reveal.outcome_text}`;
}
function buildChartNotes(q, qIdx) {
  return `[${noteTag(q, qIdx)} 3-Room Data] ${q.chart.provenance}${q.source.log_url ? ` | Replay: ${q.source.log_url}` : ` | Replay: ${q.source.platform} ${q.source.room} ${q.source.game_id}`} | Table Rule: ${q.chart.table_rule}`;
}
function buildQuestionSlide(q, qIdx, qTotal, tileAssets, slideNum, totalSlides) {
  const num = String(qIdx + 1).padStart(2, '0');
  const totStr = String(qTotal).padStart(2, '0');
  const boardHtml = renderBoard(q, { variant: 'question', tileAssets });
  const doraTiles = q.board.header.dora_tiles || [];
  const secSpec = resolveSectionSpec(q);
  const isGuessWait = q.question?.mode === 'guess_wait' || secSpec.key === 'guess-wait';
  const gw = isGuessWait ? (q.question.guess_wait || {}) : null;

  const hasReachOption = q.question.options.some((o) => o.action === 'Reach');
  const foldTiles = Array.isArray(q._fold_tiles) ? q._fold_tiles : computeFoldTiles(q);
  const foldTileSet = Array.isArray(foldTiles) ? new Set(foldTiles) : null;
  const isFoldOption = (opt) => {
    if (foldTileSet) return foldTileSet.has(opt.tile);
    const title = String(opt.title || '');
    if (/\bstay\s+dama\b/i.test(title)) return false;
    return /\bfold\b|\bbreak\s+tenpai\b|\babandon\b/i.test(`${title} ${opt.subtitle || ''}`);
  };
  const optionsHtml = q.question.options.map((opt) => {
    let actionBadge = '';
    if (opt.action === 'Reach') actionBadge = '<span class="opt-act act-riichi">RIICHI</span>';
    else if (opt.action === 'Chi') actionBadge = '<span class="opt-act act-chi">CHI</span>';
    else if (opt.action === 'Pon') actionBadge = '<span class="opt-act act-pon">PON</span>';
    else if (opt.action === 'Pass') actionBadge = '<span class="opt-act act-pass">PASS</span>';
    else if (opt.action === 'Ankan') actionBadge = '<span class="opt-act act-ankan">ANKAN</span>';
    else if (hasReachOption && opt.action === 'Dahai') {
      actionBadge = isFoldOption(opt)
        ? '<span class="opt-act act-fold">FOLD</span>'
        : '<span class="opt-act act-dama">DAMA</span>';
    }
    return `
      <div class="opt-card is-pickable-opt" data-pick-opt-id="${esc(opt.id)}" data-pick-tile="${esc(opt.tile)}" data-pick-discard="${esc(opt.discard_tile || '')}" data-pick-action="${esc(opt.action || 'Dahai')}" data-pick-label="${esc(opt.id + ': ' + opt.title)}" role="button" tabindex="0">
        <span class="opt-letter">${esc(opt.id)}</span>
        <div class="opt-tile-mini">
          ${renderUprightTile(opt.tile, { w: 40, h: 56, doraTiles, tileAssets, showIndex: true, indexSize: 12 })}
        </div>
        <div class="opt-copy">
          <div class="opt-main">${esc(opt.title)} ${actionBadge}</div>
          <div class="opt-sub">${esc(opt.subtitle)}</div>
        </div>
      </div>
    `;
  }).join('');

  const recOpt = q.question.options.find((o) => o.is_recommended);
  const refTab = classifyDefaultRefTab(q);
  const sourceProv = `Source: ${q.source.platform} ${q.source.room} | ${q.source.game_id} (${q.source.date})${q.source.log_url ? ` | ${q.source.log_url}` : ''}`;
  const autoNotes = `[${noteTag(q, qIdx)} Question] ${sourceProv} | Recommended: ${recOpt ? `${recOpt.id} (${q.reveal.verdict_headline})` : q.reveal.verdict_headline}. Press H to cycle Guide: Off → Half → On.`;
  let finalQuestionNotes = autoNotes;
  if (q.reveal.speaker_notes) {
    const sp = String(q.reveal.speaker_notes).trim();
    if (q.source.log_url) {
      finalQuestionNotes = sp.includes(q.source.log_url) ? sp : `${sp} | ${sourceProv}`;
    } else {
      finalQuestionNotes = sp.includes(q.source.game_id) ? sp : `${sp} | ${sourceProv}`;
    }
  }

  const hdr = q.board.header;
  const { byRole } = mapSeatsByRole(q.board);
  const pSeat = byRole.player;
  const WIND_EN = { E: 'East', S: 'South', W: 'West', N: 'North' };
  const WIND_KANJI = { E: '東', S: '南', W: '西', N: '北' };
  const ordRank = (r) => (r === 1 ? '1st' : r === 2 ? '2nd' : r === 3 ? '3rd' : '4th');
  const shantenText = pSeat.shanten === 0 ? 'Tenpai' : (pSeat.shanten != null ? `${pSeat.shanten}-shanten` : 'Active hand');
  const meldCount = (pSeat.melds || []).length;
  const handStateSub = meldCount > 0 ? `${meldCount} Open Meld${meldCount > 1 ? 's' : ''}` : 'Menzen (Closed)';
  const wallLeft = hdr.live_wall_remaining ?? 0;
  const kyotaku = hdr.riichi_sticks ?? 0;
  const wallText = wallLeft === 0 ? '⚡ 0 left · FINAL' : `Turn ${hdr.turn} · ${wallLeft} left`;
  const riichiCount = q.board.seats.filter((s) => Boolean(s.riichi?.declared)).length;
  const openOppCount = q.board.seats.filter((s) => !s.is_player && (s.melds || []).length > 0).length;
  const tableStateTop = `${riichiCount} Riichi · ${kyotaku} Kyotaku`;
  const tableStateSub = openOppCount > 0 ? `${openOppCount} Open Opponent${openOppCount > 1 ? 's' : ''}` : 'All Opponents Menzen';

  const targetSeat = isGuessWait ? byRole[gw.target_role] : null;
  const deadGenbutsu = isGuessWait ? computeTargetDeadGenbutsu(q.board, targetSeat) : new Set();
  const gwPickerHtml = isGuessWait ? renderGuessWaitPicker(gw, deadGenbutsu, doraTiles, tileAssets) : '';
  const slideClass = `slide slide-question${isGuessWait ? ' slide-guess-wait' : ''}`;
  const innerHtml = `
        ${renderSlideHeader({
          pill: `WWYD ${num} / ${totStr} · ${isGuessWait ? 'GUESS THE WAIT' : 'QUESTION'}`,
          pillClass: isGuessWait ? 'pill-amber' : 'pill-cyan',
          sectionBadge: secSpec.badge,
          sectionKey: secSpec.key,
          difficulty: q.meta.difficulty,
          qid: q.id,
          wwydNum: qIdx + 1,
          title: isGuessWait ? `WWYD #${num}: Guess the Wait` : `WWYD #${num}: What Would You Do?`,
          rightPill: `ID ${q.id} · ${q.source.platform} ${q.source.room} · ${String(q.source.date).slice(0, 4)}`,
          slideNum,
          totalSlides,
        })}
        <div class="stage-main split-question">
          <div class="left-stage">${boardHtml}</div>
          <aside class="right-sidebar">
            ${isGuessWait ? `
              <div class="side-card gw-target-bar">
                <div class="card-kicker-row" style="margin-bottom:4px;">
                  <span class="card-kicker" style="color:#F0ABFC;">READ TARGET</span>
                  <button type="button" class="mode-badge mode-guide-off-badge" data-cycle-guide title="Cycle Guide: Off → Half → On (H)">GUIDE: OFF</button>
                </div>
                <div class="gw-target-val">${esc(gw.target_label || '')}</div>
              </div>
            ` : `
            <div class="side-card pure-read-card">
              <div class="pure-top">
                <div class="card-kicker-row">
                  <span class="card-kicker">PURE TABLE READ</span>
                  <button type="button" class="mode-badge mode-guide-off-badge" data-cycle-guide title="Cycle Guide: Off → Half → On (H)">GUIDE: OFF</button>
                </div>
                <div class="pure-facts-grid">
                  <div class="pure-fact">
                    <div class="pf-lbl">ROUND &amp; TURN</div>
                    <div class="pf-val">${esc(hdr.round_label)} · ${hdr.honba} Honba</div>
                    <div class="pf-sub ${wallLeft === 0 ? 'pf-crit' : ''}">${esc(wallText)}</div>
                  </div>
                  <div class="pure-fact">
                    <div class="pf-lbl">PLAYER SEAT</div>
                    <div class="pf-val">${WIND_EN[pSeat.wind] || pSeat.wind} (${WIND_KANJI[pSeat.wind] || ''}) · ${ordRank(pSeat.rank)}</div>
                    <div class="pf-sub">${pSeat.score.toLocaleString()} pts${pSeat.dan_label ? ` · ${esc(pSeat.dan_label)}` : ''}</div>
                  </div>
                  <div class="pure-fact">
                    <div class="pf-lbl">PLAYER HAND</div>
                    <div class="pf-val">${esc(shantenText)}</div>
                    <div class="pf-sub">${esc(handStateSub)}</div>
                  </div>
                  <div class="pure-fact">
                    <div class="pf-lbl">TABLE STATE</div>
                    <div class="pf-val">${esc(tableStateTop)}</div>
                    <div class="pf-sub">${esc(tableStateSub)}</div>
                  </div>
                </div>
              </div>
            </div>
            `}

            <div class="side-card brief-card">
              <div class="card-kicker-row">
                <span class="card-kicker">SITUATION</span>
                <button type="button" class="mode-badge mode-guide-half-badge" data-cycle-guide title="Cycle Guide: Off → Half → On (H)">GUIDE: HALF</button>
                <button type="button" class="mode-badge mode-guide-on-badge" data-cycle-guide title="Cycle Guide: Off → Half → On (H)">GUIDE: ON</button>
              </div>
              <ul class="brief-list">
                ${q.question.brief.map((b) => `<li>${esc(b)}</li>`).join('')}
              </ul>
            </div>

            <div class="guided-hint-card">
              <div class="gh-head">💡 GUIDE HINT <span class="gh-sub">(Press H to cycle)</span></div>
              <div class="gh-body">${esc(q.question.guided_hint || '')}</div>
            </div>

            ${isGuessWait ? gwPickerHtml : `
            <div class="options-block">
              <div class="options-title">WHAT WOULD YOU DO?</div>
              <div class="options-stack opts-${q.question.options.length}">${optionsHtml}</div>
            </div>
            `}

            <div class="micro-legend">
              <span><i class="ml-swatch ml-ted"></i>Tedashi</span>
              <span><i class="ml-swatch ml-tsu"></i>Tsumogiri</span>
              <span><i class="ml-swatch ml-rii"></i>Riichi tile</span>
              <span><i class="ml-swatch ml-gho"></i>Called</span>
              <span><strong style="color:#FBBF24;">◆</strong> Dora</span>
            </div>

            <div class="question-cta-row">
              <button type="button" class="ref-ctx-btn ref-ctx-q" data-open-ref-tab="${refTab}" title="Open Reference Table on matching tab (R)">📊 Ref Table</button>
              <button type="button" class="reveal-answer-btn" data-reveal-answer title="Advance to Reveal slide (→)">
                <span>Reveal Answer</span>
                <span class="rab-arrow">→</span>
              </button>
            </div>
          </aside>
        </div>
  `;
  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · WWYD #${num}: ${isGuessWait ? 'Guess the Wait' : 'Question'}`,
    group: `WWYD #${num}`,
    notes: finalQuestionNotes,
    slideClass,
    innerHtml,
    html: `<div class="${slideClass}">${innerHtml}</div>`,
  };
}
function buildRevealSlide(q, qIdx, qTotal, tileAssets, slideNum, totalSlides) {
  const num = String(qIdx + 1).padStart(2, '0');
  const totStr = String(qTotal).padStart(2, '0');
  const hiddenHands = Array.isArray(q.reveal.hidden_hands) ? q.reveal.hidden_hands : [];
  const isReplayOnly = hiddenHands.length === 0;
  const boardHtml = renderBoard(q, { variant: 'reveal', replayOnly: isReplayOnly, tileAssets });
  const doraTiles = q.board.header.dora_tiles || [];
  const recOpt = q.question.options.find((o) => o.is_recommended) || q.question.options[0] || null;
  const secSpecReveal = resolveSectionSpec(q);
  const isGuessWait = q.question?.mode === 'guess_wait' || secSpecReveal.key === 'guess-wait';
  const refTab = classifyDefaultRefTab(q);
  const refBtnLabel = refTab === 'risk' ? '📊 Risk Table' : '📊 Baselines &amp; %';
  const { byIndex, byRole } = mapSeatsByRole(q.board);
  const gwTargetSeat = isGuessWait ? byRole[q.question.guess_wait?.target_role] : null;
  const gwActualWaits = isGuessWait ? [...new Set((gwTargetSeat?.waits || []).map(gwBaseTile))] : [];
  const gwActualSuits = isGuessWait ? [...new Set(gwActualWaits.map(gwTileSuit))] : [];
  const isCallWithDiscard = !isGuessWait && recOpt && (recOpt.action === 'Chi' || recOpt.action === 'Pon') && recOpt.discard_tile;
  const gwWaitTilesHtml = isGuessWait
    ? `<div class="verdict-wait-tiles">${gwActualWaits.slice(0, 3).map((wt) => renderUprightTile(wt, { w: gwActualWaits.length > 2 ? 40 : 48, h: gwActualWaits.length > 2 ? 56 : 67, doraTiles, tileAssets, showIndex: true, indexSize: 12, highlightColor: '#34D399' })).join('')}</div>`
    : isCallWithDiscard
      ? `<div class="verdict-call-pair">
           <div class="vcp-col">
             <span class="vcp-tag vcp-call">${esc(recOpt.action.toUpperCase())}</span>
             ${renderUprightTile(recOpt.tile, { w: 42, h: 58, doraTiles, tileAssets, showIndex: true, indexSize: 12, highlightColor: '#38BDF8' })}
           </div>
           <span class="vcp-arrow">→</span>
           <div class="vcp-col">
             <span class="vcp-tag vcp-cut">CUT</span>
             ${renderUprightTile(recOpt.discard_tile, { w: 42, h: 58, doraTiles, tileAssets, showIndex: true, indexSize: 12, highlightColor: '#34D399' })}
           </div>
         </div>`
      : renderUprightTile(recOpt.tile, { w: 56, h: 78, doraTiles, tileAssets, showIndex: true, indexSize: 14, highlightColor: '#34D399' });

  const isDual = hiddenHands.length > 1;
  const handTw = isDual ? 34 : 46;
  const handTh = isDual ? 48 : 64;
  const handIdx = isDual ? 11 : 13;

  const hiddenRowsHtml = hiddenHands.map((rh) => {
    const s = byIndex[rh.seat];
    const concealedHtml = (s.concealed_hand || []).map((t) =>
      renderUprightTile(t, { w: handTw, h: handTh, doraTiles, tileAssets, showIndex: true, indexSize: handIdx })
    ).join('');
    const meldsHtml = (s.melds && s.melds.length)
      ? `<div class="rev-melds">${s.melds.map((m, origIdx) => ({ m, origIdx })).reverse().map(({ m, origIdx }) => `<div class="rev-meld-item" data-meld-idx="${origIdx}">${renderMeld(m, s.seat, { role: 'player', tw: handTw - 3, th: handTh - 4, doraTiles, tileAssets, indexSize: 10 })}</div>`).join('')}</div>`
      : '';
    const waitsHtml = (s.waits && s.waits.length)
      ? `<div class="rev-waits">
           <span class="rev-wait-lbl">${esc(rh.wait_label)}</span>
           <div class="rev-wait-tiles">${s.waits.map((w) => renderUprightTile(w, { w: handTw, h: handTh, doraTiles, tileAssets, showIndex: true, indexSize: handIdx, highlightColor: '#F87171' })).join('')}</div>
         </div>`
      : `<div class="rev-waits"><span class="rev-wait-lbl neutral-wait">${esc(rh.wait_label)}</span></div>`;

    return `
      <div class="rev-hand-row ${isDual ? 'dual-row' : ''}">
        <div class="rev-hand-meta">
          <span class="rev-role-tag">${esc(rh.role_tag)}</span>
          <span class="rev-val-badge">${esc(rh.value_badge)}</span>
        </div>
        <div class="rev-hand-tiles-line">
          <div class="rev-concealed">${concealedHtml}</div>
          ${meldsHtml}
          ${waitsHtml}
        </div>
      </div>
    `;
  }).join('');

  const secSpec = resolveSectionSpec(q);
  const slideClass = 'slide slide-reveal';
  const innerHtml = `
        ${renderSlideHeader({
          pill: `WWYD ${num} / ${totStr} · REVEAL`,
          pillClass: 'pill-emerald',
          sectionBadge: secSpec.badge,
          sectionKey: secSpec.key,
          difficulty: q.meta.difficulty,
          qid: q.id,
          wwydNum: qIdx + 1,
          title: `Answer: ${q.reveal.verdict_headline} (${q.meta.title})`,
          rightPill: `ID ${q.id} · ${q.meta.category} · ${q.meta.finding_ref}`,
          slideNum,
          totalSlides,
        })}
        <div class="stage-main split-reveal">
          <div class="reveal-left-col">
            <div class="reveal-board-wrap ${isReplayOnly ? 'is-replay-only' : ''}">${boardHtml}</div>
            <div class="reveal-strip ${isDual ? 'is-dual' : ''} ${isReplayOnly ? 'is-replay-only' : ''} is-spoiler" data-reveal-hands role="button" tabindex="0" aria-expanded="false">
              <div class="rev-strip-inner">
                ${isReplayOnly ? '' : `<div class="rev-hands-stack">${hiddenRowsHtml}</div>`}
                <div class="rev-outcome-bar">
                  <span class="outcome-pill">ACTUAL REPLAY</span>
                  <span class="outcome-txt">${esc(q.reveal.outcome_text)}</span>
                  <span class="outcome-replay-id">${esc(q.source.game_id)} (${esc(q.source.date)})</span>
                </div>
              </div>
              <div class="hands-spoiler-veil">
                <span class="cue-veil-pill hands-veil-pill">
                  <span class="cue-veil-desktop">${isReplayOnly ? 'Click to reveal Actual Replay' : 'Click to reveal Opponent Hands &amp; Replay'}</span>
                  <span class="cue-veil-mobile">${isReplayOnly ? 'Tap to reveal Actual Replay' : 'Tap to reveal Opponent Hands &amp; Replay'}</span>
                </span>
              </div>
            </div>
          </div>

          <aside class="reveal-right-col">
            <div class="verdict-card" ${isGuessWait
              ? `data-gw-mode="1" data-gw-waits="${esc(gwActualWaits.join(','))}" data-gw-suits="${esc(gwActualSuits.join(','))}" data-gw-shape="${esc(q.question.guess_wait?.wait_shape || '')}"`
              : `data-rec-tile="${esc(recOpt.tile)}" data-rec-discard="${esc(recOpt.discard_tile || '')}" data-rec-action="${esc(recOpt.action || 'Dahai')}" data-rec-opt-id="${esc(recOpt.id)}"`}>
              <div class="verdict-top">
                <div class="verdict-tile">
                  ${gwWaitTilesHtml}
                </div>
                <div class="verdict-copy">
                  <span class="verdict-pill">${isGuessWait ? 'ACTUAL WAIT' : 'RECOMMENDED PLAY'}</span>
                  <div class="verdict-hl">${esc(q.reveal.verdict_headline)}</div>
                  <div class="verdict-sub">${esc(q.reveal.verdict_sub)}</div>
                </div>
              </div>
              <div class="user-pick-banner" data-user-pick-banner></div>
              <div class="trap-bar">
                <span class="trap-pill">${isGuessWait ? 'MISREAD' : 'TRAP'}</span>
                <span class="trap-txt">${esc(q.reveal.trap_label)}</span>
              </div>
            </div>

            <div class="tactical-card">
              <div class="tactical-head">
                <div class="card-kicker">${isGuessWait ? 'HOW TO READ THIS WAIT' : 'WHY INTUITION MISSES THIS'}</div>
                <button type="button" class="cue-toggle-all-btn" data-cue-toggle-all title="Reveal or hide all cues & opponent hands (1/2/3 cues, O/4 hands)">Reveal All</button>
              </div>
              <div class="tactical-list">
                ${q.reveal.spotlights.map((pt) => {
                  const pStr = String(pt.pin);
                  const circled = ({ '1': '①', '2': '②', '3': '③' })[pStr] || pStr;
                  return `
                    <div class="tact-item is-spoiler" data-cue-card="${esc(pStr)}" role="button" tabindex="0" aria-expanded="false">
                      <div class="tact-inner">
                        <span class="tact-pin">${esc(pStr)}</span>
                        <div class="tact-copy">
                          <div class="tact-title">${esc(pt.title)}</div>
                          <div class="tact-body">${esc(pt.body)}</div>
                        </div>
                      </div>
                      <div class="cue-spoiler-veil">
                        <span class="cue-veil-pill">
                          <span class="cue-veil-desktop">Click to reveal Cue ${circled}</span>
                          <span class="cue-veil-mobile">Tap to reveal Cue ${circled}</span>
                        </span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bridge-card">
              <div class="bridge-head-row">
                <div class="bridge-kicker">EMPIRICAL PROOF (${esc(String(q.meta.finding_ref).toUpperCase())})</div>
                <button type="button" class="ref-ctx-btn ref-ctx-inline" data-open-ref-tab="${refTab}" title="Open matching reference tab (R)">${refBtnLabel}</button>
              </div>
              <div class="bridge-hl">${esc(q.reveal.stat_preview.headline)}</div>
              <div class="bridge-sub">${esc(q.reveal.stat_preview.sub)}</div>
              <div class="bridge-actions-row">
                <button type="button" class="nav-cta-btn nav-cta-data" data-go-data title="Open 3-Room Empirical Data Chart (→)">📊 View Data →</button>
                <button type="button" class="nav-cta-btn nav-cta-next" data-go-next-q title="Skip Data & jump straight to next section">${qIdx + 1 < qTotal ? 'Next Question →' : 'Cheat Sheet →'}</button>
              </div>
            </div>
          </aside>
        </div>
  `;
  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · WWYD #${num}: Reveal`,
    group: `WWYD #${num}`,
    notes: buildRevealNotes(q, qIdx),
    slideClass,
    innerHtml,
    html: `<div class="${slideClass}">${innerHtml}</div>`,
  };
}
function buildChartSlide(q, qIdx, qTotal, slideNum, totalSlides) {
  const num = String(qIdx + 1).padStart(2, '0');
  const totStr = String(qTotal).padStart(2, '0');
  const ch = q.chart;
  const chartSvg = renderChartSvg(ch.svg);
  const refTab = classifyDefaultRefTab(q);
  const refBtnLabel = refTab === 'risk' ? '📊 Risk Table' : '📊 Baselines &amp; %';

  const kpiHtml = ch.kpis.map((k) => `
    <div class="kpi-card" style="border-top:4px solid ${esc(k.color)};">
      <div class="kpi-room" style="color:${esc(k.color)};">${esc(k.room)}</div>
      <div class="kpi-main-row">
        <span class="kpi-hl">${esc(k.headline)}</span>
        <span class="kpi-delta ${k.delta_good ? 'delta-good' : 'delta-warn'}">${esc(k.delta)}</span>
      </div>
      <div class="kpi-sub">${esc(k.sub)}</div>
    </div>
  `).join('');

  const secSpec = resolveSectionSpec(q);
  const slideClass = 'slide slide-chart';
  const innerHtml = `
        ${renderSlideHeader({
          pill: `WWYD ${num} / ${totStr} · 3-ROOM DATA`,
          pillClass: 'pill-teal',
          sectionBadge: secSpec.badge,
          sectionKey: secSpec.key,
          difficulty: q.meta.difficulty,
          qid: q.id,
          wwydNum: qIdx + 1,
          title: ch.slide_title,
          rightPill: `ID ${q.id} · ${q.meta.finding_ref} · Houou · Throne · Jade`,
          slideNum,
          totalSlides,
        })}
        <div class="stage-main chart-stage">
          <div class="kpi-strip">${kpiHtml}</div>
          <div class="chart-body-row">
            <div class="chart-scroll-hint">↔ Swipe chart horizontally to inspect all bars</div>
            <div class="chart-panel">${chartSvg}</div>
            <aside class="insight-rail">
              <div class="rail-card rail-controls">
                <div class="rail-kicker">MATCHED BOARD CONTROLS</div>
                <p>${esc(ch.controls)}</p>
              </div>
              <div class="rail-card rail-rule">
                <div class="rail-kicker">✓ TABLE RULE (TAKEAWAY)</div>
                <p>${esc(ch.table_rule)}</p>
              </div>
              <div class="rail-card rail-caveat">
                <div class="rail-kicker">⚠ SCOPE & CAVEAT</div>
                <p>${esc(ch.caveat)}</p>
              </div>
            </aside>
          </div>
          <div class="provenance-strip">
            <span class="prov-strip-text">${esc(ch.provenance)}</span>
            <div class="prov-strip-actions">
              <button type="button" class="ref-ctx-btn ref-ctx-inline" data-open-ref-tab="${refTab}" title="Open matching reference tab (R)">${refBtnLabel}</button>
              <button type="button" class="nav-cta-btn nav-cta-next nav-cta-compact" data-go-next-q title="Advance to next section (→)">${qIdx + 1 < qTotal ? 'Next Question →' : 'Cheat Sheet →'}</button>
            </div>
          </div>
        </div>
  `;
  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · WWYD #${num}: 3-Room Data`,
    group: `WWYD #${num}`,
    notes: buildChartNotes(q, qIdx),
    slideClass,
    innerHtml,
    html: `<div class="${slideClass}">${innerHtml}</div>`,
  };
}
function buildTitleSlide(manifest, qCount, tileAssets, slideNum, totalSlides, tierCounts = null) {
  const showcaseTiles = ['1m', '0m', '9m', '1p', '0p', '1s', '0s', 'E', 'P', 'F', 'C'];
  const tilesRow = showcaseTiles.map((t) =>
    renderUprightTile(t, { w: 72, h: 100, tileAssets, showIndex: true, indexSize: 15 })
  ).join('');

  const twitchHandle = manifest.twitch_handle ? String(manifest.twitch_handle).trim() : '';
  const twitchBadgeHtml = twitchHandle
    ? `
        <div class="title-twitch-badge">
          <span class="twitch-icon-wrap" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M4.2 2L2 6.2V20.5h5.2V23l2.9-2.5h4.1L22 13V2H4.2zm15.6 10.1l-3.4 3.4h-5l-2.9 2.5v-2.5H4.8V4.2h15v7.9z" fill="#FFFFFF"/>
              <rect x="14.5" y="7" width="2" height="5.5" rx="0.5" fill="#FFFFFF"/>
              <rect x="10" y="7" width="2" height="5.5" rx="0.5" fill="#FFFFFF"/>
            </svg>
          </span>
          <span class="twitch-handle">${esc(twitchHandle)}</span>
        </div>`
    : '';

  const rawTitle = manifest.title || `${qCount} Data-Driven Riichi Mahjong`;
  const resolvedTitle = rawTitle.includes('{N}')
    ? rawTitle.replace(/\{N\}/g, String(qCount))
    : rawTitle.replace(/^\d+\b/, String(qCount));

  const betaBannerText = manifest.beta_banner === false ? '' : String(manifest.beta_banner || 'BETA').trim();
  const betaRibbonHtml = betaBannerText
    ? `<div class="title-beta-ribbon" aria-label="${esc(betaBannerText)} release"><span>${esc(betaBannerText)}</span></div>`
    : '';

  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · Title & Scope`,
    group: 'Intro',
    notes: `Welcome slide introducing this ${qCount}-question empirical Riichi Mahjong WWYD deck. Press H on any Question Slide to cycle Guide: Off → Half → On; press R for the Quick Risk Reference table; press G for the slide grid; press C to Hide Navigation Bar.`,
    html: `
      <div class="slide slide-title-page">
        <div class="title-hero-bg"></div>
        ${betaRibbonHtml}
        <div class="title-content">
          <div class="title-kicker">${esc(manifest.kicker || 'MAHJONGANALYTICS EMPIRICAL RESEARCH · 2022–2026')}</div>
          <h1 class="hero-main-title">${esc(resolvedTitle)}<br><span class="accent-grad">${esc(manifest.title_accent || 'What Would You Do?')}</span> ${esc(manifest.title_suffix || 'Decisions')}</h1>
          <p class="hero-subtitle">${esc(manifest.subtitle || '')}</p>

          <div class="title-tile-strip">${tilesRow}</div>

          <div class="title-kpi-row">
            <div class="tkpi">
              <div class="tkpi-val" style="color:#14B8A6;">Tenhou / Houou</div>
              <div class="tkpi-lbl">Real recorded 2023–2025 replays · 7d–9d high-dan tables</div>
            </div>
            <div class="tkpi">
              <div class="tkpi-val" style="color:#818CF8;">MahjongSoul / Throne</div>
              <div class="tkpi-lbl">Independent cross-room replication (strictly separate)</div>
            </div>
            <div class="tkpi">
              <div class="tkpi-val" style="color:#F59E0B;">MahjongSoul / Jade</div>
              <div class="tkpi-lbl">Massive sample confirmation (~4.64M total standard games)</div>
            </div>
            <div class="tkpi">
              <div class="tkpi-val" style="color:#38BDF8;">${qCount} Trios · ${totalSlides} Slides</div>
              <div class="tkpi-lbl">${tierCounts ? `${tierCounts.easy} Easy / ${tierCounts.medium} Med / ${tierCounts.hard} Hard · Sorted Easy → Hard per section · Guide: Off / Half / On` : 'Question (Guide: Off / Half / On) → Hidden Reveal → 3-Room Data'}</div>
            </div>
          </div>

          <div class="title-keys-bar">
            <span><kbd>←</kbd> <kbd>→</kbd> Slide</span>
            <span><kbd>↑</kbd> <kbd>↓</kbd> Question</span>
            <span><kbd>H</kbd> Guide</span>
            <span><kbd>T</kbd> Tile #s</span>
            <span><kbd>R</kbd> Risk Table</span>
            <span><kbd>C</kbd> Hide Navigation Bar</span>
            <span><kbd>G</kbd> Grid</span>
            <span><kbd>N</kbd> Notes</span>
            <span><kbd>F</kbd> Fullscreen</span>
          </div>
          <div class="title-mobile-hint">Swipe ← / → to navigate · Tap any tile to highlight matches</div>
          <div class="title-actions-row">
            <button type="button" class="title-clear-btn" data-clear-saved-answers disabled>Clear Saved Answers (<span data-saved-answers-count>0</span>)</button>
          </div>
        </div>
        ${twitchBadgeHtml}
      </div>
    `,
  };
}
function buildLegendSlide(tileAssets, slideNum, totalSlides) {
  const sampleMeld = { type: 'Pon', tiles: ['4s', '4s', '4s'], called_tile: '4s', from_seat: 0 };

  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · Visual Legend`,
    group: 'Intro',
    notes: 'Single-glance stream-readable board grammar guide: traditional table-rotated ponds, seat-rotated 4-corner open calls, center-nested sideways Riichi tiles, double-coded tedashi vs. tsumogiri, ghost calls, Dora (top-left ◆) + aka 5 (top-right 0m/0p/0s, toggleable with T), and Player 13 + DRAWN dock.',
    html: `
      <div class="slide">
        ${renderSlideHeader({
          pill: 'VISUAL LEGEND',
          pillClass: 'pill-cyan',
          title: 'How to Read Every Board: Rotated Ponds, 4-Corner Calls & Tile Codes',
          rightPill: 'AMOS Art + Upright Indices',
          slideNum,
          totalSlides,
        })}
        <div class="stage-main legend-grid">
          <div class="legend-table-panel">
            <div class="panel-kicker">1 · ROTATED PONDS & 4-CORNER OPEN CALLS</div>
            <p class="panel-desc">Both ponds and open calls rotate to face each player's table direction while <strong>corner indices (TR, toggle with T) & ◆ Dora pips (TL) stay upright (0°)</strong>.</p>
            <div class="mini-table-felt">
              <div class="mt-top-band">
                <div class="mt-corner-box mt-c-tl">
                  <div class="mt-c-lbl">TOIMEN OPEN</div>
                  <div class="mt-c-sub">Top-Left · 180° horiz</div>
                </div>
                <div class="mt-pond mt-toimen">
                  <div class="mt-dir">↑ TOIMEN (180°)</div>
                  <div class="mt-row">
                    ${['3s', '5m', '9s', '1s', 'C', '7p'].map((t, i) => `
                      <div class="mt-rot-slot ${i === 5 ? 'riichi-halo-1' : ''}" style="width:${i === 5 ? 50 : 36}px;height:${i === 5 ? 36 : 50}px;">
                        <div class="tile-art-wrap" style="width:36px;height:50px;transform:translate(-50%,-50%) rotate(${i === 5 ? 90 : 180}deg);">
                          ${renderTileImg(t, tileAssets)}
                          ${i === 2 || i === 3 || i === 4 ? '<span class="tsumogiri-wash"></span><span class="tsumogiri-notch"></span>' : '<span class="tedashi-bar"></span>'}
                        </div>
                        <span class="tile-idx suit-${TILE_META[t].suit}" style="font-size:11px;">${TILE_META[t].idx}</span>
                      </div>
                    `).reverse().join('')}
                  </div>
                </div>
                <div class="mt-corner-box mt-c-tr">
                  <div class="mt-c-lbl">SHIMOCHA OPEN</div>
                  <div class="mt-c-sub">Top-Right · −90° vert</div>
                </div>
              </div>

              <div class="mt-mid">
                <div class="mt-side-box">
                  <div class="mt-dir">← KAMICHA (+90°)</div>
                  <div class="mt-col">
                    ${['4p', '2p'].map((t, i) => `
                      <div class="mt-rot-slot ${i === 1 ? 'riichi-halo-1' : ''}" style="width:${i === 1 ? 36 : 50}px;height:${i === 1 ? 50 : 36}px;">
                        <div class="tile-art-wrap" style="width:36px;height:50px;transform:translate(-50%,-50%) rotate(${i === 1 ? 0 : 90}deg);">
                          ${renderTileImg(t, tileAssets)}
                          <span class="tedashi-bar"></span>
                        </div>
                        <span class="tile-idx suit-${TILE_META[t].suit}" style="font-size:11px;">${TILE_META[t].idx}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="mt-center">
                  <div class="mt-center-title">UPRIGHT COMPASS</div>
                  <div class="mt-center-sub">東 / 南 / 西 / 北<br>22–24px Bold Scores<br>Ranks · Deltas · Riichi</div>
                </div>

                <div class="mt-side-box">
                  <div class="mt-dir">SHIMOCHA (−90°) →</div>
                  <div class="mt-col">
                    ${['0s', '1s'].map((t, i) => `
                      <div class="mt-rot-slot ${i === 0 ? 'riichi-halo-1' : ''}" style="width:${i === 0 ? 36 : 50}px;height:${i === 0 ? 50 : 36}px;">
                        <div class="tile-art-wrap" style="width:36px;height:50px;transform:translate(-50%,-50%) rotate(${i === 0 ? -180 : -90}deg);">
                          ${renderTileImg(t, tileAssets)}
                          ${i === 0 ? '<span class="tedashi-bar"></span>' : '<span class="tsumogiri-wash"></span><span class="tsumogiri-notch"></span>'}
                        </div>
                        <span class="tile-idx ${TILE_META[t].red ? 'is-red5' : 'suit-' + TILE_META[t].suit}" style="font-size:11px;">${TILE_META[t].idx}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="mt-bot-band">
                <div class="mt-corner-box mt-c-bl">
                  <div class="mt-c-lbl">KAMICHA OPEN</div>
                  <div class="mt-c-sub">Bottom-Left · +90° vert</div>
                </div>
                <div class="mt-pond mt-hero">
                  <div class="mt-row">
                    ${['E', '1p', '2p', '9s', '5s'].map((t, i) => `
                      <div class="mt-rot-slot" style="width:36px;height:50px;">
                        <div class="tile-art-wrap" style="width:36px;height:50px;transform:translate(-50%,-50%) rotate(0deg);">
                          ${renderTileImg(t, tileAssets)}
                          ${i === 1 || i === 3 ? '<span class="tsumogiri-wash"></span><span class="tsumogiri-notch"></span>' : '<span class="tedashi-bar"></span>'}
                        </div>
                        <span class="tile-idx suit-${TILE_META[t].suit}" style="font-size:11px;">${TILE_META[t].idx}</span>
                      </div>
                    `).join('')}
                  </div>
                  <div class="mt-dir">PLAYER (0° Upright)</div>
                </div>
                <div class="mt-corner-box mt-c-br">
                  <div class="mt-c-lbl">PLAYER OPEN</div>
                  <div class="mt-c-sub">Bottom-Right · 0° horiz</div>
                </div>
              </div>
            </div>
            <div class="legend-note-strip">Row-start ticks (<strong>1 · 7 · 13</strong>) mark discard rows directly on the felt; sideways Riichi tiles nest flush toward the center compass.</div>
          </div>

          <div class="legend-cards-col">
            <div class="legend-card">
              <div class="lc-head">2 · TEDASHI VS. TSUMOGIRI (DOUBLE-CODED)</div>
              <div class="lc-body">
                <div class="lc-demo">
                  ${renderUprightTile('4p', { w: 50, h: 70, tileAssets, tedashi: true, indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#38BDF8;">Tedashi (Hand Cut)</strong><br>Full brightness + solid cyan bar on local bottom edge.</div>
                </div>
                <div class="lc-demo">
                  ${renderUprightTile('1s', { w: 50, h: 70, tileAssets, tedashi: false, indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#CBD5E1;">Tsumogiri (Draw Cut)</strong><br>Dark slate wash + corner notch (no cyan bar).</div>
                </div>
              </div>
            </div>

            <div class="legend-card">
              <div class="lc-head">3 · SIDEWAYS RIICHI TILE & MULTI-RIICHI</div>
              <div class="lc-body">
                <div class="lc-demo">
                  ${renderUprightTile('0s', { w: 50, h: 70, tileAssets, rotated: true, tedashi: true, riichiOrder: 1, indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#F87171;">RIICHI #1 (Sensei)</strong><br>Rotated −90° extra + crimson halo. Keeps tedashi/tsumogiri.</div>
                </div>
                <div class="lc-demo">
                  ${renderUprightTile('8m', { w: 50, h: 70, tileAssets, rotated: true, tedashi: false, riichiOrder: 2, indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#C084FC;">RIICHI #2 (Chase)</strong><br>Violet halo + <span class="pill pill-ipp" style="font-size:12px;padding:1px 6px;">IPPATSU</span> badge when live.</div>
                </div>
              </div>
            </div>

            <div class="legend-card">
              <div class="lc-head">4 · CALLED-AWAY GHOSTS & OPEN MELDS</div>
              <div class="lc-body">
                <div class="lc-demo">
                  ${renderUprightTile('6m', { w: 50, h: 70, tileAssets, tedashi: false, calledByWind: 'N', indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#FBBF24;">Called Ghost (Amber)</strong><br>Dashed amber hatch + caller arrow; rows never shift.</div>
                </div>
                <div class="lc-demo">
                  ${renderMeld(sampleMeld, 1, { role: 'player', tw: 42, th: 58, doraTiles: ['4s'], tileAssets, indexSize: 12 })}
                  <div class="lc-cap"><strong>Open Meld</strong><br>Claimed tile sideways in source slot (L/M/R).</div>
                </div>
              </div>
            </div>

            <div class="legend-card">
              <div class="lc-head">5 · DORA, AKA 5 (0m / 0p / 0s) & DRAGONS</div>
              <div class="lc-body">
                <div class="lc-demo">
                  ${renderUprightTile('N', { w: 50, h: 70, doraTiles: ['N'], tileAssets, indexSize: 13 })}
                  ${renderUprightTile('0m', { w: 50, h: 70, tileAssets, indexSize: 13 })}
                  <div class="lc-cap"><strong style="color:#FBBF24;">◆ Top-Left = Dora</strong><br><strong style="color:#F87171;">0m/0p/0s</strong> top-right = aka 5 (toggleable with <kbd>T</kbd>).</div>
                </div>
                <div class="lc-demo">
                  ${renderUprightTile('P', { w: 44, h: 62, tileAssets, indexSize: 12 })}
                  ${renderUprightTile('F', { w: 44, h: 62, tileAssets, indexSize: 12 })}
                  ${renderUprightTile('C', { w: 44, h: 62, tileAssets, indexSize: 12 })}
                  <div class="lc-cap"><strong>Dragons</strong><br>Wh=Haku · Gr=Hatsu · Rd=Chun.</div>
                </div>
              </div>
            </div>

            <div class="legend-card">
              <div class="lc-head">6 · PLAYER 14-TILE DOCK &amp; 3-LEVEL GUIDE TOGGLE</div>
              <div class="lc-body lc-body-single">
                <p class="lc-single-p">Player shows <strong>13 − 3×melds</strong> standing tiles + <span class="drawn-tag-inline">DRAWN</span> tile (or <strong>CHI / PON / KAN / SKIP</strong> popup buttons on call/kan spots). Press <kbd>H</kbd> to cycle <strong>Guide: Off → Half → On</strong>, or <kbd>C</kbd> to Hide Navigation Bar.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  };
}
function buildGlossarySlide(slideSpec, firstQSlide, lastQSlide, slideNum, totalSlides) {
  const colsHtml = slideSpec.columns.map((col) => `
    <div class="glossary-col-2">
      <div class="gcol-head-2" style="border-bottom-color:${esc(col.accent)};color:${esc(col.accent)};">${esc(col.title)}</div>
      <div class="gcol-list-2">
        ${col.items.map(([term, def]) => `
          <div class="g-item-2">
            <div class="g-term-2">${esc(term)}</div>
            <div class="g-def-2">${esc(def)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · Glossary (${slideSpec.part})`,
    group: 'Intro',
    notes: `Japanese Riichi Glossary (${slideSpec.part}): ${slideSpec.title}.`,
    html: `
      <div class="slide">
        ${renderSlideHeader({
          pill: slideSpec.pill,
          pillClass: 'pill-amber',
          title: slideSpec.title,
          rightPill: `Stream-Readable Reference · Slides ${String(firstQSlide).padStart(2, '0')}–${String(lastQSlide).padStart(2, '0')}`,
          slideNum,
          totalSlides,
        })}
        <div class="stage-main glossary-grid-2">${colsHtml}</div>
      </div>
    `,
  };
}
function renderRiskReferenceBody(refStats) {
  const rr = refStats?.risk_reference || {};
  const rankRows = rr.rank_rows || [];
  const bandLegend = rr.band_legend || [];
  const bench = rr.all_turns_benchmark || {};
  const rule = rr.tabletop_rule || {};
  const cal = rr.calibration || {};
  const calRows = cal.rows || [];

  const renderRiskCell = (cell) => {
    if (!cell) return '<td class="risk-td-empty">-</td>';
    return `<td class="risk-td-val"><span class="risk-pill rb-${esc(cell.band)}">${esc(cell.pct)}</span><span class="risk-n">n=${esc(cell.n)}</span></td>`;
  };

  return `
    <div class="risk-ref-grid">
      <div class="risk-card risk-card-main">
        <div class="risk-card-head">
          <div>
            <div class="risk-kicker">${esc(rr.kicker || '')}</div>
            <div class="risk-sub">${esc(rr.subtitle || '')}</div>
          </div>
          <span class="risk-source-pill">${esc(rr.source_pill || '')}</span>
        </div>

        <div class="risk-band-legend">
          ${bandLegend.map((b) => `<span class="rbl-item"><span class="rbl-dot rb-${esc(b.band)}"></span><strong>${esc(b.range)}</strong> ${esc(b.label)}</span>`).join('')}
        </div>

        <div class="risk-table-wrap">
          <table class="risk-table">
            <thead>
              <tr>
                <th>Tile Rank</th>
                <th>0 Open<span class="th-sub">Limited / Kabe</span></th>
                <th>1 Open<span class="th-sub">Single Ryanmen</span></th>
                <th>2 Open<span class="th-sub">Double Ryanmen</span></th>
              </tr>
            </thead>
            <tbody>
              ${rankRows.map((r) => `
                <tr>
                  <td class="risk-td-rank">
                    <span class="rank-main">${esc(r.rank)}</span>
                    <span class="rank-sub">${esc(r.sub)}</span>
                  </td>
                  ${renderRiskCell(r.c0)}
                  ${renderRiskCell(r.c1)}
                  ${renderRiskCell(r.c2)}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="risk-footnote">
          <div class="rf-title">${esc(bench.title || '')}</div>
          <p class="rf-body">${bench.body_html || ''}</p>
        </div>
      </div>

      <div class="risk-right-col">
        <div class="risk-card risk-card-rule">
          <div class="risk-kicker" style="color:#38BDF8;">${esc(rule.kicker || '')}</div>
          <div class="rule-steps">
            ${(rule.steps || []).map((st) => `
              <div class="rule-step">
                <span class="rs-num">${esc(st.num)}</span>
                <div class="rs-copy">
                  <div class="rs-title">${st.title_html || ''}</div>
                  <div class="rs-desc">${st.desc_html || ''}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="risk-card risk-card-cal">
          <div class="risk-card-head">
            <div>
              <div class="risk-kicker" style="color:#34D399;">${esc(cal.kicker || '')}</div>
              <div class="risk-sub">${esc(cal.subtitle || '')}</div>
            </div>
          </div>
          <div class="risk-table-wrap">
            <table class="cal-table">
              <thead>
                <tr>
                  <th>Risk Band</th>
                  <th>Forecast</th>
                  <th>Actual Legal</th>
                  <th>Selected Paid</th>
                  <th>Sample (n)</th>
                </tr>
              </thead>
              <tbody>
                ${calRows.map((c) => `
                  <tr>
                    <td><span class="cal-band-pill rb-${esc(c.cls)}">${esc(c.band)}</span></td>
                    <td class="mono bold">${esc(c.forecast)}</td>
                    <td class="mono bold" style="color:#FFFFFF;">${esc(c.legal)}</td>
                    <td class="mono">${esc(c.paid)}</td>
                    <td class="mono cal-n">${esc(c.n)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="cal-note">${cal.note_html || ''}</div>
        </div>
      </div>
    </div>
  `;
}
function renderBaselinesReferenceBody(refStats) {
  const br = refStats?.baselines_reference || {};
  const dl = br.defense_ladder || {};
  const wa = br.wait_anchors || {};
  const sk = br.statistical_key || {};
  const defenseLadder = dl.rows || [];
  const waitRows = wa.rows || [];
  const highlights = wa.highlights || [];
  const keyItems = sk.items || [];

  return `
    <div class="base-ref-grid">
      <div class="risk-card base-card">
        <div class="risk-card-head">
          <div>
            <div class="risk-kicker">${esc(dl.kicker || '')}</div>
            <div class="risk-sub">${esc(dl.subtitle || '')}</div>
          </div>
          <span class="risk-source-pill">${esc(dl.source_pill || '')}</span>
        </div>
        <div class="base-ladder">
          ${defenseLadder.map((row) => `
            <div class="bl-row">
              <div class="bl-left">
                <div class="bl-lbl">${esc(row.label)}</div>
                <div class="bl-note">${esc(row.note)}</div>
              </div>
              <span class="bl-rate rb-${esc(row.band)}">${esc(row.rate)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="risk-card base-card">
        <div class="risk-card-head">
          <div>
            <div class="risk-kicker" style="color:#38BDF8;">${esc(wa.kicker || '')}</div>
            <div class="risk-sub">${esc(wa.subtitle || '')}</div>
          </div>
        </div>
        <div class="risk-table-wrap">
          <table class="base-wait-table">
            <thead>
              <tr>
                <th>Wait Type</th>
                <th>Window</th>
                <th>Win %</th>
                <th>Net EV</th>
              </tr>
            </thead>
            <tbody>
              ${waitRows.map((w) => `
                <tr>
                  <td class="bw-name">${esc(w.wait)}</td>
                  <td class="bw-ctx">${esc(w.ctx)}</td>
                  <td class="mono bold bw-rate">${esc(w.rate)}</td>
                  <td class="mono bw-ev">${esc(w.ev)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="base-anchor-box">
          ${highlights.map((h) => `
            <div class="ba-item">
              <div class="ba-kicker">${esc(h.kicker)}</div>
              <div class="ba-body">${h.body_html || ''}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="risk-card base-card">
        <div class="risk-card-head">
          <div>
            <div class="risk-kicker" style="color:#34D399;">${esc(sk.kicker || '')}</div>
            <div class="risk-sub">${esc(sk.subtitle || '')}</div>
          </div>
        </div>
        <div class="base-key-list">
          ${keyItems.map((it) => `
            <div class="bk-item">
              <div class="bk-title">${it.title_html || ''}</div>
              <div class="bk-desc">${it.desc_html || ''}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
function buildRiskReferenceSlide(slideNum, totalSlides, refStats) {
  const rr = refStats?.risk_reference || {};
  return {
    id: `slide-${slideNum}`,
    navTitle: `${String(slideNum).padStart(2, '0')} · Quick Risk Reference [R]`,
    group: 'Intro',
    notes: rr.notes || 'Quick Risk Reference.',
    html: `
      <div class="slide">
        ${renderSlideHeader({
          pill: rr.pill || 'QUICK RISK REFERENCE',
          pillClass: 'pill-cyan',
          title: rr.title || 'Riichi Push Danger by Tile Rank & Open Ryanmen Directions',
          rightPill: rr.right_pill || 'Press [R] Anytime · Houou 2024',
          slideNum,
          totalSlides,
        })}
        <div class="stage-main risk-ref-stage">
          ${renderRiskReferenceBody(refStats)}
        </div>
      </div>
    `,
  };
}
function buildUniqueCheatRules(questions) {
  const byFamily = new Map();
  const list = [];
  questions.forEach((q, idx) => {
    const num = idx + 1;
    const sec = resolveSectionSpec(q);
    const fam = q.meta?.stat_family || q.id || `q_${num}`;
    const key = `${sec.key}:${fam}`;
    if (!byFamily.has(key)) {
      const entry = { fam, sec, q, nums: [num] };
      byFamily.set(key, entry);
      list.push(entry);
    } else {
      byFamily.get(key).nums.push(num);
    }
  });
  return list;
}
function buildCheatSheetSlides(questions, startSlideNum, totalSlides) {
  const PER_SLIDE = 10;
  const uniqueRules = buildUniqueCheatRules(questions);
  const pages = [];
  for (let i = 0; i < uniqueRules.length; i += PER_SLIDE) {
    pages.push(uniqueRules.slice(i, i + PER_SLIDE));
  }

  return pages.map((pageItems, pIdx) => {
    const slideNum = startSlideNum + pIdx;
    const partSuffix = pages.length > 1 ? ` (${pIdx + 1} / ${pages.length})` : '';
    const pageSecLabels = [...new Set(pageItems.map((it) => it.sec.shortLabel))].join(' · ');
    const cardsHtml = pageItems.map(({ q, nums, sec }) => {
      const numLabel = nums.length === 1
        ? `WWYD #${String(nums[0]).padStart(2, '0')}`
        : nums.map((n) => `Q#${String(n).padStart(2, '0')}`).join(' · ');
      return `
      <div class="cheat-card cheat-sec-${esc(sec.key)}">
        <div class="cheat-top">
          <span class="cheat-num">${esc(numLabel)}</span>
          <span class="cheat-sec cheat-sec-${esc(sec.key)}">${esc(sec.shortLabel)}</span>
          <span class="cheat-cat">${esc(q.meta.category)}</span>
          <span class="cheat-metric">${esc(q.cheatsheet.metric)}</span>
        </div>
        <div class="cheat-title">${esc(q.meta.title)}</div>
        <div class="cheat-rule">${esc(q.cheatsheet.rule)}</div>
      </div>
    `;
    }).join('');

    return {
      id: `slide-${slideNum}`,
      navTitle: `${String(slideNum).padStart(2, '0')} · Cheat Sheet${partSuffix}`,
      group: 'Closing',
      notes: `Screenshot-ready summary matrix${partSuffix} covering ${pageItems.length} unique empirical rules (${uniqueRules.length} stat families across ${questions.length} WWYDs: ${pageSecLabels}).`,
      html: `
        <div class="slide">
          ${renderSlideHeader({
            pill: `SUMMARY MATRIX${partSuffix}`,
            pillClass: 'pill-emerald',
            title: `${uniqueRules.length}-Rule Empirical Riichi Cheat Sheet${partSuffix}`,
            rightPill: `${pageSecLabels} · ${questions.length} WWYDs`,
            slideNum,
            totalSlides,
          })}
          <div class="stage-main cheat-grid">${cardsHtml}</div>
        </div>
      `,
    };
  });
}
function buildProvenanceSlides(questions, startSlideNum, totalSlides) {
  const PER_SLIDE = 12;
  const pages = [];
  for (let i = 0; i < questions.length; i += PER_SLIDE) {
    pages.push(questions.slice(i, i + PER_SLIDE).map((q, j) => ({ q, num: i + j + 1 })));
  }

  return pages.map((pageItems, pIdx) => {
    const slideNum = startSlideNum + pIdx;
    const partSuffix = pages.length > 1 ? ` (${pIdx + 1} / ${pages.length})` : '';
    const rowsHtml = pageItems.map(({ q, num }) => {
      const rec = q.question.options.find((o) => o.is_recommended) || q.question.options[0] || null;
      const ansLabel = rec
        ? `${rec.id} (${(TILE_META[rec.tile] && TILE_META[rec.tile].idx) || rec.tile})`
        : (q.question?.guess_wait?.wait_shape || 'Wait');
      return `
        <tr>
          <td class="mono bold" style="color:#38BDF8;">WWYD #${String(num).padStart(2, '0')}</td>
          <td class="mono" style="color:#94A3B8;font-size:13px;">${esc(q.id)}</td>
          <td style="font-weight:700;">${esc(q.meta.title)}</td>
          <td class="mono">${esc(q.meta.finding_ref)}</td>
          <td class="mono">${esc(q.source.date)}</td>
          <td>${esc(q.board.header.round_label)} · T${q.board.header.turn}</td>
          <td class="mono" style="color:#CBD5E1;font-size:14px;">${esc(q.source.game_id)}</td>
          <td class="mono" style="color:#34D399;font-weight:800;">${esc(ansLabel)}</td>
        </tr>
      `;
    }).join('');

    const methBlock = pIdx === 0 ? `
      <div class="meth-cards-row">
        <div class="meth-card">
          <div class="meth-head" style="color:#14B8A6;">1 · Strict 3-Room Separation</div>
          <p><strong>Tenhou/Houou</strong>, <strong>MahjongSoul/Throne</strong>, and <strong>MahjongSoul/Jade</strong> are never pooled on paired defense/EV metrics. Throne's 2025 archive gap and Jade's final-round EV omission are strictly respected.</p>
        </div>
        <div class="meth-card">
          <div class="meth-head" style="color:#818CF8;">2 · Paired Same-Hand Controls</div>
          <p>Defense benchmarks compare two candidate tiles held <em>in the exact same hand</em> at the exact same turn, matched on held copies, on-table copies, non-dora status, and non-genbutsu (so safer hands don't skew the rate).</p>
        </div>
        <div class="meth-card">
          <div class="meth-head" style="color:#F59E0B;">3 · Legal Ron vs. Single-Hand Variance</div>
          <p>Decision rules rest on exact legal-ron probabilities across thousands to millions of hands, while each real Houou replay provides concrete visual storytelling (never mistaking one hand's outcome for proof).</p>
        </div>
      </div>
    ` : '';

    return {
      id: `slide-${slideNum}`,
      navTitle: `${String(slideNum).padStart(2, '0')} · Provenance${partSuffix}`,
      group: 'Closing',
      notes: `Methodology controls and full replay provenance table${partSuffix} for all real Tenhou Houou hands.`,
      html: `
        <div class="slide">
          ${renderSlideHeader({
            pill: `METHODOLOGY & PROVENANCE${partSuffix}`,
            pillClass: 'pill-indigo',
            title: `Dataset Controls, Room Separation & Real Replay IDs${partSuffix}`,
            rightPill: 'MahjongAnalytics · Full Audit Trail',
            slideNum,
            totalSlides,
          })}
          <div class="stage-main prov-stage">
            ${methBlock}
            <div class="prov-table-wrap">
              <table class="prov-table">
                <thead>
                  <tr>
                    <th>WWYD</th>
                    <th>ID</th>
                    <th>Theme</th>
                    <th>Finding</th>
                    <th>Date</th>
                    <th>Round / Turn</th>
                    <th>Tenhou Houou Replay ID (mahjong.db)</th>
                    <th>Rec. Play</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    };
  });
}

  const IS_MODULAR = true;
  const TILE_URI = null;
  const TILE_ASSETS = { basePath: 'assets/tiles' };
  const stage = document.getElementById('stage');
  const jumpSel = document.getElementById('jump-select');

  async function fetchJson(url) {
    const res = await fetch(url, { cache: 'default' });
    if (!res.ok) throw new Error('HTTP ' + res.status + ' loading ' + url);
    return res.json();
  }

  let manifest, refStats;
  try {
    [manifest, refStats] = await Promise.all([
      fetchJson('data/deck.json'),
      fetchJson('data/reference_stats.json'),
    ]);
  } catch (err) {
    const isFile = location.protocol === 'file:';
    stage.innerHTML = '<div class="slide active"><div class="deck-boot-error"><div class="deck-boot-card">' +
      '<h2>Unable to Load Deck JSON Files</h2>' +
      '<p>' + (isFile
        ? 'This modular WWYD deck loads questions and stats from <code>data/deck.json</code>, <code>data/reference_stats.json</code>, and <code>data/questions/*.json</code>. Browsers block <code>fetch()</code> on <code>file://</code> URLs.'
        : ('Failed to fetch deck data: ' + esc(err && err.message ? err.message : String(err)))) + '</p>' +
      (isFile ? '<p>Run a local static server from this folder and open <code>http://localhost:8000</code>:</p><pre>python -m http.server 8000\n# or\nnpx serve .</pre>' : '') +
      '</div></div></div>';
    return;
  }

  const rawIndex = Array.isArray(manifest.question_index) && manifest.question_index.length
    ? manifest.question_index
    : (manifest.questions || []).map((file, i) => ({
        file,
        id: 'WWYD-' + String(i + 1).padStart(2, '0'),
        section: 'Riichi Discard Reading',
        difficulty: 'medium',
        default_ref_tab: 'risk',
      }));
  const QUESTION_INDEX = rawIndex;
  const Q_TOTAL = QUESTION_INDEX.length;
  const QUESTIONS_DATA = new Array(Q_TOTAL).fill(null);
  const QUESTION_PROMISES = new Array(Q_TOTAL).fill(null);

  const glossaryList = manifest.include_glossary !== false ? (manifest.glossary_slides || []) : [];
  const includeRiskRef = manifest.include_risk_reference !== false;
  const INTRO_COUNT = (manifest.include_title !== false ? 1 : 0) + (manifest.include_legend !== false ? 1 : 0) + glossaryList.length + (includeRiskRef ? 1 : 0);
  const closingCounts = manifest.closing_counts || {};
  const cheatPagesCount = manifest.include_cheatsheet !== false ? (closingCounts.cheat_pages || 1) : 0;
  const provPagesCount = manifest.include_provenance !== false ? (closingCounts.prov_pages || Math.ceil(Q_TOTAL / 12)) : 0;
  const TOTAL_SLIDES = INTRO_COUNT + Q_TOTAL * 3 + cheatPagesCount + provPagesCount;

  document.title = 'Riichi Mahjong Empirical WWYD: ' + Q_TOTAL + ' Questions (' + TOTAL_SLIDES + ' Slides)';

  const tierCounts = { easy: 0, medium: 0, hard: 0 };
  QUESTION_INDEX.forEach((it) => {
    if (it && it.difficulty && tierCounts[it.difficulty] !== undefined) tierCounts[it.difficulty]++;
  });

  const bootSlides = [];
  let sNum = 1;
  const navSections = [];

  if (manifest.include_title !== false) {
    const startIdx = bootSlides.length;
    bootSlides.push({ ...buildTitleSlide(manifest, Q_TOTAL, TILE_ASSETS, sNum++, TOTAL_SLIDES, tierCounts), role: 'intro', navAnchor: startIdx });
    navSections.push({ label: 'Title & Scope', start: startIdx, end: startIdx, kind: 'intro' });
  }
  if (manifest.include_legend !== false) {
    const startIdx = bootSlides.length;
    bootSlides.push({ ...buildLegendSlide(TILE_ASSETS, sNum++, TOTAL_SLIDES), role: 'intro', navAnchor: startIdx });
    navSections.push({ label: 'Visual Legend', start: startIdx, end: startIdx, kind: 'intro' });
  }
  const firstQSlide = INTRO_COUNT + 1;
  const lastQSlide = INTRO_COUNT + Q_TOTAL * 3;
  if (glossaryList.length > 0) {
    const startIdx = bootSlides.length;
    for (const gs of glossaryList) {
      bootSlides.push({ ...buildGlossarySlide(gs, firstQSlide, lastQSlide, sNum++, TOTAL_SLIDES), role: 'intro', navAnchor: startIdx });
    }
    navSections.push({ label: 'Glossary', start: startIdx, end: bootSlides.length - 1, kind: 'intro' });
  }
  if (includeRiskRef) {
    const startIdx = bootSlides.length;
    bootSlides.push({ ...buildRiskReferenceSlide(sNum++, TOTAL_SLIDES, refStats), role: 'intro', navAnchor: startIdx });
    navSections.push({ label: 'Risk Reference [R]', start: startIdx, end: startIdx, kind: 'intro' });
  }

  const sectionMap = new Map();
  for (let i = 0; i < Q_TOTAL; i++) {
    const metaIt = QUESTION_INDEX[i];
    const secSpec = resolveSectionSpec({ meta: { section: metaIt.section } });
    if (!sectionMap.has(secSpec.key)) sectionMap.set(secSpec.key, { spec: secSpec, items: [] });
    sectionMap.get(secSpec.key).items.push({ metaIt, qIdx: i });

    const qAnchor = bootSlides.length;
    const refTab = metaIt.default_ref_tab === 'baselines' ? 'baselines' : 'risk';
    const isGw = secSpec.key === 'guess-wait';
    bootSlides.push({
      isShell: true,
      id: 'slide-' + (sNum++),
      role: 'question',
      wwydNum: i + 1,
      qid: metaIt.id || '',
      navAnchor: qAnchor,
      defaultRefTab: refTab,
      notes: '',
      slideClass: isGw ? 'slide slide-question slide-guess-wait' : 'slide slide-question',
    });
    bootSlides.push({
      isShell: true,
      id: 'slide-' + (sNum++),
      role: 'reveal',
      wwydNum: i + 1,
      qid: metaIt.id || '',
      navAnchor: qAnchor,
      defaultRefTab: refTab,
      notes: '',
      slideClass: 'slide slide-reveal',
    });
    bootSlides.push({
      isShell: true,
      id: 'slide-' + (sNum++),
      role: 'data',
      wwydNum: i + 1,
      qid: metaIt.id || '',
      navAnchor: qAnchor,
      defaultRefTab: refTab,
      notes: '',
      slideClass: 'slide slide-chart',
    });
  }

  const sectionRanges = SECTION_SPECS
    .map((spec) => sectionMap.get(spec.key))
    .filter((sr) => Boolean(sr && Array.isArray(sr.items) && sr.items.length > 0));
  for (const sr of sectionRanges) {
    const firstQIdx = sr.items[0].qIdx;
    const lastQIdx = sr.items[sr.items.length - 1].qIdx;
    navSections.push({
      label: sr.spec.title + ' (' + sr.items.length + ')',
      start: INTRO_COUNT + firstQIdx * 3,
      end: INTRO_COUNT + lastQIdx * 3 + 2,
      kind: 'section',
      sectionKey: sr.spec.key,
    });
  }

  const cheatStartIdx = bootSlides.length;
  if (cheatPagesCount > 0) {
    for (let p = 0; p < cheatPagesCount; p++) {
      bootSlides.push({
        isShell: true,
        id: 'slide-' + (sNum++),
        role: 'closing',
        closingKind: 'cheat',
        closingPage: p,
        navAnchor: cheatStartIdx,
        defaultRefTab: 'risk',
        notes: 'Loading Cheat Sheet...',
        slideClass: 'slide',
      });
    }
    navSections.push({ label: 'Cheat Sheet', start: cheatStartIdx, end: bootSlides.length - 1, kind: 'closing' });
  }

  const provStartIdx = bootSlides.length;
  if (provPagesCount > 0) {
    for (let p = 0; p < provPagesCount; p++) {
      bootSlides.push({
        isShell: true,
        id: 'slide-' + (sNum++),
        role: 'closing',
        closingKind: 'prov',
        closingPage: p,
        navAnchor: provStartIdx,
        defaultRefTab: 'risk',
        notes: 'Loading Provenance...',
        slideClass: 'slide',
      });
    }
    navSections.push({ label: 'Provenance', start: provStartIdx, end: bootSlides.length - 1, kind: 'closing' });
  }

  stage.innerHTML = bootSlides.map((s) => {
    const wwydAttr = s.wwydNum ? (' data-wwyd-num="' + s.wwydNum + '"') : '';
    const qidAttr = s.qid ? (' data-qid="' + esc(s.qid) + '"') : '';
    const closingAttr = s.closingKind ? (' data-closing-kind="' + esc(s.closingKind) + '" data-closing-page="' + s.closingPage + '"') : '';
    const refTabAttr = ' data-default-ref-tab="' + esc(s.defaultRefTab || 'risk') + '"';
    if (s.isShell) {
      return '<div id="' + s.id + '" data-notes="' + esc(s.notes) + '" data-slide-role="' + esc(s.role) + '"' + wwydAttr + qidAttr + closingAttr + refTabAttr + ' data-nav-anchor="' + s.navAnchor + '" class="' + esc(s.slideClass) + '"></div>';
    }
    return s.html.replace(
      '<div class="slide',
      '<div id="' + s.id + '" data-notes="' + esc(s.notes) + '" data-slide-role="' + esc(s.role) + '"' + wwydAttr + qidAttr + refTabAttr + ' data-nav-anchor="' + s.navAnchor + '" class="slide'
    );
  }).join('\n');

  const introNavSections = navSections.filter((sec) => sec.kind === 'intro');
  const closingNavSections = navSections.filter((sec) => sec.kind === 'closing');
  const questionOptgroups = sectionRanges.map((sr) => {
    const opts = sr.items.map(({ qIdx }) => {
      const qSlideIdx = INTRO_COUNT + qIdx * 3;
      const numPad = String(qIdx + 1).padStart(2, '0');
      return '<option value="' + qSlideIdx + '">WWYD #' + numPad + ': Question</option>';
    }).join('');
    return '<optgroup label="' + esc(sr.spec.title) + ' (' + sr.items.length + ')">' + opts + '</optgroup>';
  }).join('');
  jumpSel.innerHTML = [
    ...introNavSections.map((sec) => '<option value="' + sec.start + '">' + esc(sec.label) + '</option>'),
    questionOptgroups,
    ...closingNavSections.map((sec) => '<option value="' + sec.start + '">' + esc(sec.label) + '</option>'),
  ].join('');

  const gmTitleEl = document.getElementById('gm-title');
  if (gmTitleEl) gmTitleEl.textContent = 'Slide Navigator · ' + Q_TOTAL + ' WWYDs (' + TOTAL_SLIDES + ' Slides)';
  const gmJumpInputBoot = document.getElementById('gm-jump-num');
  if (gmJumpInputBoot) {
    gmJumpInputBoot.placeholder = '# or ID';
  }
  const gmFilterWrap = document.getElementById('gm-filter-tabs');
  if (gmFilterWrap) {
    gmFilterWrap.innerHTML =
      '<button type="button" class="tb-btn gm-tab active" data-gm-filter="all">All</button>' +
      sectionRanges.map((sr) => '<button type="button" class="tb-btn gm-tab" data-gm-filter="sec:' + esc(sr.spec.key) + '">' + esc(sr.spec.shortLabel) + ' (' + sr.items.length + ')</button>').join('') +
      '<button type="button" class="tb-btn gm-tab" data-gm-filter="easy">★ Easy (' + tierCounts.easy + ')</button>' +
      '<button type="button" class="tb-btn gm-tab" data-gm-filter="medium">★★ Medium (' + tierCounts.medium + ')</button>' +
      '<button type="button" class="tb-btn gm-tab" data-gm-filter="hard">★★★ Hard (' + tierCounts.hard + ')</button>' +
      '<button type="button" class="tb-btn gm-tab" data-gm-filter="meta">Intro &amp; Ref</button>';
  }
  const gmMetaRow = document.getElementById('gm-meta-row');
  if (gmMetaRow) {
    gmMetaRow.innerHTML = navSections.map((sec) =>
      '<button type="button" class="gm-meta-pill' + (sec.kind === 'section' ? ' is-section-pill' : '') + '" data-jump-idx="' + sec.start + '" data-section-start="' + sec.start + '" data-section-end="' + sec.end + '">' + esc(sec.label) + '</button>'
    ).join('');
  }
  const gmWwydGridHost = document.getElementById('gm-wwyd-groups');
  if (gmWwydGridHost) {
    gmWwydGridHost.innerHTML = sectionRanges.map((sr) => {
      const cardsHtml = sr.items.map(({ metaIt, qIdx }) => {
        const qSlideIdx = INTRO_COUNT + qIdx * 3;
        const numPad = String(qIdx + 1).padStart(2, '0');
        const diff = metaIt.difficulty || 'medium';
        return '<button type="button" class="gm-trio-card" data-jump-idx="' + qSlideIdx + '" data-q-num="' + (qIdx + 1) + '" data-qid="' + esc(metaIt.id || '') + '" data-q-slide="' + qSlideIdx + '" data-diff="' + esc(diff) + '" data-section="' + esc(sr.spec.key) + '" title="ID: ' + esc(metaIt.id || '') + '">' +
          '<span class="gm-trio-num">WWYD #' + numPad + '</span>' +
          renderDiffPill(diff, true) +
        '</button>';
      }).join('');
      return '<div class="gm-sec-group" data-section="' + esc(sr.spec.key) + '">' +
        '<div class="gm-sec-subhead"><span class="gm-sec-title">' + esc(sr.spec.title) + '</span><span class="gm-sec-count">' + sr.items.length + '</span></div>' +
        '<div class="gm-wwyd-grid">' + cardsHtml + '</div>' +
      '</div>';
    }).join('');
  }
  const rmRiskPanel = document.querySelector('[data-ref-panel="risk"]');
  if (rmRiskPanel) rmRiskPanel.innerHTML = renderRiskReferenceBody(refStats);
  const rmBasePanel = document.querySelector('[data-ref-panel="baselines"]');
  if (rmBasePanel) rmBasePanel.innerHTML = renderBaselinesReferenceBody(refStats);

  const initGuideRaw = manifest.default_guide === 'on' || manifest.default_guide === true ? 2 : (manifest.default_guide === 'half' ? 1 : 0);
  const LEGACY_ID_MAP = (manifest.legacy_id_map && typeof manifest.legacy_id_map === 'object') ? manifest.legacy_id_map : {};
  const Q_IDX_BY_ID = Object.create(null);
  const ORIG_DIFF_BY_QID = Object.create(null);
  QUESTION_INDEX.forEach((it, idx) => {
    if (it && it.id) {
      Q_IDX_BY_ID[it.id] = idx;
      ORIG_DIFF_BY_QID[it.id] = it.difficulty || 'medium';
    }
  });


  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let closingLoaded = !IS_MODULAR;
  let closingLoadPromise = null;

  function renderLoadingCard(slideEl, label, sub) {
    if (!slideEl || slideEl.dataset.rendered === '1') return;
    slideEl.innerHTML = '<div class="slide-loading-state">' +
      '<div class="slide-loading-spinner"></div>' +
      '<div class="slide-loading-label">' + esc(label) + '</div>' +
      (sub ? '<div class="slide-loading-sub">' + esc(sub) + '</div>' : '') +
    '</div>';
  }

  function loadQuestionByIdx(qIdx) {
    if (!IS_MODULAR) return Promise.resolve(QUESTIONS_DATA[qIdx] || null);
    if (qIdx < 0 || qIdx >= Q_TOTAL) return Promise.resolve(null);
    if (QUESTIONS_DATA[qIdx]) return Promise.resolve(QUESTIONS_DATA[qIdx]);
    if (QUESTION_PROMISES[qIdx]) return QUESTION_PROMISES[qIdx];
    const metaIt = QUESTION_INDEX[qIdx];
    const file = metaIt && metaIt.file;
    if (!file) return Promise.resolve(null);
    const p = fetchJson('data/questions/' + encodeURIComponent(file))
      .then((q) => {
        if (q && q.id) {
          const origJsonDiff = q.meta && q.meta.difficulty ? q.meta.difficulty : 'medium';
          ORIG_DIFF_BY_QID[q.id] = origJsonDiff;
          if (diffOverrides && diffOverrides[q.id] && q.meta) {
            q.meta.difficulty = diffOverrides[q.id];
          } else if (metaIt && origJsonDiff !== metaIt.difficulty) {
            metaIt.difficulty = origJsonDiff;
            applyDifficultyToDom(q.id, origJsonDiff);
          }
        }
        QUESTIONS_DATA[qIdx] = q;
        const refTab = classifyDefaultRefTab(q);
        const anchor = INTRO_COUNT + qIdx * 3;
        for (let off = 0; off < 3; off++) {
          const sl = slides[anchor + off];
          if (sl) sl.setAttribute('data-default-ref-tab', refTab);
        }
        return q;
      })
      .catch((err) => {
        QUESTION_PROMISES[qIdx] = null;
        throw err;
      });
    QUESTION_PROMISES[qIdx] = p;
    return p;
  }

  async function loadAllClosingSlides() {
    if (!IS_MODULAR || closingLoaded) return;
    if (closingLoadPromise) return closingLoadPromise;
    closingLoadPromise = (async () => {
      const CONCURRENCY = 24;
      let cursor = 0;
      const worker = async () => {
        while (cursor < Q_TOTAL) {
          const idx = cursor++;
          if (!QUESTIONS_DATA[idx]) {
            await loadQuestionByIdx(idx);
          }
        }
      };
      const workers = [];
      for (let w = 0; w < Math.min(CONCURRENCY, Q_TOTAL); w++) workers.push(worker());
      await Promise.all(workers);

      if (cheatPagesCount > 0 && cheatStartIdx >= 0) {
        const csSlides = buildCheatSheetSlides(QUESTIONS_DATA, cheatStartIdx + 1, TOTAL_SLIDES);
        for (let p = 0; p < cheatPagesCount; p++) {
          const sl = slides[cheatStartIdx + p];
          const built = csSlides[p];
          if (sl && built) {
            const inner = built.html.replace(/^\s*<div class="slide">/i, '').replace(/<\/div>\s*$/i, '');
            sl.innerHTML = inner;
            sl.setAttribute('data-notes', built.notes || '');
            sl.dataset.rendered = '1';
          } else if (sl) {
            sl.innerHTML = '<div class="slide-loading-state"><div class="slide-loading-label">End of Cheat Sheet</div></div>';
            sl.dataset.rendered = '1';
          }
        }
      }
      if (provPagesCount > 0 && provStartIdx >= 0) {
        const pSlides = buildProvenanceSlides(QUESTIONS_DATA, provStartIdx + 1, TOTAL_SLIDES);
        for (let p = 0; p < provPagesCount; p++) {
          const sl = slides[provStartIdx + p];
          const built = pSlides[p];
          if (sl && built) {
            const inner = built.html.replace(/^\s*<div class="slide">/i, '').replace(/<\/div>\s*$/i, '');
            sl.innerHTML = inner;
            sl.setAttribute('data-notes', built.notes || '');
            sl.dataset.rendered = '1';
          }
        }
      }
      closingLoaded = true;
    })();
    return closingLoadPromise;
  }

  function ensureSlideRendered(slideEl) {
    if (!slideEl || slideEl.dataset.rendered === '1') return true;
    const role = slideEl.getAttribute('data-slide-role');
    if (role === 'closing') {
      if (!IS_MODULAR || closingLoaded) {
        slideEl.dataset.rendered = '1';
        return true;
      }
      return false;
    }
    if (role !== 'question' && role !== 'reveal' && role !== 'data') {
      slideEl.dataset.rendered = '1';
      return true;
    }
    const wNum = parseInt(slideEl.getAttribute('data-wwyd-num'), 10);
    if (isNaN(wNum) || wNum < 1 || wNum > Q_TOTAL) return true;
    const qIdx = wNum - 1;
    const q = QUESTIONS_DATA[qIdx];
    if (!q) return false;
    const slideIdx = slides.indexOf(slideEl);
    const slideNum = (slideIdx >= 0 ? slideIdx : (INTRO_COUNT + qIdx * 3)) + 1;
    let built;
    if (role === 'question') {
      built = buildQuestionSlide(q, qIdx, Q_TOTAL, TILE_ASSETS, slideNum, TOTAL_SLIDES);
    } else if (role === 'reveal') {
      built = buildRevealSlide(q, qIdx, Q_TOTAL, TILE_ASSETS, slideNum, TOTAL_SLIDES);
    } else {
      built = buildChartSlide(q, qIdx, Q_TOTAL, slideNum, TOTAL_SLIDES);
    }
    slideEl.innerHTML = built.innerHtml;
    if (built.notes) slideEl.setAttribute('data-notes', built.notes);
    if (built.slideClass) {
      const wasActive = slideEl.classList.contains('active');
      slideEl.className = built.slideClass + (wasActive ? ' active' : '');
    }
    const qid = q.id;
    const origDiff = qid ? ORIG_DIFF_BY_QID[qid] : null;
    if (origDiff) {
      slideEl.querySelectorAll('.diff-badge[data-orig-diff]').forEach((b) => {
        b.setAttribute('data-orig-diff', origDiff);
      });
    }
    slideEl.dataset.rendered = '1';
    return true;
  }

  function hydrateSlideTiles(slideEl) {
    if (!slideEl || slideEl.dataset.tilesHydrated === '1') return;
    if (TILE_URI) {
      slideEl.querySelectorAll('img.tile-img[data-tile-code]').forEach((img) => {
        const code = img.getAttribute('data-tile-code');
        const uri = TILE_URI[code];
        if (uri && !img.getAttribute('src')) img.src = uri;
      });
    }
    slideEl.dataset.tilesHydrated = '1';
  }
  const btnHint = document.getElementById('btn-hint');
  const btnTileIdx = document.getElementById('btn-tile-idx');
  const btnSaveDiffs = document.getElementById('btn-save-diffs');
  const saveToast = document.getElementById('save-toast');
  const btnNotes = document.getElementById('btn-notes');
  const btnClean = document.getElementById('btn-clean');
  const mGuide = document.getElementById('m-guide');
  const mTileIdx = document.getElementById('m-tile-idx');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesText = document.getElementById('notes-text');
  const gridModal = document.getElementById('grid-modal');
  const riskModal = document.getElementById('risk-modal');
  const btnRisk = document.getElementById('btn-risk');
  const mRisk = document.getElementById('m-risk');
  const gmOpenRisk = document.getElementById('gm-open-risk');
  const rmClose = document.getElementById('rm-close');
  const rmTabs = Array.from(document.querySelectorAll('[data-ref-tab]'));
  const rmPanels = Array.from(document.querySelectorAll('[data-ref-panel]'));
  const gridBtns = Array.from(document.querySelectorAll('[data-jump-idx]'));
  const trioCards = Array.from(document.querySelectorAll('.gm-trio-card'));
  const gmSecGroups = Array.from(document.querySelectorAll('.gm-sec-group'));
  const gmJumpInput = document.getElementById('gm-jump-num');
  const gmJumpForm = document.getElementById('gm-jump-form');
  const gmFilterTabs = Array.from(document.querySelectorAll('[data-gm-filter]'));
  const gmMetaSection = document.getElementById('gm-meta-section');
  const gmWwydSection = document.getElementById('gm-wwyd-section');
  const GUIDE_LEVELS = ['off', 'half', 'on'];
  const GUIDE_LABELS = ['Guide: Off [H]', 'Guide: Half [H]', 'Guide: On [H]'];
  const MOBILE_GUIDE_LABELS = ['Guide: Off', 'Guide: Half', 'Guide: On'];

  let current = 0;
  let guideIdx = initGuideRaw;
  let tileIdxVisible = true;
  let captureMode = false;
  let activeHoverKey = null;
  const ANSWERS_STORAGE_KEY = 'wwyd_saved_answers_v1';
  const qidToWNum = {};
  const wNumToQid = {};
  for (let qi = 0; qi < QUESTION_INDEX.length; qi++) {
    const qItem = QUESTION_INDEX[qi];
    if (qItem && qItem.id) {
      const wStr = String(qi + 1);
      qidToWNum[qItem.id] = wStr;
      wNumToQid[wStr] = qItem.id;
    }
  }
  const userPicks = {};
  const userWaitGuesses = {};
  function countSavedAnswers() {
    const seen = new Set(Object.keys(userPicks));
    for (const wNum of Object.keys(userWaitGuesses)) {
      const gw = userWaitGuesses[wNum];
      if (gw && ((Array.isArray(gw.suits) && gw.suits.length > 0) || (Array.isArray(gw.tiles) && gw.tiles.length > 0))) {
        seen.add(wNum);
      }
    }
    return seen.size;
  }
  function updateClearAnswersButton() {
    const cnt = countSavedAnswers();
    document.querySelectorAll('[data-clear-saved-answers]').forEach((btn) => {
      btn.disabled = cnt === 0;
      const span = btn.querySelector('[data-saved-answers-count]');
      if (span) span.textContent = String(cnt);
      else btn.textContent = 'Clear Saved Answers (' + cnt + ')';
    });
  }
  function persistSavedAnswers() {
    try {
      const picks = {};
      const waitGuesses = {};
      for (const wNum of Object.keys(userPicks)) {
        const qid = wNumToQid[wNum];
        if (qid && userPicks[wNum]) picks[qid] = userPicks[wNum];
      }
      for (const wNum of Object.keys(userWaitGuesses)) {
        const qid = wNumToQid[wNum];
        const gw = userWaitGuesses[wNum];
        if (qid && gw && ((Array.isArray(gw.suits) && gw.suits.length > 0) || (Array.isArray(gw.tiles) && gw.tiles.length > 0))) {
          waitGuesses[qid] = {
            suits: Array.isArray(gw.suits) ? gw.suits.slice(0, 2) : [],
            tiles: Array.isArray(gw.tiles) ? gw.tiles.slice(0, 3) : [],
            activeSuit: typeof gw.activeSuit === 'string' ? gw.activeSuit : 'm',
          };
        }
      }
      if (Object.keys(picks).length === 0 && Object.keys(waitGuesses).length === 0) {
        localStorage.removeItem(ANSWERS_STORAGE_KEY);
      } else {
        localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify({ picks, waitGuesses }));
      }
    } catch {}
    updateClearAnswersButton();
  }
  function resolveCanonicalQid(rawId) {
    if (!rawId) return null;
    const s = String(rawId).trim();
    if (Q_IDX_BY_ID[s] !== undefined) return s;
    const low = s.toLowerCase();
    if (Q_IDX_BY_ID[low] !== undefined) return low;
    const mapped = LEGACY_ID_MAP[s] || LEGACY_ID_MAP[s.toUpperCase()];
    if (mapped && Q_IDX_BY_ID[mapped] !== undefined) return mapped;
    return null;
  }
  function restoreSavedAnswers() {
    try {
      const raw = localStorage.getItem(ANSWERS_STORAGE_KEY);
      if (!raw) {
        updateClearAnswersButton();
        return;
      }
      const parsed = JSON.parse(raw);
      let migrated = false;
      if (parsed && typeof parsed === 'object') {
        if (parsed.picks && typeof parsed.picks === 'object') {
          for (const rawQid of Object.keys(parsed.picks)) {
            const qid = resolveCanonicalQid(rawQid);
            if (qid && qid !== rawQid) migrated = true;
            const wNum = qid ? qidToWNum[qid] : null;
            const p = parsed.picks[rawQid];
            if (wNum && p && typeof p === 'object') userPicks[wNum] = p;
          }
        }
        if (parsed.waitGuesses && typeof parsed.waitGuesses === 'object') {
          for (const rawQid of Object.keys(parsed.waitGuesses)) {
            const qid = resolveCanonicalQid(rawQid);
            if (qid && qid !== rawQid) migrated = true;
            const wNum = qid ? qidToWNum[qid] : null;
            const gw = parsed.waitGuesses[rawQid];
            if (wNum && gw && typeof gw === 'object') {
              const suits = Array.isArray(gw.suits) ? gw.suits.slice(0, 2) : [];
              const tiles = Array.isArray(gw.tiles) ? gw.tiles.slice(0, 3) : [];
              if (suits.length > 0 || tiles.length > 0) {
                userWaitGuesses[wNum] = {
                  suits,
                  tiles,
                  activeSuit: typeof gw.activeSuit === 'string' ? gw.activeSuit : (suits[suits.length - 1] || 'm'),
                };
              }
            }
          }
        }
      }
      if (migrated) persistSavedAnswers();
    } catch {}
    updateClearAnswersButton();
  }
  function clearAllSavedAnswers() {
    const prevCount = countSavedAnswers();
    for (const k of Object.keys(userPicks)) delete userPicks[k];
    for (const k of Object.keys(userWaitGuesses)) delete userWaitGuesses[k];
    try { localStorage.removeItem(ANSWERS_STORAGE_KEY); } catch {}
    slides.forEach((sl) => {
      if (sl.dataset.rendered !== '1') return;
      const role = sl.getAttribute('data-slide-role');
      if (role === 'question') {
        applyPickVisuals(sl, null);
        applyWaitGuessVisuals(sl);
      } else if (role === 'reveal') {
        syncRevealPickBanner(sl);
      }
    });
    updateClearAnswersButton();
    if (prevCount > 0) {
      showSaveToast('Cleared ' + prevCount + ' saved answer' + (prevCount === 1 ? '' : 's'));
    } else {
      showSaveToast('No saved answers to clear');
    }
  }
  const GW_SUIT_NAMES = { m: 'Manzu', p: 'Pinzu', s: 'Souzu', z: 'Honors' };
  const GW_TILE_LABELS = { P: 'Wh', F: 'Gr', C: 'Rd', E: 'E', S: 'S', W: 'W', N: 'N' };
  function gwFmtTile(t) { return GW_TILE_LABELS[t] || t; }
  function gwGetOrInit(wNum) {
    if (!userWaitGuesses[wNum]) userWaitGuesses[wNum] = { suits: [], tiles: [], activeSuit: 'm' };
    return userWaitGuesses[wNum];
  }
  function applyWaitGuessVisuals(slideEl) {
    if (!slideEl || !slideEl.classList.contains('slide-guess-wait')) return;
    const wNum = slideEl.getAttribute('data-wwyd-num');
    const st = wNum ? gwGetOrInit(wNum) : { suits: [], tiles: [], activeSuit: 'm' };
    slideEl.querySelectorAll('[data-gw-suit]').forEach((btn) => {
      const sk = btn.getAttribute('data-gw-suit');
      const sel = st.suits.includes(sk);
      btn.classList.toggle('is-selected', sel);
      btn.classList.toggle('is-active-tab', st.activeSuit === sk);
      btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
    slideEl.querySelectorAll('[data-gw-suit-grid]').forEach((grid) => {
      grid.classList.toggle('is-active', grid.getAttribute('data-gw-suit-grid') === st.activeSuit);
    });
    slideEl.querySelectorAll('[data-gw-tile]').forEach((btn) => {
      const tk = btn.getAttribute('data-gw-tile');
      const sel = st.tiles.includes(tk);
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
    const sumEl = slideEl.querySelector('[data-gw-summary]');
    if (sumEl) {
      if (st.suits.length === 0 && st.tiles.length === 0) {
        sumEl.textContent = 'Your read: Pick a suit above (number optional)';
        sumEl.classList.remove('has-pick');
      } else {
        const sPart = st.suits.map((sk) => GW_SUIT_NAMES[sk] || sk).join(' + ');
        const tPart = st.tiles.length ? (' · ' + st.tiles.map(gwFmtTile).join(', ')) : ' (suit only)';
        sumEl.textContent = 'Your read: ' + sPart + tPart;
        sumEl.classList.add('has-pick');
      }
    }
  }
  const DIFF_ORDER = ['easy', 'medium', 'hard'];
  const DIFF_STORAGE_KEY = 'wwyd_difficulty_overrides_v1';
  const diffOverrides = {};
  let diffFileHandle = null;
  let toastTimer = null;

  function showSaveToast(msg) {
    if (!saveToast) return;
    saveToast.textContent = msg;
    saveToast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => saveToast.classList.remove('show'), 1600);
  }

  function updateSaveDiffsButton(justSaved) {
    if (!btnSaveDiffs) return;
    const count = Object.keys(diffOverrides).length;
    btnSaveDiffs.classList.toggle('has-dirty', count > 0);
    if (justSaved) {
      btnSaveDiffs.textContent = count > 0 ? ('💾 Saved (' + count + ') ✓') : '💾 Saved ✓';
    } else if (count > 0) {
      btnSaveDiffs.textContent = '💾 Save Diffs (' + count + ')';
    } else {
      btnSaveDiffs.textContent = '💾 Save Diffs';
    }
  }

  function applyGridFilter(mode) {
    const isDiff = mode === 'easy' || mode === 'medium' || mode === 'hard';
    const isSec = Boolean(mode && mode.indexOf('sec:') === 0);
    const targetSec = isSec ? mode.slice(4) : null;
    if (gmMetaSection) gmMetaSection.classList.toggle('gm-hidden', isDiff || isSec);
    if (gmWwydSection) gmWwydSection.classList.toggle('gm-hidden', mode === 'meta');
    trioCards.forEach((card) => {
      let show = true;
      if (isDiff) show = card.getAttribute('data-diff') === mode;
      else if (isSec) show = card.getAttribute('data-section') === targetSec;
      card.classList.toggle('gm-hidden', !show);
    });
    gmSecGroups.forEach((grp) => {
      const hasVisible = grp.querySelector('.gm-trio-card:not(.gm-hidden)') !== null;
      grp.classList.toggle('gm-hidden', !hasVisible);
    });
  }

  function refreshGridDifficultyCounts() {
    const counts = { easy: 0, medium: 0, hard: 0 };
    trioCards.forEach((c) => {
      const d = c.getAttribute('data-diff');
      if (counts[d] !== undefined) counts[d]++;
    });
    gmFilterTabs.forEach((tab) => {
      const mode = tab.getAttribute('data-gm-filter');
      if (mode === 'easy') tab.textContent = '★ Easy (' + counts.easy + ')';
      else if (mode === 'medium') tab.textContent = '★★ Medium (' + counts.medium + ')';
      else if (mode === 'hard') tab.textContent = '★★★ Hard (' + counts.hard + ')';
    });
    const activeTab = gmFilterTabs.find((t) => t.classList.contains('active'));
    if (activeTab) {
      applyGridFilter(activeTab.getAttribute('data-gm-filter'));
    }
  }

  function applyDifficultyToDom(qid, nextDiff) {
    const qIdx = Q_IDX_BY_ID[qid];
    let wwydNum = null;
    if (qIdx !== undefined && QUESTIONS_DATA[qIdx] && QUESTIONS_DATA[qIdx].meta) {
      QUESTIONS_DATA[qIdx].meta.difficulty = nextDiff;
      wwydNum = String(qIdx + 1);
    }
    const escQid = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(qid) : qid.replace(/"/g, '\\"');
    const fullLabel = nextDiff === 'easy' ? '★ EASY' : nextDiff === 'medium' ? '★★ MEDIUM' : '★★★ HARD';
    const compactLabel = nextDiff === 'easy' ? '★ EASY' : nextDiff === 'medium' ? '★★ MED' : '★★★ HARD';
    const badges = Array.from(document.querySelectorAll('.diff-badge[data-qid="' + escQid + '"]'));
    badges.forEach((b) => {
      b.classList.remove('diff-easy', 'diff-medium', 'diff-hard');
      b.classList.add('diff-' + nextDiff);
      b.textContent = fullLabel;
      if (!wwydNum) wwydNum = b.getAttribute('data-wwyd-num');
    });
    if (wwydNum) {
      const card = trioCards.find((c) => c.getAttribute('data-q-num') === String(wwydNum));
      if (card) {
        card.setAttribute('data-diff', nextDiff);
        const pill = card.querySelector('.diff-pill');
        if (pill) {
          pill.classList.remove('diff-easy', 'diff-medium', 'diff-hard');
          pill.classList.add('diff-' + nextDiff);
          pill.textContent = compactLabel;
        }
      }
    }
    refreshGridDifficultyCounts();
  }

  function persistOverridesToLocalStorage() {
    try {
      if (Object.keys(diffOverrides).length === 0) localStorage.removeItem(DIFF_STORAGE_KEY);
      else localStorage.setItem(DIFF_STORAGE_KEY, JSON.stringify(diffOverrides));
    } catch {}
  }

  function buildOverridesPayload() {
    return JSON.stringify({
      updated_at: new Date().toISOString(),
      overrides: diffOverrides,
    }, null, 2) + '\n';
  }

  async function writeOverridesToHandle(handle) {
    const writable = await handle.createWritable();
    await writable.write(buildOverridesPayload());
    await writable.close();
  }

  async function saveOverridesToDisk(forcePicker) {
    try {
      if (typeof window.showSaveFilePicker === 'function') {
        if (!diffFileHandle || forcePicker) {
          diffFileHandle = await window.showSaveFilePicker({
            suggestedName: 'difficulty_overrides.json',
            types: [{ description: 'JSON Files', accept: { 'application/json': ['.json'] } }],
          });
        }
        await writeOverridesToHandle(diffFileHandle);
        updateSaveDiffsButton(true);
        showSaveToast('Saved to disk ✓');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    const blob = new Blob([buildOverridesPayload()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'difficulty_overrides.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    updateSaveDiffsButton(true);
    showSaveToast('Downloaded difficulty_overrides.json ✓');
  }

  function cycleQuestionDifficulty(badgeEl) {
    const qid = badgeEl.getAttribute('data-qid');
    const origDiff = (qid && ORIG_DIFF_BY_QID[qid]) || badgeEl.getAttribute('data-orig-diff') || 'medium';
    if (!qid) return;
    const curDiff = badgeEl.classList.contains('diff-easy')
      ? 'easy'
      : badgeEl.classList.contains('diff-hard')
        ? 'hard'
        : 'medium';
    const nextDiff = DIFF_ORDER[(DIFF_ORDER.indexOf(curDiff) + 1) % DIFF_ORDER.length];
    if (nextDiff === origDiff) delete diffOverrides[qid];
    else diffOverrides[qid] = nextDiff;
    applyDifficultyToDom(qid, nextDiff);
    persistOverridesToLocalStorage();
    if (diffFileHandle) {
      writeOverridesToHandle(diffFileHandle).then(() => {
        updateSaveDiffsButton(true);
        showSaveToast('Saved to disk ✓');
      }).catch(() => updateSaveDiffsButton(false));
    } else {
      updateSaveDiffsButton(false);
    }
  }

  function restoreSavedDifficultyOverrides() {
    try {
      const raw = localStorage.getItem(DIFF_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const map = parsed && parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : parsed;
      if (!map || typeof map !== 'object') return;
      let migratedDiff = false;
      Object.entries(map).forEach(([rawQid, d]) => {
        if (DIFF_ORDER.includes(d)) {
          const qid = resolveCanonicalQid(rawQid);
          if (qid && qid !== rawQid) migratedDiff = true;
          const qIdx = qid ? Q_IDX_BY_ID[qid] : undefined;
          if (qIdx !== undefined) {
            const orig = ORIG_DIFF_BY_QID[qid];
            if (orig !== d) diffOverrides[qid] = d;
            applyDifficultyToDom(qid, d);
          }
        }
      });
      if (migratedDiff) persistOverridesToLocalStorage();
      updateSaveDiffsButton(false);
    } catch {}
  }

  function applyPickVisuals(slideEl, pick) {
    if (!slideEl) return;
    slideEl.querySelectorAll('.is-user-picked').forEach((el) => el.classList.remove('is-user-picked'));
    const callHint = slideEl.querySelector('[data-call-discard-hint]');
    if (callHint) {
      callHint.classList.remove('is-visible', 'is-complete');
      callHint.textContent = '';
    }
    if (!pick) return;
    const isCallAct = pick.action === 'Chi' || pick.action === 'Pon';
    if (pick.slot) {
      const escSlot = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.slot) : pick.slot.replace(/"/g, '\\"');
      const col = slideEl.querySelector('.hero-tile-col[data-pick-slot="' + escSlot + '"]');
      if (col) col.classList.add('is-user-picked');
    } else if (isCallAct && pick.discardTile) {
      const escDisc = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.discardTile) : pick.discardTile.replace(/"/g, '\\"');
      const col = slideEl.querySelector('.hero-tile-col[data-pick-tile="' + escDisc + '"]');
      if (col) col.classList.add('is-user-picked');
    } else if (pick.tile && !pick.isPopup) {
      const escTile = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.tile) : pick.tile.replace(/"/g, '\\"');
      const col = slideEl.querySelector('.hero-tile-col[data-pick-tile="' + escTile + '"]');
      if (col) col.classList.add('is-user-picked');
    }
    if (pick.optId) {
      const escId = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.optId) : pick.optId.replace(/"/g, '\\"');
      slideEl.querySelectorAll('.opt-card[data-pick-opt-id="' + escId + '"], .mjs-btn[data-pick-opt-id="' + escId + '"]').forEach((el) => el.classList.add('is-user-picked'));
    }
    if (pick.isPopup && pick.action) {
      const escAct = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.action) : pick.action.replace(/"/g, '\\"');
      const btn = slideEl.querySelector('.mjs-btn[data-pick-action="' + escAct + '"]');
      if (btn) btn.classList.add('is-user-picked');
    } else if (!pick.optId && pick.tile) {
      const escTile = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pick.tile) : pick.tile.replace(/"/g, '\\"');
      slideEl.querySelectorAll('.opt-card[data-pick-tile="' + escTile + '"]').forEach((el) => el.classList.add('is-user-picked'));
    }
    if (callHint && isCallAct) {
      callHint.classList.add('is-visible');
      if (pick.discardTile) {
        callHint.classList.add('is-complete');
        callHint.textContent = 'Selected: ' + pick.label;
      } else {
        callHint.textContent = 'Now click a tile in your hand to discard after ' + pick.action.toUpperCase();
      }
    }
  }

  function syncRevealPickBanner(slideEl) {
    if (!slideEl) return;
    const banner = slideEl.querySelector('[data-user-pick-banner]');
    const card = slideEl.querySelector('.verdict-card');
    if (!banner || !card) return;
    const wNum = slideEl.getAttribute('data-wwyd-num');
    banner.classList.remove('is-visible', 'is-match', 'is-suit-hit', 'is-miss');
    banner.textContent = '';

    if (card.getAttribute('data-gw-mode') === '1') {
      const gw = wNum ? userWaitGuesses[wNum] : null;
      if (!gw || (gw.suits.length === 0 && gw.tiles.length === 0)) return;
      const actWaits = (card.getAttribute('data-gw-waits') || '').split(',').filter(Boolean);
      const actSuits = (card.getAttribute('data-gw-suits') || '').split(',').filter(Boolean);
      const actSet = new Set(actWaits);
      const hitTiles = gw.tiles.filter((t) => actSet.has(t));
      const exactAll = gw.tiles.length > 0 && hitTiles.length === actWaits.length && gw.tiles.length === actWaits.length;
      const suitOverlap = gw.suits.some((sk) => actSuits.includes(sk));
      const actualLabel = actWaits.map(gwFmtTile).join(', ');
      const guessedSuitsLabel = gw.suits.map((sk) => GW_SUIT_NAMES[sk] || sk).join(' + ');
      if (exactAll) {
        banner.classList.add('is-visible', 'is-match');
        banner.textContent = 'EXACT WAIT READ · Your guess: ' + gw.tiles.map(gwFmtTile).join(', ');
      } else if (hitTiles.length > 0) {
        banner.classList.add('is-visible', 'is-match');
        banner.textContent = 'PARTIAL TILE HIT (' + hitTiles.length + '/' + actWaits.length + ') · Your guess: ' + gw.tiles.map(gwFmtTile).join(', ') + ' · Actual: ' + actualLabel;
      } else if (suitOverlap) {
        banner.classList.add('is-visible', 'is-suit-hit');
        const gDesc = gw.tiles.length ? (guessedSuitsLabel + ' (' + gw.tiles.map(gwFmtTile).join(', ') + ')') : guessedSuitsLabel;
        banner.textContent = 'SUIT READ HIT · Your read: ' + gDesc + ' · Actual: ' + actualLabel;
      } else {
        banner.classList.add('is-visible', 'is-miss');
        const gDesc = gw.tiles.length ? (guessedSuitsLabel + ' (' + gw.tiles.map(gwFmtTile).join(', ') + ')') : guessedSuitsLabel;
        banner.textContent = 'MISSED READ · Your read: ' + gDesc + ' · Actual: ' + actualLabel;
      }
      return;
    }

    const pick = wNum ? userPicks[wNum] : null;
    if (!pick) return;
    const recTile = card.getAttribute('data-rec-tile') || '';
    const recDiscard = card.getAttribute('data-rec-discard') || '';
    const recAct = card.getAttribute('data-rec-action') || 'Dahai';
    const recOptId = card.getAttribute('data-rec-opt-id') || '';
    const fmtIdx = (c) => (TILE_META[c] && TILE_META[c].idx) ? TILE_META[c].idx : c;
    if ((recAct === 'Chi' || recAct === 'Pon') && recDiscard) {
      if (pick.action === recAct) {
        if (pick.discardTile === recDiscard) {
          banner.classList.add('is-visible', 'is-match');
          banner.textContent = 'YOUR PICK: ' + pick.label + ' ✓ MATCH!';
        } else if (pick.discardTile) {
          banner.classList.add('is-visible', 'is-suit-hit');
          banner.textContent = 'RIGHT CALL · Your pick: ' + pick.label + ' · Best discard: ' + fmtIdx(recDiscard);
        } else {
          banner.classList.add('is-visible', 'is-suit-hit');
          banner.textContent = 'RIGHT CALL (' + pick.label + ', no discard picked) · Best discard: ' + fmtIdx(recDiscard);
        }
      } else {
        banner.classList.add('is-visible', 'is-miss');
        banner.textContent = 'YOUR PICK: ' + pick.label;
      }
      return;
    }
    let isMatch = false;
    if (pick.optId && recOptId) {
      isMatch = pick.optId === recOptId;
    } else if (pick.isPopup) {
      isMatch = pick.action === recAct && (!pick.tile || pick.tile === recTile);
    } else {
      isMatch = pick.tile === recTile && recAct !== 'Ankan' && recAct !== 'Chi' && recAct !== 'Pon';
    }
    banner.classList.add('is-visible', isMatch ? 'is-match' : 'is-miss');
    banner.textContent = isMatch ? ('YOUR PICK: ' + pick.label + ' ✓ MATCH!') : ('YOUR PICK: ' + pick.label);
  }

  function handleUserPick(slideEl, nextPick) {
    if (!slideEl) return;
    const wNum = slideEl.getAttribute('data-wwyd-num');
    if (!wNum) return;
    const prev = userPicks[wNum];
    const isSame = prev &&
      prev.slot === nextPick.slot &&
      prev.optId === nextPick.optId &&
      prev.action === nextPick.action &&
      prev.tile === nextPick.tile &&
      (prev.discardTile || '') === (nextPick.discardTile || '') &&
      Boolean(prev.isPopup) === Boolean(nextPick.isPopup);
    if (isSame) {
      delete userPicks[wNum];
      applyPickVisuals(slideEl, null);
    } else {
      userPicks[wNum] = nextPick;
      applyPickVisuals(slideEl, nextPick);
    }
    persistSavedAnswers();
  }

  function applyTileIdx(visible) {
    tileIdxVisible = Boolean(visible);
    document.body.classList.toggle('hide-tile-idx', !tileIdxVisible);
    if (btnTileIdx) {
      btnTileIdx.classList.toggle('active', tileIdxVisible);
      btnTileIdx.textContent = tileIdxVisible ? 'Tile #s: On [T]' : 'Tile #s: Off [T]';
    }
    if (mTileIdx) {
      mTileIdx.classList.toggle('active', tileIdxVisible);
      mTileIdx.setAttribute('aria-pressed', tileIdxVisible ? 'true' : 'false');
    }
  }

  function toggleTileIdx() {
    applyTileIdx(!tileIdxVisible);
  }

  function clearSameTileHover() {
    if (!activeHoverKey) return;
    document.querySelectorAll('.is-same-tile-hover').forEach((el) => el.classList.remove('is-same-tile-hover'));
    activeHoverKey = null;
  }

  function applySameTileHover(key) {
    if (!key) { clearSameTileHover(); return; }
    if (activeHoverKey === key) return;
    clearSameTileHover();
    const activeSlide = slides[current];
    if (!activeSlide) return;
    activeHoverKey = key;
    const escKey = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(key) : key.replace(/"/g, '\\"');
    activeSlide.querySelectorAll('[data-tile-key="' + escKey + '"]').forEach((el) => {
      el.classList.add('is-same-tile-hover');
    });
  }

  function parseGuideVal(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).toLowerCase().trim();
    if (s === 'off' || s === '0' || s === 'false') return 0;
    if (s === 'half' || s === '1') return 1;
    if (s === 'on' || s === '2' || s === 'true') return 2;
    return null;
  }

  function isMobileViewport() {
    return window.innerWidth <= 900;
  }

  function fitActiveBoardMobile() {
    const activeSlide = slides[current];
    if (!activeSlide) return;
    const boards = activeSlide.querySelectorAll('.board-stage');
    if (!isMobileViewport()) {
      boards.forEach((b) => {
        b.style.transform = '';
        b.style.transformOrigin = '';
        if (b.parentElement) b.parentElement.style.height = '';
      });
      return;
    }
    boards.forEach((b) => {
      const wrap = b.parentElement;
      if (!wrap) return;
      const natW = parseFloat(b.style.width) || 1300;
      const natH = parseFloat(b.style.height) || 1018;
      const availW = wrap.clientWidth || (window.innerWidth - 16);
      const scale = Math.min(1, availW / natW);
      b.style.transformOrigin = 'top left';
      b.style.transform = 'scale(' + scale + ')';
      wrap.style.height = Math.ceil(natH * scale) + 'px';
    });
  }

  function fitStage() {
    if (isMobileViewport()) {
      stage.style.transform = 'none';
      fitActiveBoardMobile();
      return;
    }
    document.querySelectorAll('.board-stage').forEach((b) => {
      if (b.style.transform) {
        b.style.transform = '';
        b.style.transformOrigin = '';
        if (b.parentElement) b.parentElement.style.height = '';
      }
    });
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = 'scale(' + scale + ')';
  }

  function syncHash() {
    if (captureMode) return;
    const g = GUIDE_LEVELS[guideIdx];
    const curSlide = slides[current];
    const qid = curSlide ? curSlide.getAttribute('data-qid') : '';
    const role = curSlide ? curSlide.getAttribute('data-slide-role') : '';
    let h;
    if (qid && (role === 'question' || role === 'reveal' || role === 'data')) {
      const viewPart = role === 'question' ? '' : ('&view=' + role);
      h = '#q=' + encodeURIComponent(qid) + viewPart + (guideIdx > 0 ? '&guide=' + g : '');
    } else {
      h = '#slide=' + (current + 1) + (guideIdx > 0 ? '&guide=' + g : '');
    }
    try { history.replaceState(null, '', h); } catch {}
  }

  function applyGuide(idx, skipHash) {
    guideIdx = ((idx % 3) + 3) % 3;
    document.body.classList.remove('guide-off', 'guide-half', 'guide-on');
    document.body.classList.add('guide-' + GUIDE_LEVELS[guideIdx]);
    btnHint.classList.remove('active-half', 'active-on');
    if (guideIdx === 1) btnHint.classList.add('active-half');
    else if (guideIdx === 2) btnHint.classList.add('active-on');
    btnHint.textContent = GUIDE_LABELS[guideIdx];
    if (mGuide) {
      mGuide.classList.remove('active-half', 'active-on');
      if (guideIdx === 1) mGuide.classList.add('active-half');
      else if (guideIdx === 2) mGuide.classList.add('active-on');
      mGuide.textContent = MOBILE_GUIDE_LABELS[guideIdx];
    }
    if (!skipHash) syncHash();
  }

  function cycleGuide() {
    applyGuide((guideIdx + 1) % 3);
  }

  function isAllRevealOpen(slideEl) {
    if (!slideEl) return false;
    const cards = Array.from(slideEl.querySelectorAll('[data-cue-card]'));
    const handsEl = slideEl.querySelector('[data-reveal-hands]');
    const cuesOpen = cards.length > 0 && cards.every((c) => c.classList.contains('is-revealed'));
    const handsOpen = !handsEl || handsEl.classList.contains('is-revealed');
    return cuesOpen && handsOpen;
  }

  function updateCueToggleAllLabel(slideEl) {
    if (!slideEl) return;
    const btn = slideEl.querySelector('[data-cue-toggle-all]');
    if (!btn) return;
    btn.textContent = isAllRevealOpen(slideEl) ? 'Hide All' : 'Reveal All';
  }

  function setRevealHandsState(slideEl, revealed) {
    if (!slideEl) return;
    const handsEl = slideEl.querySelector('[data-reveal-hands]');
    if (!handsEl) return;
    handsEl.classList.toggle('is-spoiler', !revealed);
    handsEl.classList.toggle('is-revealed', revealed);
    handsEl.setAttribute('aria-expanded', revealed ? 'true' : 'false');
    updateCueToggleAllLabel(slideEl);
  }

  function toggleRevealHands(slideEl) {
    if (!slideEl) return;
    const handsEl = slideEl.querySelector('[data-reveal-hands]');
    if (!handsEl) return;
    setRevealHandsState(slideEl, !handsEl.classList.contains('is-revealed'));
  }

  function setSlideCueState(slideEl, pin, revealed) {
    if (!slideEl) return;
    const pStr = String(pin);
    const escPin = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pStr) : pStr.replace(/"/g, '\\"');
    slideEl.querySelectorAll('[data-cue-card="' + escPin + '"]').forEach((card) => {
      card.classList.toggle('is-spoiler', !revealed);
      card.classList.toggle('is-revealed', revealed);
      card.setAttribute('aria-expanded', revealed ? 'true' : 'false');
    });
    slideEl.querySelectorAll('[data-cue-pin="' + escPin + '"]').forEach((el) => {
      el.classList.toggle('cue-revealed', revealed);
    });
    updateCueToggleAllLabel(slideEl);
  }

  function resetSlideCues(slideEl, mode) {
    if (!slideEl) return;
    const cards = Array.from(slideEl.querySelectorAll('[data-cue-card]'));
    const hasHands = Boolean(slideEl.querySelector('[data-reveal-hands]'));
    if (!cards.length && !hasHands) return;
    const m = String(mode || 'none').toLowerCase().trim();
    if (m === 'all') {
      cards.forEach((c) => setSlideCueState(slideEl, c.getAttribute('data-cue-card'), true));
      setRevealHandsState(slideEl, true);
      return;
    }
    if (m === 'none' || m === '0' || m === 'false') {
      cards.forEach((c) => setSlideCueState(slideEl, c.getAttribute('data-cue-card'), false));
      setRevealHandsState(slideEl, false);
      return;
    }
    const wanted = new Set(m.split(',').map((s) => s.trim()).filter(Boolean));
    cards.forEach((c) => {
      const p = c.getAttribute('data-cue-card');
      setSlideCueState(slideEl, p, wanted.has(p));
    });
    setRevealHandsState(slideEl, wanted.has('hands') || wanted.has('4') || wanted.has('o'));
  }

  function toggleCuePin(slideEl, pin) {
    if (!slideEl) return;
    const pStr = String(pin);
    const escPin = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(pStr) : pStr.replace(/"/g, '\\"');
    const card = slideEl.querySelector('[data-cue-card="' + escPin + '"]');
    if (!card) return;
    const nowRevealed = !card.classList.contains('is-revealed');
    setSlideCueState(slideEl, pStr, nowRevealed);
  }

  const firstQuestionIdx = slides.findIndex((el) => el.getAttribute('data-slide-role') === 'question');
  const firstClosingIdx = slides.findIndex((el) => el.getAttribute('data-slide-role') === 'closing');

  function goPrev() {
    if (current <= 0) return;
    const curRole = slides[current] ? slides[current].getAttribute('data-slide-role') : '';
    const prevRole = slides[current - 1] ? slides[current - 1].getAttribute('data-slide-role') : '';
    if ((curRole === 'question' || curRole === 'closing') && prevRole === 'data' && current >= 3) {
      showSlide(current - 3);
      return;
    }
    showSlide(current - 1);
  }

  function goNextQuestion() {
    const el = slides[current];
    if (!el) return;
    const role = el.getAttribute('data-slide-role');
    if (role === 'intro') {
      if (firstQuestionIdx >= 0) showSlide(firstQuestionIdx);
      else showSlide(current + 1);
      return;
    }
    if (role === 'question' || role === 'reveal' || role === 'data') {
      const qAnchor = parseInt(el.getAttribute('data-nav-anchor'), 10);
      const nextIdx = (isNaN(qAnchor) ? current : qAnchor) + 3;
      if (nextIdx < total) showSlide(nextIdx);
      return;
    }
    showSlide(current + 1);
  }

  function goPrevQuestion() {
    const el = slides[current];
    if (!el) return;
    const role = el.getAttribute('data-slide-role');
    if (role === 'question' || role === 'reveal' || role === 'data') {
      const qAnchor = parseInt(el.getAttribute('data-nav-anchor'), 10);
      const base = isNaN(qAnchor) ? current : qAnchor;
      if (firstQuestionIdx >= 0 && base <= firstQuestionIdx) {
        if (firstQuestionIdx > 0) showSlide(firstQuestionIdx - 1);
        return;
      }
      showSlide(Math.max(0, base - 3));
      return;
    }
    if (role === 'closing') {
      if (firstClosingIdx >= 0 && current === firstClosingIdx && current >= 3 && slides[current - 1] && slides[current - 1].getAttribute('data-slide-role') === 'data') {
        showSlide(current - 3);
        return;
      }
      showSlide(current - 1);
      return;
    }
    showSlide(current - 1);
  }

  let activeNavSeq = 0;

  function finishSlideActivation(slideEl, curRole) {
    if (!slideEl) return;
    const cuesToApply = pendingCuesParam !== null ? pendingCuesParam : 'none';
    resetSlideCues(slideEl, cuesToApply);
    if (pendingCuesParam !== null && slideEl.dataset.rendered === '1') {
      pendingCuesParam = null;
    }
    if (curRole === 'question') {
      const wNum = slideEl.getAttribute('data-wwyd-num');
      applyPickVisuals(slideEl, wNum ? userPicks[wNum] : null);
      applyWaitGuessVisuals(slideEl);
    } else if (curRole === 'reveal') {
      syncRevealPickBanner(slideEl);
    }
    hydrateSlideTiles(slideEl);
    notesText.textContent = slideEl.getAttribute('data-notes') || '';
    if (isMobileViewport()) {
      fitActiveBoardMobile();
      window.scrollTo(0, 0);
    }
  }

  function prefetchNeighborSlide(sl) {
    if (!sl) return;
    const nRole = sl.getAttribute('data-slide-role');
    if (nRole === 'question' || nRole === 'reveal' || nRole === 'data') {
      const nw = parseInt(sl.getAttribute('data-wwyd-num'), 10);
      if (!isNaN(nw) && nw >= 1 && nw <= Q_TOTAL) {
        loadQuestionByIdx(nw - 1).then(() => {
          ensureSlideRendered(sl);
          if (nRole === 'question') {
            applyPickVisuals(sl, userPicks[String(nw)] || null);
            applyWaitGuessVisuals(sl);
          } else if (nRole === 'reveal') {
            syncRevealPickBanner(sl);
          }
          hydrateSlideTiles(sl);
        }).catch(() => {});
      }
      return;
    }
    ensureSlideRendered(sl);
    hydrateSlideTiles(sl);
  }

  function showSlide(idx, skipHash) {
    clearSameTileHover();
    const mySeq = ++activeNavSeq;
    const prevWwyd = slides[current] ? (slides[current].getAttribute('data-wwyd-num') || '') : '';
    current = Math.max(0, Math.min(total - 1, idx));
    const curSlide = slides[current];
    const nextWwyd = curSlide ? (curSlide.getAttribute('data-wwyd-num') || '') : '';
    if (nextWwyd !== prevWwyd) {
      applyGuide(0, true);
    }
    const curRole = curSlide ? curSlide.getAttribute('data-slide-role') : '';
    slides.forEach((el, i) => el.classList.toggle('active', i === current));
    gridBtns.forEach((el) => {
      const startAttr = el.getAttribute('data-section-start');
      const endAttr = el.getAttribute('data-section-end');
      if (startAttr !== null && endAttr !== null) {
        const s0 = parseInt(startAttr, 10);
        const s1 = parseInt(endAttr, 10);
        el.classList.toggle('current', current >= s0 && current <= s1);
      } else {
        el.classList.toggle('current', parseInt(el.getAttribute('data-jump-idx'), 10) === current);
      }
    });
    trioCards.forEach((card) => {
      const qIdx = parseInt(card.getAttribute('data-q-slide'), 10);
      card.classList.toggle('has-current', current >= qIdx && current <= qIdx + 2);
    });
    const navAnchor = curSlide.getAttribute('data-nav-anchor');
    jumpSel.value = navAnchor !== null ? navAnchor : String(current);

    const renderedNow = ensureSlideRendered(curSlide);
    if (renderedNow) {
      finishSlideActivation(curSlide, curRole);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => {
          if (current + 1 < total) prefetchNeighborSlide(slides[current + 1]);
          if (current - 1 >= 0) prefetchNeighborSlide(slides[current - 1]);
        });
      }
    } else if (curRole === 'closing') {
      renderLoadingCard(curSlide, 'Loading Cheat Sheet & Provenance...', 'Reading ' + Q_TOTAL + ' question JSON files');
      notesText.textContent = 'Loading closing summary slides...';
      loadAllClosingSlides()
        .then(() => {
          if (activeNavSeq !== mySeq) return;
          ensureSlideRendered(curSlide);
          finishSlideActivation(curSlide, curRole);
        })
        .catch((err) => {
          if (activeNavSeq !== mySeq) return;
          curSlide.innerHTML = '<div class="slide-loading-state"><div class="slide-loading-label">Failed to load closing slides</div><div class="slide-loading-sub">' + esc(err && err.message ? err.message : String(err)) + '</div></div>';
        });
    } else {
      const wNum = parseInt(curSlide.getAttribute('data-wwyd-num'), 10);
      renderLoadingCard(curSlide, 'Loading WWYD #' + String(wNum).padStart(2, '0') + '...', '');
      notesText.textContent = 'Loading WWYD #' + String(wNum).padStart(2, '0') + '...';
      loadQuestionByIdx(wNum - 1)
        .then(() => {
          if (activeNavSeq !== mySeq) return;
          ensureSlideRendered(curSlide);
          finishSlideActivation(curSlide, curRole);
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(() => {
              if (current + 1 < total) prefetchNeighborSlide(slides[current + 1]);
              if (current - 1 >= 0) prefetchNeighborSlide(slides[current - 1]);
            });
          }
        })
        .catch((err) => {
          if (activeNavSeq !== mySeq) return;
          curSlide.innerHTML = '<div class="slide-loading-state"><div class="slide-loading-label">Failed to load WWYD #' + String(wNum).padStart(2, '0') + '</div><div class="slide-loading-sub">' + esc(err && err.message ? err.message : String(err)) + '</div></div>';
        });
    }
    if (!skipHash) syncHash();
  }

  let pendingCuesParam = null;
  let pendingRiskParam = null;
  let pendingGuideParam = null;

  function getActiveSlideRefTab() {
    const t = slides[current] ? slides[current].getAttribute('data-default-ref-tab') : null;
    return t === 'baselines' ? 'baselines' : 'risk';
  }

  function setRefTab(tabName) {
    const resolved = tabName === 'baselines' ? 'baselines' : 'risk';
    rmTabs.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-ref-tab') === resolved));
    rmPanels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-ref-panel') === resolved));
  }

  function openRiskModal(tabName) {
    if (!riskModal) return;
    if (gridModal.classList.contains('open')) gridModal.classList.remove('open');
    setRefTab(tabName || getActiveSlideRefTab());
    riskModal.classList.add('open');
  }

  function applyParams(params) {
    if (!params) return;
    if (params.has('capture')) {
      captureMode = true;
      document.body.classList.add('capture-mode');
    }
    if (params.has('clean')) document.body.classList.add('clean-mode');
    if (params.has('grid')) gridModal.classList.add('open');
    if (params.has('risk')) pendingRiskParam = params.get('risk') || '1';
    if (params.has('cues')) pendingCuesParam = params.get('cues');
    if (params.has('labels') || params.has('nums')) {
      const lv = String(params.get('labels') ?? params.get('nums') ?? '').toLowerCase().trim();
      applyTileIdx(!(lv === 'off' || lv === '0' || lv === 'false'));
    }
    if (params.has('guide')) {
      const g = parseGuideVal(params.get('guide'));
      if (g !== null) pendingGuideParam = g;
    } else if (params.has('hint')) {
      const hv = params.get('hint');
      pendingGuideParam = (hv === '1' || hv === 'true') ? 2 : 0;
    }
    if (params.has('q')) {
      const qid = resolveCanonicalQid(params.get('q'));
      if (qid !== null) {
        const qIdx = Q_IDX_BY_ID[qid];
        const v = String(params.get('view') || 'question').toLowerCase().trim();
        const offset = v === 'reveal' ? 1 : (v === 'data' || v === 'chart' ? 2 : 0);
        showSlide(INTRO_COUNT + qIdx * 3 + offset, true);
      }
    } else if (params.has('slide')) {
      const n = parseInt(params.get('slide'), 10);
      if (!isNaN(n)) showSlide(n - 1, true);
    }
  }

  function parseUrlState() {
    pendingCuesParam = null;
    pendingRiskParam = null;
    pendingGuideParam = null;
    if (location.search) applyParams(new URLSearchParams(location.search.replace(/^\?/, '')));
    if (location.hash) applyParams(new URLSearchParams(location.hash.replace(/^#/, '')));
    if (pendingGuideParam !== null) {
      applyGuide(pendingGuideParam, true);
    }
    if (pendingCuesParam !== null && slides[current]) {
      resetSlideCues(slides[current], pendingCuesParam);
    }
    if (pendingRiskParam !== null && riskModal) {
      const rv = String(pendingRiskParam).toLowerCase().trim();
      openRiskModal(rv === 'baselines' ? 'baselines' : (rv === 'risk' ? 'risk' : getActiveSlideRefTab()));
    }
  }

  document.getElementById('btn-prev').addEventListener('click', goPrev);
  document.getElementById('btn-next').addEventListener('click', () => showSlide(current + 1));
  const mPrev = document.getElementById('m-prev');
  const mNext = document.getElementById('m-next');
  const mGrid = document.getElementById('m-grid');
  const mNotes = document.getElementById('m-notes');
  if (mPrev) mPrev.addEventListener('click', goPrev);
  if (mNext) mNext.addEventListener('click', () => showSlide(current + 1));
  if (mGuide) mGuide.addEventListener('click', cycleGuide);
  if (mGrid) mGrid.addEventListener('click', () => { if (riskModal) riskModal.classList.remove('open'); gridModal.classList.toggle('open'); });
  if (mNotes) mNotes.addEventListener('click', () => notesDrawer.classList.toggle('open'));
  btnHint.addEventListener('click', cycleGuide);
  if (btnTileIdx) btnTileIdx.addEventListener('click', toggleTileIdx);
  if (mTileIdx) mTileIdx.addEventListener('click', toggleTileIdx);
  if (btnSaveDiffs) btnSaveDiffs.addEventListener('click', () => saveOverridesToDisk(true));
  btnNotes.addEventListener('click', () => notesDrawer.classList.toggle('open'));
  btnClean.addEventListener('click', () => { document.body.classList.toggle('clean-mode'); btnClean.blur(); });
  function toggleRiskModal() {
    if (!riskModal) return;
    if (riskModal.classList.contains('open')) {
      riskModal.classList.remove('open');
      return;
    }
    openRiskModal(getActiveSlideRefTab());
  }
  rmTabs.forEach((btn) => {
    btn.addEventListener('click', () => setRefTab(btn.getAttribute('data-ref-tab')));
  });
  if (btnRisk) btnRisk.addEventListener('click', toggleRiskModal);
  if (mRisk) mRisk.addEventListener('click', toggleRiskModal);
  if (gmOpenRisk) gmOpenRisk.addEventListener('click', () => openRiskModal(getActiveSlideRefTab()));
  if (rmClose) rmClose.addEventListener('click', () => { if (riskModal) riskModal.classList.remove('open'); });
  if (riskModal) {
    riskModal.addEventListener('click', (e) => {
      if (e.target === riskModal) riskModal.classList.remove('open');
    });
  }
  document.getElementById('btn-grid').addEventListener('click', () => {
    if (riskModal) riskModal.classList.remove('open');
    gridModal.classList.toggle('open');
    if (gridModal.classList.contains('open') && gmJumpInput) { gmJumpInput.value = ''; gmJumpInput.focus(); }
  });
  document.getElementById('gm-close').addEventListener('click', () => gridModal.classList.remove('open'));
  jumpSel.addEventListener('change', (e) => { showSlide(parseInt(e.target.value, 10)); jumpSel.blur(); });
  gridBtns.forEach((el) => {
    el.addEventListener('click', () => {
      showSlide(parseInt(el.getAttribute('data-jump-idx'), 10));
      gridModal.classList.remove('open');
    });
  });
  if (gmJumpForm && gmJumpInput) {
    gmJumpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawVal = String(gmJumpInput.value || '').trim();
      if (!rawVal) return;
      const byId = resolveCanonicalQid(rawVal);
      if (byId !== null) {
        const qIdx = Q_IDX_BY_ID[byId];
        showSlide(INTRO_COUNT + qIdx * 3);
        gridModal.classList.remove('open');
        return;
      }
      if (/^\d+$/.test(rawVal)) {
        const qNum = parseInt(rawVal, 10);
        const targetCard = trioCards.find((c) => parseInt(c.getAttribute('data-q-num'), 10) === qNum);
        if (targetCard) {
          showSlide(parseInt(targetCard.getAttribute('data-q-slide'), 10));
          gridModal.classList.remove('open');
        }
      }
    });
  }
  gmFilterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-gm-filter');
      gmFilterTabs.forEach((t) => t.classList.toggle('active', t === tab));
      applyGridFilter(mode);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && riskModal && riskModal.classList.contains('open')) {
      riskModal.classList.remove('open');
      return;
    }
    if (e.key === 'Escape' && gridModal.classList.contains('open')) {
      gridModal.classList.remove('open');
      return;
    }
    if (e.target && e.target.tagName === 'INPUT') return;
    if (e.target && e.target.tagName === 'SELECT') {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        e.target.blur();
      } else {
        return;
      }
    }
    const focusedCue = e.target && e.target.closest ? e.target.closest('[data-cue-card]') : null;
    if (focusedCue && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      toggleCuePin(slides[current], focusedCue.getAttribute('data-cue-card'));
      return;
    }
    const focusedHands = e.target && e.target.closest ? e.target.closest('[data-reveal-hands]') : null;
    if (focusedHands && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      toggleRevealHands(slides[current]);
      return;
    }
    if (!gridModal.classList.contains('open') && (!riskModal || !riskModal.classList.contains('open'))) {
      if ((e.key === '1' || e.key === '2' || e.key === '3') && slides[current] && slides[current].querySelector('[data-cue-card="' + e.key + '"]')) {
        e.preventDefault();
        toggleCuePin(slides[current], e.key);
        return;
      }
      if ((e.key === '4' || e.key === 'o' || e.key === 'O') && slides[current] && slides[current].querySelector('[data-reveal-hands]')) {
        e.preventDefault();
        toggleRevealHands(slides[current]);
        return;
      }
    }
    const modalOpen = gridModal.classList.contains('open') || (riskModal && riskModal.classList.contains('open')) || notesDrawer.classList.contains('open');
    if (!modalOpen) {
      if (e.key === 'ArrowDown') { e.preventDefault(); goNextQuestion(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); goPrevQuestion(); return; }
    }
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); showSlide(current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goPrev(); }
    else if (e.key === 'Home') { e.preventDefault(); showSlide(0); }
    else if (e.key === 'End') { e.preventDefault(); showSlide(total - 1); }
    else if (e.key === 'h' || e.key === 'H') { cycleGuide(); }
    else if (e.key === 't' || e.key === 'T') { toggleTileIdx(); }
    else if (e.key === 'r' || e.key === 'R') { toggleRiskModal(); }
    else if (e.key === 'c' || e.key === 'C') { document.body.classList.toggle('clean-mode'); }
    else if (e.key === 'n' || e.key === 'N') { notesDrawer.classList.toggle('open'); }
    else if (e.key === 'g' || e.key === 'G') { if (riskModal) riskModal.classList.remove('open'); gridModal.classList.toggle('open'); }
    else if (e.key === 'Escape') { if (riskModal) riskModal.classList.remove('open'); gridModal.classList.remove('open'); notesDrawer.classList.remove('open'); document.body.classList.remove('clean-mode'); }
    else if (e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  stage.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const tile = e.target && e.target.closest ? e.target.closest('[data-tile-key]') : null;
    if (!tile || !slides[current] || !slides[current].contains(tile)) { clearSameTileHover(); return; }
    applySameTileHover(tile.getAttribute('data-tile-key'));
  });
  stage.addEventListener('pointerout', (e) => {
    if (e.pointerType === 'touch') return;
    const fromTile = e.target && e.target.closest ? e.target.closest('[data-tile-key]') : null;
    if (!fromTile) return;
    const toTile = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tile-key]') : null;
    if (toTile && slides[current] && slides[current].contains(toTile)) {
      applySameTileHover(toTile.getAttribute('data-tile-key'));
    } else {
      clearSameTileHover();
    }
  });
  stage.addEventListener('click', (e) => {
    const cycleGuideBtn = e.target && e.target.closest ? e.target.closest('[data-cycle-guide]') : null;
    if (cycleGuideBtn && slides[current] && slides[current].contains(cycleGuideBtn)) {
      cycleGuide();
      return;
    }
    const diffBtn = e.target && e.target.closest ? e.target.closest('.diff-badge[data-qid]') : null;
    if (diffBtn && slides[current] && slides[current].contains(diffBtn)) {
      cycleQuestionDifficulty(diffBtn);
      return;
    }
    const refBtn = e.target && e.target.closest ? e.target.closest('[data-open-ref-tab]') : null;
    if (refBtn && slides[current] && slides[current].contains(refBtn)) {
      openRiskModal(refBtn.getAttribute('data-open-ref-tab'));
      return;
    }
    const revealBtn = e.target && e.target.closest ? e.target.closest('[data-reveal-answer]') : null;
    if (revealBtn && slides[current] && slides[current].contains(revealBtn)) {
      showSlide(current + 1);
      return;
    }
    const goDataBtn = e.target && e.target.closest ? e.target.closest('[data-go-data]') : null;
    if (goDataBtn && slides[current] && slides[current].contains(goDataBtn)) {
      showSlide(current + 1);
      return;
    }
    const goNextQBtn = e.target && e.target.closest ? e.target.closest('[data-go-next-q]') : null;
    if (goNextQBtn && slides[current] && slides[current].contains(goNextQBtn)) {
      const role = slides[current].getAttribute('data-slide-role');
      showSlide(role === 'reveal' ? current + 2 : current + 1);
      return;
    }
    const toggleAllBtn = e.target && e.target.closest ? e.target.closest('[data-cue-toggle-all]') : null;
    if (toggleAllBtn && slides[current] && slides[current].contains(toggleAllBtn)) {
      resetSlideCues(slides[current], isAllRevealOpen(slides[current]) ? 'none' : 'all');
      return;
    }
    const clearSavedBtn = e.target && e.target.closest ? e.target.closest('[data-clear-saved-answers]') : null;
    if (clearSavedBtn && slides[current] && slides[current].contains(clearSavedBtn)) {
      clearAllSavedAnswers();
      return;
    }
    const cueCard = e.target && e.target.closest ? e.target.closest('[data-cue-card]') : null;
    if (cueCard && slides[current] && slides[current].contains(cueCard)) {
      toggleCuePin(slides[current], cueCard.getAttribute('data-cue-card'));
      return;
    }
    if (slides[current] && slides[current].getAttribute('data-slide-role') === 'question') {
      const gwClear = e.target && e.target.closest ? e.target.closest('[data-gw-clear]') : null;
      if (gwClear && slides[current].contains(gwClear)) {
        const wNum = slides[current].getAttribute('data-wwyd-num');
        if (wNum) {
          const st = gwGetOrInit(wNum);
          st.suits = [];
          st.tiles = [];
          applyWaitGuessVisuals(slides[current]);
          persistSavedAnswers();
        }
        return;
      }
      const gwSuitBtn = e.target && e.target.closest ? e.target.closest('[data-gw-suit]') : null;
      if (gwSuitBtn && slides[current].contains(gwSuitBtn)) {
        const wNum = slides[current].getAttribute('data-wwyd-num');
        const sk = gwSuitBtn.getAttribute('data-gw-suit');
        if (wNum && sk) {
          const st = gwGetOrInit(wNum);
          const alreadySel = st.suits.includes(sk);
          if (alreadySel && st.activeSuit === sk) {
            st.suits = st.suits.filter((x) => x !== sk);
            st.tiles = st.tiles.filter((t) => {
              const s = t.endsWith('m') ? 'm' : t.endsWith('p') ? 'p' : t.endsWith('s') ? 's' : 'z';
              return s !== sk;
            });
          } else {
            if (!alreadySel) {
              if (st.suits.length >= 2) {
                const dropped = st.suits.shift();
                st.tiles = st.tiles.filter((t) => {
                  const s = t.endsWith('m') ? 'm' : t.endsWith('p') ? 'p' : t.endsWith('s') ? 's' : 'z';
                  return s !== dropped;
                });
              }
              st.suits.push(sk);
            }
            st.activeSuit = sk;
          }
          applyWaitGuessVisuals(slides[current]);
          persistSavedAnswers();
        }
        return;
      }
      const gwTileBtn = e.target && e.target.closest ? e.target.closest('[data-gw-tile]') : null;
      if (gwTileBtn && slides[current].contains(gwTileBtn)) {
        const wNum = slides[current].getAttribute('data-wwyd-num');
        const tk = gwTileBtn.getAttribute('data-gw-tile');
        const sk = gwTileBtn.getAttribute('data-gw-tile-suit');
        if (wNum && tk && sk) {
          const st = gwGetOrInit(wNum);
          if (st.tiles.includes(tk)) {
            st.tiles = st.tiles.filter((x) => x !== tk);
          } else {
            if (st.tiles.length >= 3) st.tiles.shift();
            st.tiles.push(tk);
            if (!st.suits.includes(sk)) {
              if (st.suits.length >= 2) st.suits.shift();
              st.suits.push(sk);
            }
          }
          st.activeSuit = sk;
          applyWaitGuessVisuals(slides[current]);
          persistSavedAnswers();
        }
        return;
      }
      const optEl = e.target && e.target.closest ? e.target.closest('.opt-card[data-pick-opt-id]') : null;
      if (optEl && slides[current].contains(optEl)) {
        const oid = optEl.getAttribute('data-pick-opt-id');
        const otile = optEl.getAttribute('data-pick-tile') || '';
        const odisc = optEl.getAttribute('data-pick-discard') || '';
        const oact = optEl.getAttribute('data-pick-action') || 'Dahai';
        const olabel = optEl.getAttribute('data-pick-label') || oid;
        const isPop = oact === 'Chi' || oact === 'Pon' || oact === 'Pass' || oact === 'Ankan'
          || Boolean(slides[current].querySelector('.mjs-btn[data-pick-opt-id="' + oid + '"]'));
        handleUserPick(slides[current], { optId: oid, tile: otile, discardTile: odisc, action: oact, label: olabel, slot: '', isPopup: isPop });
        return;
      }
      const popEl = e.target && e.target.closest ? e.target.closest('.mjs-btn[data-pick-popup]') : null;
      if (popEl && slides[current].contains(popEl)) {
        const pAct = popEl.getAttribute('data-pick-action') || 'Pass';
        const pTile = popEl.getAttribute('data-pick-tile') || '';
        const pLabel = popEl.getAttribute('data-pick-label') || 'Action';
        const pOptId = popEl.getAttribute('data-pick-opt-id') || '';
        const wNum = slides[current].getAttribute('data-wwyd-num');
        const prev = wNum ? userPicks[wNum] : null;
        if (pAct === 'Chi' || pAct === 'Pon') {
          if (prev && prev.action === pAct) {
            delete userPicks[wNum];
            applyPickVisuals(slides[current], null);
            persistSavedAnswers();
            return;
          }
          userPicks[wNum] = {
            optId: '',
            tile: pTile,
            discardTile: '',
            action: pAct,
            label: pLabel,
            slot: '',
            isPopup: true,
          };
          applyPickVisuals(slides[current], userPicks[wNum]);
          persistSavedAnswers();
          return;
        }
        handleUserPick(slides[current], {
          optId: pOptId,
          tile: pTile,
          discardTile: '',
          action: pAct,
          label: pLabel,
          slot: '',
          isPopup: true,
        });
        return;
      }
      const handCol = e.target && e.target.closest ? e.target.closest('.hero-tile-col[data-pick-tile]') : null;
      if (handCol && slides[current].contains(handCol)) {
        const htile = handCol.getAttribute('data-pick-tile') || '';
        const hslot = handCol.getAttribute('data-pick-slot') || '';
        const hlabel = handCol.getAttribute('data-pick-label') || htile;
        const boardStage = slides[current].querySelector('.board-stage[data-call-offer="1"]');
        if (boardStage) {
          const wNum = slides[current].getAttribute('data-wwyd-num');
          const prev = wNum ? userPicks[wNum] : null;
          const availActs = (boardStage.getAttribute('data-call-actions') || '').split(',').filter(Boolean);
          const offTile = boardStage.getAttribute('data-offered-tile') || '';
          const callAct = (prev && (prev.action === 'Chi' || prev.action === 'Pon'))
            ? prev.action
            : (availActs[0] || 'Pon');
          const callTile = (prev && (prev.action === 'Chi' || prev.action === 'Pon') && prev.tile)
            ? prev.tile
            : offTile;
          const callTileIdx = (TILE_META[callTile] && TILE_META[callTile].idx) ? TILE_META[callTile].idx : callTile;
          const escAct = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(callAct) : callAct;
          const escDisc = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(htile) : htile;
          const matchOpt = slides[current].querySelector('.opt-card[data-pick-action="' + escAct + '"][data-pick-discard="' + escDisc + '"]');
          handleUserPick(slides[current], {
            optId: matchOpt ? (matchOpt.getAttribute('data-pick-opt-id') || '') : '',
            tile: callTile,
            discardTile: htile,
            action: callAct,
            label: callAct + ' ' + callTileIdx + ', Discard ' + hlabel,
            slot: hslot,
            isPopup: true,
          });
          return;
        }
        const matchOpts = Array.from(slides[current].querySelectorAll('.opt-card[data-pick-tile="' + htile + '"]'));
        const singleOpt = matchOpts.length === 1 ? matchOpts[0] : null;
        handleUserPick(slides[current], {
          optId: singleOpt ? (singleOpt.getAttribute('data-pick-opt-id') || '') : '',
          tile: htile,
          discardTile: '',
          action: singleOpt ? (singleOpt.getAttribute('data-pick-action') || 'Dahai') : 'Dahai',
          label: hlabel,
          slot: hslot,
          isPopup: false,
        });
        return;
      }
    }
    const handsStrip = e.target && e.target.closest ? e.target.closest('[data-reveal-hands]') : null;
    if (handsStrip && slides[current] && slides[current].contains(handsStrip)) {
      const clickedTile = e.target && e.target.closest ? e.target.closest('[data-tile-key]') : null;
      if (handsStrip.classList.contains('is-spoiler') || !clickedTile) {
        toggleRevealHands(slides[current]);
        return;
      }
    }
    const tile = e.target && e.target.closest ? e.target.closest('[data-tile-key]') : null;
    if (!tile || !slides[current] || !slides[current].contains(tile)) {
      if (activeHoverKey) clearSameTileHover();
      return;
    }
    const key = tile.getAttribute('data-tile-key');
    if (activeHoverKey === key) clearSameTileHover();
    else applySameTileHover(key);
  });
  stage.addEventListener('pointerleave', clearSameTileHover);
  window.addEventListener('blur', clearSameTileHover);

  // Mobile swipe navigation (ignores swipes inside horizontal scroll containers)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;
  stage.addEventListener('touchstart', (e) => {
    if (!isMobileViewport() || e.touches.length !== 1) { touchIgnore = true; return; }
    const t = e.touches[0];
    touchIgnore = Boolean(e.target && e.target.closest && e.target.closest('.chart-panel, .prov-table-wrap, .risk-table-wrap, .rev-hand-tiles-line, .legend-table-panel'));
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (touchIgnore || !isMobileViewport() || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) >= 65 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
      if (dx < 0) showSlide(current + 1);
      else goPrev();
    }
  }, { passive: true });

  window.addEventListener('resize', fitStage);
  window.addEventListener('hashchange', parseUrlState);
  fitStage();
  applyGuide(guideIdx, true);
  restoreSavedDifficultyOverrides();
  restoreSavedAnswers();
  showSlide(0, true);
  parseUrlState();
})();
