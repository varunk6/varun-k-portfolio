import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, Award, Code2, Sparkles, ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const milestones = [
  {
    num: "01",
    phase: "LEARN",
    category: "Education",
    title: "Dr. Mahalingam College of Engineering and Technology",
    subtitle: "B.Tech Information Technology",
    description:
      "Studying Information Technology with emphasis on computer science fundamentals, data structures, algorithms, and practical software engineering.",
    tags: ["Information Technology", "Computer Science", "Engineering"],
    icon: GraduationCap,
  },
  {
    num: "02",
    phase: "FOUNDATION",
    category: "Education",
    title: "Sri Krishna Matric Higher Secondary School",
    subtitle: "Higher Secondary Education",
    description:
      "Built core analytical, mathematical, and logical thinking foundations that sparked my passion for programming.",
    tags: ["Mathematics", "Science", "Academics"],
    icon: Award,
  },
  {
    num: "03",
    phase: "BUILD",
    category: "Development",
    title: "Building Practical Software",
    subtitle: "Web, Mobile & Practical Systems",
    description:
      "Architected full-stack web platforms, responsive mobile apps, and practical management software with real database backends.",
    tags: ["React", "Node.js", "Android", "MySQL"],
    icon: Code2,
  },
  {
    num: "04",
    phase: "CREATE",
    category: "Current Focus",
    title: "Full Stack & Intelligent Systems",
    subtitle: "Continuous Evolution",
    description:
      "Actively building advanced web applications, exploring AI/ML integration, and engineering practical software solutions.",
    tags: ["Full Stack", "AI / ML", "Mobile Dev", "Systems"],
    icon: Sparkles,
    isCurrent: true,
  },
];

export default function Journey() {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  return (
    <section
      id="journey"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-border-soft/70"
      aria-labelledby="journey-heading"
    >
      {/* Ambient blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-0 w-[340px] h-[340px] rounded-full bg-orange/8 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Sticky Narrative Header & Phase Compass */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div id="journey-heading">
              <SectionHeading
                number="06"
                label="JOURNEY"
                title="My"
                accent="Journey"
                subtitle="From learning the fundamentals to building practical digital products."
              />
            </div>

            {/* Minimal Phase Compass */}
            <div className="mt-8 hidden lg:flex flex-col gap-3 rounded-2xl border border-border-soft bg-surface/70 backdrop-blur-md p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                <span>Trajectory</span>
                <span className="text-orange font-semibold">01 → 04</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-medium text-ink-soft">
                {milestones.map((m, idx) => (
                  <span key={m.num} className="inline-flex items-center gap-1.5">
                    <span className={m.isCurrent ? "text-orange font-semibold" : "text-ink"}>
                      {m.phase}
                    </span>
                    {idx < milestones.length - 1 && (
                      <ArrowRight size={11} className="text-ink-muted/60" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>

              {/* Scroll-linked Progress Track */}
              <div className="mt-1 h-1 w-full rounded-full bg-surface-2 overflow-hidden" aria-hidden="true">
                <motion.div
                  style={{ scaleX: reducedMotion ? 1 : smoothLine }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-orange/60 via-orange to-sky-300"
                />
              </div>

              <p className="font-mono text-[10px] text-ink-muted flex items-center gap-2 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" aria-hidden="true" />
                Currently pursuing B.Tech IT & building software
              </p>
            </div>
          </div>

          {/* RIGHT: Scroll-Linked Vertical Chapter Spine */}
          <div ref={timelineRef} className="lg:col-span-8 relative pl-9 sm:pl-12">
            {/* Static Track Line */}
            <div
              aria-hidden="true"
              className="absolute left-[13px] sm:left-[17px] top-3 bottom-3 w-[2px] rounded-full bg-border"
            />

            {/* Live Scroll-Drawn Electric Blue Spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reducedMotion ? 1 : smoothLine }}
              className="absolute left-[13px] sm:left-[17px] top-3 bottom-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-sky-300 via-orange to-orange shadow-[0_0_14px_rgba(59,130,246,0.55)]"
            />

            <ol className="space-y-8 sm:space-y-10">
              {milestones.map((m, idx) => {
                const Icon = m.icon;

                return (
                  <motion.li
                    key={m.num}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.48, delay: Math.min(idx * 0.06, 0.2), ease: [0.22, 1, 0.36, 1] }
                    }
                    className="group relative"
                  >
                    {/* Glowing Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-9 sm:-left-12 top-6 flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 ${
                        m.isCurrent
                          ? "bg-orange border-orange text-bg shadow-[0_0_22px_rgba(59,130,246,0.65)] scale-110"
                          : "bg-bg border-border text-orange group-hover:border-orange group-hover:shadow-[0_0_14px_rgba(59,130,246,0.35)]"
                      }`}
                    >
                      {m.num}
                    </span>

                    {/* Editorial Chapter Card */}
                    <article
                      className={`relative overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                        m.isCurrent
                          ? "bg-surface border-orange/60 shadow-[0_10px_34px_rgba(59,130,246,0.14)]"
                          : "bg-surface/65 border-border-soft hover:bg-surface hover:border-orange/45 hover:-translate-y-0.5 hover:shadow-[var(--theme-shadow)]"
                      }`}
                    >
                      {/* Oversized Faint Watermark Number */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -top-3 right-4 font-display font-bold text-6xl sm:text-7xl leading-none text-orange/[0.08] group-hover:text-orange/[0.15] transition-colors"
                      >
                        {m.num}
                      </span>

                      {/* Meta Header */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex items-center justify-center w-9 h-9 rounded-xl shrink-0 transition-colors ${
                              m.isCurrent
                                ? "bg-orange text-bg"
                                : "bg-orange-soft text-orange group-hover:bg-orange group-hover:text-bg"
                            }`}
                          >
                            <Icon size={17} />
                          </span>
                          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
                            <span className="text-orange font-semibold">{m.phase}</span>
                            <span className="text-ink-muted">/</span>
                            <span className="text-ink-muted">{m.category}</span>
                          </div>
                        </div>

                        {m.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-soft border border-orange/35 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" aria-hidden="true" />
                            Active Now
                          </span>
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="relative z-10 font-display font-semibold text-xl sm:text-2xl tracking-tight text-ink group-hover:text-orange transition-colors leading-snug">
                        {m.title}
                      </h3>
                      <p className="relative z-10 mt-1 font-mono text-xs sm:text-[13px] text-orange font-medium">
                        {m.subtitle}
                      </p>

                      {/* Description */}
                      <p className="relative z-10 mt-3 text-sm sm:text-[15px] text-ink-soft leading-relaxed max-w-2xl">
                        {m.description}
                      </p>

                      {/* Tags */}
                      <div className="relative z-10 mt-5 pt-4 border-t border-border-soft/80 flex flex-wrap gap-2">
                        {m.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-surface-2 border border-border-soft font-mono text-[11px] text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
