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

  it('shows no letters for Kirat Rai until a font can draw them', () => {
    render(<ScriptPanels />);
    fireEvent.click(screen.getByRole('tab', { name: /Kirat Rai/ }));
    expect(screen.getByText(/once a free font that draws them is available/)).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});
