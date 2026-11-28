// Nusantara Data — page renderers. Each route writes its HTML, then draws
// its canvas charts. All figures come from data.js (verified, sourced).
import { barChart, lineChart, hbarChart, donutChart, PALETTE } from './charts.js';

const idFmt = (d = 2) => (v) => v.toFixed(d).replace('.', ',');
const intFmt = (v) => String(Math.round(v));

function header(kicker, title, en, lede) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="en">${en}</p><p class="lede">${lede}</p>`;
}
function srcLine(text) {
  return `<p class="src"><b>Sumber:</b> ${text}</p>`;
}
function statCard(label, en, value, note) {
  return `<div class="card"><h3>${label} <span class="en">${en}</span></h3><div class="stat-big">${value}</div><p class="stat-note">${note}</p></div>`;
}
function sectionLinks(current) {
  const links = [
    ['#/population', 'Penduduk'], ['#/economy', 'Ekonomi'], ['#/prices', 'Harga'],
    ['#/employment', 'Kerja'], ['#/education', 'Pendidikan'], ['#/health', 'Kesehatan'],
    ['#/poverty', 'Kemiskinan'], ['#/trade', 'Perdagangan'], ['#/regions', 'Daerah'],
  ].filter(([p]) => p !== current);
  return `<div class="section-nav">${links.map(([p, l]) => `<a href="${p}">${l} →</a>`).join('')}</div>`;
}

// ---------------- Dashboard ----------------
function dashboard(el, D) {
  const kpis = D.kpi.map((k) => `
    <a class="kpi" href="${k.route}">
      <span class="k-label">${k.label}<small>${k.en}</small></span>
      <span class="k-value">${k.value}</span>
      <span class="k-sub">${k.sub}</span>
      <span class="k-go">Lihat bagiannya →</span>
    </a>`).join('');
  el.innerHTML = `
    <section class="hero">
      <p class="hero-meta">Republik Indonesia · 38 provinsi · 514 kabupaten/kota</p>
      <h1>Indonesia dalam angka</h1>
      <p>Statistik resmi yang paling sering dicari — penduduk, ekonomi, harga, lapangan kerja, pendidikan,
      kesehatan, kemiskinan, perdagangan, dan pembangunan daerah — lengkap dengan sumber dan tahunnya.</p>
      <div class="hero-strip"><span>284,67 jt penduduk (2025)</span><span>Ekonomi tumbuh 5,11% (2025)</span><span>IPM 76,59 (2026)</span></div>
    </section>
    <div class="kpis">${kpis}</div>
    <div class="grid2">
      <div class="chart-box"><h3>Pertumbuhan ekonomi</h3><p class="chart-sub">PDB, persen per tahun · 2020–2025</p><canvas class="chart" id="ch-gdp"></canvas>${srcLine('BPS.')}</div>
      <div class="chart-box"><h3>Jumlah penduduk</h3><p class="chart-sub">Juta jiwa · 2010–2025</p><canvas class="chart" id="ch-pop"></canvas>${srcLine('BPS: Sensus Penduduk 2010 & 2020, proyeksi 2024, SUPAS 2025.')}</div>
    </div>
    <div class="card" style="margin-top:16px">
      <h3>Rilis terbaru · Latest releases</h3>
      <ul class="rel-list">
        ${D.latest.map((r) => `<li><span class="rel-date">${r.date}</span> ${r.text}<span class="rel-src">${r.source}</span></li>`).join('')}
      </ul>
    </div>
    ${sectionLinks('#/dashboard')}`;
  barChart(document.getElementById('ch-gdp'), D.economy.growth, { format: idFmt(2), min: -3, max: 6 });
  lineChart(document.getElementById('ch-pop'), D.population.trend, { format: (v) => v.toFixed(0), color: '#1f2a5c', min: 200, max: 300 });
}

// ---------------- Population ----------------
function population(el, D) {
  const p = D.population;
  el.innerHTML = `
    ${header('Penduduk · Population', 'Penduduk Indonesia', 'Population', '284,67 juta jiwa pada 2025 — negara keempat terbanyak di dunia. Lebih dari separuhnya tinggal di Pulau Jawa, dan hampir 7 dari 10 penduduk berada di usia produktif.')}
    <div class="grid3">
      ${statCard('Penduduk 2025', 'Population', '284,67 jt', 'SUPAS 2025 · BPS')}
      ${statCard('Laju tumbuh', 'Growth rate', '1,08%/thn', 'Rata-rata 2020–2025 · BPS')}
      ${statCard('Di Pulau Jawa', 'On Java', '55,65%', 'Bagian penduduk · SUPAS 2025')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Jumlah penduduk, 2010–2025</h3><p class="chart-sub">Juta jiwa</p><canvas class="chart" id="ch-poptrend"></canvas>${srcLine('BPS: Sensus Penduduk 2010 & 2020, proyeksi 2024, SUPAS 2025.')}</div>
      <div class="chart-box"><h3>10 provinsi terpadat</h3><p class="chart-sub">Juta jiwa, pertengahan 2024</p><canvas class="chart" id="ch-prov"></canvas>${srcLine('BPS, Statistical Yearbook of Indonesia 2024.')}</div>
    </div>
    <div class="grid3">
      ${statCard('Rasio ketergantungan', 'Dependency ratio', '45,05', 'Setiap 100 penduduk usia produktif menanggung 45 penduduk nonproduktif · SUPAS 2025')}
      ${statCard('Usia produktif', 'Working age', '69,03%', 'Penduduk usia 15–64 tahun · Kemendagri 2025')}
      ${statCard('Kepadatan', 'Density', '149/km²', 'Nasional; DKI Jakarta 16.165/km², Jawa Barat 1.359/km² · BPS 2024')}
    </div>
    <p class="callout indigo"><b>Kenapa ini penting:</b> dengan 69,03% penduduk di usia produktif, Indonesia sedang menikmati bonus demografi — jendela yang menurut Kemendagri berlangsung hingga 2030-an.</p>
    ${sectionLinks('#/population')}`;
  lineChart(document.getElementById('ch-poptrend'), p.trend, { format: (v) => v.toFixed(0), color: '#1f2a5c', min: 200, max: 300 });
  hbarChart(document.getElementById('ch-prov'), p.provinces.map((x) => ({ label: x.name, value: x.pop })), { format: (v) => v.toFixed(2).replace('.', ',') + ' jt' });
}

// ---------------- Economy ----------------
function economy(el, D) {
  const e = D.economy;
  const sectors = e.sectors.map((s, i) => ({ ...s, color: PALETTE[i % PALETTE.length] }));
  el.innerHTML = `
    ${header('Ekonomi · Economy', 'Ekonomi Indonesia', 'Economy', 'PDB Rp23.821,1 triliun pada 2025 dengan pertumbuhan 5,11% — ekonomi terbesar di Asia Tenggara. Industri pengolahan adalah lapangan usaha terbesar.')}
    <div class="grid3">
      ${statCard('PDB 2025', 'GDP', 'Rp23.821 T', 'Harga berlaku · BPS')}
      ${statCard('Tumbuh 2025', 'Growth', '5,11%', 'c-to-c, dari 5,03% pada 2024 · BPS')}
      ${statCard('PDB per kapita', 'GDP per capita', 'US$5.083', 'Rp83,7 juta per tahun · BPS 2025')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Pertumbuhan ekonomi, 2020–2025</h3><p class="chart-sub">Persen per tahun (c-to-c)</p><canvas class="chart" id="ch-growth"></canvas>${srcLine('BPS. 2020 terkontraksi karena pandemi COVID-19.')}</div>
      <div class="chart-box"><h3>PDB harga berlaku, 2022–2025</h3><p class="chart-sub">Rp triliun</p><canvas class="chart" id="ch-gdpnom"></canvas>${srcLine('BPS.')}</div>
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Lapangan usaha terbesar</h3><p class="chart-sub">Pangsa terhadap PDB, triwulan IV-2025</p><canvas class="chart short" id="ch-sector"></canvas>${srcLine(e.sectorsNote)}</div>
      <div class="card"><h3>Apa yang mendorongnya</h3>
        <div class="bar-row"><span>Industri pengolahan</span><b>19,20%</b></div>
        <div class="bar-row"><span>Perdagangan</span><b>13,24%</b></div>
        <div class="bar-row"><span>Pertanian</span><b>11,56%</b></div>
        <div class="bar-row"><span>Konstruksi</span><b>10,16%</b></div>
        <div class="bar-row"><span>Pertambangan</span><b>8,93%</b></div>
        <div class="bar-row"><span>Lapangan usaha lainnya</span><b>36,91%</b></div>
        <p class="src">Pangsa PDB triwulan IV-2025. Pada triwulan itu industri pengolahan tumbuh 5,40% yoy. <b>Sumber:</b> BPS.</p>
      </div>
    </div>
    ${sectionLinks('#/economy')}`;
  barChart(document.getElementById('ch-growth'), e.growth, { format: idFmt(2), min: -3, max: 6 });
  barChart(document.getElementById('ch-gdpnom'), e.gdpNominal.map((d) => ({ ...d, color: '#1f2a5c' })), { format: (v) => v.toLocaleString('id-ID'), min: 0 });
  donutChart(document.getElementById('ch-sector'), sectors, 'PDB\nQ4 2025');
}

// ---------------- Prices ----------------
function prices(el, D) {
  const p = D.prices;
  el.innerHTML = `
    ${header('Harga · Prices', 'Harga dan inflasi', 'Prices & inflation', 'Inflasi Oktober 2025 tercatat 2,86% year-on-year — masih di dalam sasaran Bank Indonesia 2,5% ± 1%. Inflasi inti 2,36%, sementara harga bergejolak naik 6,59%.')}
    <div class="grid3">
      ${statCard('Inflasi yoy', 'Headline', '2,86%', 'Oktober 2025 · BPS')}
      ${statCard('Inflasi inti', 'Core', '2,36%', 'Oktober 2025 yoy · Bank Indonesia')}
      ${statCard('Harga bergejolak', 'Volatile food', '6,59%', 'Oktober 2025 yoy · Bank Indonesia')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Inflasi tahunan, 2020–2024</h3><p class="chart-sub">Persen, Desember (yoy)</p><canvas class="chart" id="ch-infl"></canvas>${srcLine(p.annualNote)}</div>
      <div class="card"><h3>Membaca angka inflasi</h3>
        <p><b>Inflasi 2,86%</b> berarti harga-harga naik 2,86% dibanding Oktober 2024 — naik lebih lambat, bukan turun. Sasaran Bank Indonesia adalah <b>2,5% ± 1%</b>.</p>
        <p>Inflasi diukur dari Indeks Harga Konsumen (IHK): sekeranjang barang dan jasa yang dicatat BPS setiap bulan, dengan bobot dari Survei Biaya Hidup 2022.</p>
        <p class="src"><b>Sumber:</b> BPS; Bank Indonesia, Analisis Inflasi Oktober 2025.</p>
      </div>
    </div>
    <p class="callout"><b>Catatan:</b> inflasi bulanan Oktober 2025 sebesar 0,28% (mtm), dan inflasi tahun berjalan (year-to-date) 2,10%. <b>Sumber:</b> BPS.</p>
    ${sectionLinks('#/prices')}`;
  barChart(document.getElementById('ch-infl'), p.annual, { format: idFmt(2), min: 0, max: 6 });
}

// ---------------- Employment ----------------
function employment(el, D) {
  const w = D.employment;
  el.innerHTML = `
    ${header('Ketenagakerjaan · Employment', 'Lapangan kerja', 'Employment', 'Tingkat pengangguran terbuka turun ke 4,74% pada November 2025 — 7,35 juta orang menganggur dari angkatan kerja 155,27 juta orang. Mayoritas pekerja masih berada di sektor informal.')}
    <div class="grid3">
      ${statCard('Pengangguran', 'Unemployment', '4,74%', 'Nov 2025 · 7,35 jt orang · BPS')}
      ${statCard('Penduduk bekerja', 'Employed', '147,91 jt', 'November 2025 · BPS')}
      ${statCard('Pekerja informal', 'Informal workers', '57,80%', '84,58 jt orang · Agu 2025 · BPS')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Pengangguran terbuka, 2020–2025</h3><p class="chart-sub">Persen angkatan kerja, Agustus tiap tahun</p><canvas class="chart" id="ch-tpt"></canvas>${srcLine(w.tptNote)}</div>
      <div class="chart-box"><h3>Bagaimana orang bekerja</h3><p class="chart-sub">November 2025, persen penduduk bekerja</p><canvas class="chart short" id="ch-work"></canvas>${srcLine('BPS, Sakernas November 2025.')}</div>
    </div>
    <div class="card"><h3>Yang perlu diperhatikan</h3>
      <p>Pengangguran terbuka hanya menghitung orang yang sama sekali tidak bekerja. Di samping itu ada <b>7,81% setengah penganggur</b> — bekerja kurang dari 35 jam seminggu dan masih mencari tambahan jam — serta <b>24,24% pekerja paruh waktu</b>. Pengangguran tertinggi ada pada lulusan SMK (8,63% pada Agustus 2025).</p>
      <p class="src"><b>Sumber:</b> BPS, Sakernas Agustus & November 2025.</p>
    </div>
    ${sectionLinks('#/employment')}`;
  barChart(document.getElementById('ch-tpt'), w.tptTrend, { format: idFmt(2), min: 0, max: 8 });
  donutChart(document.getElementById('ch-work'), [
    { label: 'Penuh', value: 67.94, color: '#1f2a5c' },
    { label: 'Paruh waktu', value: 24.24, color: '#e4572e' },
    { label: 'Setengah penganggur', value: 7.81, color: '#d9a441' },
  ], 'Bekerja\nNov 2025');
}

// ---------------- Education ----------------
function education(el, D) {
  const ed = D.education;
  el.innerHTML = `
    ${header('Pendidikan · Education', 'Pendidikan', 'Education', 'Harapan lama sekolah mencapai 13,34 tahun pada 2026 — anak usia 7 tahun kini diperkirakan bersekolah lebih dari 13 tahun. Rata-rata lama sekolah penduduk dewasa naik menjadi 9,16 tahun.')}
    <div class="grid3">
      ${statCard('Harapan lama sekolah', 'Expected schooling', '13,34 thn', '2026 · BPS')}
      ${statCard('Rata-rata lama sekolah', 'Mean schooling', '9,16 thn', 'Penduduk 25 thn ke atas, 2026 · BPS')}
      ${statCard('IPM 2026', 'HDI', '76,59', 'Naik 0,69 poin dari 2025 · BPS')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Harapan lama sekolah, 2022–2026</h3><p class="chart-sub">Tahun</p><canvas class="chart" id="ch-hls"></canvas>${srcLine('BPS, IPM.')}</div>
      <div class="chart-box"><h3>Rata-rata lama sekolah, 2022–2026</h3><p class="chart-sub">Tahun, penduduk 25 tahun ke atas</p><canvas class="chart" id="ch-rls"></canvas>${srcLine('BPS, IPM.')}</div>
    </div>
    <p class="callout indigo"><b>Cara membacanya:</b> harapan lama sekolah (HLS) melihat ke depan — berapa lama anak hari ini diperkirakan bersekolah. Rata-rata lama sekolah (RLS) melihat ke belakang — berapa lama penduduk dewasa sudah bersekolah. Keduanya naik setiap tahun sejak 2022. <b>Sumber:</b> BPS.</p>
    ${sectionLinks('#/education')}`;
  lineChart(document.getElementById('ch-hls'), ed.hls, { format: idFmt(2), color: '#1f2a5c', min: 12, max: 14 });
  lineChart(document.getElementById('ch-rls'), ed.rls, { format: idFmt(2), color: '#e4572e', min: 8, max: 10 });
}

// ---------------- Health ----------------
function health(el, D) {
  const h = D.health;
  el.innerHTML = `
    ${header('Kesehatan · Health', 'Kesehatan', 'Health', 'Umur harapan hidup mencapai 74,68 tahun pada 2026. Stunting balita turun ke 19,8% pada 2024 — pertama kalinya di bawah 20% — dari 37,6% pada 2013.')}
    <div class="grid3">
      ${statCard('Umur harapan hidup', 'Life expectancy', '74,68 thn', 'Saat lahir, 2026 · BPS')}
      ${statCard('Stunting balita', 'Stunting', '19,8%', '2024, dari 21,5% pada 2023 · Kemenkes')}
      ${statCard('Gizi lebih balita', 'Overweight', '3,4%', '2024 · Kemenkes, SSGI')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Umur harapan hidup, 2022–2026</h3><p class="chart-sub">Tahun</p><canvas class="chart" id="ch-life"></canvas>${srcLine('BPS, IPM.')}</div>
      <div class="chart-box"><h3>Stunting balita, 2013–2024</h3><p class="chart-sub">Persen balita</p><canvas class="chart" id="ch-stunt"></canvas>${srcLine(h.stuntingNote)}</div>
    </div>
    <div class="card"><h3>Tiga beban gizi sekaligus</h3>
      <p>Pada 2024, selain stunting 19,8%, balita Indonesia juga menghadapi <b>wasting 7,4%</b> dan <b>gizi lebih 3,4%</b>. Enam provinsi — Jawa Barat, Jawa Tengah, Jawa Timur, Sumatera Utara, NTT, dan Banten — menampung sekitar separuh dari seluruh balita stunting.</p>
      <p class="src"><b>Sumber:</b> Kemenkes, SSGI 2024; UNICEF, Update Gizi Vol. 6.</p>
    </div>
    ${sectionLinks('#/health')}`;
  lineChart(document.getElementById('ch-life'), h.life, { format: idFmt(2), color: '#0f766e', min: 72, max: 76 });
  barChart(document.getElementById('ch-stunt'), h.stunting, { format: idFmt(1), min: 0, max: 40 });
}

// ---------------- Poverty ----------------
function poverty(el, D) {
  const pv = D.poverty;
  el.innerHTML = `
    ${header('Kemiskinan · Poverty', 'Kemiskinan', 'Poverty', 'Pada September 2025, 8,25% penduduk Indonesia — 23,36 juta orang — hidup di bawah garis kemiskinan. Angka ini terendah dalam dua dekade, dengan ketimpangan yang juga menyempit.')}
    <div class="grid3">
      ${statCard('Penduduk miskin', 'Poverty rate', '8,25%', 'Sep 2025 · 23,36 jt orang · BPS')}
      ${statCard('Garis kemiskinan', 'Poverty line', 'Rp641.443', 'Per kapita per bulan, Sep 2025 · BPS')}
      ${statCard('Gini ratio', 'Inequality', '0,363', 'Sep 2025, dari 0,375 pada Mar 2025 · BPS')}
    </div>
    <div class="grid2">
      <div class="chart-box"><h3>Kemiskinan, 2020–2025</h3><p class="chart-sub">Persen penduduk, Maret tiap tahun</p><canvas class="chart" id="ch-pov"></canvas>${srcLine(pv.trendNote)}</div>
      <div class="card"><h3>Kota dan desa</h3>
        <div class="bar-row"><span>Perkotaan</span><b>6,73%</b></div>
        <div class="bar-row"><span>Perdesaan</span><b>11,03%</b></div>
        <div class="bar-row"><span>Kemiskinan ekstrem</span><b>0,85%</b></div>
        <p>Kemiskinan di perdesaan hampir dua kali lipat perkotaan (Maret 2025). Garis kemiskinan Maret 2025 adalah Rp609.160 per kapita per bulan — sekitar Rp20.305 per hari — dengan 74,58% di antaranya untuk kebutuhan makanan.</p>
        <p class="src"><b>Sumber:</b> BPS, Susenas Maret 2025 & Penghitungan Kemiskinan Makro 2025.</p>
      </div>
    </div>
    <p class="callout"><b>Catatan:</b> angka kemiskinan BPS memakai garis kemiskinan nasional. Dengan garis Bank Dunia untuk negara berpendapatan menengah atas, angkanya akan jauh lebih tinggi — garis yang dipakai mengubah cerita. <b>Sumber:</b> BPS.</p>
    ${sectionLinks('#/poverty')}`;
  barChart(document.getElementById('ch-pov'), pv.trend, { format: idFmt(2), min: 0, max: 12 });
}

// ---------------- Trade ----------------
let tradeSeries = 'exports';
function trade(el, D) {
  const t = D.trade;
  const series = tradeSeries === 'exports' ? t.exports : tradeSeries === 'imports' ? t.imports
    : t.exports.map((d, i) => ({ year: d.year, value: +(d.value - t.imports[i].value).toFixed(2) }));
  const title = tradeSeries === 'exports' ? 'Ekspor, 2021–2024' : tradeSeries === 'imports' ? 'Impor, 2021–2024' : 'Surplus perdagangan, 2021–2024';
  el.innerHTML = `
    ${header('Perdagangan · Trade', 'Perdagangan luar negeri', 'Foreign trade', 'Ekspor 2024 mencapai US$264,70 miliar dan impor US$233,66 miliar — surplus US$31,04 miliar, tahun kelima berturut-turut surplus sejak Mei 2020.')}
    <div class="grid3">
      ${statCard('Ekspor 2024', 'Exports', 'US$264,7 M', 'Naik 2,29% · BPS')}
      ${statCard('Impor 2024', 'Imports', 'US$233,7 M', 'Naik 5,31% · BPS')}
      ${statCard('Surplus 2024', 'Surplus', 'US$31,0 M', '56 bulan beruntun · BPS')}
    </div>
    <div class="chart-box"><h3>${title}</h3><p class="chart-sub">US$ miliar</p>
      <div class="toolbar">
        <div class="pill-toggle" role="group" aria-label="Pilih seri data">
          <button type="button" data-series="exports" aria-pressed="${tradeSeries === 'exports'}">Ekspor</button>
          <button type="button" data-series="imports" aria-pressed="${tradeSeries === 'imports'}">Impor</button>
          <button type="button" data-series="surplus" aria-pressed="${tradeSeries === 'surplus'}">Surplus</button>
        </div>
      </div>
      <canvas class="chart" id="ch-trade"></canvas>${srcLine('BPS; Kemenkeu.')}</div>
    <div class="grid2">
      <div class="chart-box"><h3>Tujuan ekspor nonmigas terbesar</h3><p class="chart-sub">Desember 2024, US$ miliar</p><canvas class="chart short" id="ch-dest"></canvas>${srcLine(t.destinationsNote)}</div>
      <div class="card"><h3>Apa yang diperdagangkan</h3>
        <div class="bar-row"><span>Ekspor nonmigas</span><b>US$248,83 M</b></div>
        <div class="bar-row"><span>Ekspor migas</span><b>US$15,89 M</b></div>
        <div class="bar-row"><span>Impor nonmigas</span><b>US$197,38 M</b></div>
        <div class="bar-row"><span>Impor migas</span><b>US$36,28 M</b></div>
        <p>Surplus terbesar 2024 disumbang bahan bakar mineral (US$35,27 miliar), disusul lemak dan minyak hewan/nabati. Sementara itu neraca migas defisit US$20,4 miliar.</p>
        <p class="src"><b>Sumber:</b> BPS; Kemenkeu, Januari 2025.</p>
      </div>
    </div>
    ${sectionLinks('#/trade')}`;
  barChart(document.getElementById('ch-trade'), series, { format: idFmt(2), min: 0 });
  hbarChart(document.getElementById('ch-dest'), t.destinations.map((d) => ({ label: d.name, value: d.value, color: '#1f2a5c' })), { format: (v) => 'US$' + v.toFixed(2).replace('.', ',') + ' M' });
  el.querySelectorAll('.pill-toggle button').forEach((b) => {
    b.addEventListener('click', () => { tradeSeries = b.dataset.series; renderRoute(el, '#/trade', D); });
  });
}

// ---------------- Regions ----------------
let regionQuery = '';
let regionSort = { key: 'ipm', dir: -1 };
function regions(el, D) {
  const r = D.regions;
  el.innerHTML = `
    ${header('Daerah · Regions', 'Pembangunan daerah', 'Regions', 'IPM nasional 76,59 pada 2026, tapi rentangnya lebar: DKI Jakarta 84,15 — tertinggi — sementara Papua Pegunungan 54,43. Cari provinsi atau urutkan tabelnya.')}
    <div class="grid3">
      ${statCard('IPM nasional', 'National HDI', '76,59', '2026 · BPS')}
      ${statCard('IPM tertinggi', 'Highest', '84,15', 'DKI Jakarta, 2024 · BPS')}
      ${statCard('IPM terendah', 'Lowest', '54,43', 'Papua Pegunungan, 2024 · BPS')}
    </div>
    <div class="chart-box" style="margin-top:16px"><h3>IPM Indonesia, 2022–2026</h3><p class="chart-sub">Indeks Pembangunan Manusia</p><canvas class="chart short" id="ch-ipm"></canvas>${srcLine('BPS. 2022: 73,77; 2023: 74,39; 2024: 75,02; 2025: 75,90; 2026: 76,59.')}</div>
    <h2>38 provinsi · All provinces</h2>
    <div class="toolbar">
      <input type="search" id="prov-search" placeholder="Cari provinsi… (mis. Jawa, Papua)" value="${regionQuery.replace(/"/g, '&quot;')}" aria-label="Cari provinsi">
      <span class="muted small" id="prov-count"></span>
    </div>
    <div class="table-wrap"><table class="data" id="prov-table">
      <thead><tr>
        <th class="sortable" data-sort="name">Provinsi ↕</th>
        <th class="sortable num" data-sort="pop">Penduduk (jt) ↕</th>
        <th class="sortable num" data-sort="ipm">IPM 2024 ↕</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    ${srcLine(r.regionsNote)}
    ${sectionLinks('#/regions')}`;
  lineChart(document.getElementById('ch-ipm'), r.ipmTrend, { format: idFmt(2), color: '#1f2a5c', min: 70, max: 80 });
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  const search = document.getElementById('prov-search');
  function drawTable() {
    const q = regionQuery.trim().toLowerCase();
    let rows = r.provinces.filter((p) => !q || p.name.toLowerCase().includes(q));
    rows = [...rows].sort((a, b) => {
      const k = regionSort.key;
      if (k === 'name') return regionSort.dir * a.name.localeCompare(b.name, 'id');
      return regionSort.dir * (a[k] - b[k]);
    });
    body.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2).replace('.', ',')}</td><td class="num">${p.ipm.toFixed(2).replace('.', ',')}</td></tr>`).join('')
      || `<tr><td colspan="3">Tidak ada provinsi yang cocok dengan “${regionQuery}”.</td></tr>`;
    count.textContent = `${rows.length} dari 38 provinsi`;
  }
  drawTable();
  search.addEventListener('input', () => { regionQuery = search.value; drawTable(); });
  el.querySelectorAll('#prov-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key, dir: key === 'name' ? 1 : -1 };
      drawTable();
    });
  });
}

// ---------------- Reports ----------------
function reports(el, D) {
  el.innerHTML = `
    ${header('Laporan · Reports', 'Laporan & sumber data', 'Reports & sources', 'Unduh seluruh angka di situs ini sebagai JSON, atau tabel provinsi sebagai CSV. Setiap angka di bawah mencantumkan sumbernya.')}
    <div class="card"><h3>Unduh data</h3>
      <p>Seluruh dataset situs ini — penduduk, ekonomi, harga, kerja, pendidikan, kesehatan, kemiskinan, perdagangan, dan IPM provinsi — dalam satu berkas JSON. Berkas dibuat langsung di peramban Anda; tidak ada yang diunduh dari server.</p>
      <div class="btn-row">
        <button class="btn" type="button" id="dl-json">Unduh data (JSON)</button>
        <button class="btn ghost" type="button" id="dl-csv">Unduh provinsi (CSV)</button>
      </div>
      <p class="src" id="dl-status">Belum ada unduhan.</p>
    </div>
    <h2>Sumber data · Data sources</h2>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Sumber</th><th>Data yang dipakai</th></tr></thead>
      <tbody>
        ${D.sources.map((s) => `<tr><td><b>${s.name}</b><br><span class="muted small">${s.url}</span></td><td>${s.what}</td></tr>`).join('')}
      </tbody>
    </table></div>
    <h2>Metode & catatan · Methods</h2>
    <div class="card">
      <p><b>Apa yang dimaksud “angka resmi”.</b> Semua angka berasal dari publikasi resmi pemerintah dan dikutip dengan tahun serta publikasinya. SUPAS adalah Survei Penduduk Antar Sensus; Sakernas adalah Survei Angkatan Kerja Nasional; Susenas adalah Survei Sosial Ekonomi Nasional; SSGI adalah Survei Status Gizi Indonesia.</p>
      <p><b>Tahun yang dipakai.</b> Angka “terkini” memakai rilis terbaru yang tersedia pada November 2026: sebagian besar angka tahunan memakai 2024 atau 2025, dan IPM memakai 2026 (rilis 5 November 2026).</p>
      <p><b>Pembulatan.</b> Angka ditampilkan apa adanya dari sumbernya; selisih kecil karena pembulatan dapat terjadi pada total dan pangsa.</p>
      <p><b>Bukan situs resmi.</b> Nusantara Data bukan situs Badan Pusat Statistik dan tidak berafiliasi dengannya. Untuk angka mentah dan tabel lengkap, kunjungi bps.go.id.</p>
    </div>
    ${sectionLinks('#/reports')}`;
  function download(filename, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    document.getElementById('dl-status').textContent = `Terunduh: ${filename}.`;
  }
  document.getElementById('dl-json').addEventListener('click', () => {
    download('nusantara-data-indonesia.json', JSON.stringify(D, null, 2), 'application/json');
  });
  document.getElementById('dl-csv').addEventListener('click', () => {
    const rows = [['Provinsi', 'Penduduk 2024 (juta)', 'IPM 2024'],
      ...D.regions.provinces.map((p) => [p.name, String(p.pop).replace('.', ','), String(p.ipm).replace('.', ',')])];
    download('nusantara-data-provinsi.csv', rows.map((r) => r.join(';')).join('\n'), 'text/csv');
  });
}

const RENDERERS = {
  '#/dashboard': dashboard,
  '#/population': population,
  '#/economy': economy,
  '#/prices': prices,
  '#/employment': employment,
  '#/education': education,
  '#/health': health,
  '#/poverty': poverty,
  '#/trade': trade,
  '#/regions': regions,
  '#/reports': reports,
};

export function renderRoute(el, path, data) {
  (RENDERERS[path] || dashboard)(el, data);
}
