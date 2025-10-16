import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ClaimPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-lg mx-auto">
        <Card className="shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/30">
          <CardHeader>
            <CardTitle className="text-3xl font-headline">Claim Your 8000 AGT</CardTitle>
            <CardDescription>Enter your details below to receive your AGT and begin your new life.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="wallet-address">Your Optimism Wallet Address</Label>
              <Input id="wallet-address" placeholder="Enter the wallet holding your 500 GTPS" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="claim-code">Claim Code</Label>
              <Input id="claim-code" placeholder="Enter the code you received" />
               <p className="text-xs text-muted-foreground mt-1">
                You can use proof of purchase or show your GTPS balance to get your claim code.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full font-bold">Claim 8000 AGT</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
