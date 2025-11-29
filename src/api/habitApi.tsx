// src/api/habitApi.ts
import axios from 'axios';
import { Habit, NewHabitData } from '../types';

const apiClient = axios.create({
  baseURL: 'https://69134a44f34a2ff1170b6dc7.mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchHabits = async (): Promise<Habit[]> => {
  try {
    const response = await apiClient.get('/habits');
    return response.data;
  } catch (e) {
    console.error('Error fetching habits:', e);
    return [];
  }
};

export const createHabit = async (
  newHabitData: NewHabitData,
): Promise<Habit | null> => {
  try {
    const response = await apiClient.post('/habits', newHabitData);
    return response.data;
  } catch (e) {
    console.error('Error creating habit:', e);
    return null;
  }
};

export const updateHabit = async (
  habitToUpdate: Habit,
): Promise<Habit | null> => {
  try {
    const response = await apiClient.put(
      `/habits/${habitToUpdate.id}`,
      habitToUpdate,
    );
    return response.data;
  } catch (e) {
    console.error('Error updating habit:', e);
    return null;
  }
};

// --- INI FUNGSI BARU ---
export const deleteHabit = async (habitId: string): Promise<boolean> => {
  try {
    await apiClient.delete(`/habits/${habitId}`);
    return true; // Kirim 'true' kalo sukses
  } catch (e) {
    console.error('Error deleting habit:', e);
    return false; // Kirim 'false' kalo gagal
  }
};
// --- BATAS FUNGSI BARU ---