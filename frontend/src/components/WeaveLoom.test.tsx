import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { WeaveLoom } from './WeaveLoom';
import { readSash } from '../lib/dhaka';

describe('WeaveLoom', () => {
  beforeEach(() => {
    // Node's own localStorage stub can shadow jsdom's; use a plain in-memory one.
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    });
  });

  it('weaves mirrored threads and ties the result on as the sash', () => {
    render(<WeaveLoom />);
    fireEvent.click(screen.getByRole('button', { name: /Bare loom/ }));
    const grid = screen.getByRole('grid');
    const first = screen.getByRole('gridcell', { name: 'Row 1, thread 1: ground' });
    first.focus();
    fireEvent.keyDown(grid, { key: ' ' });
    // Saffron is the default thread; mirroring weaves all four corners.
    expect(screen.getByRole('gridcell', { name: 'Row 9, thread 16: Saffron' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Wear it as my sash' }));
    const sash = readSash();
    expect(sash?.rows[0]).toBe('Y..............Y');
    expect(sash?.rows[8]).toBe('Y..............Y');
    expect(screen.getByRole('button', { name: 'Take my sash off' })).toBeInTheDocument();
  });
});
