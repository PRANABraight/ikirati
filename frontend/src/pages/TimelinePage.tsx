import React, { useRef } from 'react';
import { Mountain, BookOpen, Users, Heart, Calendar, Sword, Globe, TrendingDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { timeline } from '../data';
import coupleImage from '../assets/couple.webp';
import lakeImage from '../assets/mountain.webp';
import shawlImage from '../assets/man.webp';
import weddingImage from '../assets/wedding.webp';
import { PageHeader } from '../components/PageHeader';
import { DhakaBand } from '../components/DhakaBand';
import { ContributeSection } from '../components/ContributeSection';
import { usePageMeta } from '../hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<string, React.ElementType> = {
  Mountain, BookOpen, Users, Heart, Calendar, Sword, World: Globe, Decrease: TrendingDown,
};

const ERAS = [
  { label: 'The first hills', from: 0, to: 2, pattern: 'peaks' as const, image: lakeImage, alt: 'A yak beside a glacial lake below snow peaks' },
  { label: 'Clans and script', from: 2, to: 4, pattern: 'diamond' as const, image: shawlImage, alt: 'A Kirati man in a tasselled cap with peacock feathers and a striped jacket' },
  { label: 'The modern era', from: 4, to: timeline.length, pattern: 'lozenge' as const, image: weddingImage, alt: 'A Kirati bride and groom in traditional dress' },
];

const CHRONICLES = [
  'Believed to be among the earliest peoples of Nepal and the eastern Himalayas.',
  "Nepal's chronicles name a Kirati dynasty among the earliest rulers of the Kathmandu valley.",
  'Often identified with the Kirata named in the Mahabharata and other Sanskrit texts.',
  'Traditionally lived in self-governing hill communities, farming the slopes.',
];

export const TimelinePage: React.FC = () => {
  usePageMeta('Timeline', 'An interactive timeline of Kirati history, from ancient Himalayan settlements to the modern cultural revival.');
  const lineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  // The thread fills as you read down the timeline.
  useGSAP(() => {
    const line = lineRef.current;
    const fill = fillRef.current;
    if (!line || !fill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fill.style.transform = 'scaleY(1)';
      return;
    }
    const trigger = ScrollTrigger.create({
      trigger: line,
      start: 'top 60%',
      end: 'bottom 60%',
      onUpdate: (self) => {
        fill.style.transform = `scaleY(${self.progress})`;
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <>
      <PageHeader
        title="Our timeline"
        intro="From the first settlements in the eastern hills to the revival happening now."
        image={coupleImage}
        imagePosition="object-[center_45%]"
        imageAlt="A Kirati couple in traditional dress"
      />

      <section className="bg-cotton-deep" aria-labelledby="chronicles-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-12 gap-8">
          <h2 id="chronicles-heading" className="md:col-span-4 text-3xl md:text-4xl font-extrabold tracking-tight">
            What the chronicles say
          </h2>
          <ul className="md:col-span-8 border-t-2 border-ink">
            {CHRONICLES.map((fact) => (
              <li key={fact} className="py-4 border-b-2 border-ink/15 text-lg">{fact}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative">
        <div ref={lineRef} className="absolute left-4 sm:left-6 md:left-[calc(25%+0.75rem)] top-16 bottom-16 w-1.5 bg-ink/15" aria-hidden="true">
          <div ref={fillRef} className="absolute inset-0 bg-dhaka origin-top" style={{ transform: 'scaleY(0)' }} />
        </div>

        {ERAS.map((era) => (
          <section key={era.label} aria-labelledby={`era-${era.from}`} className="mb-16 last:mb-0">
            <figure className="relative ml-8 md:ml-[calc(25%+2.5rem)] bleed-r mb-8">
              <DhakaBand size="sm" pattern={era.pattern} />
              <img src={era.image} alt={era.alt} loading="lazy" decoding="async" className="w-full h-56 md:h-80 object-cover" />
            </figure>
            <h2
              id={`era-${era.from}`}
              className="relative ml-8 md:ml-[calc(25%+2.5rem)] border-b-2 border-ink pb-3 font-display font-extrabold tracking-tight text-3xl md:text-4xl"
            >
              {era.label}
            </h2>
            <ol className="mt-6">
              {timeline.slice(era.from, era.to).map((item) => {
                const Icon = ICONS[item.icon] ?? Mountain;
                return (
                  <li key={item.year} className="relative grid md:grid-cols-4 gap-2 md:gap-10 py-8 pl-8 md:pl-0">
                    <span aria-hidden="true" className="absolute left-[-3px] md:left-[calc(25%+0.75rem-6px)] top-10 w-3.5 h-3.5 rotate-45 bg-marigold border-2 border-dhaka" />
                    <p className="font-display text-3xl md:text-4xl font-extrabold tracking-tight md:text-right">{item.year}</p>
                    <div className="md:col-span-3 md:pl-6 max-w-2xl">
                      <h3 className="flex items-start gap-3 text-2xl font-bold">
                        <Icon className="w-6 h-6 mt-1 shrink-0 text-dhaka" aria-hidden="true" />
                        {item.event}
                      </h3>
                      <p className="mt-3 text-lg leading-relaxed text-ink-muted">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <ContributeSection ask="history from your family" subject="Kirati Heart: timeline contribution" />
    </>
  );
};
