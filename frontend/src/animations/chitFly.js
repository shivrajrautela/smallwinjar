/**
 * Framer Motion animation variants for the flying chit.
 *
 * Usage: pass sourceRect & targetRect (from getBoundingClientRect)
 * and compute the mid-point arc dynamically.
 */

export const createFlyVariants = (sourceRect, targetRect) => {
  if (!sourceRect || !targetRect) return {};

  const startX = sourceRect.left + sourceRect.width / 2;
  const startY = sourceRect.top + sourceRect.height / 2;
  const endX = targetRect.left + targetRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2;

  // Midpoint with arc height
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 150;

  return {
    initial: {
      position: 'fixed',
      left: startX - 60,
      top: startY - 40,
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 9999,
    },
    animate: {
      left: [startX - 60, midX - 60, endX - 60],
      top: [startY - 40, midY - 40, endY - 40],
      scale: [1, 1.15, 0.5],
      rotate: [0, 360, 720],
      opacity: [1, 1, 0.8, 0],
      transition: {
        duration: 1.3,
        ease: [0.25, 0.1, 0.25, 1],
        times: [0, 0.5, 1],
        opacity: {
          duration: 1.3,
          times: [0, 0.6, 0.85, 1],
        },
      },
    },
  };
};

export const reducedMotionVariants = {
  initial: { opacity: 1 },
  animate: {
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};
