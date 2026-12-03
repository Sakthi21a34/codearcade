import { Code2, Layers, Compass, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const principles = [
    {
        icon: Code2,
        title: 'Clean, Maintainable Code',
        description: 'Structured codebases with clear conventions your team can easily extend.',
    },
    {
        icon: Layers,
        title: 'Practical Architecture',
        description: 'Scalable systems tailored to real workflows without unnecessary bloat.',
    },
    {
        icon: Compass,
        title: 'Transparent Process',
        description: 'Direct collaboration with the developer—clear milestones, zero guesswork.',
    },
    {
        icon: Clock,
        title: 'Reliable Delivery',
        description: 'Predictable shipping timelines with testing and production readiness built in.',
    },
];

const techStack = [
    'React',
    'JavaScript',
    'HTML5 / CSS3',
    'Python',
    'FastAPI',
    'Kotlin',
    'Firebase',
    'Supabase',
];

const About = () => {
    const shouldReduceMotion = useReducedMotion();

    const leftMotion = shouldReduceMotion
        ? {}
        : {
              initial: { opacity: 0, y: 14 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.2 },
              transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          };

    return (
        <section
            id="about"
            className="border-b border-[var(--border-color)] bg-[var(--bg-color)] py-20 md:py-28"
        >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
                    {/* Left Column: Agency Intro & Core Stack */}
                    <motion.div {...leftMotion} className="lg:col-span-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-color)] mb-3">
                            About &amp; Why Us
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--text-color)] mb-4">
                            Built for clarity and trust.
                        </h2>
                        <p className="text-base text-[var(--text-muted)] leading-[1.6] mb-8">
                            CodeArcade is an independent software studio based in Tamil Nadu, India. We partner directly with startups and businesses to ship fast, dependable digital products.
                        </p>

                        {/* Core Stack */}
                        <div className="pt-6 border-t border-[var(--border-color)]">
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-subtle)] mb-3">
                                Core Stack
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-2.5 py-1 rounded-md border border-[var(--border-color)] bg-[var(--surface-color)] text-xs font-medium text-[var(--text-color)]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Engineering Principles Grid */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {principles.map((item, idx) => {
                            const Icon = item.icon;
                            const cardMotion = shouldReduceMotion
                                ? {}
                                : {
                                      initial: { opacity: 0, y: 16 },
                                      whileInView: { opacity: 1, y: 0 },
                                      whileHover: { y: -3 },
                                      viewport: { once: true, amount: 0.15 },
                                      transition: {
                                          duration: 0.35,
                                          delay: idx * 0.06,
                                          ease: [0.16, 1, 0.3, 1],
                                      },
                                  };

                            return (
                                <motion.article
                                    key={item.title}
                                    {...cardMotion}
                                    className="group bg-[var(--surface-color)] border border-[var(--border-color)] hover:border-[var(--accent-color)]/40 rounded-xl p-6 transition-colors duration-200"
                                >
                                    <div className="w-9 h-9 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] group-hover:bg-[var(--accent-soft)] group-hover:border-[var(--accent-color)]/30 flex items-center justify-center text-[var(--accent-color)] mb-4 transition-colors duration-200">
                                        <Icon size={18} strokeWidth={1.75} />
                                    </div>
                                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text-color)] mb-1.5">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-[var(--text-muted)] leading-[1.6]">
                                        {item.description}
                                    </p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
