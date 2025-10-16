import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  return (
    <div className="w-full">
      <section className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden bg-primary/5">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-10"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="relative z-10 container px-4 md:px-6">
          <div className="grid gap-6">
            <div className="flex flex-col justify-center items-center space-y-4">
              <div className="space-y-2 text-center">
                <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tighter sm:text-7xl">
                  Live On-Earth Forever
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-foreground/80 max-w-[700px] mx-auto">
                  Claim 8000 AGT. Extend your life. Join the Live-On-Earth Forever Champagne.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <div className="flex space-x-4 justify-center">
                   <Button asChild size="lg" className="font-bold">
                      <Link href="/purchase">Buy GTPS Now</Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary" className="font-bold">
                      <Link href="/book-of-agt">The Book of AGT</Link>
                    </Button>
                </div>
              </div>
            </div>
             <div className="relative w-48 h-48 mx-auto mt-8 animate-float">
              <div className="absolute inset-0.5 bg-primary/20 rounded-full blur-2xl"></div>
              <div className="relative w-full h-full animate-spin-y">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-extrabold text-primary font-headline">AGT</span>
                </div>
                <div className="absolute inset-0 border-4 border-primary/50 rounded-full"></div>
                <div className="absolute inset-2 border-2 border-primary/30 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
