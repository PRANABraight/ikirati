import React from 'react';
import raiWoman from '../assets/dancers/rai-woman.svg?raw';
import raiMan from '../assets/dancers/rai-man.svg?raw';
import limbuWoman from '../assets/dancers/limbu-woman.svg?raw';
import limbuMan from '../assets/dancers/limbu-man.svg?raw';
import yakkhaWoman from '../assets/dancers/yakkha-woman.svg?raw';
import yakkhaMan from '../assets/dancers/yakkha-man.svg?raw';
import sunuwarWoman from '../assets/dancers/sunuwar-woman.svg?raw';
import sunuwarMan from '../assets/dancers/sunuwar-man.svg?raw';

// A woman and a man of each people, in its own dress. The SVGs are inlined (our own generated
// files, from frontend/scripts/dancers.mjs) so the ring's data-sili can change their steps.
const PAIRS: Record<string, [string, string]> = {
  Rai: [raiWoman, raiMan],
  Limbu: [limbuWoman, limbuMan],
  Yakkha: [yakkhaWoman, yakkhaMan],
  Sunuwar: [sunuwarWoman, sunuwarMan],
};

const svgBox = '[&>svg]:block [&>svg]:w-full [&>svg]:h-auto';

// One dancer, in the dress of a people: women or men.
export const Dancer: React.FC<{ people: string; wearer: 'women' | 'men'; className?: string }> = ({ people, wearer, className = '' }) => (
  <div aria-hidden="true" className={`${svgBox} ${className}`} dangerouslySetInnerHTML={{ __html: PAIRS[people][wearer === 'women' ? 0 : 1] }} />
);

export const DancerPair: React.FC<{ people: string }> = ({ people }) => (
  <div aria-hidden="true" className="flex items-end">
    {PAIRS[people].map((svg, k) => (
      <div key={k} className={`w-1/2 -mx-[3%] ${svgBox}`} dangerouslySetInnerHTML={{ __html: svg }} />
    ))}
  </div>
);
