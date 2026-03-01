/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                saffron: {
                    50: '#fff8ed',
                    100: '#ffefd3',
                    200: '#ffdba5',
                    300: '#ffc06d',
                    400: '#ff9a32',
                    500: '#ff7c0a',
                    600: '#f05f00',
                    700: '#c74302',
                    800: '#9e360b',
                    900: '#7f2e0c',
                    950: '#451404',
                },
                green: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                    950: '#052e16',
                },
                paradise: {
                    dark: '#1a0a00',
                    gold: '#d4a422',
                    cream: '#fdf6ec',
                    saffron: '#f5831f',
                    green: '#1a5c2e',
                },
            },
            fontFamily: {
                sans: ['Poppins', 'system-ui', 'sans-serif'],
                display: ['Playfair Display', 'Georgia', 'serif'],
            },
            animation: {
                'fade-up': 'fadeUp 0.6s ease-out forwards',
                'fade-in': 'fadeIn 0.4s ease-out forwards',
                'slide-right': 'slideRight 0.5s ease-out forwards',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                fadeUp: {
                    from: { opacity: '0', transform: 'translateY(30px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                slideRight: {
                    from: { opacity: '0', transform: 'translateX(-30px)' },
                    to: { opacity: '1', transform: 'translateX(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
            backgroundImage: {
                'gradient-paradise': 'linear-gradient(135deg, #1a0a00 0%, #2d1206 50%, #1a5c2e 100%)',
                'gradient-saffron': 'linear-gradient(135deg, #f5831f 0%, #d4a422 100%)',
                'gradient-hero': 'linear-gradient(to right, rgba(26,10,0,0.95), rgba(26,10,0,0.6))',
            },
        },
    },
    plugins: [],
};
