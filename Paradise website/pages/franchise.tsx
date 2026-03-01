import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export default function FranchisePage() {
    return (
        <>
            <Head>
                <title>Franchise Enquiry — Paradise Restaurant</title>
                <meta name="description" content="Join the Paradise family. Open a Paradise biryani franchise in your city. Full support, proven model, iconic brand." />
            </Head>
            <Header />
            <main id="main-content" className="pt-20">
                <section className="bg-gradient-paradise text-white py-20">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <div className="text-6xl mb-6" aria-hidden="true">🤝</div>
                        <h1 className="font-display text-5xl font-bold mb-6">Franchise with Paradise</h1>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Bring Hyderabad&apos;s most iconic biryani to your city. Our franchise model
                            offers end-to-end support — from recipes and training to supply chain
                            and brand marketing.
                        </p>
                    </div>
                </section>

                {/* Benefits */}
                <section className="py-16 bg-paradise-cream dark:bg-gray-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            {[
                                { icon: '🏆', title: '70+ Years of Trust', desc: 'Leverage a brand synonymous with authentic Hyderabadi biryani' },
                                { icon: '📋', title: 'Proven Systems', desc: 'Standardised recipes, SOPs, training programs, and technology stack' },
                                { icon: '🚀', title: 'Growth Support', desc: 'Marketing, PR, and digital support from our central team' },
                            ].map(b => (
                                <div key={b.title} className="card p-6 text-center">
                                    <div className="text-4xl mb-3" aria-hidden="true">{b.icon}</div>
                                    <h3 className="font-bold text-paradise-dark dark:text-white mb-2">{b.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{b.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Form */}
                        <div className="max-w-2xl mx-auto card p-8">
                            <ContactForm mode="franchise" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
