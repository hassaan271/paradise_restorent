'use client';
import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet's default icon path issue with Next.js
function fixLeafletIcons() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconUrl: '/images/map/marker-icon.png',
        iconRetinaUrl: '/images/map/marker-icon-2x.png',
        shadowUrl: '/images/map/marker-shadow.png',
    });
}

// Custom saffron marker
function createParadiseIcon(isSelected: boolean) {
    return L.divIcon({
        className: '',
        html: `
      <div style="
        width:36px;height:36px;border-radius:50% 50% 50% 0;
        background:${isSelected ? '#d4a422' : '#f5831f'};
        border:3px solid white;
        box-shadow:0 4px 12px rgba(0,0,0,0.35);
        transform:rotate(-45deg);
        display:flex;align-items:center;justify-content:center;
        transition:all 0.2s;
        ${isSelected ? 'transform: rotate(-45deg) scale(1.25);' : ''}
      ">
        <span style="transform:rotate(45deg);font-size:16px">🍚</span>
      </div>
    `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -40],
    });
}

type Branch = {
    id: string;
    name: string;
    slug: string;
    address: string;
    city: string;
    phone: string;
    hours: string;
    lat: number | null;
    lon: number | null;
    type: string;
    google_maps: string;
};

interface LeafletMapProps {
    branches: Branch[];
    selectedBranch: Branch | null;
    onSelectBranch: (b: Branch | null) => void;
}

function ZoomToSelected({ branch }: { branch: Branch | null }) {
    const map = useMap();
    useEffect(() => {
        if (branch?.lat && branch?.lon) {
            map.flyTo([branch.lat, branch.lon], 15, { animate: true, duration: 1 });
        }
    }, [branch, map]);
    return null;
}

export default function LeafletMap({ branches, selectedBranch, onSelectBranch }: LeafletMapProps) {
    useEffect(() => { fixLeafletIcons(); }, []);

    const valid = branches.filter(b => b.lat != null && b.lon != null);
    const center: [number, number] = valid.length > 0
        ? [valid.reduce((s, b) => s + b.lat!, 0) / valid.length, valid.reduce((s, b) => s + b.lon!, 0) / valid.length]
        : [17.4399, 78.4983]; // Hyderabad default

    return (
        <MapContainer
            center={center}
            zoom={11}
            style={{ height: '500px', width: '100%', borderRadius: '16px', zIndex: 0 }}
            aria-label="Interactive map of Paradise Restaurant locations"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {valid.map(branch => (
                <Marker
                    key={branch.id}
                    position={[branch.lat!, branch.lon!]}
                    icon={createParadiseIcon(selectedBranch?.id === branch.id)}
                    eventHandlers={{
                        click: () => onSelectBranch(branch),
                    }}
                >
                    <Popup>
                        <div className="min-w-[220px] p-2 font-sans">
                            <div className="text-xs text-paradise-saffron font-semibold uppercase tracking-wider mb-1">
                                {branch.type === 'flagship' ? '⭐ Flagship' : branch.type === 'cloud-kitchen' ? '☁ Cloud Kitchen' : '🍽 Dine-in'} · {branch.city}
                            </div>
                            <h3 className="font-bold text-paradise-dark text-sm mb-1">{branch.name}</h3>
                            <p className="text-xs text-gray-500 mb-2">{branch.address}</p>
                            <div className="text-xs text-gray-500 mb-3">
                                {branch.phone && <div>📞 {branch.phone}</div>}
                                <div>⏰ {branch.hours.replace('-', ' – ')}</div>
                            </div>
                            <div className="flex gap-2">
                                <a
                                    href={branch.google_maps}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 text-center py-1.5 rounded-lg bg-paradise-saffron text-white text-xs font-semibold hover:bg-saffron-600 transition-colors"
                                >
                                    📍 Directions
                                </a>
                                <a
                                    href={`/branch/${branch.slug}`}
                                    className="flex-1 text-center py-1.5 rounded-lg border border-paradise-saffron text-paradise-saffron text-xs font-semibold hover:bg-saffron-50 transition-colors"
                                >
                                    Details →
                                </a>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}

            <ZoomToSelected branch={selectedBranch} />
        </MapContainer>
    );
}
