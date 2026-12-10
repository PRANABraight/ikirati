import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import coupleImage from '../assets/couple.webp';
import weaveImage from '../assets/weave.webp';
import { PageHeader } from '../components/PageHeader';
import { DhakaBand } from '../components/DhakaBand';
import { ClothDefs, Piece } from '../components/DressPiece';
import { Dancer } from '../components/SakelaDancers';
import { ContributeSection } from '../components/ContributeSection';
import { usePageMeta } from '../hooks/usePageMeta';
import { garments, peoples, type Wearer } from '../data';

const EMAIL = 'pranab.rai@coss.org.in';
const WEARERS: { key: Wearer; label: string }[] = [
  { key: 'women', label: 'Women' },
  { key: 'men', label: 'Men' },
];

// What we wear: each people's dress, for women and for men, laid out flat to pick up.
// The choice lives in the URL so a family can send someone straight to their own dress.
export const DressPage: React.FC = () => {
  usePageMeta('What we wear', 'The dress of the Rai, Limbu, Yakkha and Sunuwar, for women and men, piece by piece and named in our own words.');
  const [params, setParams] = useSearchParams();
  const people = peoples.find((p) => p.name.toLowerCase() === params.get('people'))?.name ?? 'Rai';
  const wearer: Wearer = params.get('dress') === 'men' ? 'men' : 'women';
  const pieces = garments.filter((g) => g.people === people && g.wearer === wearer);
  const picked = pieces.find((g) => g.key === params.get('piece')) ?? pieces[0];
  const own = peoples.find((p) => p.name === people)!.own;
  const unsure = pieces.length > 0 && pieces.every((g) => g.unconfirmed);
  const whose = `${people} ${wearer === 'women' ? "women's" : "men's"} dress`;

  const choose = (next: { people?: string; dress?: Wearer; piece?: string }) => {
    const p = next.people ?? people;
    const d = next.dress ?? wearer;
    const q: Record<string, string> = { people: p.toLowerCase(), dress: d };
    if (next.piece) q.piece = next.piece;
    setParams(q, { replace: true, preventScrollReset: true });
  };

  const onTabsKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = peoples.findIndex((p) => p.name === people);
    const next = peoples[(i + (e.key === 'ArrowRight' ? 1 : peoples.length - 1)) % peoples.length].name;
    choose({ people: next });
    document.getElementById(`dress-tab-${next}`)?.focus();
  };

  return (
    <>
      <PageHeader
        title="What we wear"
        intro="The dress of the Rai, Limbu, Yakkha and Sunuwar, for women and for men. Pick a people, then pick up a piece to learn its name."
        image={coupleImage}
        imageAlt="A Kirati man and woman in festival dress on a green hillside"
        imagePosition="object-[50%_35%]"
      />
      <ClothDefs />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20" aria-label="Dress by people">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b-4 border-ink">
          <div role="tablist" aria-label="Kirati peoples" onKeyDown={onTabsKey} className="grid grid-cols-4 w-full sm:w-auto sm:flex">
            {peoples.map((p) => {
              const on = p.name === people;
              return (
                <button
                  key={p.name}
                  id={`dress-tab-${p.name}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="dress-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose({ people: p.name })}
                  className={`px-2 sm:px-5 py-3 text-left ${on ? 'bg-ink text-cotton' : 'hover:bg-cotton-deep'}`}
                >
                  <span className="block font-display text-base sm:text-xl md:text-2xl font-bold">{p.name}</span>
                  <span className={`block text-sm ${on ? 'text-cotton/85' : 'text-ink-muted'}`}>{p.own}</span>
                </button>
              );
            })}
          </div>
          <div role="radiogroup" aria-label="Whose dress" className="flex order-first sm:order-none mb-0 sm:mb-3 border-2 border-ink">
            {WEARERS.map((w) => {
              const on = w.key === wearer;
              return (
                <button
                  key={w.key}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => choose({ dress: w.key })}
                  className={`px-5 py-2 font-semibold transition-colors ${on ? 'bg-dhaka text-cotton' : 'hover:bg-cotton-deep'}`}
                >
                  {w.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id="dress-panel" role="tabpanel" aria-labelledby={`dress-tab-${people}`} className="pt-10">
          {pieces.length === 0 ? (
            <div className="border-y-2 border-ink/20 py-12 grid gap-6 md:grid-cols-12 items-center">
              <p className="md:col-span-8 text-xl md:text-2xl max-w-2xl">
                We have no names yet that we can stand behind for {whose}.
                If you know what your mother, father or grandparents wore, and what {own} call each piece, teach us.
              </p>
              <div className="md:col-span-4 md:text-right">
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Kirati Heart: ${people} ${wearer}'s dress`)}`} className="btn-primary">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                  Name the pieces
                </a>
              </div>
            </div>
          ) : (
            <>
            {unsure && (
              <div className="mb-8 border-y-2 border-dhaka py-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-lg max-w-2xl">
                  What we have for {whose} comes from a single source. If you are {own}, help
                  us check it and give each piece its own name.
                </p>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Kirati Heart: ${whose}`)}`} className="btn-primary">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                  Help us check
                </a>
              </div>
            )}
            <div className="grid gap-10 md:grid-cols-12">
              <ul className="md:col-span-7 grid grid-cols-3 lg:grid-cols-4 border-t-2 border-l-2 border-ink self-start">
                {pieces.map((g) => {
                  const on = g.key === picked.key;
                  return (
                    <li key={g.key} className="border-b-2 border-r-2 border-ink">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose({ piece: g.key })}
                        className={`group w-full h-full flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-3 pb-3 sm:pb-4 transition-colors ${on ? 'bg-marigold' : 'bg-cotton hover:bg-cotton-deep'}`}
                      >
                        <Piece
                          shape={g.shape}
                          plain={g.plain}
                          className={`w-full aspect-square transition-transform duration-300 ease-out ${on ? '-rotate-3 scale-105' : 'group-hover:-translate-y-1 group-hover:-rotate-2'}`}
                        />
                        <span className="font-display font-bold text-sm sm:text-lg text-center leading-tight">{g.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="md:col-span-5">
                <div key={picked.key} aria-live="polite" className="md:sticky md:top-28">
                  {/* The whole dress, worn, beside the piece picked up. Held still: this page is for reading. */}
                  <div className="flex items-end gap-4 mb-6">
                    <Dancer people={people} wearer={wearer} className="dz-still w-24 md:w-36 shrink-0" />
                    <div aria-hidden="true" className="hidden md:block w-40 lg:w-48 aspect-square bg-cotton-deep border-2 border-ink p-5">
                      <Piece shape={picked.shape} plain={picked.plain} className="w-full h-full -rotate-3 animate-lift" />
                    </div>
                  </div>
                  <p className="font-display text-4xl md:text-5xl font-extrabold tracking-tight">{picked.name}</p>
                  {picked.also && <p className="mt-1 text-ink-muted">also called {picked.also}</p>}
                  {picked.unconfirmed && <p className="mt-2 font-semibold text-dhaka">Not yet confirmed by a {people} family</p>}
                  {picked.plain && <p className="mt-2 text-ink-muted">No source records its colour, so it is drawn in line only.</p>}
                  <p className="mt-4 text-lg max-w-prose">{picked.gloss}</p>
                  <p className="mt-2 font-semibold">
                    {people} {wearer}
                  </p>
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Kirati Heart: about the ${picked.name}`)}`}
                    className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-dhaka decoration-2 underline-offset-4 hover:text-dhaka"
                  >
                    <Mail className="w-5 h-5" aria-hidden="true" />
                    Your family calls it something else? Tell us
                  </a>
                </div>
              </div>
            </div>
            </>
          )}
        </div>

        <p className="mt-14 text-ink-muted max-w-3xl">
          Names come from published descriptions and differ from village to village. The dress of our priests and
          shamans, such as the Nakchhong&rsquo;s feathered headdress, belongs to ritual and is not drawn here.
        </p>
      </section>

      {/* The cloth itself. */}
      <section className="bg-cotton-deep" aria-labelledby="cloth-heading">
        <DhakaBand size="sm" pattern="lozenge" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5 bleed-l -mr-4 sm:-mr-6 md:mr-0 order-last md:order-first">
            <img src={weaveImage} alt="Hands weaving dhaka cloth on a loom" loading="lazy" decoding="async" className="w-full h-64 md:h-full md:min-h-[32rem] object-cover border-b-8 md:border-b-0 md:border-r-8 border-dhaka" />
          </div>
          <div className="md:col-span-7 py-14 md:py-24">
            <h2 id="cloth-heading" className="text-4xl md:text-6xl font-extrabold tracking-tight">The cloth itself</h2>
            <p className="mt-6 text-lg max-w-prose">
              Dhaka is Limbu cloth, woven by women in Terhathum on backstrap looms, its patterns once kept for sash ends
              and waistbands. A woman&rsquo;s skill at the loom was part of her standing and of her dowry. In Palpa,
              weavers took up frame looms in 1958, and Palpali dhaka became a strand of its own.
            </p>
            <p className="mt-4 text-lg max-w-prose">
              Some motifs carry names: <span className="font-semibold">mandir</span>, the temple;{' '}
              <span className="font-semibold">hatti sunr</span>, the elephant&rsquo;s trunk; and in Palpa,{' '}
              <span className="font-semibold">chandramukhi</span>, the moon face.
            </p>
            <Link to="/#loom-heading" className="mt-8 btn-ghost-light">
              Weave your own
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContributeSection ask="what your family wears" subject="Kirati Heart: what my family wears" />
    </>
  );
};
