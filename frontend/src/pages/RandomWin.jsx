import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Button from '../components/UI/Button';
import EmptyState from '../components/UI/EmptyState';
import Loader from '../components/UI/Loader';
import useWins from '../hooks/useWins';
import { formatFull } from '../utils/dateFormatter';
import './Pages.css';

const RandomWin = () => {
  const { wins, fetchRandomWin } = useWins();
  const [win, setWin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [key, setKey] = useState(0); // for re-animation

  const fireConfetti = useCallback(() => {
    const colors = ['#F5C97A', '#E8863A', '#7CB5A0', '#FFF8E7'];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
      ticks: 120,
      gravity: 0.8,
      scalar: 1.1,
    });
  }, []);

  const loadRandom = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchRandomWin();
      setWin(data);
      setKey((k) => k + 1);
      // Small delay before confetti so the chit is visible
      setTimeout(fireConfetti, 300);
    } catch {
      setWin(null);
    } finally {
      setIsLoading(false);
    }
  }, [fetchRandomWin, fireConfetti]);

  useEffect(() => {
    if (wins.length > 0) {
      loadRandom();
    } else {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <Loader />;

  if (!win || wins.length === 0) {
    return (
      <div className="page page--random">
        <EmptyState
          type="wins"
          message="You need at least one win in your jar before we can surprise you!"
        />
      </div>
    );
  }

  const bgColor = win.chitColor || '#FFF8E7';

  return (
    <div className="page page--random">
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          className="random-spotlight"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="random-spotlight__above">Remember this?</p>

          <div className="random-spotlight__chit" style={{ '--chit-bg': bgColor }}>
            <div className="random-spotlight__texture" />
            <div className="random-spotlight__content">
              <span className="random-spotlight__emoji">{win.emoji || '🏆'}</span>
              <h2 className="random-spotlight__title">{win.title}</h2>
              {win.description && (
                <p className="random-spotlight__description">{win.description}</p>
              )}
              <div className="random-spotlight__meta">
                {win.category && (
                  <span className="random-spotlight__category">{win.category}</span>
                )}
                <span className="random-spotlight__date">
                  {win.createdAt ? formatFull(win.createdAt) : ''}
                </span>
              </div>
            </div>
          </div>

          <p className="random-spotlight__below">
            You did that. You really did. 💛
          </p>

          <Button variant="primary" onClick={loadRandom} className="random-spotlight__btn">
            Show me another 🎲
          </Button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RandomWin;
