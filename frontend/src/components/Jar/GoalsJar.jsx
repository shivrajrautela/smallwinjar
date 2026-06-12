import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import GoalChit from '../Chit/GoalChit';
import './Jar.css';

const GoalsJar = forwardRef(
  ({ goals = [], onChitClick, onAddClick, onComplete, shakeControls }, ref) => {
    const pendingGoals = goals.filter((g) => g.status !== 'completed');
    const displayGoals = pendingGoals.slice(0, 8);
    const remaining = Math.max(0, pendingGoals.length - 8);

    return (
      <div className="jar-wrapper jar-wrapper--goals">
        <motion.div
          ref={ref}
          className="jar jar--goals"
          animate={shakeControls}
        >
          {/* Jar lid */}
          <div className="jar__lid jar__lid--goals" />

          {/* Glass body */}
          <div className="jar__body jar__body--goals">
            {/* Glass reflections */}
            <div className="jar__reflection" />
            <div className="jar__reflection jar__reflection--2" />

            {/* Goal chits inside */}
            <div className="jar__chits">
              {displayGoals.length === 0 ? (
                <div className="jar__empty-hint">
                  <span className="jar__empty-emoji">🎯</span>
                  <span className="jar__empty-text">Set a goal</span>
                </div>
              ) : (
                displayGoals.map((goal, index) => (
                  <GoalChit
                    key={goal._id}
                    goal={goal}
                    onClick={onChitClick}
                    onComplete={onComplete}
                    compact
                    style={{
                      position: 'relative',
                      zIndex: displayGoals.length - index,
                      marginTop: index > 0 ? '-20px' : '0',
                      marginLeft: `${(index % 3) * 8 - 8}px`,
                    }}
                  />
                ))
              )}
              {remaining > 0 && (
                <span className="jar__more jar__more--goals">+{remaining} more</span>
              )}
            </div>
          </div>

          {/* Counter badge */}
          {pendingGoals.length > 0 && (
            <motion.div
              className="jar__badge jar__badge--goals"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              {pendingGoals.length}
            </motion.div>
          )}
        </motion.div>

        {/* Add button */}
        <motion.button
          className="jar__add jar__add--goals"
          onClick={onAddClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Add a new goal"
        >
          +
        </motion.button>

        {/* Label */}
        <p className="jar__label">My Goals 🎯</p>
      </div>
    );
  }
);

GoalsJar.displayName = 'GoalsJar';

export default GoalsJar;
