import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain } from 'lucide-react';
import { DhakaBand } from './DhakaBand';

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
          <li><Link to="/dress" className="hover:text-marigold">What we wear</Link></li>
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
    <div className="border-t border-loom-soft">
      <p className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-sm text-loom-muted">
        &copy; {new Date().getFullYear()} Kirati Heart. Stories remain with their tellers.
      </p>
    </div>
  </footer>
);
