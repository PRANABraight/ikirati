import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { GreetingPicker } from './GreetingPicker';

describe('GreetingPicker', () => {
  afterEach(() => vi.useRealTimers());

  it('rotates through the greetings until one is picked', () => {
    vi.useFakeTimers();
    render(<GreetingPicker />);
    expect(screen.getByRole('radio', { name: 'Limbu' })).toHaveAttribute('aria-checked', 'true');

    act(() => vi.advanceTimersByTime(4000));
    expect(screen.getByRole('radio', { name: 'Rai' })).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('radio', { name: 'Sunuwar' }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole('radio', { name: 'Sunuwar' })).toHaveAttribute('aria-checked', 'true');
  });

  it('pauses and resumes from the button', () => {
    vi.useFakeTimers();
    render(<GreetingPicker />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause the greetings' }));
    act(() => vi.advanceTimersByTime(8000));
    expect(screen.getByRole('radio', { name: 'Limbu' })).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Play the greetings in turn' }));
    act(() => vi.advanceTimersByTime(4000));
    expect(screen.getByRole('radio', { name: 'Rai' })).toHaveAttribute('aria-checked', 'true');
  });
});
