'use client';
import { useState, useMemo } from 'react';
import SearchBar from '@/components/SearchBar';
import MenuItemCard from '@/components/MenuItem';
import clsx from 'clsx';

type MenuCategory = {
    id: string;
    category: string;
    icon: string;
    items: any[];
};

interface MenuListProps {
    data: MenuCategory[];
}

const PRICE_RANGES = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under ₹150', min: 0, max: 150 },
    { label: '₹150–₹300', min: 150, max: 300 },
    { label: '₹300–₹500', min: 300, max: 500 },
    { label: 'Above ₹500', min: 500, max: Infinity },
];

export default function MenuList({ data }: MenuListProps) {
    const [search, setSearch] = useState('');
    const [activeCategory, setCategory] = useState('all');
    const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
    const [priceRange, setPriceRange] = useState(0); // index into PRICE_RANGES
    const [view, setView] = useState<'grid' | 'list'>('grid');

    const filtered = useMemo(() => {
        const range = PRICE_RANGES[priceRange];
        const q = search.toLowerCase().trim();

        return data
            .filter(cat => activeCategory === 'all' || cat.id === activeCategory)
            .map(cat => ({
                ...cat,
                items: cat.items.filter(item => {
                    if (dietFilter === 'veg' && !item.veg) return false;
                    if (dietFilter === 'nonveg' && item.veg) return false;
                    if (item.price_inr < range.min || item.price_inr > range.max) return false;
                    if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) return false;
                    return true;
                }),
            }))
            .filter(cat => cat.items.length > 0);
    }, [data, search, activeCategory, dietFilter, priceRange]);

    const totalItems = filtered.reduce((s, c) => s + c.items.length, 0);

    return (
        <section id="menu" className="py-20 bg-paradise-cream dark:bg-gray-950" aria-labelledby="menu-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <p className="section-subtitle">Authentic Hyderabadi Cuisine</p>
                    <h2 id="menu-heading" className="section-title mb-4">Our Menu</h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        From the iconic dum biryani to traditional Hyderabadi sweets — every dish
                        crafted with recipes perfected over 70 years.
                    </p>
                </div>

                {/* Filters Row */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-md mb-8 space-y-4">
                    {/* Search */}
                    <SearchBar
                        id="menu-search"
                        value={search}
                        onChange={setSearch}
                        placeholder="Search dishes, e.g. Biryani, Kebab, Haleem…"
                    />

                    <div className="flex flex-wrap gap-3 items-center justify-between">
                        {/* Diet Filter */}
                        <div className="flex items-center gap-2" role="group" aria-label="Dietary filter">
                            {(['all', 'veg', 'nonveg'] as const).map(d => (
                                <button
                                    key={d}
                                    id={`diet-filter-${d}`}
                                    onClick={() => setDietFilter(d)}
                                    className={clsx(
                                        'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                                        dietFilter === d
                                            ? d === 'veg'
                                                ? 'bg-green-600 text-white'
                                                : d === 'nonveg'
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-paradise-dark text-white dark:bg-white dark:text-paradise-dark'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    )}
                                    aria-pressed={dietFilter === d}
                                >
                                    {d === 'all' ? '🍽 All' : d === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                                </button>
                            ))}
                        </div>

                        {/* Price Filter */}
                        <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Price range filter">
                            {PRICE_RANGES.map((r, i) => (
                                <button
                                    key={r.label}
                                    id={`price-filter-${i}`}
                                    onClick={() => setPriceRange(i)}
                                    className={clsx(
                                        'px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200',
                                        priceRange === i
                                            ? 'bg-paradise-saffron text-white shadow-sm'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    )}
                                    aria-pressed={priceRange === i}
                                >
                                    {r.label}
                                </button>
                            ))}
                        </div>

                        {/* View toggle */}
                        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                            <button
                                id="view-grid"
                                onClick={() => setView('grid')}
                                className={clsx('p-2 rounded-lg transition-all', view === 'grid' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-gray-700')}
                                aria-label="Grid view"
                                aria-pressed={view === 'grid'}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </button>
                            <button
                                id="view-list"
                                onClick={() => setView('list')}
                                className={clsx('p-2 rounded-lg transition-all', view === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-gray-700')}
                                aria-label="List view"
                                aria-pressed={view === 'list'}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide" role="tablist" aria-label="Menu categories">
                    <button
                        id="cat-tab-all"
                        role="tab"
                        onClick={() => setCategory('all')}
                        aria-selected={activeCategory === 'all'}
                        className={clsx(
                            'flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                            activeCategory === 'all'
                                ? 'bg-paradise-saffron text-white shadow-md shadow-saffron-400/30'
                                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-saffron-50 dark:hover:bg-gray-800 shadow-sm'
                        )}
                    >
                        🍽 All Categories
                    </button>
                    {data.map(cat => (
                        <button
                            key={cat.id}
                            id={`cat-tab-${cat.id}`}
                            role="tab"
                            onClick={() => setCategory(cat.id)}
                            aria-selected={activeCategory === cat.id}
                            className={clsx(
                                'flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                                activeCategory === cat.id
                                    ? 'bg-paradise-saffron text-white shadow-md shadow-saffron-400/30'
                                    : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-saffron-50 dark:hover:bg-gray-800 shadow-sm'
                            )}
                        >
                            {cat.icon} {cat.category}
                        </button>
                    ))}
                </div>

                {/* Results count */}
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6" aria-live="polite">
                    {totalItems === 0
                        ? 'No dishes found. Try adjusting filters.'
                        : `Showing ${totalItems} dish${totalItems !== 1 ? 'es' : ''}`}
                </p>

                {/* Menu Content */}
                {filtered.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="text-6xl mb-4" aria-hidden="true">🍽</div>
                        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No dishes found</h3>
                        <p className="text-gray-500">Try adjusting your search or filters</p>
                        <button
                            onClick={() => { setSearch(''); setCategory('all'); setDietFilter('all'); setPriceRange(0); }}
                            className="mt-6 btn-primary"
                        >
                            Clear All Filters
                        </button>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {filtered.map(cat => (
                            <div key={cat.id} role="tabpanel" aria-labelledby={`cat-tab-${cat.id}`}>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-3xl" aria-hidden="true">{cat.icon}</span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-paradise-dark dark:text-white">{cat.category}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{cat.items.length} items</p>
                                    </div>
                                    <div className="flex-1 h-px bg-gradient-to-r from-gray-200 dark:from-gray-700 to-transparent ml-4" />
                                </div>

                                {view === 'grid' ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                        {cat.items.map(item => (
                                            <MenuItemCard key={item.id} item={item} view="grid" />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {cat.items.map(item => (
                                            <MenuItemCard key={item.id} item={item} view="list" />
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
