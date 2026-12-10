import React from 'react';
import { X } from 'lucide-react';

const DownloadStatus = ({ status, onClose }) => (
  <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-[120] flex justify-center">
    {status && (
      <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-gold bg-navy py-1 pl-5 pr-1 text-sm font-medium text-cream shadow-lift">
        <span className="py-2">
          {status.text}
          {status.url && (
            <>
              {' '}
              <a href={status.url} target="_blank" rel="noreferrer" className="font-semibold text-gold underline">
                Open file
              </a>
            </>
          )}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
        >
          <X size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    )}
  </div>
);

export default DownloadStatus;
