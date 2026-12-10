import React from 'react';
import { ArrowRight } from 'lucide-react';
import { readingMinutes } from '../lib/readingTime';
import type { Story } from './StoryList';

// One story given a whole spread; its picture runs off the left edge of the page.
export const FeaturedStory: React.FC<{ story: Story; onOpen: (s: Story) => void }> = ({ story, onOpen }) => (
  <article className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
    <div className="md:col-span-7 bleed-l">
      {story.image ? (
        <img src={story.image} alt="" loading="lazy" decoding="async" className="w-full aspect-[4/3] md:aspect-[16/11] object-cover border-b-8 border-dhaka" />
      ) : (
        <span aria-hidden="true" className="w-full aspect-[4/3] bg-dhaka border-b-8 border-marigold flex items-center justify-center font-limbu text-8xl text-cotton">ᤛᤣᤘᤠᤖᤥ</span>
      )}
    </div>
    <div className="md:col-span-5">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">{story.title}</h2>
      <p className="mt-2 text-sm text-ink-muted">
        {story.author ? `Told by ${story.author}` : 'Teller not recorded'} · {readingMinutes(story.text)} min read
      </p>
      <p className="mt-6 text-lg leading-relaxed line-clamp-5">{story.text}</p>
      <button type="button" onClick={() => onOpen(story)} className="mt-8 btn-primary">
        Read the story <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  </article>
);
