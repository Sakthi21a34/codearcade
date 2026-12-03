import { ArrowRight, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const Hero = () => {
    const shouldReduceMotion = useReducedMotion();

    const fadeUp = (delay = 0) =>
        shouldReduceMotion
            ? {}
            : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] },
              };

    const codeLines = [
        <span key="l1">
            <span className="text-[#A78BFA]">export const</span>{' '}
            <span className="text-zinc-100">codeArcade</span>{' '}
            <span className="text-zinc-500">=</span> {'{'}
        </span>,
        <span key="l2">
            {'  '}<span className="text-zinc-400">focus</span>:{' '}
            <span className="text-[#67E8F9]">[&quot;Web Apps&quot;, &quot;Mobile&quot;, &quot;APIs&quot;]</span>,
        </span>,
        <span key="l3">
            {'  '}<span className="text-zinc-400">stack</span>: [
        </span>,
        <span key="l4">
            {'    '}<span className="text-[#67E8F9]">&quot;React&quot;</span>,{' '}
            <span className="text-[#67E8F9]">&quot;Python&quot;</span>,{' '}
            <span className="text-[#67E8F9]">&quot;Kotlin&quot;</span>,{' '}
            <span className="text-[#67E8F9]">&quot;Firebase&quot;</span>
        </span>,
        <span key="l5">{'  '}],</span>,
        <span key="l6">
            {'  '}<span className="text-zinc-400">delivery</span>:{' '}
            <span className="text-[#A78BFA]">&quot;Milestone-driven&quot;</span>,
        </span>,
        <span key="l7">
            {'  '}<span className="text-zinc-400">standard</span>:{' '}
            <span className="text-[#A78BFA]">&quot;Clean &amp; maintainable&quot;</span>,
        </span>,
        <span key="l8">
            {'}'};
            {!shouldReduceMotion && (
                <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block w-1.5 h-3.5 bg-[#A78BFA] align-middle ml-1.5"
                />
            )}
        </span>,
    ];

    return (
        <section
            id="home"
            className="border-b border-[var(--border-color)] bg-[var(--bg-color)] pt-28 pb-16 md:pt-36 md:pb-24"
        >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    {/* Left Editorial Column */}
                    <div className="lg:col-span-7">
                        <motion.div
                            {...fadeUp(0)}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--surface-color)] text-xs font-medium text-[var(--text-muted)] mb-6"
                        >
                            <span
                                className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]"
                                aria-hidden="true"
                            />
                            <span>Software Studio</span>
                        </motion.div>

                        <motion.h1
                            {...fadeUp(0.06)}
                            className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-color)] mb-5"
                        >
                            Reliable software for modern businesses.
                        </motion.h1>

                        <motion.p
                            {...fadeUp(0.12)}
                            className="text-lg text-[var(--text-muted)] leading-[1.55] max-w-[500px] mb-8"
                        >
                            Fast, maintainable web apps, mobile software, and custom systems—engineered from idea to launch.
                        </motion.p>

                        <motion.div {...fadeUp(0.18)} className="flex flex-wrap items-center gap-3.5">
                            <a
                                href="#contact"
                                className="group inline-flex items-center justify-center gap-2 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] active:scale-[0.98] text-white text-sm font-medium px-6 py-3 rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] focus-visible:ring-offset-2"
                            >
                                <span>Start a Project</span>
                                <ArrowRight
                                    size={16}
                                    strokeWidth={2}
                                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                                />
                            </a>

                            <a
                                href="#features"
                                className="inline-flex items-center justify-center bg-[var(--surface-color)] hover:bg-[var(--surface-subtle)] active:scale-[0.98] text-[var(--text-color)] border border-[var(--border-color)] text-sm font-medium px-6 py-3 rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] focus-visible:ring-offset-2"
                            >
                                Explore Services
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Branded Engineering Window */}
                    <motion.div
                        {...fadeUp(0.14)}
                        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5"
                    >
                        <div className="rounded-xl border border-zinc-800 bg-[#141418] text-zinc-100 overflow-hidden shadow-sm">
                            {/* Window Top Bar */}
                            <div className="px-4 py-3 border-b border-zinc-800/90 bg-[#0E0E12] flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                                    <Terminal size={13} className="text-[#A78BFA]" />
                                    <span>studio.config.ts</span>
                                </div>
                                <div className="flex items-center gap-1.5" aria-hidden="true">
                                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                </div>
                            </div>

                            {/* Animated Line-by-Line Spec */}
                            <div
                                className="p-5 sm:p-6 text-xs sm:text-[13px] leading-[1.75] overflow-x-auto"
                                style={{ fontFamily: 'var(--font-code)' }}
                            >
                                <pre className="m-0 text-zinc-300">
                                    <code>
                                        {codeLines.map((line, i) => (
                                            <motion.span
                                                key={i}
                                                initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    duration: 0.28,
                                                    delay: 0.22 + i * 0.045,
                                                    ease: [0.16, 1, 0.3, 1],
                                                }}
                                                className="block"
                                            >
                                                {line}
                                            </motion.span>
                                        ))}
                                    </code>
                                </pre>
                            </div>

                            {/* Window Footer Strip */}
                            <div className="px-4 py-3 border-t border-zinc-800/90 bg-[#0E0E12] flex items-center justify-between text-xs text-zinc-400">
                                <span>Idea to launch</span>
                                <span className="inline-flex items-center gap-1.5 text-zinc-300">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                                    <span>Production Ready</span>
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Grounded Studio Metadata Strip */}
                <motion.div
                    {...fadeUp(0.24)}
                    className="mt-14 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[var(--text-muted)]"
                >
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <span>Web &amp; Mobile</span>
                        <span className="hidden sm:inline text-[var(--border-color)]" aria-hidden="true">
                            /
                        </span>
                        <span>Custom Systems</span>
                        <span className="hidden sm:inline text-[var(--border-color)]" aria-hidden="true">
                            /
                        </span>
                        <span>Direct Engineering</span>
                    </div>
                    <span className="text-[var(--text-subtle)]">
                        Tamil Nadu, India · Remote Worldwide
                    </span>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
