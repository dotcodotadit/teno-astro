"use client";

import Particles from '../reactbits/Particles';

interface ParticlesBackgroundProps {
  particleCount?: number;
  particleColors?: string[];
  speed?: number;
  particleBaseSize?: number;
}

export default function ParticlesBackground({
  particleCount = 100,
  particleColors = ['#f2f0e9', '#e8e6df', '#d4d2cb'],
  speed = 0.05,
  particleBaseSize = 80,
}: ParticlesBackgroundProps) {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      <Particles
        particleCount={particleCount}
        particleColors={particleColors}
        speed={speed}
        particleBaseSize={particleBaseSize}
        alphaParticles={true}
        disableRotation={false}
        moveParticlesOnHover={false}
      />
    </div>
  );
}
