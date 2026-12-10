import React from 'react';
import coupleImage from '../assets/couple.webp';
import { DressSection } from './DressSection';
import { PageHeader } from '../components/PageHeader';
import { SeasonThread } from '../components/SeasonThread';
import { ScriptPanels } from '../components/ScriptPanels';
import { ContributeSection } from '../components/ContributeSection';
import { usePageMeta } from '../hooks/usePageMeta';

const SECTIONS = [['dress', 'What we wear'], ['year', 'Our year'], ['letters', 'Our letters']] as const;

// Each section carries a way to correct it: village names and dates differ, and the community knows best.
const CorrectUs: React.FC<{ topic: string }> = ({ topic }) => (
  <p className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-ink-muted">
    Names and dates differ from village to village. Something different in yours about {topic}?{' '}
    <a
      href={`mailto:pranab.rai@coss.org.in?subject=${encodeURIComponent(`Kirati Heart: correction about ${topic}`)}`}
      className="font-semibold text-ink underline decoration-dhaka decoration-2 underline-offset-4 hover:text-dhaka"
    >
      Tell us
    </a>
  </p>
);

// Learn: what we wear, our year, our letters. Moved off Home so Home can stay a doorway.
export const LearnPage: React.FC = () => {
  usePageMeta('Learn', 'What the Kirati wear, how the year turns and the scripts we write in: where to begin if you want to know your culture.');
  return (
    <>
      <PageHeader
        title="Learn"
        intro="What we wear, how our year turns, and the letters we write in. Start at the top, or jump to what you want."
        image={coupleImage}
        imageAlt="A Kirati man and woman in festival dress on a green hillside"
        imagePosition="object-[50%_35%]"
      />
      <nav aria-label="On this page" className="bg-cotton-deep border-b-2 border-ink">
        <ul className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          {SECTIONS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="underline decoration-dhaka decoration-2 underline-offset-4 hover:text-dhaka">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div id="dress"><DressSection /></div>
      <CorrectUs topic="the dress" />
      <div id="year"><SeasonThread /></div>
      <CorrectUs topic="the festival dates" />
      <div id="letters"><ScriptPanels /></div>
      <CorrectUs topic="the letters" />
      <ContributeSection ask="what your family knows" subject="Kirati Heart: something I know" />
    </>
  );
};
