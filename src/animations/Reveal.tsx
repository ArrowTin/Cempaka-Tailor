import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type ReactNode, useMemo } from "react";
import { revealDelay } from "./revealDelay";
import "./animations.css";

type RevealTag = "div" | "section" | "article" | "li" | "h2";

type RevealStyle = CSSProperties & {
  "--reveal-delay"?: string;
  "--reveal-duration"?: string;
};

type RevealProps = {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  duration?: number;
  id?: string;
  index?: number;
  labelledBy?: string;
};

/**
 * Entrance sekali saat elemen masuk viewport. Spring dipakai supaya gerak
 * terasa hidup tanpa efek "fade-slide" yang seragam di seluruh halaman.
 * `reduced-motion` langsung menampilkan konten.
 */
export function Reveal({
  as = "div",
  children,
  className,
  duration,
  id,
  index = 0,
  labelledBy,
}: RevealProps) {
  const kurangiGerak = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(as), [as]);
  const classes = ["reveal", className].filter(Boolean).join(" ");
  const style: RevealStyle = {};

  if (typeof duration === "number" && duration > 0) {
    style["--reveal-duration"] = `${duration}ms`;
  }

  const gerak = kurangiGerak
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15, margin: "0px 0px -12% 0px" },
        transition: {
          type: "spring" as const,
          stiffness: 260,
          damping: 26,
          delay: revealDelay(index) / 1000,
        },
      };

  return (
    <MotionTag
      id={id}
      aria-labelledby={labelledBy}
      className={classes}
      style={Object.keys(style).length > 0 ? style : undefined}
      {...gerak}
    >
      {children}
    </MotionTag>
  );
}
