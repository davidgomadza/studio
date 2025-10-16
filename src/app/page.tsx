import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  return (
    <main className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover opacity-20"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="relative z-10 flex flex-col items-center text-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl text-primary-foreground/90 tracking-wider uppercase">
          On-Earth Forever
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-foreground/80 max-w-2xl">
          Claim 8000 AGT. Extend your life. Join the Live-On-Earth Forever Champagne.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/purchase">Buy GTPS Now</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-bold">
            <Link href="/book-of-agt">The Book of AGT</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
