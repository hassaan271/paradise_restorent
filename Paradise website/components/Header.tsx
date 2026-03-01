'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { useRouter } from 'next/router';
import clsx from 'clsx';

const NAV_LINKS = [
    { href: '/#about', label: 'Our Story' },
    { href: '/#menu', label: 'Menu' },
    { href: '/#branches', label: 'Locations' },
    { href: '/#contact', label: 'Contact' },
    { href: '/careers', label: 'Careers' },
];

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu on route change
    useEffect(() => { setMenuOpen(false); }, [router.asPath]);

    return (
        <header
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                scrolled
                    ? 'bg-paradise-dark/95 backdrop-blur-md shadow-xl shadow-black/20'
                    : 'bg-transparent'
            )}
            role="banner"
        >
            <nav
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3 group"
                    aria-label="Paradise Restaurant — Home"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-saffron flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
                        <span className="text-xl" aria-hidden="true">🍚</span>
                    </div>
                    <div>
                        <span className="block font-display font-bold text-white text-lg leading-none">
                            Paradise
                        </span>
                        <span className="block text-xs text-saffron-300 leading-none tracking-wider">
                            Restaurant
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <ul className="hidden lg:flex items-center gap-1" role="list">
                    {NAV_LINKS.map(({ href, label }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className={clsx(
                                    'nav-link px-4 py-2 rounded-lg dark:!text-gray-200',
                                    router.asPath === href && 'active text-paradise-saffron'
                                )}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme toggle */}
                    <button
                        id="theme-toggle"
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {theme === 'dark' ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        )}
                    </button>

                    {/* Find Nearest CTA */}
                    <Link
                        href="/#branches"
                        id="find-nearest-cta"
                        className="hidden md:flex btn-primary text-sm py-2 px-4"
                    >
                        📍 Find Nearest Paradise
                    </Link>

                    {/* Book a Table */}
                    <Link
                        href="/#reservation"
                        id="book-table-cta"
                        className="hidden lg:flex btn-secondary text-sm py-2 px-4"
                    >
                        🗓 Book a Table
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        id="mobile-menu-toggle"
                        className="lg:hidden p-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
                        onClick={() => setMenuOpen(o => !o)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label="Toggle navigation menu"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                ref={menuRef}
                className={clsx(
                    'lg:hidden bg-paradise-dark/98 backdrop-blur-xl border-t border-white/10 transition-all duration-300 overflow-hidden',
                    menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                )}
                aria-hidden={!menuOpen}
            >
                <div className="px-4 py-6 space-y-2">
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className="block px-4 py-3 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white font-medium transition-all duration-200"
                        >
                            {label}
                        </Link>
                    ))}
                    <div className="pt-4 space-y-2">
                        <Link href="/#branches" className="btn-primary w-full text-sm py-3 justify-center">
                            📍 Find Nearest Paradise
                        </Link>
                        <Link href="/#reservation" className="btn-secondary w-full text-sm py-3 justify-center">
                            🗓 Book a Table
                        </Link>
                        <Link
                            href="https://www.swiggy.com/city/hyderabad/paradise-food-court"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline w-full text-sm py-3 justify-center"
                        >
                            🛵 Order Online
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
