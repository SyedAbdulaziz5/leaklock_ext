import type { Transition } from "framer-motion";

/** Calm, short motion — intentional, never decorative. */
export const easeOut: Transition = {
  duration: 0.28,
  ease: [0.16, 1, 0.3, 1],
};

export const easeOutFast: Transition = {
  duration: 0.16,
  ease: [0.16, 1, 0.3, 1],
};

export const fadeUp = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
};
