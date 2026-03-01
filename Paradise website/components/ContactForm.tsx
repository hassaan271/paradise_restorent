'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import clsx from 'clsx';

type FormMode = 'contact' | 'reservation' | 'franchise' | 'careers';

interface ContactFormProps {
    mode?: FormMode;
    branchName?: string;
}

export default function ContactForm({ mode = 'contact', branchName }: ContactFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        date: '',
        time: '',
        guests: '2',
        branch: branchName ?? '',
        resume_url: '',
        position: '',
        company: '',
        city: '',
        investment: '',
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function validate() {
        const e: Record<string, string> = {};
        if (!formData.name.trim()) e.name = 'Name is required';
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Valid email required';
        if (mode === 'reservation' && !formData.date) e.date = 'Date is required';
        if (mode === 'reservation' && !formData.time) e.time = 'Time is required';
        return e;
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => { const x = { ...prev }; delete x[name]; return x; });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        setLoading(true);
        // Placeholder: sends to mailto
        await new Promise(r => setTimeout(r, 1200));
        setLoading(false);
        toast.success(
            mode === 'reservation' ? '🗓 Table reserved! We'll confirm via email.' :
      mode === 'franchise' ? '🤝 Franchise enquiry received! We'll contact you soon.' :
      mode === 'careers' ? '💼 Application submitted! We'll review and reach out.' :
      '📩 Message sent! We'll respond within 24 hours.'
        );
        setFormData(prev => ({ ...Object.fromEntries(Object.keys(prev).map(k => [k, ''])), guests: '2' } as typeof prev));
    }

    const titles: Record<FormMode, string> = {
        contact: '📩 Send Us a Message',
        reservation: '🗓 Reserve a Table',
        franchise: '🤝 Franchise Enquiry',
        careers: '💼 Apply for a Position',
    };

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
            aria-label={titles[mode]}
        >
            <h3 className="text-xl font-bold text-paradise-dark dark:text-white">{titles[mode]}</h3>

            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="name" label="Full Name *" error={errors.name}>
                    <input id="name" name="name" type="text" value={formData.name} onChange={handleChange}
                        className={clsx('input', errors.name && 'border-red-400 focus:ring-red-300')}
                        placeholder="Your full name" required aria-required="true" aria-invalid={!!errors.name} />
                </Field>
                <Field id="email" label="Email Address *" error={errors.email}>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleChange}
                        className={clsx('input', errors.email && 'border-red-400 focus:ring-red-300')}
                        placeholder="you@example.com" required aria-required="true" aria-invalid={!!errors.email} />
                </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="phone" label="Phone Number">
                    <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
                        className="input" placeholder="+91 98765 43210" />
                </Field>

                {mode === 'reservation' && (
                    <Field id="branch" label="Branch">
                        <input id="branch" name="branch" type="text" value={formData.branch} onChange={handleChange}
                            className="input" placeholder="e.g. Gachibowli" />
                    </Field>
                )}
                {mode === 'contact' && (
                    <Field id="subject" label="Subject">
                        <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange}
                            className="input" placeholder="How can we help?" />
                    </Field>
                )}
                {mode === 'franchise' && (
                    <Field id="city" label="Preferred City">
                        <input id="city" name="city" type="text" value={formData.city} onChange={handleChange}
                            className="input" placeholder="City for franchise" />
                    </Field>
                )}
                {mode === 'careers' && (
                    <Field id="position" label="Position Applying For">
                        <select id="position" name="position" value={formData.position} onChange={handleChange} className="input">
                            <option value="">Select a role…</option>
                            <option>Restaurant Manager</option>
                            <option>Executive Chef</option>
                            <option>Biryani Specialist</option>
                            <option>Customer Service</option>
                            <option>Marketing</option>
                            <option>IT / Technology</option>
                            <option>Other</option>
                        </select>
                    </Field>
                )}
            </div>

            {mode === 'reservation' && (
                <div className="grid sm:grid-cols-3 gap-4">
                    <Field id="date" label="Date *" error={errors.date}>
                        <input id="date" name="date" type="date" value={formData.date} onChange={handleChange}
                            className={clsx('input', errors.date && 'border-red-400')}
                            min={new Date().toISOString().split('T')[0]} required aria-required="true" aria-invalid={!!errors.date} />
                    </Field>
                    <Field id="time" label="Time *" error={errors.time}>
                        <input id="time" name="time" type="time" value={formData.time} onChange={handleChange}
                            className={clsx('input', errors.time && 'border-red-400')} required aria-required="true" aria-invalid={!!errors.time} />
                    </Field>
                    <Field id="guests" label="Guests">
                        <select id="guests" name="guests" value={formData.guests} onChange={handleChange} className="input">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(n => (
                                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                            ))}
                        </select>
                    </Field>
                </div>
            )}

            {mode === 'franchise' && (
                <div className="grid sm:grid-cols-2 gap-4">
                    <Field id="company" label="Company / Name">
                        <input id="company" name="company" type="text" value={formData.company} onChange={handleChange}
                            className="input" placeholder="Your company name" />
                    </Field>
                    <Field id="investment" label="Investment Capacity">
                        <select id="investment" name="investment" value={formData.investment} onChange={handleChange} className="input">
                            <option value="">Select range…</option>
                            <option>₹25L – ₹50L</option>
                            <option>₹50L – ₹1Cr</option>
                            <option>₹1Cr – ₹2Cr</option>
                            <option>₹2Cr+</option>
                        </select>
                    </Field>
                </div>
            )}

            <Field id="message" label={mode === 'reservation' ? 'Special Requests' : 'Message'}>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange}
                    className="input resize-none h-28"
                    placeholder={
                        mode === 'reservation' ? 'e.g. allergies, celebrations, seating preference…' :
                            mode === 'franchise' ? 'Tell us about your experience and goals…' :
                                mode === 'careers' ? 'Brief introduction and why you want to join Paradise…' :
                                    'Your message…'
                    }
                />
            </Field>

            {/* Privacy note */}
            <p className="text-xs text-gray-400">
                By submitting, you agree to our <a href="/privacy" className="underline hover:text-paradise-saffron">Privacy Policy</a>.
                {' '}Your data is handled securely and never sold.
            </p>

            <button
                id="form-submit"
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-base"
                aria-busy={loading}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5 animate-spin" aria-hidden="true" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                    </span>
                ) : (
                    mode === 'reservation' ? '🗓 Confirm Reservation' :
                        mode === 'franchise' ? '🤝 Submit Enquiry' :
                            mode === 'careers' ? '💼 Submit Application' :
                                '📩 Send Message'
                )}
            </button>
        </form>
    );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-paradise-dark dark:text-gray-200">
                {label}
            </label>
            {children}
            {error && <p role="alert" className="text-xs text-red-500">{error}</p>}
        </div>
    );
}
