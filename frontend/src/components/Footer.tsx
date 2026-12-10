import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mountain } from 'lucide-react';
import { DhakaBand } from './DhakaBand';
import { DancerPair } from './SakelaDancers';
import { peoples } from '../data';

// One pair dances at a time, a few seconds each, then the row rests before the next round.
// A click makes that pair dance now; every head turns to follow the cursor.
const TURN_MS = 4000;
const RESTS = 2;
const REACH = 300;
const clamp = (n: number) => Math.max(-1, Math.min(1, n));

const FooterDancers: React.FC = () => {
  const [turn, setTurn] = useState(0);
  const [kick, setKick] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const id = setInterval(() => setTurn((t) => (t + 1) % (peoples.length + RESTS)), TURN_MS);
    return () => clearInterval(id);
  }, [kick]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const look = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const li of items.current) {
          if (!li) continue;
          const r = li.getBoundingClientRect();
          li.style.setProperty('--lx', String(clamp((e.clientX - (r.left + r.width / 2)) / REACH)));
          li.style.setProperty('--ly', String(clamp((e.clientY - (r.top + r.height * 0.25)) / REACH)));
        }
      });
    };
    window.addEventListener('pointermove', look);
    return () => {
      window.removeEventListener('pointermove', look);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 flex justify-center gap-4 sm:gap-10">
      {peoples.map((p, i) => (
        <li key={p.name} ref={(el) => { items.current[i] = el; }} className={`dz-look w-1/4 max-w-[9rem] ${i === turn ? '' : 'dz-still'}`}>
          <button
            type="button"
            onClick={() => { setTurn(i); setKick((k) => k + 1); }}
            aria-label={`Make the ${p.name} dancers dance`}
            className="block w-full cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marigold"
          >
            <DancerPair people={p.name} />
            <span className="mt-2 block text-center text-sm text-loom-muted">{p.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export const Footer: React.FC = () => (
  <footer className="bg-loom text-cotton">
    <DhakaBand size="sm" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-12">
      <div className="md:col-span-5">
        <Link to="/" className="inline-flex items-center gap-2 font-display font-extrabold text-2xl tracking-tight">
          <Mountain className="w-7 h-7 text-marigold" aria-hidden="true" />
          <span>
            Kirati<span className="text-marigold">Heart</span>
          </span>
        </Link>
        <p className="mt-4 text-loom-muted max-w-sm">
          A personal project by a Kirati maintainer, gathering our stories, songs, recipes and history so they are
          not lost.
        </p>
      </div>
      <div className="md:col-span-3">
        <h2 className="font-display font-bold text-marigold">Explore</h2>
        <ul className="mt-4 space-y-3">
          <li><Link to="/stories" className="hover:text-marigold">Stories</Link></li>
          <li><Link to="/learn" className="hover:text-marigold">Learn</Link></li>
          <li><Link to="/archive" className="hover:text-marigold">Archive</Link></li>
          <li><Link to="/timeline" className="hover:text-marigold">Timeline</Link></li>
        </ul>
      </div>
      <div className="md:col-span-4">
        <h2 className="font-display font-bold text-marigold">Contribute</h2>
        <p className="mt-4 text-loom-muted">
          Stories stay with the people who tell them. Every teller is credited by name.
        </p>
        <a href="mailto:pranab.rai@coss.org.in" className="mt-3 inline-block underline underline-offset-4 hover:text-marigold">
          pranab.rai@coss.org.in
        </a>
      </div>
    </div>
    <FooterDancers />
    <div className="border-t border-loom-soft">
      <p className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-sm text-loom-muted">
        &copy; {new Date().getFullYear()} Kirati Heart. Stories remain with their tellers.
      </p>
    </div>
  </footer>
);
