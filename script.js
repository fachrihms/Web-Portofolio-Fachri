// Tema: dark (default) atau light, disimpan di browser
const root = document.documentElement, themeBtn = document.getElementById("theme");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "Mode terang" : "Mode gelap";
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
setTheme(savedTheme === "light" ? "light" : "dark");
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Edit daftar project di sini. type: "web" atau "data"
const projects = [
  {
    type: "web",
    title: "Sharing-an | Bayar Sesuai Pesanan",
    img: "assets/sharingan.webp",
    alt: "Tampilan aplikasi split bill",
    desc: "Split bill per item. Foto struk, tiap orang centang menu miliknya, dan tagihan langsung terhitung beserta pajak, service, dan diskon. (Disarankan buka di HP)",
    tags: ["Next.js", "OpenNext", "Cloudflare", "Gemini API", "OpenRouter"],
    links: [["Live demo", "https://sharing-an.ri-build.workers.dev/"]]
  },
  {
    type: "web",
    title: "Stocklysis",
    img: "assets/stocklysis.webp",
    alt: "Tampilan aplikasi tren harga saham",
    desc: "Upload data historis saham (CSV atau Excel), lihat grafik harga penutupan per bulan, dan bandingkan 8 model ML untuk eksperimen prediksi harga.",
    tags: ["HTML", "CSS", "JavaScript", "Puter.js"],
    links: [["Live demo", "https://stocklysis.pages.dev/"]]
  },
  {
    type: "web",
    title: "Finance Tracker by Email",
    img: "assets/finance.webp",
    alt: "Dashboard pengeluaran",
    desc: "Mencatat pengeluaran otomatis dari email notifikasi bank dan e-wallet, menyimpannya ke Google Sheets, lalu menampilkannya di dashboard web dengan login.",
    tags: ["Google Apps Script", "Gmail", "Google Sheets", "JavaScript"],
    links: [["GitHub", "https://github.com/fachrihms/financial-tracker-by-email"]]
  },
  {
    type: "web",
    title: "Pasento",
    img: "assets/pasento.webp",
    alt: "Kalkulator persentase",
    desc: "Kalkulator persentase: X% dari Y, X adalah berapa persen, dan naik atau turun berapa persen. Ada riwayat hitungan dan tombol salin hasil.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [["Live demo", "https://pasento.pages.dev/"]]
  },
  {
    type: "web",
    title: "Tekan Gambar",
    img: "assets/compressor.webp",
    alt: "Kompresor PNG dan JPG",
    desc: "Kompres PNG dan JPG langsung di browser tanpa upload ke server. Bisa banyak file sekaligus, dengan pengaturan kualitas dan lebar maksimal.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [["Live demo", "https://tekangambar.netlify.app"]]
  },
  {
    type: "data",
    title: "Pharmacy Sales Dashboard",
    img: "assets/pharmacy.webp",
    alt: "Dashboard Tableau penjualan farmasi",
    desc: "Dashboard performa sales farmasi: total pendapatan, achievement rate, dan customer yang paling menguntungkan.",
    tags: ["Tableau"],
    links: [["Lihat dashboard", "https://public.tableau.com/views/PharmacyDashboard_17594136004130/Dashboard1"]]
  },
  {
    type: "data",
    title: "Retail SQL Analysis",
    snippet: "SELECT COUNT(City) AS Total_order_city, City\nFROM new_retail_data\nGROUP BY City\nORDER BY Total_order_city DESC\nLIMIT 5;",
    desc: "Menjawab 9 pertanyaan bisnis dari dataset retail: kategori terlaris, rating produk, kota teratas, tren bulanan, segmentasi usia, dan revenue 2023 vs 2024.",
    tags: ["MySQL", "Window function", "Python", "Matplotlib"],
    links: [["GitHub", "https://github.com/fachrihms/retail_sql_analysis"]]
  },
  {
    type: "data",
    title: "SQL Data Cleaning",
    snippet: "WITH duplicate_cte AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY company, location, ...\n  ) AS row_num\n  FROM layoffs_staging\n)\nSELECT * FROM duplicate_cte\nWHERE row_num > 1;",
    desc: "Membersihkan dataset layoffs: hapus duplikat, standardisasi data, isi nilai kosong, dan buang kolom yang tidak perlu.",
    tags: ["MySQL", "CTE"],
    links: [["GitHub", "https://github.com/fachrihms/data_cleaning_in_SQL"]]
  }
];

const grid = document.getElementById("grid");

grid.innerHTML = projects.map(p => {
  const thumb = p.img
    ? `<img class="thumb" src="${p.img}" alt="${p.alt}" loading="lazy">`
    : `<pre class="thumb" aria-label="Contoh query"><code>${p.snippet}</code></pre>`;
  const tags = p.tags.map(t => `<li>${t}</li>`).join("");
  const links = p.links.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join("");
  return `<article class="card" data-type="${p.type}">${thumb}
    <div class="body"><h3>${p.title}</h3><p>${p.desc}</p>
    <ul class="tags">${tags}</ul><div class="acts">${links}</div></div></article>`;
}).join("");

const buttons = document.querySelectorAll(".filters button");
buttons.forEach(btn => btn.addEventListener("click", () => {
  buttons.forEach(b => b.setAttribute("aria-pressed", b === btn));
  grid.querySelectorAll(".card").forEach(c => {
    c.hidden = btn.dataset.f !== "all" && c.dataset.type !== btn.dataset.f;
  });
}));
