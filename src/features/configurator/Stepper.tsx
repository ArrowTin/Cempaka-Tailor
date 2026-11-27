import { motion, useReducedMotion } from "motion/react";
import { langkahConfigurator, useConfigurator } from "./store";

/** Navigasi langkah berupa tombol, sehingga bisa dipakai dengan keyboard. */
export function Stepper() {
  const langkah = useConfigurator((state) => state.langkah);
  const keLangkah = useConfigurator((state) => state.keLangkah);
  const kurangiGerak = useReducedMotion();

  return (
    <nav className="stepper" aria-label="Langkah desain">
      <ol>
        {langkahConfigurator.map(({ nomor, label }) => (
          <li key={nomor}>
            <motion.button
              type="button"
              aria-current={langkah === nomor ? "step" : undefined}
              onClick={() => keLangkah(nomor)}
              whileHover={kurangiGerak ? undefined : { y: -2 }}
              whileTap={kurangiGerak ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              {langkah === nomor && (
                <motion.span
                  className="stepper-pill"
                  layoutId="stepper-pill"
                  aria-hidden="true"
                  transition={
                    kurangiGerak
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 30 }
                  }
                />
              )}
              <span className="stepper-label">
                <span aria-hidden="true">{nomor}</span> {label}
              </span>
            </motion.button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
