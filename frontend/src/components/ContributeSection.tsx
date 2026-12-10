import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

const EMAIL = 'pranab.rai@coss.org.in';

interface ContributeSectionProps {
  /** What this page asks for, e.g. "your family's story" or "a recipe". */
  ask: string;
  subject: string;
}

// The one contribution pattern for every page: what to send, where, and what
// happens to it. Mailto alone fails without a mail app, so the address is
// visible and copyable too.
export const ContributeSection: React.FC<ContributeSectionProps> = ({ ask, subject }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on screen to select.
    }
  };

  return (
    <section className="bg-cotton-deep text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none">Send {ask}</h2>
          <p className="mt-6 text-lg text-ink-muted max-w-md">
            Kirati Heart grows from what families remember. Stories stay with the people who tell them, and every
            teller is credited by name.
          </p>
        </div>
        <div className="md:col-span-6">
          <h3 className="font-display font-bold text-xl">Include, if you can</h3>
          <ul className="mt-4 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
            {[
              "The teller's name, and yours if different",
              'Village or district, and your people (Rai, Limbu, Yakkha, Sunuwar)',
              'The language it was told in',
              'Photos or a voice recording, if you have them',
            ].map((item) => (
              <li key={item} className="py-3">{item}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`} className="btn-primary">
              <Mail className="w-5 h-5" aria-hidden="true" />
              Email it
            </a>
            <button type="button" onClick={copy} className="btn-ghost-light">
              {copied ? <Check className="w-5 h-5" aria-hidden="true" /> : <Copy className="w-5 h-5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="mt-4 text-ink-muted">
            <span className="select-all font-semibold text-ink">{EMAIL}</span>
            <span aria-live="polite" className="sr-only">{copied ? 'Address copied' : ''}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
