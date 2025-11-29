// src/storage/habitStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit } from '../types';

const HABITS_STORAGE_KEY = '@HabitFlow:habits';

/**
 * Memuat habits dari AsyncStorage.
 * Mengembalikan array kosong jika tidak ada atau error.
 */
export const loadHabitsFromStorage = async (): Promise<Habit[]> => {
  try {
    const storedHabits = await AsyncStorage.getItem(HABITS_STORAGE_KEY);
    return storedHabits ? (JSON.parse(storedHabits) as Habit[]) : [];
  } catch (e) {
    console.error('Failed to load habits from storage.', e);
    return []; // Fallback ke array kosong
  }
};

/**
 * Menyimpan array habits ke AsyncStorage.
 */
export const saveHabitsToStorage = async (habits: Habit[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(habits);
    await AsyncStorage.setItem(HABITS_STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error('Failed to save habits to storage.', e);
  }
};