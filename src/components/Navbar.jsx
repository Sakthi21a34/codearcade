import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onOpenAdmin: _onOpenAdmin }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Ensure any legacy theme attribute from earlier versions is cleared
    useEffect(() => {
        document.body.removeAttribute('data-theme');
        localStorage.removeItem('theme');
    }, []);

    // Track scroll position for subtle border emphasis
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll and support Escape key when mobile drawer is open
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };

        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    const navLinks = [
        { name: 'Services', href: '#features' },
        { name: 'Work', href: '#work' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleLogoClick = (e) => {
        setIsMenuOpen(false);
        if (window.location.pathname !== '/') {
            e.preventDefault();
            window.location.href = '/';
        }
    };

    return (
        <header
            className={`fixed top-0 inset-x-0 z-[1000] bg-white border-b transition-colors duration-200 ${
                scrolled ? 'border-[var(--border-color)]' : 'border-[var(--border-color)]/80'
            }`}
        >
            <nav
                aria-label="Primary navigation"
                className="max-w-[1200px] mx-auto h-16 px-6 md:px-10 flex items-center justify-between"
            >
                {/* Brand Lockup */}
                <a
                    href="#home"
                    onClick={handleLogoClick}
                    className="inline-flex items-center gap-2.5 text-[var(--text-color)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded-md py-1"
                >
                    <span className="w-8 h-8 rounded-lg bg-[#09090B] overflow-hidden flex items-center justify-center shrink-0">
                        <img
                            src="/logo.png"
                            alt="CodeArcade"
                            className="w-full h-full object-cover scale-[1.18]"
                        />
                    </span>
                    <span className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-color)]">
                        Code<span className="text-[var(--accent-color)]">Arcade</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <ul className="flex items-center gap-7 list-none m-0 p-0">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="relative py-1 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[var(--accent-color)] hover:after:w-full after:transition-all after:duration-200"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="h-4 w-px bg-[var(--border-color)]" aria-hidden="true" />

                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-1.5 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] active:scale-[0.98] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] focus-visible:ring-offset-2"
                    >
                        <span>Start a Project</span>
                        <ArrowUpRight
                            size={15}
                            strokeWidth={2}
                            className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] text-[var(--text-color)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                >
                    {isMenuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
                </button>
            </nav>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            onClick={() => setIsMenuOpen(false)}
                            className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-zinc-950/20 z-40"
                            aria-hidden="true"
                        />

                        {/* Drawer Panel */}
                        <motion.div
                            id="mobile-navigation"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className="md:hidden relative z-50 bg-[var(--surface-color)] border-b border-[var(--border-color)] px-6 pt-3 pb-6"
                        >
                            <ul className="flex flex-col divide-y divide-[var(--border-color)] list-none m-0 p-0">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex items-center justify-between py-3.5 text-base font-medium text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors"
                                        >
                                            <span>{link.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4">
                                <a
                                    href="#contact"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium px-4 py-3 rounded-lg transition-colors"
                                >
                                    <span>Start a Project</span>
                                    <ArrowUpRight size={16} strokeWidth={2} />
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
