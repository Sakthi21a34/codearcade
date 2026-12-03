import { Globe, Smartphone, Server, Workflow, Rocket, Layout } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const services = [
    {
        icon: Globe,
        title: 'Web Applications',
        description: 'Fast, responsive React web apps built to scale.',
    },
    {
        icon: Smartphone,
        title: 'Mobile Development',
        description: 'Native Kotlin Android apps with reliable cloud sync.',
    },
    {
        icon: Server,
        title: 'Backend & Cloud',
        description: 'Secure APIs, auth, and databases on Python and Firebase.',
    },
    {
        icon: Workflow,
        title: 'Business Automation',
        description: 'Custom dashboards and tools that remove manual work.',
    },
    {
        icon: Rocket,
        title: 'Startup MVPs',
        description: 'Focused v1 builds scoped to launch and validate fast.',
    },
    {
        icon: Layout,
        title: 'UI & Frontend Systems',
        description: 'Clean component libraries built for clarity on every screen.',
    },
];

const Features = () => {
    const shouldReduceMotion = useReducedMotion();

    const headerMotion = shouldReduceMotion
        ? {}
        : {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.3 },
              transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          };

    return (
        <section
            id="features"
            className="border-b border-[var(--border-color)] bg-[var(--bg-color)] py-20 md:py-28"
        >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div {...headerMotion} className="max-w-[540px] mb-12 md:mb-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-color)] mb-3">
                        Services
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--text-color)] mb-3">
                        What we build.
                    </h2>
                    <p className="text-base sm:text-lg text-[var(--text-muted)] leading-[1.55]">
                        Clean architecture and dependable execution across web, mobile, and cloud.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        const itemMotion = shouldReduceMotion
                            ? {}
                            : {
                                  initial: { opacity: 0, y: 16 },
                                  whileInView: { opacity: 1, y: 0 },
                                  whileHover: { y: -4 },
                                  viewport: { once: true, amount: 0.15 },
                                  transition: {
                                      duration: 0.35,
                                      delay: idx * 0.05,
                                      ease: [0.16, 1, 0.3, 1],
                                  },
                              };

                        return (
                            <motion.article
                                key={service.title}
                                {...itemMotion}
                                className="group bg-[var(--surface-color)] border border-[var(--border-color)] hover:border-[var(--accent-color)]/40 rounded-xl p-7 transition-colors duration-200"
                            >
                                <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] group-hover:bg-[var(--accent-soft)] group-hover:border-[var(--accent-color)]/30 flex items-center justify-center text-[var(--accent-color)] mb-5 transition-colors duration-200">
                                    <Icon size={19} strokeWidth={1.75} />
                                </div>

                                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--text-color)] mb-1.5">
                                    {service.title}
                                </h3>

                                <p className="text-sm text-[var(--text-muted)] leading-[1.6]">
                                    {service.description}
                                </p>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
