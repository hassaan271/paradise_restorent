import type { AppProps } from 'next/app';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <ThemeProvider>
            <a href="#main-content" className="skip-nav">Skip to main content</a>
            <Component {...pageProps} />
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        borderRadius: '12px',
                        background: '#1a0a00',
                        color: '#fff',
                        border: '1px solid rgba(245,131,31,0.3)',
                    },
                    success: { iconTheme: { primary: '#f5831f', secondary: '#fff' } },
                }}
            />
        </ThemeProvider>
    );
}
