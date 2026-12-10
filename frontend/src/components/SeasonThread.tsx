import React from 'react';
import { seasons, seasonNames } from '../data';
import { DhakaBand } from './DhakaBand';
import { TILES } from '../lib/dhaka';

type Turn = 'ubhauli' | 'udhauli';
const DAY = 86_400_000;
const LABEL: Record<Turn, string> = { ubhauli: 'Ubhauli', udhauli: 'Udhauli' };
const MEANS: Record<Turn, string> = {
  ubhauli: 'the Baisakh full moon, when the farming year begins',
  udhauli: 'the Mangsir full moon, when the harvest is in',
};

const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

// The full moons either side of today.
const turnsAround = (today: Date) => {
  const all = (Object.keys(seasons) as Turn[])
    .flatMap((t) => seasons[t].map((d) => ({ turn: t, date: new Date(`${d}T00:00:00`) })))
    .sort((a, b) => +a.date - +b.date);
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const i = all.findIndex((x) => +x.date > +t0);
  if (i <= 0) return null;
  return { prev: all[i - 1], next: all[i], today: t0 };
};

// Where we are in the year: the thread between the last full-moon dance and the next.
export const SeasonThread: React.FC<{ today?: Date }> = ({ today = new Date() }) => {
  const at = turnsAround(today);
  if (!at) return null;
  const { prev, next } = at;
  const since = Math.round((+at.today - +prev.date) / DAY);
  const until = Math.round((+next.date - +at.today) / DAY);
  const p = since / (since + until);
  // Each festival runs about fifteen days from the full moon.
  const dancing = since <= 15;

  return (
    <section aria-labelledby="season-heading">
      <DhakaBand size="sm" pattern="lozenge" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid gap-8 md:grid-cols-12 items-end">
        <div className="md:col-span-5">
          <h2 id="season-heading" className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {dancing ? `${LABEL[prev.turn]} is being danced now.` : `${LABEL[next.turn]} comes in ${days(until)}.`}
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            {LABEL[next.turn]} falls on {MEANS[next.turn]}: about {fmt(next.date)} this time, give or take a day by region. Our year turns twice, with two festivals, Ubhauli and Udhauli, and wherever we live now, the circle forms again.
          </p>
        </div>

        <div className="md:col-span-7">
          {/* The year as cloth on the loom: woven from the last dance to today, bare warp ahead. */}
          <div
            className="relative h-[27px] border-y-2 border-ink"
            style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgb(30 26 29 / 0.22) 0 1px, transparent 1px 6px)' }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0"
              style={{ width: `${p * 100}%`, backgroundImage: TILES['peaks-loom'], backgroundSize: '48px 27px', imageRendering: 'pixelated' }}
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 w-5 h-5 bg-marigold border-2 border-ink rotate-45 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p * 100}%` }}
            />
          </div>
          <p className="sr-only">
            {days(since)} since {LABEL[prev.turn]}, {days(until)} until {LABEL[next.turn]}.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-6">
            {[prev, next].map((x, i) => (
              <div key={x.turn + i} className={i ? 'text-right' : ''}>
                <p className="font-display text-xl font-bold">
                  {LABEL[x.turn]} <span className="font-sans font-normal text-ink-muted">· {fmt(x.date)}</span>
                </p>
                <ul className="mt-2 text-base text-ink-muted space-y-0.5">
                  {seasonNames[x.turn].map(([people, name]) => (
                    <li key={people}>
                      <span className="font-semibold text-ink">{people}</span> {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
