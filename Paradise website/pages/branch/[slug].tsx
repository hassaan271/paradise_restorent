import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import MenuList from '@/components/MenuList';
import branchesData from '@/data/branches.json';
import menuData from '@/data/menu.json';
import clsx from 'clsx';

type Branch = typeof branchesData[0];

interface BranchPageProps {
    branch: Branch;
    branchMenu: typeof menuData;
}

export default function BranchPage({ branch, branchMenu }: BranchPageProps) {
    const [open, close] = branch.hours.split('-');

    const JSONLD = {
        '@context': 'https://schema.org',
        '@type': 'FoodEstablishment',
        name: branch.name,
        address: {
            '@type': 'PostalAddress',
            streetAddress: branch.address,
            addressLocality: branch.city,
            addressRegion: branch.state,
            addressCountry: branch.country,
        },
        telephone: branch.phone,
        openingHours: `Mo-Su ${branch.hours.replace('-', '-')}`,
        ...(branch.lat && branch.lon ? {
            geo: { '@type': 'GeoCoordinates', latitude: branch.lat, longitude: branch.lon }
        } : {}),
        servesCuisine: ['Hyderabadi', 'Indian'],
        priceRange: '₹₹',
    };

    return (
        <>
            <Head>
                <title>{branch.name} — Paradise Restaurant | Hours, Menu & Directions</title>
                <meta name="description" content={`Visit ${branch.name} at ${branch.address}. Open ${open} – ${close}. Call ${branch.phone}. Order online via Swiggy & Zomato.`} />
                <meta property="og:title" content={`${branch.name} — Paradise Restaurant`} />
                <meta property="og:type" content="restaurant" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href={`https://www.paradisefoodcourt.in/branch/${branch.slug}`} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />
            </Head>

            <Header />

            <main id="main-content" className="pt-20">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="bg-paradise-cream dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                    <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm" role="list">
                        <li><Link href="/" className="text-gray-500 hover:text-paradise-saffron transition-colors">Home</Link></li>
                        <li className="text-gray-300 dark:text-gray-600" aria-hidden="true">/</li>
                        <li><Link href="/#branches" className="text-gray-500 hover:text-paradise-saffron transition-colors">Locations</Link></li>
                        <li className="text-gray-300 dark:text-gray-600" aria-hidden="true">/</li>
                        <li className="text-paradise-saffron font-medium" aria-current="page">{branch.name}</li>
                    </ol>
                </nav>

                {/* Hero */}
                <section className="bg-gradient-paradise text-white py-16" aria-labelledby="branch-heading">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            <div>
                                {/* Type badge */}
                                <span className={clsx(
                                    'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold mb-4',
                                    branch.type === 'flagship'
                                        ? 'bg-paradise-gold/30 text-yellow-300'
                                        : branch.type === 'cloud-kitchen'
                                            ? 'bg-blue-500/20 text-blue-300'
                                            : 'bg-green-500/20 text-green-300'
                                )}>
                                    {branch.type === 'flagship' ? '⭐ Flagship Location' : branch.type === 'cloud-kitchen' ? '☁ Cloud Kitchen' : '🍽 Full Restaurant'}
                                </span>

                                <h1 id="branch-heading" className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                                    {branch.name}
                                </h1>

                                <p className="text-gray-300 text-lg mb-6">{branch.address}</p>

                                <div className="grid grid-cols-2 gap-5 mb-8">
                                    {[
                                        { icon: '⏰', label: 'Hours', value: `${open} – ${close}` },
                                        { icon: '📞', label: 'Phone', value: branch.phone },
                                        { icon: '📍', label: 'City', value: `${branch.city}, ${branch.state}` },
                                        { icon: '🌐', label: 'Country', value: branch.country },
                                    ].map(({ icon, label, value }) => (
                                        <div key={label} className="glass rounded-xl px-4 py-3">
                                            <div className="text-xs text-gray-400 mb-1">{icon} {label}</div>
                                            <div className="text-white font-medium text-sm">{value}</div>
                                        </div>
                                    ))}
                                </div>

                                {branch.notes && (
                                    <div className="bg-white/10 rounded-xl px-4 py-3 mb-6">
                                        <p className="text-sm text-gray-200 flex items-start gap-2">
                                            <span aria-hidden="true">ℹ️</span>
                                            {branch.notes}
                                        </p>
                                    </div>
                                )}

                                {/* CTAs */}
                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href={branch.google_maps}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="branch-directions"
                                        className="btn-primary"
                                    >
                                        📍 Get Directions
                                    </a>
                                    {(branch as any).swiggy_link && (
                                        <a href={(branch as any).swiggy_link} target="_blank" rel="noopener noreferrer"
                                            id="branch-swiggy" className="btn-outline border-white/30 text-white hover:bg-white hover:text-paradise-dark">
                                            🛵 Swiggy
                                        </a>
                                    )}
                                    {(branch as any).zomato_link && (
                                        <a href={(branch as any).zomato_link} target="_blank" rel="noopener noreferrer"
                                            id="branch-zomato" className="btn-outline border-white/30 text-white hover:bg-white hover:text-paradise-dark">
                                            🛵 Zomato
                                        </a>
                                    )}
                                    {branch.phone && (
                                        <a href={`tel:${branch.phone}`} id="branch-call"
                                            className="btn-ghost text-white hover:bg-white/10">
                                            📞 Call Now
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Map preview */}
                            {branch.lat && branch.lon && (
                                <div className="glass rounded-2xl overflow-hidden h-72 lg:h-96">
                                    <iframe
                                        title={`Map for ${branch.name}`}
                                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${branch.lon - 0.008},${branch.lat - 0.006},${branch.lon + 0.008},${branch.lat + 0.006}&layer=mapnik&marker=${branch.lat},${branch.lon}`}
                                        width="100%"
                                        height="100%"
                                        loading="lazy"
                                        allowFullScreen
                                        style={{ border: 0, filter: 'hue-rotate(15deg) saturate(1.2)' }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Delivery Partners */}
                {(branch as any).delivery_partners?.length > 0 && (
                    <section className="bg-paradise-cream dark:bg-gray-950 py-8 border-b border-gray-200 dark:border-gray-800">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 flex-wrap">
                            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Order via:</span>
                            {(branch as any).delivery_partners.map((partner: string) => (
                                <span key={partner} className="px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium text-paradise-dark dark:text-white shadow-sm">
                                    🛵 {partner}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Branch Menu */}
                {branchMenu.length > 0 && (
                    <div className="py-4">
                        <MenuList data={branchMenu as any} />
                    </div>
                )}

                {/* Reservation form */}
                <section className="py-16 bg-white dark:bg-gray-900">
                    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="card p-8">
                            <ContactForm mode="reservation" branchName={branch.name} />
                        </div>
                    </div>
                </section>

                {/* Back link */}
                <div className="py-8 text-center bg-paradise-cream dark:bg-gray-950">
                    <Link href="/#branches" className="btn-outline">
                        ← Back to All Locations
                    </Link>
                </div>
            </main>

            <Footer />
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: branchesData.map(b => ({ params: { slug: b.slug } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const branch = branchesData.find(b => b.slug === params?.slug);
    if (!branch) return { notFound: true };

    const branchMenu = menuData.filter(cat =>
        (branch.menu_ids as string[]).includes(cat.id)
    );

    return { props: { branch, branchMenu } };
};
