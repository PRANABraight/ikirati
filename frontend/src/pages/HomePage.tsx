import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import elderPortrait from '../assets/festival1.webp';
import weaveImage from '../assets/weave.webp';
import danceImage from '../assets/elder.jpg';
import drummerImage from '../assets/festival.webp';
import weddingImage from '../assets/wedding.webp';
import topiImage from '../assets/man2.webp';
import headdressImage from '../assets/man3.webp';
import { DhakaBand } from '../components/DhakaBand';
import { GreetingPicker } from '../components/GreetingPicker';
import { ClothPanel } from '../components/ClothPanel';
import { PeoplesCircle } from '../components/PeoplesCircle';
import { SeasonThread } from '../components/SeasonThread';
import { WhatWeWear } from '../components/WhatWeWear';
import { WeaveLoom } from '../components/WeaveLoom';
import { ScriptPanels } from '../components/ScriptPanels';
import { FeaturedStory } from '../components/FeaturedStory';
import { ContributeSection } from '../components/ContributeSection';
import { StoryModal } from '../components/StoryModal';
import { LoadingSection, ErrorSection, EmptySection } from '../components/DataState';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlFor } from '../lib/sanity';
import { StoryList, type Story } from '../components/StoryList';

type StoryDoc = { title: string; text: string; author?: string; image: unknown };

const LATEST_QUERY = `*[_type == "story" && source == "legend"] | order(_createdAt desc)[0...3]{title, text, author, image}`;

const CIRCLE_PHOTOS = [
  { src: drummerImage, alt: 'A Kirati elder drumming in a white robe and feathered headdress' },
  { src: topiImage, alt: 'A Kirati man in a dhaka topi and woven sash' },
  { src: weddingImage, alt: 'A Kirati bride and groom in traditional dress' },
  { src: headdressImage, alt: 'A Kirati man in a tasselled headdress and striped shawl' },
];

export const HomePage: React.FC = () => {
  usePageMeta();
  const [selected, setSelected] = useState<Story | null>(null);
  const { data, loading, error, retry } = useSanityQuery<StoryDoc[]>(LATEST_QUERY);
  const latest: Story[] = (data ?? []).map((d) => ({
    ...d,
    image: d.image ? urlFor(d.image as Parameters<typeof urlFor>[0]).width(1200).auto('format').url() : '',
  }));
  const [featured, ...more] = latest;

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
              <Link to="/timeline" className="btn-ghost-light">Walk the timeline</Link>
            </div>
          </div>
          <ClothPanel
            image={elderPortrait}
            alt="A Kirati elder in a feathered ceremonial headdress"
            className="md:col-span-5 bleed-r -ml-4 sm:-ml-6 md:ml-0 h-[378px] md:h-auto md:min-h-[640px]"
          />
        </div>
      </section>

      <SeasonThread />

      <PeoplesCircle photos={CIRCLE_PHOTOS} />

      <WhatWeWear />

      <WeaveLoom />

      {/* Newest stories as a spread. */}
      <DhakaBand size="sm" pattern="lozenge" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24" aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 id="latest-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">Newest stories</h2>
          <Link to="/stories" className="font-semibold underline underline-offset-4 decoration-2 decoration-dhaka hover:text-dhaka">
            All stories
          </Link>
        </div>
        {loading && <LoadingSection label="Loading stories" />}
        {!loading && error && <ErrorSection onRetry={retry} />}
        {!loading && !error && latest.length === 0 && (
          <EmptySection message="The first stories are on their way. Yours could be one of them." />
        )}
        {featured && <FeaturedStory story={featured} onOpen={setSelected} />}
        {more.length > 0 && (
          <div className="mt-16">
            <StoryList stories={more} onOpen={setSelected} />
          </div>
        )}
      </section>

      <ScriptPanels />

      {/* Two doors: the archive and the timeline, side by side. */}
      <section className="grid md:grid-cols-2">
        <DhakaBand size="sm" pattern="lozenge" className="md:col-span-2" />
        <Link to="/archive" className="group bg-cotton-deep flex flex-col">
          <img src={weaveImage} alt="Hands weaving dhaka cloth on a loom" loading="lazy" decoding="async" className="w-full aspect-[2/1] object-cover" />
          <span className="px-4 sm:px-10 py-10">
            <span className="block font-display text-4xl md:text-5xl font-extrabold tracking-tight group-hover:text-dhaka">The Archive</span>
            <span className="mt-3 block text-lg text-ink-muted">Recipes and songs, kept the way our families made and sang them.</span>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-dhaka decoration-2 underline-offset-4">
              Open the archive <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </span>
        </Link>
        <Link to="/timeline" className="group bg-dhaka text-cotton flex flex-col">
          <img src={danceImage} alt="Dancers in traditional dress with a dhol drum" loading="lazy" decoding="async" className="w-full aspect-[2/1] object-cover" />
          <span className="px-4 sm:px-10 py-10">
            <span className="block font-display text-4xl md:text-5xl font-extrabold tracking-tight">Our timeline</span>
            <span className="mt-3 block text-lg text-cotton/90">From the first settlements in the eastern hills to the revival happening now.</span>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-marigold decoration-2 underline-offset-4">
              Walk the timeline <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </span>
        </Link>
      </section>

      <ContributeSection ask="your family's story" subject="Kirati Heart: a family story" />

      <StoryModal isOpen={!!selected} onClose={() => setSelected(null)} story={selected} />
    </>
  );
};
