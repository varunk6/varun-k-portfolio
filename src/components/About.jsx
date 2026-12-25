import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Smartphone, Brain, Puzzle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import "./AboutRobot.css";

const cards = [
  {
    num: "01",
    icon: Code2,
    title: "Full Stack",
    description: "Building modern web applications",
    desktopClass: "top-1 lg:top-2 left-1/2 -translate-x-1/2",
    lineX2: "50%",
    lineY2: "15%",
  },
  {
    num: "02",
    icon: Smartphone,
    title: "App Development",
    description: "Building practical mobile applications",
    desktopClass: "right-0 lg:right-1 top-1/2 -translate-y-1/2",
    lineX2: "82%",
    lineY2: "50%",
  },
  {
    num: "03",
    icon: Brain,
    title: "AI / ML",
    description: "Exploring intelligent solutions",
    desktopClass: "left-0 lg:left-1 top-1/2 -translate-y-1/2",
    lineX2: "18%",
    lineY2: "50%",
  },
  {
    num: "04",
    icon: Puzzle,
    title: "Problem Solving",
    description: "Turning ideas into useful software",
    desktopClass: "bottom-1 lg:bottom-2 left-1/2 -translate-x-1/2",
    lineX2: "50%",
    lineY2: "85%",
  },
];

const floatAnimations = [
  { y: [-3, 3, -3], duration: 4.8, delay: 0 },
  { y: [3, -4, 3], duration: 5.4, delay: 0.7 },
  { y: [-4, 3, -4], duration: 5.0, delay: 1.4 },
  { y: [3, -3, 3], duration: 5.6, delay: 2.1 },
];

const holoParticles = [
  { left: "20%", bottom: "26%", size: 4, dur: "4.6s", delay: "0s" },
  { left: "78%", bottom: "32%", size: 3, dur: "5.2s", delay: "0.8s" },
  { left: "34%", bottom: "20%", size: 3, dur: "4.1s", delay: "1.6s" },
  { left: "66%", bottom: "22%", size: 4, dur: "5.5s", delay: "2.3s" },
  { left: "50%", bottom: "18%", size: 3, dur: "4.8s", delay: "3.1s" },
];

function HoloRobot3D({ sizeClass, reducedMotion, showBadge = true }) {
  const stageRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [14, -14]), {
    stiffness: 180,
    damping: 22,
  });
  const eyeX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 20,
  });
  const eyeY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMove = (e) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 900 }}
      className={`relative z-20 ${sizeClass}`}
      role="img"
      aria-label="Interactive animated 3D futuristic developer robot"
    >
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        className="holo-robot-shell w-full h-full p-1.5"
      >
        <div className="holo-robot-inner">
          {/* Holographic Blueprint Grid */}
          <div className="holo-grid" aria-hidden="true" />

          {/* Sweeping Video-like Scan Beam */}
          <div className="holo-scan-beam" aria-hidden="true" />

          {/* Rising Telemetry Particles */}
          {holoParticles.map((p, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="holo-particle"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: p.size,
                height: p.size,
                "--p-dur": p.dur,
                "--p-delay": p.delay,
              }}
            />
          ))}

          {/* Glowing Pedestal */}
          <div className="holo-pedestal" aria-hidden="true" />

          {/* Articulated 3D Ceramic White-Blue-Black Robot */}
          <div className="robot-rig" aria-hidden="true">
            <div className="robot-antenna">
              <span className="robot-antenna-orb" />
            </div>

            <div className="robot-head-wrap">
              <span className="robot-ear robot-ear--left" />
              <div className="robot-helmet">
                <div className="robot-visor">
                  <motion.div
                    style={reducedMotion ? undefined : { x: eyeX, y: eyeY }}
                    className="robot-eyes"
                  >
                    <span className="robot-eye" />
                    <span className="robot-eye" />
                  </motion.div>
                  <div className="robot-mouth">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <span className="robot-ear robot-ear--right" />
            </div>

            <div className="robot-neck" />

            <div className="robot-torso">
              <span className="robot-shoulder robot-shoulder--left" />
              <span className="robot-core" />
              <span className="robot-shoulder robot-shoulder--right" />
            </div>
          </div>

          {/* Minimalist Live 3D Brand Pill */}
          {showBadge && (
            <div className="absolute bottom-3 inset-x-0 flex items-center justify-center pointer-events-none z-10">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-blue-300 font-semibold bg-[#05080F]/85 px-2.5 py-0.5 rounded-full border border-[#3B82F6]/35 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
                LIVE 3D // AI CORE
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function About() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid md:grid-cols-[0.88fr_1.12fr] lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-14 items-center">
        {/* LEFT COLUMN: ABOUT ME + PARAGRAPH */}
        <div className="z-10">
          <SectionHeading title="About" accent="Me" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-6 text-ink-soft text-base sm:text-lg leading-relaxed max-w-md"
          >
            I'm a B.Tech Information Technology student passionate about
            building real-world software applications. I enjoy turning ideas
            into functional, clean and user-friendly digital products.
          </motion.p>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE 3D ROBOT TECHNOLOGY COMPOSITION */}
        <div className="relative">
          {/* DESKTOP/TABLET COMPOSITION (md and up) */}
          <div className="hidden md:flex relative w-full min-h-[520px] lg:min-h-[580px] items-center justify-center select-none">
            {/* Ambient Background Aura */}
            <div
              className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-sky-500/15 via-[#3B82F6]/20 to-indigo-600/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Connecting SVG Circuit Lines between Robot Center and 4 Floating Cards */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="robotLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              {cards.map((c) => (
                <line
                  key={c.num}
                  x1="50%"
                  y1="50%"
                  x2={c.lineX2}
                  y2={c.lineY2}
                  stroke="url(#robotLineGrad)"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  opacity="0.6"
                />
              ))}
            </svg>

            {/* Primary Tilted Technology Orbital Ring */}
            <motion.div
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              className="absolute w-[310px] h-[126px] lg:w-[350px] lg:h-[140px] pointer-events-none z-10"
              style={{ transform: "rotate(-24deg)" }}
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-[50%] border border-[#3B82F6]/45 shadow-[0_0_15px_rgba(59,130,246,0.22)] border-dashed relative">
                <div className="absolute top-1/2 -left-1 w-2.5 h-2.5 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6] animate-pulse" />
              </div>
            </motion.div>

            {/* Secondary Counter-Tilted Orbital Ring */}
            <motion.div
              animate={prefersReducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
              className="absolute w-[330px] h-[132px] lg:w-[372px] lg:h-[150px] pointer-events-none z-10"
              style={{ transform: "rotate(32deg)" }}
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-[50%] border border-sky-400/35 shadow-[0_0_12px_rgba(56,189,248,0.2)] relative">
                <div className="absolute top-0 right-1/4 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8]" />
              </div>
            </motion.div>

            {/* LIVE INTERACTIVE 3D HOLOGRAPHIC ROBOT */}
            <HoloRobot3D
              sizeClass="w-56 h-56 lg:w-68 lg:h-68"
              reducedMotion={prefersReducedMotion}
            />

            {/* FOUR FLOATING GLASS CARDS SURROUNDING THE ROBOT */}
            {cards.map((card, i) => {
              const Icon = card.icon;
              const float = floatAnimations[i];

              return (
                <motion.div
                  key={card.num}
                  animate={
                    prefersReducedMotion
                      ? { y: 0 }
                      : {
                          y: float.y,
                          transition: {
                            duration: float.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: float.delay,
                          },
                        }
                  }
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : {
                          scale: 1.04,
                          y: -4,
                          transition: { duration: 0.25 },
                        }
                  }
                  tabIndex={0}
                  className={`absolute ${card.desktopClass} z-30 w-52 sm:w-56 lg:w-60 group/interest rounded-2xl border border-border-soft bg-surface/90 backdrop-blur-md p-3.5 sm:p-4 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:border-[#3B82F6]/50 hover:shadow-[0_12px_35px_rgba(59,130,246,0.2)] focus-visible:ring-2 focus-visible:ring-[#3B82F6] cursor-default`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-bold text-[#3B82F6]">
                      {card.num}
                    </span>
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-orange-soft text-[#3B82F6] transition-colors group-hover/interest:bg-[#3B82F6]/20">
                      <Icon size={16} />
                    </div>
                  </div>
                  <p className="font-display font-semibold text-sm sm:text-base text-ink mb-1 group-hover/interest:text-[#3B82F6] transition-colors">
                    {card.title}
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* MOBILE VIEWPORT COMPOSITION (< md) */}
          <div className="md:hidden flex flex-col items-center">
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 my-6 flex items-center justify-center select-none">
              <div
                className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-sky-500/15 via-[#3B82F6]/20 to-indigo-600/15 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <motion.div
                animate={prefersReducedMotion ? {} : { rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[256px] h-[106px] pointer-events-none z-10"
                style={{ transform: "rotate(-20deg)" }}
                aria-hidden="true"
              >
                <div className="w-full h-full rounded-[50%] border border-[#3B82F6]/45 border-dashed relative">
                  <div className="absolute top-1/2 -left-1 w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
                </div>
              </motion.div>

              <HoloRobot3D
                sizeClass="w-48 h-48 sm:w-52 sm:h-52"
                reducedMotion={prefersReducedMotion}
                showBadge={false}
              />
            </div>

            <div className="w-full grid xs:grid-cols-2 gap-3.5 mt-2">
              {cards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.num}
                    initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    tabIndex={0}
                    className="group/mcard relative rounded-2xl border border-border-soft bg-surface/90 backdrop-blur-md p-4 transition-all duration-300 shadow-md hover:border-[#3B82F6]/50 focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-xs font-bold text-[#3B82F6]">
                        {card.num}
                      </span>
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-orange-soft text-[#3B82F6] group-hover/mcard:bg-[#3B82F6]/20 transition-colors">
                        <Icon size={16} />
                      </div>
                    </div>
                    <p className="font-display font-semibold text-base text-ink mb-1 group-hover/mcard:text-[#3B82F6] transition-colors">
                      {card.title}
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
