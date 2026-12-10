import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import danceImage from '../assets/dance.webp';
import { PageHeader } from '../components/PageHeader';
import { StoryModal } from '../components/StoryModal';
import { StoryList, type Story } from '../components/StoryList';
import { ContributeSection } from '../components/ContributeSection';
import { LoadingSection, ErrorSection, EmptySection } from '../components/DataState';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlFor } from '../lib/sanity';
import { readingMinutes } from '../lib/readingTime';

type LegendDoc = Omit<Story, 'image'> & { image: unknown };

const LEGENDS_QUERY = `*[_type == "story" && source == "legend"]{title, text, author, image}`;

export const StoriesPage: React.FC = () => {
  usePageMeta('Stories', 'Myths, legends, and oral traditions of the Kirati people.');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const { data, loading, error, retry } = useSanityQuery<LegendDoc[]>(LEGENDS_QUERY);

  const allStories: Story[] = (data ?? []).map((doc) => ({
    ...doc,
    image: doc.image ? urlFor(doc.image as Parameters<typeof urlFor>[0]).width(1200).auto('format').url() : '',
  }));
  const [featured, ...rest] = allStories;

  return (
    <>
      <PageHeader
        title="Stories"
        intro="Myths, legends and oral traditions, as our elders told them."
        image={danceImage}
        imageAlt="Kirati dancers in traditional dress"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {loading && <LoadingSection label="Loading stories" />}
        {!loading && error && <ErrorSection onRetry={retry} message="The stories didn't load." />}
        {!loading && !error && allStories.length === 0 && (
          <EmptySection message="The first stories are on their way. Yours could be one of them." />
        )}

        {featured && (
          <article className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            {featured.image ? (
              <img src={featured.image} alt="" className="md:col-span-7 w-full aspect-[4/3] object-cover border-b-8 border-dhaka" />
            ) : (
              <span aria-hidden="true" className="md:col-span-7 w-full aspect-[4/3] bg-dhaka border-b-8 border-marigold flex items-center justify-center font-limbu text-8xl text-cotton">ᤛᤣᤘᤠᤖᤥ</span>
            )}
            <div className="md:col-span-5">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">{featured.title}</h2>
              <p className="mt-2 text-sm text-ink-muted">
                {featured.author ? `Told by ${featured.author}` : 'Teller not recorded'} · {readingMinutes(featured.text)} min read
              </p>
              <p className="mt-6 text-lg leading-relaxed line-clamp-5">{featured.text}</p>
              <button type="button" onClick={() => setSelectedStory(featured)} className="mt-8 btn-primary">
                Read the story <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <section className="mt-20" aria-labelledby="more-heading">
            <h2 id="more-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">More tales from the hills</h2>
            <StoryList stories={rest} onOpen={setSelectedStory} />
          </section>
        )}
      </div>

      <ContributeSection ask="a family legend" subject="Kirati Heart: a story" />

      <StoryModal isOpen={!!selectedStory} onClose={() => setSelectedStory(null)} story={selectedStory} />
    </>
  );
};
