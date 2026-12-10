import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import elderImage from '../assets/festival1.webp';
import weaveImage from '../assets/weave.webp';
import danceImage from '../assets/elder.jpg';
import { DhakaBand, DHAKA_TILE } from '../components/DhakaBand';
import { ContributeSection } from '../components/ContributeSection';
import { StoryModal } from '../components/StoryModal';
import { LoadingSection, ErrorSection, EmptySection } from '../components/DataState';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlFor } from '../lib/sanity';
import { StoryList, type Story } from '../components/StoryList';

type StoryDoc = { title: string; text: string; author?: string; image: unknown };

const LATEST_QUERY = `*[_type == "story" && source == "legend"] | order(_createdAt desc)[0...3]{title, text, author, image}`;

// Sirijunga consonants (Unicode U+1901 to U+191E) with their Unicode names.
const SIRIJUNGA = [
  ['ᤁ', 'ka'], ['ᤂ', 'kha'], ['ᤃ', 'ga'], ['ᤄ', 'gha'], ['ᤅ', 'nga'], ['ᤆ', 'ca'],
  ['ᤇ', 'cha'], ['ᤈ', 'ja'], ['ᤉ', 'jha'], ['ᤊ', 'yan'], ['ᤋ', 'ta'], ['ᤌ', 'tha'],
  ['ᤍ', 'da'], ['ᤎ', 'dha'], ['ᤏ', 'na'], ['ᤐ', 'pa'], ['ᤑ', 'pha'], ['ᤒ', 'ba'],
  ['ᤓ', 'bha'], ['ᤔ', 'ma'], ['ᤕ', 'ya'], ['ᤖ', 'ra'], ['ᤗ', 'la'], ['ᤘ', 'wa'],
  ['ᤙ', 'sha'], ['ᤚ', 'ssa'], ['ᤛ', 'sa'], ['ᤜ', 'ha'], ['ᤝ', 'gyan'], ['ᤞ', 'tra'],
];

// Self-names, so a reader finds their own people before the exonym.
const PEOPLES = [
  { name: 'Rai', own: 'Khambu' },
  { name: 'Limbu', own: 'Yakthung' },
  { name: 'Yakkha', own: 'Yakkha' },
  { name: 'Sunuwar', own: 'Koĩch' },
];

export const HomePage: React.FC = () => {
  usePageMeta();
  const [selected, setSelected] = useState<Story | null>(null);
  const { data, loading, error, retry } = useSanityQuery<StoryDoc[]>(LATEST_QUERY);
  const latest: Story[] = (data ?? []).map((d) => ({
    ...d,
    image: d.image ? urlFor(d.image as Parameters<typeof urlFor>[0]).width(800).auto('format').url() : '',
  }));

  return (
    <>
      {/* First viewport: the greeting, the promise, the way in. */}
      <section className="bg-cotton">
        <DhakaBand size="lg" weave />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-10 md:gap-6 py-8 md:py-10">
          <div className="md:col-span-6 flex flex-col justify-center">
            <p lang="lif" className="font-limbu text-dhaka text-6xl md:text-8xl leading-none">
              ᤛᤣᤘᤠᤖᤥ
            </p>
            <p className="mt-3 text-ink-muted">
              <span className="text-ink font-semibold">Sewaro</span>, the Kirati greeting
            </p>
            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">
              Our stories, woven back together.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-ink-muted max-w-lg">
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
          <figure className="md:col-span-6">
            <div
              className="p-[18px]"
              style={{ backgroundImage: DHAKA_TILE, backgroundSize: '32px 18px', imageRendering: 'pixelated' }}
            >
              <img
                src={elderImage}
                alt="A Kirati elder in a feathered ceremonial headdress"
                width={900}
                height={1100}
                className="w-full aspect-[4/3] md:aspect-[5/6] max-h-[70vh] object-cover object-top"
              />
            </div>
          </figure>
        </div>
        {/* A sash of cloth: three dhaka bands, as they sit on a topi or shawl. */}
        <div aria-hidden="true">
          <DhakaBand size="md" pattern="lozenge" />
          <DhakaBand size="lg" pattern="peaks" ground="cotton" />
          <DhakaBand size="md" pattern="diamond" />
        </div>
      </section>

      {/* Peoples: a reader finds their own name. */}
      <section className="bg-dhaka text-cotton" aria-labelledby="peoples-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h2 id="peoples-heading" className="text-2xl font-bold">Four peoples, one heart</h2>
          <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-y-6">
            {PEOPLES.map((p) => (
              <li key={p.name} className="border-l-2 border-cotton/50 pl-4 md:pl-6">
                <span className="block font-display text-4xl md:text-5xl font-extrabold">{p.name}</span>
                <span className="mt-1 block text-cotton/85">
                  own name <span className="text-cotton font-bold underline decoration-marigold decoration-2 underline-offset-4">{p.own}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest stories, straight from the collection. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20" aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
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
        {latest.length > 0 && (
          <div className="mt-10">
            <StoryList stories={latest} onOpen={setSelected} />
          </div>
        )}
      </section>

      {/* Our own letters. */}
      <section className="bg-marigold text-ink" aria-labelledby="script-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <h2 id="script-heading" className="text-4xl md:text-5xl font-extrabold tracking-tight">Written in our own letters</h2>
            <p className="mt-4 text-lg">
              Limbu, Yakthung Pan, is written in the Sirijunga script, named for the 18th-century scholar who revived
              it. These are its consonants.
            </p>
          </div>
          <ul className="md:col-span-8 grid grid-cols-5 sm:grid-cols-6 border-t-2 border-l-2 border-ink">
            {SIRIJUNGA.map(([glyph, name]) => (
              <li key={name} className="border-b-2 border-r-2 border-ink flex flex-col items-center py-3">
                <span lang="lif" className="font-limbu text-4xl md:text-5xl leading-tight">{glyph}</span>
                <span className="text-sm font-semibold">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The two other ways in. */}
      <section>
        <DhakaBand size="sm" pattern="lozenge" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-12">
          <img src={weaveImage} alt="Hands weaving dhaka cloth on a loom" loading="lazy" decoding="async" className="md:col-span-7 w-full h-72 md:h-full md:min-h-[440px] object-cover" />
          <div className="md:col-span-5 px-4 sm:px-10 py-14">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">The Archive</h2>
            <p className="mt-4 text-lg text-ink-muted">Recipes and songs, kept the way our families made and sang them.</p>
            <Link to="/archive" className="mt-8 btn-ghost-light">
              Open the archive <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="bg-dhaka text-cotton">
          <div className="max-w-7xl mx-auto grid md:grid-cols-12">
            <div className="md:col-span-5 px-4 sm:px-10 py-14 order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Our timeline</h2>
              <p className="mt-4 text-lg text-cotton/85">From the first settlements in the eastern hills to the revival happening now.</p>
              <Link to="/timeline" className="mt-8 btn-ghost-dark">
                Walk the timeline <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
            <img src={danceImage} alt="Dancers in traditional dress with a dhol drum" loading="lazy" decoding="async" className="md:col-span-7 w-full h-72 md:h-full md:min-h-[440px] object-cover order-1 md:order-2" />
          </div>
        </div>
      </section>

      <ContributeSection ask="your family's story" subject="Kirati Heart: a family story" />

      <StoryModal isOpen={!!selected} onClose={() => setSelected(null)} story={selected} />
    </>
  );
};
