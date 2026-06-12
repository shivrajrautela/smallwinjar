import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import './Chit.css';

const FlyingChit = ({ chitData, sourceRect, targetRect, onComplete }) => {
  const prefersReduced = useReducedMotion();
  const hasCompleted = useRef(false);

  useEffect(() => {
    // Safety timeout — ensure onComplete fires even if animation glitches
    const timer = setTimeout(() => {
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        onComplete?.();
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!sourceRect || !targetRect || !chitData) return null;

  const startX = sourceRect.left + sourceRect.width / 2 - 60;
  const startY = sourceRect.top + sourceRect.height / 2 - 40;
  const endX = targetRect.left + targetRect.width / 2 - 60;
  const endY = targetRect.top + targetRect.height / 2 - 40;
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 150;

  const handleAnimationComplete = () => {
    if (!hasCompleted.current) {
      hasCompleted.current = true;
      onComplete?.();
    }
  };

  const bgColor = chitData.chitColor || '#FFF8E7';

  if (prefersReduced) {
    return createPortal(
      <motion.div
        className="flying-chit"
        style={{
          position: 'fixed',
          left: startX,
          top: startY,
          zIndex: 9999,
          pointerEvents: 'none',
          '--chit-bg': bgColor,
        }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        onAnimationComplete={handleAnimationComplete}
      >
        <div className="flying-chit__card">
          <span className="flying-chit__emoji">{chitData.emoji || '🏆'}</span>
          <span className="flying-chit__title">{chitData.title}</span>
        </div>
      </motion.div>,
      document.body
    );
  }

  return createPortal(
    <motion.div
      className="flying-chit"
      style={{
        position: 'fixed',
        zIndex: 9999,
        pointerEvents: 'none',
        '--chit-bg': bgColor,
      }}
      initial={{
        left: startX,
        top: startY,
        scale: 1,
        rotate: 0,
        opacity: 1,
      }}
      animate={{
        left: [startX, midX, endX],
        top: [startY, midY, endY],
        scale: [1, 1.15, 0.5],
        rotate: [0, 360, 720],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: 1.3,
        ease: [0.25, 0.1, 0.25, 1],
        times: [0, 0.5, 1],
        opacity: {
          duration: 1.3,
          times: [0, 0.8, 1],
          ease: 'easeOut',
        },
      }}
      onAnimationComplete={handleAnimationComplete}
    >
      <div className="flying-chit__card">
        <span className="flying-chit__emoji">{chitData.emoji || '🏆'}</span>
        <span className="flying-chit__title">{chitData.title}</span>
      </div>
    </motion.div>,
    document.body
  );
};

export default FlyingChit;
