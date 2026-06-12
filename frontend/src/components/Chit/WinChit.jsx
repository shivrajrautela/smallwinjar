import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { formatRelative } from '../../utils/dateFormatter';
import './Chit.css';

const WinChit = React.forwardRef(({ win, onClick, style, compact = false }, ref) => {
  // Random rotation fixed on mount
  const rotation = useMemo(() => (Math.random() * 6 - 3).toFixed(2), []);
  const bgColor = win?.chitColor || '#FFF8E7';

  return (
    <motion.div
      ref={ref}
      className={`chit chit--win ${compact ? 'chit--compact' : ''}`}
      style={{
        '--chit-bg': bgColor,
        '--chit-rotation': `${rotation}deg`,
        ...style,
      }}
      onClick={() => onClick?.(win)}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      layout
    >
      <div className="chit__paper-texture" />
      <div className="chit__content">
        <span className="chit__emoji">{win?.emoji || '🏆'}</span>
        <h4 className="chit__title">{win?.title || 'Untitled Win'}</h4>
        {!compact && (
          <div className="chit__meta">
            {win?.category && (
              <span className="chit__category">{win.category}</span>
            )}
            <span className="chit__date">
              {win?.createdAt ? formatRelative(win.createdAt) : ''}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
});

WinChit.displayName = 'WinChit';

export default WinChit;
