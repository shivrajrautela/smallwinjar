import React, { createContext, useState, useEffect, useCallback } from 'react';
import winsService from '../services/winsService';
import goalsService from '../services/goalsService';
import useAuth from '../hooks/useAuth';

export const JarContext = createContext(null);

export function JarProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [wins, setWins] = useState([]);
  const [goals, setGoals] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch everything when authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    const fetchAll = async () => {
      setIsLoading(true);
      try {
        const [winsRes, goalsRes, statsRes] = await Promise.all([
          winsService.getWins(),
          goalsService.getGoals(),
          winsService.getStats(),
        ]);
        // Backend returns { wins: [...] }, { goals: [...] }, { stats: {...} }
        const winsArr = winsRes?.wins || winsRes || [];
        const goalsArr = goalsRes?.goals || goalsRes || [];
        const statsObj = statsRes?.stats || statsRes || {};
        setWins(Array.isArray(winsArr) ? winsArr : []);
        setGoals(Array.isArray(goalsArr) ? goalsArr : []);
        setStats(statsObj);
      } catch (err) {
        console.error('Failed to fetch jar data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAll();
  }, [isAuthenticated]);

  const addWin = useCallback(async (data) => {
    const res = await winsService.createWin(data);
    const newWin = res?.win || res;
    setWins((prev) => [newWin, ...prev]);
    return newWin;
  }, []);

  const deleteWin = useCallback(async (id) => {
    await winsService.deleteWin(id);
    setWins((prev) => prev.filter((w) => w._id !== id));
  }, []);

  const addGoal = useCallback(async (data) => {
    const res = await goalsService.createGoal(data);
    const newGoal = res?.goal || res;
    setGoals((prev) => [newGoal, ...prev]);
    return newGoal;
  }, []);

  const completeGoal = useCallback(async (id) => {
    const result = await goalsService.completeGoal(id);
    // result may be { goal, newWin } or { goal, win }
    const completedGoal = result.goal || result;
    const newWin = result.newWin || result.win;

    setGoals((prev) =>
      prev.map((g) => (g._id === id ? { ...g, ...completedGoal, status: 'completed' } : g))
    );

    if (newWin) {
      setWins((prev) => [newWin, ...prev]);
    }

    return { goal: completedGoal, newWin };
  }, []);

  const deleteGoal = useCallback(async (id) => {
    await goalsService.deleteGoal(id);
    setGoals((prev) => prev.filter((g) => g._id !== id));
  }, []);

  const refreshStats = useCallback(async () => {
    const res = await winsService.getStats();
    setStats(res?.stats || res || {});
  }, []);

  const fetchRandomWin = useCallback(async () => {
    const res = await winsService.getRandomWin();
    return res?.win || res;
  }, []);

  const value = {
    wins,
    goals,
    stats,
    isLoading,
    addWin,
    deleteWin,
    addGoal,
    completeGoal,
    deleteGoal,
    refreshStats,
    fetchRandomWin,
  };

  return (
    <JarContext.Provider value={value}>
      {children}
    </JarContext.Provider>
  );
}
