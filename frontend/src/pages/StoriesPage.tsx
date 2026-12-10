import React, { useState } from 'react';
import drummerImage from '../assets/festival.webp';
import { PageHeader } from '../components/PageHeader';
import { StoryModal } from '../components/StoryModal';
import { FeaturedStory } from '../components/FeaturedStory';
import { StoryList, type Story } from '../components/StoryList';
import { ContributeSection } from '../components/ContributeSection';
import { LoadingSection, ErrorSection, EmptySection } from '../components/DataState';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlFor } from '../lib/sanity';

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
        image={drummerImage}
        imageAlt="A Kirati elder drumming in a white robe and feathered headdress"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {loading && <LoadingSection label="Loading stories" />}
        {!loading && error && <ErrorSection onRetry={retry} message="The stories didn't load." />}
        {!loading && !error && allStories.length === 0 && (
          <EmptySection message="The first stories are on their way. Yours could be one of them." />
        )}

        {featured && <FeaturedStory story={featured} onOpen={setSelectedStory} />}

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
