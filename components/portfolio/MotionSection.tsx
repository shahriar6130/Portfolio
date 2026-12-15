'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function MotionFade({ children, className }: MotionSectionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.94, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
