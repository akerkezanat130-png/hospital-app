import React, { useEffect, useState } from 'react';
import { Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type SpecialtyKey =
  | 'all'
  | 'dermatology'
  | 'neurology'
  | 'dentistry'
  | 'cardiology'
  | 'ophthalmology'
  | 'aesthetic';

interface Specialist {
  id: number;
  initials: string;
  avatarBg: string;
  avatarUrl: string;
  name: string;
  age: number;
  specialtyKz: string;
  specialtyEn: string;
  category: Exclude<SpecialtyKey, 'all'>;
  experienceYears: number;
  rating: number;
  aboutKz: string;
  aboutEn: string;
  reviewsKz: string[];
  reviewsEn: string[];
  feeUSD: number;
}

interface AddOnItem {
  id: string;
  titleKz: string;
  titleEn: string;
  priceUSD: number;
}

interface SavedCard {
  id: string;
  bankLabel: string;
  last4: string;
  holder: string;
}

interface AppointmentRecord {
  id: string;
  specialistName: string;
  day: string;
  slot: string;
  focus: string;
  method: string;
  totalLabel: string;
}

const SPECIALISTS: Specialist[] = [
  {
    id: 1,
    initials: 'CV',
    avatarBg: '#1D4ED8',
    avatarUrl: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Clara Vance',
    age: 34,
    specialtyKz: 'Дерматолог',
    specialtyEn: 'Dermatologist',
    category: 'dermatology',
    experienceYears: 8,
    rating: 4.9,
    aboutKz: 'Акне, тері бөртпелері, сезімтал тері мен дерматиттерді заманауи хаттамамен емдейді.',
    aboutEn: 'Treats acne, rashes, sensitive skin barriers, and chronic dermatitis with modern protocols.',
    reviewsKz: ['«Өте мұқият қарады, күтім схемасы 2 аптада нәтиже берді» — Алина', '«Сұрақтарға нақты әрі түсінікті жауап береді» — Мадина'],
    reviewsEn: ['"Very attentive care, the routine worked in 2 weeks" — Alina', '"Clear explanations and calm approach" — Madina'],
    feeUSD: 95,
  },
  {
    id: 2,
    initials: 'AS',
    avatarBg: '#0F766E',
    avatarUrl: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Arman Serikov',
    age: 41,
    specialtyKz: 'Невропатолог',
    specialtyEn: 'Neurologist',
    category: 'neurology',
    experienceYears: 12,
    rating: 5.0,
    aboutKz: 'Бас ауруы, мигрень, ұйқы бұзылысы, омыртқа мен жүйке жүйесінің күйзелісін диагностикалайды.',
    aboutEn: 'Specializes in migraines, headaches, sleep disorders, spine tension, and nervous system care.',
    reviewsKz: ['«Мигреньді дәл анықтап, ұйқым реттелді» — Данияр', '«Тәжірибесі бірден сезіледі, артық дәрі жазбайды» — Әсел'],
    reviewsEn: ['"Accurately diagnosed my migraines and fixed my sleep" — Daniyar', '"Deep experience and no unnecessary medications" — Assel'],
    feeUSD: 110,
  },
  {
    id: 3,
    initials: 'DK',
    avatarBg: '#6D28D9',
    avatarUrl: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Dana Kairat',
    age: 35,
    specialtyKz: 'Стоматолог',
    specialtyEn: 'Dentist',
    category: 'dentistry',
    experienceYears: 9,
    rating: 4.8,
    aboutKz: 'Тіс емдеу, кәсіби тазалау, эмальды қалпына келтіру және эстетикалық стоматология маманы.',
    aboutEn: 'Focused on conservative dental care, professional hygiene, enamel restoration, and smile aesthetics.',
    reviewsKz: ['«Ауыртпай емдеді, креслода өзімді сенімді сезіндім» — Нұрсұлтан', '«Эмальды қалпына келтіру өте табиғи шықты» — Камила'],
    reviewsEn: ['"Painless treatment and super calm atmosphere" — Nursultan', '"Natural-looking enamel restoration" — Kamila'],
    feeUSD: 85,
  },
  {
    id: 4,
    initials: 'MK',
    avatarBg: '#B91C1C',
    avatarUrl: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Marat Kozlov',
    age: 45,
    specialtyKz: 'Кардиолог',
    specialtyEn: 'Cardiologist',
    category: 'cardiology',
    experienceYears: 15,
    rating: 4.9,
    aboutKz: 'Қан қысымы, жүрек ырғағы, ЭКГ талдауы және жүрек-қан тамырлары жүйесінің профилактикасы.',
    aboutEn: 'Blood pressure control, heart rhythm evaluation, ECG review, and cardiovascular prevention.',
    reviewsKz: ['«Жүрек соғысы мен қысымды толық түсіндіріп берді» — Серік', '«Нағыз кәсіби маман» — Гүлнар'],
    reviewsEn: ['"Clearly explained my blood pressure and rhythm" — Serik', '"True professional in cardiology" — Gulnar'],
    feeUSD: 120,
  },
  {
    id: 5,
    initials: 'ER',
    avatarBg: '#0369A1',
    avatarUrl: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Elena Rostova',
    age: 32,
    specialtyKz: 'Офтальмолог',
    specialtyEn: 'Ophthalmologist',
    category: 'ophthalmology',
    experienceYears: 7,
    rating: 4.8,
    aboutKz: 'Көру өткірлігін тексеру, компьютерден шаршаған көз синдромы және көздің құрғақтығын емдеу.',
    aboutEn: 'Vision checks, digital eye strain relief, and dry eye syndrome treatment.',
    reviewsKz: ['«Көздің құрғақтығына жақсы тамшылар мен кеңес берді» — Тимур', '«Тексеру өте ұқыпты өтті» — Айдана'],
    reviewsEn: ['"Great relief for dry eyes and screen fatigue" — Timur', '"Thorough and gentle eye exam" — Aidana'],
    feeUSD: 75,
  },
  {
    id: 6,
    initials: 'JM',
    avatarBg: '#1E293B',
    avatarUrl: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dr. Julian Mercer',
    age: 39,
    specialtyKz: 'Дерматолог-эстетист',
    specialtyEn: 'Laser & Skin Specialist',
    category: 'aesthetic',
    experienceYears: 11,
    rating: 4.9,
    aboutKz: 'Пигментация, постакне іздері және терінің қорғаныш тосқауылын қалпына келтіру бойынша сарапшы.',
    aboutEn: 'Expert in pigmentation, post-acne texture, and skin barrier recovery therapies.',
    reviewsKz: ['«Тері тоны біркелкі әрі жұмсақ болды» — Динара', '«Барлық қадамды алдын ала ескертіп отырды» — Әли'],
    reviewsEn: ['"Even skin tone and much calmer barrier" — Dinara', '"Explained every step in advance" — Ali'],
    feeUSD: 115,
  },
];

const ADD_ONS: AddOnItem[] = [
  { id: 'none', titleKz: 'Қосымша жинақсыз', titleEn: 'No Add-on', priceUSD: 0 },
  { id: 'spf', titleKz: 'SPF Protection Kit', titleEn: 'SPF Protection Kit', priceUSD: 15 },
  { id: 'serum', titleKz: 'Barrier Recovery Serum', titleEn: 'Barrier Recovery Serum', priceUSD: 20 },
];

const BASE_PAY_METHODS = ['Kaspi Pay', 'Apple Pay'] as const;
const DAYS_KZ = ['Бүгін', 'Ертең', 'Бүрсігүні'];
const DAYS_EN = ['Today', 'Tomorrow', 'In 2 days'];
const SLOTS = ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM'];
const FOCUS_TAGS = ['Алғашқы кеңес', 'Толық тексеріс', 'Емдеу жоспары'];

const COPY = {
  kz: {
    logout: 'Шығу',
    navHome: 'Дәрігерлер',
    navBooking: 'Жазылу',
    navPayment: 'Төлем ₸/$',
    navProfile: 'Профиль',
    signInTab: 'Кіру',
    signUpTab: 'Тіркелу',
    loginTitle: 'Клиникаға кіру',
    signupTitle: 'Жаңа пациентті тіркеу',
    loginSub: 'Email мен құпия сөз арқылы жеке кабинетке кіріңіз',
    signupSub: 'Онлайн клиникаға тіркелу үшін мәліметтеріңізді толтырыңыз',
    nameLabel: 'Аты-жөні',
    phoneLabel: 'Телефон нөмірі',
    emailLabel: 'Электрондық пошта',
    passLabel: 'Құпия сөз',
    passPlaceholder: 'Құпия сөзді енгізіңіз',
    enterBtn: 'Кіру → Дәрігерлер',
    regBtn: 'Тіркелу → Дәрігерлер',
    guestBtn: 'Тіркелусіз кіру',
    guestDefaultName: 'Қонақ',
    recordPrefix: 'Жазбаңыз',
    homeTitle: 'Клиника мамандары',
    searchPlaceholder: 'Дәрігер немесе мамандық іздеу...',
    sortTopRated: 'Үздік рейтинг ★',
    catAll: 'Барлығы',
    catDerm: 'Дерматолог',
    catNeuro: 'Невропатолог',
    catDent: 'Стоматолог',
    catCard: 'Кардиолог',
    catOphth: 'Офтальмолог',
    catAes: 'Эстетика',
    ageSuffix: 'жас',
    yrsSuffix: 'жыл стаж',
    reviewsHeading: 'Пациенттер пікірлері (Отзыв)',
    reviewInputPlaceholder: 'Дәрігер туралы пікір жазыңыз...',
    addReviewBtn: 'Пікір қалдыру',
    favAdd: '♡ Таңдаулы',
    favSaved: '♥ Таңдаулыда',
    detailsBtn: 'Дәрігер туралы',
    hideDetailsBtn: 'Жабу',
    bookCardBtn: 'Жазылу →',
    toBookingBtn: 'Уақыт таңдауға өту →',
    bookingTitle: 'Қабылдау уақыты',
    dayLabel: 'Күнді таңдаңыз',
    slotsLabel: 'Бос сағаттар',
    focusLabel: 'Қабылдау мақсаты',
    notePlaceholder: 'Симптом немесе ескертпе (міндетті емес)...',
    toPaymentBtn: 'Төлем бетіне өту →',
    paymentTitle: 'Төлем & Валюта',
    addonLabel: 'Қосымша күтім / жинақ',
    methodLabel: 'Төлем тәсілі',
    addCardTitle: 'Жаңа карта тіркеу',
    cardBankPlaceholder: 'Банк / Карта (мысалы: Kaspi Gold, Visa)',
    cardNumberPlaceholder: 'Карта нөмірі (мысалы: 4400 1234 5678 4821)',
    cardExpiryPlaceholder: 'Мерзімі (MM/YY)',
    addCardBtn: 'Картаны тіркеу',
    savedCardsHeading: 'Тіркелген карталар',
    noCards: 'Әзірге карта тіркелмеген.',
    promoLabel: 'Промокод (мысалы: AURA10 — 10% жеңілдік)',
    promoPlaceholder: 'AURA10',
    promoApplied: '10% жеңілдік қолданылды (AURA10)',
    kztBtn: 'Теңге (₸)',
    usdBtn: 'Доллар ($)',
    confirmPayBtn: 'Төлемді растау және сақтау',
    profileTitle: 'Профиль',
    pickFromGalleryBtn: 'Галереядан фото таңдау',
    clearAvatarBtn: 'Өшіру',
    languageSettingLabel: 'Тіл / Language',
    currencySettingLabel: 'Әдепкі валюта',
    notifTitle: 'Хабарландырулар',
    notifReminder: 'Қабылдау ескертпесі',
    notifOffers: 'Жеңілдіктер мен акциялар',
    passManagerTitle: 'Құпия сөзді өзгерту',
    newPassPlaceholder: 'Жаңа құпия сөз',
    savePassBtn: 'Құпия сөзді сақтау',
    passSavedMsg: 'Құпия сөз жаңартылды.',
    profilePhone: 'Телефон',
    favoritesTitle: 'Таңдаулы дәрігерлер',
    noFavorites: 'Әзірге таңдаулы дәрігер қосылмаған.',
    historyTitle: 'Расталған жазбалар',
    cancelBookingBtn: 'Өшіру',
    noHistory: 'Әзірге сақталған жазба жоқ. Төлем бетінде растаңыз.',
    errLogin: 'Email өрісін толтырыңыз.',
    errSignup: 'Аты-жөніңіз бен email өрісін толтырыңыз.',
    errCard: 'Карта нөмірін енгізіңіз.',
  },
  en: {
    logout: 'Sign Out',
    navHome: 'Doctors',
    navBooking: 'Booking',
    navPayment: 'Pay ₸/$',
    navProfile: 'Profile',
    signInTab: 'Sign In',
    signUpTab: 'Sign Up',
    loginTitle: 'Sign In to Clinic',
    signupTitle: 'Create Patient Profile',
    loginSub: 'Sign in with your email and password',
    signupSub: 'Fill in your details to register at the clinic',
    nameLabel: 'Full Name',
    phoneLabel: 'Phone Number',
    emailLabel: 'Email Address',
    passLabel: 'Password',
    passPlaceholder: 'Enter password',
    enterBtn: 'Sign In → Doctors',
    regBtn: 'Register → Doctors',
    guestBtn: 'Quick Guest Access',
    guestDefaultName: 'Guest',
    recordPrefix: 'Your appointment',
    homeTitle: 'Clinic Specialists',
    searchPlaceholder: 'Search doctor or specialty...',
    sortTopRated: 'Top Rated ★',
    catAll: 'All',
    catDerm: 'Dermatologist',
    catNeuro: 'Neurologist',
    catDent: 'Dentist',
    catCard: 'Cardiologist',
    catOphth: 'Ophthalmologist',
    catAes: 'Aesthetic',
    ageSuffix: 'y/o',
    yrsSuffix: 'yrs exp',
    reviewsHeading: 'Patient Reviews',
    reviewInputPlaceholder: 'Write a review for this doctor...',
    addReviewBtn: 'Post Review',
    favAdd: '♡ Favorite',
    favSaved: '♥ Saved',
    detailsBtn: 'About Doctor',
    hideDetailsBtn: 'Hide',
    bookCardBtn: 'Book →',
    toBookingBtn: 'Choose Time →',
    bookingTitle: 'Appointment Time',
    dayLabel: 'Select Day',
    slotsLabel: 'Available Slots',
    focusLabel: 'Visit Goal',
    notePlaceholder: 'Symptoms or note (optional)...',
    toPaymentBtn: 'Go to Payment →',
    paymentTitle: 'Payment & Currency',
    addonLabel: 'Care Add-on',
    methodLabel: 'Payment Method',
    addCardTitle: 'Register New Card',
    cardBankPlaceholder: 'Bank / Card label (e.g. Visa, Mastercard)',
    cardNumberPlaceholder: 'Card number (e.g. 4400 1234 5678 4821)',
    cardExpiryPlaceholder: 'Expiry (MM/YY)',
    addCardBtn: 'Save Card',
    savedCardsHeading: 'Registered Cards',
    noCards: 'No cards registered yet.',
    promoLabel: 'Promo code (e.g. AURA10 for 10% off)',
    promoPlaceholder: 'AURA10',
    promoApplied: '10% discount applied (AURA10)',
    kztBtn: 'KZT (₸)',
    usdBtn: 'USD ($)',
    confirmPayBtn: 'Confirm & Save Booking',
    profileTitle: 'Profile',
    pickFromGalleryBtn: 'Choose Photo from Gallery',
    clearAvatarBtn: 'Remove',
    languageSettingLabel: 'Language',
    currencySettingLabel: 'Default Currency',
    notifTitle: 'Notifications',
    notifReminder: 'Appointment Reminders',
    notifOffers: 'Special Offers & Discounts',
    passManagerTitle: 'Password Manager',
    newPassPlaceholder: 'New password',
    savePassBtn: 'Update Password',
    passSavedMsg: 'Password updated.',
    profilePhone: 'Phone',
    favoritesTitle: 'Favorite Doctors',
    noFavorites: 'No favorite doctors added yet.',
    historyTitle: 'Confirmed Bookings',
    cancelBookingBtn: 'Remove',
    noHistory: 'No confirmed bookings yet. Confirm one on the Payment tab.',
    errLogin: 'Please enter your email address.',
    errSignup: 'Please fill in your full name and email.',
    errCard: 'Please enter a card number.',
  },
} as const;

export default function AuraDermApp() {
  const [lang, setLang] = useState<'kz' | 'en'>('kz');
  const t = COPY[lang];

  const [page, setPage] = useState<'login' | 'home' | 'booking' | 'payment' | 'profile'>('login');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('Жанатқызы Ақерке');
  const [phone, setPhone] = useState('+7 777 000 00 00');
  const [email, setEmail] = useState('akerke@auraderm.kz');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passUpdatedNotice, setPassUpdatedNotice] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [offersEnabled, setOffersEnabled] = useState(false);

  const [userAvatarUri, setUserAvatarUri] = useState('');
  const [userAvatarBroken, setUserAvatarBroken] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [doctorsList, setDoctorsList] = useState<Specialist[]>(SPECIALISTS);
  const [brokenAvatars, setBrokenAvatars] = useState<Record<number, boolean>>({});
  const [favoriteIds, setFavoriteIds] = useState<number[]>([1, 2]);
  const [reviewDrafts, setReviewDrafts] = useState<Record<number, string>>({});

  const [query, setQuery] = useState('');
  const [filterCat, setFilterCat] = useState<SpecialtyKey>('all');
  const [sortByRating, setSortByRating] = useState<boolean>(true);
  const [expandedDocId, setExpandedDocId] = useState<number | null>(2);
  const [selectedDocId, setSelectedDocId] = useState<number>(SPECIALISTS[0].id);
  const [dayIndex, setDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[0]);
  const [focusTag, setFocusTag] = useState(FOCUS_TAGS[0]);
  const [note, setNote] = useState('');

  const [selectedAddOnId, setSelectedAddOnId] = useState<string>('none');
  const [savedCards, setSavedCards] = useState<SavedCard[]>([
    { id: 'c1', bankLabel: 'Kaspi Gold', last4: '4821', holder: 'Жанатқызы Ақерке' },
  ]);
  const [cardBankInput, setCardBankInput] = useState('Visa');
  const [cardNumberInput, setCardNumberInput] = useState('');
  const [cardExpiryInput, setCardExpiryInput] = useState('08/29');
  const [cardError, setCardError] = useState('');
  const [payMethod, setPayMethod] = useState<string>('Kaspi Gold •••• 4821');
  const [promoCode, setPromoCode] = useState('');
  const [currency, setCurrency] = useState<'KZT' | 'USD'>('KZT');
  const [rateKZT, setRateKZT] = useState<number>(525);
  const [receipt, setReceipt] = useState('');
  const [bookings, setBookings] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        if (data?.rates?.KZT) {
          setRateKZT(Number(data.rates.KZT.toFixed(2)));
        }
      })
      .catch(() => {});
  }, []);

  const handlePickFromGallery = () => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setUserAvatarUri(reader.result);
            setUserAvatarBroken(false);
          }
        };
        reader.readAsDataURL(file);
      };
      input.click();
    }
  };

  const selectedDoc = doctorsList.find((d) => d.id === selectedDocId) ?? doctorsList[0];
  const dayList = lang === 'kz' ? DAYS_KZ : DAYS_EN;
  const currentDayLabel = dayList[dayIndex];
  const activeAddOn = ADD_ONS.find((a) => a.id === selectedAddOnId) ?? ADD_ONS[0];
  const hasPromo = promoCode.trim().toUpperCase() === 'AURA10';
  const rawUSD = selectedDoc.feeUSD + activeAddOn.priceUSD;
  const finalUSD = hasPromo ? Number((rawUSD * 0.9).toFixed(2)) : rawUSD;
  const totalKZT = Math.round(finalUSD * rateKZT);
  const priceDisplay = currency === 'KZT' ? `${totalKZT.toLocaleString('ru-RU')} ₸` : `$${finalUSD.toFixed(2)}`;

  const avatarInitials =
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'AD';

  const hasCustomAvatar = userAvatarUri.trim().length > 0 && !userAvatarBroken;

  const payMethodOptions: string[] = [
    ...savedCards.map((c) => `${c.bankLabel} •••• ${c.last4}`),
    ...BASE_PAY_METHODS,
  ];

  const handleRegisterCard = () => {
    const digitsOnly = cardNumberInput.replace(/\D/g, '');
    if (digitsOnly.length < 4) {
      setCardError(t.errCard);
      return;
    }
    const last4 = digitsOnly.slice(-4);
    const label = cardBankInput.trim() || 'Card';
    const newCard: SavedCard = {
      id: `${Date.now()}`,
      bankLabel: label,
      last4,
      holder: fullName.trim() || 'Client',
    };
    setSavedCards((prev) => [newCard, ...prev]);
    setPayMethod(`${label} •••• ${last4}`);
    setCardNumberInput('');
    setCardError('');
  };

  const handleAuthSubmit = () => {
    if (authMode === 'signin') {
      if (!email.trim()) {
        setErrorMsg(t.errLogin);
        return;
      }
    } else if (!fullName.trim() || !email.trim()) {
      setErrorMsg(t.errSignup);
      return;
    }
    setErrorMsg('');
    setPage('home');
  };

  const handleGuestEnter = () => {
    if (!fullName.trim()) {
      setFullName(t.guestDefaultName);
    }
    setErrorMsg('');
    setPage('home');
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleAddReview = (docId: number) => {
    const text = (reviewDrafts[docId] ?? '').trim();
    if (!text) return;
    const formatted = `«${text}» — ${fullName}`;
    setDoctorsList((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              reviewsKz: [formatted, ...doc.reviewsKz],
              reviewsEn: [formatted, ...doc.reviewsEn],
            }
          : doc
      )
    );
    setReviewDrafts((prev) => ({ ...prev, [docId]: '' }));
  };

  const filteredDocs = doctorsList
    .filter((s) => {
      const matchesCat = filterCat === 'all' || s.category === filterCat;
      const specLabel = lang === 'kz' ? s.specialtyKz : s.specialtyEn;
      const matchesQuery =
        !query.trim() ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        specLabel.toLowerCase().includes(query.toLowerCase()) ||
        s.aboutKz.toLowerCase().includes(query.toLowerCase()) ||
        s.aboutEn.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    })
    .sort((a, b) => (sortByRating ? b.rating - a.rating || b.experienceYears - a.experienceYears : a.id - b.id));

  const favoriteDoctors = doctorsList.filter((d) => favoriteIds.includes(d.id));
  const latestBooking = bookings[0];
  const activeAppointmentSummary = latestBooking
    ? `${latestBooking.specialistName} • ${latestBooking.day}, ${latestBooking.slot}`
    : `${selectedDoc.name} • ${currentDayLabel}, ${selectedSlot}`;

  const handleConfirmPayment = () => {
    const specLabel = lang === 'kz' ? selectedDoc.specialtyKz : selectedDoc.specialtyEn;
    const addOnText = activeAddOn.priceUSD > 0 ? ` + ${lang === 'kz' ? activeAddOn.titleKz : activeAddOn.titleEn}` : '';
    const detailFocus = note.trim() ? `${focusTag} (${note.trim()})` : focusTag;
    const newRecord: AppointmentRecord = {
      id: `${Date.now()}`,
      specialistName: `${selectedDoc.name} (${specLabel})${addOnText}`,
      day: currentDayLabel,
      slot: selectedSlot,
      focus: detailFocus,
      method: payMethod,
      totalLabel: priceDisplay,
    };
    setBookings((prev) => [newRecord, ...prev]);
    setReceipt(
      `${fullName} • ${payMethod} • ${selectedDoc.name} [${specLabel}]${addOnText} (${currentDayLabel}, ${selectedSlot}) — ${priceDisplay}`
    );
  };

  const handleRemoveBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveNewPassword = () => {
    if (!newPassword.trim()) return;
    setPassword(newPassword.trim());
    setNewPassword('');
    setPassUpdatedNotice(t.passSavedMsg);
  };

  const renderUserAvatar = (size: number, fontSize: number) => {
    if (hasCustomAvatar) {
      return (
        <Image
          source={{ uri: userAvatarUri }}
          style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#E5E7EB' }}
          onError={() => setUserAvatarBroken(true)}
        />
      );
    }
    return (
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: '#3B5BFF',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize }}>{avatarInitials}</Text>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.scroll, page !== 'login' && styles.scrollWithBottomBar]}>
        <View style={styles.header}>
          <Text style={styles.logo}>AURA DERM</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.langBtn} onPress={() => setLang((prev) => (prev === 'kz' ? 'en' : 'kz'))}>
              <Text style={styles.langBtnText}>{lang === 'kz' ? 'EN' : 'KZ'}</Text>
            </TouchableOpacity>
            {page !== 'login' && (
              <TouchableOpacity style={styles.topProfileBtn} onPress={() => setPage('profile')}>
                {hasCustomAvatar ? renderUserAvatar(34, 12) : <Text style={styles.topProfileIcon}>👤</Text>}
              </TouchableOpacity>
            )}
          </View>
        </View>

        {page === 'login' && (
          <View style={styles.panel}>
            <View style={styles.modeSwitch}>
              <TouchableOpacity
                style={[styles.modeBtn, authMode === 'signin' && styles.modeBtnActive]}
                onPress={() => {
                  setAuthMode('signin');
                  setErrorMsg('');
                }}
              >
                <Text style={[styles.modeText, authMode === 'signin' && styles.modeTextActive]}>{t.signInTab}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modeBtn, authMode === 'signup' && styles.modeBtnActive]}
                onPress={() => {
                  setAuthMode('signup');
                  setErrorMsg('');
                }}
              >
                <Text style={[styles.modeText, authMode === 'signup' && styles.modeTextActive]}>{t.signUpTab}</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.heading}>{authMode === 'signin' ? t.loginTitle : t.signupTitle}</Text>
            <Text style={styles.caption}>{authMode === 'signin' ? t.loginSub : t.signupSub}</Text>

            {authMode === 'signup' && (
              <>
                <Text style={styles.fieldLabel}>{t.nameLabel}</Text>
                <TextInput style={styles.field} value={fullName} onChangeText={setFullName} />

                <Text style={styles.fieldLabel}>{t.phoneLabel}</Text>
                <TextInput style={styles.field} value={phone} onChangeText={setPhone} />
              </>
            )}

            <Text style={styles.fieldLabel}>{t.emailLabel}</Text>
            <TextInput style={styles.field} value={email} onChangeText={setEmail} />

            <Text style={styles.fieldLabel}>{t.passLabel}</Text>
            <TextInput
              style={styles.field}
              value={password}
              onChangeText={setPassword}
              placeholder={t.passPlaceholder}
              secureTextEntry
            />

            {errorMsg !== '' && <Text style={styles.errorText}>{errorMsg}</Text>}

            <TouchableOpacity style={styles.actionBtn} onPress={handleAuthSubmit}>
              <Text style={styles.actionBtnText}>{authMode === 'signin' ? t.enterBtn : t.regBtn}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={handleGuestEnter}>
              <Text style={styles.secondaryBtnText}>{t.guestBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'home' && (
          <View>
            <TouchableOpacity style={styles.clientRecordCard} onPress={() => setPage('profile')}>
              {renderUserAvatar(46, 14)}
              <View style={{ flex: 1 }}>
                <Text style={styles.clientNameText}>{fullName}</Text>
                <Text style={styles.clientRecordSub} numberOfLines={2}>
                  {t.recordPrefix}: {activeAppointmentSummary}
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.homeTitleRow}>
              <Text style={styles.heading}>{t.homeTitle}</Text>
              <TouchableOpacity
                style={[styles.sortChip, sortByRating && styles.sortChipActive]}
                onPress={() => setSortByRating((prev) => !prev)}
              >
                <Text style={[styles.sortChipText, sortByRating && styles.sortChipTextActive]}>{t.sortTopRated}</Text>
              </TouchableOpacity>
            </View>

            <TextInput style={styles.field} value={query} onChangeText={setQuery} placeholder={t.searchPlaceholder} />

            <View style={styles.slotWrap}>
              {(
                [
                  { key: 'all', label: t.catAll },
                  { key: 'dermatology', label: t.catDerm },
                  { key: 'neurology', label: t.catNeuro },
                  { key: 'dentistry', label: t.catDent },
                  { key: 'cardiology', label: t.catCard },
                  { key: 'ophthalmology', label: t.catOphth },
                  { key: 'aesthetic', label: t.catAes },
                ] as const
              ).map((item) => (
                <TouchableOpacity
                  key={item.key}
                  style={[styles.filterChip, filterCat === item.key && styles.filterChipActive]}
                  onPress={() => setFilterCat(item.key)}
                >
                  <Text style={[styles.filterText, filterCat === item.key && styles.filterTextActive]}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {filteredDocs.map((doc) => {
              const active = doc.id === selectedDoc.id;
              const isFavorite = favoriteIds.includes(doc.id);
              const isExpanded = expandedDocId === doc.id;
              const specLabel = lang === 'kz' ? doc.specialtyKz : doc.specialtyEn;
              const aboutLabel = lang === 'kz' ? doc.aboutKz : doc.aboutEn;
              const reviews = lang === 'kz' ? doc.reviewsKz : doc.reviewsEn;
              const docKZT = Math.round(doc.feeUSD * rateKZT).toLocaleString('ru-RU');
              const showPhoto = !brokenAvatars[doc.id];

              return (
                <TouchableOpacity
                  key={doc.id}
                  style={[styles.docCard, active && styles.docCardSelected]}
                  onPress={() => {
                    setSelectedDocId(doc.id);
                    setExpandedDocId(doc.id);
                  }}
                >
                  <View style={styles.docRowTop}>
                    <View style={styles.coatFrame}>
                      {showPhoto ? (
                        <Image
                          source={{ uri: doc.avatarUrl }}
                          style={styles.docPhoto}
                          onError={() => setBrokenAvatars((prev) => ({ ...prev, [doc.id]: true }))}
                        />
                      ) : (
                        <View style={[styles.docAvatarFallback, { backgroundColor: doc.avatarBg }]}>
                          <Text style={styles.docAvatarText}>{doc.initials}</Text>
                        </View>
                      )}
                      <View style={styles.coatTag}>
                        <Text style={styles.coatTagText}>🩺</Text>
                      </View>
                    </View>

                    <View style={{ flex: 1 }}>
                      <View style={styles.cardTop}>
                        <Text style={styles.docTitle}>{doc.name}</Text>
                        <View style={styles.topRightBadges}>
                          <Text style={styles.ratingBadge}>★ {doc.rating.toFixed(1)}</Text>
                          <TouchableOpacity
                            style={[styles.favChip, isFavorite && styles.favChipActive]}
                            onPress={() => toggleFavorite(doc.id)}
                          >
                            <Text style={[styles.favChipText, isFavorite && styles.favChipTextActive]}>
                              {isFavorite ? t.favSaved : t.favAdd}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                      <Text style={styles.metaLine}>
                        {doc.age} {t.ageSuffix} • {specLabel} • {doc.experienceYears} {t.yrsSuffix}
                      </Text>
                    </View>
                  </View>

                  {isExpanded && (
                    <View style={styles.detailBox}>
                      <Text style={styles.aboutText}>{aboutLabel}</Text>
                      <Text style={styles.reviewsHeading}>{t.reviewsHeading}</Text>
                      {reviews.map((rev, idx) => (
                        <Text key={`${doc.id}-rev-${idx}`} style={styles.reviewItem}>
                          {rev}
                        </Text>
                      ))}
                      <View style={styles.reviewRow}>
                        <TextInput
                          style={[styles.field, { flex: 1, marginBottom: 0 }]}
                          value={reviewDrafts[doc.id] ?? ''}
                          onChangeText={(val) => setReviewDrafts((prev) => ({ ...prev, [doc.id]: val }))}
                          placeholder={t.reviewInputPlaceholder}
                        />
                        <TouchableOpacity style={styles.reviewBtn} onPress={() => handleAddReview(doc.id)}>
                          <Text style={styles.reviewBtnText}>{t.addReviewBtn}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}

                  <View style={styles.cardBottom}>
                    <Text style={styles.priceTag}>
                      ${doc.feeUSD} • {docKZT} ₸
                    </Text>
                    <View style={styles.cardActionsRight}>
                      <TouchableOpacity
                        style={styles.infoMiniBtn}
                        onPress={() => setExpandedDocId((prev) => (prev === doc.id ? null : doc.id))}
                      >
                        <Text style={styles.infoMiniText}>{isExpanded ? t.hideDetailsBtn : t.detailsBtn}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.cardActionMini}
                        onPress={() => {
                          setSelectedDocId(doc.id);
                          setPage('booking');
                        }}
                      >
                        <Text style={styles.cardActionMiniText}>{t.bookCardBtn}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity style={styles.actionBtn} onPress={() => setPage('booking')}>
              <Text style={styles.actionBtnText}>{t.toBookingBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'booking' && (
          <View style={styles.panel}>
            <Text style={styles.heading}>{t.bookingTitle}</Text>
            <Text style={styles.docTitle}>
              {selectedDoc.name} • {selectedDoc.age} {t.ageSuffix}
            </Text>
            <Text style={styles.caption}>
              {lang === 'kz' ? selectedDoc.specialtyKz : selectedDoc.specialtyEn} • {selectedDoc.experienceYears}{' '}
              {t.yrsSuffix} • ★ {selectedDoc.rating.toFixed(1)}
            </Text>

            <Text style={styles.fieldLabel}>{t.dayLabel}</Text>
            <View style={styles.slotWrap}>
              {dayList.map((dLabel, idx) => (
                <TouchableOpacity
                  key={dLabel}
                  style={[styles.slotChip, idx === dayIndex && styles.slotChipActive]}
                  onPress={() => setDayIndex(idx)}
                >
                  <Text style={[styles.slotText, idx === dayIndex && styles.slotTextActive]}>{dLabel}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>{t.slotsLabel}</Text>
            <View style={styles.slotWrap}>
              {SLOTS.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotChip, slot === selectedSlot && styles.slotChipActive]}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text style={[styles.slotText, slot === selectedSlot && styles.slotTextActive]}>{slot}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>{t.focusLabel}</Text>
            <View style={styles.slotWrap}>
              {FOCUS_TAGS.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[styles.slotChip, tag === focusTag && styles.slotChipActive]}
                  onPress={() => setFocusTag(tag)}
                >
                  <Text style={[styles.slotText, tag === focusTag && styles.slotTextActive]}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput style={styles.field} value={note} onChangeText={setNote} placeholder={t.notePlaceholder} />

            <TouchableOpacity style={styles.actionBtn} onPress={() => setPage('payment')}>
              <Text style={styles.actionBtnText}>{t.toPaymentBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'payment' && (
          <View style={styles.panel}>
            <Text style={styles.heading}>{t.paymentTitle}</Text>
            <Text style={styles.caption}>
              {selectedDoc.name} • {currentDayLabel}, {selectedSlot} • {focusTag}
            </Text>

            <Text style={styles.fieldLabel}>{t.addonLabel}</Text>
            <View style={styles.slotWrap}>
              {ADD_ONS.map((item) => {
                const label = lang === 'kz' ? item.titleKz : item.titleEn;
                const pricePart = item.priceUSD > 0 ? ` (+$${item.priceUSD})` : '';
                const active = item.id === selectedAddOnId;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.slotChip, active && styles.slotChipActive]}
                    onPress={() => setSelectedAddOnId(item.id)}
                  >
                    <Text style={[styles.slotText, active && styles.slotTextActive]}>
                      {label}
                      {pricePart}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>{t.methodLabel}</Text>
            <View style={styles.slotWrap}>
              {payMethodOptions.map((method) => (
                <TouchableOpacity
                  key={method}
                  style={[styles.slotChip, method === payMethod && styles.slotChipActive]}
                  onPress={() => setPayMethod(method)}
                >
                  <Text style={[styles.slotText, method === payMethod && styles.slotTextActive]}>{method}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.cardBox}>
              <Text style={styles.subHeading}>{t.addCardTitle}</Text>
              <TextInput
                style={styles.field}
                value={cardBankInput}
                onChangeText={setCardBankInput}
                placeholder={t.cardBankPlaceholder}
              />
              <TextInput
                style={styles.field}
                value={cardNumberInput}
                onChangeText={setCardNumberInput}
                placeholder={t.cardNumberPlaceholder}
              />
              <TextInput
                style={styles.field}
                value={cardExpiryInput}
                onChangeText={setCardExpiryInput}
                placeholder={t.cardExpiryPlaceholder}
              />
              {cardError !== '' && <Text style={styles.errorText}>{cardError}</Text>}
              <TouchableOpacity style={styles.secondaryBtn} onPress={handleRegisterCard}>
                <Text style={styles.secondaryBtnText}>{t.addCardBtn}</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>{t.promoLabel}</Text>
            <TextInput style={styles.field} value={promoCode} onChangeText={setPromoCode} placeholder={t.promoPlaceholder} />
            {hasPromo && <Text style={styles.promoNote}>{t.promoApplied}</Text>}

            <View style={styles.currencyRow}>
              <TouchableOpacity
                style={[styles.currencyPill, currency === 'KZT' && styles.currencyPillActive]}
                onPress={() => setCurrency('KZT')}
              >
                <Text style={[styles.currencyLabel, currency === 'KZT' && styles.currencyLabelActive]}>{t.kztBtn}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.currencyPill, currency === 'USD' && styles.currencyPillActive]}
                onPress={() => setCurrency('USD')}
              >
                <Text style={[styles.currencyLabel, currency === 'USD' && styles.currencyLabelActive]}>{t.usdBtn}</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.bigAmount}>{priceDisplay}</Text>
            <Text style={styles.caption}>
              {currency === 'KZT' ? `USD: $${finalUSD.toFixed(2)}` : `KZT: ${totalKZT.toLocaleString('ru-RU')} ₸`}
            </Text>

            <TouchableOpacity style={styles.actionBtn} onPress={handleConfirmPayment}>
              <Text style={styles.actionBtnText}>{t.confirmPayBtn}</Text>
            </TouchableOpacity>

            {receipt !== '' && <Text style={styles.receiptBox}>{receipt}</Text>}
          </View>
        )}

        {page === 'profile' && (
          <View style={styles.panel}>
            <Text style={[styles.heading, { marginBottom: 10 }]}>{t.profileTitle}</Text>

            <View style={styles.profileHeader}>
              {renderUserAvatar(58, 17)}
              <View style={{ flex: 1 }}>
                <Text style={styles.docTitle}>{fullName}</Text>
                <Text style={styles.caption}>{email}</Text>
                <Text style={styles.caption}>
                  {t.profilePhone}: {phone}
                </Text>
              </View>
            </View>

            <View style={styles.galleryBtnRow}>
              <TouchableOpacity style={styles.galleryPickBtn} onPress={handlePickFromGallery}>
                <Text style={styles.galleryPickBtnText}>🖼 {t.pickFromGalleryBtn}</Text>
              </TouchableOpacity>
              {hasCustomAvatar && (
                <TouchableOpacity
                  style={styles.clearAvatarBtn}
                  onPress={() => {
                    setUserAvatarUri('');
                    setUserAvatarBroken(false);
                  }}
                >
                  <Text style={styles.clearAvatarText}>{t.clearAvatarBtn}</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.fieldLabel}>{t.nameLabel}</Text>
            <TextInput style={styles.field} value={fullName} onChangeText={setFullName} />

            <Text style={styles.fieldLabel}>{t.phoneLabel}</Text>
            <TextInput style={styles.field} value={phone} onChangeText={setPhone} />

            <Text style={styles.fieldLabel}>{t.emailLabel}</Text>
            <TextInput style={styles.field} value={email} onChangeText={setEmail} />

            <Text style={styles.fieldLabel}>{t.languageSettingLabel}</Text>
            <View style={styles.currencyRow}>
              <TouchableOpacity
                style={[styles.currencyPill, lang === 'kz' && styles.currencyPillActive]}
                onPress={() => setLang('kz')}
              >
                <Text style={[styles.currencyLabel, lang === 'kz' && styles.currencyLabelActive]}>Қазақша (KZ)</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.currencyPill, lang === 'en' && styles.currencyPillActive]}
                onPress={() => setLang('en')}
              >
                <Text style={[styles.currencyLabel, lang === 'en' && styles.currencyLabelActive]}>English (EN)</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>{t.currencySettingLabel}</Text>
            <View style={styles.currencyRow}>
              <TouchableOpacity
                style={[styles.currencyPill, currency === 'KZT' && styles.currencyPillActive]}
                onPress={() => setCurrency('KZT')}
              >
                <Text style={[styles.currencyLabel, currency === 'KZT' && styles.currencyLabelActive]}>{t.kztBtn}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.currencyPill, currency === 'USD' && styles.currencyPillActive]}
                onPress={() => setCurrency('USD')}
              >
                <Text style={[styles.currencyLabel, currency === 'USD' && styles.currencyLabelActive]}>{t.usdBtn}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardBox}>
              <Text style={styles.subHeading}>{t.notifTitle}</Text>
              <TouchableOpacity style={styles.toggleRow} onPress={() => setReminderEnabled((prev) => !prev)}>
                <Text style={styles.toggleLabel}>{t.notifReminder}</Text>
                <Text style={[styles.togglePill, reminderEnabled && styles.togglePillOn]}>
                  {reminderEnabled ? 'ON' : 'OFF'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.toggleRow} onPress={() => setOffersEnabled((prev) => !prev)}>
                <Text style={styles.toggleLabel}>{t.notifOffers}</Text>
                <Text style={[styles.togglePill, offersEnabled && styles.togglePillOn]}>
                  {offersEnabled ? 'ON' : 'OFF'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardBox}>
              <Text style={styles.subHeading}>{t.passManagerTitle}</Text>
              <TextInput
                style={styles.field}
                value={newPassword}
                onChangeText={(val) => {
                  setNewPassword(val);
                  setPassUpdatedNotice('');
                }}
                placeholder={t.newPassPlaceholder}
                secureTextEntry
              />
              <TouchableOpacity style={styles.secondaryBtn} onPress={handleSaveNewPassword}>
                <Text style={styles.secondaryBtnText}>{t.savePassBtn}</Text>
              </TouchableOpacity>
              {passUpdatedNotice !== '' && <Text style={styles.promoNote}>{passUpdatedNotice}</Text>}
            </View>

            <Text style={[styles.heading, { marginTop: 14 }]}>
              {t.savedCardsHeading} ({savedCards.length})
            </Text>
            {savedCards.length === 0 ? (
              <Text style={styles.caption}>{t.noCards}</Text>
            ) : (
              savedCards.map((c) => (
                <View key={c.id} style={styles.favRowCard}>
                  <Text style={styles.docTitle}>
                    💳 {c.bankLabel} •••• {c.last4}
                  </Text>
                  <Text style={styles.caption}>{c.holder}</Text>
                </View>
              ))
            )}

            <Text style={[styles.heading, { marginTop: 14 }]}>
              {t.favoritesTitle} ({favoriteDoctors.length})
            </Text>
            {favoriteDoctors.length === 0 ? (
              <Text style={styles.caption}>{t.noFavorites}</Text>
            ) : (
              favoriteDoctors.map((fav) => (
                <View key={`fav-${fav.id}`} style={styles.favRowCard}>
                  <Text style={styles.docTitle}>
                    ♥ {fav.name} ({lang === 'kz' ? fav.specialtyKz : fav.specialtyEn}) • ★ {fav.rating.toFixed(1)}
                  </Text>
                  <TouchableOpacity
                    style={styles.cardActionMini}
                    onPress={() => {
                      setSelectedDocId(fav.id);
                      setPage('booking');
                    }}
                  >
                    <Text style={styles.cardActionMiniText}>{t.bookCardBtn}</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}

            <Text style={[styles.heading, { marginTop: 14 }]}>
              {t.historyTitle} ({bookings.length})
            </Text>
            {bookings.length === 0 ? (
              <Text style={styles.caption}>{t.noHistory}</Text>
            ) : (
              bookings.map((item) => (
                <View key={item.id} style={styles.historyCard}>
                  <View style={styles.cardTop}>
                    <Text style={styles.docTitle}>
                      {item.specialistName} • {item.totalLabel}
                    </Text>
                    <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveBooking(item.id)}>
                      <Text style={styles.removeBtnText}>{t.cancelBookingBtn}</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.caption}>
                    {item.method} • {item.day}, {item.slot} — {item.focus}
                  </Text>
                </View>
              ))
            )}

            <TouchableOpacity style={styles.secondaryBtn} onPress={() => setPage('login')}>
              <Text style={styles.secondaryBtnText}>{t.logout}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {page !== 'login' && (
        <View style={styles.bottomBarWrap}>
          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={[styles.bottomTab, page === 'home' && styles.bottomTabActive]}
              onPress={() => setPage('home')}
            >
              <Text style={styles.bottomIcon}>🩺</Text>
              <Text style={[styles.bottomLabel, page === 'home' && styles.bottomLabelActive]}>{t.navHome}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bottomTab, page === 'booking' && styles.bottomTabActive]}
              onPress={() => setPage('booking')}
            >
              <Text style={styles.bottomIcon}>📅</Text>
              <Text style={[styles.bottomLabel, page === 'booking' && styles.bottomLabelActive]}>{t.navBooking}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bottomTab, page === 'payment' && styles.bottomTabActive]}
              onPress={() => setPage('payment')}
            >
              <Text style={styles.bottomIcon}>💳</Text>
              <Text style={[styles.bottomLabel, page === 'payment' && styles.bottomLabelActive]}>{t.navPayment}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bottomTab, page === 'profile' && styles.bottomTabActive]}
              onPress={() => setPage('profile')}
            >
              <Text style={styles.bottomIcon}>👤</Text>
              <Text style={[styles.bottomLabel, page === 'profile' && styles.bottomLabelActive]}>{t.navProfile}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F5FA' },
  scroll: { padding: 18, paddingBottom: 42 },
  scrollWithBottomBar: { paddingBottom: 108 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  logo: { fontSize: 24, fontWeight: '800', color: '#14161F', letterSpacing: 0.6 },
  caption: { fontSize: 12, color: '#5B6275', marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  langBtn: { backgroundColor: '#14161F', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  langBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  topProfileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E4E8F5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  topProfileIcon: { fontSize: 17 },
  panel: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#E2E7F2' },
  modeSwitch: { flexDirection: 'row', backgroundColor: '#F3F5FA', borderRadius: 10, padding: 4, marginBottom: 14 },
  modeBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  modeBtnActive: { backgroundColor: '#FFFFFF' },
  modeText: { fontSize: 12, fontWeight: '600', color: '#5B6275' },
  modeTextActive: { color: '#14161F', fontWeight: '700' },
  heading: { fontSize: 18, fontWeight: '700', color: '#14161F' },
  subHeading: { fontSize: 14, fontWeight: '700', color: '#14161F', marginBottom: 8 },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: '#14161F', marginTop: 8, marginBottom: 4 },
  field: { backgroundColor: '#F3F5FA', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: '#14161F', marginBottom: 8 },
  promoNote: { fontSize: 12, fontWeight: '700', color: '#1B5E20', marginTop: 6, marginBottom: 4 },
  clientRecordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#14161F',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  clientNameText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  clientRecordSub: { fontSize: 12, color: '#C8D0E7', marginTop: 3 },
  homeTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sortChip: { backgroundColor: '#E4E8F5', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  sortChipActive: { backgroundColor: '#14161F' },
  sortChipText: { fontSize: 11, fontWeight: '700', color: '#14161F' },
  sortChipTextActive: { color: '#FFFFFF' },
  slotWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4, marginBottom: 10 },
  filterChip: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#E4E8F5' },
  filterChipActive: { backgroundColor: '#3B5BFF' },
  filterText: { fontSize: 12, fontWeight: '700', color: '#14161F' },
  filterTextActive: { color: '#FFFFFF' },
  docCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: '#E2E7F2' },
  docCardSelected: { borderColor: '#3B5BFF', backgroundColor: '#F7F9FF' },
  docRowTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  coatFrame: {
    width: 58,
    height: 58,
    borderRadius: 29,
    padding: 2,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#DBEAFE',
    position: 'relative',
  },
  docPhoto: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#E5E7EB' },
  docAvatarFallback: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docAvatarText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  coatTag: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coatTagText: { fontSize: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  topRightBadges: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  docTitle: { fontSize: 15, fontWeight: '700', color: '#14161F' },
  ratingBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B45309',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  favChip: { backgroundColor: '#EEF1F8', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  favChipActive: { backgroundColor: '#FCE7F3' },
  favChipText: { fontSize: 11, fontWeight: '700', color: '#374151' },
  favChipTextActive: { color: '#BE185D' },
  metaLine: { fontSize: 12, fontWeight: '600', color: '#374151', marginTop: 3 },
  detailBox: {
    backgroundColor: '#F3F5FA',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  aboutText: { fontSize: 12, color: '#1F2937', lineHeight: 17 },
  reviewsHeading: { fontSize: 12, fontWeight: '700', color: '#14161F', marginTop: 10, marginBottom: 4 },
  reviewItem: { fontSize: 12, color: '#374151', marginBottom: 4 },
  reviewRow: { flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 6 },
  reviewBtn: { backgroundColor: '#14161F', paddingHorizontal: 10, paddingVertical: 10, borderRadius: 10 },
  reviewBtnText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  priceTag: { fontSize: 13, fontWeight: '700', color: '#3B5BFF' },
  cardActionsRight: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  infoMiniBtn: { backgroundColor: '#EBF0FF', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8 },
  infoMiniText: { color: '#2B44FF', fontSize: 11, fontWeight: '700' },
  cardActionMini: { backgroundColor: '#14161F', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  cardActionMiniText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  slotChip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#EEF1F8' },
  slotChipActive: { backgroundColor: '#14161F' },
  slotText: { fontSize: 12, fontWeight: '600', color: '#14161F' },
  slotTextActive: { color: '#FFFFFF' },
  cardBox: { backgroundColor: '#F3F5FA', borderRadius: 12, padding: 12, marginTop: 10, marginBottom: 6 },
  currencyRow: { flexDirection: 'row', gap: 8, marginTop: 4, marginBottom: 6 },
  currencyPill: { flex: 1, paddingVertical: 9, borderRadius: 10, backgroundColor: '#E4E8F5', alignItems: 'center' },
  currencyPillActive: { backgroundColor: '#14161F' },
  currencyLabel: { fontSize: 12, fontWeight: '700', color: '#14161F' },
  currencyLabelActive: { color: '#FFFFFF' },
  bigAmount: { fontSize: 28, fontWeight: '800', color: '#14161F', marginTop: 8 },
  actionBtn: { backgroundColor: '#14161F', paddingVertical: 13, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  actionBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryBtn: { backgroundColor: '#EEF1F8', paddingVertical: 11, borderRadius: 12, alignItems: 'center', marginTop: 6 },
  secondaryBtnText: { color: '#14161F', fontWeight: '700', fontSize: 13 },
  errorText: { color: '#C62828', fontSize: 12, fontWeight: '600', marginTop: 4 },
  receiptBox: { marginTop: 12, backgroundColor: '#E8F5E9', color: '#1B5E20', padding: 12, borderRadius: 10, fontSize: 13, fontWeight: '600' },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  galleryBtnRow: { flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 },
  galleryPickBtn: { backgroundColor: '#3B5BFF', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  galleryPickBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  clearAvatarBtn: { backgroundColor: '#EEF1F8', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 10 },
  clearAvatarText: { fontSize: 12, fontWeight: '700', color: '#14161F' },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  toggleLabel: { fontSize: 13, fontWeight: '600', color: '#1F2937' },
  togglePill: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4B5563',
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  togglePillOn: {
    backgroundColor: '#2B44FF',
    color: '#FFFFFF',
  },
  favRowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3F5FA',
    borderRadius: 12,
    padding: 10,
    marginTop: 8,
    gap: 8,
  },
  historyCard: { backgroundColor: '#F3F5FA', borderRadius: 12, padding: 12, marginTop: 8, borderWidth: 1, borderColor: '#E2E7F2' },
  removeBtn: { backgroundColor: '#FEE2E2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  removeBtnText: { color: '#B91C1C', fontSize: 11, fontWeight: '700' },
  bottomBarWrap: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: '#2B44FF',
    borderRadius: 22,
    paddingVertical: 8,
    paddingHorizontal: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomTab: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTabActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  bottomIcon: { fontSize: 15 },
  bottomLabel: { fontSize: 10, fontWeight: '700', color: '#E0E7FF', marginTop: 2 },
  bottomLabelActive: { color: '#FFFFFF', fontWeight: '800' },
});