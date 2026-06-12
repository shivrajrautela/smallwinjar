import { useState, useCallback } from 'react';

/**
 * Manages the flying-chit animation state machine.
 *
 * States:
 *   idle      → { isFlying: false }
 *   flying    → { isFlying: true, flyingChit, sourceRect, targetRect }
 */
const useAnimation = () => {
  const [state, setState] = useState({
    isFlying: false,
    flyingChit: null,
    sourceRect: null,
    targetRect: null,
  });

  const triggerFly = useCallback((chitData, sourceRect, targetRect) => {
    setState({
      isFlying: true,
      flyingChit: chitData,
      sourceRect,
      targetRect,
    });
  }, []);

  const onAnimationComplete = useCallback(() => {
    setState({
      isFlying: false,
      flyingChit: null,
      sourceRect: null,
      targetRect: null,
    });
  }, []);

  return {
    isFlying: state.isFlying,
    flyingChit: state.flyingChit,
    sourceRect: state.sourceRect,
    targetRect: state.targetRect,
    triggerFly,
    onAnimationComplete,
  };
};

export default useAnimation;
