import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import elderPortrait from '../assets/festival1.webp';
import storiesImg from '../assets/doors/stories.webp';
import dressImg from '../assets/doors/dress.webp';
import timelineImg from '../assets/doors/timeline.webp';
import archiveImg from '../assets/doors/archive.webp';
import { DhakaBand } from '../components/DhakaBand';
import { GreetingPicker } from '../components/GreetingPicker';
import { PeoplesCircle } from '../components/PeoplesCircle';
import { ClothPanel } from '../components/ClothPanel';
import { FeaturedStory } from '../components/FeaturedStory';
import { ContributeSection } from '../components/ContributeSection';
import { StoryModal } from '../components/StoryModal';
import { LoadingSection, ErrorSection } from '../components/DataState';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlFor } from '../lib/sanity';
import { type Story } from '../components/StoryList';

type StoryDoc = { title: string; text: string; author?: string; image: unknown };

const LATEST_QUERY = `*[_type == "story" && source == "legend"] | order(_createdAt desc)[0...1]{title, text, author, image}`;

const DOORS = [
  { to: '/stories', title: 'Hear a story', hook: 'Legends our grandparents told.', img: storiesImg },
  { to: '/learn', title: 'Learn our ways', hook: 'What we wear, how our year turns, the letters we write in.', img: dressImg },
  { to: '/timeline', title: 'Walk our history', hook: 'From the first settlements in the eastern hills to now.', img: timelineImg },
  { to: '/archive', title: 'Taste and sing', hook: 'Recipes and songs, kept the way our families made and sang them.', img: archiveImg },
];

export const HomePage: React.FC = () => {
  usePageMeta();
  const [selected, setSelected] = useState<Story | null>(null);
  const { data, loading, error, retry } = useSanityQuery<StoryDoc[]>(LATEST_QUERY);
  const latest: Story[] = (data ?? []).map((d) => ({
    ...d,
    image: d.image ? urlFor(d.image as Parameters<typeof urlFor>[0]).width(1200).auto('format').url() : '',
  }));
  const [featured] = latest;

  return (
    <>
      {/* First viewport: the greeting and our cloth. */}
      <section className="bg-marigold">
        <DhakaBand size="md" weave />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7 py-10 md:py-16 flex flex-col justify-center">
            <GreetingPicker />
            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">
              Our stories, woven back together.
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-lg">
              Legends, songs, recipes and history of the Rai, Limbu, Yakkha and Sunuwar, for Kirati people wherever
              we live now.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/stories" className="btn-primary">
                Read the stories
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ClothPanel
            image={elderPortrait}
            alt="A Kirati elder in a feathered ceremonial headdress"
            className="md:col-span-5 bleed-r -ml-4 sm:-ml-6 md:ml-0 h-[378px] md:h-auto md:min-h-[640px]"
          />
        </div>
      </section>

      {/* One question: where to start. Everything else lives behind these doors. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24" aria-labelledby="start-heading">
        <h2 id="start-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight">Where do you want to start?</h2>
        <ul className="mt-10 border-t-2 border-ink">
          {DOORS.map((d) => (
            <li key={d.to} className="border-b-2 border-ink">
              <Link to={d.to} className="group flex items-center gap-4 md:gap-8 hover:bg-marigold active:bg-marigold focus-visible:bg-marigold transition-colors">
                <img src={d.img} alt="" loading="lazy" decoding="async" className="w-24 h-24 md:w-40 md:h-32 shrink-0 object-cover object-top" />
                <span className="flex-1 py-4">
                  <span className="block font-display text-2xl md:text-4xl font-extrabold tracking-tight">{d.title}</span>
                  <span className="mt-1 block text-base md:text-lg text-ink-muted group-hover:text-ink group-active:text-ink max-w-xl">{d.hook}</span>
                </span>
                <ArrowRight className="w-7 h-7 shrink-0 mr-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PeoplesCircle />

      {/* Newest stories as a spread. */}
      {(loading || error || latest.length > 0) && (<>
      <DhakaBand size="sm" pattern="lozenge" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24" aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 id="latest-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">A story to begin with</h2>
          <Link to="/stories" className="font-semibold underline underline-offset-4 decoration-2 decoration-dhaka hover:text-dhaka">
            All stories
          </Link>
        </div>
        {loading && <LoadingSection label="Loading stories" />}
        {!loading && error && <ErrorSection onRetry={retry} />}
        {featured && <FeaturedStory story={featured} onOpen={setSelected} />}
      </section>
      </>)}

      <ContributeSection ask="your family's story" subject="Kirati Heart: a family story" />

      <StoryModal isOpen={!!selected} onClose={() => setSelected(null)} story={selected} />
    </>
  );
};
