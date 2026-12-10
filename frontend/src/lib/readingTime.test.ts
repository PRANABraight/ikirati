import { describe, it, expect } from 'vitest';
import { readingMinutes } from './readingTime';

describe('readingMinutes', () => {
  it('rounds to whole minutes at 200 wpm with a floor of 1', () => {
    expect(readingMinutes('')).toBe(1);
    expect(readingMinutes('one two three')).toBe(1);
    expect(readingMinutes(Array(1000).fill('word').join(' '))).toBe(5);
    expect(readingMinutes(Array(700).fill('w').join('\n\n'))).toBe(4);
  });
});
