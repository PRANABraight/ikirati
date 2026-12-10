import React, { useEffect, useRef, useState } from 'react';
import { DhakaBand } from './DhakaBand';
import { Download, Eraser, RotateCcw, Check } from 'lucide-react';
import { PATTERNS, THREAD, GROUND, tileUrl, readSash, wearSash, SASH_EVENT, type Ground, type Pattern, type Weave } from '../lib/dhaka';

const W = 16;
const H = 9;
const THREADS = [
  ['R', 'Red'],
  ['Y', 'Saffron'],
  ['O', 'Orange'],
  ['W', 'White'],
  ['G', 'Green'],
  ['.', 'Unpick'],
] as const;
const NAMES: Record<string, string> = Object.fromEntries(THREADS);

const setAt = (rows: string[], x: number, y: number, c: string) => {
  const r = [...rows[y]];
  r[x] = c;
  rows[y] = r.join('');
};

// A strip of the weave, eight repeats long, as a standalone SVG file.
const stripSvg = ({ rows, ground }: Weave) => {
  const rects = rows
    .flatMap((row, y) => [...row].map((c, x) => (THREAD[c] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${THREAD[c]}"/>` : '')))
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 9" width="1280" height="90" shape-rendering="crispEdges"><defs><pattern id="t" width="16" height="9" patternUnits="userSpaceOnUse"><rect width="16" height="9" fill="${GROUND[ground]}"/>${rects}</pattern></defs><rect width="128" height="9" fill="url(#t)"/></svg>`;
};

// Weave your own: a 16 by 9 loom, the same grid our bands are drawn on.
// Dhaka is woven symmetrical, so the loom mirrors every thread by default.
export const WeaveLoom: React.FC = () => {
  const [rows, setRows] = useState<string[]>(() => [...PATTERNS.diamond]);
  const [ground, setGround] = useState<Ground>('loom');
  const [thread, setThread] = useState<string>('Y');
  const [mirror, setMirror] = useState(true);
  const [cur, setCur] = useState(0);
  const [worn, setWorn] = useState(() => readSash() !== null);
  const [justWorn, setJustWorn] = useState(false);
  const paint = useRef<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = (e: Event) => setWorn((e as CustomEvent).detail !== null);
    window.addEventListener(SASH_EVENT, on);
    return () => window.removeEventListener(SASH_EVENT, on);
  }, []);

  const put = (i: number, c: string) => {
    const x = i % W;
    const y = Math.floor(i / W);
    setRows((prev) => {
      const next = [...prev];
      const xs = mirror ? [x, W - 1 - x] : [x];
      const ys = mirror ? [y, H - 1 - y] : [y];
      xs.forEach((xx) => ys.forEach((yy) => setAt(next, xx, yy, c)));
      return next;
    });
    setJustWorn(false);
  };

  const cellAt = (e: React.PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const i = el?.dataset.cell;
    return i === undefined ? -1 : Number(i);
  };

  const onDown = (e: React.PointerEvent) => {
    const i = cellAt(e);
    if (i < 0) return;
    e.preventDefault();
    const c = rows[Math.floor(i / W)][i % W];
    paint.current = c === thread ? '.' : thread;
    put(i, paint.current);
    setCur(i);
  };
  const onMove = (e: React.PointerEvent) => {
    if (paint.current === null) return;
    const i = cellAt(e);
    if (i >= 0) put(i, paint.current);
  };
  const onUp = () => {
    paint.current = null;
  };

  const onKey = (e: React.KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: W, ArrowUp: -W };
    if (e.key in moves) {
      e.preventDefault();
      const n = cur + moves[e.key];
      if (n < 0 || n >= W * H || (Math.abs(moves[e.key]) === 1 && Math.floor(n / W) !== Math.floor(cur / W))) return;
      setCur(n);
      (grid.current?.querySelector(`[data-cell="${n}"]`) as HTMLElement | null)?.focus();
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const c = rows[Math.floor(cur / W)][cur % W];
      put(cur, c === thread ? '.' : thread);
    }
  };

  const load = (p: Pattern) => {
    setRows([...PATTERNS[p]]);
    setJustWorn(false);
  };

  const wear = () => {
    wearSash({ rows, ground });
    setJustWorn(true);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([stripSvg({ rows, ground })], { type: 'image/svg+xml' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'my-dhaka.svg' });
    a.click();
    URL.revokeObjectURL(url);
  };

  const tile = tileUrl(rows, ground);

  return (
    <section className="bg-cotton-deep" aria-labelledby="loom-heading">
      <DhakaBand size="sm" pattern="diamond" ground="cotton" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 grid gap-10 md:gap-14 md:grid-cols-12">
        <div className="md:col-span-5 md:order-2">
          <h2 id="loom-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">Weave your own dhaka</h2>
          <p className="mt-4 text-lg text-ink-muted">
            In Terhathum, women weave dhaka on backstrap looms, thread by thread. Our bands are drawn the same way, on
            this grid. Pick a thread and weave; the loom mirrors you, as the cloth does.
          </p>

          <fieldset className="mt-8">
            <legend className="font-display font-bold text-xl">Thread</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {THREADS.map(([c, name]) => {
                const on = thread === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setThread(c)}
                    className={`flex items-center gap-2 pl-2 pr-3 py-2 border-2 font-semibold transition-colors ${on ? 'border-ink bg-ink text-cotton' : 'border-ink/20 hover:border-ink'}`}
                  >
                    {c === '.' ? (
                      <Eraser className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <span aria-hidden="true" className="w-5 h-5 border border-ink" style={{ background: THREAD[c] }} />
                    )}
                    {name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} className="w-5 h-5 accent-dhaka" />
              Mirror like the cloth
            </label>
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={ground === 'cotton'}
                onChange={(e) => setGround(e.target.checked ? 'cotton' : 'loom')}
                className="w-5 h-5 accent-dhaka"
              />
              White ground
            </label>
          </div>

          <div className="mt-6">
            <p className="font-display font-bold text-xl">Start from our bands</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['diamond', 'peaks', 'lozenge'] as Pattern[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => load(p)}
                  className="flex items-center gap-2 px-3 py-2 border-2 border-ink/20 hover:border-ink font-semibold capitalize"
                >
                  <span aria-hidden="true" className="w-12 h-[27px]" style={{ backgroundImage: tileUrl(PATTERNS[p], ground), backgroundSize: '48px 27px', imageRendering: 'pixelated' }} />
                  {p}
                </button>
              ))}
              <button type="button" onClick={() => setRows(Array(H).fill('.'.repeat(W)))} className="flex items-center gap-2 px-3 py-2 border-2 border-ink/20 hover:border-ink font-semibold">
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                Bare loom
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:order-1">
          <div
            ref={grid}
            role="grid"
            aria-label={`Loom, 16 by 9 threads. Arrow keys move, Space weaves ${NAMES[thread]}.`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            className="grid border-2 border-ink select-none touch-none"
            style={{ gridTemplateColumns: `repeat(${W}, minmax(0, 1fr))`, background: GROUND[ground] }}
          >
            {rows.flatMap((row, y) =>
              [...row].map((c, x) => {
                const i = y * W + x;
                return (
                  <button
                    key={i}
                    type="button"
                    data-cell={i}
                    role="gridcell"
                    tabIndex={i === cur ? 0 : -1}
                    aria-label={`Row ${y + 1}, thread ${x + 1}: ${c === '.' ? 'ground' : NAMES[c]}`}
                    onFocus={() => setCur(i)}
                    className={`aspect-square outline-offset-[-3px] ${ground === 'loom' ? 'border-cotton/10' : 'border-ink/10'} border-r border-b hover:opacity-80`}
                    style={{ background: THREAD[c] ?? 'transparent' }}
                  />
                );
              })
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={wear} className="btn-primary">
              {justWorn ? <Check className="w-5 h-5" aria-hidden="true" /> : null}
              {justWorn ? 'Tied on' : 'Wear it as my sash'}
            </button>
            <button type="button" onClick={download} className="btn-ghost-light">
              <Download className="w-5 h-5" aria-hidden="true" />
              Download
            </button>
            {worn && (
              <button type="button" onClick={() => { wearSash(null); setJustWorn(false); }} className="font-semibold underline underline-offset-4 decoration-2 decoration-dhaka hover:text-dhaka">
                Take my sash off
              </button>
            )}
          </div>
          <p className="mt-3 min-h-[1.5rem] text-ink-muted" aria-live="polite">
            {justWorn ? 'Your sash is tied under the menu. It weaves itself across as you read, on every page.' : ''}
          </p>
        </div>
      </div>

      {/* The weave as cloth: what came off the loom, running off the right edge. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16 md:pb-24">
        <div aria-hidden="true" className="bleed-r h-[54px]" style={{ backgroundImage: tile, backgroundSize: '96px 54px', imageRendering: 'pixelated' }} />
      </div>
    </section>
  );
};
