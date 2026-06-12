import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GoalChit from '../components/Chit/GoalChit';
import ViewChitModal from '../components/Modals/ViewChitModal';
import AddGoalModal from '../components/Modals/AddGoalModal';
import EmptyState from '../components/UI/EmptyState';
import Loader from '../components/UI/Loader';
import useGoals from '../hooks/useGoals';
import { useToast } from '../components/UI/Toast';
import { getRandomQuote } from '../utils/motivationalQuotes';
import './Pages.css';

const STATUS_FILTERS = ['all', 'pending', 'completed'];

const AllGoals = () => {
  const { goals, isLoading, completeGoal } = useGoals();
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewChit, setViewChit] = useState(null);
  const [showAddGoal, setShowAddGoal] = useState(false);

  const filteredGoals = useMemo(() => {
    let list = [...goals];
    if (statusFilter !== 'all') {
      list = list.filter((g) => g.status === statusFilter);
    }
    // Show pending first, then completed
    list.sort((a, b) => {
      if (a.status === 'pending' && b.status !== 'pending') return -1;
      if (a.status !== 'pending' && b.status === 'pending') return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    return list;
  }, [goals, statusFilter]);

  const handleComplete = async (goalId) => {
    try {
      await completeGoal(goalId);
      showToast(getRandomQuote(), 'success');
    } catch {
      showToast('Couldn\u2019t complete this goal. Try again?', 'error');
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="page page--all-goals">
      <motion.div
        className="page__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="page__title">Your Goals 🎯</h1>
        <p className="page__subtitle">
          {goals.filter((g) => g.status === 'pending').length} pending
          {' · '}
          {goals.filter((g) => g.status === 'completed').length} completed
        </p>
      </motion.div>

      {goals.length === 0 ? (
        <EmptyState type="goals" onAction={() => setShowAddGoal(true)} />
      ) : (
        <>
          {/* Status filter */}
          <motion.div
            className="filters"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="filters__chips">
              {STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  className={`filter-chip filter-chip--goal ${
                    statusFilter === status ? 'filter-chip--active-goal' : ''
                  }`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid */}
          <motion.div
            className="chit-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <AnimatePresence>
              {filteredGoals.map((goal) => (
                <motion.div
                  key={goal._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <GoalChit
                    goal={goal}
                    onClick={(g) => setViewChit(g)}
                    onComplete={handleComplete}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredGoals.length === 0 && (
            <p className="no-results">
              No goals match this filter.
            </p>
          )}
        </>
      )}

      <ViewChitModal
        isOpen={!!viewChit}
        onClose={() => setViewChit(null)}
        chit={viewChit}
        type="goal"
      />

      <AddGoalModal isOpen={showAddGoal} onClose={() => setShowAddGoal(false)} />
    </div>
  );
};

export default AllGoals;
