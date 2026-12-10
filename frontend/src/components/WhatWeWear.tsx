import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { garments, peoples } from '../data';
import { ClothDefs, Piece } from './DressPiece';
import { DhakaBand } from './DhakaBand';

// One piece from each people's dress, women's then men's, as a door to the dress page.
const SAMPLE = peoples.flatMap((p) =>
  (['women', 'men'] as const).flatMap((w) => garments.filter((g) => g.people === p.name && g.wearer === w).slice(0, 1))
);

// What we wear, on Home: a row of pieces laid out on the bed. Each opens its people's dress.
export const WhatWeWear: React.FC = () => (
  <section aria-labelledby="wear-heading">
    <ClothDefs />
    <DhakaBand size="sm" pattern="lozenge" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="wear-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">What we wear</h2>
          <p className="mt-4 text-lg text-ink-muted max-w-xl">
            The festival clothes of all four peoples, for women and for men, laid out on the bed. Pick one up.
          </p>
        </div>
        <Link to="/dress" className="btn-primary">
          See each people&rsquo;s dress
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
      <ul className="mt-10 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 border-t-2 border-l-2 border-ink">
        {SAMPLE.map((g) => (
          <li key={g.key} className="border-b-2 border-r-2 border-ink">
            <Link
              to={`/dress?people=${g.people.toLowerCase()}&dress=${g.wearer}&piece=${g.key}`}
              className="group h-full flex flex-col items-center gap-1 p-2 sm:p-3 pb-3 bg-cotton hover:bg-marigold transition-colors"
            >
              <Piece shape={g.shape} plain={g.plain} className="w-full aspect-square transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:-rotate-3" />
              <span className="font-display font-bold text-sm sm:text-base text-center leading-tight">{g.name}</span>
              <span className="text-xs sm:text-sm text-ink-muted group-hover:text-ink text-center">
                {g.people} {g.wearer}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
