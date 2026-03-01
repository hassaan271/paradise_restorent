import Link from 'next/link';

const FOOTER_LINKS = {
    'Explore': [
        { href: '/#about', label: 'Our Story' },
        { href: '/#menu', label: 'Full Menu' },
        { href: '/#branches', label: 'Locations' },
        { href: '/#awards', label: 'Awards' },
    ],
    'Visit Us': [
        { href: '/#reservation', label: 'Book a Table' },
        { href: '/#order', label: 'Order Online' },
        { href: '/#contact', label: 'Contact Us' },
        { href: '/careers', label: 'Careers' },
    ],
    'Business': [
        { href: '/franchise', label: 'Franchise Enquiry' },
        { href: '/careers', label: 'Work With Us' },
        { href: '/#contact', label: 'Corporate Orders' },
    ],
};

const DELIVERY_PARTNERS = [
    { name: 'Swiggy', href: 'https://www.swiggy.com/city/hyderabad/paradise-food-court', emoji: '🛵' },
    { name: 'Zomato', href: 'https://www.zomato.com/hyderabad/paradise-food-court', emoji: '🛵' },
];

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-paradise-dark text-gray-300" role="contentinfo">
            {/* Top Wave */}
            <div className="h-16 w-full overflow-hidden -mb-1">
                <svg viewBox="0 0 1440 64" className="w-full h-full text-paradise-cream dark:text-gray-950 fill-current" preserveAspectRatio="none">
                    <path d="M0,32 C360,64 720,0 1080,32 C1260,48 1380,56 1440,52 L1440,64 L0,64 Z" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-saffron flex items-center justify-center">
                                <span className="text-2xl" aria-hidden="true">🍚</span>
                            </div>
                            <div>
                                <h2 className="font-display font-bold text-white text-xl leading-none">Paradise</h2>
                                <p className="text-xs text-saffron-300 tracking-wider">Restaurant</p>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-6 max-w-xs">
                            Hyderabad&apos;s most iconic biryani since 1953. Over 70 years of authentic
                            flavour, now at 50+ locations across India.
                        </p>
                        {/* Delivery Partners */}
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Order online via</p>
                            <div className="flex gap-3">
                                {DELIVERY_PARTNERS.map(p => (
                                    <a
                                        key={p.name}
                                        href={p.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 rounded-xl bg-white/10 hover:bg-paradise-saffron/20 border border-white/10 hover:border-paradise-saffron/40 text-sm font-medium transition-all duration-200 hover:text-white"
                                        aria-label={`Order on ${p.name}`}
                                    >
                                        {p.emoji} {p.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
                        <div key={heading}>
                            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
                                {heading}
                            </h3>
                            <ul className="space-y-3" role="list">
                                {links.map(link => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm hover:text-paradise-saffron transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Awards Strip */}
                <div className="border-t border-white/10 pt-8 mb-8">
                    <div className="flex flex-wrap gap-4 items-center">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Recognised by</span>
                        {[
                            '🏆 Asia Food Congress — Best Biryani',
                            '🥇 Golden Spoon Award — India Food Forum 2018',
                            '📖 Limca Book of Records — 90 Lakh Biryanis (2018)',
                            '🎖 Pride of Telangana Award',
                        ].map(award => (
                            <span key={award} className="text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">{award}</span>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-500">
                        © {year} Paradise Food Court. All rights reserved. Est. 1953, Secunderabad.
                    </p>
                    <div className="flex gap-6">
                        {[
                            { href: '/privacy', label: 'Privacy Policy' },
                            { href: '/terms', label: 'Terms of Service' },
                            { href: '/sitemap.xml', label: 'Sitemap' },
                        ].map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-xs text-gray-500 hover:text-paradise-saffron transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
