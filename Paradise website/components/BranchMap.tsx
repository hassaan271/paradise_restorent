'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import SearchBar from '@/components/SearchBar';
import clsx from 'clsx';

const MapWithNoSSR = dynamic(() => import('@/components/LeafletMap'), {
    ssr: false, loading: () => (
        <div className="w-full h-[500px] rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse flex items-center justify-center">
            <span className="text-gray-400">Loading map…</span>
        </div>
    )
});

type Branch = {
    id: string;
    name: string;
    slug: string;
    address: string;
    city: string;
    state: string;
    country: string;
    phone: string;
    hours: string;
    lat: number | null;
    lon: number | null;
    notes: string;
    type: string;
    delivery_partners?: string[];
    google_maps: string;
    swiggy_link?: string;
    zomato_link?: string;
};

interface BranchMapProps {
    branches: Branch[];
}

const CITIES = ['All Cities', 'Hyderabad', 'Bengaluru', 'Chennai', 'Visakhapatnam', 'Vijayawada'];

export default function BranchMap({ branches }: BranchMapProps) {
    const [search, setSearch] = useState('');
    const [selectedCity, setCity] = useState('All Cities');
    const [selectedBranch, setSelected] = useState<Branch | null>(null);
    const [mapView, setMapView] = useState(true);

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        return branches.filter(b => {
            if (selectedCity !== 'All Cities' && b.city !== selectedCity) return false;
            if (q && !b.name.toLowerCase().includes(q) && !b.address.toLowerCase().includes(q) && !b.city.toLowerCase().includes(q)) return false;
            return true;
        });
    }, [branches, search, selectedCity]);

    return (
        <section id="branches" className="py-20 bg-white dark:bg-gray-900" aria-labelledby="branches-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <p className="section-subtitle">Find Us Near You</p>
                    <h2 id="branches-heading" className="section-title mb-4">Our Locations</h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        Paradise is in {[...new Set(branches.map(b => b.city))].length} cities across India, with {branches.length}+
                        outlets. Find your nearest Paradise and dine in or order online.
                    </p>
                </div>

                {/* Controls */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 mb-8 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <SearchBar
                            id="branch-search"
                            value={search}
                            onChange={setSearch}
                            placeholder="Search by city, area, or branch name…"
                            className="flex-1"
                        />
                        <div className="flex gap-2">
                            {/* Map/List toggle */}
                            <div className="flex items-center gap-1 bg-white dark:bg-gray-700 rounded-xl p-1 shadow-sm">
                                <button
                                    id="branch-map-view"
                                    onClick={() => setMapView(true)}
                                    className={clsx('flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all', mapView ? 'bg-paradise-saffron text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200')}
                                    aria-pressed={mapView}
                                >
                                    🗺 Map
                                </button>
                                <button
                                    id="branch-list-view"
                                    onClick={() => setMapView(false)}
                                    className={clsx('flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all', !mapView ? 'bg-paradise-saffron text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200')}
                                    aria-pressed={!mapView}
                                >
                                    📋 List
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* City filter */}
                    <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by city">
                        {CITIES.map(city => (
                            <button
                                key={city}
                                id={`city-filter-${city.replace(' ', '-').toLowerCase()}`}
                                onClick={() => setCity(city)}
                                className={clsx(
                                    'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                                    selectedCity === city
                                        ? 'bg-paradise-saffron text-white shadow-sm'
                                        : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-saffron-50 dark:hover:bg-gray-600 shadow-sm'
                                )}
                                aria-pressed={selectedCity === city}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6" aria-live="polite">
                    {filtered.length} location{filtered.length !== 1 ? 's' : ''} found
                </p>

                {mapView ? (
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Map */}
                        <div className="lg:col-span-2">
                            <MapWithNoSSR
                                branches={filtered}
                                selectedBranch={selectedBranch}
                                onSelectBranch={setSelected}
                            />
                        </div>

                        {/* Sidebar list */}
                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                            {filtered.map(branch => (
                                <BranchCard
                                    key={branch.id}
                                    branch={branch}
                                    selected={selectedBranch?.id === branch.id}
                                    onClick={() => setSelected(b => b?.id === branch.id ? null : branch)}
                                    compact
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map(branch => (
                            <BranchCard
                                key={branch.id}
                                branch={branch}
                                selected={selectedBranch?.id === branch.id}
                                onClick={() => setSelected(b => b?.id === branch.id ? null : branch)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

function BranchCard({ branch, selected, onClick, compact }: { branch: Branch; selected: boolean; onClick: () => void; compact?: boolean }) {
    const [open, hours] = branch.hours.split('-');
    const is24h = open === '00:00' && hours === '24:00';

    return (
        <article
            className={clsx(
                'card cursor-pointer transition-all duration-200',
                selected && 'ring-2 ring-paradise-saffron shadow-xl shadow-saffron-300/20'
            )}
            onClick={onClick}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onClick()}
            aria-pressed={selected}
            aria-label={`${branch.name} — ${branch.city}`}
        >
            <div className={clsx('p-4', compact ? 'p-3' : 'p-5')}>
                {/* Type badge + city */}
                <div className="flex items-center justify-between mb-2">
                    <span className={clsx(
                        'text-xs font-medium px-2.5 py-1 rounded-full',
                        branch.type === 'flagship'
                            ? 'bg-paradise-gold/20 text-amber-700 dark:text-amber-300'
                            : branch.type === 'cloud-kitchen'
                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                                : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300'
                    )}>
                        {branch.type === 'flagship' ? '⭐ Flagship' : branch.type === 'cloud-kitchen' ? '☁ Cloud Kitchen' : '🍽 Dine-in'}
                    </span>
                    <span className="text-xs text-gray-400">{branch.city}</span>
                </div>

                <h3 className={clsx('font-semibold text-paradise-dark dark:text-white mb-1', compact ? 'text-sm' : 'text-base')}>
                    {branch.name}
                </h3>

                {!compact && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{branch.address}</p>
                )}

                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3 flex-wrap">
                    <span>⏰ {is24h ? '24 Hours' : `${open} – ${hours}`}</span>
                    {branch.phone && <span>📞 {branch.phone}</span>}
                </div>

                {branch.delivery_partners && branch.delivery_partners.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                        {branch.delivery_partners.map(p => (
                            <span key={p} className="text-xs bg-saffron-50 dark:bg-saffron-900/20 text-saffron-700 dark:text-saffron-300 border border-saffron-200 dark:border-saffron-700/40 px-2 py-0.5 rounded-full">
                                {p}
                            </span>
                        ))}
                    </div>
                )}

                <div className="flex gap-2 pt-1">
                    <a
                        href={branch.google_maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="flex-1 btn-primary py-2 text-xs justify-center"
                    >
                        📍 Directions
                    </a>
                    <Link
                        href={`/branch/${branch.slug}`}
                        onClick={e => e.stopPropagation()}
                        className="flex-1 btn-outline py-2 text-xs justify-center"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </article>
    );
}
