import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { DressSection } from './DressSection';

const Where = () => <output data-testid="where">{useLocation().search}</output>;
const at = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/dress" element={<><DressSection /><Where /></>} />
      </Routes>
    </MemoryRouter>
  );

describe('DressSection', () => {
  it('opens on the people and dress named in the link', () => {
    at('/dress?people=sunuwar&dress=men&piece=jalirumal');
    expect(screen.getByRole('tab', { name: /Sunuwar/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('radio', { name: 'Men' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('button', { name: /Jalirumal/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('switches people and wearer through the URL', () => {
    at('/dress');
    expect(screen.getByRole('button', { name: /Tangfey/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Men' }));
    expect(screen.getByTestId('where')).toHaveTextContent('people=rai&dress=men');
    expect(screen.getByRole('button', { name: /Sayabung/ })).toBeInTheDocument();
  });

  it('labels what comes from a single source, and what has no recorded colour', () => {
    at('/dress?people=rai&dress=women&piece=tangrima');
    expect(screen.getByText('Not yet confirmed by a Rai family')).toBeInTheDocument();
    expect(screen.getByText(/No source records its colour/)).toBeInTheDocument();
  });
});
