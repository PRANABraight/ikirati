import React from 'react';
import { DhakaBand } from './DhakaBand';

interface PageHeaderProps {
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
}

// Compact header for inner pages: content starts within the first screen.
export const PageHeader: React.FC<PageHeaderProps> = ({ title, intro, image, imageAlt }) => (
  <header className="bg-dhaka text-cotton">
    <DhakaBand size="sm" pattern="peaks" weave />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 items-end">
      <div className="md:col-span-7 py-12 md:py-16">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">{title}</h1>
        <p className="mt-5 text-lg md:text-xl text-cotton/85 max-w-xl">{intro}</p>
      </div>
      <div className="hidden md:block md:col-span-5 self-stretch pt-8">
        <img src={image} alt={imageAlt} className="w-full h-full max-h-72 object-cover border-t-8 border-marigold" />
      </div>
    </div>
  </header>
);
