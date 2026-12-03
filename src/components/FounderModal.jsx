import { useEffect } from 'react';
import { X, ArrowRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const expertiseTags = [
    'Web Development',
    'Application Development',
    'Full Stack Systems',
    'UI / UX Engineering',
];

const FounderModal = ({ isOpen, onClose }) => {
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="founder-modal-root"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="fixed inset-0 z-[3000] flex items-center justify-center p-4 sm:p-6"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="founder-modal-name"
                >
                    {/* Backdrop */}
                    <div
                        onClick={onClose}
                        className="fixed inset-0 bg-zinc-950/50"
                        aria-hidden="true"
                    />

                    {/* Studio ID Card Modal */}
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 360, damping: 28, mass: 0.85 },
                        }}
                        exit={
                            shouldReduceMotion
                                ? undefined
                                : {
                                      opacity: 0,
                                      y: 14,
                                      scale: 0.95,
                                      transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                                  }
                        }
                        className="relative z-10 w-full max-w-[400px] bg-[var(--surface-color)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-xl"
                    >
                        {/* ID Card Top Band */}
                        <div className="bg-[#141418] text-white px-5 py-3.5 flex items-center justify-between border-b border-zinc-800 relative">
                            <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded bg-[#09090B] overflow-hidden flex items-center justify-center shrink-0">
                                    <img
                                        src="/logo.png"
                                        alt=""
                                        className="w-full h-full object-cover scale-[1.18]"
                                    />
                                </span>
                                <span className="text-xs font-semibold tracking-tight">
                                    Code<span className="text-[#A78BFA]">Arcade</span>
                                </span>
                            </div>

                            {/* Lanyard Slot Cutout */}
                            <span
                                className="w-10 h-1.5 rounded-full bg-zinc-800 border border-zinc-700"
                                aria-hidden="true"
                            />

                            <div className="flex items-center gap-2.5">
                                <span
                                    className="text-[10px] tracking-[0.12em] uppercase text-zinc-400"
                                    style={{ fontFamily: 'var(--font-code)' }}
                                >
                                    ID · 01
                                </span>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close founder profile"
                                    className="w-7 h-7 rounded-md bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    <X size={15} strokeWidth={1.75} />
                                </button>
                            </div>
                        </div>

                        {/* ID Card Body */}
                        <div className="p-6">
                            {/* Portrait & Identity */}
                            <div className="flex items-center gap-4 pb-5 border-b border-[var(--border-color)]">
                                <div className="p-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] shrink-0">
                                    <img
                                        src="/founder.jpeg"
                                        alt="Sakthivel S."
                                        className="w-20 h-20 rounded-lg object-cover"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-color)] mb-1">
                                        Founder &amp; Full Stack Developer
                                    </p>
                                    <h3
                                        id="founder-modal-name"
                                        className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-color)]"
                                    >
                                        Sakthivel S.
                                    </h3>
                                    <p className="inline-flex items-center gap-1 text-xs text-[var(--text-subtle)] mt-1">
                                        <MapPin size={12} />
                                        <span>Tamil Nadu, India</span>
                                    </p>
                                </div>
                            </div>

                            {/* Bio */}
                            <p className="py-4 text-sm text-[var(--text-muted)] leading-[1.6]">
                                Building practical digital solutions through technology, creativity and innovation.
                            </p>

                            {/* Expertise Tags */}
                            <div className="pb-5 border-b border-[var(--border-color)]">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-subtle)] mb-2.5">
                                    Focus Areas
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {expertiseTags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-color)] text-xs font-medium text-[var(--text-color)]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-5 flex items-center justify-between gap-3">
                                <a
                                    href="#contact"
                                    onClick={onClose}
                                    className="group flex-1 inline-flex items-center justify-center gap-2 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                                >
                                    <span>Start a Project</span>
                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                                    />
                                </a>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-color)] hover:bg-[var(--surface-subtle)] text-sm font-medium text-[var(--text-color)] transition-colors cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FounderModal;
