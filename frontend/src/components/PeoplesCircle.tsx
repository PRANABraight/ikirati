import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { peoples } from '../data';
import { DhakaBand } from './DhakaBand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Photo {
  src: string;
  alt: string;
}

// Names sit at the four points of the ring, photos between them.
const NAME_SPOTS = ['left-1/2 top-0 -translate-x-1/2 -translate-y-1/2', 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2', 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2', 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2'];
const PHOTO_SPOTS = ['left-[16%] top-[16%]', 'left-[84%] top-[16%]', 'left-[84%] top-[84%]', 'left-[16%] top-[84%]'];

const Name: React.FC<{ name: string; own: string }> = ({ name, own }) => (
  <>
    <span className="block font-display text-xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">{name}</span>
    <span className="block text-xs md:text-base text-cotton/90">
      own name <span className="font-bold underline decoration-marigold decoration-2 underline-offset-4">{own}</span>
    </span>
  </>
);

// The Sakela circle: four peoples standing in one ring.
export const PeoplesCircle: React.FC<{ photos: Photo[] }> = ({ photos }) => {
  const ring = useRef<SVGCircleElement>(null);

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
          <p className="mt-3 text-lg text-cotton/90">At Sakela the dancers form one great circle. Four peoples, one heart: we stand in it together.</p>
        </div>

        {/* The ring itself, at every size. */}
        <div className="relative mx-auto aspect-square w-[64%] md:w-auto md:max-w-[620px] my-16 md:my-10">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <circle ref={ring} cx="50" cy="50" r="49.5" fill="none" stroke="#f3efe8" strokeWidth="0.3" pathLength={100} strokeDasharray="100" transform="rotate(-90 50 50)" />
          </svg>
          {photos.map((ph, i) => (
            <img key={ph.src} src={ph.src} alt={ph.alt} loading="lazy" decoding="async" className={`absolute ${PHOTO_SPOTS[i]} -translate-x-1/2 -translate-y-1/2 w-[30%] aspect-square object-cover border-[3px] border-marigold`} />
          ))}
          <ul>
            {peoples.map((p, i) => (
              <li key={p.name} className={`absolute ${NAME_SPOTS[i]} bg-dhaka px-2 py-1 md:px-4 md:py-2 text-center whitespace-nowrap`}>
                <Name {...p} />
              </li>
            ))}
          </ul>
          <div className="absolute inset-[30%] hidden md:flex flex-col items-center justify-center text-center">
            <h2 id="circle-heading" className="text-5xl font-extrabold tracking-tight">One circle</h2>
            <p className="mt-3 text-lg text-cotton/90">At Sakela the dancers form one great circle. Four peoples, one heart: we stand in it together.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
