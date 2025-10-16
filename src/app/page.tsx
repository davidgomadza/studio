import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Check, Zap } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  return (
    <div className="w-full">
      <section className="relative w-full min-h-[80vh] flex items-center justify-center text-center overflow-hidden bg-primary/5 py-20">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-10"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50"></div>

        <div className="relative z-10 container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4">
              <Badge variant="outline" className="text-primary border-primary/50 backdrop-blur-sm">
                <Zap className="mr-2 h-4 w-4" />
                Live-On-Earth Forever Champagne
              </Badge>
              <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tighter">
                Live On-Earth Forever
              </h1>
              <p className="mt-4 text-xl md:text-2xl text-foreground/80 max-w-[600px]">
                Claim 8000 AGT. Extend your life. Join the movement.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                 <Button asChild size="lg" className="font-bold">
                    <Link href="/purchase">Buy GTPS Now</Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="font-bold">
                    <Link href="/book-of-agt">The Book of AGT</Link>
                  </Button>
              </div>
            </div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0.5 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="relative w-full h-full animate-float">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-extrabold text-primary font-headline animate-text-pop">AGT</span>
                </div>
                <div className="absolute inset-0 border-4 border-primary/50 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-2 border-2 border-primary/30 rounded-full animate-pulse-fast"></div>
                 <div className="absolute inset-0 animate-ping-slow">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/80 rounded-full"></div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/80 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
