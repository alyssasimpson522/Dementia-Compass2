import React from 'react';
import { BookCheck, ExternalLink } from 'lucide-react';
import { APPROVED_RESOURCES } from '../data/learningContent';

interface EvidenceCitationsProps {
  resourceIds: string[];
  onOpenResources?: () => void;
  label?: string;
}

export const EvidenceCitations: React.FC<EvidenceCitationsProps> = ({
  resourceIds,
  onOpenResources,
  label = 'Evidence from Additional Resources:',
}) => {
  const matched = APPROVED_RESOURCES.filter((r) => resourceIds.includes(r.id));
  if (matched.length === 0) return null;

  return (
    <div className="pt-2.5 border-t border-sky-100/80 text-[11px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="inline-flex items-center gap-1 font-semibold text-sky-900">
        <BookCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
        <span>{label}</span>
      </span>

      {matched.map((res, idx) => (
        <React.Fragment key={res.id}>
          {idx > 0 && (
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
          )}
          <a
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 font-medium underline-offset-2 hover:underline"
            title={res.title}
          >
            <span>{res.organizationOrAuthor.split(' (')[0]}</span>
            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
          </a>
        </React.Fragment>
      ))}

      {onOpenResources && (
        <>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={onOpenResources}
            className="text-sky-700 hover:text-sky-950 font-semibold underline underline-offset-2"
          >
            See full references
          </button>
        </>
      )}
    </div>
  );
};
