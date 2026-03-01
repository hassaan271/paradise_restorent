import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

const OPENINGS = [
    { title: 'Restaurant Manager', location: 'Hyderabad (Multiple)', type: 'Full-time', dept: 'Operations' },
    { title: 'Executive Chef – Biryani Specialist', location: 'Bengaluru', type: 'Full-time', dept: 'Culinary' },
    { title: 'Digital Marketing Manager', location: 'Hyderabad', type: 'Full-time', dept: 'Marketing' },
    { title: 'Customer Experience Executive', location: 'Chennai', type: 'Full-time', dept: 'Service' },
    { title: 'Supply Chain Executive', location: 'Hyderabad', type: 'Full-time', dept: 'Operations' },
    { title: 'Junior Chef – Tandoor Section', location: 'Visakhapatnam', type: 'Full-time', dept: 'Culinary' },
];

export default function CareersPage() {
    return (
        <>
            <Head>
                <title>Careers at Paradise Restaurant — Join Our Team</title>
                <meta name="description" content="Work at Paradise Restaurant — one of India's most iconic food brands. Explore openings in culinary, operations, marketing and more." />
            </Head>
            <Header />
            <main id="main-content" className="pt-20">
                <section className="bg-gradient-paradise text-white py-20">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <div className="text-6xl mb-6" aria-hidden="true">💼</div>
                        <h1 className="font-display text-5xl font-bold mb-6">Grow With Paradise</h1>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Join a team that&apos;s been crafting culinary excellence since 1953 — and is
                            now scaling to 500 restaurants. We&apos;re looking for passionate individuals
                            across all functions.
                        </p>
                    </div>
                </section>

                <section className="py-16 bg-paradise-cream dark:bg-gray-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Openings */}
                        <h2 className="font-display text-3xl font-bold text-paradise-dark dark:text-white mb-8 text-center">
                            Current Openings
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                            {OPENINGS.map(job => (
                                <div key={job.title} className="card p-5 hover:shadow-xl transition-shadow">
                                    <div className="flex items-start justify-between mb-3">
                                        <span className="text-xs bg-paradise-saffron/15 text-paradise-saffron border border-paradise-saffron/30 px-2.5 py-1 rounded-full font-medium">
                                            {job.dept}
                                        </span>
                                        <span className="text-xs text-gray-400">{job.type}</span>
                                    </div>
                                    <h3 className="font-semibold text-paradise-dark dark:text-white mb-1">{job.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">📍 {job.location}</p>
                                    <button className="btn-primary w-full py-2 text-sm">Apply Now</button>
                                </div>
                            ))}
                        </div>

                        {/* Application form */}
                        <div className="max-w-2xl mx-auto card p-8">
                            <ContactForm mode="careers" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
