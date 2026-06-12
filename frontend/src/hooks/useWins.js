import { useContext } from 'react';
import { JarContext } from '../context/JarContext';

const useWins = () => {
  const context = useContext(JarContext);
  if (!context) {
    throw new Error('useWins must be used within a JarProvider');
  }
  const { wins, isLoading, addWin, deleteWin, fetchRandomWin, refreshStats, stats } = context;
  return { wins, isLoading, addWin, deleteWin, fetchRandomWin, refreshStats, stats };
};

export default useWins;
