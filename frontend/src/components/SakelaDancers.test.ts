import { describe, it, expect } from 'vitest';
import { garments } from '../data';

// The dancers and the Dress page must show the same dress: every piece a dancer wears is a garment
// marked worn for that people and wearer, and every worn garment is on its dancer.
const svgs = import.meta.glob('../assets/dancers/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

describe('Sakela dancers', () => {
  it('has a dancer for each people and wearer', () => {
    expect(Object.keys(svgs)).toHaveLength(8);
  });

  for (const [path, svg] of Object.entries(svgs)) {
    const [people, who] = path.match(/(\w+)-(woman|man)\.svg$/)!.slice(1);
    const wearer = who === 'woman' ? 'women' : 'men';
    it(`${people} ${who} wears what the Dress page lists`, () => {
      const pieces = svg.match(/data-pieces="([^"]*)"/)![1].split(' ').sort();
      const worn = garments
        .filter((g) => g.people.toLowerCase() === people && g.wearer === wearer && g.worn)
        .map((g) => g.key)
        .sort();
      expect(pieces).toEqual(worn);
    });
  }
});
