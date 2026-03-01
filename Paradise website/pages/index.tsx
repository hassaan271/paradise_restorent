import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MenuList from '@/components/MenuList';
import BranchMap from '@/components/BranchMap';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import menuData from '@/data/menu.json';
import branchesData from '@/data/branches.json';
import { useInView } from 'react-intersection-observer';
import clsx from 'clsx';

const AWARDS = [
    { icon: '🏆', title: 'Asia Food Congress', subtitle: 'Best Biryani Restaurant' },
    { icon: '🥇', title: 'Golden Spoon Award', subtitle: 'India Food Forum 2018' },
    { icon: '📖', title: 'Limca Book of Records', subtitle: '90 Lakh Biryanis (2018)' },
    { icon: '🎖', title: 'Pride of Telangana', subtitle: 'Cultural Excellence Award' },
];

const JSONLD_LOCAL = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: 'Paradise Food Court',
    url: 'https://www.paradisefoodcourt.in',
    description: 'Hyderabad\'s most iconic biryani restaurant since 1953. Authentic Hyderabadi dum biryani, kebabs, and traditional cuisine.',
    telephone: '+91-40-27803344',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Paradise Lane, M.G. Road',
        addressLocality: 'Secunderabad',
        addressRegion: 'Telangana',
        postalCode: '500003',
        addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 17.4399, longitude: 78.4983 },
    openingHours: 'Mo-Su 07:00-23:00',
    servesCuisine: ['Hyderabadi', 'Indian', 'Biryani'],
    hasMap: 'https://maps.google.com/?q=Paradise+Food+Court+Secunderabad',
    priceRange: '₹₹',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.5', reviewCount: '50000' },
};

type Props = {
    menu: typeof menuData;
    branches: typeof branchesData;
};

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    return (
        <div
            ref={ref}
            className={clsx(
                'transition-all duration-700',
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                className
            )}
        >
            {children}
        </div>
    );
}

export default function Home({ menu, branches }: Props) {
    return (
        <>
            <Head>
                <title>Paradise Restaurant — Hyderabad&apos;s Iconic Biryani Since 1953</title>
                <meta name="description" content="Discover Paradise Restaurant — Hyderabad's legendary biryani since 1953. Authentic Hyderabadi dum biryani, kebabs, and traditional cuisine at 50+ locations across India. Book a table or order online." />
                <meta name="keywords" content="Paradise biryani, Hyderabadi biryani, Paradise restaurant Hyderabad, dum biryani, Hyderabad food, Paradise food court" />
                <meta property="og:title" content="Paradise Restaurant — Hyderabad's Iconic Biryani Since 1953" />
                <meta property="og:description" content="Seven decades of authentic Hyderabadi biryani. 50+ locations across India. Book a table or order online." />
                <meta property="og:image" content="/images/og-image.jpg" />
                <meta property="og:type" content="restaurant" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://www.paradisefoodcourt.in" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD_LOCAL) }}
                />
            </Head>

            <Header />

            <main id="main-content">
                {/* Hero */}
                <Hero />

                {/* About / Story */}
                <section id="about" className="py-20 bg-white dark:bg-gray-900" aria-labelledby="about-heading">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <AnimatedSection>
                                <p className="section-subtitle">Our Heritage</p>
                                <h2 id="about-heading" className="section-title mb-6">A Legacy Born in 1953</h2>
                                <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                    <p>
                                        Paradise began as a humble canteen inside the iconic <em>Paradise Cinema</em> in
                                        Secunderabad in 1953, serving Irani chai, samosas, and Osmania biscuits to
                                        moviegoers. By the early 1960s, a 100-seat restaurant was born, and the
                                        legendary Hyderabadi dum biryani became its centrepiece.
                                    </p>
                                    <p>
                                        In 1978, Mr. A. Hemati took the helm and transformed Paradise into a modern
                                        culinary institution. Though the cinema closed in 1987, the restaurant&apos;s flame
                                        burned brighter than ever. By 2016, a professional management team charted an
                                        ambitious expansion plan.
                                    </p>
                                    <p>
                                        Today, Paradise spans <strong className="text-paradise-dark dark:text-white">50+ outlets across 13 cities in 6 states</strong>,
                                        with plans to reach 500 restaurants by 2027 — while keeping the original
                                        recipe and soul intact.
                                    </p>
                                </div>
                                <div className="flex gap-4 mt-8 flex-wrap">
                                    <a href="/#menu" className="btn-primary">Explore Menu</a>
                                    <a href="/#branches" className="btn-outline">Find a Branch</a>
                                </div>
                            </AnimatedSection>

                            {/* Timeline */}
                            <AnimatedSection>
                                <div className="relative pl-8 space-y-6 border-l-2 border-paradise-saffron/30">
                                    {[
                                        { year: '1953', event: 'Founded as a canteen at Paradise Cinema, Secunderabad' },
                                        { year: '1960s', event: 'Opens a 100-seater restaurant; Hyderabadi biryani added to menu' },
                                        { year: '1978', event: 'Mr. A. Hemati modernises the restaurant for a new era' },
                                        { year: '1996', event: 'Major restructuring and renovation; new outlets open' },
                                        { year: '2006', event: 'Full computerisation of operations across all outlets' },
                                        { year: '2016', event: 'Professional management; aggressive expansion strategy launched' },
                                        { year: '2018', event: 'Limca Book of Records: 90 Lakh biryanis served; Golden Spoon Award' },
                                        { year: '2025+', event: '50+ outlets, 13 cities; targeting 500 restaurants by 2027' },
                                    ].map(({ year, event }, i) => (
                                        <div key={i} className="relative">
                                            <div className="absolute -left-[41px] w-4 h-4 rounded-full bg-paradise-saffron border-4 border-white dark:border-gray-900 shadow-sm" />
                                            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 hover:shadow-md transition-shadow">
                                                <span className="text-paradise-saffron font-bold text-sm">{year}</span>
                                                <p className="text-paradise-dark dark:text-gray-200 text-sm mt-0.5">{event}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>

                {/* Awards */}
                <section id="awards" className="py-16 bg-gradient-paradise text-white" aria-labelledby="awards-heading">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10">
                            <h2 id="awards-heading" className="font-display text-3xl font-bold text-white mb-3">Recognition & Awards</h2>
                            <p className="text-gray-300">
                                Our flavours have earned India&apos;s highest culinary honours.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {AWARDS.map(award => (
                                <div key={award.title} className="card-glass p-6 text-center group hover:scale-105 transition-transform">
                                    <div className="text-4xl mb-3 group-hover:animate-float" aria-hidden="true">{award.icon}</div>
                                    <h3 className="font-bold text-white text-sm mb-1">{award.title}</h3>
                                    <p className="text-gray-300 text-xs">{award.subtitle}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Menu */}
                <MenuList data={menu as any} />

                {/* Branches / Map */}
                <BranchMap branches={branches as any} />

                {/* Reservation + Contact */}
                <section id="contact" className="py-20 bg-paradise-cream dark:bg-gray-950" aria-labelledby="contact-heading">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="section-subtitle">Get in Touch</p>
                            <h2 id="contact-heading" className="section-title mb-4">Book, Order, or Connect</h2>
                            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
                                Reserve a table for your celebrations, bulk / corporate orders, or just say hello.
                            </p>
                        </div>

                        <div id="reservation" className="grid lg:grid-cols-2 gap-10">
                            {/* Reservation */}
                            <div className="card p-8">
                                <ContactForm mode="reservation" />
                            </div>

                            {/* Contact + Order */}
                            <div className="space-y-6">
                                <div className="card p-8">
                                    <ContactForm mode="contact" />
                                </div>
                                {/* Order Online CTAs */}
                                <div className="card p-6">
                                    <h3 className="font-bold text-paradise-dark dark:text-white mb-4 text-lg">🛵 Order Online</h3>
                                    <div className="space-y-3">
                                        {[
                                            { name: 'Swiggy', href: 'https://www.swiggy.com/city/hyderabad/paradise-food-court', color: 'bg-orange-500 hover:bg-orange-600' },
                                            { name: 'Zomato', href: 'https://www.zomato.com/hyderabad/paradise-food-court', color: 'bg-red-500 hover:bg-red-600' },
                                        ].map(partner => (
                                            <a
                                                key={partner.name}
                                                href={partner.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                id={`order-${partner.name.toLowerCase()}`}
                                                className={`flex items-center justify-between w-full px-5 py-4 rounded-xl text-white font-semibold transition-all ${partner.color} hover:-translate-y-0.5 shadow-md`}
                                            >
                                                <span>Order on {partner.name}</span>
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Franchise + Careers teaser */}
                <section className="py-20 bg-white dark:bg-gray-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Franchise */}
                            <div className="card p-8 bg-gradient-to-br from-paradise-dark to-green-950 text-white">
                                <div className="text-4xl mb-4" aria-hidden="true">🤝</div>
                                <h3 className="font-display text-2xl font-bold mb-3">Franchise with Paradise</h3>
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    Be part of India&apos;s most iconic biryani story. Our franchise model offers
                                    full support — training, recipes, supply chain, and marketing.
                                </p>
                                <a href="/franchise" className="btn-primary">Enquire Now →</a>
                            </div>

                            {/* Careers */}
                            <div className="card p-8 bg-gradient-to-br from-saffron-900 to-paradise-dark text-white">
                                <div className="text-4xl mb-4" aria-hidden="true">💼</div>
                                <h3 className="font-display text-2xl font-bold mb-3">Careers at Paradise</h3>
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    From culinary artists to marketing professionals — join a team that&apos;s
                                    scaling to 500 restaurants while keeping the craft alive.
                                </p>
                                <a href="/careers" className="btn-outline border-white/40 text-white hover:bg-white hover:text-paradise-dark">
                                    View Openings →
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export const getStaticProps: GetStaticProps = async () => {
    return {
        props: {
            menu: menuData,
            branches: branchesData,
        },
    };
};
