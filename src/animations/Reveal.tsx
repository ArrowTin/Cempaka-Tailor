import type { CSSProperties, ReactNode } from "react";
import { revealDelay } from "./revealDelay";
import { useReveal } from "./useReveal";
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
 * Pembungkus transisi scroll ringan (CSS + IntersectionObserver).
 * Hanya `opacity` dan `transform` yang dianimasikan; reduced-motion mematikan
 * transisi dan langsung menampilkan konten.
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
  const { ref, revealed } = useReveal<HTMLElement>();
  const classes = ["reveal", revealed ? "is-revealed" : "", className]
    .filter(Boolean)
    .join(" ");
  const style: RevealStyle = {};

  if (index > 0) {
    style["--reveal-delay"] = `${revealDelay(index)}ms`;
  }
  if (typeof duration === "number" && duration > 0) {
    style["--reveal-duration"] = `${duration}ms`;
  }

  const styleProp = Object.keys(style).length > 0 ? style : undefined;

  if (as === "section") {
    return (
      <section
        ref={ref}
        id={id}
        aria-labelledby={labelledBy}
        className={classes}
        style={styleProp}
      >
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article ref={ref} id={id} className={classes} style={styleProp}>
        {children}
      </article>
    );
  }

  if (as === "li") {
    return (
      <li ref={ref} id={id} className={classes} style={styleProp}>
        {children}
      </li>
    );
  }

  if (as === "h2") {
    return (
      <h2 ref={ref} id={id} className={classes} style={styleProp}>
        {children}
      </h2>
    );
  }

  return (
    <div ref={ref} id={id} className={classes} style={styleProp}>
      {children}
    </div>
  );
}
