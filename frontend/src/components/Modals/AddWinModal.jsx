import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../UI/Button';
import WinChit from '../Chit/WinChit';
import useWins from '../../hooks/useWins';
import { useToast } from '../UI/Toast';
import { getRandomChitColor } from '../../utils/chitColors';
import { getRandomQuote } from '../../utils/motivationalQuotes';
import './Modal.css';

const EMOJI_OPTIONS = [
  '🏆', '🎯', '💪', '📖', '✂️', '🍽️', '🎥', '💻',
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

const AddWinModal = ({ isOpen, onClose }) => {
  const { addWin } = useWins();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    description: '',
    emoji: '🏆',
    category: 'personal',
    date: new Date().toISOString().split('T')[0],
    chitColor: getRandomChitColor(),
  });

  // Reset form when opening
  useEffect(() => {
    if (isOpen) {
      setForm({
        title: '',
        description: '',
        emoji: '🏆',
        category: 'personal',
        date: new Date().toISOString().split('T')[0],
        chitColor: getRandomChitColor(),
      });
      setErrors({});
    }
  }, [isOpen]);

  // Close on escape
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
    if (!form.title.trim()) errs.title = 'What did you do? Tell us!';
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
      await addWin({
        title: form.title.trim(),
        description: form.description.trim(),
        emoji: form.emoji,
        category: form.category,
        chitColor: form.chitColor,
        dateAchieved: form.date,
      });
      showToast(getRandomQuote(), 'success');
      onClose();
    } catch (err) {
      showToast('Couldn\u2019t save your win. Try again?', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Preview chit data
  const previewWin = {
    _id: 'preview',
    title: form.title || 'Your win here...',
    emoji: form.emoji,
    category: form.category,
    chitColor: form.chitColor,
    createdAt: form.date,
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
            className="modal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal__header">
              <h2 className="modal__title">Drop a win in the jar 🫙</h2>
              <button className="modal__close" onClick={onClose} aria-label="Close">
                ×
              </button>
            </div>

            <form className="modal__form" onSubmit={handleSubmit}>
              <div className="modal__body">
                <div className="modal__form-grid">
                  {/* Left: form fields */}
                  <div className="modal__fields">
                    {/* Title */}
                    <div className="field">
                      <label className="field__label" htmlFor="win-title">
                        What did you do?
                      </label>
                      <input
                        id="win-title"
                        className={`field__input ${errors.title ? 'field__input--error' : ''}`}
                        type="text"
                        placeholder="I finally did the thing..."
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
                      <label className="field__label" htmlFor="win-desc">
                        Tell the story... <span className="field__optional">(optional)</span>
                      </label>
                      <textarea
                        id="win-desc"
                        className="field__textarea"
                        placeholder="How did it feel? Why was it hard?"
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
                            className={`emoji-grid__item ${
                              form.emoji === em ? 'emoji-grid__item--selected' : ''
                            }`}
                            onClick={() => updateField('emoji', em)}
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Category + Date row */}
                    <div className="field__row">
                      <div className="field">
                        <label className="field__label" htmlFor="win-category">
                          Category
                        </label>
                        <select
                          id="win-category"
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
                        <label className="field__label" htmlFor="win-date">
                          When?
                        </label>
                        <input
                          id="win-date"
                          className="field__input"
                          type="date"
                          value={form.date}
                          onChange={(e) => updateField('date', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right: preview */}
                  <div className="modal__preview">
                    <p className="modal__preview-label">Preview</p>
                    <WinChit win={previewWin} />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="modal__footer">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={onClose}
                >
                  Maybe later
                </Button>
                <Button
                  variant="primary"
                  type="submit"
                  isLoading={isSubmitting}
                >
                  Drop it in the jar! 🫙
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddWinModal;
