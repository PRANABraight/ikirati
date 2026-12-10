import React, { useRef, useState } from 'react';
import { Sprout, Wheat, House, Bird, Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { peoples, sakelaNames } from '../data';
import { DhakaBand } from './DhakaBand';
import { DancerPair } from './SakelaDancers';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Names sit at the four points of the ring, the dancers between them.
const NAME_SPOTS = ['left-1/2 top-0 -translate-x-1/2 -translate-y-1/2', 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2', 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2', 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2'];
const DANCER_SPOTS = ['left-[16%] top-[16%]', 'left-[84%] top-[16%]', 'left-[84%] top-[84%]', 'left-[16%] top-[84%]'];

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
export const PeoplesCircle: React.FC = () => {
  const ring = useRef<SVGCircleElement>(null);
  const [sili, setSili] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const step = SILI.find((x) => x.key === sili);
  const line = step ? step.text : CIRCLE_LINE;
  const dance = (key: string) => {
    setSili(key);
    setPaused(false);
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
        <div data-sili={sili ?? undefined} data-paused={paused || undefined} className="relative mx-auto aspect-square w-[76%] md:w-auto md:max-w-[620px] my-16 md:my-10">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <circle ref={ring} cx="50" cy="50" r="49.5" fill="none" stroke="#f3efe8" strokeWidth="0.3" pathLength={100} strokeDasharray="100" transform="rotate(-90 50 50)" />
          </svg>
          {/* The name boxes break the ring line under each name; the dancers pass over them and the names
              sit on top, haloed in dhaka red so they stay legible over a passing dancer. */}
          {peoples.map((p, i) => (
            <div key={p.name} aria-hidden="true" className={`absolute ${NAME_SPOTS[i]} bg-dhaka px-2 py-1 md:px-4 md:py-2 whitespace-nowrap`}>
              <div className="invisible">
                <Name {...p} />
              </div>
            </div>
          ))}
          {/* The dancers travel round the ring, as the Sakela circle does, each pair kept upright and
              passing behind the names. A sili changes their step. */}
          <div className="absolute inset-0 sakela-ring">
            {peoples.map((p, i) => (
              <div key={p.name} className={`absolute ${DANCER_SPOTS[(i + 1) % 4]} w-[34%] -translate-x-1/2 -translate-y-1/2`}>
                <div className="sakela-upright">
                  <DancerPair people={p.name} />
                </div>
              </div>
            ))}
          </div>
          <ul>
            {peoples.map((p, i) => (
              <li key={p.name} className={`absolute ${NAME_SPOTS[i]} px-2 py-1 md:px-4 md:py-2 text-center whitespace-nowrap [text-shadow:0_0_3px_#b51f2c,0_0_10px_#b51f2c,0_0_18px_#b51f2c]`}>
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
              The Silimangpa and Silimangma (some say Silihangpa and Silihangma) lead the circle, and every dancer
              follows their sili: steps that copy the work of the fields, the birds and animals, and the ways of
              nature. Each village dances its own. Pick one and the circle dances it.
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
            <button
              type="button"
              onClick={() => setPaused((x) => !x)}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 border-2 border-cotton/70 font-semibold hover:bg-dhaka-deep"
            >
              {paused ? <Play className="w-5 h-5" aria-hidden="true" /> : <Pause className="w-5 h-5" aria-hidden="true" />}
              {paused ? 'Play the dance' : 'Pause the dance'}
            </button>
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
