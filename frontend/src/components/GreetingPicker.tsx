import React, { useState } from 'react';
import { greetings } from '../data';

const EMAIL = 'pranab.rai@coss.org.in';

// The greeting at the top of Home, in the tongue of whichever people the reader picks.
// Where we have no greeting we can stand behind, the space is left open for a family to fill.
export const GreetingPicker: React.FC = () => {
  const [people, setPeople] = useState('Limbu');
  const g = greetings.find((x) => x.people === people)!;

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = greetings.findIndex((x) => x.people === people);
    const next = greetings[(i + step + greetings.length) % greetings.length].people;
    setPeople(next);
    document.getElementById(`greet-${next}`)?.focus();
  };

  return (
    <div>
      <div className="min-h-[6.5rem] md:min-h-[9.5rem] flex items-end">
        {g.script ? (
          <p key={people} lang={g.lang} className={`${g.font ?? ''} text-dhaka text-7xl md:text-9xl leading-none animate-weave`}>
            {g.script}
          </p>
        ) : (
          <a
            key={people}
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Kirati Heart: a ${people} greeting`)}`}
            className="font-display text-dhaka text-5xl md:text-7xl font-extrabold tracking-tight leading-none border-b-4 border-dashed border-dhaka pb-2 hover:border-solid animate-weave"
          >
            Your word here
          </a>
        )}
      </div>
      <p className="mt-3 min-h-[3.25rem] max-w-md" aria-live="polite">
        {g.word ? (
          <>
            <span className="font-semibold">{g.word}</span>, the {people} greeting.{' '}
            <span className="text-ink/80">{g.note}</span>
          </>
        ) : (
          g.note
        )}
      </p>
      <div role="radiogroup" aria-label="Greet in the tongue of" onKeyDown={onKey} className="mt-2 flex flex-wrap items-center gap-x-1">
        <span aria-hidden="true" className="mr-2 text-sm text-ink/80">Greet as</span>
        {greetings.map((x) => {
          const on = x.people === people;
          return (
            <button
              key={x.people}
              id={`greet-${x.people}`}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setPeople(x.people)}
              className={`px-2 py-2 font-semibold border-b-[3px] transition-colors ${on ? 'border-dhaka text-ink' : 'border-transparent text-ink/80 hover:text-ink hover:border-ink/40'}`}
            >
              {x.people}
            </button>
          );
        })}
      </div>
    </div>
  );
};
