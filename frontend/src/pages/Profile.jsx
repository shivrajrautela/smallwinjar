import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import useAuth from '../hooks/useAuth';
import useWins from '../hooks/useWins';
import useGoals from '../hooks/useGoals';
import { useToast } from '../components/UI/Toast';
import './Pages.css';

const AVATAR_EMOJIS = [
  '😊', '😎', '🤗', '🥳', '🌟', '🦊', '🐻', '🦋',
  '🌻', '🍀', '🎨', '🎵', '🚀', '🌈', '🔥', '💎',
  '🧸', '🐱', '🐶', '🦉',
];

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { wins } = useWins();
  const { goals } = useGoals();
  const { showToast } = useToast();

  const [username, setUsername] = useState(user?.username || '');
  const [avatarEmoji, setAvatarEmoji] = useState(user?.avatarEmoji || '😊');
  const [isSaving, setIsSaving] = useState(false);

  const completedGoals = goals.filter((g) => g.status === 'completed').length;

  const handleSave = async () => {
    if (!username.trim()) {
      showToast('You need a name!', 'error');
      return;
    }
    setIsSaving(true);
    try {
      await updateProfile({ username: username.trim(), avatarEmoji });
      showToast('Profile updated! ✨', 'success');
    } catch {
      showToast('Couldn\u2019t update. Try again?', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="page page--profile">
      <motion.div
        className="profile"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="profile__header">
          <span className="profile__avatar-large">{avatarEmoji}</span>
          <h1 className="profile__title">{user?.username || 'You'}</h1>
          <p className="profile__subtitle">Member of the Small Wins Club</p>
        </div>

        {/* Stats */}
        <div className="profile__stats">
          <div className="profile__stat">
            <span className="profile__stat-number">{wins.length}</span>
            <span className="profile__stat-label">Total Wins</span>
          </div>
          <div className="profile__stat">
            <span className="profile__stat-number">{goals.length}</span>
            <span className="profile__stat-label">Total Goals</span>
          </div>
          <div className="profile__stat">
            <span className="profile__stat-number">{completedGoals}</span>
            <span className="profile__stat-label">Goals Crushed</span>
          </div>
        </div>

        {/* Edit section */}
        <div className="profile__edit">
          <h2 className="profile__section-title">Edit Profile</h2>

          <div className="field">
            <label className="field__label" htmlFor="profile-username">
              Username
            </label>
            <input
              id="profile-username"
              className="field__input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={30}
            />
          </div>

          <div className="field">
            <label className="field__label">Avatar Emoji</label>
            <div className="emoji-grid">
              {AVATAR_EMOJIS.map((em) => (
                <button
                  key={em}
                  type="button"
                  className={`emoji-grid__item ${
                    avatarEmoji === em ? 'emoji-grid__item--selected' : ''
                  }`}
                  onClick={() => setAvatarEmoji(em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            onClick={handleSave}
            isLoading={isSaving}
          >
            Save changes
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
