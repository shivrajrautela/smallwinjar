import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WinChit from '../components/Chit/WinChit';
import ViewChitModal from '../components/Modals/ViewChitModal';
import AddWinModal from '../components/Modals/AddWinModal';
import EmptyState from '../components/UI/EmptyState';
import Loader from '../components/UI/Loader';
import Button from '../components/UI/Button';
import useWins from '../hooks/useWins';
import './Pages.css';

const CATEGORIES = ['all', 'personal', 'social', 'skill', 'health', 'work', 'other'];

const AllWins = () => {
  const { wins, isLoading } = useWins();
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [viewChit, setViewChit] = useState(null);
  const [showAddWin, setShowAddWin] = useState(false);

  const filteredWins = useMemo(() => {
    let list = [...wins];

    // Category filter
    if (filter !== 'all') {
      list = list.filter((w) => w.category === filter);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((w) => w.title.toLowerCase().includes(q));
    }

    // Sort
    list.sort((a, b) => {
      const da = new Date(a.createdAt);
      const db = new Date(b.createdAt);
      return sort === 'newest' ? db - da : da - db;
    });

    return list;
  }, [wins, filter, sort, search]);

  if (isLoading) return <Loader />;

  return (
    <div className="page page--all-wins">
      <motion.div
        className="page__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="page__title">All Your Wins 🏆</h1>
        <p className="page__subtitle">
          {wins.length} {wins.length === 1 ? 'win' : 'wins'} and counting
        </p>
      </motion.div>

      {wins.length === 0 ? (
        <EmptyState type="wins" onAction={() => setShowAddWin(true)} />
      ) : (
        <>
          {/* Filters bar */}
          <motion.div
            className="filters"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="filters__chips">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-chip ${filter === cat ? 'filter-chip--active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            <div className="filters__controls">
              <input
                className="filters__search"
                type="text"
                placeholder="Search wins..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="filters__sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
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
              {filteredWins.map((win) => (
                <motion.div
                  key={win._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <WinChit
                    win={win}
                    onClick={(w) => setViewChit(w)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredWins.length === 0 && (
            <p className="no-results">
              No wins match your search. Try something else?
            </p>
          )}
        </>
      )}

      <ViewChitModal
        isOpen={!!viewChit}
        onClose={() => setViewChit(null)}
        chit={viewChit}
        type="win"
      />

      <AddWinModal isOpen={showAddWin} onClose={() => setShowAddWin(false)} />
    </div>
  );
};

export default AllWins;
