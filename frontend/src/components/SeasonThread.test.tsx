import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SeasonThread } from './SeasonThread';

describe('SeasonThread', () => {
  it('counts down to the next full-moon dance', () => {
    render(<SeasonThread today={new Date(2026, 11, 10)} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Ubhauli comes in 161 days.');
    expect(screen.getByText(/16 days since Udhauli, 161 days until Ubhauli/)).toBeInTheDocument();
  });

  it('says the festival is on during its fifteen days', () => {
    render(<SeasonThread today={new Date(2027, 4, 25)} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Ubhauli is being danced now.');
  });

  it('renders nothing past the end of the table', () => {
    const { container } = render(<SeasonThread today={new Date(2031, 0, 1)} />);
    expect(container).toBeEmptyDOMElement();
  });
});
