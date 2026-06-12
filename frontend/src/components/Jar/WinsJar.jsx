import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import WinChit from '../Chit/WinChit';
import './Jar.css';

const WinsJar = forwardRef(
  ({ wins = [], onChitClick, onAddClick, shakeControls }, ref) => {
    const displayWins = wins.slice(0, 8);
    const remaining = Math.max(0, wins.length - 8);

    return (
      <div className="jar-wrapper jar-wrapper--wins">
        <motion.div
          ref={ref}
          className="jar jar--wins"
          animate={shakeControls}
        >
          {/* Jar lid */}
          <div className="jar__lid jar__lid--wins" />

          {/* Glass body */}
          <div className="jar__body jar__body--wins">
            {/* Glass reflections */}
            <div className="jar__reflection" />
            <div className="jar__reflection jar__reflection--2" />

            {/* Chits inside */}
            <div className="jar__chits">
              {displayWins.length === 0 ? (
                <div className="jar__empty-hint">
                  <span className="jar__empty-emoji">✨</span>
                  <span className="jar__empty-text">Drop a win here</span>
                </div>
              ) : (
                displayWins.map((win, index) => (
                  <WinChit
                    key={win._id}
                    win={win}
                    onClick={onChitClick}
                    compact
                    style={{
                      position: 'relative',
                      zIndex: displayWins.length - index,
                      marginTop: index > 0 ? '-20px' : '0',
                      marginLeft: `${(index % 3) * 8 - 8}px`,
                    }}
                  />
                ))
              )}
              {remaining > 0 && (
                <span className="jar__more">+{remaining} more</span>
              )}
            </div>
          </div>

          {/* Counter badge */}
          {wins.length > 0 && (
            <motion.div
              className="jar__badge jar__badge--wins"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              {wins.length}
            </motion.div>
          )}
        </motion.div>

        {/* Add button */}
        <motion.button
          className="jar__add jar__add--wins"
          onClick={onAddClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Add a new win"
        >
          +
        </motion.button>

        {/* Label */}
        <p className="jar__label">My Wins 🏆</p>
      </div>
    );
  }
);

WinsJar.displayName = 'WinsJar';

export default WinsJar;
