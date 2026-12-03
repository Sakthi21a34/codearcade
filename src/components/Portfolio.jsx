import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Genuine project entries sourced directly from the workspace.
 * Optional `image` paths (e.g. '/projects/mediquick.png') render a 16:10
 * screenshot frame automatically once added to `public/`.
 */
const projects = [
    {
        id: 'mediquick-ai',
        category: 'Healthcare & AI',
        title: 'MediQuick AI',
        summary: 'AI medical triage, injury analysis, vitals tracking, and recovery summaries.',
        highlights: [
            'Visual injury triage via FastAPI',
            'Vitals monitoring & predictive alerts',
            'SOS workflow & doctor summary export',
        ],
        stack: ['React 19', 'FastAPI', 'Python', 'Supabase', 'Tailwind CSS'],
        image: null,
        link: null,
    },
    {
        id: 'codearcade-portal',
        category: 'Web & Admin System',
        title: 'CodeArcade Client Portal',
        summary: 'Agency platform and real-time admin console for client intake and lead tracking.',
        highlights: [
            'Validated lead intake on Firestore',
            '/admin console with instant search',
            'Responsive React & Vite build',
        ],
        stack: ['React 19', 'Vite', 'Firebase Firestore', 'Tailwind CSS'],
        image: null,
        link: {
            label: 'GitHub',
            href: 'https://github.com/Code-Arcade',
        },
    },
];

const Portfolio = ({ onOpenFounder }) => {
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
            id="work"
            className="border-b border-[var(--border-color)] bg-[var(--surface-color)] py-20 md:py-28"
        >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div
                    {...headerMotion}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
                >
                    <div className="max-w-[540px]">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-color)] mb-3">
                            Selected Work
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--text-color)] mb-3">
                            Built for production.
                        </h2>
                        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-[1.55]">
                            Real applications engineered across web, backend, and AI.
                        </p>
                    </div>

                    <a
                        href="https://github.com/Code-Arcade"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors shrink-0"
                    >
                        <span>View GitHub</span>
                        <ArrowUpRight
                            size={15}
                            strokeWidth={2}
                            className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {projects.map((project, idx) => {
                        const cardMotion = shouldReduceMotion
                            ? {}
                            : {
                                  initial: { opacity: 0, y: 16 },
                                  whileInView: { opacity: 1, y: 0 },
                                  whileHover: { y: -4 },
                                  viewport: { once: true, amount: 0.15 },
                                  transition: {
                                      duration: 0.35,
                                      delay: idx * 0.08,
                                      ease: [0.16, 1, 0.3, 1],
                                  },
                              };

                        return (
                            <motion.article
                                key={project.id}
                                {...cardMotion}
                                className="flex flex-col justify-between bg-[var(--bg-color)] border border-[var(--border-color)] hover:border-[var(--accent-color)]/40 rounded-xl overflow-hidden transition-colors duration-200"
                            >
                                {project.image && (
                                    <div className="aspect-[16/10] w-full border-b border-[var(--border-color)] bg-[var(--surface-subtle)] overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={`${project.title} screenshot`}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                <div className="p-7 md:p-8 flex-1 flex flex-col justify-between gap-6">
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-2.5">
                                            <span className="text-xs font-medium text-[var(--accent-color)]">
                                                {project.category}
                                            </span>
                                            {project.link && (
                                                <a
                                                    href={project.link.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors"
                                                >
                                                    <span>{project.link.label}</span>
                                                    <ArrowUpRight
                                                        size={13}
                                                        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                    />
                                                </a>
                                            )}
                                        </div>

                                        <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--text-color)] mb-2">
                                            {project.title}
                                        </h3>

                                        <p className="text-sm text-[var(--text-muted)] leading-[1.6] mb-5">
                                            {project.summary}
                                        </p>

                                        <ul className="space-y-2 list-none m-0 p-0">
                                            {project.highlights.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2.5 text-sm text-[var(--text-color)]"
                                                >
                                                    <Check
                                                        size={15}
                                                        strokeWidth={2}
                                                        className="text-[var(--accent-color)] shrink-0 mt-0.5"
                                                    />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Tech Stack Tags */}
                                    <div className="pt-5 border-t border-[var(--border-color)] flex flex-wrap gap-2">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded-md border border-[var(--border-color)] bg-[var(--surface-color)] text-xs font-medium text-[var(--text-muted)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* External Archives & Collaboration Bar */}
                <motion.div
                    {...headerMotion}
                    className="mt-6 p-5 md:px-7 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                    <p className="text-sm text-[var(--text-muted)]">
                        Want a closer look at past builds?
                    </p>
                    <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <button
                            type="button"
                            onClick={onOpenFounder}
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors cursor-pointer"
                        >
                            <span>Founder Profile</span>
                            <ArrowUpRight
                                size={15}
                                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </button>
                        <span className="text-[var(--border-color)]" aria-hidden="true">
                            |
                        </span>
                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-color)] hover:text-[var(--accent-hover)] transition-colors"
                        >
                            <span>Request a Demo</span>
                            <ArrowUpRight
                                size={15}
                                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;
