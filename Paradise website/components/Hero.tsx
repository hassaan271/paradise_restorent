import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Hero() {
    const videoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('opacity-100');
                    el.classList.remove('opacity-0');
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden bg-paradise-dark"
            aria-label="Hero section — Paradise Restaurant"
        >
            {/* Background Pattern */}
            <div
                className="absolute inset-0 bg-noise opacity-40"
                style={{
                    backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(245,131,31,0.18) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 20%, rgba(26,92,46,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(212,164,34,0.1) 0%, transparent 40%)
          `,
                }}
                aria-hidden="true"
            />

            {/* Decorative circles */}
            <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-saffron-500/10 blur-3xl animate-pulse-slow" aria-hidden="true" />
            <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-green-700/10 blur-3xl animate-pulse-slow" aria-hidden="true" style={{ animationDelay: '1.5s' }} />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left — Content */}
                    <div ref={videoRef} className="opacity-0 transition-opacity duration-1000">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 bg-paradise-saffron/15 border border-paradise-saffron/30 rounded-full px-4 py-2 mb-6">
                            <span className="w-2 h-2 rounded-full bg-paradise-saffron animate-pulse" aria-hidden="true" />
                            <span className="text-paradise-saffron text-sm font-semibold tracking-wide">
                                Since 1953 · Secunderabad
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            Hyderabad's
                            <span className="block text-gradient"> Soul on a </span>
                            <span className="block">Plate</span>
                        </h1>

                        <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
                            Seven decades of authentic Hyderabadi biryani, slow-cooked to perfection
                            in the dum tradition. Over 70 lakh biryanis served and counting.
                        </p>

                        {/* CTA Group */}
                        <div className="flex flex-wrap gap-4 mb-10">
                            <Link
                                href="/#reservation"
                                id="hero-book-table"
                                className="btn-primary text-base px-8 py-4"
                            >
                                🗓 Book a Table
                            </Link>
                            <Link
                                href="/#menu"
                                id="hero-view-menu"
                                className="btn-outline text-base px-8 py-4 border-white/30 text-white hover:bg-white hover:text-paradise-dark"
                            >
                                🍽 Explore Menu
                            </Link>
                            <a
                                href="https://www.swiggy.com/city/hyderabad/paradise-food-court"
                                target="_blank"
                                rel="noopener noreferrer"
                                id="hero-order-online"
                                className="btn-ghost text-base px-8 py-4 text-gray-300 hover:text-white"
                            >
                                🛵 Order Online →
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                            {[
                                { value: '70+', label: 'Years of Legacy' },
                                { value: '50+', label: 'Outlets Across India' },
                                { value: '90L+', label: 'Biryanis Served (2018)' },
                            ].map(stat => (
                                <div key={stat.value}>
                                    <div className="text-2xl font-bold text-paradise-saffron mb-1">{stat.value}</div>
                                    <div className="text-xs text-gray-400 leading-snug">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Image */}
                    <div className="relative lg:block hidden">
                        <div className="relative w-full h-[520px] rounded-3xl overflow-hidden shadow-2xl shadow-paradise-saffron/20 animate-float">
                            {/* Plate glow effect */}
                            <div
                                className="absolute inset-0 rounded-3xl"
                                style={{
                                    background: 'radial-gradient(circle at center, rgba(245,131,31,0.3) 0%, transparent 70%)',
                                }}
                                aria-hidden="true"
                            />
                            <Image
                                src="/images/hero-biryani.jpg"
                                alt="Paradise Restaurant signature Hyderabadi Chicken Dum Biryani — steaming aromatic rice with succulent chicken"
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 1280px) 50vw, 640px"
                            />
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -top-6 -right-6 glass rounded-2xl px-5 py-4 text-white shadow-xl">
                            <div className="text-2xl font-bold">🏆</div>
                            <div className="text-xs font-semibold mt-1">Asia Food Congress</div>
                            <div className="text-xs text-saffron-300">Best Biryani Award</div>
                        </div>

                        {/* Floating mini card */}
                        <div className="absolute -bottom-4 -left-6 glass rounded-2xl px-5 py-4 text-white shadow-xl flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-saffron flex items-center justify-center text-lg">⭐</div>
                            <div>
                                <div className="text-sm font-bold">4.5 / 5</div>
                                <div className="text-xs text-gray-300">50,000+ Reviews</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400" aria-hidden="true">
                <div className="w-0.5 h-8 bg-gradient-to-b from-transparent to-paradise-saffron/60 rounded-full" />
                <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </section>
    );
}
