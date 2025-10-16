'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { SystemStatus } from './celestial-sentinel';

type DefensiveFormationProps = {
  status: SystemStatus;
  disposalAngle: number;
};

const planetImage = PlaceHolderImages.find(p => p.id === 'aceto-planet');

// We'll render 3 sets of 3 planets for visual representation instead of 252
const HOVERING_PLANETS = 9;

export function DefensiveFormation({ status, disposalAngle }: DefensiveFormationProps) {
  const isEngaging = status === 'engaging' || status === 'disposing';
  const isDisposing = status === 'disposing';

  const getPlanetStyle = (index: number): React.CSSProperties => {
    const angle = (index / HOVERING_PLANETS) * 2 * Math.PI;
    const radius = 40; // in vmin
    
    // Idle state: hovering
    const idleX = (radius + 5 * Math.sin(angle * 3)) * Math.cos(angle);
    const idleY = (radius + 5 * Math.cos(angle * 3)) * Math.sin(angle);
    
    // Engaging state: forming a triangle
    const triangleSide = Math.floor(index / 3);
    const pointInSide = index % 3;
    const triangleRadius = 15;
    const triangleAngle = (triangleSide * 120 * Math.PI) / 180;
    
    const engageX = triangleRadius * Math.cos(triangleAngle) + (pointInSide - 1) * 3;
    const engageY = triangleRadius * Math.sin(triangleAngle) + (pointInSide - 1) * 3;

    return {
      '--idle-x': `${idleX}vmin`,
      '--idle-y': `${idleY}vmin`,
      '--engage-x': `${engageX}vmin`,
      '--engage-y': `${engageY}vmin`,
      animationDelay: `${index * 0.1}s`,
    };
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center transition-transform duration-1000"
      style={{
        transform: isEngaging ? 'scale(1)' : 'scale(0.8)',
        opacity: isEngaging ? 1 : 0,
        pointerEvents: 'none'
      }}
    >
      <div
        className="relative transform-style-3d transition-all duration-[3000ms]"
        style={{
            transform: isDisposing ? `rotate(${disposalAngle}deg) translateY(-100vh) scale(0)` : 'translateY(-40px) scale(1)',
        }}
      >
        {/* The target */}
        <div className="absolute w-10 h-10 rounded-full bg-destructive/80 shadow-[0_0_25px_5px] shadow-destructive animate-pulse" />

        {/* The planets */}
        {Array.from({ length: HOVERING_PLANETS }).map((_, i) => (
          <div
            key={i}
            className="absolute transition-transform duration-1000 ease-in-out"
            style={{
              ...getPlanetStyle(i),
              transform: isEngaging ? 'translate(var(--engage-x), var(--engage-y))' : 'translate(var(--idle-x), var(--idle-y))'
            }}
          >
            {planetImage && (
              <Image
                src={planetImage.imageUrl}
                alt="Aceto Planet"
                width={40}
                height={40}
                className="rounded-full shadow-lg shadow-primary/30 animate-float"
                data-ai-hint={planetImage.imageHint}
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
