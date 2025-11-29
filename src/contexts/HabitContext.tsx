// src/contexts/HabitContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Habit, HabitStats, NewHabitData } from '../types';
import { calculateStats, getTodayString } from '../utils/helpers';

// IMPORT FUNGSI BARU KITA
import {
  fetchHabits,
  createHabit,
  updateHabit,
  deleteHabit, // <-- IMPORT INI
} from '../api/habitApi';

interface HabitContextType {
  habits: Habit[];
  stats: HabitStats;
  loading: boolean;
  addHabit: (newHabitData: NewHabitData) => void;
  toggleHabitToday: (habitId: string) => void;
  removeHabit: (habitId: string) => void; // <-- TAMBAHIN INI
  getCompletionsForDate: (dateStr: string) => Habit[];
  isHabitCompletedToday: (habit: Habit) => boolean;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Muat data dari API
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const loadedHabits = await fetchHabits();
      setHabits(loadedHabits);
      setLoading(false);
    };
    loadData();
  }, []);

  // 2. Fungsi Add
  const addHabit = useCallback(async (newHabitData: NewHabitData) => {
    const newHabitFromServer = await createHabit(newHabitData);
    if (newHabitFromServer) {
      setHabits(prevHabits => [newHabitFromServer, ...prevHabits]);
    } else {
      console.error('Gagal menyimpan habit baru ke server');
    }
  }, []);

  // 3. Fungsi Toggle
  const toggleHabitToday = useCallback(async (habitId: string) => {
    const today = getTodayString();
    
    const habitToToggle = habits.find(h => h.id === habitId);
    if (!habitToToggle) return;

    const isCompleted = habitToToggle.completedDates.includes(today);
    let newCompletedDates;
    let newStreak = habitToToggle.streak;

    if (isCompleted) {
      newCompletedDates = habitToToggle.completedDates.filter(d => d !== today);
      newStreak = Math.max(0, newStreak - 1);
    } else {
      newCompletedDates = [...habitToToggle.completedDates, today];
      newStreak += 1;
    }

    const updatedHabit = { 
      ...habitToToggle, 
      completedDates: newCompletedDates, 
      streak: newStreak 
    };

    // Optimistic Update (Update UI dulu)
    setHabits(prevHabits => 
      prevHabits.map(h => (h.id === habitId ? updatedHabit : h))
    );

    // Kirim ke server di background
    const result = await updateHabit(updatedHabit);
    
    // Rollback kalo gagal
    if (!result) {
      console.error('Gagal update ke server, me-rollback state...');
      setHabits(prevHabits => 
        prevHabits.map(h => (h.id === habitId ? habitToToggle : h))
      );
    }
    
  }, [habits]);

  // --- INI FUNGSI BARU UNTUK REMOVE ---
  const removeHabit = useCallback(async (habitId: string) => {
    // Optimistic Update (Hapus dari UI dulu)
    const oldHabits = habits;
    setHabits(prevHabits => prevHabits.filter(h => h.id !== habitId));
    
    // Kirim ke server di background
    const success = await deleteHabit(habitId);
    
    // Rollback kalo gagal
    if (!success) {
      console.error('Gagal hapus di server, me-rollback state...');
      setHabits(oldHabits); // Balikin ke state lama
    }
  }, [habits]);
  // --- BATAS FUNGSI BARU ---


  // --- Sisa file (Helper & Stats) ---
  const getCompletionsForDate = useCallback((dateStr: string): Habit[] => {
    return habits.filter(h => h.completedDates.includes(dateStr));
  }, [habits]);

  const isHabitCompletedToday = useCallback((habit: Habit): boolean => {
    const today = getTodayString();
    return habit.completedDates.includes(today);
  }, []);

  const stats = calculateStats(habits); // Ini dari utils/helpers.ts

  return (
    <HabitContext.Provider
      value={{
        habits,
        stats,
        loading,
        addHabit,
        toggleHabitToday,
        removeHabit, // <-- MASUKIN KE VALUE
        getCompletionsForDate,
        isHabitCompletedToday,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};