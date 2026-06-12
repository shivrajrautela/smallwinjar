import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../UI/Button';
import { useToast } from '../UI/Toast';
import useWins from '../../hooks/useWins';
import useGoals from '../../hooks/useGoals';
import { formatFull } from '../../utils/dateFormatter';
import './Modal.css';

const ViewChitModal = ({ isOpen, onClose, chit, type = 'win' }) => {
  const { deleteWin } = useWins();
  const { completeGoal, deleteGoal } = useGoals();
  const { showToast } = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!chit) return null;

  const isGoal = type === 'goal';
  const bgColor = chit.chitColor || (isGoal ? '#E8F5EE' : '#FFF8E7');
  const isPending = isGoal && chit.status !== 'completed';

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setIsDeleting(true);
    try {
      if (isGoal) {
        await deleteGoal(chit._id);
      } else {
        await deleteWin(chit._id);
      }
      showToast('Removed.', 'info');
      onClose();
    } catch {
      showToast('Couldn\u2019t delete. Try again?', 'error');
    } finally {
      setIsDeleting(false);
      setConfirmDelete(false);
    }
  };

  const handleComplete = async () => {
    try {
      await completeGoal(chit._id);
      showToast('You did it! 🎉', 'success');
      onClose();
    } catch {
      showToast('Something went wrong.', 'error');
    }
  };

  const handleShare = () => {
    const text = `${chit.emoji} ${chit.title}${
      chit.description ? '\n\n' + chit.description : ''
    }\n\n— from my Small Wins Jar 🫙`;
    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to clipboard! 📋', 'info');
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            setConfirmDelete(false);
            onClose();
          }}
        >
          <motion.div
            className="modal modal--view"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal__close modal__close--view"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>

            {/* Paper note display */}
            <div className="view-chit" style={{ '--chit-bg': bgColor }}>
              <div className="view-chit__paper-texture" />

              <div className="view-chit__content">
                <span className="view-chit__emoji">{chit.emoji || '🏆'}</span>
                <h2 className="view-chit__title">{chit.title}</h2>

                {chit.description && (
                  <p className="view-chit__description">{chit.description}</p>
                )}

                <div className="view-chit__meta">
                  {chit.category && (
                    <span className={`view-chit__category ${isGoal ? 'view-chit__category--goal' : ''}`}>
                      {chit.category}
                    </span>
                  )}
                  <span className="view-chit__date">
                    {chit.createdAt ? formatFull(chit.createdAt) : ''}
                  </span>
                </div>

                {chit.isFromGoal && (
                  <div className="view-chit__from-goal">
                    This was once a goal. Look at you now. 🏆
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="modal__actions">
              {isPending && (
                <Button variant="secondary" onClick={handleComplete}>
                  Mark as Done ✓
                </Button>
              )}
              <Button variant="ghost" onClick={handleShare}>
                Share 📋
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDelete}
                isLoading={isDeleting}
              >
                {confirmDelete ? 'Yes, remove it' : 'Delete'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewChitModal;
