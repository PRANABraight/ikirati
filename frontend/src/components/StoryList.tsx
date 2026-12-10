import React from 'react';
import { readingMinutes } from '../lib/readingTime';

export type Story = { title: string; text: string; author?: string; image: string };

// Stories as ruled rows, like lines of a ledger: only the content changes.
export const StoryList: React.FC<{ stories: Story[]; onOpen: (s: Story) => void }> = ({ stories, onOpen }) => (
  <ol className="border-t-2 border-ink">
    {stories.map((s) => (
      <li key={s.title} className="border-b-2 border-ink/15">
        <button
          type="button"
          onClick={() => onOpen(s)}
          className="group w-full text-left grid md:grid-cols-12 gap-6 py-8 items-center"
        >
          {s.image ? (
            <img src={s.image} alt="" loading="lazy" decoding="async" className="md:col-span-3 w-full aspect-[4/3] object-cover" />
          ) : (
            <span aria-hidden="true" className="md:col-span-3 w-full aspect-[4/3] bg-dhaka flex items-center justify-center font-limbu text-5xl text-cotton">ᤛᤣᤘᤠᤖᤥ</span>
          )}
          <span className="md:col-span-7">
            <span className="block font-display text-3xl font-bold group-hover:text-dhaka">{s.title}</span>
            <span className="mt-2 text-ink-muted line-clamp-2">{s.text}</span>
          </span>
          <span className="md:col-span-2 text-sm text-ink-muted md:text-right">
            {s.author ? `Told by ${s.author}` : 'Teller not recorded'}
            <br />
            {readingMinutes(s.text)} min read
          </span>
        </button>
      </li>
    ))}
  </ol>
);
