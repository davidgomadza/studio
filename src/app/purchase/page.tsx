import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Copy } from 'lucide-react';

export default function PurchasePage() {
    const cryptoAddress = "0xe9EC891eAD0E2a4bd3B14f86B9B4aB8eFD1d5180";
    const paypalEmail = "davidgomadza@hotmail.com";
    const contractAddress = "0x9427A2a738AffBc5880F0646b5251069c022e525";

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/30">
          <CardHeader>
            <CardTitle className="text-3xl font-headline">Buy GTPS Tokens</CardTitle>
            <CardDescription>Secure your future. Purchase 500 GTPS for US$20 to claim 8000 AGT.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="wallet-address">Your Optimism Wallet Address</Label>
              <Input id="wallet-address" placeholder="0x..." />
              <p className="text-xs text-destructive mt-2">Warning: Ensure this is an Optimism-compatible wallet. Other wallets may result in lost tokens.</p>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Payment Options</h3>
                
                <div className="space-y-2">
                    <Label>Pay with Crypto (USD equivalent)</Label>
                    <div className="flex items-center gap-2">
                        <Input readOnly value={cryptoAddress} className="truncate" />
                        <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(cryptoAddress)}><Copy/></Button>
                    </div>
                     <p className="text-xs text-muted-foreground">Send payment to the address used to deploy the GTPS token.</p>
                </div>

                <div className="space-y-2">
                    <Label>Pay with PayPal</Label>
                    <div className="flex items-center gap-2">
                        <Input readOnly value={paypalEmail} />
                        <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(paypalEmail)}><Copy/></Button>
                    </div>
                </div>
            </div>

            <Separator />

             <div className="text-sm text-muted-foreground space-y-2">
                <p>After payment, email proof of purchase or proof of holding 500 GTPS (Optimism) to: <strong className="text-primary">liveforever@buythecurefordeath.world</strong></p>
                <p>GTPS Optimism Contract: <a href={`https://optimistic.etherscan.io/token/${contractAddress}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate block">{contractAddress}</a></p>
             </div>

          </CardContent>
          <CardFooter className="flex flex-col items-start gap-4">
             <Button className="w-full font-bold">Submit Purchase Proof (Coming Soon)</Button>
             <div className="w-full text-center text-xs text-muted-foreground p-4 border border-dashed rounded-lg">
                <h4 className="font-bold text-base text-foreground mb-2">Participation Conditions</h4>
                <ul className="list-disc list-inside text-left space-y-1">
                    <li>No millionaires or billionaires allowed to claim AGT via this GTPS token offer.</li>
                    <li>Price for Billionaires: US$1,000,000 for AGT.</li>
                    <li>Price for Millionaires: US$100,000 for AGT.</li>
                    <li>Each person can only hold 500 GTPS. One entry per person.</li>
                </ul>
             </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
