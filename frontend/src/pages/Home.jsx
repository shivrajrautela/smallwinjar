import React from 'react';
import { motion } from 'framer-motion';
import JarScene from '../components/Jar/JarScene';
import EmptyState from '../components/UI/EmptyState';
import useWins from '../hooks/useWins';
import useGoals from '../hooks/useGoals';
import useAuth from '../hooks/useAuth';
import Loader from '../components/UI/Loader';
import './Pages.css';

const Home = () => {
  const { user } = useAuth();
  const { wins, stats, isLoading: winsLoading } = useWins();
  const { goals, isLoading: goalsLoading } = useGoals();

  const isLoading = winsLoading || goalsLoading;
  const isEmpty = wins.length === 0 && goals.length === 0;

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="page page--home">
      <motion.div
        className="hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h1 className="hero__title">
          {user?.username
            ? `${user.username}'s jar of victories`
            : 'Your jar of victories'}
        </h1>
        <p className="hero__subtitle">
          Every chit is proof that you showed up.
        </p>
      </motion.div>

      {isEmpty ? (
        <motion.div
          className="home__onboarding"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="home__onboarding-text">
            <span className="home__onboarding-emoji">🫙</span>
            <h2 className="home__onboarding-title">Welcome to your jar</h2>
            <p className="home__onboarding-message">
              This is where you collect the small things that matter.
              The scary things you tried. The hard things you finished.
              The quiet things nobody else noticed.
            </p>
            <p className="home__onboarding-cta">
              Start by dropping your first win in the jar, or setting a goal
              you want to chase.
            </p>
          </div>
          <JarScene />
        </motion.div>
      ) : (
        <>
          <JarScene />

          {/* Stats strip */}
          <motion.div
            className="stats-strip"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="stats-strip__item">
              <span className="stats-strip__number">{stats.totalWins || wins.length}</span>
              <span className="stats-strip__label">Total Wins</span>
            </div>
            <div className="stats-strip__divider" />
            <div className="stats-strip__item">
              <span className="stats-strip__number">
                {stats.goalsCompleted || goals.filter((g) => g.status === 'completed').length}
              </span>
              <span className="stats-strip__label">Goals Crushed</span>
            </div>
            <div className="stats-strip__divider" />
            <div className="stats-strip__item">
              <span className="stats-strip__number">
                {stats.currentStreak || 0}
              </span>
              <span className="stats-strip__label">Day Streak</span>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Home;
