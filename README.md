# NETRA — Nalar Etis & Literasi Ruang Maya

> **Melihat Jernih di Ruang Digital** *(Ethical Reasoning & Digital Literacy)*  
> Gelar Karya OBE – **Informatika 1A** · Program Studi Informatika · Fakultas Teknik dan Ilmu Komputer (FTIK) · Universitas Pancasakti Tegal · 2026

🔗 **Demo Website (Vercel):** https://netra-digital.vercel.app  
📦 **Repositori GitHub:** https://github.com/HanVian-06/Platform-Literasi-Digital_Project-Obe

---

## Deskripsi & Filosofi NETRA

**"Netra"** berarti mata atau kejernihan pandang, sekaligus merujuk pada **"Net"** sebagai ruang internet. **NETRA (Nalar Etis & Literasi Ruang Maya)** hadir sebagai ruang belajar mandiri bagi mahasiswa dan masyarakat umum untuk melihat informasi secara jernih—memilah hoaks, menjaga keamanan siber, menerapkan etika digital berlandaskan Pancasila, dan melatih ketelitian lewat kuis interaktif berperingkat lintas perangkat.

Seluruh kode dibangun **100% menggunakan teknologi web dasar murni** (**HTML5, CSS3, Vanilla JavaScript ES Modules, dan Firebase Modular SDK via CDN**) tanpa framework, tanpa TypeScript, tanpa bundler Vite, dan tanpa Tailwind CLI sehingga struktur berkas (`index.html`, `css/style.css`, `js/app.js`, `js/quiz.js`, `js/firebase.js`, `js/data/`, serta `firestore.rules`) tetap ringan, transparan, dan mudah dipelajari maupun dipresentasikan selaras **CPMK Semester 1**.

Tampilan antarmuka NETRA mengusung konsep **Publikasi Digital Editorial Minimalis** dengan **Mode Terang sebagai tampilan bawaan**, dukungan **Mode Gelap**, **5 pilihan palet warna minimalis** pada menu pojok kanan atas, **simbol geometris mata/lensa kejernihan (NETRA)**, **14 ilustrasi vektor SVG editorial kustom** (~46 KB total), animasi transisi berbasis GPU 60fps (`transform` & `opacity`), dwi-bahasa (**Indonesia & English**), dukungan **Progressive Web App (PWA)**, aturan keamanan database siap pakai (`firestore.rules`), serta **fallback lokal otomatis (`localStorage`)** saat offline.

---

## Teknologi yang Digunakan (Tech Stack)

- **HTML5 Semantik (`index.html`)**: Struktur semantik bersih dengan satu landmark `<main>`, tautan lompat aksesibilitas (`skip-link`), atribut ARIA lengkap, `viewport-fit=cover`, dan metadata PWA NETRA.
- **CSS3 Murni (`css/style.css`)**: Sistem token variabel CSS (*custom properties*) untuk **5 palet warna × Mode Terang & Gelap**, tipografi editorial tiga peran (`Newsreader`, `Instrument Sans`, `IBM Plex Mono`), CSS Grid & Flexbox fluida lintas perangkat (HP, tablet, laptop, PC layar lebar), serta koreografi animasi ringan yang menghormati `prefers-reduced-motion`.
- **Vanilla JavaScript & ES Modules (`js/app.js`, `js/quiz.js`, `js/data/*.js`)**: Manipulasi DOM murni, pengacakan **Fisher-Yates**, pencarian instan kamus istilah, `IntersectionObserver` scroll-reveal, bilah progres baca (`requestAnimationFrame`), serta persistensi `localStorage`.
- **Firebase Modular SDK via CDN & Security Rules (`js/firebase.js`, `firestore.rules`)**: Integrasi langsung **Cloud Firestore** (`leaderboard_20`, `leaderboard_15`, `leaderboard_10` dengan `limit(10)`) dan **Firebase Authentication (Google Sign-In)** melalui CDN resmi `https://www.gstatic.com/firebasejs/11.4.0/` tanpa tahap *build*, dilengkapi aturan keamanan ketat di `firestore.rules`.

---

## Sistem Desain, 5 Palet Warna, & Identitas Visual NETRA

### 1. Identitas Editorial & Tipografi
- **Judul & Display:** `Newsreader` (serif editorial dengan optical sizing) untuk judul halaman, artikel, dan sorotan utama.
- **Antarmuka & Teks Bacaan:** `Instrument Sans` yang lega dan bersih untuk paragraf panjang maupun kontrol UI.
- **Indeks, Timer, & Peringkat:** `IBM Plex Mono` (`tabular-nums`) untuk penomoran `01–10`, penghitung durasi kuis, pintasan tombol `1–4`, dan angka papan peringkat.

### 2. Pilihan 5 Palet Warna Minimalis (Menu Pojok Kanan Atas `☰`)
Pengunjung dapat memilih palet warna secara langsung kapan saja (tersimpan otomatis di `localStorage` pada kunci `pldm_palette_v1`), masing-masing telah disetel kontrasnya (WCAG AA) untuk **Mode Terang (bawaan)** maupun **Mode Gelap**:

| No | Nama Palet | Kunci (`data-palette`) | Karakter & Aksen |
| :-: | :--- | :--- | :--- |
| 1 | **Terracotta** *(Bawaan)* | `terracotta` | Kertas hangat (`#f6f3ec`) / Obsidian (`#141210`) + aksen *Terracotta* (`#b43e18` / `#e06a41`) |
| 2 | **Forest Sage** | `sage` | Alabaster lembut (`#f3f5f1`) / Spruce gelap (`#101512`) + aksen *Deep Pine* (`#1f6a4a` / `#52b788`) |
| 3 | **Editorial Cobalt** | `cobalt` | Chalk bersih (`#f4f5f7`) / Midnight Slate (`#101218`) + aksen *Swiss Cobalt* (`#1e40af` / `#6088f8`) |
| 4 | **Deep Plum** | `plum` | Ivory halus (`#f6f3f6`) / Obsidian Plum (`#151116`) + aksen *Mulberry* (`#7e2e6d` / `#cb73b7`) |
| 5 | **Monochrome** | `monochrome` | Bone arsitektural (`#f5f5f4`) / Carbon (`#111111`) + aksen *Graphite* (`#262626` / `#e5e5e5`) |

### 3. Logo Mark Mata/Lensa NETRA & Aset Ilustrasi SVG Kustom
- **Logo Mark & Ikon Aplikasi Terpadu (NETRA):** `icon.svg`, `apple-touch-icon.png` (`180×180`), `pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, serta ikon inline pada navbar memakai **simbol geometris minimalis mata / lensa kejernihan (Netra)** yang menyatu dengan palet warna tema di Mode Terang maupun Mode Gelap.
- **14 Ilustrasi Vektor SVG Kustom (`assets/images/*.svg`)**: Seluruh ilustrasi memakai rasio presisi `16:10` (`viewBox="0 0 800 500"`) dengan total ukuran sangat ringan (~46 KB untuk seluruh 14 berkas) — terdiri atas ilustrasi Hero adaptif tema (`hero-literasi-light.svg` & `hero-literasi-dark.svg`), ilustrasi Etika Pancasila adaptif tema (`etika-pancasila-light.svg` & `etika-pancasila-dark.svg`), dan 10 ilustrasi kontekstual khusus tiap artikel.

---

## Fitur Utama NETRA

1. **Halaman Pembuka (*Editorial Folio*) & Ganti Nama Tersinkronisasi (`clientId`)**
   - Halaman pembuka bersih bertajuk *"Melihat Jernih di Ruang Digital"* berbingkai dua panel di desktop dan ringkas satu layar di ponsel; pengunjung langsung masuk ke NETRA tanpa registrasi akun dan memperoleh `clientId` perangkat di `localStorage`, dilengkapi footer kolofon terpusat dwi-bahasa (`© 2026 Informatika 1A · FTIK Universitas Pancasakti Tegal` / `© 2026 Informatics 1A · FTIK Universitas Pancasakti Tegal`).
   - Nama dapat diubah kapan saja lewat tombol ikon **Ganti Nama / Keluar** di samping **Nama User** pada menu pojok kanan atas (`☰`); seluruh rekor skor milik `clientId` tersebut di ketiga papan peringkat otomatis ikut menyesuaikan.
2. **Beranda Editorial Responsif Lintas Perangkat**
   - **Hero Berdampingan di Semua Layar:** Judul *"Melihat Jernih di Ruang Digital"* tampil berdampingan dengan ilustrasi editorial kustom baik di HP Android/iOS, tablet, maupun laptop/PC.
   - **Tentang NETRA (di Atas Ruang Materi):** Esai ringkas mengenai filosofi nama *Netra*, tujuan hadirnya ruang belajar ini, dan gambaran cakupan empat pilar utamanya tersusun langsung setelah Hero dalam lebar bacaan optimal (`66ch`).
   - **4 Pilar Ruang Materi Minimalis:** Kartu bergaris tipis yang tersusun 1 kolom di HP, simetris `2×2` di tablet, dan grid asimetris `12 kolom` (`7/5` + `5/7`) di laptop/PC.
3. **10 Artikel Panduan & 10 Kamus Istilah + Pencarian Instan (`js/data/artikel.js`, `js/data/istilah.js`)**
   - Tab switcher halus (`Artikel | Kamus`) dengan indikator geser dan tata letak majalah bersih: **Artikel #01 tampil sebagai Cover Story horizontal penuh** di desktop diikuti grid `3×3` simetris (`#02–#10`), `2×5` di tablet, dan `1 kolom` di HP.
   - Halaman baca detail dilengkapi **bilah progres baca tipis** di bagian bawah header, daftar periksa praktis, serta tautan rujukan resmi aktif (Kemkomdigi/LiterasiDigital.id, BSSN, MAFINDO/TurnBackHoax.id, Google Fact Check Explorer, JDIH UU PDP No. 27/2022, DJKI UU Hak Cipta No. 28/2014, Permendikbudristek No. 39/2021, UNICEF Indonesia, SAFEnet, CISA, Creative Commons, United Nations) dalam ID & EN.
   - Tab **Kamus** menyediakan 10 entri istilah penting (*Phishing, Doxing, Echo Chamber, Clickbait, Deepfake, Cyberbullying, Jejak Digital, 2FA, Misinformasi vs Disinformasi, Social Engineering*) lengkap dengan pencarian *real-time* yang langsung tampil responsif di desktop maupun HP (tanpa jeda *scroll-reveal* dan tombol hapus `×` tunggal yang bersih), ragam modus, kasus di lapangan, dan langkah pencegahan.
4. **Etika Ruang Digital & Pancasila (`js/data/etika.js`)**
   - Eksplorasi 5 Sila Pancasila menggunakan **Split-Index Vertikal** pada tablet lanskap & desktop (`>= 860px`) serta tab horizontal geser pada layar HP, disertai kartu berdampingan **3 Hak & 3 Kewajiban Warga Digital** (ID & EN).
5. **Kuis Uji Pemahaman 3 Mode & 3 Papan Peringkat Real-Time (`js/data/kuis.js`)**
   - Bank **90 soal** (40 soal artikel, 30 soal kamus, 20 soal etika Pancasila) dalam ID & EN dengan 3 pilihan paket: **10 Soal**, **15 Soal**, dan **20 Soal**.
   - **3 Papan Peringkat Top 10** tampil dalam 1 kolom di HP, simetris `2+1` di tablet, dan **3 kolom sejajar** (`Mode 20 Soal`, `Mode 15 Soal`, `Mode 10 Soal`) di layar lebar (`>= 1120px`).
   - **Sistem Peringkat Akurasi + Kecepatan:** Diurutkan dari skor benar tertinggi, lalu durasi tercepat (`rankScore = score * 100000 - durationSeconds`, durasi divalidasi `1–7200` detik selaras `firestore.rules`, dan bila seri identik, peraih lebih awal tetap unggul).
   - **3 Pengaman Database:** Pembatasan `limit(10)` per koleksi, validasi ketat `firestore.rules` (publik hanya membaca/menulis skor valid dengan `clientId == entryId` & mengubah nama milik sendiri; hanya Admin terverifikasi yang boleh menghapus), serta pengunci anti-spam per sesi (`isSubmittingScore`) dan fallback otomatis `localStorage`.
6. **Pintu Masuk Khusus Admin (`#admin`) & Menu Publik Bersih**
   - Menu pojok kanan atas (`☰`) untuk pengunjung umum hanya menampilkan **Nama User (+ tombol ikon ganti nama/keluar)**, **Tampilan (Mode Terang/Gelap)**, **Palet Warna (5 ikon titik warna solid minimalis)**, dan **Bahasa (Indonesia/English)**.
   - Login Admin diakses khusus melalui hash URL `#admin` (mis. `https://netra-digital.vercel.app/#admin`), memunculkan modal **Akses Admin NETRA** dengan Google Sign-In. Hanya akun Admin terverifikasi (`firebaseConfig.adminEmail` atau koleksi `admins/{uid}`) yang dapat mengaktifkan tombol **Reset** di ketiga papan peringkat dan melihat status **Admin Aktif + Keluar Admin** di menu.
7. **Animasi Halus 60fps & Dukungan PWA Offline**
   - Seluruh animasi (stagger Hero, *scroll-reveal* `IntersectionObserver`, *cascade* opsi kuis, indikator tab, pop-in menu & modal, serta bilah progres baca) hanya menganimasikan properti GPU (`transform` & `opacity`) dan otomatis disederhanakan pada perangkat dengan `prefers-reduced-motion`.

---

## Cara Menjalankan Proyek Secara Lokal

Karena NETRA adalah **website statis murni (HTML5 + CSS3 + Vanilla JS ES Modules)**, tidak diperlukan langkah *install*, *build*, atau *bundler*. Cukup jalankan server HTTP lokal agar browser mengizinkan pemuatan ES Modules (`type="module"`):

### Opsi 1 — VS Code Live Server (Paling Praktis)
- Buka folder proyek di Visual Studio Code, lalu klik kanan `index.html` → **Open with Live Server**.

### Opsi 2 — Python 3
```bash
# Jalankan server lokal pada port 3000 (bisa diakses di http://localhost:3000)
python -m http.server 3000
# atau di macOS / Linux:
python3 -m http.server 3000
```

### Opsi 3 — Node.js (`npx`, tanpa perlu `package.json`)
```bash
npx serve -l 3000
```

> **Catatan:** Membuka `index.html` langsung lewat protokol `file://` akan diblokir oleh kebijakan CORS browser untuk berkas ES Modules. Gunakan salah satu server HTTP di atas, dan untuk membuka dari HP di jaringan Wi-Fi yang sama cukup akses `http://<IP-Lokal-Laptop>:3000`.

---

## Cara Setup Firebase, Keamanan `firestore.rules`, & Deploy

Agar **3 Papan Peringkat Real-Time lintas perangkat** dan **Login/Logout Admin NETRA** aktif secara online:

### 1. Siapkan Proyek Firebase (Gratis / Spark Plan)
1. Buka [Firebase Console](https://console.firebase.google.com/) → **Create a project**.
2. Aktifkan **Firestore Database**:
   - **Build → Firestore Database → Create database → Production mode** (pilih region terdekat, mis. `asia-southeast2`).
3. Terapkan **Firestore Security Rules** dari berkas [`firestore.rules`](./firestore.rules):
   - Buka tab **Firestore Database → Rules**.
   - Salin seluruh isi `firestore.rules` dari repositori ini ke editor Rules.
   - Sesuaikan email admin pada fungsi `isAdmin()` (`request.auth.token.email == '...'`) agar sama dengan akun Google Admin Anda (atau buat dokumen `admins/{uid}` dengan field `{ role: "admin" }`).
   - Klik **Publish**.

### 2. Ringkasan Proteksi & Skema Koleksi (`firestore.rules`)

Berkas [`firestore.rules`](./firestore.rules) melindungi tiga koleksi papan skor (`leaderboard_10`, `leaderboard_15`, `leaderboard_20`) dan koleksi `admins/{uid}` dengan aturan berikut:

| Operasi | Hak Akses & Validasi di `firestore.rules` |
| :--- | :--- |
| **`read`** (`leaderboard_*`) | Terbuka untuk publik (membaca daftar peringkat Top 10 tanpa login). |
| **`create`** (`leaderboard_*`) | Wajib ID dokumen valid (`^[a-zA-Z0-9_-]+$`, panjang 2–64), **`clientId == entryId`** (mencegah spam dokumen acak), memuat **tepat 9 field**, `mode == totalQuestions`, `score` `0..mode`, `percentage` `0..100`, `time` `1..7200` detik, dan rumus **`rankScore == score * 100000 - time`**. |
| **`update`** (`leaderboard_*`) | Diizinkan hanya pada 2 kondisi ketat: **(a) Ganti nama** — hanya field `name` yang berubah sementara `clientId`, `score`, `time`, `rankScore`, dll. tidak berubah; atau **(b) Rekor lebih baik** — `clientId` & `mode` tetap sama serta `rankScore` meningkat. |
| **`delete`** (`leaderboard_*`) | **Khusus Admin** yang login Google dengan email terverifikasi (cocok dengan email di `isAdmin()` atau memiliki dokumen `admins/{uid}` dengan `role == 'admin'`). |
| **`admins/{uid}`** | Hanya dapat dibaca oleh pemilik `uid` sendiri (`allow write: if false`; dikelola manual lewat Firebase Console). |
| **Path Lain (`/{document=**}`)** | Ditolak secara default (`allow read, write: if false`). |

**Skema 9 Field Wajib pada Dokumen `leaderboard_{10,15,20}/{clientId}`:**
`clientId` (`string`), `name` (`string`, 2–40 karakter), `score` (`int`), `totalQuestions` (`int`), `percentage` (`int`), `time` (`int`, 1–7200 detik), `rankScore` (`int`), `mode` (`int`: `10` | `15` | `20`), dan `createdAt` (`string` ISO-8601).

### 3. Aktifkan Authentication (Google Sign-In) & Isi `js/firebase.js`
1. Di Firebase Console, buka **Build → Authentication → Get started → Sign-in method → Google → Enable → Save**.
2. Setelah deploy, tambahkan domain website pada **Authentication → Settings → Authorized domains**.
3. Salin konfigurasi Web App dari **Project Settings → Your apps → Web (`</>`)**, lalu isi objek `firebaseConfig` di bagian atas `js/firebase.js`:
```javascript
var firebaseConfig = {
  apiKey: 'AIzaSy...',
  authDomain: 'nama-proyek.firebaseapp.com',
  projectId: 'nama-proyek',
  storageBucket: 'nama-proyek.firebasestorage.app',
  messagingSenderId: '1234567890',
  appId: '1:1234567890:web:abcdef123456',
  adminEmail: 'admin@contoh.com',
};
```
*(Bila dibiarkan kosong, NETRA tetap berjalan lancar penuh dalam Mode Lokal `localStorage`.)*

### 4. Deploy ke Vercel atau GitHub Pages
- **Vercel**: Impor repositori GitHub di [vercel.com](https://vercel.com) → **Framework Preset: Other**, kosongkan *Build Command*, isi *Output Directory* `.` → **Deploy**.
- **GitHub Pages**: **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/ (root)`)** → **Save**.

---

## Struktur Folder Proyek

```text
Platform-Literasi-Digital_Project-Obe/
├── index.html                        # Kerangka HTML5 semantik NETRA (Onboarding, Header, Popover 5 Palet, Modal, Footer)
├── css/
│   └── style.css                     # CSS3 murni (5 palet × Terang/Gelap, grid fluida, & animasi GPU 60fps)
├── js/
│   ├── app.js                        # Render DOM NETRA, routing, 5 palet warna, scroll-reveal, reading bar, & event
│   ├── quiz.js                       # Mesin kuis (Fisher-Yates, computeRankScore, evaluasi, & storage prefs)
│   ├── firebase.js                   # Koneksi Firestore & Google Auth via CDN + fallback lokal otomatis
│   └── data/                         # Modul data statis lengkap (ES Modules — ID & EN)
│       ├── artikel.js                # 10 artikel literasi digital + daftar periksa & rujukan resmi
│       ├── istilah.js                # 10 entri kamus istilah + modus, kasus lapangan, & pencegahan
│       ├── etika.js                  # 5 Sila Pancasila digital + 3 Hak & 3 Kewajiban warga digital
│       ├── kuis.js                   # Bank 90 soal kuis + opsi jawaban, kunci, & pembahasan
│       └── terjemahan.js             # Kamus label antarmuka dwi-bahasa NETRA (ID & EN)
├── assets/
│   └── images/                       # 14 ilustrasi vektor SVG editorial kustom (Hero, Etika, 10 Artikel)
│       ├── hero-literasi-light.svg   # Ilustrasi Hero Mode Terang
│       ├── hero-literasi-dark.svg    # Ilustrasi Hero Mode Gelap
│       ├── etika-pancasila-light.svg # Ilustrasi Etika Pancasila Mode Terang
│       ├── etika-pancasila-dark.svg  # Ilustrasi Etika Pancasila Mode Gelap
│       └── artikel-*.svg             # 10 ilustrasi kontekstual khusus tiap artikel
├── firestore.rules                   # Aturan keamanan Firestore (Publik Read/Write Valid, Admin-Only Delete)
├── manifest.json                     # Web App Manifest PWA NETRA (theme_color & daftar ikon SVG/PNG)
├── sw.js                             # Pembersih otomatis cache Service Worker lama
├── icon.svg                          # Ikon vektor utama NETRA (simbol mata/lensa kejernihan)
├── apple-touch-icon.png              # Ikon iOS Home Screen NETRA (180×180)
├── pwa-192x192.png                   # Ikon PWA NETRA (192×192)
├── pwa-512x512.png                   # Ikon PWA NETRA resolusi tinggi (512×512)
├── pwa-maskable-512x512.png          # Ikon adaptif maskable Android NETRA (512×512)
└── README.md                         # Dokumentasi proyek NETRA
```

---

## Flowchart Alur Aplikasi & Mesin Kuis NETRA

### 1. Alur Navigasi, Personalisasi Tampilan, & Akses Admin

```mermaid
flowchart TD
    A[Buka NETRA index.html<br/>Default Mode Terang + Palet Terracotta] --> B{Nama sudah tersimpan<br/>di localStorage?}
    B -- Belum --> C[Halaman Pembuka NETRA<br/>#screen-onboarding]
    C --> D[Validasi & Simpan Nama + clientId Perangkat]
    D --> E[Beranda: Hero -> Tentang NETRA -> Ruang Materi]
    B -- Sudah --> E

    E --> F[Pustaka: Artikel & Kamus]
    E --> G[Etika Ruang Digital & Pancasila]
    E --> H[Uji Pemahaman & 3 Papan Peringkat]
    E --> I[Menu Pojok Kanan Atas ☰<br/>Ganti Nama · Terang/Gelap · 5 Palet Warna · ID/EN]
    E --> J[URL Khusus #admin<br/>Modal Akses Admin NETRA]

    F --> F1[Tab Artikel: Cover Story + 9 Kartu] --> F1a[Detail Artikel + Bilah Progres Baca + Rujukan]
    F --> F2[Tab Kamus: 10 Istilah + Search Instan] --> F2a[Detail Istilah + Modus & Kasus]
    G --> G1[Split-Index Sila 1 s.d. 5 + 3 Hak & 3 Kewajiban]
    J --> J1{Akun Google Admin<br/>Terverifikasi?}
    J1 -- Ya --> J2[Tutup Modal, Bersihkan #admin, Aktifkan Reset<br/>+ Tampilkan Admin Aktif & Keluar di Menu]
    J1 -- Tidak --> J3[Pesan Error di Modal Hilang Otomatis 4 Detik]
```

### 2. Alur Mesin Kuis 3 Mode & Sinkronisasi Papan Peringkat

```mermaid
flowchart TD
    S[Halaman Uji Pemahaman NETRA + 3 Papan Peringkat<br/>Mode 20 · Mode 15 · Mode 10 Soal] --> M[Pilih Paket: 10, 15, atau 20 Soal]
    M --> T[Klik Mulai]
    T --> U[Muat Riwayat ID Soal Terakhir dari localStorage]
    U --> V[Acak Bank 90 Soal dengan Fisher-Yates<br/>Prioritaskan Soal Belum Muncul]
    V --> W[Ambil N Soal & Acak Opsi Pilihan Ganda]
    W --> X[Tampilkan Soal + Timer Detik + Pintasan 1-4]
    X --> Y[Peserta Memilih Jawaban -> Lanjut Otomatis]
    Y --> Q{Sudah Soal Terakhir?}
    Q -- Belum --> X
    Q -- Sudah --> R[Kunci Anti-Spam & Evaluasi Skor + Durasi]
    R --> K[Hitung rankScore = score × 100000 - durationSeconds]
    K --> L{Skor Lebih Tinggi ATAU<br/>Skor Sama Lebih Cepat?}
    L -- Ya --> L1[Simpan ke Firestore Top 10 via firestore.rules<br/>+ Cache localStorage]
    L -- Tidak --> L2[Pertahankan Rekor Terbaik Sebelumnya]
    L1 --> Z[Ringkasan Skor, Peringkat, & Pembahasan Lengkap]
    L2 --> Z
```

---

## Penjelasan Fungsi-Fungsi Utama dalam Kode

| File | Fungsi Utama | Peran & Cara Kerja |
| :--- | :--- | :--- |
| `js/quiz.js` | `shuffleItems(items, rng)` | Mengacak array menggunakan algoritma **Fisher-Yates** mundur tanpa mengubah array sumber. |
| `js/quiz.js` | `selectRandomQuestions(pool, count, rng, recentIds)` | Memilih 10, 15, atau 20 soal dari bank 90 soal dengan memprioritaskan soal baru lalu mengacak posisi opsi. |
| `js/quiz.js` | `computeRankScore(score, durationSeconds)` & `isBetterScore` | Menghitung skor komposit `score * 100000 - durationSeconds` agar skor seri diselesaikan otomatis oleh waktu tercepat. |
| `js/quiz.js` | `evaluateQuiz(questions, answers, language)` | Mengevaluasi jawaban peserta, menghitung jumlah benar serta persentase, dan menyusun pembahasan tiap nomor. |
| `js/quiz.js` | `loadPalette` / `savePalette` & `loadTheme` / `saveTheme` | Menyimpan preferensi **Mode Terang (bawaan)/Gelap** serta pilihan **5 palet warna** ke `localStorage`. |
| `js/quiz.js` | `recordLeaderboardEntry` & `renameLeaderboardEntriesByClientId` | Menyimpan 1 rekor terbaik per `clientId` dan menyinkronkan perubahan nama ke seluruh papan peringkat. |
| `js/quiz.js` | `filterGlossaryTerms(terms, query)` | Mencari istilah kamus secara *case-insensitive* pada istilah, kategori, definisi, modus, kasus, dan tips pencegahan. |
| `js/firebase.js` | `subscribeCloudLeaderboards`, `saveScoreToCloud`, `renameAcrossCloud` | Mengambil Top 10 dari Firestore (`limit(10)`) via Firebase CDN dengan fallback otomatis ke `localStorage`. |
| `js/firebase.js` | `loginAdmin`, `logoutAdmin`, `setAuthError` | Mengelola autentikasi Google Admin NETRA dan menghapus pesan error secara otomatis setelah 4 detik. |
| `js/app.js` | `applyPaletteToDocument`, `initScrollReveal`, `updateReadingProgressBar` | Mengatur 5 palet warna dinamis + `<meta name="theme-color">`, animasi *scroll-reveal* GPU, dan bilah progres baca. |
| `js/app.js` | `renderCurrentPage`, `renderHomeView`, `renderArticlesView`, `renderEthicsView`, `renderQuizView` | Merender seluruh antarmuka dinamis berbasis DOM murni sesuai rute, bahasa, dan state aktif. |

---

## Keterkaitan Proyek dengan 5 Mata Kuliah (OBE Semester 1)

| No | Mata Kuliah | Keterkaitan & Implementasi pada NETRA |
| :-: | :--- | :--- |
| 1 | **Pendidikan Literasi** | Penyajian 10 artikel literasi digital (4 pilar, cek fakta lateral, UU PDP, 2FA, deepfake, sitasi) serta 10 kamus istilah bersumber lembaga resmi aktif. |
| 2 | **Pendidikan Pancasila & PKn** | Halaman **Etika Ruang Digital** yang menjabarkan implementasi Sila 1–5 di lingkungan kampus, 3 Hak & 3 Kewajiban warga digital, serta 20 soal kuis etika Pancasila. |
| 3 | **Pengantar Informatika** | Penerapan arsitektur web statis murni (HTML5, CSS3, ES Modules, PWA, NoSQL Cloud Firestore, Google OAuth, serta Firestore Security Rules), keamanan siber, dan literasi AI (*deepfake*). |
| 4 | **Pengenalan Pemrograman** | Penerapan dasar JavaScript murni: variabel, fungsi modular, objek/array di `js/data/`, manipulasi DOM (`getElementById`, *event delegation*), dan penyimpanan `localStorage`. |
| 5 | **Algoritma & Dasar Pemrograman** | Implementasi pengacakan **Fisher-Yates**, antrian anti-pengulangan soal, skor peringkat komposit (`computeRankScore`), pencarian teks kamus, dan pengurutan stabil papan peringkat. |

---

## 15 Pertanyaan yang Mungkin Ditanyakan Dosen/Juri & Jawabannya

1. **Apa arti nama NETRA dan latar belakang dibuatnya proyek ini?**  
   "Netra" berarti mata atau kejernihan pandang, sekaligus merujuk pada "Net" (ruang internet). Mahasiswa dan masyarakat sangat aktif di grup chat serta media sosial, namun masih rentan terhadap hoaks, jebakan file `.apk`/phishing, kebocoran data, dan perundungan daring. NETRA hadir sebagai ruang belajar ringkas, terverifikasi, dan nyaman diakses dari HP maupun laptop.

2. **Mengapa NETRA dibangun dengan HTML5, CSS3, dan Vanilla JavaScript murni tanpa framework?**  
   Agar selaras dengan capaian pembelajaran (CPMK) Semester 1, sehingga seluruh struktur semantik HTML5, sistem desain variabel CSS3, manipulasi DOM, perulangan, percabangan, dan struktur data dapat dijelaskan secara langsung tanpa abstraksi framework maupun *bundler*.

3. **Bagaimana cara menghubungkan Vanilla JavaScript ke Firebase tanpa npm bundler?**  
   Melalui **Firebase Modular SDK via CDN resmi Google** (`https://www.gstatic.com/firebasejs/11.4.0/...`) di dalam `js/firebase.js`, sehingga Firestore dan Google Sign-In langsung berjalan di browser.

4. **Mengapa logo dan seluruh ilustrasi NETRA dibuat dalam format SVG kustom?**  
   Logo geometris mata/lensa (`icon.svg`) dan seluruh 14 ilustrasi SVG memiliki total ukuran sangat ringan (~46 KB untuk seluruh ilustrasi), selalu tajam di layar Retina/4K, bebas terpotong berkat rasio presisi `16:10`, dan adaptif terhadap Mode Terang maupun Mode Gelap.

5. **Bagaimana cara kerja fitur 5 palet warna minimalis dan Mode Terang/Gelap?**  
   Seluruh warna dikendalikan lewat variabel CSS pada `html[data-palette="..."]` dan `html.dark`. Pengunjung memulai di **Mode Terang** secara bawaan, lalu dapat beralih tema atau memilih salah satu dari 5 palet (*Terracotta, Forest Sage, Editorial Cobalt, Deep Plum, Monochrome*) melalui menu pojok kanan atas (`☰`); pilihan tersimpan di `localStorage` dan dimuat sebelum render pertama agar tidak berkedip.

6. **Bagaimana papan peringkat lintas perangkat bekerja tanpa pembuatan akun?**  
   Saat pengunjung mengisi nama di layar pembuka NETRA, perangkat otomatis menerima `clientId` unik di `localStorage`. Skor kuis dikirim dengan `clientId` tersebut sehingga setiap perangkat menyimpan 1 rekor terbaik per mode.

7. **Apa yang terjadi jika pengguna mengganti nama melalui menu pojok kanan atas?**  
   Fungsi `renameLeaderboardEntriesByClientId` dan `renameAcrossCloud` memperbarui nama pada seluruh entri milik `clientId` perangkat tersebut di ketiga papan peringkat tanpa memengaruhi peserta lain.

8. **Bagaimana cara menjaga database agar hemat kuota dan aman saat ramai diakses?**  
   Diterapkan 3 lapis pengaman: query `limit(10)` di tiap koleksi papan peringkat, validasi ketat pada `firestore.rules` (wajib `clientId == entryId`, tepat 9 field, menolak manipulasi `rankScore`, serta membatasi `delete` khusus Admin), dan pengunci anti-spam per sesi (`isSubmittingScore`).

9. **Bagaimana cara mencegah hasil seri memperebutkan peringkat #1?**  
   Peringkat memakai rumus `rankScore = score * 100000 - durationSeconds`, sehingga peserta dengan jumlah benar sama yang menyelesaikannya lebih cepat otomatis berada di atas (dan bila skor + durasi identik, peraih lebih awal tetap di atas).

10. **Mengapa kuis dibagi menjadi 3 mode (10, 15, dan 20 soal) dengan 3 papan peringkat terpisah?**  
    Agar pengunjung dapat memilih durasi sesuai waktu luang—sesi singkat (10), standar (15), atau penuh (20)—dengan standar peringkat yang adil di masing-masing mode.

11. **Siapa yang bisa mereset papan peringkat dan bagaimana aksesnya?**  
    Hanya Admin terverifikasi yang masuk melalui URL hash khusus `#admin` (mis. `https://netra-digital.vercel.app/#admin`) dengan akun Google terdaftar. Menu publik tetap bersih tanpa tombol login admin; bagian **Admin Aktif + Keluar Admin** baru muncul setelah login sukses.

12. **Dari mana sumber materi artikel dan kamus istilah NETRA diambil?**  
    Seluruh materi disusun dari rujukan resmi aktif yang terverifikasi (Kemkomdigi/LiterasiDigital.id, BSSN, MAFINDO/TurnBackHoax.id, Google Fact Check Explorer, Liputan6 Cek Fakta, ANTARA Anti-Hoaks, JDIH UU PDP No. 27/2022, DJKI UU Hak Cipta No. 28/2014, Permendikbudristek No. 39/2021, UNICEF Indonesia, SAFEnet, CISA, Creative Commons, dan United Nations).

13. **Bagaimana algoritma pengacakan soal mencegah soal yang sama terus muncul?**  
    `shuffleItems` mengacak bank **90 soal** memakai **Fisher-Yates**, kemudian `selectRandomQuestions` menyaring ID soal sesi sebelumnya dari `localStorage` dan ikut mengacak urutan opsi A/B/C/D.

14. **Bagaimana performa animasi dijaga tetap lancar di HP kelas menengah?**  
    Semua animasi hanya menggerakkan properti GPU (`transform` dan `opacity`), memakai `IntersectionObserver` sekali-jalan (`once: true`) dan `requestAnimationFrame` untuk bilah progres baca, serta otomatis berhenti pada perangkat dengan preferensi `prefers-reduced-motion`.

15. **Bagaimana jika koneksi internet putus atau Firebase belum dikonfigurasi?**  
    NETRA otomatis memakai **fallback `localStorage`**: seluruh 10 artikel, 10 kamus istilah, etika Pancasila, 5 palet warna, dan kuis 90 soal beserta 3 papan peringkat tetap berfungsi normal secara offline.
