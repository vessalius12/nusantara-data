// Nusantara Data — verified figures about Indonesia.
// Every figure below was checked against the cited official source in
// November 2026. Figures carry their source and year so a reader can
// check them. Nothing here is invented: where a number was not verified
// it is not shown.
export const DATA = {
  meta: {
    country: 'Indonesia',
    updated: 'November 2026',
    note: 'Angka-angka di situs ini berasal dari publikasi resmi Badan Pusat Statistik (BPS), Bank Indonesia, Kementerian Kesehatan, dan Kementerian Keuangan. Setiap angka mencantumkan sumber dan tahunnya.',
  },

  // ---- Dashboard key figures ----
  kpi: [
    { label: 'Penduduk', en: 'Population', value: '284,67 jt', sub: 'SUPAS 2025 · tumbuh 1,08%/thn', route: '#/population' },
    { label: 'PDB 2025', en: 'GDP 2025', value: 'Rp23.821 T', sub: 'tumbuh 5,11% · BPS', route: '#/economy' },
    { label: 'PDB per kapita', en: 'GDP per capita', value: 'US$5.083', sub: '2025 · BPS', route: '#/economy' },
    { label: 'Inflasi', en: 'Inflation', value: '2,86%', sub: 'yoy Okt 2025 · BPS', route: '#/prices' },
    { label: 'Pengangguran', en: 'Unemployment', value: '4,74%', sub: 'Nov 2025 · BPS', route: '#/employment' },
    { label: 'Kemiskinan', en: 'Poverty', value: '8,25%', sub: 'Sep 2025 · BPS', route: '#/poverty' },
    { label: 'IPM', en: 'Human Development Index', value: '76,59', sub: '2026 · BPS', route: '#/regions' },
    { label: 'Ekspor 2024', en: 'Exports 2024', value: 'US$264,7 M', sub: 'surplus US$31,0 M · BPS', route: '#/trade' },
  ],

  latest: [
    { date: '5 Nov 2026', text: 'IPM Indonesia 2026 mencapai 76,59, naik 0,69 poin dari 75,90 pada 2025.', source: 'BPS, Berita Resmi Statistik No. 114/11/Th. XXIX' },
    { date: 'Mei 2026', text: 'SUPAS 2025: penduduk 284,67 juta jiwa; 55,65% tinggal di Pulau Jawa; laju tumbuh 1,08% per tahun.', source: 'BPS, Hasil SUPAS 2025' },
    { date: '5 Feb 2026', text: 'Ekonomi 2025 tumbuh 5,11%; PDB Rp23.821,1 triliun; PDB per kapita Rp83,7 juta (US$5.083,4).', source: 'BPS' },
    { date: 'Nov 2025', text: 'Tingkat pengangguran terbuka 4,74% (7,35 juta orang); penduduk bekerja 147,91 juta orang.', source: 'BPS, Sakernas' },
    { date: 'Sep 2025', text: 'Kemiskinan 8,25% (23,36 juta orang), turun dari 8,47% pada Maret 2025; gini 0,363.', source: 'BPS, Susenas' },
    { date: 'Okt 2025', text: 'Inflasi 2,86% yoy; inflasi inti 2,36% yoy; harga bergejolak 6,59% yoy.', source: 'BPS & Bank Indonesia' },
  ],

  // ---- Population ----
  population: {
    total: { value: '284,67 juta', year: '2025', source: 'BPS, SUPAS 2025' },
    growth: { value: '1,08% per tahun', year: '2020–2025', source: 'BPS, SUPAS 2025' },
    javaShare: { value: '55,65%', year: '2025', source: 'BPS, SUPAS 2025' },
    dependency: { value: '45,05', year: '2025', source: 'BPS, SUPAS 2025' },
    workingAge: { value: '69,03%', year: '2025', source: 'Kemendagri, Data Kependudukan Bersih 2025' },
    trend: [
      { year: '2010', value: 237.64 }, { year: '2015', value: 255.18 },
      { year: '2020', value: 270.20 }, { year: '2024', value: 281.60 },
      { year: '2025', value: 284.67 },
    ],
    trendNote: 'Juta jiwa. 2010 & 2020: Sensus Penduduk; 2024: proyeksi pertengahan tahun; 2025: SUPAS. Sumber: BPS.',
    provinces: [
      { name: 'Jawa Barat', pop: 50.35, share: 17.88 },
      { name: 'Jawa Timur', pop: 41.81, share: 14.85 },
      { name: 'Jawa Tengah', pop: 37.89, share: 13.46 },
      { name: 'Sumatera Utara', pop: 15.59, share: 5.54 },
      { name: 'Banten', pop: 12.43, share: 4.41 },
      { name: 'DKI Jakarta', pop: 10.68, share: 3.79 },
      { name: 'Sulawesi Selatan', pop: 9.46, share: 3.36 },
      { name: 'Lampung', pop: 9.42, share: 3.34 },
      { name: 'Sumatera Selatan', pop: 8.84, share: 3.14 },
      { name: 'Riau', pop: 6.73, share: 2.39 },
    ],
    provincesNote: 'Juta jiwa, pertengahan 2024. Sumber: BPS, Statistical Yearbook of Indonesia 2024. Provinsi paling sedikit penduduknya: Kalimantan Utara, 0,74 juta jiwa.',
    density: { jakarta: '16.165 jiwa/km²', national: '149 jiwa/km²', jabar: '1.359 jiwa/km²' },
  },

  // ---- Economy ----
  economy: {
    growth2025: { value: '5,11%', year: '2025 (c-to-c)', source: 'BPS' },
    gdp2025: { value: 'Rp23.821,1 T', year: '2025', source: 'BPS' },
    perCapita2025: { value: 'Rp83,7 jt', usd: 'US$5.083,4', year: '2025', source: 'BPS' },
    growth: [
      { year: '2020', value: -2.07 }, { year: '2021', value: 3.70 },
      { year: '2022', value: 5.31 }, { year: '2023', value: 5.05 },
      { year: '2024', value: 5.03 }, { year: '2025', value: 5.11 },
    ],
    gdpNominal: [
      { year: '2022', value: 19588 }, { year: '2023', value: 20892 },
      { year: '2024', value: 22139 }, { year: '2025', value: 23821 },
    ],
    sectors: [
      { name: 'Industri pengolahan', share: 19.20 },
      { name: 'Perdagangan', share: 13.24 },
      { name: 'Pertanian', share: 11.56 },
      { name: 'Konstruksi', share: 10.16 },
      { name: 'Pertambangan', share: 8.93 },
      { name: 'Lainnya', share: 36.91 },
    ],
    sectorsNote: 'Pangsa terhadap PDB triwulan IV-2025. Sumber: BPS.',
  },

  // ---- Prices / inflation ----
  prices: {
    headline: { value: '2,86%', detail: 'yoy, Oktober 2025', source: 'BPS' },
    monthly: { value: '0,28%', detail: 'mtm, Oktober 2025', source: 'BPS' },
    core: { value: '2,36%', detail: 'inflasi inti yoy', source: 'Bank Indonesia' },
    volatileFood: { value: '6,59%', detail: 'harga bergejolak yoy', source: 'Bank Indonesia' },
    target: 'Sasaran Bank Indonesia: 2,5% ± 1%',
    annual: [
      { year: '2020', value: 1.68 }, { year: '2021', value: 1.87 },
      { year: '2022', value: 5.51 }, { year: '2023', value: 2.61 },
      { year: '2024', value: 1.57 },
    ],
    annualNote: 'Inflasi Desember (yoy). Oktober 2025: 2,86% yoy. Sumber: BPS.',
  },

  // ---- Employment ----
  employment: {
    tptNov2025: { value: '4,74%', detail: '7,35 juta penganggur', source: 'BPS, Sakernas Nov 2025' },
    tptAug2025: { value: '4,85%', detail: '7,46 juta penganggur', source: 'BPS, Sakernas Agu 2025' },
    laborForce: { value: '155,27 jt', detail: 'angkatan kerja, Nov 2025', source: 'BPS' },
    employed: { value: '147,91 jt', detail: 'penduduk bekerja, Nov 2025', source: 'BPS' },
    informal: { value: '57,80%', detail: 'pekerja informal, Agu 2025 (84,58 jt orang)', source: 'BPS' },
    fullTime: { value: '67,94%', detail: 'pekerja penuh, Nov 2025', source: 'BPS' },
    partTime: { value: '24,24%', detail: 'pekerja paruh waktu, Nov 2025', source: 'BPS' },
    underemployed: { value: '7,81%', detail: 'setengah penganggur, Nov 2025', source: 'BPS' },
    tptTrend: [
      { year: '2020', value: 7.07 }, { year: '2021', value: 6.49 },
      { year: '2022', value: 5.86 }, { year: '2023', value: 5.32 },
      { year: '2024', value: 4.91 }, { year: '2025', value: 4.85 },
    ],
    tptNote: 'Tingkat Pengangguran Terbuka, Agustus tiap tahun. Sumber: BPS, Sakernas.',
  },

  // ---- Education ----
  education: {
    hls2026: { value: '13,34 thn', detail: 'harapan lama sekolah, 2026', source: 'BPS' },
    rls2026: { value: '9,16 thn', detail: 'rata-rata lama sekolah (25 thn+), 2026', source: 'BPS' },
    hls: [
      { year: '2022', value: 13.10 }, { year: '2023', value: 13.15 },
      { year: '2024', value: 13.21 }, { year: '2025', value: 13.30 },
      { year: '2026', value: 13.34 },
    ],
    rls: [
      { year: '2022', value: 8.69 }, { year: '2023', value: 8.77 },
      { year: '2024', value: 8.85 }, { year: '2025', value: 9.07 },
      { year: '2026', value: 9.16 },
    ],
    note: 'Harapan lama sekolah = perkiraan lama sekolah anak usia 7 tahun. Rata-rata lama sekolah = penduduk usia 25 tahun ke atas. Sumber: BPS, IPM.',
  },

  // ---- Health ----
  health: {
    life2026: { value: '74,68 thn', detail: 'umur harapan hidup saat lahir, 2026', source: 'BPS' },
    stunting2024: { value: '19,8%', detail: 'prevalensi stunting balita, 2024', source: 'Kemenkes, SSGI 2024' },
    wasting2024: { value: '7,4%', detail: 'wasting balita, 2024', source: 'Kemenkes, SSGI 2024' },
    overweight2024: { value: '3,4%', detail: 'gizi lebih balita, 2024', source: 'Kemenkes, SSGI 2024' },
    life: [
      { year: '2022', value: 73.70 }, { year: '2023', value: 73.93 },
      { year: '2024', value: 74.15 }, { year: '2025', value: 74.47 },
      { year: '2026', value: 74.68 },
    ],
    stunting: [
      { year: '2013', value: 37.6 }, { year: '2019', value: 27.7 },
      { year: '2022', value: 21.6 }, { year: '2023', value: 21.5 },
      { year: '2024', value: 19.8 },
    ],
    stuntingNote: 'Target RPJMN: 14,2% pada 2029. Sumber: Kemenkes, SSGI 2024 & Riskesdas.',
  },

  // ---- Poverty ----
  poverty: {
    rateSep2025: { value: '8,25%', detail: '23,36 juta orang, Sep 2025', source: 'BPS, Susenas' },
    rateMar2025: { value: '8,47%', detail: '23,85 juta orang, Mar 2025', source: 'BPS, Susenas' },
    lineSep2025: { value: 'Rp641.443', detail: 'garis kemiskinan/kapita/bln, Sep 2025', source: 'BPS' },
    urban: { value: '6,73%', detail: 'perkotaan, Mar 2025', source: 'BPS' },
    rural: { value: '11,03%', detail: 'perdesaan, Mar 2025', source: 'BPS' },
    gini: { value: '0,363', detail: 'gini ratio, Sep 2025 (Mar 2025: 0,375)', source: 'BPS' },
    extreme: { value: '0,85%', detail: 'kemiskinan ekstrem, Mar 2025 (2,38 jt orang)', source: 'BPS' },
    trend: [
      { year: '2020', value: 9.78 }, { year: '2021', value: 10.14 },
      { year: '2022', value: 9.54 }, { year: '2023', value: 9.36 },
      { year: '2024', value: 9.03 }, { year: '2025', value: 8.47 },
    ],
    trendNote: 'Persentase penduduk miskin, Maret tiap tahun. Terendah dalam dua dekade pada 2025. Sumber: BPS, Susenas.',
  },

  // ---- Trade ----
  trade: {
    exports2024: { value: 'US$264,70 M', detail: 'naik 2,29% dari 2023', source: 'BPS' },
    imports2024: { value: 'US$233,66 M', detail: 'naik 5,31% dari 2023', source: 'BPS' },
    surplus2024: { value: 'US$31,04 M', detail: 'surplus 56 bulan beruntun sejak Mei 2020', source: 'BPS & Kemenkeu' },
    nonOilExports: { value: 'US$248,83 M', detail: 'ekspor nonmigas 2024', source: 'BPS' },
    oilGasExports: { value: 'US$15,89 M', detail: 'ekspor migas 2024', source: 'BPS' },
    exports: [
      { year: '2021', value: 231.61 }, { year: '2022', value: 291.90 },
      { year: '2023', value: 258.82 }, { year: '2024', value: 264.70 },
    ],
    imports: [
      { year: '2021', value: 196.27 }, { year: '2022', value: 237.44 },
      { year: '2023', value: 221.93 }, { year: '2024', value: 233.66 },
    ],
    destinations: [
      { name: 'Tiongkok', value: 5.79 },
      { name: 'Amerika Serikat', value: 2.46 },
      { name: 'Jepang', value: 1.45 },
    ],
    destinationsNote: 'Ekspor nonmigas, Desember 2024 (US$ miliar). Sumber: BPS.',
  },

  // ---- Regions: HDI by province 2024 ----
  regions: {
    ipmNational: { value: '76,59', year: '2026', source: 'BPS' },
    ipmTrend: [
      { year: '2022', value: 73.77 }, { year: '2023', value: 74.39 },
      { year: '2024', value: 75.02 }, { year: '2025', value: 75.90 },
      { year: '2026', value: 76.59 },
    ],
    provinces: [
      { name: 'DKI Jakarta', ipm: 84.15, pop: 10.68 },
      { name: 'DI Yogyakarta', ipm: 81.62, pop: 3.76 },
      { name: 'Kepulauan Riau', ipm: 79.89, pop: 2.18 },
      { name: 'Kalimantan Timur', ipm: 78.79, pop: 4.05 },
      { name: 'Bali', ipm: 78.63, pop: 4.43 },
      { name: 'Sumatera Barat', ipm: 76.43, pop: 5.84 },
      { name: 'Banten', ipm: 76.35, pop: 12.43 },
      { name: 'Sumatera Utara', ipm: 75.76, pop: 15.59 },
      { name: 'Riau', ipm: 75.67, pop: 6.73 },
      { name: 'Aceh', ipm: 75.36, pop: 5.55 },
      { name: 'Jawa Timur', ipm: 75.35, pop: 41.81 },
      { name: 'Kalimantan Selatan', ipm: 75.19, pop: 4.27 },
      { name: 'Sulawesi Selatan', ipm: 75.18, pop: 9.46 },
      { name: 'Jawa Barat', ipm: 74.92, pop: 50.35 },
      { name: 'Bengkulu', ipm: 74.91, pop: 2.11 },
      { name: 'Babel', ipm: 74.55, pop: 1.53 },
      { name: 'Jambi', ipm: 74.36, pop: 3.72 },
      { name: 'Kalimantan Tengah', ipm: 74.28, pop: 2.81 },
      { name: 'Jawa Tengah', ipm: 73.87, pop: 37.89 },
      { name: 'Sumatera Selatan', ipm: 73.84, pop: 8.84 },
      { name: 'Kalimantan Utara', ipm: 73.41, pop: 0.74 },
      { name: 'Maluku', ipm: 73.40, pop: 1.95 },
      { name: 'Lampung', ipm: 73.13, pop: 9.42 },
      { name: 'Nusa Tenggara Barat', ipm: 73.10, pop: 5.65 },
      { name: 'Sulawesi Tenggara', ipm: 73.62, pop: 2.79 },
      { name: 'Sulawesi Tengah', ipm: 72.24, pop: 3.12 },
      { name: 'Sulawesi Utara', ipm: 75.68, pop: 2.70 },
      { name: 'Gorontalo', ipm: 72.01, pop: 1.23 },
      { name: 'Maluku Utara', ipm: 71.84, pop: 1.36 },
      { name: 'Kalimantan Barat', ipm: 71.19, pop: 5.70 },
      { name: 'Sulawesi Barat', ipm: 70.46, pop: 1.50 },
      { name: 'Papua Selatan', ipm: 73.83, pop: 0.54 },
      { name: 'Papua Barat Daya', ipm: 69.65, pop: 0.63 },
      { name: 'Nusa Tenggara Timur', ipm: 69.14, pop: 5.66 },
      { name: 'Papua', ipm: 68.86, pop: 1.06 },
      { name: 'Papua Barat', ipm: 67.69, pop: 0.58 },
      { name: 'Papua Tengah', ipm: 60.25, pop: 1.47 },
      { name: 'Papua Pegunungan', ipm: 54.43, pop: 1.47 },
    ],
    regionsNote: 'IPM 2024 dan penduduk pertengahan 2024 (juta jiwa). IPM nasional 2024: 75,02. Tertinggi DKI Jakarta 84,15; terendah Papua Pegunungan 54,43. Sumber: BPS (IPM menurut provinsi; proyeksi penduduk interim 2020–2023, pertengahan tahun).',
  },

  sources: [
    { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk (SUPAS 2025), PDB, inflasi, ketenagakerjaan, kemiskinan, IPM, perdagangan', url: 'bps.go.id' },
    { name: 'Bank Indonesia', what: 'Analisis inflasi Oktober 2025 (inflasi inti, harga bergejolak, sasaran inflasi)', url: 'bi.go.id' },
    { name: 'Kementerian Kesehatan', what: 'Survei Status Gizi Indonesia (SSGI) 2024 — stunting, wasting, gizi lebih', url: 'kemkes.go.id' },
    { name: 'Kementerian Keuangan', what: 'Kinerja neraca perdagangan 2024', url: 'kemenkeu.go.id' },
    { name: 'Kemendagri (Dukcapil)', what: 'Data Kependudukan Bersih 2025 — penduduk usia produktif', url: 'kemendagri.go.id' },
  ],
};

export const ROUTES = [
  { path: '#/dashboard', label: 'Beranda', en: 'Dashboard' },
  { path: '#/population', label: 'Penduduk', en: 'Population' },
  { path: '#/economy', label: 'Ekonomi', en: 'Economy' },
  { path: '#/prices', label: 'Harga', en: 'Prices' },
  { path: '#/employment', label: 'Kerja', en: 'Employment' },
  { path: '#/education', label: 'Pendidikan', en: 'Education' },
  { path: '#/health', label: 'Kesehatan', en: 'Health' },
  { path: '#/poverty', label: 'Kemiskinan', en: 'Poverty' },
  { path: '#/trade', label: 'Perdagangan', en: 'Trade' },
  { path: '#/regions', label: 'Daerah', en: 'Regions' },
  { path: '#/reports', label: 'Laporan', en: 'Reports' },
];
