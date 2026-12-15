import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const industrialButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap shrink-0 transition-colors disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-armor-red text-porcelain hover:bg-armor-red/90',
        secondary:
          'border border-titanium/25 font-medium text-porcelain hover:border-reactor-cyan hover:text-reactor-cyan',
        secondaryLight:
          'border border-graphite/25 font-medium text-graphite hover:border-cyan-ink hover:text-cyan-ink',
      },
      size: {
        sm: 'min-h-9 px-3.5 py-2 text-xs',
        md: 'min-h-10 px-4 py-2.5 text-xs',
        lg: 'min-h-11 px-5 py-3 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export const industrialCardVariants = cva('rounded-xl border p-6 transition-colors', {
  variants: {
    surface: {
      graphite: 'border-titanium/14 bg-graphite-elevated text-porcelain',
      porcelain: 'border-graphite/14 bg-porcelain-elevated text-graphite',
    },
    interactive: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      surface: 'graphite',
      interactive: true,
      className: 'hover:border-titanium/30',
    },
    {
      surface: 'porcelain',
      interactive: true,
      className: 'hover:border-graphite/30',
    },
  ],
  defaultVariants: {
    surface: 'graphite',
    interactive: false,
  },
});

export const segmentedTabVariants = cva(
  'whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
  {
    variants: {
      state: {
        inactive: 'text-titanium-muted hover:text-porcelain',
        activePorcelain: 'bg-porcelain text-graphite font-semibold',
        activeCyan: 'bg-reactor-cyan text-graphite font-semibold',
      },
    },
    defaultVariants: {
      state: 'inactive',
    },
  }
);

interface IndustrialButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof industrialButtonVariants> {}

export function IndustrialButton({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: IndustrialButtonProps) {
  return (
    <button
      type={type}
      className={cn(industrialButtonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

interface SectionEyebrowProps {
  children: React.ReactNode;
  surface?: 'dark' | 'light';
  className?: string;
}

export function SectionEyebrow({
  children,
  surface = 'dark',
  className,
}: SectionEyebrowProps) {
  return (
    <p className={cn(surface === 'light' ? 'eyebrow-light' : 'eyebrow-dark', className)}>
      {children}
    </p>
  );
}
