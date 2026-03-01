import Image from 'next/image';
import clsx from 'clsx';

interface MenuItemProps {
    item: {
        id: string;
        name: string;
        description: string;
        price_inr: number;
        currency: string;
        veg: boolean;
        image: string;
        spice_level: string;
        tags?: string[];
        serves?: string | number;
    };
    view?: 'grid' | 'list';
}

const SPICE_CONFIG: Record<string, { label: string; color: string; dots: number }> = {
    none: { label: 'No spice', color: 'bg-gray-400', dots: 0 },
    mild: { label: 'Mild', color: 'bg-green-500', dots: 1 },
    medium: { label: 'Medium', color: 'bg-yellow-500', dots: 2 },
    hot: { label: 'Hot', color: 'bg-orange-500', dots: 3 },
    'extra-hot': { label: 'Extra Hot', color: 'bg-red-600', dots: 4 },
};

const TAG_COLORS: Record<string, string> = {
    bestseller: 'bg-paradise-saffron/15 text-paradise-saffron border-paradise-saffron/30',
    signature: 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-700/30',
    premium: 'bg-paradise-gold/15 text-amber-700 border-paradise-gold/30 dark:text-amber-300',
    popular: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700/30',
    seasonal: 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/20 dark:text-teal-300 dark:border-teal-700/30',
    family: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-300 dark:border-rose-700/30',
    party: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-300 dark:border-rose-700/30',
};

export default function MenuItem({ item, view = 'grid' }: MenuItemProps) {
    const spice = SPICE_CONFIG[item.spice_level] ?? SPICE_CONFIG.mild;
    const highlightTags = (item.tags ?? []).filter(t => TAG_COLORS[t] && t !== 'veg' && t !== 'non-veg');

    if (view === 'list') {
        return (
            <article
                className="card flex items-start gap-4 p-4 hover:shadow-lg group"
                aria-label={`${item.name} - ₹${item.price_inr}`}
            >
                {/* Veg/Non-veg indicator */}
                <div
                    className={clsx(
                        'flex-shrink-0 w-5 h-5 mt-1 rounded border-2 flex items-center justify-center',
                        item.veg
                            ? 'border-green-600'
                            : 'border-red-500'
                    )}
                    aria-label={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                    title={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                >
                    <div className={clsx('w-2.5 h-2.5 rounded-full', item.veg ? 'bg-green-600' : 'bg-red-500')} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <h3 className="font-semibold text-paradise-dark dark:text-white group-hover:text-paradise-saffron transition-colors">
                                {item.name}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                                {item.description}
                            </p>
                        </div>
                        <div className="flex-shrink-0 text-right">
                            <div className="text-lg font-bold text-paradise-dark dark:text-white">
                                ₹{item.price_inr.toLocaleString('en-IN')}
                            </div>
                            {item.serves && (
                                <div className="text-xs text-gray-400">Serves {item.serves}</div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        {/* Spice dots */}
                        {spice.dots > 0 && (
                            <div className="flex items-center gap-0.5" aria-label={`Spice level: ${spice.label}`} title={`Spice: ${spice.label}`}>
                                {Array.from({ length: 4 }, (_, i) => (
                                    <div key={i} className={clsx('spice-dot', i < spice.dots ? spice.color : 'bg-gray-200 dark:bg-gray-700')} />
                                ))}
                            </div>
                        )}
                        {highlightTags.slice(0, 2).map(tag => (
                            <span key={tag} className={clsx('text-xs border px-2 py-0.5 rounded-full capitalize', TAG_COLORS[tag] ?? 'bg-gray-100 text-gray-600')}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Thumbnail */}
                <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden relative">
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="80px"
                        loading="lazy"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/placeholder-food.jpg';
                        }}
                    />
                </div>
            </article>
        );
    }

    return (
        <article
            className="card group h-full flex flex-col"
            aria-label={`${item.name} - ₹${item.price_inr}`}
        >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/placeholder-food.jpg';
                    }}
                />
                {/* Veg/Non-veg badge */}
                <div className="absolute top-3 left-3">
                    <div
                        className={clsx(
                            'w-6 h-6 rounded border-2 bg-white flex items-center justify-center shadow-sm',
                            item.veg ? 'border-green-600' : 'border-red-500'
                        )}
                        aria-label={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                        title={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                    >
                        <div className={clsx('w-3 h-3 rounded-full', item.veg ? 'bg-green-600' : 'bg-red-500')} />
                    </div>
                </div>
                {/* Top tag */}
                {highlightTags[0] && (
                    <div className="absolute top-3 right-3">
                        <span className={clsx('text-xs border px-2.5 py-1 rounded-full capitalize font-medium shadow-sm backdrop-blur-sm', TAG_COLORS[highlightTags[0]] ?? 'bg-white/80 text-gray-700')}>
                            {highlightTags[0]}
                        </span>
                    </div>
                )}
                {/* Price overlay */}
                <div className="absolute bottom-3 right-3 bg-paradise-dark/85 backdrop-blur-sm rounded-xl px-3 py-1.5">
                    <span className="text-white font-bold text-sm">₹{item.price_inr.toLocaleString('en-IN')}</span>
                    {item.serves && <span className="text-gray-400 text-xs ml-1">/ {item.serves}</span>}
                </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-paradise-dark dark:text-white group-hover:text-paradise-saffron transition-colors line-clamp-2 mb-1.5">
                    {item.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 flex-1 mb-3">
                    {item.description}
                </p>

                {/* Spice + Tags */}
                <div className="flex items-center justify-between">
                    {/* Spice level */}
                    {spice.dots > 0 ? (
                        <div className="flex items-center gap-1" title={`Spice level: ${spice.label}`}>
                            <span className="text-xs text-gray-400 mr-1">🌶</span>
                            {Array.from({ length: 4 }, (_, i) => (
                                <div key={i} className={clsx('spice-dot', i < spice.dots ? spice.color : 'bg-gray-200 dark:bg-gray-700')} />
                            ))}
                        </div>
                    ) : (
                        <span className="text-xs text-gray-400">No spice</span>
                    )}

                    {/* Tags */}
                    <div className="flex gap-1">
                        {highlightTags.slice(1, 3).map(tag => (
                            <span key={tag} className={clsx('text-xs border px-2 py-0.5 rounded-full capitalize', TAG_COLORS[tag] ?? 'bg-gray-100 text-gray-600')}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}
