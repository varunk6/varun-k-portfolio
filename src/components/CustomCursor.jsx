import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function CustomCursor() {
  const { resolvedTheme } = useTheme();
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(pointer: coarse)").matches;
  });
  const [hovering, setHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Instant pointer response for the sharp arrow
  const arrowX = useSpring(x, { stiffness: 1200, damping: 55, mass: 0.12 });
  const arrowY = useSpring(y, { stiffness: 1200, damping: 55, mass: 0.12 });

  // Slightly softer spring for the minimal hover precision ring
  const ringX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.25 });
  const ringY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.25 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const leave = () => setVisible(false);

    const onOver = (e) => {
      const target = e.target.closest(
        "a, button, [data-cursor-hover], input, textarea, select, [role='button']"
      );
      setHovering(Boolean(target));
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y, enabled]);

  if (!enabled) return null;

  const isLight = resolvedTheme === "light";
  // Black cursor on white background, white cursor on black background
  const fillColor = isLight ? "#05080F" : "#FFFFFF";
  const strokeColor = isLight ? "#FFFFFF" : "#05080F";

  return (
    <>
      {/* Minimal Crisp Hover Precision Ring (No Glow, No Blue Background) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            scale: hovering ? (isPressed ? 0.85 : 1) : 0.4,
            opacity: visible && hovering ? 0.85 : 0,
          }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="w-8 h-8 rounded-full border"
          style={{
            borderColor: fillColor,
            backgroundColor: "transparent",
          }}
        />
      </motion.div>

      {/* Unique Architectural Dart Pointer Arrow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{
          x: arrowX,
          y: arrowY,
          translateX: "-2px",
          translateY: "-2px",
          opacity: visible ? 1 : 0,
        }}
      >
        <motion.svg
          width="20"
          height="22"
          viewBox="0 0 24 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{
            scale: isPressed ? 0.82 : hovering ? 1.12 : 1,
            rotate: hovering ? -4 : 0,
          }}
          transition={{ duration: 0.14, ease: "easeOut" }}
        >
          {/* Sleek notched origami-style studio pointer */}
          <path
            d="M3 2.5L20.5 11.4L12.6 13.7L9.8 21.8L3 2.5Z"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Subtle inner precision facet line */}
          <path
            d="M3.6 3.2L12.4 13.4"
            stroke={strokeColor}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.35"
          />
        </motion.svg>
      </motion.div>
    </>
  );
}
