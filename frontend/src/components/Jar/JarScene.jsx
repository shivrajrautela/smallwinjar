import React, { useRef, useState, useCallback } from 'react';
import { useAnimationControls } from 'framer-motion';
import WinsJar from './WinsJar';
import GoalsJar from './GoalsJar';
import FlyingChit from '../Chit/FlyingChit';
import AddWinModal from '../Modals/AddWinModal';
import AddGoalModal from '../Modals/AddGoalModal';
import ViewChitModal from '../Modals/ViewChitModal';
import useAnimation from '../../hooks/useAnimation';
import useWins from '../../hooks/useWins';
import useGoals from '../../hooks/useGoals';
import { useToast } from '../UI/Toast';
import { getRandomQuote } from '../../utils/motivationalQuotes';
import { jarShakeAnimation } from '../../animations/jarShake';
import './JarScene.css';

const JarScene = () => {
  const winsJarRef = useRef(null);
  const goalsJarRef = useRef(null);
  const goalChitRefs = useRef({});
  const winsShakeControls = useAnimationControls();

  const { wins } = useWins();
  const { goals, completeGoal } = useGoals();
  const { showToast } = useToast();
  const { isFlying, flyingChit, sourceRect, targetRect, triggerFly, onAnimationComplete } =
    useAnimation();

  const [showAddWin, setShowAddWin] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [viewChit, setViewChit] = useState(null);
  const [viewType, setViewType] = useState('win');

  // Handle goal completion with flying animation
  const handleCompleteGoal = useCallback(
    async (goalId) => {
      try {
        // Find the goal chit element for source rect
        const goalEl = goalChitRefs.current[goalId];
        const winsJarEl = winsJarRef.current;

        const sRect = goalEl?.getBoundingClientRect() || null;
        const tRect = winsJarEl?.getBoundingClientRect() || null;

        const result = await completeGoal(goalId);

        if (result?.newWin && sRect && tRect) {
          triggerFly(result.newWin, sRect, tRect);
        } else {
          showToast(getRandomQuote(), 'success');
        }
      } catch (err) {
        showToast('Something went wrong. Try again?', 'error');
      }
    },
    [completeGoal, triggerFly, showToast]
  );

  // When flying animation ends
  const handleFlyComplete = useCallback(() => {
    onAnimationComplete();
    winsShakeControls.start(jarShakeAnimation);
    showToast(getRandomQuote(), 'success');
  }, [onAnimationComplete, winsShakeControls, showToast]);

  const handleChitClick = (chit, type) => {
    setViewChit(chit);
    setViewType(type);
  };

  // Store ref for each goal chit
  const setGoalChitRef = useCallback((goalId, el) => {
    if (el) goalChitRefs.current[goalId] = el;
  }, []);

  return (
    <div className="jar-scene">
      <div className="jar-scene__jars">
        <WinsJar
          ref={winsJarRef}
          wins={wins}
          onChitClick={(win) => handleChitClick(win, 'win')}
          onAddClick={() => setShowAddWin(true)}
          shakeControls={winsShakeControls}
        />

        <GoalsJar
          ref={goalsJarRef}
          goals={goals}
          onChitClick={(goal) => handleChitClick(goal, 'goal')}
          onAddClick={() => setShowAddGoal(true)}
          onComplete={handleCompleteGoal}
          shakeControls={undefined}
        />
      </div>

      {/* Flying Chit Animation */}
      {isFlying && flyingChit && (
        <FlyingChit
          chitData={flyingChit}
          sourceRect={sourceRect}
          targetRect={targetRect}
          onComplete={handleFlyComplete}
        />
      )}

      {/* Modals */}
      <AddWinModal isOpen={showAddWin} onClose={() => setShowAddWin(false)} />
      <AddGoalModal isOpen={showAddGoal} onClose={() => setShowAddGoal(false)} />
      <ViewChitModal
        isOpen={!!viewChit}
        onClose={() => setViewChit(null)}
        chit={viewChit}
        type={viewType}
      />
    </div>
  );
};

export default JarScene;
