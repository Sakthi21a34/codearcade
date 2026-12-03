import { useState } from 'react';
import { Mail, UserCheck, Users, Send, Loader2, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact = ({ onOpenFounder }) => {
    const shouldReduceMotion = useReducedMotion();
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [status, setStatus] = useState({ type: null, message: '' });
    const [phoneError, setPhoneError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handlePhoneChange = (e) => {
        const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
        setFormData((prev) => ({ ...prev, phone: cleaned }));
        if (phoneError) setPhoneError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const phoneDigits = formData.phone.trim();
        if (!phoneDigits) {
            setPhoneError('Mobile number is required.');
            return;
        }
        if (phoneDigits.length !== 10) {
            setPhoneError(`Mobile number must be exactly 10 digits (entered ${phoneDigits.length} digits).`);
            return;
        }
        if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
            setPhoneError('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
            return;
        }

        setPhoneError('');
        setIsLoading(true);
        setStatus({ type: null, message: '' });

        try {
            await addDoc(collection(db, 'messages'), {
                ...formData,
                timestamp: serverTimestamp(),
            });
            setStatus({ type: 'success', message: 'Message sent. We will get back to you shortly.' });
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (error) {
            console.error('Error adding document: ', error);
            setStatus({ type: 'error', message: 'Unable to send message right now. Please try again.' });
        } finally {
            setIsLoading(false);
            setTimeout(() => setStatus({ type: null, message: '' }), 5000);
        }
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            value: 'codearcade20@gmail.com',
            href: 'mailto:codearcade20@gmail.com',
        },
        {
            icon: UserCheck,
            title: 'Founder',
            value: 'View Profile — Sakthivel S.',
            onClick: onOpenFounder,
        },
        {
            icon: Users,
            title: 'Community',
            value: 'Join WhatsApp Group',
            href: 'https://chat.whatsapp.com/CI3Hu0XkLl8BCtGA9LHamN',
        },
    ];

    const fadeMotion = (delay = 0) =>
        shouldReduceMotion
            ? {}
            : {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.15 },
                  transition: { duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] },
              };

    return (
        <section
            id="contact"
            className="border-b border-[var(--border-color)] bg-[var(--surface-color)] py-20 md:py-28"
        >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
                    {/* Left Column: Header & Direct Channels */}
                    <motion.div {...fadeMotion(0)} className="lg:col-span-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-color)] mb-3">
                            Contact
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--text-color)] mb-3">
                            Start a project.
                        </h2>
                        <p className="text-base text-[var(--text-muted)] leading-[1.6] mb-8">
                            Share your requirements or timeline. We respond directly with clear next steps.
                        </p>

                        <div className="space-y-3">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;
                                const content = (
                                    <>
                                        <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] group-hover:bg-[var(--accent-soft)] group-hover:border-[var(--accent-color)]/30 flex items-center justify-center text-[var(--accent-color)] shrink-0 transition-colors">
                                            <Icon size={18} strokeWidth={1.75} />
                                        </div>
                                        <div className="flex-1 min-w-0 text-left">
                                            <p className="text-xs font-medium text-[var(--text-subtle)]">
                                                {info.title}
                                            </p>
                                            <p className="text-sm font-semibold text-[var(--text-color)] truncate">
                                                {info.value}
                                            </p>
                                        </div>
                                        <ArrowUpRight
                                            size={16}
                                            className="text-[var(--text-subtle)] group-hover:text-[var(--accent-color)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                                        />
                                    </>
                                );

                                if (info.onClick) {
                                    return (
                                        <button
                                            key={info.title}
                                            type="button"
                                            onClick={info.onClick}
                                            className="group w-full flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] hover:border-[var(--accent-color)]/40 transition-colors cursor-pointer"
                                        >
                                            {content}
                                        </button>
                                    );
                                }

                                return (
                                    <a
                                        key={info.title}
                                        href={info.href}
                                        target={info.href.startsWith('mailto:') ? undefined : '_blank'}
                                        rel={info.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                        className="group w-full flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] hover:border-[var(--accent-color)]/40 transition-colors"
                                    >
                                        {content}
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right Column: Clean Project Inquiry Form */}
                    <motion.div
                        {...fadeMotion(0.08)}
                        className="lg:col-span-7 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8"
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="block text-xs font-medium text-[var(--text-color)] mb-1.5"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required
                                        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] px-3.5 py-2.5 text-sm text-[var(--text-color)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/15 transition-colors"
                                        placeholder="Your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="block text-xs font-medium text-[var(--text-color)] mb-1.5"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required
                                        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] px-3.5 py-2.5 text-sm text-[var(--text-color)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/15 transition-colors"
                                        placeholder="you@company.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="contact-phone"
                                        className="block text-xs font-medium text-[var(--text-color)] mb-1.5"
                                    >
                                        Mobile Number
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            required
                                            maxLength={10}
                                            aria-invalid={Boolean(phoneError)}
                                            className={`w-full rounded-lg border bg-[var(--surface-color)] px-3.5 py-2.5 pr-14 text-sm text-[var(--text-color)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 transition-colors ${
                                                phoneError
                                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15'
                                                    : 'border-[var(--border-color)] focus:border-[var(--accent-color)] focus:ring-[var(--accent-color)]/15'
                                            }`}
                                            placeholder="10-digit mobile no."
                                            value={formData.phone}
                                            onChange={handlePhoneChange}
                                        />
                                        {formData.phone && (
                                            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[var(--text-subtle)]">
                                                {formData.phone.length}/10
                                            </span>
                                        )}
                                    </div>
                                    {phoneError && (
                                        <p className="mt-1.5 text-xs text-red-600 font-medium">
                                            {phoneError}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-subject"
                                        className="block text-xs font-medium text-[var(--text-color)] mb-1.5"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        id="contact-subject"
                                        type="text"
                                        required
                                        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] px-3.5 py-2.5 text-sm text-[var(--text-color)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/15 transition-colors"
                                        placeholder="Web app, mobile, MVP..."
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="block text-xs font-medium text-[var(--text-color)] mb-1.5"
                                >
                                    Project Details
                                </label>
                                <textarea
                                    id="contact-message"
                                    required
                                    rows="4"
                                    className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] px-3.5 py-2.5 text-sm text-[var(--text-color)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/15 transition-colors resize-none"
                                    placeholder="Briefly describe what you're looking to build..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] active:scale-[0.99] text-white text-sm font-medium px-6 py-3 rounded-lg transition-all disabled:opacity-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] focus-visible:ring-offset-2"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin" size={17} />
                                ) : (
                                    <Send size={16} strokeWidth={1.75} />
                                )}
                                <span>{isLoading ? 'Sending...' : 'Send Message'}</span>
                            </button>

                            <AnimatePresence>
                                {status.message && (
                                    <motion.div
                                        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                                        transition={{ duration: 0.2 }}
                                        className={`p-3.5 rounded-lg border text-sm font-medium flex items-center gap-2.5 ${
                                            status.type === 'success'
                                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                                : 'bg-red-50 border-red-200 text-red-800'
                                        }`}
                                    >
                                        {status.type === 'success' ? (
                                            <CheckCircle2 size={17} className="text-emerald-600 shrink-0" />
                                        ) : (
                                            <AlertCircle size={17} className="text-red-600 shrink-0" />
                                        )}
                                        <span>{status.message}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
