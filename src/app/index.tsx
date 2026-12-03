import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface DoctorItem {
  id: number;
  name: string;
  specialty: string;
  priceUSD: number;
}

const DOCTORS: DoctorItem[] = [
  { id: 1, name: 'Dr. Olivia Turner, M.D.', specialty: 'Dermato-Endocrinology', priceUSD: 100 },
  { id: 2, name: 'Dr. Alexander Bennett, Ph.D.', specialty: 'Dermato-Genetics', priceUSD: 120 },
  { id: 3, name: 'Dr. Sophia Martinez, Ph.D.', specialty: 'Cosmetic Bioengineering', priceUSD: 90 },
];

const TIMES = ['09:30 AM', '11:00 AM', '02:00 PM', '04:30 PM'];

export default function HomeScreen() {
  const [tab, setTab] = useState<'doctors' | 'booking' | 'payment' | 'profile'>('doctors');
  const [search, setSearch] = useState('');
  const [doctor, setDoctor] = useState<DoctorItem>(DOCTORS[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [patient, setPatient] = useState('Жанатқызы Ақерке');
  const [currency, setCurrency] = useState<'KZT' | 'USD'>('KZT');
  const [rate, setRate] = useState<number>(525);
  const [status, setStatus] = useState('Курс: $1 = 525.00 ₸');
  const [doneMsg, setDoneMsg] = useState('');

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((d) => {
        if (d?.rates?.KZT) {
          const live = Number(d.rates.KZT.toFixed(2));
          setRate(live);
          setStatus(`Live курс: $1 = ${live} ₸`);
        }
      })
      .catch(() => setStatus('Резервтік курс: $1 = 525.00 ₸'));
  }, []);

  const list = DOCTORS.filter(
    (x) => !search.trim() || x.name.toLowerCase().includes(search.toLowerCase()) || x.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const kztAmount = Math.round(doctor.priceUSD * rate);
  const totalText = currency === 'KZT' ? `${kztAmount.toLocaleString('ru-RU')} ₸` : `$${doctor.priceUSD.toFixed(2)}`;

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>Skin First</Text>
        <Text style={styles.sub}>Dermatology Center • {status}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={[styles.tab, tab === 'doctors' && styles.active]} onPress={() => setTab('doctors')}>
            <Text style={[styles.tabTxt, tab === 'doctors' && styles.activeTxt]}>Дәрігер</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === 'booking' && styles.active]} onPress={() => setTab('booking')}>
            <Text style={[styles.tabTxt, tab === 'booking' && styles.activeTxt]}>Жазылу</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === 'payment' && styles.active]} onPress={() => setTab('payment')}>
            <Text style={[styles.tabTxt, tab === 'payment' && styles.activeTxt]}>Төлем ₸/$</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === 'profile' && styles.active]} onPress={() => setTab('profile')}>
            <Text style={[styles.tabTxt, tab === 'profile' && styles.activeTxt]}>Профиль</Text>
          </TouchableOpacity>
        </View>

        {tab === 'doctors' && (
          <View>
            <TextInput style={styles.input} placeholder="Дәрігер іздеу..." value={search} onChangeText={setSearch} />
            {list.map((d) => (
              <TouchableOpacity key={d.id} style={[styles.card, d.id === doctor.id && styles.cardSel]} onPress={() => setDoctor(d)}>
                <Text style={styles.docName}>{d.name}</Text>
                <Text style={styles.sub}>{d.specialty}</Text>
                <Text style={styles.price}>${d.priceUSD} / {Math.round(d.priceUSD * rate).toLocaleString('ru-RU')} ₸</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.btn} onPress={() => setTab('booking')}>
              <Text style={styles.btnTxt}>Жазылуға өту →</Text>
            </TouchableOpacity>
          </View>
        )}

        {tab === 'booking' && (
          <View style={styles.box}>
            <Text style={styles.docName}>{doctor.name}</Text>
            <Text style={styles.label}>Уақыт:</Text>
            <View style={styles.wrap}>
              {TIMES.map((t) => (
                <TouchableOpacity key={t} style={[styles.chip, t === time && styles.active]} onPress={() => setTime(t)}>
                  <Text style={[styles.tabTxt, t === time && styles.activeTxt]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.label}>Пациент:</Text>
            <TextInput style={styles.input} value={patient} onChangeText={setPatient} />
            <TouchableOpacity style={styles.btn} onPress={() => setTab('payment')}>
              <Text style={styles.btnTxt}>Төлемге өту →</Text>
            </TouchableOpacity>
          </View>
        )}

        {tab === 'payment' && (
          <View style={styles.box}>
            <Text style={styles.docName}>{doctor.name} • {time}</Text>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.tab, currency === 'KZT' && styles.active]} onPress={() => setCurrency('KZT')}>
                <Text style={[styles.tabTxt, currency === 'KZT' && styles.activeTxt]}>Теңге (₸)</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tab, currency === 'USD' && styles.active]} onPress={() => setCurrency('USD')}>
                <Text style={[styles.tabTxt, currency === 'USD' && styles.activeTxt]}>Доллар ($)</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.big}>{totalText}</Text>
            <Text style={styles.sub}>
              {currency === 'KZT' ? `Баламасы: $${doctor.priceUSD.toFixed(2)}` : `Баламасы: ${kztAmount.toLocaleString('ru-RU')} ₸`}
            </Text>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => setDoneMsg(`✅ Төленді: ${doctor.name} (${time}) — ${totalText} | ${patient}`)}
            >
              <Text style={styles.btnTxt}>Төлемді растау</Text>
            </TouchableOpacity>
            {doneMsg !== '' && <Text style={styles.ok}>{doneMsg}</Text>}
          </View>
        )}

        {tab === 'profile' && (
          <View style={styles.box}>
            <Text style={styles.docName}>{patient}</Text>
            <Text style={styles.sub}>Таңдалған дәрігер: {doctor.name}</Text>
            <Text style={styles.sub}>Уақыты: {time}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  body: { padding: 18, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '800', color: '#2B44FF' },
  sub: { fontSize: 12, color: '#6B7280', marginTop: 2, marginBottom: 10 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 10, backgroundColor: '#E9EDFF', alignItems: 'center' },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#E9EDFF' },
  active: { backgroundColor: '#2B44FF' },
  tabTxt: { fontSize: 12, fontWeight: '700', color: '#2B44FF' },
  activeTxt: { color: '#FFFFFF' },
  input: { backgroundColor: '#F4F6FF', borderRadius: 10, padding: 10, marginBottom: 10 },
  card: { backgroundColor: '#F4F6FF', borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1.5, borderColor: 'transparent' },
  cardSel: { borderColor: '#2B44FF', backgroundColor: '#EEF2FF' },
  docName: { fontSize: 15, fontWeight: '700', color: '#1A1D26' },
  price: { fontSize: 13, fontWeight: '700', color: '#2B44FF', marginTop: 4 },
  box: { backgroundColor: '#F8FAFF', borderRadius: 14, padding: 14 },
  label: { fontSize: 13, fontWeight: '700', marginTop: 6, marginBottom: 4 },
  big: { fontSize: 28, fontWeight: '800', color: '#2B44FF', marginTop: 6 },
  btn: { backgroundColor: '#2B44FF', padding: 13, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  btnTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  ok: { marginTop: 10, backgroundColor: '#DCFCE7', color: '#166534', padding: 10, borderRadius: 10, fontWeight: '600' },
});