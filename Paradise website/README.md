# Paradise Restaurant — Official Website

> **Hyderabad's iconic biryani since 1953** — A full-featured Next.js website with menu, branch locator, contact forms, SEO, and PWA support.

![Paradise Restaurant](public/images/og-image.jpg)

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Environment Variables](#environment-variables)
4. [How to Update Menu & Locations](#how-to-update-menu--locations)
5. [Map Provider Setup](#map-provider-setup)
6. [Running Tests](#running-tests)
7. [Deployment](#deployment)
8. [Design System](#design-system)
9. [SEO & Accessibility](#seo--accessibility)
10. [Adding Images](#adding-images)

---

## Quick Start

> **Prerequisites:** Node.js 18+ and npm 9+

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.local.example .env.local
# (Edit .env.local if you have API keys — see Environment Variables section)

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
paradise-restaurant/
├── pages/
│   ├── _app.tsx              # App wrapper (ThemeProvider, Toaster)
│   ├── _document.tsx         # JSON-LD Organisation schema
│   ├── index.tsx             # Landing page
│   ├── branch/[slug].tsx     # Individual branch detail page
│   ├── franchise.tsx         # Franchise enquiry page
│   └── careers.tsx           # Careers / job listings page
│
├── components/
│   ├── Header.tsx            # Sticky header with theme toggle & mobile menu
│   ├── Hero.tsx              # Full-screen hero section
│   ├── MenuList.tsx          # Menu section with search, filters, grid/list view
│   ├── MenuItem.tsx          # Individual menu item card
│   ├── BranchMap.tsx         # Branch locator with map and search/filters
│   ├── LeafletMap.tsx        # Leaflet map (SSR-disabled leaflet component)
│   ├── ContactForm.tsx       # Multi-mode form (contact/reservation/franchise/careers)
│   ├── SearchBar.tsx         # Reusable accessible search input
│   ├── Footer.tsx            # Site footer with links and delivery partners
│   └── ThemeProvider.tsx     # Light/dark theme context
│
├── data/
│   ├── menu.json             # ← CANONICAL MENU DATA (edit this to update menu)
│   └── branches.json         # ← CANONICAL BRANCHES DATA (edit this to update locations)
│
├── styles/
│   └── globals.css           # Tailwind imports + custom design system CSS
│
├── scripts/
│   └── syncDataFromSources.js # Data sync / scraping script (see below)
│
├── __tests__/
│   └── data.test.js          # Unit tests for branches.json and menu.json
│
├── __mocks__/
│   ├── leaflet.js            # Leaflet mock for Jest
│   └── react-leaflet.js      # react-leaflet mock for Jest
│
├── public/
│   ├── manifest.json         # PWA manifest
│   ├── robots.txt            # Search engine robots directive
│   ├── sitemap.xml           # SEO sitemap
│   └── images/               # Static images (menu photos, hero, OG)
│
├── tailwind.config.js        # Brand color palette + animation config
├── next.config.js            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── jest.config.js            # Jest configuration
└── .env.local.example        # Environment variable template
```

---

## Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_MAPBOX_KEY` | Optional | Mapbox access token (only if switching to Mapbox) |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Optional | Google Maps API key (only if switching to Google) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL for SEO |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | For mailto: form fallback |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` | Optional | GA4 measurement ID |

> **Note:** The project currently uses **OpenStreetMap via Leaflet** — completely free, no API key needed. Mapbox/Google keys are only needed if you switch providers.

---

## How to Update Menu & Locations

### Option A — Direct JSON Editing (Recommended)

The data files are in the `/data/` folder. Edit them directly:

#### `data/menu.json` — Menu Schema

```json
[
  {
    "id": "menu_001",          // Unique category ID
    "category": "Biryani",    // Display name
    "icon": "🍚",              // Emoji icon for tabs
    "items": [
      {
        "id": "item_001",               // Unique item ID
        "name": "Chicken Dum Biryani",  // Display name
        "description": "...",           // Short description
        "price_inr": 289,               // Price in INR (number)
        "currency": "INR",              // Currency code
        "veg": false,                   // true = vegetarian
        "image": "/images/menu/...",    // Local image path
        "spice_level": "medium",        // none | mild | medium | hot | extra-hot
        "tags": ["bestseller"],         // Optional labels
        "serves": 1,                    // Serving size
        "source": "https://...",        // Where this data came from
        "fetched_at": "2025-01-01T..."  // ISO timestamp
      }
    ]
  }
]
```

#### `data/branches.json` — Branch Schema

```json
[
  {
    "id": "branch_hyd_gachibowli",        // Unique branch ID
    "name": "Paradise Biryani — Gachibowli",
    "slug": "gachibowli",                  // URL slug (used in /branch/[slug])
    "address": "Full street address",
    "city": "Hyderabad",
    "state": "Telangana",
    "country": "India",
    "phone": "+91-90142-06741",
    "hours": "11:00-23:00",                // Format: HH:MM-HH:MM
    "lat": 17.4399,                        // Latitude (or null if unknown)
    "lon": 78.3589,                        // Longitude (or null if unknown)
    "geo_confidence": "high",             // high | medium | low
    "notes": "Delivery via Swiggy/Zomato",
    "delivery_partners": ["Swiggy", "Zomato"],
    "menu_ids": ["menu_001", "menu_002"],  // Which categories are served here
    "type": "full-restaurant",             // full-restaurant | cloud-kitchen | flagship
    "google_maps": "https://maps.google.com/?q=...",
    "swiggy_link": "https://www.swiggy.com/...",
    "zomato_link": "https://www.zomato.com/...",
    "source": "https://...",               // Source URL
    "fetched_at": "2025-01-01T..."
  }
]
```

#### Referencing Official Sources

- **Menu:** https://www.paradisefoodcourt.in/menu.html
- **Locations:** https://www.paradisefoodcourt.in/paradise_locations.html
- **Supplement with:** Swiggy, Zomato, Justdial listings

---

### Option B — Automated Sync Script

```bash
# Sync both menu and branches
npm run sync-data

# Sync only menu
node scripts/syncDataFromSources.js --menu

# Sync only branches
node scripts/syncDataFromSources.js --branches

# Dry run (preview without writing)
node scripts/syncDataFromSources.js --dry-run
```

The script tries to scrape the official pages. If the site blocks automated fetching (406 error), it creates a `TO_FETCH.md` file with manual instructions and CSS selectors to update.

**First-time setup for the sync script:**
```bash
npm install cheerio node-fetch
```

---

## Map Provider Setup

The project uses **Leaflet + OpenStreetMap** (free, no API key required) by default.

### Switch to Mapbox

1. Get a key at https://account.mapbox.com
2. Add to `.env.local`: `NEXT_PUBLIC_MAPBOX_KEY=pk.eyJ...`
3. In `components/LeafletMap.tsx`, change the TileLayer URL to:
   ```jsx
   url={`https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/{z}/{x}/{y}?access_token=${process.env.NEXT_PUBLIC_MAPBOX_KEY}`}
   ```

### Switch to Google Maps

1. Enable Maps Embed API at https://console.cloud.google.com
2. Add to `.env.local`: `NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIza...`
3. Replace `LeafletMap.tsx` with a Google Maps implementation using `@react-google-maps/api`

---

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm run test:watch
```

Tests cover:
- `branches.json` structure, required fields, uniqueness, geo-coordinates
- `menu.json` structure, Biryani category contents, price validity
- Map pin data generation from branch coordinates

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

Set environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Netlify

```bash
npm run build
# Deploy the .next folder via Netlify adapter
```

### Self-hosted

```bash
npm run build
npm start
# Server starts on port 3000
```

### Custom domain + HTTPS

1. Set `NEXT_PUBLIC_SITE_URL=https://www.paradisefoodcourt.in` in production
2. Update `sitemap.xml` `<loc>` URLs to your domain
3. Update `pages/_document.tsx` JSON-LD with your canonical URL

---

## Design System

The brand palette is defined in `tailwind.config.js`:

| Token | Color | Usage |
|---|---|---|
| `paradise-saffron` | `#f5831f` | Primary CTA, accents |
| `paradise-green` | `#1a5c2e` | Secondary actions, veg indicator |
| `paradise-gold` | `#d4a422` | Premium badges, awards |
| `paradise-dark` | `#1a0a00` | Dark backgrounds, text |
| `paradise-cream` | `#fdf6ec` | Light background |

**Fonts:**
- Body: Poppins (Google Fonts)
- Display/Headings: Playfair Display (Google Fonts)

---

## SEO & Accessibility

- **JSON-LD:** Organisation schema (`_document.tsx`) + LocalBusiness per branch page
- **Meta tags:** Title, description, OG, Twitter card on every page
- **Canonical URLs:** Set via `<link rel="canonical">` 
- **Accessibility:** Skip-nav link, ARIA labels, ARIA roles (`tablist`, `tabpanel`, etc.), focus rings, alt text on all images
- **Core Web Vitals:** Images use Next.js `<Image>` with `loading="lazy"`, priority on hero
- **PWA:** `manifest.json`, service worker cache headers in `next.config.js`

---

## Adding Images

1. Place images in `public/images/menu/` or `public/images/`
2. Reference as `/images/menu/filename.jpg` in `data/menu.json`
3. Recommended formats: WebP for web, JPEG fallback
4. Recommended size: 800×600px for menu cards, 1920×1080px for hero

**Placeholder images to replace:**
- `/public/images/hero-biryani.jpg` — Hero section background
- `/public/images/og-image.jpg` — Open Graph social share image (1200×630)
- `/public/images/menu/*.jpg` — One per menu item
- `/public/icons/icon-192.png` and `icon-512.png` — PWA icons

---

## Data Sources & Attribution

| Source | Usage |
|---|---|
| paradisefoodcourt.in/menu.html | Primary menu data |
| paradisefoodcourt.in/paradise_locations.html | Primary branch list |
| swiggy.com | Menu prices, item descriptions, delivery links |
| justdial.com | Branch hours, phone numbers |
| magicpin.in | Branch addresses, operating hours |
| ellopages.com | Branch contact details |
| bookmytable.co.in | Hitech City branch details |
| telanganatoday.com | Brand history and expansion news |

All data in `menu.json` and `branches.json` includes a `source` field with the originating URL and a `fetched_at` timestamp.

---

*Built with ❤ for Paradise Restaurant — Est. 1953, Secunderabad, Hyderabad*
