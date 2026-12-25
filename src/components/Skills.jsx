import { motion, useReducedMotion } from "framer-motion";
import {
  Layout,
  Server,
  Terminal,
  Database,
  Brain,
  Smartphone,
  Atom,
  Braces,
  FileCode,
  Palette,
  Wind,
  Zap,
  Route,
  Plug,
  Coffee,
  Cpu,
  Table2,
  Flame,
  Sparkles,
  GitBranch,
  FolderGit2,
  Box,
  Workflow,
  Layers,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    id: "frontend",
    num: "01",
    title: "Frontend",
    summary: "Responsive interfaces, interactive UI systems & modern web performance.",
    icon: Layout,
    skills: [
      { name: "React", icon: Atom, tag: "Core" },
      { name: "JavaScript", icon: Braces, tag: "Core" },
      { name: "HTML", icon: FileCode, tag: "Core" },
      { name: "CSS", icon: Palette, tag: "Strong" },
      { name: "Tailwind CSS", icon: Wind, tag: "Strong" },
      { name: "Vite", icon: Zap, tag: "Working" },
    ],
  },
  {
    id: "backend",
    num: "02",
    title: "Backend",
    summary: "Scalable REST APIs, business logic & server-side architecture.",
    icon: Server,
    skills: [
      { name: "Node.js", icon: Server, tag: "Strong" },
      { name: "Express.js", icon: Route, tag: "Strong" },
      { name: "REST APIs", icon: Plug, tag: "Core" },
    ],
  },
  {
    id: "programming",
    num: "03",
    title: "Programming",
    summary: "Strong problem-solving foundations across OOP & scripting languages.",
    icon: Terminal,
    skills: [
      { name: "Python", icon: FileCode, tag: "Strong" },
      { name: "Java", icon: Coffee, tag: "Working" },
      { name: "C", icon: Cpu, tag: "Strong" },
    ],
  },
  {
    id: "database",
    num: "04",
    title: "Database",
    summary: "Relational schema design, querying & structured data management.",
    icon: Database,
    skills: [
      { name: "MySQL", icon: Database, tag: "Strong" },
      { name: "DBMS", icon: Table2, tag: "Strong" },
    ],
  },
  {
    id: "aiml",
    num: "05",
    title: "AI / ML",
    summary: "Practical machine-learning models, vision workflows & experimentation.",
    icon: Brain,
    skills: [
      { name: "TensorFlow", icon: Brain, tag: "Working" },
      { name: "PyTorch", icon: Flame, tag: "Familiar" },
      { name: "Machine Learning", icon: Sparkles, tag: "Working" },
      { name: "AI / ML", icon: Cpu, tag: "Working" },
    ],
  },
  {
    id: "mobile-tools",
    num: "06",
    title: "Mobile & Tools",
    summary: "Cross-platform mobile builds, version control & CI/CD workflows.",
    icon: Smartphone,
    skills: [
      { name: "Android", icon: Smartphone, tag: "Strong" },
      { name: "Kotlin", icon: Layers, tag: "Working" },
      { name: "Flutter", icon: Smartphone, tag: "Familiar" },
      { name: "Git", icon: GitBranch, tag: "Core" },
      { name: "GitHub", icon: FolderGit2, tag: "Core" },
      { name: "Docker", icon: Box, tag: "Familiar" },
      { name: "GitHub Actions", icon: Workflow, tag: "Familiar" },
    ],
  },
];

const totalTechCount = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

const tagStyle = {
  Core: "text-orange bg-orange-soft border-orange/30",
  Strong: "text-ink-soft bg-surface-2 border-border",
  Working: "text-ink-muted bg-surface-2/60 border-border-soft",
  Familiar: "text-ink-muted bg-transparent border-border-soft",
};

export default function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 lg:py-28 overflow-hidden bg-bg-soft/35 border-b border-border-soft/70"
      aria-labelledby="skills-heading"
    >
      {/* Soft blue atmospheric ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[380px] h-[380px] rounded-full bg-orange/8 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <div id="skills-heading">
            <SectionHeading
              number="05"
              label="CORE SKILLS"
              title="Core"
              accent="Skills"
              subtitle="Everything I build with — visible at a glance across all domains."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-end font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" aria-hidden="true" />
              <strong className="text-ink font-semibold">{skillCategories.length}</strong> Domains
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-soft">
              <strong className="text-orange font-semibold">{totalTechCount}</strong> Technologies
            </span>
          </div>
        </div>

        {/* Open Architectural Ledger — All Domains & Skills Visible on Scroll */}
        <div className="border-t border-border">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = category.icon;

            return (
              <motion.div
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }
                }
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center py-7 sm:py-8 px-2 sm:px-4 -mx-2 sm:-mx-4 border-b border-border transition-colors duration-250 hover:bg-surface/65"
              >
                {/* Hover Left Accent Bar */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-orange scale-y-0 origin-center transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Left: Domain Index, Title & Focus Summary */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="flex flex-col items-center shrink-0">
                    <span className="font-mono text-xs font-semibold text-orange tracking-wider">
                      {category.num}
                    </span>
                    <span className="mt-2 flex items-center justify-center w-9 h-9 rounded-xl bg-orange-soft border border-orange/20 text-orange transition-colors group-hover:bg-orange group-hover:text-bg">
                      <CategoryIcon size={16} />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display font-semibold text-xl sm:text-[1.35rem] tracking-tight text-ink group-hover:text-orange transition-colors">
                        {category.title}
                      </h3>
                      <span className="font-mono text-[10px] text-ink-muted">
                        ({category.skills.length})
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-soft leading-relaxed max-w-sm">
                      {category.summary}
                    </p>
                  </div>
                </div>

                {/* Right: All Skill Chips Visible Simultaneously */}
                <ul className="lg:col-span-8 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <li
                        key={skill.name}
                        className="group/chip inline-flex items-center gap-2.5 pl-2.5 pr-2 py-2 rounded-xl border border-border-soft bg-surface transition-all duration-200 hover:border-orange/55 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(59,130,246,0.12)]"
                      >
                        <SkillIcon
                          size={14}
                          aria-hidden="true"
                          className="text-orange shrink-0"
                        />
                        <span className="font-display font-medium text-sm text-ink whitespace-nowrap">
                          {skill.name}
                        </span>
                        <span
                          className={`font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md border whitespace-nowrap ${
                            tagStyle[skill.tag] || tagStyle.Working
                          }`}
                        >
                          {skill.tag}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Simple Footer Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          <span>Scroll once — full stack visible</span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" aria-hidden="true" />
              Core
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ink-soft" aria-hidden="true" />
              Strong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" aria-hidden="true" />
              Working / Familiar
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
