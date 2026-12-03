import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export interface DoctorItem {
  id: number;
  name: string;
  specialty: string;
  gender: 'female' | 'male';
  rating: string;
  priceUSD: number;
}

export const DOCTORS_LIST: DoctorItem[] = [
  { id: 1, name: 'Dr. Olivia Turner, M.D.', specialty: 'Dermato-Endocrinology', gender: 'female', rating: '5.0', priceUSD: 100 },
  { id: 2, name: 'Dr. Alexander Bennett, Ph.D.', specialty: 'Dermato-Genetics', gender: 'male', rating: '4.9', priceUSD: 120 },
  { id: 3, name: 'Dr. Sophia Martinez, Ph.D.', specialty: 'Cosmetic Bioengineering', gender: 'female', rating: '5.0', priceUSD: 90 },
  { id: 4, name: 'Dr. Michael Davidson, M.D.', specialty: 'Solar Dermatology', gender: 'male', rating: '4.8', priceUSD: 85 },
];

interface DoctorsScreenProps {
  selectedDoctorId: number;
  onSelectDoctor: (doctor: DoctorItem) => void;
  onGoToBooking: () => void;
}

export function DoctorsScreen({
  selectedDoctorId,
  onSelectDoctor,
  onGoToBooking,
}: DoctorsScreenProps) {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'female' | 'male'>('all');

  const filtered = DOCTORS_LIST.filter((doc) => {
    const matchesGender = genderFilter === 'all' || doc.gender === genderFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q);
    return matchesGender && matchesSearch;
  });

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Дәрігерлер (Doctors)</Text>

      <TextInput
        style={styles.input}
        placeholder="Дәрігер немесе мамандық іздеу..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filters}>
        <TouchableOpacity
          style={[styles.chip, genderFilter === 'all' && styles.chipActive]}
          onPress={() => setGenderFilter('all')}
        >
          <Text style={[styles.chipText, genderFilter === 'all' && styles.chipTextActive]}>
            Барлығы
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, genderFilter === 'female' && styles.chipActive]}
          onPress={() => setGenderFilter('female')}
        >
          <Text style={[styles.chipText, genderFilter === 'female' && styles.chipTextActive]}>
            Әйел
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, genderFilter === 'male' && styles.chipActive]}
          onPress={() => setGenderFilter('male')}
        >
          <Text style={[styles.chipText, genderFilter === 'male' && styles.chipTextActive]}>
            Ер
          </Text>
        </TouchableOpacity>
      </View>

      {filtered.map((doc) => {
        const isSelected = doc.id === selectedDoctorId;
        return (
          <TouchableOpacity
            key={doc.id}
            style={[styles.card, isSelected && styles.cardSelected]}
            onPress={() => onSelectDoctor(doc)}
          >
            <View style={styles.cardRow}>
              <View>
                <Text style={styles.docName}>{doc.name}</Text>
                <Text style={styles.docSpec}>{doc.specialty}</Text>
                <Text style={styles.docMeta}>⭐ {doc.rating} • Бағасы: ${doc.priceUSD}</Text>
              </View>
              <Text style={styles.badge}>{isSelected ? 'Таңдалды' : 'Таңдау'}</Text>
            </View>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity style={styles.primaryBtn} onPress={onGoToBooking}>
        <Text style={styles.primaryBtnText}>Қабылдауға жазылу →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 12 },
  title: { fontSize: 18, fontWeight: '700', color: '#1A1D26', marginBottom: 10 },
  input: {
    backgroundColor: '#F4F6FF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 10,
  },
  filters: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#E9EDFF',
  },
  chipActive: { backgroundColor: '#2B44FF' },
  chipText: { fontSize: 12, fontWeight: '600', color: '#2B44FF' },
  chipTextActive: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#F4F6FF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  cardSelected: { borderColor: '#2B44FF', backgroundColor: '#EEF2FF' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  docName: { fontSize: 15, fontWeight: '700', color: '#1A1D26' },
  docSpec: { fontSize: 13, color: '#4B5563', marginTop: 2 },
  docMeta: { fontSize: 12, color: '#2B44FF', fontWeight: '600', marginTop: 4 },
  badge: { fontSize: 12, fontWeight: '700', color: '#2B44FF' },
  primaryBtn: {
    backgroundColor: '#2B44FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});