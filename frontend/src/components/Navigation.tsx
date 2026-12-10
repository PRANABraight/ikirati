import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mountain, Menu, X } from 'lucide-react';
import { PatukaSash } from './PatukaSash';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/stories', label: 'Stories' },
  { path: '/dress', label: 'Dress' },
  { path: '/archive', label: 'Archive' },
  { path: '/timeline', label: 'Timeline' },
];

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <nav className="sticky top-0 z-50 bg-cotton text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl tracking-tight">
          <Mountain className="w-6 h-6 text-dhaka" aria-hidden="true" />
          <span>
            Kirati<span className="text-dhaka">Heart</span>
          </span>
        </Link>

        <div className="hidden md:flex items-stretch h-full">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center px-5 font-semibold border-b-4 transition-colors ${
                  active ? 'border-dhaka text-ink' : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-3 -mr-3 text-ink"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <PatukaSash />

      <div
        id="mobile-menu"
        hidden={!isMobileMenuOpen}
        className="md:hidden border-t border-ink/15 bg-cotton"
      >
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={active ? 'page' : undefined}
              className={`block px-6 py-4 text-2xl font-display font-bold border-l-4 ${
                active ? 'border-dhaka text-ink' : 'border-transparent text-ink-muted'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
