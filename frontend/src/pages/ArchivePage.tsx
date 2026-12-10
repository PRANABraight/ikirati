import React, { useState } from 'react';
import culturImage from '../assets/cultur.webp';
import { Download, Share2, Music, Utensils, ChevronDown } from 'lucide-react';
import { ShareModal } from '../components/ShareModal';
import { PageHeader } from '../components/PageHeader';
import { ContributeSection } from '../components/ContributeSection';
import { AudioPlayer } from '../components/AudioPlayer';
import { LoadingSection, ErrorSection, EmptySection } from '../components/DataState';
import { urlFor, urlForFile } from '../lib/sanity';
import { getYouTubeId } from '../lib/youtube';
import { useSanityQuery } from '../hooks/useSanityQuery';
import { usePageMeta } from '../hooks/usePageMeta';

type TabKey = 'recipes' | 'songs';

type ArchiveItem = {
  name: string;
  content: string;
  difficulty?: string;
  time?: string;
  ingredients?: string[];
  prep?: string[];
  image?: string | null;
  audio?: unknown;
  type?: string;
  duration?: string;
  link?: string;
};

type ArchiveData = {
  recipes: (Omit<ArchiveItem, 'image'> & { image?: unknown })[];
  songs: ArchiveItem[];
};

const ARCHIVE_QUERY = `{
  "recipes": *[_type == "recipe"]{name, difficulty, time, content, ingredients, prep, image},
  "songs": *[_type == "song"]{name, audio, type, duration, content, link}
}`;

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'recipes', label: 'Recipes', icon: <Utensils className="w-5 h-5" aria-hidden="true" /> },
  { key: 'songs', label: 'Songs', icon: <Music className="w-5 h-5" aria-hidden="true" /> },
];

const fullText = (item: ArchiveItem) =>
  [
    item.name,
    item.content,
    item.ingredients?.length ? `Ingredients:\n${item.ingredients.map((i) => `- ${i}`).join('\n')}` : null,
    item.prep?.length ? `Preparation:\n${item.prep.map((s, i) => `${i + 1}. ${s}`).join('\n')}` : null,
  ]
    .filter(Boolean)
    .join('\n\n');

const download = (item: ArchiveItem) => {
  const url = URL.createObjectURL(new Blob([fullText(item)], { type: 'text/plain' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.name.replace(/\s+/g, '_')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

export const ArchivePage: React.FC = () => {
  usePageMeta('Cultural Archive', 'A living library of Kirati recipes and songs passed down through generations.');
  const [activeTab, setActiveTab] = useState<TabKey>('recipes');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  // Keep the item after closing so the modal's close animation still has content.
  const [shareItem, setShareItem] = useState<ArchiveItem | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const { data, loading, error, retry } = useSanityQuery<ArchiveData>(ARCHIVE_QUERY);

  const items: Record<TabKey, ArchiveItem[]> = {
    recipes: (data?.recipes ?? []).map((r) => ({
      ...r,
      image: r.image ? urlFor(r.image as Parameters<typeof urlFor>[0]).width(600).auto('format').url() : null,
    })),
    songs: data?.songs ?? [],
  };
  const list = items[activeTab];

  const toggle = (name: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = TABS.findIndex((t) => t.key === activeTab);
    const next = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    setActiveTab(next.key);
    document.getElementById(`tab-${next.key}`)?.focus();
  };

  return (
    <>
      <PageHeader
        title="The Archive"
        intro="Recipes and songs, kept the way our families made and sang them."
        image={culturImage}
        imageAlt="A Kirati woman wrapped in a woven shawl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div role="tablist" aria-label="Archive sections" className="flex border-b-4 border-ink" onKeyDown={onTabKey}>
          {TABS.map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                id={`tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="archive-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveTab(t.key)}
                className={`flex items-center gap-3 px-6 py-4 font-display text-xl font-bold transition-colors ${
                  active ? 'bg-ink text-cotton' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            );
          })}
        </div>

        <div id="archive-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
          {loading && <LoadingSection label="Loading archive" />}
          {!loading && error && <ErrorSection onRetry={retry} message="The archive didn't load." />}
          {!loading && !error && list.length === 0 && (
            <EmptySection message="This part of the archive is still growing. Send a recipe or song from your family below." />
          )}

          <ul>
            {list.map((item, idx) => {
              const open = expanded.has(item.name);
              const meta = activeTab === 'recipes' ? [item.difficulty, item.time] : [item.type, item.duration];
              const ytId = item.link ? getYouTubeId(item.link) : null;
              return (
                <li key={item.name} className="border-b-2 border-ink/15 py-12 grid md:grid-cols-12 gap-6 md:gap-10 items-start">
                  {item.image && (
                    <img src={item.image} alt="" loading="lazy" decoding="async" className={`md:col-span-5 w-full aspect-[4/3] object-cover border-b-4 border-dhaka ${idx % 2 ? 'md:order-2' : ''}`} />
                  )}
                  <div className={item.image ? 'md:col-span-7' : 'md:col-span-12'}>
                    <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                      <div className="md:flex-1 min-w-0">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{item.name}</h2>
                        {meta.some(Boolean) && <p className="mt-1 text-ink-muted">{meta.filter(Boolean).join(' · ')}</p>}
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button type="button" onClick={() => download(item)} className="inline-flex items-center gap-2 px-4 py-2 border-2 border-ink/20 hover:border-ink font-semibold">
                          <Download className="w-4 h-4" aria-hidden="true" /> Download
                        </button>
                        <button type="button" onClick={() => { setShareItem(item); setShareOpen(true); }} className="inline-flex items-center gap-2 px-4 py-2 border-2 border-ink/20 hover:border-ink font-semibold">
                          <Share2 className="w-4 h-4" aria-hidden="true" /> Share
                        </button>
                      </div>
                    </div>

                    <p className={`mt-5 text-lg leading-relaxed max-w-prose ${activeTab === 'recipes' && !open ? 'line-clamp-3' : ''}`}>
                      {item.content}
                    </p>

                    {activeTab === 'recipes' && (
                      <>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => toggle(item.name)}
                          className="mt-4 inline-flex items-center gap-2 font-semibold text-dhaka hover:text-dhaka-deep"
                        >
                          {open ? 'Show less' : 'Full recipe'}
                          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                        </button>
                        {open && (
                          <div className="mt-6 grid md:grid-cols-2 gap-8 bg-cotton-deep p-6 md:p-8">
                            {!!item.ingredients?.length && (
                              <div>
                                <h3 className="text-xl font-bold border-b-2 border-ink pb-2">Ingredients</h3>
                                <ul className="mt-4 space-y-2">
                                  {item.ingredients.map((ing) => (
                                    <li key={ing} className="flex gap-3"><span aria-hidden="true" className="mt-2 w-2 h-2 bg-dhaka shrink-0" />{ing}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {!!item.prep?.length && (
                              <div>
                                <h3 className="text-xl font-bold border-b-2 border-ink pb-2">Preparation</h3>
                                <ol className="mt-4 space-y-3">
                                  {item.prep.map((step, i) => (
                                    <li key={i} className="flex gap-3">
                                      <span className="font-display font-extrabold text-dhaka w-6 shrink-0">{i + 1}</span>
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}

                    {activeTab === 'songs' && item.audio != null && (
                      <AudioPlayer className="mt-6" src={urlForFile(item.audio as Parameters<typeof urlForFile>[0])} title={item.name} />
                    )}
                    {activeTab === 'songs' && ytId && (
                      <iframe
                        loading="lazy"
                        src={`https://www.youtube.com/embed/${ytId}`}
                        title={item.name}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="mt-6 w-full aspect-video border-0"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ContributeSection ask="a recipe or song" subject="Kirati Heart: archive contribution" />

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={shareItem?.name ?? ''}
        content={shareItem?.content ?? ''}
        ingredients={shareItem?.ingredients}
        prep={shareItem?.prep}
      />
    </>
  );
};
