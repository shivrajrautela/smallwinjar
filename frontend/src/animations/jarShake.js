/**
 * Framer Motion animation config for jar jiggle on new entry.
 */

export const jarShakeAnimation = {
  x: [0, -5, 5, -3, 3, 0],
  scale: [1, 1.02, 1.02, 1.01, 1.01, 1],
  transition: {
    duration: 0.4,
    ease: 'easeInOut',
  },
};

export const jarGlowPulse = {
  boxShadow: [
    '0 0 30px rgba(245, 201, 122, 0.2)',
    '0 0 50px rgba(245, 201, 122, 0.5)',
    '0 0 30px rgba(245, 201, 122, 0.2)',
  ],
  transition: {
    duration: 0.6,
    ease: 'easeInOut',
  },
};

export const goalJarGlowPulse = {
  boxShadow: [
    '0 0 30px rgba(124, 181, 160, 0.2)',
    '0 0 50px rgba(124, 181, 160, 0.5)',
    '0 0 30px rgba(124, 181, 160, 0.2)',
  ],
  transition: {
    duration: 0.6,
    ease: 'easeInOut',
  },
};
