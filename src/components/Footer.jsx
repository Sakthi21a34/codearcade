import { ArrowUpRight } from 'lucide-react';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#features' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
];

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Code-Arcade', iconClass: 'fa-brands fa-github' },
    { name: 'YouTube', href: 'https://www.youtube.com/@CodeArcade-se4rc', iconClass: 'fa-brands fa-youtube' },
    { name: 'Instagram', href: 'https://www.instagram.com/code_arcade20?igsh=MWJ0Z3ZuNjZ3aHg5bA==', iconClass: 'fa-brands fa-instagram' },
    { name: 'Telegram', href: 'https://t.me/+H2ay8bImBqcxMGJl', iconClass: 'fa-brands fa-telegram' },
    { name: 'WhatsApp', href: 'https://chat.whatsapp.com/CI3Hu0XkLl8BCtGA9LHamN', iconClass: 'fa-brands fa-whatsapp' },
];

const Footer = () => {
    return (
        <footer className="bg-[var(--bg-color)] text-[var(--text-color)]">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                <div className="py-14 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
                    {/* Brand Column */}
                    <div className="lg:col-span-5 space-y-4">
                        <a href="#home" className="inline-flex items-center gap-2.5">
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

                        <p className="text-sm text-[var(--text-muted)] leading-[1.6] max-w-[320px]">
                            Reliable web apps, mobile software, and custom systems built from Tamil Nadu, India.
                        </p>

                        <a
                            href="mailto:codearcade20@gmail.com"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors"
                        >
                            <span>codearcade20@gmail.com</span>
                            <ArrowUpRight size={14} />
                        </a>
                    </div>

                    {/* Navigation Column */}
                    <div className="lg:col-span-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-subtle)] mb-4">
                            Navigation
                        </p>
                        <ul className="space-y-2.5 list-none m-0 p-0">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect Column */}
                    <div className="lg:col-span-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-subtle)] mb-4">
                            Connect
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] hover:border-[var(--accent-color)]/40 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors"
                                >
                                    <i className={`${item.iconClass} text-sm text-[var(--text-subtle)] group-hover:text-[var(--accent-color)] transition-colors`} aria-hidden="true" />
                                    <span>{item.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="py-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
                    <p>&copy; {new Date().getFullYear()} CodeArcade. All rights reserved.</p>
                    <p>Tamil Nadu, India · Working Worldwide</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
