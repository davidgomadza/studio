'use client';

import { useState, useEffect } from 'react';
import Web3 from 'web3';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Loader2 } from 'lucide-react';

declare global {
    interface Window {
        ethereum?: any;
        web3?: any;
    }
}

const tokenABI: any[] = [{"constant":true,"inputs":[{"name":"_owner","type":"address"}],"name":"balanceOf","outputs":[{"name":"balance","type":"uint256"}],"type":"function"}];
const gtpsContractAddress = '0x9427A2a738AffBc5880F0646b5251069c022e525';
const cryptoPaymentAddress = "0xe9EC891eAD0E2a4bd3B14f86B9B4aB8eFD1d5180";
const paypalLink = "https://www.paypal.com/paypalme/davidgomadza";
const proofEmail = "mailto:liveforever@buythecurefordeath.world";
const GTPS_PRICE_USD = '20';

export function PurchaseClient() {
    const [web3, setWeb3] = useState<Web3 | null>(null);
    const [account, setAccount] = useState<string>('');
    const [balance, setBalance] = useState<string>('0');
    const [claimCode, setClaimCode] = useState<string>('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [pin, setPin] = useState('');
    const [showPinModal, setShowPinModal] = useState(false);
    const [fromAmount, setFromAmount] = useState('');
    const [toAmount, setToAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [ethPrice, setEthPrice] = useState<number | null>(null);

    const { toast } = useToast();

    useEffect(() => {
        const fetchEthPrice = async () => {
            try {
                const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd');
                const data = await response.json();
                if (data.ethereum && data.ethereum.usd) {
                    setEthPrice(data.ethereum.usd);
                } else {
                    console.error("Could not fetch ETH price.");
                }
            } catch (error) {
                console.error("Error fetching ETH price:", error);
            }
        };

        fetchEthPrice();
    }, []);

    const connectWallet = async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const web3Instance = new Web3(window.ethereum);
                setWeb3(web3Instance);
                await window.ethereum.request({ method: 'eth_requestAccounts' });
                const accounts = await web3Instance.eth.getAccounts();
                setAccount(accounts[0]);
                toast({ title: "Wallet Connected", description: `Connected to ${accounts[0].slice(0,6)}...${accounts[0].slice(-4)}` });
            } catch (error) {
                toast({ variant: "destructive", title: "Connection Failed", description: "Could not connect to the wallet." });
            }
        } else {
            toast({ variant: "destructive", title: "MetaMask Not Found", description: "Please install MetaMask to use this feature." });
        }
    };

    useEffect(() => {
        if (web3 && account) {
            checkBalance();
        }
    }, [web3, account]);

    const checkBalance = async () => {
        if (!web3 || !account) return;
        try {
            const contract = new web3.eth.Contract(tokenABI, gtpsContractAddress);
            const rawBalance = await contract.methods.balanceOf(account).call();
            const formattedBalance = web3.utils.fromWei(rawBalance.toString(), 'ether');
            setBalance(Number(formattedBalance).toFixed(2));
        } catch(e) {
            console.error(e)
            setBalance("Error fetching balance");
        }
    };
    
    const handleCryptoPurchase = async () => {
        if (!account) return toast({ variant: "destructive", title: "Wallet Not Connected", description: "Please connect your wallet first." });
        if (!web3) return toast({ variant: "destructive", title: "Web3 not initialized", description: "Please connect your wallet again." });
        if (!ethPrice) return toast({ variant: "destructive", title: "Could not get ETH price", description: "Unable to calculate transaction amount. Please try again." });

        setIsLoading(true);
        try {
            const amountInEth = (parseFloat(GTPS_PRICE_USD) / ethPrice).toFixed(18);
            const amountInWei = web3.utils.toWei(amountInEth, 'ether');

            const tx = {
                from: account,
                to: cryptoPaymentAddress,
                value: amountInWei,
                gas: '21000',
            };
            
            const txReceipt = await web3.eth.sendTransaction(tx);
            
            toast({
                title: "Transaction Successful!",
                description: `Transaction sent. Hash: ${txReceipt.transactionHash.slice(0, 10)}...`,
            });

        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Transaction Failed",
                description: error.message || "User denied the transaction or an error occurred.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const generateClaimCode = () => {
        const bal = parseFloat(balance);
        if (isNaN(bal) || bal < 500) {
            return toast({ variant: "destructive", title: "Insufficient Balance", description: "You need at least 500 GTPS to generate a claim code." });
        }
        const code = 'AGT-CLAIM-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        setClaimCode(code);
        toast({ title: "Claim Code Generated!", description: `Your code is ${code}`});
    };
    
    const handlePinLogin = () => {
        if (pin.length >= 4 && pin.length <= 6) {
            setIsLoggedIn(true);
            setShowPinModal(false);
            toast({ title: "Login Successful", description: "You are now logged in." });
            setPin('');
        } else {
            toast({ variant: "destructive", title: "Invalid PIN", description: "PIN must be between 4 and 6 digits." });
        }
    }
    
    const handleLogout = () => {
        setIsLoggedIn(false);
        toast({ title: "Logged Out", description: "You have been successfully logged out." });
    }
    
    const simulateSwap = () => {
        const from = parseFloat(fromAmount) || 0;
        const mockRate = 0.00001;
        setToAmount((from * mockRate).toFixed(8));
        toast({ title: "Swap Simulated", description: "This is a mock swap. The real feature will be in the full app." });
    }
    
    const ethAmountForPurchase = ethPrice ? (parseFloat(GTPS_PRICE_USD) / ethPrice).toFixed(5) : '...';

    return (
        <Card className="shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/30">
            <CardHeader className="text-center">
                <CardTitle>Wallet & Purchase</CardTitle>
                <Button onClick={connectWallet} variant="secondary">Connect Optimism Wallet</Button>
                {account && <p className="text-sm text-muted-foreground pt-2 break-all px-2">Connected: {account}</p>}
                <div id="balance" className="text-2xl text-primary font-bold pt-2">GTPS Balance: {balance}</div>
            </CardHeader>
            <CardContent className="space-y-8">
                <Separator />
                <div className="space-y-4">
                    <h3 className="text-xl font-headline text-center">Purchase 500 GTPS</h3>
                    <Label htmlFor="walletAddr">Your Optimism Wallet Address</Label>
                    <Input id="walletAddr" placeholder="Connect your wallet to see your address" value={account} readOnly />
                    <Button onClick={handleCryptoPurchase} className="w-full" disabled={isLoading}>
                         {isLoading ? <Loader2 className="animate-spin" /> : `Pay ~${ethAmountForPurchase} ETH (US$20)`}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                        Alternatively, use PayPal and email your proof of purchase.
                    </p>
                    <div className="flex justify-center gap-4 text-sm">
                         <a href={paypalLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">PayPal</a>
                         <span className='text-muted-foreground'>|</span>
                         <a href={proofEmail} className="text-primary hover:underline">Email Proof</a>
                    </div>
                     <p className='text-center text-sm text-muted-foreground break-all px-2'>Direct Crypto to: {cryptoPaymentAddress}</p>
                </div>

                <Separator />

                <div className="space-y-4 text-center">
                    <h3 className="text-xl font-headline">Claim Your 8000 AGT</h3>
                    <Button onClick={generateClaimCode} className="w-full">Generate Claim Code (If Balance &gt;= 500)</Button>
                    {claimCode && (
                        <div id="claimCode" className="p-4 bg-secondary rounded-lg">
                           <p>Your Code: <strong className="text-primary">{claimCode}</strong></p>
                           <p className="text-xs text-muted-foreground">Use this code on the Claim AGT page.</p>
                        </div>
                    )}
                </div>

                <Separator />
                
                <div className="bg-primary/10 p-4 rounded-lg space-y-4">
                    <h3 className="text-xl font-headline text-center">🔄 Crypto Swap/Exchange (Demo)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                        <div className='space-y-2'>
                           <Label htmlFor='fromAmt'>From Amount</Label>
                           <Input id="fromAmt" type="number" placeholder="From: GTPS Amount" value={fromAmount} onChange={(e) => setFromAmount(e.target.value)} />
                        </div>
                        <div className='space-y-2'>
                            <Label>Conversion</Label>
                             <Select defaultValue="gtps-btc">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select currency" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="gtps-btc">GTPS to BTC</SelectItem>
                                    <SelectItem value="gtps-btcyt">GTPS to BTCYT</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className='space-y-2'>
                           <Label htmlFor='toAmt'>To Amount</Label>
                           <Input id="toAmt" placeholder="To: Amount" value={toAmount} readOnly />
                     </div>
                    <Button onClick={simulateSwap} className="w-full">Swap</Button>
                    <p className="text-xs text-muted-foreground text-center">Full version coming soon.</p>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                 <Dialog open={showPinModal} onOpenChange={setShowPinModal}>
                    <DialogTrigger asChild>
                        {isLoggedIn ? (
                             <Button onClick={handleLogout} variant="outline">Logout</Button>
                        ) : (
                            <Button variant="outline">Login with PIN</Button>
                        )}
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Secure PIN Login</DialogTitle>
                            <DialogDescription>Enter a 4 to 6 digit PIN to secure your session.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <Input 
                                type="password" 
                                placeholder="Enter 4-6 digit PIN"
                                maxLength={6}
                                value={pin}
                                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} 
                            />
                            <Button onClick={handlePinLogin} className="w-full">Login</Button>
                        </div>
                    </DialogContent>
                </Dialog>
                <div className="flex justify-center gap-4 text-sm">
                    <a href="https://bitcoinayt.world" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Bitcoinayt.world</a>
                    <a href="https://twofuture.world" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TwoFuture.world</a>
                </div>
                 <a href={`https://optimistic.etherscan.io/token/${gtpsContractAddress}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">View GTPS Contract</a>
            </CardFooter>
        </Card>
    );
}
