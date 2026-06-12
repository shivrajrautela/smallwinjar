import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../UI/Button';
import GoalChit from '../Chit/GoalChit';
import useGoals from '../../hooks/useGoals';
import { useToast } from '../UI/Toast';
import { getRandomChitColor } from '../../utils/chitColors';
import './Modal.css';

const EMOJI_OPTIONS = [
  '🎯', '🏆', '💪', '📖', '✂️', '🍽️', '🎥', '💻',
  '🧩', '🏋️', '🌱', '📞', '🤝', '✨', '💧', '🌅',
  '🎨', '🎵', '🧘', '❤️',
];

const CATEGORIES = [
  'personal',
  'social',
  'skill',
  'health',
  'work',
  'other',
];

const AddGoalModal = ({ isOpen, onClose }) => {
  const { addGoal } = useGoals();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    description: '',
    emoji: '🎯',
    category: 'personal',
    deadline: '',
    chitColor: getRandomChitColor(),
  });

  useEffect(() => {
    if (isOpen) {
      setForm({
        title: '',
        description: '',
        emoji: '🎯',
        category: 'personal',
        deadline: '',
        chitColor: getRandomChitColor(),
      });
      setErrors({});
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'What do you want to do?';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);
    try {
      const goalData = {
        title: form.title.trim(),
        description: form.description.trim(),
        emoji: form.emoji,
        category: form.category,
        chitColor: form.chitColor,
      };
      if (form.deadline) goalData.deadline = form.deadline;
      await addGoal(goalData);
      showToast('Goal set! You got this. 💪', 'success');
      onClose();
    } catch (err) {
      showToast('Couldn\u2019t save your goal. Try again?', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewGoal = {
    _id: 'preview',
    title: form.title || 'Your goal here...',
    emoji: form.emoji,
    category: form.category,
    chitColor: form.chitColor,
    deadline: form.deadline || null,
    status: 'pending',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal modal--goal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal__header">
              <h2 className="modal__title modal__title--goal">Set a goal 🎯</h2>
              <button className="modal__close" onClick={onClose} aria-label="Close">
                ×
              </button>
            </div>

            <form className="modal__form" onSubmit={handleSubmit}>
              <div className="modal__body">
                <div className="modal__form-grid">
                  <div className="modal__fields">
                    {/* Title */}
                    <div className="field">
                      <label className="field__label" htmlFor="goal-title">
                        What do you want to do?
                      </label>
                      <input
                        id="goal-title"
                        className={`field__input ${errors.title ? 'field__input--error' : ''}`}
                        type="text"
                        placeholder="I want to try..."
                        value={form.title}
                        onChange={(e) => updateField('title', e.target.value)}
                        autoFocus
                        maxLength={120}
                      />
                      {errors.title && (
                        <span className="field__error">{errors.title}</span>
                      )}
                    </div>

                    {/* Description */}
                    <div className="field">
                      <label className="field__label" htmlFor="goal-desc">
                        Why does this matter? <span className="field__optional">(optional)</span>
                      </label>
                      <textarea
                        id="goal-desc"
                        className="field__textarea"
                        placeholder="Because someday I\u2019ll look back and..."
                        rows={3}
                        value={form.description}
                        onChange={(e) => updateField('description', e.target.value)}
                        maxLength={500}
                      />
                    </div>

                    {/* Emoji picker */}
                    <div className="field">
                      <label className="field__label">Pick an emoji</label>
                      <div className="emoji-grid">
                        {EMOJI_OPTIONS.map((em) => (
                          <button
                            key={em}
                            type="button"
                            className={`emoji-grid__item emoji-grid__item--goal ${
                              form.emoji === em ? 'emoji-grid__item--selected-goal' : ''
                            }`}
                            onClick={() => updateField('emoji', em)}
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Category + Deadline row */}
                    <div className="field__row">
                      <div className="field">
                        <label className="field__label" htmlFor="goal-category">
                          Category
                        </label>
                        <select
                          id="goal-category"
                          className="field__select"
                          value={form.category}
                          onChange={(e) => updateField('category', e.target.value)}
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label className="field__label" htmlFor="goal-deadline">
                          Deadline <span className="field__optional">(optional)</span>
                        </label>
                        <input
                          id="goal-deadline"
                          className="field__input"
                          type="date"
                          value={form.deadline}
                          onChange={(e) => updateField('deadline', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="modal__preview">
                    <p className="modal__preview-label">Preview</p>
                    <GoalChit goal={previewGoal} />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="modal__footer">
                <Button variant="ghost" type="button" onClick={onClose}>
                  Maybe later
                </Button>
                <Button
                  variant="secondary"
                  type="submit"
                  isLoading={isSubmitting}
                >
                  I'll do this 🎯
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddGoalModal;
