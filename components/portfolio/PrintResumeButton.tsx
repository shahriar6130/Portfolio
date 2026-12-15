'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { IndustrialButton } from '@/components/ui/IndustrialPrimitives';

export function PrintResumeButton() {
  return (
    <IndustrialButton
      type="button"
      variant="primary"
      size="sm"
      onClick={() => window.print()}
      className="no-print"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </IndustrialButton>
  );
}
