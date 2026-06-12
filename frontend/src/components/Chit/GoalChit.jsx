import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { formatRelative } from '../../utils/dateFormatter';
import { isPast, parseISO } from 'date-fns';
import './Chit.css';

const GoalChit = React.forwardRef(
  ({ goal, onClick, onComplete, style, compact = false }, ref) => {
    const rotation = useMemo(() => (Math.random() * 6 - 3).toFixed(2), []);
    const bgColor = goal?.chitColor || '#E8F5EE';
    const isCompleted = goal?.status === 'completed';
    const isOverdue =
      goal?.deadline && !isCompleted && isPast(parseISO(goal.deadline));

    const handleComplete = (e) => {
      e.stopPropagation();
      onComplete?.(goal._id);
    };

    return (
      <motion.div
        ref={ref}
        className={`chit chit--goal ${isCompleted ? 'chit--completed' : ''} ${
          isOverdue ? 'chit--overdue' : ''
        } ${compact ? 'chit--compact' : ''}`}
        style={{
          '--chit-bg': bgColor,
          '--chit-rotation': `${rotation}deg`,
          ...style,
        }}
        onClick={() => onClick?.(goal)}
        whileHover={{ y: -4, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        layout
      >
        <div className="chit__paper-texture" />
        <div className="chit__content">
          <span className="chit__emoji">{goal?.emoji || '🎯'}</span>
          <h4 className="chit__title">{goal?.title || 'Untitled Goal'}</h4>
          {!compact && (
            <div className="chit__meta">
              {goal?.category && (
                <span className="chit__category chit__category--goal">
                  {goal.category}
                </span>
              )}
              {goal?.deadline && (
                <span
                  className={`chit__date ${isOverdue ? 'chit__date--overdue' : ''}`}
                >
                  {isOverdue ? '⚠ ' : ''}
                  {formatRelative(goal.deadline)}
                </span>
              )}
            </div>
          )}
          {!isCompleted && !compact && (
            <button className="chit__done-btn" onClick={handleComplete}>
              ✓ Done!
            </button>
          )}
          {isCompleted && (
            <span className="chit__completed-badge">✨ Done</span>
          )}
        </div>
      </motion.div>
    );
  }
);

GoalChit.displayName = 'GoalChit';

export default GoalChit;
