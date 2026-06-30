"use client";

import ScrollReveal from '../reactbits/ScrollReveal';

interface ScrollRevealSectionProps {
  children: string;
  className?: string;
  enableBlur?: boolean;
}

export default function ScrollRevealSection({
  children,
  className = '',
  enableBlur = true,
}: ScrollRevealSectionProps) {
  return (
    <ScrollReveal
      containerClassName={className}
      enableBlur={enableBlur}
      baseOpacity={0.1}
      baseRotation={2}
      blurStrength={3}
    >
      {children}
    </ScrollReveal>
  );
}
