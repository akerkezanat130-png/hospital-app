import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CurrencyCard } from './CurrencyCard';
import { DoctorItem } from './DoctorsScreen';

const TIME_SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

interface BookingScreenProps {
  doctor: DoctorItem;
  onBackToDoctors: () => void;
  onConfirmAppointment: (summary: string) => void;
}

export function BookingScreen({
  doctor,
  onBackToDoctors,
  onConfirmAppointment,
}: BookingScreenProps) {
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState('Жанатқызы Ақерке');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    onConfirmAppointment(`${doctor.name} • ${selectedTime} • ${patientName}`);
  };

  return (
    <View style={styles.section}>
      <TouchableOpacity onPress={onBackToDoctors}>
        <Text style={styles.backLink}>← Дәрігерлерге оралу</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Жазылу және Төлем</Text>

      <View style={styles.banner}>
        <Text style={styles.bannerName}>{doctor.name}</Text>
        <Text style={styles.bannerSub}>{doctor.specialty} • ⭐ {doctor.rating}</Text>
      </View>

      <Text style={styles.label}>Уақытты таңдаңыз:</Text>
      <View style={styles.slotsRow}>
        {TIME_SLOTS.map((slot) => {
          const active = slot === selectedTime;
          return (
            <TouchableOpacity
              key={slot}
              style={[styles.slotBtn, active && styles.slotBtnActive]}
              onPress={() => setSelectedTime(slot)}
            >
              <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.label}>Пациенттің аты-жөні:</Text>
      <TextInput
        style={styles.input}
        value={patientName}
        onChangeText={setPatientName}
        placeholder="Аты-жөніңіз"
      />

      <Text style={styles.label}>Шағым немесе ескертпе:</Text>
      <TextInput
        style={styles.input}
        value={note}
        onChangeText={setNote}
        placeholder="Мысалы: тері кеңесі..."
      />

      {/* Ағай көрсеткен хук арқылы ₸ және $ есептейтін карточка */}
      <CurrencyCard
        amountUSD={doctor.priceUSD}
        title={`Қабылдау құны (${selectedTime})`}
      />

      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmBtnText}>Жазылуды растау</Text>
      </TouchableOpacity>

      {confirmed && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✅ Қабылдауға жазылдыңыз! ({doctor.name}, {selectedTime})
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 12 },
  backLink: { color: '#2B44FF', fontWeight: '600', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '700', color: '#1A1D26', marginBottom: 10 },
  banner: { backgroundColor: '#2B44FF', borderRadius: 14, padding: 14, marginBottom: 12 },
  bannerName: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  bannerSub: { color: '#E0E7FF', fontSize: 12, marginTop: 2 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginTop: 8, marginBottom: 6 },
  slotsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#E9EDFF',
  },
  slotBtnActive: { backgroundColor: '#2B44FF' },
  slotText: { fontSize: 12, fontWeight: '600', color: '#2B44FF' },
  slotTextActive: { color: '#FFFFFF' },
  input: {
    backgroundColor: '#F4F6FF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  confirmBtn: {
    backgroundColor: '#2B44FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  confirmBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  successBox: {
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  successText: { color: '#166534', fontWeight: '600', fontSize: 13 },
});