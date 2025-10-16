'use client';

type DeflectorPlateProps = {
  rotationSpeed: number;
};

export function DeflectorPlate({ rotationSpeed }: DeflectorPlateProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center transform-style-3d"
    >
      <div
        className="absolute w-[60vmin] h-[60vmin] rounded-full border-4 border-primary/30 shadow-[0_0_20px] shadow-primary/50 animate-spin-y"
        style={{
          transform: 'rotateX(80deg)',
          animationDuration: `${rotationSpeed}s`,
        }}
      ></div>
       <div
        className="absolute w-[62vmin] h-[62vmin] rounded-full border-2 border-accent/20 animate-spin-y"
        style={{
          transform: 'rotateX(80deg) rotateY(45deg)',
          animationDuration: `${rotationSpeed * 1.2}s`,
          animationDirection: 'reverse',
        }}
      ></div>
    </div>
  );
}
