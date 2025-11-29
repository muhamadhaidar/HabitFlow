import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
// 1. ➡️ IMPORT TIPE BARU
import { Habit, HabitCategory } from '../types'; 
import { COLORS } from '../constants/colors';
import { getTodayString } from '../utils/helpers';

// 2. ➡️ BUAT MAPPER UNTUK WARNA KATEGORI
// Ini akan mengubah 'Health' -> warna biru, 'Productivity' -> warna hijau, dll.
const categoryColors: Record<HabitCategory, string> = {
  Health: '#3B82F6',       // Biru
  Productivity: '#22C55E',  // Hijau
  Mindfulness: '#8B5CF6',   // Ungu
  Social: '#F59E0B',        // Oranye
};

type Props = {
  habit: Habit;
  onToggle: (id: string, date?: string) => void;
  // onDelete: (id: string) => void;
};

const HabitItem: React.FC<Props> = ({ habit, onToggle }) => {
  const today = getTodayString();
  const isCompletedToday = habit.completedDates.includes(today);

  // 3. ➡️ AMBIL WARNA & NAMA KATEGORI LANGSUNG DARI HABIT
  const categoryName = habit.category;
  const categoryColor = categoryColors[habit.category] || COLORS.mediumGray; // Ambil warna dari mapper

  return (
    <View style={styles.container}>
      
      {/* 1. KOLOM KIRI: Ikon + Tag */}
      <View style={styles.iconTagWrapper}>
        {/* Ikon Emoji */}
        <View style={[styles.icon, { backgroundColor: habit.color + '20' }]}>
          <Text style={styles.emoji}>{habit.emoji}</Text>
        </View>
        {/* Tag (Kategori) - Sekarang menggunakan data asli */}
        <View style={[styles.tag, { backgroundColor: categoryColor + '20' }]}>
            <Text style={[styles.tagText, { color: categoryColor }]}>{categoryName}</Text>
        </View>
      </View>

      {/* 2. KOLOM TENGAH: Teks (Judul + Streak) */}
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{habit.name}</Text>
        {/* Streak Row - Sekarang menggunakan habit.streak */}
        <View style={styles.streakRow}>
          <Icon name="fire" size={13} color={COLORS.orange} />
          <Text style={styles.streakValue}> {habit.streak} day</Text>
        </View>
        <Text style={styles.streakLabel}>streak</Text>
      </View>

      {/* 3. KOLOM KANAN: Tombol (Hapus + Centang) */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity onPress={() => console.log('Delete Habit:', habit.id)} style={styles.deleteButton}>
          <Icon name="trash-o" size={24} color={COLORS.textSecondary} /> 
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onToggle(habit.id, today)} style={styles.toggleButton}>
          {isCompletedToday ? (
            <Icon name="check-circle" size={28} color={COLORS.green} />
          ) : (
            <View style={styles.emptyCircle} />
          )}
        </TouchableOpacity>
      </View>
    
    </View>
  );
};

// ... (Styles tetap sama persis seperti sebelumnya)
const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    padding: 12, 
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16, 
    marginBottom: 12, 
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconTagWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginRight: 12,
  },
_ icon: { 
    width: 52, 
    height: 52, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 8, 
  },
  emoji: { fontSize: 24 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  textWrapper: { 
    flex: 1, 
    flexDirection: 'column',
    paddingTop: 4, 
  },
  title: { 
    fontWeight: '600', 
    color: COLORS.textPrimary,
    fontSize: 16,
    marginBottom: 6, 
  },
  streakRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
  },
  streakValue: {
    color: COLORS.textSecondary, 
    fontSize: 13, 
    fontWeight: '500',
    marginLeft: 4,
  },
  streakLabel: {
    color: COLORS.textSecondary, 
    fontSize: 13, 
    fontWeight: '500',
    paddingTop: 2, 
  },
  buttonWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between', 
    paddingLeft: 8,
    minHeight: 80, 
  },
  deleteButton: {
    padding: 4, 
  },
  toggleButton: {
    padding: 4,
  },
  emptyCircle: {
    width: 28, 
    height: 28,
    borderRadius: 14, 
    borderWidth: 2,
    borderColor: COLORS.mediumGray, 
    backgroundColor: COLORS.cardBackground, 
  },
});

export default HabitItem;