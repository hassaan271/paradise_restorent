import { Html, Head, Main, NextScript } from 'next/document';

const JSONLD_ORG = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Paradise Food Court',
    url: 'https://www.paradisefoodcourt.in',
    logo: 'https://www.paradisefoodcourt.in/images/logo.png',
    foundingDate: '1953',
    description: "Paradise Restaurant — Hyderabad's iconic biryani destination since 1953. Authentic Hyderabadi cuisine across 50+ outlets.",
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-40-27803344',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Telugu', 'Hindi', 'Urdu'],
    },
    sameAs: [
        'https://www.swiggy.com/city/hyderabad/paradise-food-court',
        'https://www.zomato.com/hyderabad/paradise-food-court',
    ],
};

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <meta charSet="utf-8" />
                <link rel="manifest" href="/manifest.json" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#f5831f" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD_ORG) }}
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
