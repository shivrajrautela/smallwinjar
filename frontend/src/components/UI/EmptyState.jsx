import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './EmptyState.css';

const defaultMessages = {
  wins: {
    emoji: '🫙',
    title: 'Your jar is empty',
    message:
      "But your story is just beginning. What's one small thing you've done that once felt scary?",
    cta: 'Add your first win',
  },
  goals: {
    emoji: '🎯',
    title: 'No goals yet',
    message:
      "What's one small thing you want to do? Put it in the jar.",
    cta: 'Set a goal',
  },
};

const EmptyState = ({ type = 'wins', message, onAction }) => {
  const config = defaultMessages[type] || defaultMessages.wins;

  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <motion.span
        className="empty-state__emoji"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {config.emoji}
      </motion.span>
      <h3 className="empty-state__title">{config.title}</h3>
      <p className="empty-state__message">{message || config.message}</p>
      {onAction && (
        <Button variant="primary" onClick={onAction} className="empty-state__cta">
          {config.cta}
        </Button>
      )}
    </motion.div>
  );
};

export default EmptyState;
