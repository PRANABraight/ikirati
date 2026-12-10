import React from 'react';
import { DhakaBand } from './DhakaBand';

interface PageHeaderProps {
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class for the crop; defaults to the top of the photo. */
  imagePosition?: string;
}

// Compact header for inner pages: content starts within the first screen.
export const PageHeader: React.FC<PageHeaderProps> = ({ title, intro, image, imageAlt, imagePosition = 'object-top' }) => (
  <header className="bg-dhaka text-cotton">
    <DhakaBand size="sm" pattern="lozenge" weave />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 md:gap-8 items-stretch">
      <div className="md:col-span-7 py-12 md:py-20 self-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">{title}</h1>
        <p className="mt-5 text-lg md:text-xl text-cotton/85 max-w-xl">{intro}</p>
      </div>
      <div className="md:col-span-5 bleed-r -ml-4 sm:-ml-6 md:ml-0">
        <img src={image} alt={imageAlt} className={`w-full h-56 md:h-[min(28rem,60vh)] object-cover ${imagePosition} border-t-8 md:border-t-0 md:border-l-8 border-marigold`} />
      </div>
    </div>
  </header>
);
