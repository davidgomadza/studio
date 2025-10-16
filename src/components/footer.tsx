import Link from "next/link";

const footerNavs = [
    { href: '/', label: 'Home' },
    { href: '/book-of-agt', label: 'The Book of AGT' },
    { href: '/purchase', label: 'Buy GTPS' },
    { href: '/claim', label: 'Claim AGT' },
];

const externalLinks = [
    { href: 'https://bitcoinayt.world', label: 'BitcoinAYT' },
    { href: 'https://twofuture.world', label: 'TwoFuture' },
]

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
                <h3 className="text-lg font-bold font-headline">AGT</h3>
                <p className="text-sm text-muted-foreground mt-2">Live On-Earth Forever.</p>
            </div>
            <div className="md:col-span-1">
                <h4 className="font-semibold">Navigation</h4>
                <ul className="mt-4 space-y-2">
                    {footerNavs.map(link => (
                         <li key={link.href}>
                            <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="md:col-span-1">
                 <h4 className="font-semibold">Our Network</h4>
                 <ul className="mt-4 space-y-2">
                    {externalLinks.map(link => (
                         <li key={link.href}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="md:col-span-1">
                 <h4 className="font-semibold">Legal</h4>
                <ul className="mt-4 space-y-2">
                    <li><p className="text-sm text-muted-foreground">© {new Date().getFullYear()} On-Earth Forever Champagne</p></li>
                </ul>
            </div>
        </div>
      </div>
    </footer>
  );
}
