import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ScriptPanels } from './ScriptPanels';

describe('ScriptPanels', () => {
  it('moves between scripts with the arrow keys', () => {
    render(<ScriptPanels />);
    const first = screen.getByRole('tab', { name: /Sirijunga/ });
    expect(first).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: /Jenticha/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('devi')).toBeInTheDocument();
  });

  it('shows the Kirat Rai letters, tagged with their language and script', () => {
    render(<ScriptPanels />);
    fireEvent.click(screen.getByRole('tab', { name: /Kirat Rai/ }));
    expect(screen.getAllByRole('listitem')).toHaveLength(32);
    expect(screen.getByText(String.fromCodePoint(0x16d44))).toHaveAttribute('lang', 'bap-Krai');
    expect(screen.getByText('nya')).toBeInTheDocument();
  });
});
