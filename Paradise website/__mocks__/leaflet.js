// Mock for Leaflet (browser-only library) in Jest tests
module.exports = {
    map: jest.fn(() => ({ on: jest.fn(), setView: jest.fn(), remove: jest.fn() })),
    tileLayer: jest.fn(() => ({ addTo: jest.fn() })),
    marker: jest.fn(() => ({ addTo: jest.fn(), bindPopup: jest.fn(), on: jest.fn() })),
    divIcon: jest.fn(() => ({})),
    Icon: { Default: { prototype: {}, mergeOptions: jest.fn() } },
};
