import React, { useRef, useState } from 'react';
import { Sprout, Wheat, House, Bird } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { peoples, sakelaNames } from '../data';
import { DhakaBand } from './DhakaBand';
import { SakelaDancers } from './SakelaDancers';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Photo {
  src: string;
  alt: string;
}

// Names sit at the four points of the ring, photos between them.
const NAME_SPOTS = ['left-1/2 top-0 -translate-x-1/2 -translate-y-1/2', 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2', 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2', 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2'];
const PHOTO_SPOTS = ['left-[16%] top-[16%]', 'left-[84%] top-[16%]', 'left-[84%] top-[84%]', 'left-[16%] top-[84%]'];

// Sili: the steps of the Sakela dance, drawn from the work of the fields and the life of the hills.
const SILI = [
  { key: 'sowing', label: 'Sowing', Icon: Sprout, text: 'Steps that dig, sow and plant. Ubhauli opens the farming year.' },
  { key: 'harvest', label: 'Harvest', Icon: Wheat, text: 'Steps that cut and carry the grain home. Udhauli gives thanks for it.' },
  { key: 'home', label: 'Daily work', Icon: House, text: 'Steps taken from everyday work in the house and the village.' },
  { key: 'wild', label: 'Birds and animals', Icon: Bird, text: 'Steps that move like the birds and animals of the hills.' },
];
const CIRCLE_LINE = 'At Sakela the dancers form one great circle. Four peoples, one heart: we stand in it together.';

const Name: React.FC<{ name: string; own: string }> = ({ name, own }) => (
  <>
    <span className="block font-display text-xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">{name}</span>
    <span className="block text-xs md:text-base text-cotton/90">
      <span className="hidden md:inline">own name </span>
      <span className="font-bold underline decoration-marigold decoration-2 underline-offset-4">{own}</span>
    </span>
  </>
);

// The Sakela circle: four peoples standing in one ring.
export const PeoplesCircle: React.FC<{ photos: Photo[] }> = ({ photos }) => {
  const ring = useRef<SVGCircleElement>(null);
  const [sili, setSili] = useState<string | null>(null);
  const [turn, setTurn] = useState(0);
  const step = SILI.find((x) => x.key === sili);
  const line = step ? step.text : CIRCLE_LINE;
  const dance = (key: string) => {
    setSili(key);
    setTurn((t) => t + 1);
  };

  useGSAP(() => {
    const el = ring.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { strokeDashoffset: 100 },
      { strokeDashoffset: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%', once: true } }
    );
  });

  return (
    <section className="bg-dhaka text-cotton overflow-hidden" aria-labelledby="circle-heading">
      <DhakaBand size="sm" pattern="diamond" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        {/* Phones: the words sit above the ring, which is too small to hold them. */}
        <div className="md:hidden">
          <h2 className="text-4xl font-extrabold tracking-tight">One circle</h2>
          <p className="mt-3 text-lg text-cotton/90">{line}</p>
          <p className="mt-2 text-sm text-cotton/80">Underlined: the name each people calls itself.</p>
        </div>

        {/* The ring itself, at every size. */}
        <div className="relative mx-auto aspect-square w-[76%] md:w-auto md:max-w-[620px] my-16 md:my-10">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <circle ref={ring} cx="50" cy="50" r="49.5" fill="none" stroke="#f3efe8" strokeWidth="0.3" pathLength={100} strokeDasharray="100" transform="rotate(-90 50 50)" />
          </svg>
          {/* Each sili moves the dancers a quarter of the way round the ring; they stay upright. */}
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: `rotate(${turn * 90}deg)` }}>
            {photos.map((ph, i) => (
              <img
                key={ph.src}
                src={ph.src}
                alt={ph.alt}
                loading="lazy"
                decoding="async"
                className={`absolute ${PHOTO_SPOTS[i]} w-[28%] md:w-[30%] aspect-square object-cover sakela-bob border-[3px] border-marigold transition-transform duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]`}
                style={{ transform: `translate(-50%, -50%) rotate(${turn * -90}deg)` }}
              />
            ))}
          </div>
          <SakelaDancers />
          <ul>
            {peoples.map((p, i) => (
              <li key={p.name} className={`absolute ${NAME_SPOTS[i]} bg-dhaka px-2 py-1 md:px-4 md:py-2 text-center whitespace-nowrap`}>
                <Name {...p} />
              </li>
            ))}
          </ul>
          <div className="absolute inset-[30%] hidden md:flex flex-col items-center justify-center text-center">
            <h2 id="circle-heading" className="text-5xl font-extrabold tracking-tight">One circle</h2>
            <p className="mt-3 text-lg text-cotton/90" aria-live="polite">{line}</p>
          </div>
        </div>

        {/* Sili: pick a step and the circle dances it. */}
        <div className="grid gap-10 md:grid-cols-12 md:mt-28">
          <div className="md:col-span-5">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">Dance a sili</h3>
            <p className="mt-3 text-lg text-cotton/90">
              The Silimangpa and Silimangma lead the circle through the sili, steps drawn from the fields and the
              hills. Each village dances its own. Pick one and the circle moves.
            </p>
            <div className="mt-6 grid grid-cols-2 border-t-2 border-l-2 border-cotton/70">
              {SILI.map(({ key, label, Icon }) => {
                const on = key === sili;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => dance(key)}
                    className={`flex items-center gap-3 px-4 py-4 border-b-2 border-r-2 border-cotton/70 font-semibold text-left transition-colors ${on ? 'bg-cotton text-dhaka' : 'hover:bg-dhaka-deep'}`}
                  >
                    <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-7">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">One dance, many names</h3>
            <p className="mt-3 text-lg text-cotton/90">What does your village call it?</p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              {sakelaNames.map(([group, name]) => (
                <li key={group}>
                  <span className="block font-display text-2xl md:text-3xl font-extrabold tracking-tight">{name}</span>
                  <span className="block text-sm text-cotton/80">{group}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
