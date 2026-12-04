import React, { useEffect, useState } from 'react';
import { Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type SpecialtyKey =
  | 'all'
  | 'dermatology'
  | 'neurology'
  | 'dentistry'
  | 'cardiology'
  | 'ophthalmology'
  | 'aesthetic'
  | 'general';

type CurrencyCode = 'KZT' | 'USD';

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

interface SavedPatientProfile {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  avatarUri: string;
  currency: CurrencyCode;
  reminderEnabled: boolean;
  offersEnabled: boolean;
  savedCards: SavedCard[];
  favoriteIds: number[];
  bookings: AppointmentRecord[];
}

const SPECIALISTS: Specialist[] = [
  {
    id: 1,
    initials: 'CV',
    avatarBg: '#0284C7',
    avatarUrl: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Clara Vance',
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
    avatarBg: '#0D9488',
    avatarUrl: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Arman Serikov',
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
    avatarBg: '#4F46E5',
    avatarUrl: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Dana Kairat',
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
    avatarBg: '#E11D48',
    avatarUrl: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Marat Kozlov',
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
    name: 'Elena Rostova',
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
    name: 'Julian Mercer',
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
  {
    id: 7,
    initials: 'TN',
    avatarBg: '#4338CA',
    avatarUrl: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Timur Nurlan',
    age: 37,
    specialtyKz: 'Стоматолог-хирург',
    specialtyEn: 'Dental Surgeon',
    category: 'dentistry',
    experienceYears: 10,
    rating: 4.9,
    aboutKz: 'Ақыл тістерді алу, имплантацияға дайындық және қызыл иекті сауықтыру.',
    aboutEn: 'Wisdom tooth extractions, implant preparation, and gum health care.',
    reviewsKz: ['«Бәрін сабырмен түсіндіріп, тез әрі жеңіл өтті» — Аружан', '«Өте жауапты дәрігер» — Ерлан'],
    reviewsEn: ['"Calmly explained everything, quick and smooth visit" — Aruzhan', '"Very responsible specialist" — Yerlan'],
    feeUSD: 100,
  },
  {
    id: 8,
    initials: 'AO',
    avatarBg: '#DB2777',
    avatarUrl: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Amina Omarova',
    age: 33,
    specialtyKz: 'Дерматолог',
    specialtyEn: 'Dermatologist',
    category: 'dermatology',
    experienceYears: 6,
    rating: 4.8,
    aboutKz: 'Жасөспірім және ересек терідегі бөртпелер, розацеа және күнделікті күтімді іріктеу.',
    aboutEn: 'Teen and adult breakouts, rosacea management, and tailored daily skincare.',
    reviewsKz: ['«Тері күтімін артық банкісіз қарапайым етіп берді» — Зарина', '«Нақты әрі жылы қабылдады» — Әмір'],
    reviewsEn: ['"Kept skincare simple and effective" — Zarina', '"Clear and warm consultation" — Amir'],
    feeUSD: 90,
  },
  {
    id: 9,
    initials: 'RB',
    avatarBg: '#059669',
    avatarUrl: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=240',
    name: 'Rustam Bekov',
    age: 43,
    specialtyKz: 'Терапевт',
    specialtyEn: 'General Physician',
    category: 'general',
    experienceYears: 14,
    rating: 4.9,
    aboutKz: 'Жалпы хал-жағдайды бағалау, анализдерді талдау және қай бейінді маманға баруды анықтау.',
    aboutEn: 'General health checkups, lab result review, and specialist referral guidance.',
    reviewsKz: ['«Қандай анализ тапсыру керегін нақты айтты» — Индира', '«Тәжірибелі әрі мұқият терапевт» — Бауыржан'],
    reviewsEn: ['"Told me exactly which lab tests mattered" — Indira', '"Experienced and thorough physician" — Bauyrzhan'],
    feeUSD: 80,
  },
];

const ADD_ONS: AddOnItem[] = [
  { id: 'none', titleKz: 'Қосымша жинақсыз', titleEn: 'No Add-on', priceUSD: 0 },
  { id: 'spf', titleKz: 'SPF Protection Kit', titleEn: 'SPF Protection Kit', priceUSD: 15 },
  { id: 'serum', titleKz: 'Barrier Recovery Serum', titleEn: 'Barrier Recovery Serum', priceUSD: 20 },
];

const BASE_PAY_METHODS = ['Kaspi Pay', 'Apple Pay'] as const;

const buildCalendarDates = (daysCount = 30) => {
  const monthsKz = ['қаң.', 'ақп.', 'нау.', 'сәу.', 'мам.', 'мау.', 'шіл.', 'там.', 'қыр.', 'қаз.', 'қар.', 'жел.'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const weekKz = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'];
  const weekEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const base = new Date(2026, 11, 4);

  return Array.from({ length: daysCount }, (_, idx) => {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + idx);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const todayTagKz = idx === 0 ? ' • Бүгін' : '';
    const todayTagEn = idx === 0 ? ' • Today' : '';
    return {
      iso: `${yyyy}-${mm}-${dd}`,
      dayNum: String(d.getDate()),
      labelKz: `${d.getDate()} ${monthsKz[d.getMonth()]} (${weekKz[d.getDay()]})${todayTagKz}`,
      labelEn: `${monthsEn[d.getMonth()]} ${d.getDate()} (${weekEn[d.getDay()]})${todayTagEn}`,
    };
  });
};

const CALENDAR_DATES = buildCalendarDates(30);
const SLOTS = ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM'];
const FOCUS_TAGS = ['Алғашқы кеңес', 'Толық тексеріс', 'Емдеу жоспары'];

const STORAGE_PROFILES_KEY = 'aura_derm_profiles_v5';
const STORAGE_LAST_EMAIL_KEY = 'aura_derm_last_email_v5';

const DEFAULT_CARDS: SavedCard[] = [
  { id: 'c1', bankLabel: 'Kaspi Gold', last4: '4821', holder: 'Жанатқызы Ақерке' },
];

const COPY = {
  kz: {
    logout: 'Шығу',
    navHome: 'Дәрігер',
    navBooking: 'Күнтізбе',
    navPayment: 'Карта',
    navProfile: 'Профиль',
    signInTab: 'Кіру',
    signUpTab: 'Тіркелу',
    loginTitle: 'Клиникаға кіру',
    signupTitle: 'Жаңа пациентті тіркеу',
    loginSub: 'Әр аккаунттың деректері, картасы және жазбалары бөлек сақталады',
    signupSub: 'Жаңа ат пен email енгізсеңіз — жаңа жеке аккаунт ашылады',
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
    activeAccountLabel: 'Белсенді аккаунт',
    searchPlaceholder: 'Маманды іздеу...',
    sortTopRated: 'Үздік рейтинг ★',
    catAll: 'Барлығы',
    catDerm: 'Дерматолог',
    catNeuro: 'Невропатолог',
    catDent: 'Стоматолог',
    catCard: 'Кардиолог',
    catOphth: 'Офтальмолог',
    catAes: 'Эстетика',
    catGen: 'Терапевт',
    ageSuffix: 'жас',
    yrsSuffix: 'жыл стаж',
    reviewsHeading: 'Пациенттер пікірлері',
    reviewInputPlaceholder: 'Маман туралы пікір жазыңыз...',
    addReviewBtn: 'Пікір қалдыру',
    favAdd: '♡ Таңдаулы',
    favSaved: '♥ Таңдаулыда',
    bookCardBtn: 'Жазылу →',
    toBookingBtn: 'Уақыт таңдауға өту →',
    fxCardTitle: 'Валюта бағамы (API)',
    fxRefreshBtn: 'Жаңарту',
    fxApiPrefix: 'Бағам көзі',
    fxCalcLabel: 'USD калькулятор (доллар сомасын енгізіңіз)',
    fxCalcPlaceholder: 'Мысалы: 100',
    bookingTitle: 'Қабылдау уақыты',
    calendarCloseBtn: 'Күнтізбені жабу',
    calendarOpenBtn: 'Күнтізбені ашу',
    calendarLabel: 'Күнтізбеден күнді таңдаңыз',
    slotsLabel: 'Бос сағаттар',
    selectedDoctorLabel: 'Жазылатын маман',
    focusLabel: 'Қабылдау мақсаты',
    notePlaceholder: 'Симптом немесе ескертпе (міндетті емес)...',
    toPaymentBtn: 'Төлем бетіне өту →',
    paymentTitle: 'Төлем & Валюта',
    addonLabel: 'Қосымша күтім / жинақ',
    methodLabel: 'Төлем тәсілі (тіркелген картамен бірден төлеуге болады)',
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
    currencySettingLabel: 'Валюта таңдау',
    confirmPayBtn: 'Төлемді растау және сақтау',
    profileTitle: 'Профиль',
    pickFromGalleryBtn: 'Галереядан фото таңдау',
    clearAvatarBtn: 'Өшіру',
    notifTitle: 'Хабарландырулар',
    notifReminder: 'Қабылдау ескертпесі',
    notifOffers: 'Жеңілдіктер мен акциялар',
    passManagerTitle: 'Құпия сөзді өзгерту',
    newPassPlaceholder: 'Жаңа құпия сөз',
    savePassBtn: 'Құпия сөзді сақтау',
    passSavedMsg: 'Құпия сөз жаңартылды және сақталды.',
    profilePhone: 'Телефон',
    favoritesTitle: 'Таңдаулы мамандар',
    noFavorites: 'Әзірге таңдаулы маман қосылмаған.',
    historyTitle: 'Расталған жазбалар',
    cancelBookingBtn: 'Өшіру',
    noHistory: 'Әзірге сақталған жазба жоқ. Төлем бетінде растаңыз.',
    errLogin: 'Email өрісін толтырыңыз.',
    errSignup: 'Аты-жөніңіз бен email өрісін толтырыңыз.',
    errCard: 'Карта нөмірін енгізіңіз.',
  },
  en: {
    logout: 'Sign Out',
    navHome: 'Specialist',
    navBooking: 'Calendar',
    navPayment: 'Card',
    navProfile: 'Profile',
    signInTab: 'Sign In',
    signUpTab: 'Sign Up',
    loginTitle: 'Sign In',
    signupTitle: 'Create Patient Profile',
    loginSub: 'Each email keeps its own saved profile, photo, cards, and bookings',
    signupSub: 'Enter a new name and email to start a separate account',
    nameLabel: 'Full Name',
    phoneLabel: 'Phone Number',
    emailLabel: 'Email Address',
    passLabel: 'Password',
    passPlaceholder: 'Enter password',
    enterBtn: 'Sign In → Specialists',
    regBtn: 'Register → Specialists',
    guestBtn: 'Quick Guest Access',
    guestDefaultName: 'Guest',
    recordPrefix: 'Your appointment',
    activeAccountLabel: 'Active Account',
    searchPlaceholder: 'Search specialist...',
    sortTopRated: 'Top Rated ★',
    catAll: 'All',
    catDerm: 'Dermatologist',
    catNeuro: 'Neurologist',
    catDent: 'Dentist',
    catCard: 'Cardiologist',
    catOphth: 'Ophthalmologist',
    catAes: 'Aesthetic',
    catGen: 'General',
    ageSuffix: 'y/o',
    yrsSuffix: 'yrs exp',
    reviewsHeading: 'Patient Reviews',
    reviewInputPlaceholder: 'Write a review for this specialist...',
    addReviewBtn: 'Post Review',
    favAdd: '♡ Favorite',
    favSaved: '♥ Saved',
    bookCardBtn: 'Book →',
    toBookingBtn: 'Choose Time →',
    fxCardTitle: 'Live FX Rate (API)',
    fxRefreshBtn: 'Refresh',
    fxApiPrefix: 'Source',
    fxCalcLabel: 'USD Calculator (enter USD amount)',
    fxCalcPlaceholder: 'e.g. 100',
    bookingTitle: 'Appointment Time',
    calendarCloseBtn: 'Hide Calendar',
    calendarOpenBtn: 'Open Calendar',
    calendarLabel: 'Pick Date in Calendar',
    slotsLabel: 'Available Slots',
    selectedDoctorLabel: 'Selected Specialist',
    focusLabel: 'Visit Goal',
    notePlaceholder: 'Symptoms or note (optional)...',
    toPaymentBtn: 'Go to Payment →',
    paymentTitle: 'Payment & Currency',
    addonLabel: 'Care Add-on',
    methodLabel: 'Payment Method (pay directly with saved card)',
    addCardTitle: 'Register New Card',
    cardBankPlaceholder: 'Bank / Card label (e.g. Kaspi Gold, Visa)',
    cardNumberPlaceholder: 'Card number (e.g. 4400 1234 5678 4821)',
    cardExpiryPlaceholder: 'Expiry (MM/YY)',
    addCardBtn: 'Save Card',
    savedCardsHeading: 'Registered Cards',
    noCards: 'No cards registered yet.',
    promoLabel: 'Promo code (e.g. AURA10 for 10% off)',
    promoPlaceholder: 'AURA10',
    promoApplied: '10% discount applied (AURA10)',
    currencySettingLabel: 'Currency Selection',
    confirmPayBtn: 'Confirm & Save Booking',
    profileTitle: 'Profile',
    pickFromGalleryBtn: 'Choose Photo from Gallery',
    clearAvatarBtn: 'Remove',
    notifTitle: 'Notifications',
    notifReminder: 'Appointment Reminders',
    notifOffers: 'Special Offers & Discounts',
    passManagerTitle: 'Password Manager',
    newPassPlaceholder: 'New password',
    savePassBtn: 'Update Password',
    passSavedMsg: 'Password updated and saved.',
    profilePhone: 'Phone',
    favoritesTitle: 'Favorite Specialists',
    noFavorites: 'No favorite specialists added yet.',
    historyTitle: 'Confirmed Bookings',
    cancelBookingBtn: 'Remove',
    noHistory: 'No confirmed bookings yet. Confirm one on the Payment tab.',
    errLogin: 'Please enter your email address.',
    errSignup: 'Please fill in your full name and email.',
    errCard: 'Please enter a card number.',
  },
} as const;

const CURRENCY_OPTIONS: { code: CurrencyCode; labelKz: string; labelEn: string }[] = [
  { code: 'KZT', labelKz: 'Теңге (₸)', labelEn: 'KZT (₸)' },
  { code: 'USD', labelKz: 'Доллар ($)', labelEn: 'USD ($)' },
];

function AuraDermLogo({ size = 28 }: { size?: number }) {
  const petalSize = Math.round(size * 0.44);
  const offset = Math.round(size * 0.22);
  const angles = [0, 60, 120, 180, 240, 300];

  return (
    <View
      style={[
        styles.logoWrap,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.3),
        },
      ]}
    >
      {angles.map((deg) => (
        <View
          key={deg}
          style={[
            styles.logoPetal,
            {
              width: petalSize,
              height: petalSize,
              borderRadius: Math.round(petalSize * 0.55),
              borderColor: deg % 120 === 0 ? '#0F172A' : '#0284C7',
              transform: [{ rotate: `${deg}deg` }, { translateY: -offset }],
            },
          ]}
        />
      ))}
      <View
        style={[
          styles.logoCenterDot,
          {
            width: Math.max(5, Math.round(size * 0.2)),
            height: Math.max(5, Math.round(size * 0.2)),
            borderRadius: Math.round(size * 0.1),
          },
        ]}
      />
    </View>
  );
}

function DoctorNavGlyph({ active }: { active: boolean }) {
  const color = active ? '#FFFFFF' : '#334155';
  return (
    <View style={styles.glyphBox}>
      <View style={[styles.glyphStethArc, { borderColor: color }]} />
      <View style={[styles.glyphStethStem, { backgroundColor: color }]} />
      <View style={[styles.glyphStethDot, { backgroundColor: color }]} />
    </View>
  );
}

function CalendarNavGlyph({ active }: { active: boolean }) {
  const color = active ? '#FFFFFF' : '#334155';
  return (
    <View style={[styles.glyphCalBox, { borderColor: color }]}>
      <View style={[styles.glyphCalTop, { backgroundColor: color }]} />
      <View style={styles.glyphCalGrid}>
        <View style={[styles.glyphCalDot, { backgroundColor: color }]} />
        <View style={[styles.glyphCalDot, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

function CardNavGlyph({ active }: { active: boolean }) {
  const color = active ? '#FFFFFF' : '#334155';
  return (
    <View style={[styles.glyphCardBox, { borderColor: color }]}>
      <View style={[styles.glyphCardStripe, { backgroundColor: color }]} />
      <View style={[styles.glyphCardChip, { backgroundColor: color }]} />
    </View>
  );
}

const readStoredProfiles = (): Record<string, SavedPatientProfile> => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {}
  }
  return {};
};

const writeStoredProfiles = (map: Record<string, SavedPatientProfile>) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(map));
    } catch {}
  }
};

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
  const [expandedDocId, setExpandedDocId] = useState<number | null>(null);
  const [selectedDocId, setSelectedDocId] = useState<number>(SPECIALISTS[0].id);

  const [calendarOpen, setCalendarOpen] = useState<boolean>(true);
  const [dateIndex, setDateIndex] = useState<number>(0);
  const [selectedSlot, setSelectedSlot] = useState<string>(SLOTS[0]);
  const [focusTag, setFocusTag] = useState<string>(FOCUS_TAGS[0]);
  const [note, setNote] = useState<string>('');

  const [fxLoading, setFxLoading] = useState<boolean>(false);
  const [fxSourceLabel, setFxSourceLabel] = useState<string>('Frankfurter + FX API');
  const [fxUpdatedAt, setFxUpdatedAt] = useState<string>('16:15');
  const [calcUsdInput, setCalcUsdInput] = useState<string>('100');

  const [selectedAddOnId, setSelectedAddOnId] = useState<string>('none');
  const [savedCards, setSavedCards] = useState<SavedCard[]>(DEFAULT_CARDS);
  const [cardBankInput, setCardBankInput] = useState('Kaspi Gold');
  const [cardNumberInput, setCardNumberInput] = useState('');
  const [cardExpiryInput, setCardExpiryInput] = useState('08/29');
  const [cardError, setCardError] = useState('');
  const [payMethod, setPayMethod] = useState<string>('Kaspi Gold •••• 4821');
  const [promoCode, setPromoCode] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('KZT');
  const [kztPerUsd, setKztPerUsd] = useState<number>(525);
  const [receipt, setReceipt] = useState('');
  const [bookings, setBookings] = useState<AppointmentRecord[]>([]);

  const applyProfileToState = (profile: SavedPatientProfile) => {
    setFullName(profile.fullName || 'Пациент');
    setPhone(profile.phone || '');
    setEmail(profile.email);
    setPassword(profile.password || '');
    setUserAvatarUri(profile.avatarUri || '');
    setUserAvatarBroken(false);
    setCurrency(profile.currency === 'USD' ? 'USD' : 'KZT');
    setReminderEnabled(typeof profile.reminderEnabled === 'boolean' ? profile.reminderEnabled : true);
    setOffersEnabled(typeof profile.offersEnabled === 'boolean' ? profile.offersEnabled : false);

    const cards = Array.isArray(profile.savedCards) ? profile.savedCards : DEFAULT_CARDS;
    setSavedCards(cards);
    if (cards.length > 0) {
      setPayMethod(`${cards[0].bankLabel} •••• ${cards[0].last4}`);
    } else {
      setPayMethod(BASE_PAY_METHODS[0]);
    }

    setFavoriteIds(Array.isArray(profile.favoriteIds) ? profile.favoriteIds : []);
    setBookings(Array.isArray(profile.bookings) ? profile.bookings : []);
    setReceipt('');
    setPassUpdatedNotice('');
  };

  const persistCurrentProfile = (overrides?: Partial<SavedPatientProfile>) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;
    const currentMap = readStoredProfiles();
    const record: SavedPatientProfile = {
      fullName: fullName.trim() || 'Пациент',
      phone: phone.trim(),
      email: email.trim(),
      password,
      avatarUri: userAvatarUri,
      currency,
      reminderEnabled,
      offersEnabled,
      savedCards,
      favoriteIds,
      bookings,
      ...overrides,
    };
    currentMap[cleanEmail] = record;
    writeStoredProfiles(currentMap);
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(STORAGE_LAST_EMAIL_KEY, cleanEmail);
      } catch {}
    }
  };

  const refreshLiveRates = () => {
    setFxLoading(true);
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        if (data?.rates?.KZT) {
          setKztPerUsd(Number(Number(data.rates.KZT).toFixed(2)));
          setFxSourceLabel('Open Exchange API');
        } else {
          setFxSourceLabel('Cached FX Rate');
        }
      })
      .catch(() => {
        setFxSourceLabel('Cached FX Rate');
      })
      .finally(() => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        setFxUpdatedAt(`${hh}:${mm}:${ss}`);
        setFxLoading(false);
      });
  };

  useEffect(() => {
    const map = readStoredProfiles();
    if (!map['akerke@auraderm.kz']) {
      map['akerke@auraderm.kz'] = {
        fullName: 'Жанатқызы Ақерке',
        phone: '+7 777 000 00 00',
        email: 'akerke@auraderm.kz',
        password: '',
        avatarUri: '',
        currency: 'KZT',
        reminderEnabled: true,
        offersEnabled: false,
        savedCards: DEFAULT_CARDS,
        favoriteIds: [1, 2],
        bookings: [],
      };
      writeStoredProfiles(map);
    }

    let initialEmail = 'akerke@auraderm.kz';
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      try {
        const storedLast = window.localStorage.getItem(STORAGE_LAST_EMAIL_KEY);
        if (storedLast && map[storedLast]) initialEmail = storedLast;
      } catch {}
    }

    if (map[initialEmail]) {
      applyProfileToState(map[initialEmail]);
    }

    refreshLiveRates();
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
            persistCurrentProfile({ avatarUri: reader.result });
          }
        };
        reader.readAsDataURL(file);
      };
      input.click();
    }
  };

  const formatFromUSD = (usdAmount: number, code: CurrencyCode): string => {
    if (code === 'KZT') {
      return `${Math.round(usdAmount * kztPerUsd).toLocaleString('ru-RU')} ₸`;
    }
    return `$${usdAmount.toFixed(2)}`;
  };

  const selectedDoc = doctorsList.find((d) => d.id === selectedDocId) ?? doctorsList[0];
  const currentDateItem = CALENDAR_DATES[dateIndex] ?? CALENDAR_DATES[0];
  const currentDayLabel = lang === 'kz' ? currentDateItem.labelKz : currentDateItem.labelEn;
  const activeAddOn = ADD_ONS.find((a) => a.id === selectedAddOnId) ?? ADD_ONS[0];
  const hasPromo = promoCode.trim().toUpperCase() === 'AURA10';
  const rawUSD = selectedDoc.feeUSD + activeAddOn.priceUSD;
  const finalUSD = hasPromo ? Number((rawUSD * 0.9).toFixed(2)) : rawUSD;
  const priceDisplay = formatFromUSD(finalUSD, currency);

  const parsedCalcUsd = Math.max(0, Number(calcUsdInput.replace(',', '.')) || 0);
  const calcKztText = `${Math.round(parsedCalcUsd * kztPerUsd).toLocaleString('ru-RU')} ₸`;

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
    const holderName = fullName.trim() || 'Patient';
    const newCard: SavedCard = {
      id: `${Date.now()}`,
      bankLabel: label,
      last4,
      holder: holderName,
    };
    const nextCards = [newCard, ...savedCards];
    setSavedCards(nextCards);
    setPayMethod(`${label} •••• ${last4}`);
    setCardNumberInput('');
    setCardError('');
    persistCurrentProfile({ savedCards: nextCards });
  };

  const handleAuthSubmit = () => {
    const cleanEmail = email.trim().toLowerCase();
    if (authMode === 'signin') {
      if (!cleanEmail) {
        setErrorMsg(t.errLogin);
        return;
      }
      const map = readStoredProfiles();
      const existing = map[cleanEmail];
      if (existing) {
        applyProfileToState(existing);
      } else {
        const freshProfile: SavedPatientProfile = {
          fullName: fullName.trim() || 'Пациент',
          phone: phone.trim(),
          email: email.trim(),
          password,
          avatarUri: '',
          currency,
          reminderEnabled,
          offersEnabled,
          savedCards: [],
          favoriteIds: [],
          bookings: [],
        };
        applyProfileToState(freshProfile);
        map[cleanEmail] = freshProfile;
        writeStoredProfiles(map);
      }
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        try {
          window.localStorage.setItem(STORAGE_LAST_EMAIL_KEY, cleanEmail);
        } catch {}
      }
      setErrorMsg('');
      setPage('home');
      return;
    }

    if (!fullName.trim() || !cleanEmail) {
      setErrorMsg(t.errSignup);
      return;
    }
    const map = readStoredProfiles();
    const existing = map[cleanEmail];
    const nextProfile: SavedPatientProfile = existing
      ? {
          ...existing,
          fullName: fullName.trim(),
          phone: phone.trim() || existing.phone,
          email: email.trim(),
          password: password || existing.password,
          avatarUri: userAvatarUri || existing.avatarUri,
        }
      : {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          password,
          avatarUri: userAvatarUri,
          currency,
          reminderEnabled,
          offersEnabled,
          savedCards: [],
          favoriteIds: [],
          bookings: [],
        };
    applyProfileToState(nextProfile);
    map[cleanEmail] = nextProfile;
    writeStoredProfiles(map);
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(STORAGE_LAST_EMAIL_KEY, cleanEmail);
      } catch {}
    }
    setErrorMsg('');
    setPage('home');
  };

  const handleGuestAccess = () => {
    setFullName(t.guestDefaultName);
    setPhone('');
    setEmail('guest@auraderm.kz');
    setUserAvatarUri('');
    setSavedCards([]);
    setFavoriteIds([]);
    setBookings([]);
    setPayMethod(BASE_PAY_METHODS[0]);
    setErrorMsg('');
    setPage('home');
  };

  const handleSignOut = () => {
    persistCurrentProfile();
    setAuthMode('signin');
    setFullName('');
    setPhone('');
    setEmail('');
    setPassword('');
    setUserAvatarUri('');
    setSavedCards([]);
    setFavoriteIds([]);
    setBookings([]);
    setPage('login');
  };

  const toggleFavoriteDoctor = (docId: number) => {
    const nextFavs = favoriteIds.includes(docId)
      ? favoriteIds.filter((id) => id !== docId)
      : [...favoriteIds, docId];
    setFavoriteIds(nextFavs);
    persistCurrentProfile({ favoriteIds: nextFavs });
  };

  const handleAddReview = (docId: number) => {
    const text = (reviewDrafts[docId] || '').trim();
    if (!text) return;
    const author = fullName.trim() || t.guestDefaultName;
    setDoctorsList((prev) =>
      prev.map((doc) => {
        if (doc.id !== docId) return doc;
        return {
          ...doc,
          reviewsKz: [...doc.reviewsKz, `«${text}» — ${author}`],
          reviewsEn: [...doc.reviewsEn, `"${text}" — ${author}`],
        };
      })
    );
    setReviewDrafts((prev) => ({ ...prev, [docId]: '' }));
  };

  const handleConfirmBooking = () => {
    const newRecord: AppointmentRecord = {
      id: `${Date.now()}`,
      specialistName: `${selectedDoc.name} (${lang === 'kz' ? selectedDoc.specialtyKz : selectedDoc.specialtyEn})`,
      day: currentDayLabel,
      slot: selectedSlot,
      focus: note.trim() ? `${focusTag} — ${note.trim()}` : focusTag,
      method: payMethod,
      totalLabel: priceDisplay,
    };
    const nextBookings = [newRecord, ...bookings];
    setBookings(nextBookings);
    persistCurrentProfile({ bookings: nextBookings, currency });
    setReceipt(`${t.recordPrefix}: ${selectedDoc.name} • ${currentDayLabel}, ${selectedSlot} • ${payMethod} • ${priceDisplay}`);
  };

  const handleRemoveBooking = (recordId: string) => {
    const nextBookings = bookings.filter((item) => item.id !== recordId);
    setBookings(nextBookings);
    persistCurrentProfile({ bookings: nextBookings });
  };

  const handleSavePassword = () => {
    if (!newPassword.trim()) return;
    const updated = newPassword.trim();
    setPassword(updated);
    setNewPassword('');
    setPassUpdatedNotice(t.passSavedMsg);
    persistCurrentProfile({ password: updated });
  };

  const filteredDoctors = doctorsList
    .filter((doc) => {
      const matchesCat = filterCat === 'all' || doc.category === filterCat;
      const q = query.trim().toLowerCase();
      const specLabel = (lang === 'kz' ? doc.specialtyKz : doc.specialtyEn).toLowerCase();
      const matchesQuery = !q || doc.name.toLowerCase().includes(q) || specLabel.includes(q);
      return matchesCat && matchesQuery;
    })
    .sort((a, b) => (sortByRating ? b.rating - a.rating : a.id - b.id));

  const favoriteDoctors = doctorsList.filter((d) => favoriteIds.includes(d.id));

  const categories: { key: SpecialtyKey; label: string }[] = [
    { key: 'all', label: t.catAll },
    { key: 'dermatology', label: t.catDerm },
    { key: 'neurology', label: t.catNeuro },
    { key: 'dentistry', label: t.catDent },
    { key: 'cardiology', label: t.catCard },
    { key: 'ophthalmology', label: t.catOphth },
    { key: 'aesthetic', label: t.catAes },
    { key: 'general', label: t.catGen },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.brandRow}
          onPress={() => setPage(page === 'login' ? 'login' : 'home')}
          activeOpacity={0.85}
        >
          <AuraDermLogo size={30} />
          <Text style={styles.brand}>AURA DERM</Text>
        </TouchableOpacity>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.langBtn} onPress={() => setLang(lang === 'kz' ? 'en' : 'kz')}>
            <Text style={styles.langText}>{lang === 'kz' ? 'EN' : 'KZ'}</Text>
          </TouchableOpacity>
          {page !== 'login' && (
            <TouchableOpacity style={styles.logoutBtn} onPress={handleSignOut}>
              <Text style={styles.logoutText}>{t.logout}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          page !== 'login' && styles.containerWithBottomNav,
        ]}
      >
        {page === 'login' && (
          <View style={styles.card}>
            <View style={styles.authTabs}>
              <TouchableOpacity
                style={[styles.authTab, authMode === 'signin' && styles.authTabActive]}
                onPress={() => {
                  setAuthMode('signin');
                  setErrorMsg('');
                }}
              >
                <Text style={[styles.authTabText, authMode === 'signin' && styles.authTabTextActive]}>
                  {t.signInTab}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.authTab, authMode === 'signup' && styles.authTabActive]}
                onPress={() => {
                  setAuthMode('signup');
                  setErrorMsg('');
                }}
              >
                <Text style={[styles.authTabText, authMode === 'signup' && styles.authTabTextActive]}>
                  {t.signUpTab}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>{authMode === 'signin' ? t.loginTitle : t.signupTitle}</Text>
            <Text style={styles.subtitle}>{authMode === 'signin' ? t.loginSub : t.signupSub}</Text>

            {authMode === 'signup' && (
              <>
                <Text style={styles.label}>{t.nameLabel}</Text>
                <TextInput
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder={t.nameLabel}
                />

                <Text style={styles.label}>{t.phoneLabel}</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+7 777 000 00 00"
                />
              </>
            )}

            <Text style={styles.label}>{t.emailLabel}</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="name@example.com"
              autoCapitalize="none"
            />

            <Text style={styles.label}>{t.passLabel}</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder={t.passPlaceholder}
              secureTextEntry
            />

            {!!errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

            <TouchableOpacity style={styles.primaryBtn} onPress={handleAuthSubmit}>
              <Text style={styles.primaryBtnText}>{authMode === 'signin' ? t.enterBtn : t.regBtn}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={handleGuestAccess}>
              <Text style={styles.secondaryBtnText}>{t.guestBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'home' && (
          <View style={styles.sectionGap}>
            <TouchableOpacity style={styles.heroBanner} onPress={() => setPage('profile')} activeOpacity={0.9}>
              <Text style={styles.heroEyebrow}>{t.activeAccountLabel}</Text>
              <Text style={styles.title}>{fullName || t.guestDefaultName}</Text>
              <Text style={styles.heroSub}>
                {email} • 1 USD = {kztPerUsd} ₸
              </Text>
            </TouchableOpacity>

            <TextInput
              style={styles.input}
              value={query}
              onChangeText={setQuery}
              placeholder={t.searchPlaceholder}
            />

            <View style={styles.filterRow}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
                <View style={styles.chipsRow}>
                  {categories.map((cat) => {
                    const active = filterCat === cat.key;
                    return (
                      <TouchableOpacity
                        key={cat.key}
                        style={[styles.chip, active && styles.chipActive]}
                        onPress={() => setFilterCat(cat.key)}
                      >
                        <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat.label}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </ScrollView>

              <TouchableOpacity
                style={[styles.sortBtn, sortByRating && styles.sortBtnActive]}
                onPress={() => setSortByRating((prev) => !prev)}
              >
                <Text style={[styles.sortBtnText, sortByRating && styles.sortBtnTextActive]}>
                  {t.sortTopRated}
                </Text>
              </TouchableOpacity>
            </View>

            {filteredDoctors.map((doc) => {
              const isSelected = doc.id === selectedDocId;
              const isExpanded = doc.id === expandedDocId;
              const isFav = favoriteIds.includes(doc.id);
              const specLabel = lang === 'kz' ? doc.specialtyKz : doc.specialtyEn;
              const aboutLabel = lang === 'kz' ? doc.aboutKz : doc.aboutEn;
              const reviewsLabel = lang === 'kz' ? doc.reviewsKz : doc.reviewsEn;
              const showPhoto = Boolean(doc.avatarUrl) && !brokenAvatars[doc.id];

              return (
                <TouchableOpacity
                  key={doc.id}
                  activeOpacity={0.92}
                  onPress={() => {
                    setSelectedDocId(doc.id);
                    setExpandedDocId(isExpanded ? null : doc.id);
                  }}
                  style={[styles.docCard, isSelected && styles.docCardSelected]}
                >
                  <View style={styles.docHeader}>
                    {showPhoto ? (
                      <Image
                        source={{ uri: doc.avatarUrl }}
                        style={styles.docAvatarPhoto}
                        onError={() => setBrokenAvatars((prev) => ({ ...prev, [doc.id]: true }))}
                      />
                    ) : (
                      <View style={[styles.docAvatarFallback, { backgroundColor: doc.avatarBg }]}>
                        <Text style={styles.docAvatarInitials}>{doc.initials}</Text>
                      </View>
                    )}

                    <View style={styles.docInfo}>
                      <Text style={styles.docName}>{doc.name}</Text>
                      <Text style={styles.docMeta}>
                        {specLabel} • {doc.age} {t.ageSuffix} • {doc.experienceYears} {t.yrsSuffix}
                      </Text>
                    </View>

                    <Text style={styles.ratingBadge}>★ {doc.rating.toFixed(1)}</Text>
                  </View>

                  <View style={styles.docActionsRow}>
                    <TouchableOpacity
                      style={[styles.miniBtn, isFav && styles.miniBtnFav]}
                      onPress={() => toggleFavoriteDoctor(doc.id)}
                    >
                      <Text style={[styles.miniBtnText, isFav && styles.miniBtnFavText]}>
                        {isFav ? t.favSaved : t.favAdd}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.miniBookBtn}
                      onPress={() => {
                        setSelectedDocId(doc.id);
                        setPage('booking');
                      }}
                    >
                      <Text style={styles.miniBookBtnText}>{t.bookCardBtn}</Text>
                    </TouchableOpacity>
                  </View>

                  {isExpanded && (
                    <View style={styles.docDetailsBox}>
                      <Text style={styles.docAboutText}>{aboutLabel}</Text>
                      <Text style={styles.reviewsTitle}>{t.reviewsHeading}</Text>
                      {reviewsLabel.map((rev, i) => (
                        <Text key={i} style={styles.reviewItem}>
                          {rev}
                        </Text>
                      ))}

                      <View style={styles.reviewInputRow}>
                        <TextInput
                          style={styles.reviewInput}
                          value={reviewDrafts[doc.id] || ''}
                          onChangeText={(val) => setReviewDrafts((prev) => ({ ...prev, [doc.id]: val }))}
                          placeholder={t.reviewInputPlaceholder}
                        />
                        <TouchableOpacity style={styles.reviewSubmitBtn} onPress={() => handleAddReview(doc.id)}>
                          <Text style={styles.reviewSubmitText}>{t.addReviewBtn}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            <View style={styles.fxCard}>
              <View style={styles.apiHeaderRow}>
                <Text style={styles.apiTitle}>{t.fxCardTitle}</Text>
                <TouchableOpacity style={styles.apiBtn} onPress={refreshLiveRates}>
                  <Text style={styles.apiBtnText}>{fxLoading ? '...' : t.fxRefreshBtn}</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.fxRateMain}>1 USD = {kztPerUsd} ₸</Text>
              <Text style={styles.mutedText}>
                {t.fxApiPrefix}: {fxSourceLabel} • {fxUpdatedAt}
              </Text>

              <Text style={styles.label}>{t.fxCalcLabel}</Text>
              <TextInput
                style={styles.input}
                value={calcUsdInput}
                onChangeText={setCalcUsdInput}
                placeholder={t.fxCalcPlaceholder}
                keyboardType="numeric"
              />
              <Text style={styles.calcResultText}>
                {parsedCalcUsd} USD = {calcKztText}
              </Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={() => setPage('booking')}>
              <Text style={styles.primaryBtnText}>{t.toBookingBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'booking' && (
          <View style={styles.sectionGap}>
            <View style={styles.bookingTopRow}>
              <Text style={styles.title}>{t.bookingTitle}</Text>
              <TouchableOpacity style={styles.calendarToggleBtn} onPress={() => setCalendarOpen((prev) => !prev)}>
                <Text style={styles.calendarToggleText}>
                  {calendarOpen ? t.calendarCloseBtn : t.calendarOpenBtn}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.selectedDocBanner}>
              <Text style={styles.bannerLabel}>{t.selectedDoctorLabel}</Text>
              <Text style={styles.bannerValue}>
                {selectedDoc.name} • {lang === 'kz' ? selectedDoc.specialtyKz : selectedDoc.specialtyEn}
              </Text>
              <Text style={styles.bannerSub}>
                {selectedDoc.age} {t.ageSuffix} • {selectedDoc.experienceYears} {t.yrsSuffix} • ★{' '}
                {selectedDoc.rating.toFixed(1)}
              </Text>
            </View>

            {calendarOpen && (
              <View style={styles.card}>
                <Text style={styles.label}>{t.calendarLabel}</Text>
                <Text style={styles.calendarMonthCaption}>2026 • {currentDayLabel}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
                  <View style={styles.calendarRow}>
                    {CALENDAR_DATES.map((item, idx) => {
                      const active = idx === dateIndex;
                      return (
                        <TouchableOpacity
                          key={item.iso}
                          style={[styles.calendarDayCard, active && styles.calendarDayCardActive]}
                          onPress={() => setDateIndex(idx)}
                        >
                          <Text style={[styles.calendarDayNum, active && styles.calendarDayNumActive]}>
                            {item.dayNum}
                          </Text>
                          <Text style={[styles.calendarDaySub, active && styles.calendarDaySubActive]}>
                            {lang === 'kz' ? item.labelKz : item.labelEn}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </ScrollView>
              </View>
            )}

            <View style={styles.card}>
              <Text style={styles.label}>{t.slotsLabel}</Text>
              <View style={styles.wrapRow}>
                {SLOTS.map((slot) => {
                  const active = slot === selectedSlot;
                  return (
                    <TouchableOpacity
                      key={slot}
                      style={[styles.slotBtn, active && styles.slotBtnActive]}
                      onPress={() => setSelectedSlot(slot)}
                    >
                      <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.label}>{t.focusLabel}</Text>
              <View style={styles.wrapRow}>
                {FOCUS_TAGS.map((tag) => {
                  const active = tag === focusTag;
                  return (
                    <TouchableOpacity
                      key={tag}
                      style={[styles.chip, active && styles.chipActive]}
                      onPress={() => setFocusTag(tag)}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>{tag}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TextInput
                style={styles.input}
                value={note}
                onChangeText={setNote}
                placeholder={t.notePlaceholder}
              />
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={() => setPage('payment')}>
              <Text style={styles.primaryBtnText}>{t.toPaymentBtn}</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'payment' && (
          <View style={styles.sectionGap}>
            <Text style={styles.title}>{t.paymentTitle}</Text>

            <View style={styles.card}>
              <Text style={styles.label}>{t.addonLabel}</Text>
              {ADD_ONS.map((item) => {
                const active = item.id === selectedAddOnId;
                const addonTitle = lang === 'kz' ? item.titleKz : item.titleEn;
                const addonPriceLabel = item.priceUSD === 0 ? '+0' : `+${formatFromUSD(item.priceUSD, currency)}`;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.addonRow, active && styles.addonRowActive]}
                    onPress={() => setSelectedAddOnId(item.id)}
                  >
                    <Text style={[styles.addonText, active && styles.addonTextActive]}>{addonTitle}</Text>
                    <Text style={[styles.addonPrice, active && styles.addonTextActive]}>{addonPriceLabel}</Text>
                  </TouchableOpacity>
                );
              })}

              <Text style={styles.label}>{t.methodLabel}</Text>
              <View style={styles.wrapRow}>
                {payMethodOptions.map((method) => {
                  const active = method === payMethod;
                  return (
                    <TouchableOpacity
                      key={method}
                      style={[styles.chip, active && styles.chipActive]}
                      onPress={() => setPayMethod(method)}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>{method}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.sectionSubTitle}>{t.addCardTitle}</Text>
              <TextInput
                style={styles.input}
                value={cardBankInput}
                onChangeText={setCardBankInput}
                placeholder={t.cardBankPlaceholder}
              />
              <TextInput
                style={styles.input}
                value={cardNumberInput}
                onChangeText={setCardNumberInput}
                placeholder={t.cardNumberPlaceholder}
                keyboardType="numeric"
              />
              <TextInput
                style={styles.input}
                value={cardExpiryInput}
                onChangeText={setCardExpiryInput}
                placeholder={t.cardExpiryPlaceholder}
              />
              {!!cardError && <Text style={styles.errorText}>{cardError}</Text>}
              <TouchableOpacity style={styles.secondaryBtn} onPress={handleRegisterCard}>
                <Text style={styles.secondaryBtnText}>{t.addCardBtn}</Text>
              </TouchableOpacity>

              <Text style={styles.sectionSubTitle}>
                {t.savedCardsHeading} ({savedCards.length})
              </Text>
              {savedCards.length === 0 ? (
                <Text style={styles.mutedText}>{t.noCards}</Text>
              ) : (
                savedCards.map((c) => {
                  const label = `${c.bankLabel} •••• ${c.last4}`;
                  const isChosen = payMethod === label;
                  return (
                    <TouchableOpacity
                      key={c.id}
                      style={[styles.savedCardItem, isChosen && styles.savedCardItemActive]}
                      onPress={() => setPayMethod(label)}
                    >
                      <Text style={styles.savedCardTitle}>💳 {label}</Text>
                      <Text style={styles.savedCardHolder}>{c.holder}</Text>
                    </TouchableOpacity>
                  );
                })
              )}

              <Text style={styles.label}>{t.promoLabel}</Text>
              <TextInput
                style={styles.input}
                value={promoCode}
                onChangeText={setPromoCode}
                placeholder={t.promoPlaceholder}
                autoCapitalize="characters"
              />
              {hasPromo && <Text style={styles.promoOk}>{t.promoApplied}</Text>}

              <Text style={styles.label}>{t.currencySettingLabel}</Text>
              <View style={styles.wrapRow}>
                {CURRENCY_OPTIONS.map((opt) => {
                  const active = currency === opt.code;
                  const optLabel = lang === 'kz' ? opt.labelKz : opt.labelEn;
                  return (
                    <TouchableOpacity
                      key={opt.code}
                      style={[styles.chip, active && styles.chipActive]}
                      onPress={() => {
                        setCurrency(opt.code);
                        persistCurrentProfile({ currency: opt.code });
                      }}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>{optLabel}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.totalText}>{priceDisplay}</Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={handleConfirmBooking}>
              <Text style={styles.primaryBtnText}>{t.confirmPayBtn}</Text>
            </TouchableOpacity>

            {!!receipt && (
              <View style={styles.receiptBox}>
                <Text style={styles.receiptText}>{receipt}</Text>
              </View>
            )}
          </View>
        )}

        {page === 'profile' && (
          <View style={styles.sectionGap}>
            <Text style={styles.title}>{t.profileTitle}</Text>

            <View style={styles.profileHeaderCard}>
              <View style={styles.profileTop}>
                {hasCustomAvatar ? (
                  <Image
                    source={{ uri: userAvatarUri }}
                    style={styles.profileAvatarPhoto}
                    onError={() => setUserAvatarBroken(true)}
                  />
                ) : (
                  <View style={styles.profileAvatar}>
                    <Text style={styles.profileAvatarText}>{avatarInitials}</Text>
                  </View>
                )}
                <View style={styles.profileInfoCol}>
                  <Text style={styles.profileNameHighlight}>{fullName || t.guestDefaultName}</Text>
                  <Text style={styles.profileEmailHighlight}>{email}</Text>
                  {!!phone && (
                    <Text style={styles.profilePhoneHighlight}>
                      {t.profilePhone}: {phone}
                    </Text>
                  )}
                </View>
              </View>

              <View style={styles.avatarBtnRow}>
                <TouchableOpacity style={styles.secondaryBtnFlex} onPress={handlePickFromGallery}>
                  <Text style={styles.secondaryBtnText}>{t.pickFromGalleryBtn}</Text>
                </TouchableOpacity>
                {!!userAvatarUri && (
                  <TouchableOpacity
                    style={styles.clearAvatarBtn}
                    onPress={() => {
                      setUserAvatarUri('');
                      setUserAvatarBroken(false);
                      persistCurrentProfile({ avatarUri: '' });
                    }}
                  >
                    <Text style={styles.clearAvatarText}>{t.clearAvatarBtn}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionSubTitle}>{t.notifTitle}</Text>
              <TouchableOpacity
                style={styles.toggleRow}
                onPress={() => {
                  const next = !reminderEnabled;
                  setReminderEnabled(next);
                  persistCurrentProfile({ reminderEnabled: next });
                }}
              >
                <Text style={styles.toggleLabel}>{t.notifReminder}</Text>
                <Text style={[styles.toggleBadge, reminderEnabled && styles.toggleBadgeOn]}>
                  {reminderEnabled ? 'ON' : 'OFF'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.toggleRow}
                onPress={() => {
                  const next = !offersEnabled;
                  setOffersEnabled(next);
                  persistCurrentProfile({ offersEnabled: next });
                }}
              >
                <Text style={styles.toggleLabel}>{t.notifOffers}</Text>
                <Text style={[styles.toggleBadge, offersEnabled && styles.toggleBadgeOn]}>
                  {offersEnabled ? 'ON' : 'OFF'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionSubTitle}>{t.passManagerTitle}</Text>
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder={t.newPassPlaceholder}
                secureTextEntry
              />
              {!!passUpdatedNotice && <Text style={styles.promoOk}>{passUpdatedNotice}</Text>}
              <TouchableOpacity style={styles.secondaryBtn} onPress={handleSavePassword}>
                <Text style={styles.secondaryBtnText}>{t.savePassBtn}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionSubTitle}>
                {t.savedCardsHeading} ({savedCards.length})
              </Text>
              {savedCards.length === 0 ? (
                <Text style={styles.mutedText}>{t.noCards}</Text>
              ) : (
                savedCards.map((c) => (
                  <View key={c.id} style={styles.savedCardItem}>
                    <Text style={styles.savedCardTitle}>
                      💳 {c.bankLabel} •••• {c.last4}
                    </Text>
                    <Text style={styles.savedCardHolder}>{c.holder}</Text>
                  </View>
                ))
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionSubTitle}>
                {t.favoritesTitle} ({favoriteDoctors.length})
              </Text>
              {favoriteDoctors.length === 0 ? (
                <Text style={styles.mutedText}>{t.noFavorites}</Text>
              ) : (
                favoriteDoctors.map((doc) => (
                  <View key={doc.id} style={styles.favItemRow}>
                    <Text style={styles.favItemText}>
                      ♥ {doc.name} ({lang === 'kz' ? doc.specialtyKz : doc.specialtyEn}) • ★ {doc.rating.toFixed(1)}
                    </Text>
                    <TouchableOpacity
                      style={styles.miniBookBtn}
                      onPress={() => {
                        setSelectedDocId(doc.id);
                        setPage('booking');
                      }}
                    >
                      <Text style={styles.miniBookBtnText}>{t.bookCardBtn}</Text>
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionSubTitle}>
                {t.historyTitle} ({bookings.length})
              </Text>
              {bookings.length === 0 ? (
                <Text style={styles.mutedText}>{t.noHistory}</Text>
              ) : (
                bookings.map((item) => (
                  <View key={item.id} style={styles.historyItem}>
                    <View style={styles.historyHeaderRow}>
                      <Text style={styles.historyTitleText}>
                        {item.specialistName} • {item.totalLabel}
                      </Text>
                      <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveBooking(item.id)}>
                        <Text style={styles.removeBtnText}>{t.cancelBookingBtn}</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.mutedText}>
                      {item.method} • {item.day}, {item.slot} — {item.focus}
                    </Text>
                  </View>
                ))
              )}
            </View>

            <TouchableOpacity style={styles.logoutFullBtn} onPress={handleSignOut}>
              <Text style={styles.logoutFullText}>{t.logout}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {page !== 'login' && (
        <View style={styles.bottomNavBar}>
          {(
            [
              { key: 'home', label: t.navHome },
              { key: 'booking', label: t.navBooking },
              { key: 'payment', label: t.navPayment },
              { key: 'profile', label: t.navProfile },
            ] as const
          ).map((item) => {
            const active = page === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.bottomNavPill, active && styles.bottomNavPillActive]}
                onPress={() => setPage(item.key)}
              >
                {item.key === 'home' && <DoctorNavGlyph active={active} />}
                {item.key === 'booking' && <CalendarNavGlyph active={active} />}
                {item.key === 'payment' && <CardNavGlyph active={active} />}
                {item.key === 'profile' &&
                  (hasCustomAvatar ? (
                    <Image
                      source={{ uri: userAvatarUri }}
                      style={styles.navProfileAvatar}
                      onError={() => setUserAvatarBroken(true)}
                    />
                  ) : (
                    <View style={[styles.navProfileInitials, active && styles.navProfileInitialsActive]}>
                      <Text style={[styles.navProfileInitialsText, active && styles.navProfileInitialsTextActive]}>
                        {avatarInitials}
                      </Text>
                    </View>
                  ))}
                <Text style={[styles.bottomNavText, active && styles.bottomNavTextActive]}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#EEF2F7' },
  topBar: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brand: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.6 },
  logoWrap: {
    backgroundColor: '#E0F2FE',
    borderWidth: 1,
    borderColor: '#7DD3FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  logoPetal: {
    position: 'absolute',
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  logoCenterDot: {
    backgroundColor: '#0F172A',
  },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  langBtn: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  langText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  logoutBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  logoutText: { color: '#B91C1C', fontSize: 12, fontWeight: '700' },
  bottomNavBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
    flexDirection: 'row',
    gap: 6,
  },
  bottomNavPill: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 11,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  bottomNavPillActive: { backgroundColor: '#0F172A' },
  bottomNavText: { fontSize: 11, fontWeight: '700', color: '#334155' },
  bottomNavTextActive: { color: '#FFFFFF' },
  glyphBox: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  glyphStethArc: {
    width: 12,
    height: 8,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  glyphStethStem: { width: 2, height: 5 },
  glyphStethDot: { width: 5, height: 5, borderRadius: 3 },
  glyphCalBox: {
    width: 18,
    height: 16,
    borderWidth: 1.5,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  glyphCalTop: { height: 4, width: '100%' },
  glyphCalGrid: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 2 },
  glyphCalDot: { width: 3, height: 3, borderRadius: 2 },
  glyphCardBox: {
    width: 20,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 3,
    justifyContent: 'center',
    paddingHorizontal: 2,
    gap: 2,
  },
  glyphCardStripe: { height: 2, width: '100%' },
  glyphCardChip: { width: 5, height: 3, borderRadius: 1 },
  navProfileAvatar: { width: 20, height: 20, borderRadius: 10 },
  navProfileInitials: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navProfileInitialsActive: { backgroundColor: '#0284C7' },
  navProfileInitialsText: { fontSize: 9, fontWeight: '800', color: '#0F172A' },
  navProfileInitialsTextActive: { color: '#FFFFFF' },
  container: { padding: 16, paddingBottom: 32 },
  containerWithBottomNav: { paddingBottom: 92 },
  sectionGap: { gap: 12 },
  heroBanner: {
    backgroundColor: '#E0F2FE',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    gap: 4,
  },
  heroEyebrow: { fontSize: 11, fontWeight: '800', color: '#0369A1', letterSpacing: 0.7 },
  heroSub: { fontSize: 12, fontWeight: '700', color: '#0F172A' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  profileHeaderCard: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    gap: 12,
  },
  authTabs: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 10, padding: 3, gap: 4 },
  authTab: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  authTabActive: { backgroundColor: '#FFFFFF' },
  authTabText: { fontSize: 13, fontWeight: '700', color: '#64748B' },
  authTabTextActive: { color: '#0F172A' },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  subtitle: { fontSize: 13, color: '#64748B' },
  label: { fontSize: 13, fontWeight: '700', color: '#1E293B', marginTop: 2 },
  sectionSubTitle: { fontSize: 14, fontWeight: '800', color: '#0F172A', marginTop: 4 },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  errorText: { color: '#DC2626', fontSize: 12, fontWeight: '600' },
  primaryBtn: {
    backgroundColor: '#0F172A',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  secondaryBtnFlex: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  secondaryBtnText: { color: '#0F172A', fontSize: 13, fontWeight: '700' },
  filterRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chipsScroll: { flex: 1 },
  chipsRow: { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipActive: { backgroundColor: '#0284C7', borderColor: '#0284C7' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  chipTextActive: { color: '#FFFFFF' },
  sortBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  sortBtnActive: { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' },
  sortBtnText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  sortBtnTextActive: { color: '#92400E' },
  docCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  docCardSelected: { borderColor: '#0284C7', borderWidth: 1.5 },
  docHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  docAvatarPhoto: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#E2E8F0' },
  docAvatarFallback: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docAvatarInitials: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  docInfo: { flex: 1 },
  docName: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  docMeta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  ratingBadge: {
    backgroundColor: '#FFFBEB',
    color: '#B45309',
    fontWeight: '800',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  docActionsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  miniBtn: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: 'center',
  },
  miniBtnFav: { backgroundColor: '#FEF2F2', borderColor: '#FECACA' },
  miniBtnText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  miniBtnFavText: { color: '#DC2626' },
  miniBookBtn: {
    backgroundColor: '#0284C7',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 9,
    alignItems: 'center',
  },
  miniBookBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  docDetailsBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  docAboutText: { fontSize: 13, color: '#1E293B', lineHeight: 18 },
  reviewsTitle: { fontSize: 12, fontWeight: '800', color: '#0F172A', marginTop: 4 },
  reviewItem: { fontSize: 12, color: '#475569' },
  reviewInputRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  reviewInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 12,
    color: '#0F172A',
  },
  reviewSubmitBtn: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  reviewSubmitText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  fxCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    gap: 6,
  },
  apiHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  apiTitle: { fontSize: 13, fontWeight: '800', color: '#0F172A' },
  apiBtn: { backgroundColor: '#E0F2FE', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  apiBtnText: { color: '#0369A1', fontSize: 12, fontWeight: '700' },
  fxRateMain: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  calcResultText: { fontSize: 13, fontWeight: '800', color: '#0284C7', marginTop: 2 },
  bookingTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  calendarToggleBtn: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
  },
  calendarToggleText: { color: '#0369A1', fontSize: 12, fontWeight: '700' },
  calendarMonthCaption: { fontSize: 12, fontWeight: '700', color: '#475569' },
  calendarRow: { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  calendarDayCard: {
    width: 96,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  calendarDayCardActive: { backgroundColor: '#0284C7', borderColor: '#0284C7' },
  calendarDayNum: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  calendarDayNumActive: { color: '#FFFFFF' },
  calendarDaySub: { fontSize: 11, color: '#475569', marginTop: 2, textAlign: 'center' },
  calendarDaySubActive: { color: '#E0F2FE' },
  selectedDocBanner: {
    backgroundColor: '#E0F2FE',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  bannerLabel: { fontSize: 11, fontWeight: '700', color: '#0369A1' },
  bannerValue: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginTop: 2 },
  bannerSub: { fontSize: 12, color: '#334155', marginTop: 2 },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotBtn: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
  },
  slotBtnActive: { backgroundColor: '#0F172A' },
  slotText: { fontSize: 13, fontWeight: '700', color: '#334155' },
  slotTextActive: { color: '#FFFFFF' },
  addonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 11,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  addonRowActive: { backgroundColor: '#0F172A', borderColor: '#0F172A' },
  addonText: { fontSize: 13, fontWeight: '700', color: '#1E293B' },
  addonPrice: { fontSize: 13, fontWeight: '800', color: '#0F172A' },
  addonTextActive: { color: '#FFFFFF' },
  savedCardItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  savedCardItemActive: { borderColor: '#0284C7', backgroundColor: '#E0F2FE' },
  savedCardTitle: { fontSize: 13, fontWeight: '800', color: '#0F172A' },
  savedCardHolder: { fontSize: 12, color: '#475569' },
  promoOk: { color: '#15803D', fontSize: 12, fontWeight: '700' },
  totalText: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginTop: 4 },
  receiptBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    padding: 12,
  },
  receiptText: { color: '#065F46', fontSize: 13, fontWeight: '700' },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  profileAvatarPhoto: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#1E293B' },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  profileInfoCol: { flex: 1, gap: 2 },
  profileNameHighlight: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  profileEmailHighlight: { fontSize: 12, color: '#BAE6FD' },
  profilePhoneHighlight: { fontSize: 12, color: '#E2E8F0' },
  avatarBtnRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  clearAvatarBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderRadius: 12,
  },
  clearAvatarText: { color: '#B91C1C', fontSize: 12, fontWeight: '700' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  toggleLabel: { fontSize: 13, fontWeight: '700', color: '#1E293B' },
  toggleBadge: {
    backgroundColor: '#E2E8F0',
    color: '#334155',
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  toggleBadgeOn: { backgroundColor: '#DCFCE7', color: '#166534' },
  favItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    gap: 8,
  },
  favItemText: { flex: 1, fontSize: 13, fontWeight: '700', color: '#1E293B' },
  historyItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 4,
  },
  historyHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  historyTitleText: { flex: 1, fontSize: 13, fontWeight: '800', color: '#0F172A' },
  removeBtn: { backgroundColor: '#FEE2E2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  removeBtnText: { color: '#B91C1C', fontSize: 11, fontWeight: '700' },
  mutedText: { fontSize: 12, color: '#64748B' },
  logoutFullBtn: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutFullText: { color: '#B91C1C', fontSize: 14, fontWeight: '800' },
});