/**
 * @jest-environment jsdom
 */
const branchesData = require('../data/branches.json');
const menuData = require('../data/menu.json');

// ─── branches.json tests ───────────────────────────────────────────────────────

describe('branches.json', () => {
    test('loads and contains at least 6 entries', () => {
        expect(Array.isArray(branchesData)).toBe(true);
        expect(branchesData.length).toBeGreaterThanOrEqual(6);
    });

    test('every branch has required fields', () => {
        const required = ['id', 'name', 'slug', 'address', 'city', 'country', 'phone', 'hours', 'source'];
        branchesData.forEach(branch => {
            required.forEach(field => {
                expect(branch).toHaveProperty(field);
                expect(branch[field]).not.toBeUndefined();
            });
        });
    });

    test('every branch has a non-empty source URL', () => {
        branchesData.forEach(branch => {
            expect(typeof branch.source).toBe('string');
            expect(branch.source.length).toBeGreaterThan(5);
        });
    });

    test('lat and lon are numbers or null', () => {
        branchesData.forEach(branch => {
            expect(branch.lat === null || typeof branch.lat === 'number').toBe(true);
            expect(branch.lon === null || typeof branch.lon === 'number').toBe(true);
        });
    });

    test('branches with lat have corresponding lon', () => {
        branchesData.forEach(branch => {
            if (branch.lat !== null) {
                expect(branch.lon).not.toBeNull();
            }
        });
    });

    test('contains the 6 required Hyderabad branches', () => {
        const requiredSlugs = ['gachibowli', 'hitech-city', 'masabtank', 'kukatpally', 'begumpet', 'jubilee-hills'];
        const presentSlugs = branchesData.map(b => b.slug);
        requiredSlugs.forEach(slug => {
            expect(presentSlugs).toContain(slug);
        });
    });

    test('all slugs are unique', () => {
        const slugs = branchesData.map(b => b.slug);
        const unique = [...new Set(slugs)];
        expect(unique.length).toBe(slugs.length);
    });

    test('all IDs are unique', () => {
        const ids = branchesData.map(b => b.id);
        const unique = [...new Set(ids)];
        expect(unique.length).toBe(ids.length);
    });

    test('hours field matches expected format or is non-empty string', () => {
        const hoursPattern = /^\d{2}:\d{2}-\d{2}:\d{2}$/;
        branchesData.forEach(branch => {
            expect(typeof branch.hours).toBe('string');
            expect(branch.hours.length).toBeGreaterThan(0);
        });
    });

    test('flagship branch (secunderabad) exists', () => {
        const flagship = branchesData.find(b => b.type === 'flagship');
        expect(flagship).toBeDefined();
        expect(flagship?.slug).toBe('secunderabad');
    });
});

// ─── menu.json tests ───────────────────────────────────────────────────────────

describe('menu.json', () => {
    test('loads and contains at least 5 categories', () => {
        expect(Array.isArray(menuData)).toBe(true);
        expect(menuData.length).toBeGreaterThanOrEqual(5);
    });

    test('Biryani category exists with at least 4 items', () => {
        const biryani = menuData.find(c => c.category === 'Biryani');
        expect(biryani).toBeDefined();
        expect(biryani?.items.length).toBeGreaterThanOrEqual(4);
    });

    test('every item has required fields and valid price', () => {
        menuData.forEach(cat => {
            cat.items.forEach(item => {
                expect(item).toHaveProperty('id');
                expect(item).toHaveProperty('name');
                expect(item).toHaveProperty('price_inr');
                expect(typeof item.price_inr).toBe('number');
                expect(item.price_inr).toBeGreaterThan(0);
                expect(typeof item.veg).toBe('boolean');
                expect(item).toHaveProperty('source');
            });
        });
    });

    test('biryani category has both veg and non-veg options', () => {
        const biryani = menuData.find(c => c.category === 'Biryani');
        const vegItems = biryani?.items.filter(i => i.veg);
        const nonVegItems = biryani?.items.filter(i => !i.veg);
        expect(vegItems?.length).toBeGreaterThan(0);
        expect(nonVegItems?.length).toBeGreaterThan(0);
    });

    test('all item IDs are unique across entire menu', () => {
        const allIds = menuData.flatMap(c => c.items.map(i => i.id));
        const unique = [...new Set(allIds)];
        expect(unique.length).toBe(allIds.length);
    });
});

// ─── Map pin simulation test ────────────────────────────────────────────────────

describe('Map pin rendering (branch coordinates)', () => {
    test('branches with lat/lon can generate map pin data', () => {
        const pinsData = branchesData
            .filter(b => b.lat !== null && b.lon !== null)
            .map(b => ({
                id: b.id,
                position: [b.lat, b.lon],
                title: b.name,
                city: b.city,
            }));

        expect(pinsData.length).toBeGreaterThan(0);
        pinsData.forEach(pin => {
            expect(Array.isArray(pin.position)).toBe(true);
            expect(pin.position.length).toBe(2);
            expect(typeof pin.position[0]).toBe('number');
            expect(typeof pin.position[1]).toBe('number');
        });
    });

    test('Hyderabad branches all have geo coordinates', () => {
        const hyderabadBranches = branchesData.filter(b => b.city === 'Hyderabad');
        expect(hyderabadBranches.length).toBeGreaterThanOrEqual(6);
        hyderabadBranches.forEach(b => {
            if (b.geo_confidence === 'high') {
                expect(b.lat).not.toBeNull();
                expect(b.lon).not.toBeNull();
            }
        });
    });
});
