import { useContext } from 'react';
import { JarContext } from '../context/JarContext';

const useGoals = () => {
  const context = useContext(JarContext);
  if (!context) {
    throw new Error('useGoals must be used within a JarProvider');
  }
  const { goals, isLoading, addGoal, completeGoal, deleteGoal } = context;
  return { goals, isLoading, addGoal, completeGoal, deleteGoal };
};

export default useGoals;
