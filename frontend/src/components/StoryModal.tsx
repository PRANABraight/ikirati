import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Modal } from './Modal';
import { DhakaBand } from './DhakaBand';
import { readingMinutes } from '../lib/readingTime';

interface Story {
    image: string;
    title: string;
    text: string;
    author?: string;
    link?: string;
}

interface StoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    story: Story | null;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose, story: incomingStory }) => {
    // Keep the last non-null story around while `isOpen` flips to false so the
    // content stays on screen through Modal's GSAP close animation instead of
    // vanishing the instant the parent clears its selected-story state.
    const [story, setStory] = useState(incomingStory);
    useEffect(() => {
        if (incomingStory) setStory(incomingStory);
    }, [incomingStory]);

    if (!story) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            label={story.title}
            overlayClassName="bg-loom/85"
            panelClassName="bg-cotton max-w-3xl w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden"
        >
            <div className="relative shrink-0">
                <img src={story.image} alt="" className="w-full h-56 md:h-72 object-cover" />
                <button
                    onClick={onClose}
                    aria-label="Close story"
                    className="absolute top-3 right-3 p-3 bg-loom text-cotton hover:bg-dhaka transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
                <DhakaBand size="sm" />
            </div>

            <div className="px-6 md:px-12 py-8 overflow-y-auto">
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">{story.title}</h2>
                <p className="mt-2 text-sm text-ink-muted">
                    {story.author ? `Told by ${story.author}` : 'Teller not recorded'} · {readingMinutes(story.text)} min read
                </p>
                <div className="mt-8 max-w-prose text-lg leading-relaxed space-y-5">
                    {story.text.split('\n\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
                {story.link && (
                    <a href={story.link} target="_blank" rel="noopener noreferrer" className="mt-10 btn-ghost-light">
                        Learn more
                    </a>
                )}
            </div>
        </Modal>
    );
};
