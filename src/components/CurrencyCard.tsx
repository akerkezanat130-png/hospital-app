import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRates } from '../hooks/useRates';

interface CurrencyCardProps {
  amountUSD: number;
  title?: string;
}

export function CurrencyCard({ amountUSD, title = 'Төлем сомасы' }: CurrencyCardProps) {
  const { status, kztRate, reload } = useRates();
  const [currency, setCurrency] = useState<'USD' | 'KZT'>('KZT');

  const amountKZT = Math.round(amountUSD * kztRate);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.mainPrice}>
        {currency === 'USD'
          ? `$${amountUSD.toFixed(2)}`
          : `${amountKZT.toLocaleString('ru-RU')} ₸`}
      </Text>

      <Text style={styles.subPrice}>
        {currency === 'USD'
          ? `Баламасы: ${amountKZT.toLocaleString('ru-RU')} ₸`
          : `Баламасы: $${amountUSD.toFixed(2)}`}
      </Text>

      <Text style={styles.rateText}>
        {status === 'loading'
          ? 'Бағам жүктелуде...'
          : `Курс: $1 = ${kztRate.toFixed(2)} ₸`}
      </Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btn, currency === 'KZT' && styles.activeBtn]}
          onPress={() => setCurrency('KZT')}
        >
          <Text style={styles.btnText}>Теңге (₸)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, currency === 'USD' && styles.activeBtn]}
          onPress={() => setCurrency('USD')}
        >
          <Text style={styles.btnText}>Доллар ($)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reloadBtn} onPress={reload}>
          <Text style={styles.btnText}>↻</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
  },
  title: { fontSize: 14, color: '#4B5563', fontWeight: '600' },
  mainPrice: { fontSize: 28, fontWeight: '700', color: '#2B44FF', marginTop: 6 },
  subPrice: { fontSize: 13, color: '#374151', marginTop: 2 },
  rateText: { fontSize: 12, color: '#6B7280', marginTop: 8 },
  row: { flexDirection: 'row', gap: 8, marginTop: 12 },
  btn: {
    flex: 1,
    backgroundColor: '#C7D2FE',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  activeBtn: { backgroundColor: '#2B44FF' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  reloadBtn: {
    backgroundColor: '#2B44FF',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 10,
  },
});