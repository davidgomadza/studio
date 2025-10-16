import { PurchaseClient } from '@/components/purchase-client';

export default function PurchasePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-headline text-primary text-center mb-2">
           🌟 Best of the Best: Do Your Best – Live Forever! 🌟
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
            Buy 500 GTPS for US$20 – Unlock 8000 AGT & Eternal Life.
        </p>
        <PurchaseClient />
      </div>
    </div>
  );
}
