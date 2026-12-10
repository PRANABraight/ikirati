import React, { useState } from 'react';
import { sirijungaLetters, jentichaLetters, kiratRaiLetters } from '../data';
import { DhakaBand } from './DhakaBand';

type Script = {
  key: string;
  label: string;
  people: string;
  about: React.ReactNode;
  letters?: [string, string][];
  lang?: string;
  font?: string;
};

const SCRIPTS: Script[] = [
  {
    key: 'sirijunga',
    label: 'Sirijunga',
    people: 'Limbu · Yakthung',
    about: 'Limbu, Yakthung Pan, is written in the Sirijunga script, named for the 18th-century scholar who revived it.',
    letters: sirijungaLetters,
    lang: 'lif',
    font: 'font-limbu',
  },
  {
    key: 'jenticha',
    label: 'Jenticha',
    people: 'Sunuwar · Koĩch',
    about: 'Sunuwar is written in the Jenticha script, part of Unicode since 2024.',
    letters: jentichaLetters,
    lang: 'suz',
    font: 'font-sunuwar',
  },
  {
    key: 'kirat-rai',
    label: 'Kirat Rai',
    people: 'Rai · Khambu',
    about: 'Rai has its own script, Kirat Rai, written above all for Bantawa and part of Unicode since 2024. The letters here are drawn in SIL’s Kanchenjunga font.',
    letters: kiratRaiLetters,
    lang: 'bap-Krai',
    font: 'font-kiratrai',
  },
  {
    key: 'yakkha',
    label: 'Yakkha',
    people: 'Yakkha',
    about: (
      <>
        Yakkha has no script of its own: it is written in Devanagari (देवनागरी), and spellings still differ from book to book. If your family writes Yakkha, help us show it here:{' '}
        <a
          href="mailto:pranab.rai@coss.org.in?subject=Kirati%20Heart%3A%20Yakkha%20writing"
          className="font-semibold underline decoration-dhaka decoration-2 underline-offset-4 hover:text-dhaka"
        >
          send what you have
        </a>
        .
      </>
    ),
  },
];

// Our letters: one tab per script, each named with the people who write it.
export const ScriptPanels: React.FC = () => {
  const [active, setActive] = useState(SCRIPTS[0].key);
  const current = SCRIPTS.find((s) => s.key === active)!;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = SCRIPTS.findIndex((s) => s.key === active);
    const next = SCRIPTS[(i + (e.key === 'ArrowRight' ? 1 : SCRIPTS.length - 1)) % SCRIPTS.length];
    setActive(next.key);
    document.getElementById(`script-tab-${next.key}`)?.focus();
  };

  return (
    <section className="bg-cotton-deep" aria-labelledby="letters-heading">
      <DhakaBand size="sm" pattern="diamond" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <h2 id="letters-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">Written in our own letters</h2>
        <div role="tablist" aria-label="Kirati scripts" onKeyDown={onKey} className="mt-10 flex flex-wrap border-b-4 border-ink">
          {SCRIPTS.map((s) => {
            const on = s.key === active;
            return (
              <button
                key={s.key}
                id={`script-tab-${s.key}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="script-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(s.key)}
                className={`px-5 py-3 text-left ${on ? 'bg-ink text-cotton' : 'hover:bg-cotton'}`}
              >
                <span className="block font-display text-xl font-bold">{s.label}</span>
                <span className={`block text-sm ${on ? 'text-cotton/85' : 'text-ink-muted'}`}>{s.people}</span>
              </button>
            );
          })}
        </div>
        <div id="script-panel" role="tabpanel" aria-labelledby={`script-tab-${active}`} className="pt-8">
          <p className="text-lg max-w-2xl">{current.about}</p>
          {current.letters && (
            <ul className="mt-8 grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-[repeat(15,minmax(0,1fr))] border-t-2 border-l-2 border-ink">
              {current.letters.map(([glyph, name]) => (
                <li key={name} className="border-b-2 border-r-2 border-ink flex flex-col items-center py-3 bg-cotton">
                  <span lang={current.lang} className={`${current.font} text-dhaka text-4xl leading-tight`}>{glyph}</span>
                  <span className="text-sm font-semibold text-ink-muted">{name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
