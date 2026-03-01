#!/usr/bin/env node
/**
 * syncDataFromSources.js
 * 
 * Helper script to programmatically fetch and normalize data from
 * the official Paradise Restaurant website and supplementary sources.
 *
 * Usage:  node scripts/syncDataFromSources.js [--menu] [--branches] [--dry-run]
 *
 * Dependencies:  npm install node-fetch cheerio
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// ─── Configuration ────────────────────────────────────────────────────────────
const SOURCES = {
    MENU: 'https://www.paradisefoodcourt.in/menu.html',
    LOCATIONS: 'https://www.paradisefoodcourt.in/paradise_locations.html',
    CONTACT: 'https://www.paradisefoodcourt.in/contact.html',
};

const DATA_DIR = path.join(__dirname, '..', 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const BRANCH_FILE = path.join(DATA_DIR, 'branches.json');

const FETCH_TIMESTAMP = new Date().toISOString();

// ─── Utility ──────────────────────────────────────────────────────────────────
function fetchHTML(url) {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; ParadiseSiteBot/1.0; +https://paradisefoodcourt.in)',
                'Accept': 'text/html,application/xhtml+xml',
                'Accept-Language': 'en-US,en;q=0.9',
            },
        };
        https.get(url, options, res => {
            if (res.statusCode === 301 || res.statusCode === 302) {
                return resolve(fetchHTML(res.headers.location));
            }
            if (res.statusCode !== 200) {
                return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
            }
            let data = '';
            res.on('data', chunk => { data += chunk; });
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function log(msg) { console.log(`[sync] ${msg}`); }
function warn(msg) { console.warn(`[sync] ⚠ ${msg}`); }

// ─── Menu Scraper ─────────────────────────────────────────────────────────────
// CSS selectors to scrape from https://www.paradisefoodcourt.in/menu.html
//
// TO_FETCH: If running without cheerio, visit the URL manually and look for:
//   - Category containers: .menu-section, .cat-wrapper, or <h2>/<h3> headings
//   - Item rows:           .menu-item, .dish, or <li> elements with .name/.price
//   - Price pattern:       ₹\d+  or  Rs.\s*\d+
//
async function scrapeMenu() {
    try {
        let cheerio;
        try { cheerio = require('cheerio'); } catch {
            warn('cheerio not installed. Run: npm install cheerio');
            warn('Manual scraping required. See TO_FETCH file.');
            return null;
        }

        log(`Fetching menu from ${SOURCES.MENU}…`);
        const html = await fetchHTML(SOURCES.MENU);
        const $ = cheerio.load(html);
        const cats = [];
        let catIdx = 0;

        // ── Adjust selectors based on actual site structure ──────────────────────
        // Primary attempt: look for section headings
        $('h2, h3, .menu-category, .cat-title').each((i, el) => {
            const catName = $(el).text().trim();
            if (!catName || catName.length > 60) return;

            const items = [];
            // Traverse siblings for items
            $(el).nextUntil('h2, h3, .menu-category', '.menu-item, li, .dish-row').each((j, row) => {
                const name = $(row).find('.name, .dish-name, .item-name').first().text().trim()
                    || $(row).find('td:first-child, .col-name').first().text().trim();
                const priceText = $(row).find('.price, .item-price, td:last-child').first().text().trim();
                const price = parseInt(priceText.replace(/[^\d]/g, ''), 10);
                const desc = $(row).find('.desc, .description, .item-desc').first().text().trim();
                const isVeg = $(row).find('.veg, .green-dot, [data-veg="true"]').length > 0;

                if (name) {
                    catIdx++;
                    items.push({
                        id: `item_scraped_${catIdx.toString().padStart(3, '0')}`,
                        name,
                        description: desc || `${name} — Authentic Paradise recipe`,
                        price_inr: isNaN(price) ? null : price,
                        currency: 'INR',
                        veg: isVeg,
                        image: `/images/menu/${name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
                        spice_level: 'medium',
                        tags: [],
                        source: SOURCES.MENU,
                        fetched_at: FETCH_TIMESTAMP,
                    });
                }
            });

            if (items.length > 0) {
                cats.push({
                    id: `menu_scraped_${(cats.length + 1).toString().padStart(3, '0')}`,
                    category: catName,
                    icon: '🍽',
                    items,
                });
            }
        });

        if (cats.length === 0) {
            warn('Could not parse menu structure. Please update CSS selectors above.');
            warn('TO_FETCH: Visit ' + SOURCES.MENU + ' in browser > DevTools > inspect menu items > update selector.');
            return null;
        }

        log(`Scraped ${cats.length} categories, ${cats.reduce((s, c) => s + c.items.length, 0)} items`);
        return cats;

    } catch (err) {
        warn('Menu scrape failed: ' + err.message);
        warn('This may be due to a bot-blocking 406 status. Use a manual download.');
        return null;
    }
}

// ─── Branch Scraper ───────────────────────────────────────────────────────────
// CSS selectors to scrape from https://www.paradisefoodcourt.in/paradise_locations.html
//
// TO_FETCH: If running without cheerio, visit the URL manually and look for:
//   - Location containers: .location-card, .branch-card, or JS data objects in <script> tags
//   - Name:    .loc-name, .outlet-name, or <h3>/<h4> inside location block
//   - Address: .address, .loc-address
//   - Phone:   .phone, [href^="tel:"]
//   - Hours:   .hours, .timings
//   - Map data: look for JSON in <script> tags with lat/lng or data-lat attributes
//
async function scrapeBranches() {
    try {
        let cheerio;
        try { cheerio = require('cheerio'); } catch {
            warn('cheerio not installed. Run: npm install cheerio');
            return null;
        }

        log(`Fetching locations from ${SOURCES.LOCATIONS}…`);
        const html = await fetchHTML(SOURCES.LOCATIONS);
        const $ = cheerio.load(html);
        const branches = [];

        // Try to extract from embedded JSON (common pattern in modern sites)
        $('script').each((i, el) => {
            const text = $(el).html() || '';
            // Look for JSON arrays of locations
            const match = text.match(/(?:locations|branches|outlets)\s*=\s*(\[[\s\S]*?\])/i);
            if (match) {
                try {
                    const parsed = JSON.parse(match[1]);
                    parsed.forEach((loc, idx) => {
                        branches.push(normalizeBranch(loc, idx));
                    });
                } catch { /* continue */ }
            }
        });

        // Fallback: parse HTML structure
        if (branches.length === 0) {
            $('.location-card, .branch-card, .outlet-item, [data-location]').each((i, el) => {
                const name = $(el).find('.loc-name, .outlet-name, h3, h4').first().text().trim();
                const address = $(el).find('.address, .loc-address').first().text().trim();
                const phone = $(el).find('.phone, [href^="tel:"]').first().attr('href')?.replace('tel:', '') || '';
                const hours = $(el).find('.hours, .timings').first().text().trim();
                const lat = parseFloat($(el).attr('data-lat') || '') || null;
                const lon = parseFloat($(el).attr('data-lng') || $(el).attr('data-lon') || '') || null;

                if (name && address) {
                    branches.push({
                        id: `branch_scraped_${i}`,
                        name,
                        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
                        address,
                        city: extractCity(address),
                        state: 'Telangana',
                        country: 'India',
                        phone: phone || '',
                        hours: hours || '11:00-23:00',
                        lat: isNaN(lat) ? null : lat,
                        lon: isNaN(lon) ? null : lon,
                        geo_confidence: (lat && lon) ? 'high' : 'low',
                        notes: '',
                        type: 'full-restaurant',
                        menu_ids: ['menu_001'],
                        delivery_partners: ['Swiggy', 'Zomato'],
                        google_maps: `https://maps.google.com/?q=${encodeURIComponent(name + ' ' + address)}`,
                        source: SOURCES.LOCATIONS,
                        fetched_at: FETCH_TIMESTAMP,
                    });
                }
            });
        }

        if (branches.length === 0) {
            warn('Could not parse location structure. Please update CSS selectors in scrapeBranches().');
            return null;
        }

        log(`Scraped ${branches.length} branches`);
        return branches;

    } catch (err) {
        warn('Branch scrape failed: ' + err.message);
        return null;
    }
}

function normalizeBranch(raw, idx) {
    return {
        id: raw.id || `branch_scraped_${idx}`,
        name: raw.name || raw.title || raw.outlet_name || '',
        slug: (raw.name || raw.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        address: raw.address || raw.location || '',
        city: raw.city || extractCity(raw.address || ''),
        state: raw.state || 'Telangana',
        country: raw.country || 'India',
        phone: raw.phone || raw.contact || '',
        hours: raw.hours || raw.timings || '11:00-23:00',
        lat: parseFloat(raw.lat || raw.latitude) || null,
        lon: parseFloat(raw.lon || raw.lng || raw.longitude) || null,
        geo_confidence: (raw.lat || raw.latitude) ? 'high' : 'low',
        notes: raw.notes || raw.description || '',
        type: 'full-restaurant',
        menu_ids: ['menu_001'],
        delivery_partners: ['Swiggy', 'Zomato'],
        google_maps: raw.google_maps || `https://maps.google.com/?q=${encodeURIComponent(raw.address || raw.name || '')}`,
        source: SOURCES.LOCATIONS,
        fetched_at: FETCH_TIMESTAMP,
    };
}

function extractCity(address) {
    const cities = ['Hyderabad', 'Secunderabad', 'Bengaluru', 'Bangalore', 'Chennai', 'Visakhapatnam', 'Vijayawada', 'Gurugram', 'Kolkata'];
    for (const c of cities) {
        if (address.toLowerCase().includes(c.toLowerCase())) return c;
    }
    return 'Hyderabad';
}

// ─── Write Output ─────────────────────────────────────────────────────────────
async function mergeWithExisting(file, newData, idField) {
    if (!fs.existsSync(file)) return newData;
    const existing = JSON.parse(fs.readFileSync(file, 'utf-8'));
    const existingIds = new Set(existing.map(x => x[idField]));
    const additions = newData.filter(x => !existingIds.has(x[idField]));
    if (additions.length > 0) log(`Adding ${additions.length} new entries to ${path.basename(file)}`);
    return [...existing, ...additions];
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const doMenu = args.includes('--menu') || (!args.includes('--branches') && !args.includes('--menu'));
    const doBr = args.includes('--branches') || (!args.includes('--branches') && !args.includes('--menu'));

    log('Paradise Restaurant — data sync script');
    log('Sources:');
    Object.entries(SOURCES).forEach(([k, v]) => log(`  ${k}: ${v}`));
    log('');

    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

    if (doMenu) {
        const menu = await scrapeMenu();
        if (menu) {
            const merged = await mergeWithExisting(MENU_FILE, menu, 'id');
            if (!dryRun) {
                fs.writeFileSync(MENU_FILE, JSON.stringify(merged, null, 2));
                log(`✅ menu.json updated — ${merged.length} categories`);
            } else {
                log('[dry-run] would write menu.json with ' + merged.length + ' categories');
            }
        } else {
            log('⚠ Menu scrape returned no data. Keeping existing menu.json unchanged.');
        }
    }

    if (doBr) {
        const branches = await scrapeBranches();
        if (branches) {
            const merged = await mergeWithExisting(BRANCH_FILE, branches, 'id');
            if (!dryRun) {
                fs.writeFileSync(BRANCH_FILE, JSON.stringify(merged, null, 2));
                log(`✅ branches.json updated — ${merged.length} branches`);
            } else {
                log('[dry-run] would write branches.json with ' + merged.length + ' branches');
            }
        } else {
            log('⚠ Branch scrape returned no data. Keeping existing branches.json unchanged.');
        }
    }

    // Write a TO_FETCH guide if web scraping failed
    const toFetch = path.join(__dirname, '..', 'TO_FETCH.md');
    fs.writeFileSync(toFetch, `# TO_FETCH — Manual Data Update Guide

Generated: ${FETCH_TIMESTAMP}

The sync script could not automatically fetch data from the official site
(likely due to bot-blocking 406 status or changed HTML structure).

## Steps to manually update menu.json + branches.json

### Menu Data
1. Open https://www.paradisefoodcourt.in/menu.html in your browser
2. Open DevTools (F12) > Elements tab
3. Find the CSS class/structure wrapping menu categories and items
4. Update the selectors in scripts/syncDataFromSources.js → scrapMenu()
5. Run: node scripts/syncDataFromSources.js --menu

### Branch Data  
1. Open https://www.paradisefoodcourt.in/paradise_locations.html
2. Open DevTools > Sources > search for "lat" or "locations"
3. Find embedded JSON or data-* attributes on location cards
4. Update selectors in scrapeBranches()
5. Run: node scripts/syncDataFromSources.js --branches

### Supplementary sources (for missing geo/phone data)
- Swiggy:    https://www.swiggy.com/city/hyderabad/paradise-food-court
- Zomato:    https://www.zomato.com/hyderabad/paradise-food-court
- Justdial:  https://www.justdial.com/Hyderabad/Paradise-Food-Court
- Magicpin:  https://www.magicpin.in/hyderabad/

### Adding geo-coordinates for branches with lat: null
1. Open Google Maps, search for the branch
2. Right-click the pin > "What's here?" > copy lat,lon
3. Update branches.json entries and set geo_confidence: "high"
`);
    log(`📄 TO_FETCH.md written at ${toFetch}`);
}

main().catch(err => {
    console.error('[sync] Fatal error:', err.message);
    process.exit(1);
});
