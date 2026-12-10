import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';

export const LoadingSection: React.FC<{ label?: string }> = ({ label = 'Loading content' }) => (
  <div role="status" aria-label={label} className="py-12 space-y-8">
    {[0, 1, 2].map((i) => (
      <div key={i} className="grid md:grid-cols-12 gap-6 animate-pulse border-b-2 border-ink/10 pb-8">
        <div className="md:col-span-4 h-48 bg-cotton-deep" />
        <div className="md:col-span-8 space-y-4">
          <div className="h-8 bg-cotton-deep w-2/3" />
          <div className="h-4 bg-cotton-deep" />
          <div className="h-4 bg-cotton-deep w-5/6" />
        </div>
      </div>
    ))}
  </div>
);

export const ErrorSection: React.FC<{ onRetry: () => void; message?: string }> = ({
  onRetry,
  message = "This part of the collection didn't load.",
}) => (
  <div role="alert" className="py-16 border-y-2 border-dhaka">
    <h2 className="text-3xl font-extrabold">{message}</h2>
    <p className="mt-3 text-ink-muted max-w-lg">
      It may be a slow connection or a problem on our side. Try again, or read our history while you wait.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <button onClick={onRetry} className="btn-primary">
        <RefreshCw className="w-5 h-5" aria-hidden="true" />
        Try again
      </button>
      <Link to="/timeline" className="btn-ghost-light">Read the timeline</Link>
    </div>
  </div>
);

export const EmptySection: React.FC<{ message?: string }> = ({
  message = 'Nothing here yet. Check back as the collection grows.',
}) => (
  <div className="py-16 border-y-2 border-ink/10">
    <p className="text-xl max-w-lg">{message}</p>
  </div>
);
