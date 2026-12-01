/* Data 10 Kamus Istilah Literasi Digital (Bahasa Indonesia & Inggris — ES Module) */
export const GLOSSARY_DATA = {
  "id": [
    {
      "id": "istilah-phishing",
      "category": "Keamanan Siber",
      "readMinutes": 4,
      "term": "Phishing",
      "definition": "Penipuan siber dengan menyamar sebagai pihak tepercaya (seperti bank, kampus, kurir, atau instansi pemerintah) untuk mencuri data sensitif seperti kata sandi, PIN, nomor kartu, dan kode OTP.",
      "overview": [
        "Menurut Badan Siber dan Sandi Negara (BSSN) serta CISA (Cybersecurity and Infrastructure Security Agency), phishing merupakan gerbang serangan siber yang paling umum karena menargetkan kelengahan manusia, bukan sekadar celah teknis perangkat lunak.",
        "Pelaku phishing biasanya menciptakan rasa panik (\"akun Anda akan diblokir dalam 2 jam\") atau umpan menarik (\"bantuan kuota mahasiswa\", \"undian berhadiah\") agar korban segera mengeklik tautan tiruan atau memasang file berbahaya tanpa mengecek keaslian pengirim."
      ],
      "variantsTitle": "Jenis-Jenis Serangan Phishing yang Sering Terjadi",
      "variants": [
        {
          "name": "Email Phishing (Massal)",
          "description": "Pengiriman email palsu secara massal memakai logo resmi bank, layanan cloud, atau portal kampus menuju situs tiruan (typosquatting) untuk memanen email dan kata sandi."
        },
        {
          "name": "Spear Phishing (Tertarget)",
          "description": "Serangan yang dirancang khusus untuk satu individu atau organisasi dengan mencantumkan nama asli, jabatan, atau informasi akademik korban agar tampak sangat meyakinkan."
        },
        {
          "name": "Smishing (SMS & WhatsApp Phishing)",
          "description": "Phishing melalui pesan teks SMS atau WhatsApp, misalnya tautan pemberitahuan paket tertahan, perubahan tarif transfer bank, atau hadiah dadakan."
        },
        {
          "name": "Vishing (Voice Phishing)",
          "description": "Penipuan melalui panggilan telepon di mana pelaku mengaku petugas bank, operator seluler, atau admin akademik guna memancing korban menyebutkan kode OTP."
        },
        {
          "name": "Phishing File .APK Berbahaya",
          "description": "Modus yang marak di Indonesia dengan mengirim file aplikasi Android (.apk) berkedok \"Undangan Pernikahan\", \"Surat Tilang\", atau \"Resi Paket\" yang menyadap SMS dan kode OTP."
        },
        {
          "name": "Whaling & Clone Phishing",
          "description": "Whaling menargetkan pimpinan/pejabat tinggi organisasi, sedangkan Clone Phishing menyalin email resmi yang pernah diterima korban lalu mengganti lampiran atau tautannya dengan versi berbahaya."
        }
      ],
      "sampleExample": "Seseorang mengirim tautan situs tiruan berkedok pembaruan akun kampus atau file \"Undangan_Resmi.apk\" lewat WhatsApp untuk mencuri kata sandi email dan menyadap kode OTP.",
      "realCasesTitle": "Contoh Nyata Kasus Phishing di Masyarakat",
      "realCases": [
        "Modus file .apk berkedok \"Undangan Pernikahan Digital\" dan \"Foto Paket Kurir\" lewat WhatsApp yang berkali-kali diperingatkan oleh BSSN dan Polri karena menguras saldo rekening lewat penyadapan SMS OTP.",
        "Pesan berantai berisi situs palsu \"Perubahan Tarif Transfer Antarbank\" yang meminta nasabah mengisi nomor kartu ATM, PIN, dan kode OTP di formulir tiruan.",
        "Email palsu mengatasnamakan admin TI kampus yang mengancam akun email akademik akan dihapus dalam 24 jam jika mahasiswa tidak login ulang melalui tautan mirip domain kampus."
      ],
      "preventionTips": [
        "Periksa alamat URL domain secara teliti sebelum mengetikkan email, kata sandi, atau data perbankan.",
        "Jangan pernah mengunduh atau memasang file berekstensi .apk yang dikirim melalui chat dari nomor tak dikenal.",
        "Rahasiakan kata sandi, PIN, dan kode OTP—pihak resmi bank maupun kampus tidak pernah memintanya.",
        "Aktifkan Autentikasi Dua Faktor (2FA) berbasis aplikasi autentikator untuk melindungi akun meski sandi bocor."
      ],
      "sources": [
        {
          "title": "Imbauan Keamanan Siber & Edukasi Anti-Phishing",
          "publisher": "Badan Siber dan Sandi Negara (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Phishing Guidance: Stopping the Attack Cycle at Phase One",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
        },
        {
          "title": "Modul Aman Bermedia Digital",
          "publisher": "Kementerian Komunikasi dan Digital & Siberkreasi",
          "url": "https://literasidigital.id/buku/modul-aman-bermedia-digital"
        }
      ]
    },
    {
      "id": "istilah-doxing",
      "category": "Privasi & Hak Digital",
      "readMinutes": 4,
      "term": "Doxing",
      "definition": "Tindakan mencari, mengumpulkan, lalu menyebarluaskan data pribadi seseorang ke ruang publik tanpa persetujuan untuk mengintimidasi, mempermalukan, atau membahayakan korban.",
      "overview": [
        "Istilah doxing berasal dari kata \"dropping docs\" (membocorkan dokumen). Di era media sosial, pelaku sering menggabungkan potongan data publik yang tersebar (OSINT) seperti foto lama, tag lokasi, hingga kebocoran data untuk membongkar identitas asli seseorang.",
        "Di Indonesia, penyebaran data pribadi orang lain secara melawan hukum melanggar Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan dapat menimbulkan ancaman keselamatan fisik maupun tekanan psikologis berat bagi korban."
      ],
      "variantsTitle": "Bentuk-Bentuk Doxing yang Kerap Terjadi",
      "variants": [
        {
          "name": "Deanonymization (Pembongkaran Identitas)",
          "description": "Mengungkap nama asli, tempat kuliah, atau tempat kerja pemilik akun anonim tanpa izin saat terjadi perbedaan pendapat di media sosial."
        },
        {
          "name": "Targeting (Penyebaran Kontak & Alamat)",
          "description": "Mempublikasikan nomor ponsel pribadi, alamat rumah, pelat kendaraan, atau lokasi real-time agar massa daring meneror korban secara langsung."
        },
        {
          "name": "Delegitimization (Pembocoran Data Sensitif)",
          "description": "Membocorkan riwayat pribadi, catatan keuangan, foto KTP/KTM, atau percakapan privat untuk merusak reputasi akademik maupun profesional korban."
        }
      ],
      "sampleExample": "Saat terjadi perdebatan di media sosial, sebuah akun mengunggah nomor ponsel pribadi, alamat rumah, dan foto KTM mahasiswa lain tanpa persetujuan.",
      "realCasesTitle": "Contoh Nyata Kasus Doxing",
      "realCases": [
        "Penyebaran foto KTP, nomor HP, dan alamat rumah seseorang di platform X/TikTok oleh warganet setelah terjadi perselisihan pendapat viral, memicu teror pesan dan telepon dari orang tak dikenal.",
        "Praktik pinjaman daring ilegal yang mengakses daftar kontak lalu menyebarkan foto KTP dan identitas peminjam ke kerabat atau rekan kampus sebagai alat intimidasi.",
        "Laporan SAFEnet mengenai jurnalis dan aktivis muda yang mengalami pembocoran alamat keluarga secara terkoordinasi akibat pemberitaan atau kritik publik."
      ],
      "preventionTips": [
        "Jangan mempublikasikan foto KTP, KTM, nomor telepon pribadi, alamat rumah, atau boarding pass di akun publik.",
        "Pisahkan kata sandi dan gunakan nama pengguna (username) berbeda antara forum publik dan akun sensitif.",
        "Tolak ikut menyebarkan ulang utas atau tangkapan layar yang membocorkan data pribadi orang lain.",
        "Jika menjadi korban doxing, segera dokumentasikan bukti URL dan tangkapan layar, laporkan ke platform, dan hubungi SAFEnet atau pihak berwenang."
      ],
      "sources": [
        {
          "title": "Panduan Hak Digital & Penanganan Doxing di Indonesia",
          "publisher": "SAFEnet (Southeast Asia Freedom of Expression Network)",
          "url": "https://safenet.or.id"
        },
        {
          "title": "Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)",
          "publisher": "JDIH Kementerian Komunikasi dan Digital (Kemkomdigi)",
          "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022"
        }
      ]
    },
    {
      "id": "istilah-echo-chamber",
      "category": "Algoritma & Media Sosial",
      "readMinutes": 4,
      "term": "Echo Chamber",
      "definition": "Lingkungan informasi tertutup—baik di grup pesan maupun media sosial—di mana pendapat yang sama terus dipantulkan berulang kali sehingga sudut pandang atau fakta pembanding nyaris tidak terdengar.",
      "overview": [
        "Echo chamber (ruang gema) terjadi ketika seseorang hanya mengikuti akun, komunitas, atau kanal berita yang sejalan dengan keyakinannya sendiri. Setiap kali opini yang sama diulang banyak orang di lingkungan itu, keyakinan tersebut terasa seolah kebenaran mutlak.",
        "Fenomena ini sering diperkuat oleh algoritma rekomendasi (filter bubble) dan bias konfirmasi (confirmation bias), sehingga pengguna semakin sulit menerima koreksi fakta dan rentan percaya pada hoaks yang sesuai selera kelompoknya."
      ],
      "variantsTitle": "Mekanisme Pembentuk Echo Chamber",
      "variants": [
        {
          "name": "Filter Bubble Algoritmik",
          "description": "Sistem rekomendasi platform (TikTok, Instagram, YouTube) terus menyajikan konten serupa berdasarkan riwayat tontonan dan tanda suka pengguna."
        },
        {
          "name": "Bias Konfirmasi (Confirmation Bias)",
          "description": "Kecenderungan psikologis manusia mencari dan langsung mempercayai informasi yang membenarkan prasangka awal sambil mengabaikan bukti tandingan."
        },
        {
          "name": "Polarisasi Grup Tertutup",
          "description": "Grup percakapan (seperti WhatsApp/Telegram) dengan anggota homogen yang sering menyebarkan narasi sepihak tanpa ada peserta yang berani melakukan cek fakta."
        }
      ],
      "sampleExample": "Karena selalu menyukai dan membagikan unggahan dari satu sudut pandang saja, linimasa media sosial hanya memunculkan pendapat serupa sehingga informasi pembanding hampir tidak pernah terlihat.",
      "realCasesTitle": "Contoh Nyata Echo Chamber di Ruang Digital",
      "realCases": [
        "Menjelang pemilu atau isu kebijakan publik, pengguna media sosial sering hanya melihat potongan video yang memuji satu kubu dan menyerang kubu lain karena interaksi sebelumnya direkam algoritma.",
        "Grup komunitas kesehatan alternatif yang terus meneruskan klaim \"obat herbal penyembuh instan\" dan menolak tautan klarifikasi medis dari dokter atau Kemenkes.",
        "Perdebatan isu kampus di media sosial di mana komentar yang berbeda pandangan langsung diserang massal sehingga diskusi sehat berbasis data menghilang."
      ],
      "preventionTips": [
        "Ikuti beberapa media arus utama kredibel dan kanal cek fakta seperti TurnBackHoax.id atau Liputan6 Cek Fakta agar perspektif tetap seimbang.",
        "Waspadai bias konfirmasi: tetap cek sumber dan data meski suatu berita terasa \"sangat cocok\" dengan opinimu.",
        "Gunakan teknik baca menyamping (lateral reading) di tab baru sebelum menyimpulkan isu yang sedang viral.",
        "Bersihkan riwayat pencarian atau gunakan mode penyamaran sesekali saat melakukan riset topik sensitif."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Panduan Literasi Informasi Global",
          "publisher": "Perserikatan Bangsa-Bangsa (United Nations)",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Modul Etis Bermedia Digital — Kritis di Ruang Media Sosial",
          "publisher": "Kementerian Komunikasi dan Digital (LiterasiDigital.id)",
          "url": "https://literasidigital.id/buku/modul-etis-bermedia-digital"
        }
      ]
    },
    {
      "id": "istilah-clickbait",
      "category": "Literasi Media",
      "readMinutes": 3,
      "term": "Clickbait",
      "definition": "Judul, gambar pratinjau (thumbnail), atau kalimat pengantar yang sengaja dibuat sensasional, berlebihan, atau menggantung semata-mata untuk memancing klik pengguna demi trafik iklan.",
      "overview": [
        "Clickbait memanfaatkan \"curiosity gap\" (celah rasa penasaran)—yakni memberikan informasi yang sengaja dipotong tepat sebelum inti cerita agar pembaca terdorong mengeklik tautan.",
        "Meskipun tidak semua artikel clickbait berisi kebohongan total, judul yang menyesatkan sangat berbahaya karena banyak pengguna media sosial hanya membaca judul lalu langsung membagikan ulang sehingga memicu salah paham massal."
      ],
      "variantsTitle": "Pola & Jenis Clickbait yang Umum Dijumpai",
      "variants": [
        {
          "name": "Curiosity Gap (Judul Menggantung)",
          "description": "Menyembunyikan fakta utama dengan frasa seperti \"Nomor 4 Bikin Kaget!\" atau \"Ternyata Ini Penyebab Aslinya...\" agar pengguna terpaksa membuka halaman."
        },
        {
          "name": "Sensasionalisme & Huruf Kapital Berlebih",
          "description": "Memakai kata hiperbolis (\"HEBOH!\", \"GEGER!\", \"WAJIB TAHU SEBELUM DIHAPUS!\") yang memicu emosi panik atau marah padahal isi berita biasa saja."
        },
        {
          "name": "Thumbnail Manipulatif (Panah Merah / Potongan Di Luar Konteks)",
          "description": "Memasang foto ekspresi terkejut, lingkaran merah, atau kolase foto berbeda peristiwa agar video tampak jauh lebih dramatis dari isi aslinya."
        }
      ],
      "sampleExample": "Sebuah tautan bertuliskan \"Mahasiswa Wajib Tahu! Aturan Kuliah Berubah Besok!\" padahal isinya hanya pengumuman libur rutin atau iklan promosi.",
      "realCasesTitle": "Contoh Nyata Jebakan Clickbait",
      "realCases": [
        "Artikel berita bertajuk \"RESMI! Daftar Daerah yang Dapat Bantuan Tunai Bulan Ini\" yang memecah informasi menjadi 5 halaman penuh iklan sebelum menyebut bahwa program tersebut hanya untuk kriteria sangat terbatas.",
        "Video singkat bertuliskan \"Kabar Duka Artis Ternama Hari Ini\" yang ternyata hanya membahas karakter sinetron atau berita lama bertahun-tahun lalu.",
        "Situs penipuan yang memadukan judul clickbait \"Lowongan Kerja Gaji Tinggi Tanpa Syarat\" untuk mengarahkan mahasiswa ke tautan phishing pengumpul data pribadi."
      ],
      "preventionTips": [
        "Selalu baca isi berita secara utuh dari awal hingga akhir sebelum menyimpulkan atau berkomentar.",
        "Curigai judul dengan tanda seru berlebihan, huruf kapital penuh, atau kalimat yang sengaja menggantung.",
        "Utamakan media pers terverifikasi Dewan Pers yang menerapkan judul informatif sesuai Kode Etik Jurnalistik.",
        "Jangan membagikan ulang tautan yang hanya kamu baca judulnya saja."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Panduan Literasi Media & Informasi",
          "publisher": "Perserikatan Bangsa-Bangsa (United Nations)",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Masyarakat Antifitnah Indonesia — Literasi Judul & Cek Fakta",
          "publisher": "MAFINDO",
          "url": "https://mafindo.or.id"
        }
      ]
    },
    {
      "id": "istilah-deepfake",
      "category": "AI & Manipulasi Media",
      "readMinutes": 4,
      "term": "Deepfake",
      "definition": "Konten video, foto, atau rekaman suara palsu yang direkayasa menggunakan kecerdasan buatan (deep learning) agar tampak dan terdengar sangat meyakinkan seolah tokoh asli berbicara atau bertindak demikian.",
      "overview": [
        "Kata deepfake merupakan gabungan dari \"deep learning\" dan \"fake\". Dengan model AI generatif modern, pelaku cukup mengumpulkan beberapa foto atau cuplikan audio singkat seseorang untuk menciptakan tiruan wajah maupun suara yang sulit dibedakan sekilas.",
        "BSSN dan TurnBackHoax.id (MAFINDO) mencatat lonjakan penyalahgunaan deepfake untuk penipuan finansial, pencatutan nama pejabat/tokoh publik, hingga penipuan panggilan telepon berbasis kloning suara."
      ],
      "variantsTitle": "Jenis-Jenis Manipulasi Deepfake",
      "variants": [
        {
          "name": "Face-Swap Video (Tukar Wajah)",
          "description": "Menempelkan wajah tokoh terkenal atau korban ke tubuh orang lain di dalam video sehingga tampak seolah tokoh tersebut melakukan tindakan tertentu."
        },
        {
          "name": "Lip-Sync Manipulation (Rekayasa Gerak Bibir)",
          "description": "Mengubah gerakan mulut tokoh di video wawancara asli agar sinkron dengan naskah suara palsu, misalnya seolah mempromosikan investasi bodong."
        },
        {
          "name": "Voice Cloning (Kloning Suara AI)",
          "description": "Meniru warna suara dan gaya bicara seseorang—seperti orang tua atau dosen—dari rekaman singkat untuk melakukan penipuan transfer uang darurat lewat telepon."
        }
      ],
      "sampleExample": "Video singkat wajah seorang tokoh publik yang seolah mempromosikan tautan investasi cepat kaya, padahal gerak bibirnya kurang sinkron dan audionya hasil rekayasa AI.",
      "realCasesTitle": "Contoh Nyata Kasus Deepfake",
      "realCases": [
        "Video deepfake mencatut nama dan wajah pejabat negara maupun presenter berita televisi nasional yang seolah mempromosikan situs judi daring dan dana hibah palsu (telah berulang kali dibantah TurnBackHoax.id).",
        "Kasus penipuan kloning suara (AI voice scam) yang meniru suara anggota keluarga seolah mengalami kecelakaan lalu mendesak korban mentransfer uang ke rekening baru.",
        "Manipulasi foto non-konsensual berbasis AI yang merugikan pelajar dan mahasiswa sebagai bentuk kekerasan berbasis gender daring."
      ],
      "preventionTips": [
        "Amati tanda visual janggal: gerak bibir kurang selaras, kedipan mata kaku, pencahayaan wajah tidak rata, dan tepian wajah buram saat menoleh.",
        "Dengarkan intonasi suara—audio AI sering terdengar terlalu datar tanpa jeda napas alami.",
        "Verifikasi klaim video mengejutkan dari tokoh publik melalui akun terverifikasi, TurnBackHoax.id, atau Google Fact Check Explorer.",
        "Jika ada telepon kerabat mendesak minta transfer uang, tutup telepon dulu lalu hubungi balik nomor aslinya atau tanyakan hal rahasia keluarga."
      ],
      "sources": [
        {
          "title": "Arsip Klarifikasi Video & Audio Manipulasi AI",
          "publisher": "TurnBackHoax.id (MAFINDO)",
          "url": "https://turnbackhoax.id"
        },
        {
          "title": "Edukasi Ancaman Rekayasa Sosial & Siber Modern",
          "publisher": "Badan Siber dan Sandi Negara (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Kanal Anti-Hoaks & Klarifikasi Konten Manipulasi",
          "publisher": "LKBN ANTARA News",
          "url": "https://www.antaranews.com/tag/anti-hoaks"
        }
      ]
    },
    {
      "id": "istilah-cyberbullying",
      "category": "Anti-Perundungan",
      "readMinutes": 4,
      "term": "Cyberbullying",
      "definition": "Perundungan yang dilakukan secara berulang menggunakan perangkat digital, media sosial, aplikasi pesan, atau platform gim untuk menakuti, membuat marah, atau mempermalukan korban.",
      "overview": [
        "UNICEF Indonesia menekankan bahwa cyberbullying berbeda dari perundungan tatap muka karena serangannya bisa berlangsung 24 jam tanpa jeda, pelakunya dapat bersembunyi di balik akun anonim, dan jejak penghinaannya mudah disebar ulang oleh banyak orang.",
        "Dampak cyberbullying mencakup stres berkepanjangan, kecemasan sosial, penurunan prestasi akademik, hingga rasa tidak aman di lingkungan kampus jika saksi memilih diam atau ikut menertawakan."
      ],
      "variantsTitle": "Bentuk-Bentuk Cyberbullying yang Sering Muncul",
      "variants": [
        {
          "name": "Harassment & Flaming (Pelecehan & Makian)",
          "description": "Mengirim komentar kasar, body shaming, atau pesan bernada ancaman secara berulang di kolom komentar maupun pesan langsung (DM)."
        },
        {
          "name": "Denigration & Rumor Anonim",
          "description": "Menyebarkan gosip palsu, tangkapan layar yang dipelintir, atau meme yang merendahkan martabat seseorang lewat akun base/anonim."
        },
        {
          "name": "Exclusion (Pengucilan Daring)",
          "description": "Dengan sengaja mengeluarkan atau mengucilkan seorang mahasiswa dari grup diskusi kelas/organisasi guna menjatuhkan mentalnya."
        },
        {
          "name": "Impersonation & Outing",
          "description": "Membuat akun palsu memakai foto korban untuk mempermalukannya, atau membocorkan rahasia pribadi korban ke grup umum."
        }
      ],
      "sampleExample": "Akun anonim mengirim komentar penghinaan fisik secara terus-menerus atau menyebarkan meme yang mempermalukan salah satu mahasiswa di grup angkatan.",
      "realCasesTitle": "Contoh Nyata Cyberbullying di Lingkungan Pelajar & Mahasiswa",
      "realCases": [
        "Penggunaan akun menfess atau akun anonim kampus untuk menyebarkan foto candid mahasiswa disertai komentar body shaming yang memicu hujatan berantai.",
        "Serangan komentar massal di unggahan media sosial seseorang setelah potongan videonya diedit keluar konteks hingga korban terpaksa menutup seluruh akunnya.",
        "Pengucilan dan ejekan berkelanjutan di grup chat tugas kuliah yang menyebabkan korban mengalami kecemasan berat saat hadir di kelas."
      ],
      "preventionTips": [
        "Jangan membalas makian pelaku dengan emosi karena justru memperpanjang eskalasi konflik.",
        "Simpan semua bukti berupa tangkapan layar lengkap dengan tautan (URL) akun pelaku dan waktu kejadian.",
        "Gunakan fitur blokir, batasi komentar, dan laporkan akun pelaku kepada pengelola platform.",
        "Jadilah saksi yang berani: tolak meneruskan konten perundungan, dukung korban, dan arahkan ke konselor kampus atau SAFEnet."
      ],
      "sources": [
        {
          "title": "Cyberbullying: Apa Itu dan Bagaimana Menghentikannya?",
          "publisher": "UNICEF Indonesia",
          "url": "https://www.unicef.org/indonesia/id/child-protection/apa-itu-cyberbullying"
        },
        {
          "title": "Panduan Hak Digital & Penanganan Kekerasan Daring",
          "publisher": "SAFEnet (Southeast Asia Freedom of Expression Network)",
          "url": "https://safenet.or.id"
        }
      ]
    },
    {
      "id": "istilah-jejak-digital",
      "category": "Privasi & Reputasi",
      "readMinutes": 4,
      "term": "Jejak Digital",
      "definition": "Rekaman data, interaksi, dan aktivitas yang tertinggal setiap kali seseorang menggunakan internet, baik yang dibagikan secara sadar maupun yang terekam otomatis oleh sistem.",
      "overview": [
        "Hampir setiap jejak yang kita tinggalkan di internet bersifat permanen atau sangat sulit dihapus sepenuhnya karena bisa disalin, diarsipkan mesin pencari, atau ditangkap layar oleh pihak lain.",
        "Bagi mahasiswa, mengelola jejak digital sejak kuliah sangat menentukan keamanan pribadi sekaligus reputasi profesional saat melamar beasiswa, magang, maupun pekerjaan setelah lulus."
      ],
      "variantsTitle": "Dua Kategori Utama Jejak Digital",
      "variants": [
        {
          "name": "Jejak Digital Aktif",
          "description": "Data yang secara sadar kita bagikan sendiri, seperti unggahan foto, status media sosial, komentar publik, email, ulasan toko, dan pengisian formulir daring."
        },
        {
          "name": "Jejak Digital Pasif",
          "description": "Data yang terekam otomatis di latar belakang tanpa kita sadari langsung, seperti alamat IP, cookies peramban, riwayat pencarian, lokasi GPS, dan durasi tontonan."
        }
      ],
      "sampleExample": "Komentar kasar yang pernah ditulis di forum publik bertahun-tahun lalu masih muncul di hasil pencarian nama saat mahasiswa melamar magang atau pekerjaan.",
      "realCasesTitle": "Contoh Nyata Dampak Jejak Digital",
      "realCases": [
        "Perekrut perusahaan dan panitia beasiswa kini rutin menelusuri nama kandidat di mesin pencari dan media sosial; unggahan kasar atau tidak etis di masa lalu dapat menggugurkan lamaran.",
        "Kebiasaan menandai lokasi (check-in) secara real-time di media sosial publik dimanfaatkan pelaku kejahatan untuk mengetahui waktu rumah sedang kosong.",
        "Foto boarding pass pesawat yang diunggah di story ternyata memuat kode batang (barcode) berisi kode booking yang dapat dipakai orang asing mengakses data penumpang."
      ],
      "preventionTips": [
        "Terapkan prinsip berpikir sebelum mengunggah: pastikan foto, status, dan komentar layak dilihat dosen atau calon perekrut.",
        "Audit namamu secara berkala di mesin pencari lalu hapus atau arsipkan unggahan lama yang kurang pantas.",
        "Periksa izin akses aplikasi di ponsel (lokasi, kamera, mikrofon) dan cabut izin yang tidak diperlukan.",
        "Bangun jejak digital positif melalui karya tulis, portofolio proyek kuliah, dan kontribusi edukatif."
      ],
      "sources": [
        {
          "title": "Modul Aman Bermedia Digital — Jejak Digital & Privasi",
          "publisher": "Kementerian Komunikasi dan Digital & Siberkreasi",
          "url": "https://literasidigital.id/buku/modul-aman-bermedia-digital"
        },
        {
          "title": "Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)",
          "publisher": "JDIH Kementerian Komunikasi dan Digital (Kemkomdigi)",
          "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022"
        }
      ]
    },
    {
      "id": "istilah-2fa",
      "category": "Keamanan Akun",
      "readMinutes": 4,
      "term": "2FA (Autentikasi Dua Faktor)",
      "definition": "Lapisan keamanan ganda yang mewajibkan dua jenis bukti identitas berbeda saat masuk ke akun—biasanya gabungan kata sandi (sesuatu yang kamu tahu) dan kode verifikasi dari perangkat milikmu (sesuatu yang kamu miliki).",
      "overview": [
        "Mengandalkan kata sandi saja tidak lagi cukup karena kebocoran data situs pihak ketiga atau serangan phishing dapat membuat sandi jatuh ke tangan peretas.",
        "Dengan mengaktifkan 2FA (Two-Factor Authentication), akun tetap terkunci rapat meskipun kata sandi utama sudah diketahui orang lain, sebab penyerang tidak memiliki bukti verifikasi kedua yang hanya ada di perangkat pemilik akun."
      ],
      "variantsTitle": "Jenis-Jenis Metode 2FA (Dari Dasar Hingga Paling Aman)",
      "variants": [
        {
          "name": "Kode OTP via SMS",
          "description": "Kode verifikasi 6 digit dikirim lewat SMS ke nomor HP. Lebih baik daripada tanpa 2FA, tetapi tetap rentan terhadap pembajakan kartu SIM (SIM swap) dan malware .apk penyadap SMS."
        },
        {
          "name": "Aplikasi Autentikator (TOTP)",
          "description": "Aplikasi seperti Google Authenticator atau Microsoft Authenticator menghasilkan kode 6 digit lokal yang berganti setiap 30 detik. Jauh lebih aman dari SMS dan bekerja meski tanpa sinyal seluler."
        },
        {
          "name": "Prompt Notifikasi Perangkat Tepercaya",
          "description": "Pemberitahuan langsung di ponsel resmi milik pengguna untuk menekan tombol \"Setujui\" atau \"Tolak\" setiap kali ada percobaan login baru."
        },
        {
          "name": "Kunci Keamanan Fisik & Passkey (FIDO2)",
          "description": "Tingkat perlindungan tertinggi memakai kunci USB/NFC fisik atau biometrik perangkat (sidik jari/Face ID) yang tahan terhadap situs phishing tiruan."
        }
      ],
      "sampleExample": "Saat seseorang mencoba masuk ke email mahasiswa dari perangkat baru, sistem menolak akses sebelum memasukkan kode 6 digit dari aplikasi autentikator di ponsel pemilik akun.",
      "realCasesTitle": "Contoh Nyata Pentingnya 2FA",
      "realCases": [
        "Riset keamanan Google dan CISA menunjukkan bahwa mengaktifkan 2FA secara drastis memblokir sebagian besar serangan pengambilalihan akun massal berbasis kata sandi bocor (credential stuffing).",
        "Kasus pembajakan akun WhatsApp dan Instagram mahasiswa sering terjadi karena pengguna tidak mengaktifkan verifikasi dua langkah (Two-Step Verification PIN), sehingga pelaku mudah merebut akun.",
        "Serangan SIM swap yang mengalihkan nomor HP korban ke kartu baru membuktikan mengapa BSSN menganjurkan beralih dari SMS OTP ke aplikasi autentikator."
      ],
      "preventionTips": [
        "Aktifkan 2FA pada seluruh akun penting: email utama, portal akademik, WhatsApp, media sosial, dan m-banking.",
        "Prioritaskan aplikasi autentikator (Google/Microsoft Authenticator) atau Passkey dibanding SMS OTP biasa.",
        "Simpan kode pemulihan (backup codes) di tempat aman secara luring sebagai cadangan bila ponsel hilang.",
        "Jangan pernah menyetujui prompt login 2FA yang muncul tiba-tiba padahal kamu tidak sedang mencoba masuk."
      ],
      "sources": [
        {
          "title": "Require Phishing-Resistant MFA / Two-Factor Authentication",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/secure-our-world/turn-mfa"
        },
        {
          "title": "Panduan Pengamanan Akun & Autentikasi Siber",
          "publisher": "Badan Siber dan Sandi Negara (BSSN)",
          "url": "https://www.bssn.go.id"
        }
      ]
    },
    {
      "id": "istilah-misinformasi-disinformasi",
      "category": "Literasi Informasi",
      "readMinutes": 4,
      "term": "Misinformasi vs Disinformasi",
      "definition": "Klasifikasi gangguan informasi menurut UNESCO berdasarkan kebenaran fakta dan niat penyebarnya: Misinformasi adalah kabar keliru tanpa niat menipu, sedangkan Disinformasi adalah kebohongan yang sengaja direkayasa untuk menyesatkan.",
      "overview": [
        "Dalam buku panduan literasi media UNESCO (\"Journalism, Fake News & Disinformation\"), istilah \"berita palsu\" dianggap terlalu sempit. Para peneliti membagi gangguan informasi (information disorder) menjadi tiga kategori agar masyarakat mampu menilai kesalahan sekaligus motif di baliknya.",
        "Memahami perbedaan ini membantu mahasiswa tidak mudah menghakimi orang yang salah paham (misinformasi), sekaligus lebih waspada terhadap kampanye kebohongan terstruktur (disinformasi) dan pembocoran fakta jahat (malinformasi)."
      ],
      "variantsTitle": "Tiga Kategori Gangguan Informasi Menurut UNESCO",
      "variants": [
        {
          "name": "Misinformasi (Salah, Tanpa Niat Jahat)",
          "description": "Informasi yang tidak benar, tetapi dibagikan oleh orang yang mengira kabar itu benar—misalnya meneruskan kabar bencana lama atau jadwal ujian yang keliru karena belum mengecek ulang."
        },
        {
          "name": "Disinformasi (Palsu, Sengaja Menyesatkan)",
          "description": "Informasi bohong yang sengaja diciptakan, dimanipulasi, dan disebarkan demi keuntungan finansial, penipuan, propaganda politik, atau memicu kebencian."
        },
        {
          "name": "Malinformasi (Fakta Nyata, Dipakai untuk Merugikan)",
          "description": "Informasi yang sebenarnya berbasis fakta, tetapi sengaja dibocorkan tanpa izin atau ditarik keluar konteks untuk menjatuhkan reputasi seseorang (misalnya doxing atau ujaran kebencian)."
        }
      ],
      "sampleExample": "Meneruskan jadwal ujian yang ternyata sudah diubah karena lupa mengecek adalah misinformasi, sedangkan membuat pengumuman beasiswa palsu untuk mencuri data pendaftar adalah disinformasi.",
      "realCasesTitle": "Contoh Nyata Misinformasi, Disinformasi & Malinformasi",
      "realCases": [
        "Misinformasi: Anggota grup keluarga meneruskan pesan tips kesehatan keliru tentang pengobatan darurat dengan niat baik ingin menolong, padahal informasinya tidak terbukti secara medis.",
        "Disinformasi: Situs palsu mengatasnamakan program bantuan pemerintah atau beasiswa nasional yang sengaja dibuat penipu lengkap dengan formulir pengumpul data NIK dan nomor rekening.",
        "Malinformasi: Pembocoran tangkapan layar percakapan pribadi atau catatan medis seseorang ke media sosial tanpa izin untuk menghancurkan nama baiknya."
      ],
      "preventionTips": [
        "Lakukan cek fakta di TurnBackHoax.id atau Google Fact Check Explorer sebelum meneruskan kabar viral agar tidak tanpa sengaja menjadi penyebar misinformasi.",
        "Kenali motif di balik unggahan provokatif: apakah mengajak mengeklik tautan mencurigakan atau memancing kemarahan?",
        "Jika pernah terlanjur membagikan informasi yang ternyata keliru, segera sampaikan ralat secara jujur dan sopan.",
        "Tolak ikut menyebarkan konten privat orang lain meski isinya fakta (mencegah malinformasi)."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Panduan Gangguan Informasi & Literasi Media",
          "publisher": "Perserikatan Bangsa-Bangsa (United Nations)",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Google Fact Check Explorer — Pencarian Cek Fakta Global & Indonesia",
          "publisher": "Google Fact Check Tools",
          "url": "https://toolbox.google.com/factcheck/explorer"
        },
        {
          "title": "Basis Data Klarifikasi Disinformasi Publik",
          "publisher": "TurnBackHoax.id (MAFINDO)",
          "url": "https://turnbackhoax.id"
        }
      ]
    },
    {
      "id": "istilah-social-engineering",
      "category": "Keamanan Siber",
      "readMinutes": 4,
      "term": "Social Engineering",
      "definition": "Teknik manipulasi psikologis untuk memengaruhi dan memperdaya korban agar secara sukarela membocorkan informasi rahasia, mentransfer uang, atau melakukan tindakan yang membahayakan keamanan sistem.",
      "overview": [
        "Berbeda dengan peretasan yang menembus celah kode program, social engineering (rekayasa sosial) meretas sisi psikologis manusia—memanfaatkan rasa takut, panik, empati, kepatuhan pada otoritas, hingga ketamakan akan hadiah instan.",
        "BSSN menegaskan bahwa sebagian besar insiden penipuan rekening, pembajakan WhatsApp, dan pencurian akun mahasiswa berawal dari taktik rekayasa sosial yang membuat korban tidak sempat berpikir jernih."
      ],
      "variantsTitle": "Teknik-Teknik Utama Social Engineering",
      "variants": [
        {
          "name": "Pretexting (Skenario Palsu Terencana)",
          "description": "Pelaku membangun cerita meyakinkan—seperti mengaku petugas akademik, kurir, atau aparat—lalu meminta verifikasi data korban untuk \"menyelesaikan masalah mendesak\"."
        },
        {
          "name": "Baiting (Umpan Menarik)",
          "description": "Menawarkan umpan menggiurkan seperti file perangkat lunak bajakan gratis, flashdisk tertinggal di kampus, atau voucher belanja guna memancing korban membuka malware."
        },
        {
          "name": "Quid Pro Quo (Tawaran Bantuan Timbal Balik)",
          "description": "Pelaku mengaku teknisi IT yang menawarkan bantuan perbaikan jaringan atau pemulihan akun gratis dengan syarat korban menyebutkan kata sandi sementara."
        },
        {
          "name": "Impersonation & Urgency (Penyamaran Otoritas)",
          "description": "Menyamar sebagai atasan, dosen, atau kerabat yang sedang terdesak dan melarang korban memberi tahu orang lain agar korban langsung mentransfer dana."
        }
      ],
      "sampleExample": "Pelaku menelepon mahasiswa dengan mengaku petugas akademik yang panik dan mendesak agar segera menyebutkan kode OTP akun agar data KRS tidak terhapus.",
      "realCasesTitle": "Contoh Nyata Social Engineering di Sekitar Kita",
      "realCases": [
        "Penipu membajak satu akun WhatsApp mahasiswa lalu mengirim pesan ke seluruh kontak dengan nada darurat (\"pinjam uang sebentar, ATM saya terblokir\") memanfaatkan rasa percaya antar teman.",
        "Panggilan telepon mengaku \"petugas bank pusat\" yang menyebut ada transaksi mencurigakan jutaan rupiah dan meminta korban membacakan kode OTP \"pembatalan transaksi\"—padahal kode itu dipakai menguras saldo.",
        "Situs unduhan software desain/kuliah bajakan gratis (baiting) yang ternyata disisipi pencuri data (infostealer) untuk mengambil seluruh sandi yang tersimpan di browser."
      ],
      "preventionTips": [
        "Kenali pemicu emosi: setiap kali pesan atau telepon memaksamu bertindak terburu-buru, justru berhentilah sejenak.",
        "Lakukan verifikasi lintas kanal—tutup panggilan mencurigakan lalu hubungi langsung nomor resmi instansi atau telepon balik temanmu.",
        "Jangan pernah membagikan kata sandi, PIN, atau kode OTP kepada siapa pun dengan alasan apa pun.",
        "Hindari mengunduh perangkat lunak bajakan atau mencolokkan flashdisk asing tak dikenal ke laptop."
      ],
      "sources": [
        {
          "title": "Edukasi Waspada Social Engineering & Keamanan Siber",
          "publisher": "Badan Siber dan Sandi Negara (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Avoiding Social Engineering and Phishing Attacks",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks"
        },
        {
          "title": "Portal Resmi Literasi Digital Indonesia",
          "publisher": "Kementerian Komunikasi dan Digital & Siberkreasi",
          "url": "https://literasidigital.id"
        }
      ]
    }
  ],
  "en": [
    {
      "id": "istilah-phishing",
      "category": "Cybersecurity",
      "readMinutes": 4,
      "term": "Phishing",
      "definition": "A cyber scam in which attackers impersonate trusted organizations (banks, universities, couriers, or government agencies) to steal sensitive data such as passwords, PINs, card numbers, and OTP codes.",
      "overview": [
        "According to Indonesia’s National Cyber and Crypto Agency (BSSN) and CISA (Cybersecurity and Infrastructure Security Agency), phishing remains the most common entry point for cyberattacks because it exploits human hesitation rather than purely software flaws.",
        "Phishing perpetrators typically create artificial panic (\"your account will be locked in 2 hours\") or enticing bait (\"free student data grant\", \"lucky prize\") so victims click look-alike links or install malicious files without verifying the sender."
      ],
      "variantsTitle": "Common Types of Phishing Attacks",
      "variants": [
        {
          "name": "Mass Email Phishing",
          "description": "Bulk fake emails displaying official bank, cloud, or campus logos leading to look-alike domains (typosquatting) designed to harvest credentials."
        },
        {
          "name": "Spear Phishing (Targeted)",
          "description": "Customized messages targeting a specific person or organization using their real name, role, or academic details to look genuinely credible."
        },
        {
          "name": "Smishing (SMS & WhatsApp Phishing)",
          "description": "Text-message phishing sent via SMS or WhatsApp claiming a delayed parcel, bank fee change, or sudden reward with a malicious link."
        },
        {
          "name": "Vishing (Voice Phishing)",
          "description": "Phone-call scams where callers impersonate bank officers, telecom staff, or campus admins to pressure victims into reading OTP codes aloud."
        },
        {
          "name": "Malicious .APK File Phishing",
          "description": "A widespread scam in Indonesia sending Android .apk files disguised as \"Wedding Invitations\", \"Traffic Tickets\", or \"Parcel Receipts\" that intercept SMS OTP codes."
        },
        {
          "name": "Whaling & Clone Phishing",
          "description": "Whaling targets senior executives, while Clone Phishing copies a legitimate email the victim previously received and swaps its link or attachment with malware."
        }
      ],
      "sampleExample": "Someone sends a look-alike campus login link or a malicious \"Official_Invitation.apk\" file on WhatsApp to steal email passwords and intercept SMS OTP codes.",
      "realCasesTitle": "Real-World Phishing Examples",
      "realCases": [
        "Malicious .apk files disguised as \"Digital Wedding Invitations\" or \"Courier Delivery Photos\" circulated via WhatsApp—repeatedly flagged by BSSN for draining bank accounts via stolen SMS OTPs.",
        "Broadcast messages linking to fake \"Interbank Transfer Fee Update\" pages tricking customers into typing ATM card numbers, PINs, and OTP codes.",
        "Spoofed campus IT emails threatening to delete a student’s academic account within 24 hours unless they sign in via a look-alike URL."
      ],
      "preventionTips": [
        "Inspect the exact domain URL carefully before typing your email, password, or banking details.",
        "Never download or install .apk files sent through messaging apps by unknown contacts.",
        "Keep passwords, PINs, and OTP codes strictly secret—legitimate banks and campus offices never ask for them.",
        "Enable authenticator-app Two-Factor Authentication (2FA) so accounts stay protected even if a password leaks."
      ],
      "sources": [
        {
          "title": "Cybersecurity Advisories & Anti-Phishing Education",
          "publisher": "National Cyber and Crypto Agency (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Phishing Guidance: Stopping the Attack Cycle at Phase One",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
        },
        {
          "title": "Digital Safety Module (Modul Aman Bermedia Digital)",
          "publisher": "Ministry of Communication and Digital Affairs & Siberkreasi",
          "url": "https://literasidigital.id/buku/modul-aman-bermedia-digital"
        }
      ]
    },
    {
      "id": "istilah-doxing",
      "category": "Privacy & Digital Rights",
      "readMinutes": 4,
      "term": "Doxing",
      "definition": "Searching for, compiling, and publicly releasing someone’s private personal information without consent to intimidate, humiliate, or endanger them.",
      "overview": [
        "The term doxing originates from \"dropping docs\". On modern social media, perpetrators often stitch together scattered public clues (OSINT)—such as old photos, location tags, or leaked databases—to expose a target’s real-world identity.",
        "In Indonesia, unlawfully disclosing another person’s personal data violates Law No. 27 of 2022 on Personal Data Protection (UU PDP) and can trigger physical safety risks as well as severe psychological distress."
      ],
      "variantsTitle": "Common Forms of Doxing",
      "variants": [
        {
          "name": "Deanonymization",
          "description": "Exposing the real name, university, or workplace of an anonymous account owner without consent during an online dispute."
        },
        {
          "name": "Targeting (Leaking Contact & Address)",
          "description": "Publishing private phone numbers, home addresses, license plates, or real-time locations so online mobs can harass the victim directly."
        },
        {
          "name": "Delegitimization (Leaking Sensitive Records)",
          "description": "Releasing private histories, financial records, ID card photos, or private chats to sabotage a target’s academic or professional reputation."
        }
      ],
      "sampleExample": "During a social media argument, an account posts another student’s private phone number, home address, and student ID photo without permission.",
      "realCasesTitle": "Real-World Doxing Cases",
      "realCases": [
        "Public leaks of national ID photos, phone numbers, and home addresses on social platforms after viral disagreements, resulting in waves of harassment calls from strangers.",
        "Illegal online lending apps scraping contact lists and broadcasting borrowers’ ID photos and personal details to friends or classmates as intimidation.",
        "SAFEnet reports documenting coordinated leaks of journalists’ and young activists’ family addresses following public criticism or reporting."
      ],
      "preventionTips": [
        "Never post photos of national IDs, student IDs, private phone numbers, home addresses, or boarding passes on public accounts.",
        "Use separate passwords and distinct usernames between public forums and sensitive accounts.",
        "Refuse to amplify or reshare threads and screenshots that leak anyone’s personal details.",
        "If targeted by doxing, save URLs and screenshots immediately, report to the platform, and contact SAFEnet or authorities."
      ],
      "sources": [
        {
          "title": "Digital Rights & Anti-Doxing Guides in Indonesia",
          "publisher": "SAFEnet (Southeast Asia Freedom of Expression Network)",
          "url": "https://safenet.or.id"
        },
        {
          "title": "Law No. 27 of 2022 on Personal Data Protection (UU PDP)",
          "publisher": "JDIH Ministry of Communication and Digital Affairs (Kemkomdigi)",
          "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022"
        }
      ]
    },
    {
      "id": "istilah-echo-chamber",
      "category": "Algorithms & Social Media",
      "readMinutes": 4,
      "term": "Echo Chamber",
      "definition": "A closed information environment—on social media or group chats—where matching opinions are repeated continuously so opposing viewpoints or corrective facts are rarely heard.",
      "overview": [
        "An echo chamber forms when users follow only accounts, communities, or outlets that mirror their existing views. When the exact same claim bounces back from everyone around you, it begins to feel like unquestionable fact.",
        "This dynamic is reinforced by algorithmic curation (filter bubbles) and confirmation bias, making it harder to accept factual corrections and easier to fall for hoaxes that flatter group beliefs."
      ],
      "variantsTitle": "Mechanisms That Build an Echo Chamber",
      "variants": [
        {
          "name": "Algorithmic Filter Bubble",
          "description": "Recommendation engines (TikTok, Instagram, YouTube) continually serve matching content based on watch history, clicks, and likes."
        },
        {
          "name": "Confirmation Bias",
          "description": "The psychological tendency to seek and immediately trust claims confirming existing beliefs while dismissing counter-evidence."
        },
        {
          "name": "Closed-Group Polarization",
          "description": "Homogeneous chat groups (WhatsApp/Telegram) repeatedly circulating one-sided narratives where no member challenges or fact-checks claims."
        }
      ],
      "sampleExample": "By liking and sharing posts from only one perspective, a social feed displays exclusively matching opinions so alternative facts rarely appear.",
      "realCasesTitle": "Real-World Echo Chamber Examples",
      "realCases": [
        "Ahead of elections or policy debates, social media feeds often show clips praising only one side and attacking the other because past interactions trained the algorithm.",
        "Alternative-health chat groups repeating \"instant miracle cure\" claims while rejecting official medical clarifications from doctors or health ministries.",
        "Campus debates online where dissenting comments face pile-ons, driving away calm, evidence-based discussion."
      ],
      "preventionTips": [
        "Follow multiple reputable mainstream outlets and fact-checkers like TurnBackHoax.id or Liputan6 Cek Fakta to keep your perspective balanced.",
        "Guard against confirmation bias: verify sources and data even when a story fits your opinion.",
        "Use lateral reading in a new browser tab before drawing conclusions on viral controversies.",
        "Periodically clear search history or browse privately when researching sensitive topics."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Global Information Literacy Resources",
          "publisher": "United Nations",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Digital Ethics Module — Critical & Responsible Social Media Use",
          "publisher": "Ministry of Communication and Digital Affairs (LiterasiDigital.id)",
          "url": "https://literasidigital.id/buku/modul-etis-bermedia-digital"
        }
      ]
    },
    {
      "id": "istilah-clickbait",
      "category": "Media Literacy",
      "readMinutes": 3,
      "term": "Clickbait",
      "definition": "Sensational, exaggerated, or cliffhanger headlines, thumbnails, or teasers crafted solely to bait clicks for ad traffic even when the actual content falls short.",
      "overview": [
        "Clickbait exploits the \"curiosity gap\"—deliberately withholding the key takeaway right before the punchline so readers feel compelled to click.",
        "Even when a clickbait post is not completely fabricated, misleading headlines cause real harm because many users read only the headline and reshare it immediately, fueling widespread confusion."
      ],
      "variantsTitle": "Common Clickbait Patterns",
      "variants": [
        {
          "name": "Curiosity Gap (Cliffhanger Titles)",
          "description": "Hiding the core fact behind hooks like \"Number 4 Will Shock You!\" or \"Here Is the Real Reason...\" to force page visits."
        },
        {
          "name": "Sensationalism & All-Caps Urgency",
          "description": "Using hyperbolic words (\"SHOCKING!\", \"BREAKING!\", \"READ BEFORE DELETED!\") to spark panic or anger over routine news."
        },
        {
          "name": "Manipulative Thumbnails",
          "description": "Editing shocked faces, red arrows, or unrelated collages onto thumbnails so a video looks far more dramatic than reality."
        }
      ],
      "sampleExample": "A link reads \"Students Must Know! Class Rules Change Tomorrow!\" when the page is merely a routine holiday notice or product ad.",
      "realCasesTitle": "Real-World Clickbait Traps",
      "realCases": [
        "Articles titled \"OFFICIAL! Regions Receiving Cash Grants This Month\" split across five ad-heavy pages before revealing strict eligibility limits.",
        "Short clips captioned \"Sad News About a Famous Celebrity Today\" that turn out to discuss a fictional TV character or years-old news.",
        "Scam sites pairing \"High-Paying Jobs No Experience Needed\" clickbait titles with phishing forms collecting personal data."
      ],
      "preventionTips": [
        "Always read the complete body of an article before forming conclusions or commenting.",
        "Be wary of excessive exclamation marks, all-caps titles, and deliberate cliffhangers.",
        "Rely on verified newsrooms that write informative headlines under journalistic ethics codes.",
        "Never share links when you have only read the headline."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Media & Information Literacy Guide",
          "publisher": "United Nations",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Indonesian Anti-Slander Society — Headline Literacy & Fact-Checking",
          "publisher": "MAFINDO",
          "url": "https://mafindo.or.id"
        }
      ]
    },
    {
      "id": "istilah-deepfake",
      "category": "AI & Media Manipulation",
      "readMinutes": 4,
      "term": "Deepfake",
      "definition": "Fabricated video, image, or audio recordings engineered with deep-learning AI so convincingly that a real person appears to say or do something they never did.",
      "overview": [
        "The word deepfake combines \"deep learning\" and \"fake\". Using modern generative AI, attackers need only a few photos or seconds of audio to synthesize realistic faces or voices that fool viewers at first glance.",
        "BSSN and TurnBackHoax.id (MAFINDO) report rising misuse of deepfakes in financial scams, public-figure impersonations, and AI voice-cloning phone fraud."
      ],
      "variantsTitle": "Types of Deepfake Manipulation",
      "variants": [
        {
          "name": "Face-Swap Video",
          "description": "Mapping a public figure’s or victim’s face onto another person’s body so they appear to perform staged actions."
        },
        {
          "name": "Lip-Sync Manipulation",
          "description": "Altering a speaker’s mouth movements in real interview footage to match fabricated audio—such as endorsing illegal investments."
        },
        {
          "name": "AI Voice Cloning",
          "description": "Replicating a relative’s or colleague’s voice from short audio clips to run urgent phone-call money scams."
        }
      ],
      "sampleExample": "A short clip showing a public figure seemingly promoting a get-rich-quick investment link, where lip movement is out of sync and audio is AI-generated.",
      "realCasesTitle": "Real-World Deepfake Incidents",
      "realCases": [
        "Deepfake videos impersonating national officials and TV news anchors appearing to promote online gambling or fake grants (repeatedly debunked by TurnBackHoax.id).",
        "AI voice-cloning phone scams imitating a family member claiming an emergency accident and demanding an immediate transfer to a new account.",
        "Non-consensual AI image manipulation targeting students as a form of online gender-based harassment."
      ],
      "preventionTips": [
        "Look closely for visual artifacts: unsynced lips, stiff blinking, uneven cheek lighting, and blurred edges when heads turn.",
        "Listen for overly flat vocal intonation lacking natural breathing pauses.",
        "Cross-check shocking public-figure clips via verified accounts, TurnBackHoax.id, or Google Fact Check Explorer.",
        "If a caller sounding like a relative demands urgent money, hang up and call their real number back or ask a secret family question."
      ],
      "sources": [
        {
          "title": "Archive of Clarified AI-Manipulated Videos & Audio",
          "publisher": "TurnBackHoax.id (MAFINDO)",
          "url": "https://turnbackhoax.id"
        },
        {
          "title": "Modern Social Engineering & Cyber Manipulation Advisories",
          "publisher": "National Cyber and Crypto Agency (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Anti-Hoax & Manipulated Media Verification Channel",
          "publisher": "ANTARA News (Indonesian News Agency)",
          "url": "https://www.antaranews.com/tag/anti-hoaks"
        }
      ]
    },
    {
      "id": "istilah-cyberbullying",
      "category": "Anti-Bullying",
      "readMinutes": 4,
      "term": "Cyberbullying",
      "definition": "Repeated bullying carried out via digital devices, social media, messaging apps, or gaming platforms to frighten, anger, or humiliate a targeted person.",
      "overview": [
        "UNICEF Indonesia highlights that cyberbullying differs from offline bullying because attacks persist 24 hours a day, perpetrators can hide behind anonymous accounts, and humiliating posts can be reshared rapidly.",
        "Its consequences include chronic stress, social anxiety, declining academic performance, and a hostile campus environment whenever bystanders stay silent or join in laughing."
      ],
      "variantsTitle": "Common Forms of Cyberbullying",
      "variants": [
        {
          "name": "Harassment & Flaming",
          "description": "Sending repeated insults, body-shaming comments, or threatening messages in public comment sections or direct messages."
        },
        {
          "name": "Denigration & Anonymous Rumors",
          "description": "Spreading fabricated gossip, twisted screenshots, or demeaning memes through anonymous confession accounts."
        },
        {
          "name": "Online Exclusion",
          "description": "Intentionally removing or isolating a student from academic or organization chat groups to undermine their confidence."
        },
        {
          "name": "Impersonation & Outing",
          "description": "Creating fake accounts with a target’s photos to embarrass them, or exposing private secrets to public groups."
        }
      ],
      "sampleExample": "An anonymous account repeatedly sends body-shaming comments or circulates humiliating memes mocking a student in a cohort group chat.",
      "realCasesTitle": "Real-World Campus Cyberbullying Cases",
      "realCases": [
        "Anonymous campus confession accounts posting candid photos of students paired with body-shaming remarks that trigger dogpiling.",
        "Coordinated comment attacks on a student’s social post after a clip was edited out of context, forcing them to deactivate their accounts.",
        "Persistent mocking and exclusion inside coursework chat groups causing severe classroom anxiety."
      ],
      "preventionTips": [
        "Avoid retaliating with angry replies that prolong and escalate the conflict.",
        "Save complete evidence including screenshots, profile URLs, and timestamps.",
        "Use platform block, comment-restriction, and reporting tools promptly.",
        "Be an active ally: refuse to forward bullying content, support targets, and connect them with campus counselors or SAFEnet."
      ],
      "sources": [
        {
          "title": "Cyberbullying: What Is It and How to Stop It?",
          "publisher": "UNICEF Indonesia",
          "url": "https://www.unicef.org/indonesia/child-protection/what-is-cyberbullying"
        },
        {
          "title": "Digital Rights & Online Harassment Support Guides",
          "publisher": "SAFEnet (Southeast Asia Freedom of Expression Network)",
          "url": "https://safenet.or.id"
        }
      ]
    },
    {
      "id": "istilah-jejak-digital",
      "category": "Privacy & Reputation",
      "readMinutes": 4,
      "term": "Digital Footprint",
      "definition": "The trail of data, interactions, and activity left behind whenever someone uses the internet—both intentionally shared and automatically recorded by systems.",
      "overview": [
        "Nearly everything left online can become permanent or extremely hard to erase because content can be copied, indexed by search engines, or screenshotted by others.",
        "For university students, curating a healthy digital footprint protects personal safety and builds a credible professional reputation when applying for scholarships, internships, or jobs."
      ],
      "variantsTitle": "Two Main Categories of Digital Footprints",
      "variants": [
        {
          "name": "Active Digital Footprint",
          "description": "Information you intentionally share, including social media posts, photos, public comments, emails, reviews, and online form submissions."
        },
        {
          "name": "Passive Digital Footprint",
          "description": "Information collected automatically in the background—such as IP addresses, browser cookies, search logs, GPS locations, and watch-time analytics."
        }
      ],
      "sampleExample": "Harsh comments posted on a public forum years earlier still surface in search results when a student applies for an internship or job.",
      "realCasesTitle": "Real-World Impacts of Digital Footprints",
      "realCases": [
        "Recruiters and scholarship committees routinely search applicants’ names online; unprofessional or offensive past posts can cost candidates offers.",
        "Real-time public location check-ins on social media have been exploited by burglars to tell when a home is unoccupied.",
        "Boarding pass photos shared on stories expose barcodes containing booking codes that strangers can use to view passenger data."
      ],
      "preventionTips": [
        "Pause before posting: ensure photos, statuses, and comments are appropriate for lecturers or future employers to see.",
        "Search your own name periodically and archive or delete outdated unprofessional posts.",
        "Review mobile app permissions (location, camera, microphone) and revoke unnecessary access.",
        "Build a positive digital footprint through academic articles, coding portfolios, and helpful content."
      ],
      "sources": [
        {
          "title": "Digital Safety Module — Digital Footprints & Privacy",
          "publisher": "Ministry of Communication and Digital Affairs & Siberkreasi",
          "url": "https://literasidigital.id/buku/modul-aman-bermedia-digital"
        },
        {
          "title": "Law No. 27 of 2022 on Personal Data Protection (UU PDP)",
          "publisher": "JDIH Ministry of Communication and Digital Affairs (Kemkomdigi)",
          "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022"
        }
      ]
    },
    {
      "id": "istilah-2fa",
      "category": "Account Security",
      "readMinutes": 4,
      "term": "2FA (Two-Factor Authentication)",
      "definition": "A dual-layer security check requiring two distinct proofs of identity to sign in—typically your password (something you know) plus a verification code from your device (something you have).",
      "overview": [
        "Relying on passwords alone is no longer enough because third-party data breaches and phishing attacks frequently expose user passwords.",
        "With Two-Factor Authentication (2FA) enabled, an account remains locked even if someone steals your password, because attackers do not hold the second verification factor on your personal device."
      ],
      "variantsTitle": "Types of 2FA Methods (From Basic to Strongest)",
      "variants": [
        {
          "name": "SMS OTP Codes",
          "description": "A 6-digit code texted to your phone number. Better than password-only login, yet still vulnerable to SIM-swap hijacking and SMS-stealing .apk malware."
        },
        {
          "name": "Authenticator Apps (TOTP)",
          "description": "Apps like Google Authenticator or Microsoft Authenticator generate local 6-digit codes every 30 seconds. Far safer than SMS and work even without cellular signal."
        },
        {
          "name": "Trusted-Device Push Prompts",
          "description": "Instant notifications sent to your registered phone letting you tap \"Approve\" or \"Deny\" whenever a login occurs."
        },
        {
          "name": "Hardware Security Keys & Passkeys (FIDO2)",
          "description": "The highest phishing-resistant tier using physical USB/NFC keys or device biometrics (fingerprint/Face ID) cryptographically bound to the legitimate domain."
        }
      ],
      "sampleExample": "When someone tries signing into a student email from a new device, access is blocked without the 6-digit code from the owner’s authenticator app.",
      "realCasesTitle": "Real-World Proof of Why 2FA Matters",
      "realCases": [
        "Google and CISA security studies confirm that enabling 2FA blocks the vast majority of automated credential-stuffing account takeovers.",
        "Student WhatsApp and Instagram hijackings frequently succeed because Two-Step Verification PINs were never turned on.",
        "SIM-swap fraud—where attackers port a victim’s number onto a new SIM card—demonstrates why BSSN recommends authenticator apps over plain SMS OTPs."
      ],
      "preventionTips": [
        "Turn on 2FA for every critical account: primary email, campus portal, WhatsApp, social media, and banking.",
        "Prefer authenticator apps (Google/Microsoft Authenticator) or Passkeys over SMS OTP codes.",
        "Store offline backup recovery codes safely in case your phone is lost or damaged.",
        "Never approve unexpected 2FA login prompts if you did not initiate the sign-in."
      ],
      "sources": [
        {
          "title": "Require Phishing-Resistant MFA / Two-Factor Authentication",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/secure-our-world/turn-mfa"
        },
        {
          "title": "Account Protection & Cyber Authentication Guidelines",
          "publisher": "National Cyber and Crypto Agency (BSSN)",
          "url": "https://www.bssn.go.id"
        }
      ]
    },
    {
      "id": "istilah-misinformasi-disinformasi",
      "category": "Information Literacy",
      "readMinutes": 4,
      "term": "Misinformation vs Disinformation",
      "definition": "UNESCO’s classification of information disorder based on factual accuracy and intent: Misinformation is false content shared without intent to deceive, whereas Disinformation is deliberately fabricated to mislead.",
      "overview": [
        "In UNESCO’s media literacy handbook (\"Journalism, Fake News & Disinformation\"), the catch-all phrase \"fake news\" is considered too vague. Researchers separate information disorder into three types so citizens can evaluate both accuracy and motive.",
        "Understanding this distinction helps students respond patiently to honest mistakes (misinformation) while staying alert to coordinated deception campaigns (disinformation) and malicious leaks of real facts (malinformation)."
      ],
      "variantsTitle": "UNESCO’s Three Categories of Information Disorder",
      "variants": [
        {
          "name": "Misinformation (False, No Malicious Intent)",
          "description": "Inaccurate claims shared by someone who genuinely believes them—such as forwarding an outdated exam schedule or old disaster clip without checking first."
        },
        {
          "name": "Disinformation (False, Deliberately Misleading)",
          "description": "Fabricated or manipulated falsehoods intentionally created and spread for financial fraud, political propaganda, or stirring hatred."
        },
        {
          "name": "Malinformation (Real Facts, Used to Harm)",
          "description": "Factually true information intentionally leaked without consent or stripped of context to damage someone’s reputation (such as doxing or hate campaigns)."
        }
      ],
      "sampleExample": "Forwarding an outdated exam schedule without checking first is misinformation, while creating a fake scholarship notice to harvest student data is disinformation.",
      "realCasesTitle": "Real-World Examples of Information Disorder",
      "realCases": [
        "Misinformation: Family chat members forwarding unproven emergency medical tips with good intentions to help, even though doctors have debunked them.",
        "Disinformation: Fake government aid or national scholarship websites built by scammers with forms designed to harvest ID numbers and bank accounts.",
        "Malinformation: Leaking private chat screenshots or medical records online without permission specifically to ruin someone’s standing."
      ],
      "preventionTips": [
        "Verify viral claims on TurnBackHoax.id or Google Fact Check Explorer before forwarding so you never spread misinformation by mistake.",
        "Inspect the motive behind provocative posts: are they luring clicks to shady links or inflaming anger?",
        "If you accidentally share inaccurate news, post a polite, transparent correction promptly.",
        "Refuse to share private details about others even if true (preventing malinformation)."
      ],
      "sources": [
        {
          "title": "Countering Disinformation — Information Disorder & Media Literacy Guide",
          "publisher": "United Nations",
          "url": "https://www.un.org/en/countering-disinformation"
        },
        {
          "title": "Google Fact Check Explorer — Global & Indonesian Fact-Check Search",
          "publisher": "Google Fact Check Tools",
          "url": "https://toolbox.google.com/factcheck/explorer"
        },
        {
          "title": "Public Disinformation Fact-Check Archive",
          "publisher": "TurnBackHoax.id (MAFINDO)",
          "url": "https://turnbackhoax.id"
        }
      ]
    },
    {
      "id": "istilah-social-engineering",
      "category": "Cybersecurity",
      "readMinutes": 4,
      "term": "Social Engineering",
      "definition": "Psychological manipulation tactics used to deceive people into willingly revealing confidential information, transferring funds, or taking actions that compromise security.",
      "overview": [
        "Rather than hacking software vulnerabilities, social engineering hacks human psychology—exploiting fear, urgency, empathy, deference to authority, or excitement over instant rewards.",
        "BSSN highlights that most bank fraud cases, WhatsApp account hijackings, and student credential thefts start with social engineering tactics designed to stop victims from thinking calmly."
      ],
      "variantsTitle": "Core Social Engineering Techniques",
      "variants": [
        {
          "name": "Pretexting (Fabricated Scenario)",
          "description": "Building a believable backstory—such as posing as an academic officer, courier, or law-enforcement agent—to request sensitive data to \"fix an urgent issue\"."
        },
        {
          "name": "Baiting (Enticing Lure)",
          "description": "Offering attractive lures like pirated software downloads, dropped USB drives on campus, or free shopping vouchers to trick victims into running malware."
        },
        {
          "name": "Quid Pro Quo (Fake Assistance)",
          "description": "Posing as IT support offering free Wi-Fi fixes or account recovery in exchange for temporary passwords or remote access."
        },
        {
          "name": "Impersonation & Artificial Urgency",
          "description": "Pretending to be a supervisor, lecturer, or relative in crisis while telling the victim not to tell anyone so they rush a money transfer."
        }
      ],
      "sampleExample": "A scammer calls a student posing as a panicked academic officer demanding an immediate OTP code so their course registration is not deleted.",
      "realCasesTitle": "Real-World Social Engineering Scenarios",
      "realCases": [
        "Scammers hijacking one student’s WhatsApp account and messaging all contacts with an urgent plea (\"borrow money briefly, my ATM is blocked\") exploiting peer trust.",
        "Callers pretending to be \"central bank officers\" claiming fraudulent charges occurred and asking victims to read an OTP code to \"cancel\" the transaction—which actually drains the account.",
        "Free pirated design/coursework software websites (baiting) bundled with infostealer malware that silently extracts every saved browser password."
      ],
      "preventionTips": [
        "Spot emotional triggers: whenever a call or message pushes you to rush, treat that urgency as a red flag and pause.",
        "Verify across another channel—hang up and call the organization’s official number or ring your friend back directly.",
        "Never share passwords, PINs, or OTP codes with anyone under any pretext.",
        "Avoid downloading pirated software or plugging unknown USB drives into your laptop."
      ],
      "sources": [
        {
          "title": "Social Engineering Awareness & Cybersecurity Advisories",
          "publisher": "National Cyber and Crypto Agency (BSSN)",
          "url": "https://www.bssn.go.id"
        },
        {
          "title": "Avoiding Social Engineering and Phishing Attacks",
          "publisher": "CISA (Cybersecurity and Infrastructure Security Agency)",
          "url": "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks"
        },
        {
          "title": "Official Indonesia Digital Literacy Portal",
          "publisher": "Ministry of Communication and Digital Affairs & Siberkreasi",
          "url": "https://literasidigital.id"
        }
      ]
    }
  ]
};

export const GLOSSARY_TERMS = GLOSSARY_DATA.id;
export const GLOSSARY_TERMS_EN = GLOSSARY_DATA.en;

export function getGlossaryTerms(language = 'id') {
  return language === 'en' ? GLOSSARY_DATA.en : GLOSSARY_DATA.id;
}

if (typeof window !== 'undefined') {
  window.LitDigitalData = window.LitDigitalData || {};
  window.LitDigitalData.GLOSSARY = GLOSSARY_DATA;
}

export default GLOSSARY_DATA;
