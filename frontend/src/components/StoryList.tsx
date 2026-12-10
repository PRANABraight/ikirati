import React from 'react';
import { readingMinutes } from '../lib/readingTime';

export type Story = { title: string; text: string; author?: string; image: string };

// Stories as a shelf: two by two, with every third story given the full width.
export const StoryList: React.FC<{ stories: Story[]; onOpen: (s: Story) => void }> = ({ stories, onOpen }) => (
  <ul className="grid md:grid-cols-2 gap-x-10 gap-y-14">
    {stories.map((s, i) => {
      const wide = i % 3 === 2;
      return (
        <li key={s.title} className={wide ? 'md:col-span-2' : ''}>
          <button type="button" onClick={() => onOpen(s)} className={`group w-full text-left grid gap-5 ${wide ? 'md:grid-cols-12 md:items-center md:gap-10' : ''}`}>
            {s.image ? (
              <img src={s.image} alt="" loading="lazy" decoding="async" className={`w-full object-cover border-b-4 border-dhaka ${wide ? 'md:col-span-7 aspect-[16/9]' : 'aspect-[4/3]'}`} />
            ) : (
              <span aria-hidden="true" className={`w-full bg-dhaka border-b-4 border-marigold flex items-center justify-center font-limbu text-6xl text-cotton ${wide ? 'md:col-span-7 aspect-[16/9]' : 'aspect-[4/3]'}`}>ᤛᤣᤘᤠᤖᤥ</span>
            )}
            <span className={wide ? 'md:col-span-5' : ''}>
              <span className="block font-display text-3xl font-bold tracking-tight group-hover:text-dhaka">{s.title}</span>
              <span className="mt-2 text-ink-muted line-clamp-2">{s.text}</span>
              <span className="mt-3 block text-sm text-ink-muted">
                {s.author ? `Told by ${s.author}` : 'Teller not recorded'} · {readingMinutes(s.text)} min read
              </span>
            </span>
          </button>
        </li>
      );
    })}
  </ul>
);
