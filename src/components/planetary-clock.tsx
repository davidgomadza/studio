'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ACETO_DATA } from '@/lib/planet-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent } from './ui/card';

type PlanetaryClockProps = {
  rotationSpeed: number;
  orbitalDistance: number;
};

const planetImage = PlaceHolderImages.find(p => p.id === 'aceto-planet');
const planets = Array.from({ length: 12 });

export function PlanetaryClock({ rotationSpeed, orbitalDistance }: PlanetaryClockProps) {
  return (
    <div
      aria-label="Planetary Clock"
      className="absolute w-[1px] h-[1px] animate-spin"
      style={{ animationDuration: `${rotationSpeed}s` }}
    >
      <div className="absolute top-0 left-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/50 shadow-[0_0_15px] shadow-primary animate-ping" />
      <div className="absolute top-0 left-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_25px] shadow-primary" />
      {planets.map((_, i) => (
        <div
          key={i}
          className="absolute top-0 left-0 w-full h-full"
          style={{ transform: `rotate(${i * 30}deg)` }}
        >
          <div
            className="absolute top-1/2 left-1/2 w-12 h-12 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
            style={{ transform: `translateX(${orbitalDistance}vmin)` }}
          >
            <Dialog>
              <DialogTrigger asChild>
                <button
                  className="w-full h-full rounded-full animate-spin cursor-pointer"
                  style={{ animationDuration: '20s', animationDirection: 'reverse' }}
                  aria-label={`View details for planet Aceto ${i + 1}`}
                >
                  {planetImage && (
                    <Image
                      src={planetImage.imageUrl}
                      alt="Planet Aceto"
                      width={48}
                      height={48}
                      className="rounded-full shadow-lg hover:shadow-primary transition-shadow duration-300"
                      data-ai-hint={planetImage.imageHint}
                    />
                  )}
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md bg-card border-primary/50">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl text-primary-foreground">Planet Aceto</DialogTitle>
                  <DialogDescription>
                    Detailed planetary data.
                  </DialogDescription>
                </DialogHeader>
                <Card className="bg-transparent border-none text-sm">
                  <CardContent className="p-0 grid grid-cols-2 gap-x-4 gap-y-2">
                    {Object.entries(ACETO_DATA).map(([key, value]) => (
                      <div key={key} className="flex flex-col">
                        <span className="font-bold capitalize text-muted-foreground">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-primary-foreground">
                          {typeof value === 'object' ? JSON.stringify(value) : value.toString()}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ))}
    </div>
  );
}
