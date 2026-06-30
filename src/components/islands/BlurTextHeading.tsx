"use client";

import BlurText from '../reactbits/BlurText';

interface BlurTextHeadingProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function BlurTextHeading({
  text,
  className = '',
  delay = 100,
}: BlurTextHeadingProps) {
  return (
    <BlurText
      text={text}
      delay={delay}
      className={className}
      animateBy="words"
      direction="top"
      threshold={0.2}
    />
  );
}
