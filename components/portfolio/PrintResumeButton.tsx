'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-md bg-armor-red px-4 py-2 text-xs font-semibold text-porcelain transition-colors hover:bg-armor-red/90 whitespace-nowrap"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
