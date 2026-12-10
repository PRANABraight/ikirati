import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { DhakaBand } from '../components/DhakaBand';

export const NotFoundPage: React.FC = () => {
  usePageMeta('Page Not Found');
  return (
    <section className="bg-dhaka text-cotton">
      <DhakaBand size="sm" pattern="lozenge" weave />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-3xl">This path doesn't lead anywhere.</h1>
        <p className="mt-6 text-lg text-cotton/85 max-w-md">Error 404. Head back home and keep exploring our stories.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className="btn bg-cotton text-ink hover:bg-cotton-deep">Back to home</Link>
          <Link to="/stories" className="btn-ghost-dark">Read the stories</Link>
        </div>
      </div>
    </section>
  );
};
