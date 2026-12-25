import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import ImageLightboxModal from "./ImageLightboxModal";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./SectionHeading";
import projects, { filterCategories } from "../data/projects";
import "./Projects.css";

const ckdPreview = {
  id: "ckd-predict-preview",
  num: "09",
  title: "CKD Predict",
  category: "AI / ML",
  categories: ["AI / ML"],
  description:
    "Machine-learning web interface preview for chronic kidney disease prediction and screening.",
  technologies: ["Python", "Machine Learning"],
  image: "/projects/ckd-predict.webp",
  status: "Preview",
  isPreviewOnly: true,
};

const featuredFirst = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
];
const showcaseProjects = [...featuredFirst, ckdPreview];
const ckdImages = [ckdPreview.image];

const ORBIT_RX = 420;
const ORBIT_RY = 230;

function OrbitCard({ project, index, total, angleValue, isHovered, onHover, onOpen }) {
  const baseDeg = (index / Math.max(total, 1)) * 360 - 90;

  const x = useTransform(angleValue, (offset) => {
    const rad = ((baseDeg + offset) * Math.PI) / 180;
    return Math.cos(rad) * ORBIT_RX;
  });

  const y = useTransform(angleValue, (offset) => {
    const rad = ((baseDeg + offset) * Math.PI) / 180;
    return Math.sin(rad) * ORBIT_RY;
  });

  const scale = useTransform(angleValue, (offset) => {
    const rad = ((baseDeg + offset) * Math.PI) / 180;
    // Slight 3D orbital depth: bottom front is closest (1.06), top back is slightly further (0.9)
    const depth = (Math.sin(rad) + 1) / 2;
    return 0.9 + depth * 0.16;
  });

  const opacity = useTransform(angleValue, (offset) => {
    const rad = ((baseDeg + offset) * Math.PI) / 180;
    const depth = (Math.sin(rad) + 1) / 2;
    return 0.78 + depth * 0.22;
  });

  const zIndex = useTransform(angleValue, (offset) => {
    const rad = ((baseDeg + offset) * Math.PI) / 180;
    const depth = Math.round(((Math.sin(rad) + 1) / 2) * 18);
    return 5 + depth;
  });

  const displayNum = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      style={{ x, y, scale, opacity, zIndex }}
      className={`orbit-card-slot ${isHovered ? "!z-40" : ""}`}
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        onFocus={() => onHover(project)}
        onBlur={() => onHover(null)}
        aria-label={`View ${project.title} ${project.isPreviewOnly ? "preview" : "case study"}`}
        aria-haspopup="dialog"
        data-cursor-hover
        className={`orbit-card group focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-3 ${
          isHovered ? "orbit-card--front" : ""
        }`}
      >
        <div className="orbit-card__media">
          <img
            src={project.image}
            alt={project.altText || `${project.title} preview`}
            width="320"
            height="180"
            loading={index < 4 ? "eager" : "lazy"}
            decoding="async"
          />
          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-bg/85 backdrop-blur-md font-mono text-[9px] font-semibold text-orange border border-border-soft">
            {displayNum}
          </span>
        </div>

        <div className="px-2.5 py-2 flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-[11px] leading-tight text-ink group-hover:text-orange transition-colors truncate">
              {project.title}
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted truncate mt-0.5">
              {project.category}
            </p>
          </div>
          <ArrowUpRight
            size={12}
            aria-hidden="true"
            className="text-ink-muted group-hover:text-orange shrink-0 transition-colors"
          />
        </div>
      </button>
    </motion.div>
  );
}

function ScrollOrbitStage({ projectsList, onOpen }) {
  const scrollWrapRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hoveredProject, setHoveredProject] = useState(null);
  const [manualStep, setManualStep] = useState(0);

  const stepDeg = 360 / Math.max(projectsList.length, 1);

  const { scrollYProgress } = useScroll({
    target: scrollWrapRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.45,
  });

  const combinedAngle = useTransform(smoothProgress, (p) => {
    const scrollAngle = reducedMotion ? 0 : p * 360;
    return scrollAngle + manualStep * stepDeg;
  });

  const centerProject = hoveredProject || projectsList[0];

  return (
    <div ref={scrollWrapRef} className="relative h-[220vh]">
      <div className="sticky top-16 min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center py-4 overflow-hidden">
        <div className="orbit-stage">
          <div className="orbit-scale-wrap">
            {/* Solar System Concentric Rings */}
            <div className="orbit-track orbit-track--outer" aria-hidden="true" />
            <div className="orbit-track orbit-track--main" aria-hidden="true" />
            <div className="orbit-track orbit-track--inner" aria-hidden="true" />
            <div className="orbit-track orbit-track--core" aria-hidden="true" />

            {/* Decorative Mini Planets orbiting the Sun Hub */}
            <div className="orbit-mini-planet-ring" aria-hidden="true">
              <span
                className="orbit-mini-planet w-2.5 h-2.5"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #7dd3fc, #1d6fa5)",
                  boxShadow: "0 0 10px rgba(56, 189, 248, 0.7)",
                }}
              />
            </div>
            <div className="orbit-mini-planet-ring orbit-mini-planet-ring--rev" aria-hidden="true">
              <span
                className="orbit-mini-planet w-2 h-2"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #f8fafc, #60a5fa)",
                  boxShadow: "0 0 10px rgba(147, 197, 253, 0.85)",
                }}
              />
            </div>

            {/* Central Glowing Sun Hub displaying the hovered/active project */}
            {centerProject && (
              <button
                type="button"
                onClick={() => onOpen(centerProject)}
                data-cursor-hover
                aria-label={`Open ${centerProject.title}`}
                className="orbit-sun-hub group cursor-pointer focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-4"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-orange font-semibold">
                  {hoveredProject ? "Selected Orbit" : "Scroll to Orbit"}
                </span>
                <span className="mt-1.5 font-display font-bold text-sm leading-snug text-ink group-hover:text-orange transition-colors line-clamp-2">
                  {centerProject.title}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                  {centerProject.category}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange text-bg font-mono text-[9px] font-semibold uppercase tracking-wider">
                  Open <ArrowUpRight size={10} />
                </span>
              </button>
            )}

            {/* Rotating Ring of Normal-Sized Project Cards */}
            {projectsList.map((project, index) => (
              <OrbitCard
                key={project.id}
                project={project}
                index={index}
                total={projectsList.length}
                angleValue={combinedAngle}
                isHovered={hoveredProject?.id === project.id}
                onHover={setHoveredProject}
                onOpen={onOpen}
              />
            ))}
          </div>
        </div>

        {/* Manual Step Controls */}
        <div className="mt-1 flex items-center gap-3 z-30">
          <button
            type="button"
            onClick={() => setManualStep((s) => s + 1)}
            aria-label="Rotate projects clockwise"
            data-cursor-hover
            className="flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-border-soft text-ink-soft hover:text-orange hover:border-orange/50 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted select-none">
            Scroll down or click to rotate • {projectsList.length} projects
          </span>
          <button
            type="button"
            onClick={() => setManualStep((s) => s - 1)}
            aria-label="Rotate projects counter-clockwise"
            data-cursor-hover
            className="flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-border-soft text-ink-soft hover:text-orange hover:border-orange/50 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCardItem({ project, index, onOpen }) {
  const reducedMotion = useReducedMotion();
  const displayNum = String(index + 1).padStart(2, "0");

  return (
    <motion.li
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.42, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }
      }
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`View ${project.title} ${project.isPreviewOnly ? "preview" : "case study"}`}
        aria-haspopup="dialog"
        data-cursor-hover
        className="project-card group focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-3"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border-soft bg-surface-2/55">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] font-medium text-orange shrink-0">
              {displayNum}
            </span>
            <span className="h-3 w-px bg-border shrink-0" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted truncate">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-soft border border-orange/30 font-mono text-[9px] uppercase tracking-wider text-orange">
                <Sparkles size={9} aria-hidden="true" />
                Featured
              </span>
            )}
            <span
              aria-hidden="true"
              className="flex items-center justify-center w-6.5 h-6.5 rounded-full border border-border-soft text-ink-muted transition-all duration-300 group-hover:bg-orange group-hover:border-orange group-hover:text-bg"
            >
              <ArrowUpRight size={13} />
            </span>
          </div>
        </div>

        <div className="project-card__media">
          <img
            src={project.image}
            alt={project.altText || `${project.title} preview`}
            width="640"
            height="400"
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
          />
          {project.status && (
            <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-bg/85 backdrop-blur-md border border-border-soft font-mono text-[10px] tracking-wide text-ink-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" aria-hidden="true" />
              {project.status}
            </span>
          )}
        </div>

        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-display font-semibold text-lg tracking-tight text-ink group-hover:text-orange transition-colors">
            {project.title}
          </h3>

          {project.description && (
            <p className="mt-2 text-sm text-ink-soft leading-relaxed line-clamp-2 flex-1">
              {project.description}
            </p>
          )}

          {project.technologies?.length > 0 && (
            <div className="mt-4 pt-3 border-t border-border-soft/70 flex flex-wrap items-center gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-surface-2/85 border border-border-soft/70 font-mono text-[10px] text-ink-muted"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </button>
    </motion.li>
  );
}

export default function Projects({ activeProject, onOpen }) {
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("orbit");
  const [internalProject, setInternalProject] = useState(null);
  const [showCkdPreview, setShowCkdPreview] = useState(false);

  const query = searchQuery.trim().toLowerCase();

  const filteredProjects = showcaseProjects.filter((project) => {
    const matchesCategory = filter === "ALL" || project.categories.includes(filter);
    const searchableContent = [
      project.title,
      project.description,
      project.category,
      project.status,
      ...(project.technologies ?? []),
      ...(project.features ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchableContent.includes(query);
  });

  const openCaseStudy = onOpen ?? setInternalProject;
  const handleOpen = (project) => {
    if (project === ckdPreview) {
      setShowCkdPreview(true);
    } else {
      openCaseStudy(project);
    }
  };

  return (
    <section
      id="projects"
      className="relative py-24 md:py-28 border-y border-border-soft/70"
      aria-labelledby="projects-heading"
    >
      {/* Subtle Solar Backdrop for Mobile / Grid View */}
      <div className="solar-mobile-backdrop lg:hidden" aria-hidden="true">
        <span className="solar-mobile-sun" />
        <div className="solar-mobile-orbit" style={{ "--m-orbit": "180px", "--m-dur": "22s" }} />
        <div className="solar-mobile-orbit" style={{ "--m-orbit": "300px", "--m-dur": "36s" }} />
        <div className="solar-mobile-orbit" style={{ "--m-orbit": "430px", "--m-dur": "52s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div id="projects-heading">
            <SectionHeading
              label="SOLAR SHOWCASE"
              title="Projects"
              accent="& Builds"
              subtitle="Scroll to orbit through every project around the center, or switch to grid view anytime."
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span
              role="status"
              className="font-mono text-xs tracking-wider text-ink-muted px-3 py-1.5 rounded-full bg-surface/85 backdrop-blur-md border border-border-soft"
            >
              <span className="text-orange font-semibold">{filteredProjects.length}</span>{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </span>

            {/* Orbit / Grid Toggle (desktop) */}
            <div
              role="group"
              aria-label="Projects layout view"
              className="hidden lg:inline-flex items-center p-1 rounded-full bg-surface/85 backdrop-blur-md border border-border-soft"
            >
              <button
                type="button"
                onClick={() => setViewMode("orbit")}
                aria-pressed={viewMode === "orbit"}
                aria-label="Solar orbit view"
                data-cursor-hover
                className={`p-2 rounded-full transition-colors ${
                  viewMode === "orbit"
                    ? "bg-orange text-bg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Orbit size={15} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                data-cursor-hover
                className={`p-2 rounded-full transition-colors ${
                  viewMode === "grid"
                    ? "bg-orange text-bg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <LayoutGrid size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Pills + Search Toolbar */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-border-soft/80">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
            {filterCategories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(category)}
                  data-cursor-hover
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wider uppercase transition-colors ${
                    isActive
                      ? "text-bg font-semibold"
                      : "text-ink-muted bg-surface/85 backdrop-blur-md border border-border-soft hover:text-ink hover:border-orange/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-orange"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {category === "ALL" ? "All" : category}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="relative flex items-center w-full md:w-64 shrink-0">
            <span className="sr-only">Search projects</span>
            <Search
              size={15}
              aria-hidden="true"
              className="absolute left-3.5 text-ink-muted pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search title or tech..."
              className="w-full h-10 pl-9 pr-9 rounded-full bg-surface/85 backdrop-blur-md border border-border-soft text-sm text-ink placeholder:text-ink-muted focus:border-orange/60 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                data-cursor-hover
                className="absolute right-3 text-ink-muted hover:text-orange transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </label>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center rounded-2xl border border-dashed border-border bg-surface/75 backdrop-blur-md">
            <p className="font-display text-lg text-ink">No projects match your filters.</p>
            <p className="mt-1 text-sm text-ink-muted">
              Try another keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilter("ALL");
              }}
              data-cursor-hover
              className="mt-5 px-5 py-2 rounded-full bg-orange text-bg font-mono text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Scroll-Driven Circular Orbit View */}
            {viewMode === "orbit" && (
              <div className="hidden lg:block mt-2">
                <ScrollOrbitStage projectsList={filteredProjects} onOpen={handleOpen} />
              </div>
            )}

            {/* Mobile/Tablet always Grid, Desktop when Grid mode selected */}
            <AnimatePresence mode="wait">
              <motion.ul
                key={`grid-${viewMode}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`mt-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
                  viewMode === "orbit" ? "grid lg:hidden" : "grid"
                }`}
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCardItem
                    key={project.id}
                    project={project}
                    index={index}
                    onOpen={handleOpen}
                  />
                ))}
              </motion.ul>
            </AnimatePresence>
          </>
        )}
      </div>

      {activeProject === undefined && (
        <ProjectModal project={internalProject} onClose={() => setInternalProject(null)} />
      )}
      <ImageLightboxModal
        images={ckdImages}
        title={ckdPreview.title}
        isOpen={showCkdPreview}
        onClose={() => setShowCkdPreview(false)}
      />
    </section>
  );
}
