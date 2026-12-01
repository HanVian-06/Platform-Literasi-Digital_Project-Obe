/* Kamus Terjemahan Antarmuka (Bahasa Indonesia & Bahasa Inggris — ES Module) */
export const UI_TRANSLATIONS = {
  id: {
    appTitle: 'Platform Literasi Digital Mahasiswa',
    brandShort: 'Literasi Digital',
    brandAriaLabel: 'Literasi Digital — Kembali ke Beranda',
    nav: {
      home: 'Beranda',
      articles: 'Artikel',
      ethics: 'Etika',
      quiz: 'Kuis',
      openMenuAria: 'Buka menu pengaturan',
      closeMenuAria: 'Tutup menu pengaturan',
      mainNavAria: 'Navigasi utama',
      mobileNavAria: 'Navigasi bawah perangkat mobile',
    },
    menu: {
      panelAriaLabel: 'Menu profil dan pengaturan tampilan',
      registeredUserLabel: 'Nama User',
      switchUserAria: 'Ganti nama / Keluar',
      appearanceLabel: 'Tampilan',
      lightMode: 'Mode Terang',
      darkMode: 'Mode Gelap',
      toggleThemeAria: 'Ubah mode gelap atau terang',
      languageLabel: 'Bahasa',
      langId: 'Indonesia',
      langEn: 'English',
      adminSectionLabel: 'Akses Admin',
      adminLoginBtn: 'Login Admin (Google)',
      adminLogoutBtn: 'Logout Admin',
      adminLoggingIn: 'Memproses...',
      adminActiveBadge: 'Admin Aktif',
      adminErrorNotConfigured:
        'Firebase belum dikonfigurasi. Tambahkan konfigurasi Firebase pada file js/firebase.js.',
      adminErrorNotAuthorized:
        'Akun Google ini tidak terdaftar sebagai Admin.',
      adminErrorPopupClosed: 'Jendela login ditutup sebelum selesai.',
      adminErrorNetwork: 'Gagal terhubung ke layanan login. Coba lagi.',
    },
    onboarding: {
      heading: 'Selamat Datang di Platform Literasi Digital',
      description:
        'Masukkan nama Anda untuk memulai. Nama ini tersimpan otomatis di perangkat ini dan akan digunakan pada papan skor kuis.',
      nameLabel: 'Nama User',
      namePlaceholder: 'Masukkan nama anda',
      submitButton: 'Masuk ke Platform',
      errorEmpty: 'Silakan masukkan nama Anda terlebih dahulu.',
      errorTooShort: 'Nama minimal terdiri dari 2 karakter.',
      deviceNote:
        'Nama dapat diganti kapan saja melalui menu pojok kanan atas, dan skor leaderboard milikmu akan otomatis menyesuaikan dengan nama baru.',
      languageLabel: 'Bahasa',
    },
    home: {
      heroTitle: 'Cerdas Memilah Informasi, Beretika di Ruang Digital',
      heroDescription:
        'Ruang belajar ringkas bagi mahasiswa untuk mengenali ciri hoaks, memahami etika digital berlandaskan nilai Pancasila, dan menguji ketelitian melalui kuis interaktif.',
      aboutEyebrow: 'Tentang Platform Ini',
      aboutHeading: 'Mengapa Literasi Digital Penting untuk Kita Semua?',
      aboutParagraphs: [
        'Platform Literasi Digital Mahasiswa dirancang sebagai ruang belajar mandiri yang ringkas, terpercaya, dan nyaman diakses di berbagai perangkat untuk membantu mahasiswa maupun masyarakat umum menghadapi derasnya arus informasi di era media sosial dan kecerdasan buatan (AI). Di tengah maraknya kabar hoaks, penipuan siber seperti phishing, kebocoran data pribadi, hingga perundungan daring, kemampuan menyaring informasi secara kritis menjadi keterampilan penting dalam kehidupan sehari-hari.',
        'Seluruh materi di dalam web ini disusun secara sistematis berdasarkan rujukan resmi dan sumber terpercaya. Kamu dapat mempelajari 10 artikel panduan anti-hoaks serta keamanan digital, menelusuri 10 kamus istilah penting lengkap beserta jenis modus dan contoh kasus nyatanya, hingga mendalami penerapan lima sila Pancasila beserta hak dan kewajiban warga negara di ruang digital.',
        'Selain membaca materi, kamu juga bisa langsung melatih ketelitian melalui kuis interaktif dengan pilihan 10, 15, atau 20 soal acak dari bank 90 soal, dilengkapi pembahasan lengkap serta 3 papan skor (leaderboard) Top 10 yang dihitung dari jumlah jawaban benar terbanyak dan waktu pengerjaan tercepat. Web ini mendukung mode terang dan gelap, pilihan bahasa Indonesia maupun Inggris, serta stabil di HP, tablet, laptop, hingga PC.',
      ],
      featuresEyebrow: 'Empat Fitur Utama',
      featuresHeading: 'Empat Fitur Utama Literasi Digital',
      card1Title: 'Artikel Anti-Hoaks',
      card1Description:
        'Pelajari 4 pilar literasi digital, teknik cek fakta profesional, perlindungan data UU PDP, keamanan 2FA, hingga etika sitasi dari sumber terpercaya.',
      card1Action: function (count) {
        return 'Buka ' + count + ' Artikel';
      },
      card2Title: 'Kamus Istilah Digital',
      card2Description:
        'Jelajahi daftar istilah penting seputar keamanan dan literasi digital seperti Phishing, Deepfake, Doxing, hingga 2FA lengkap dengan kolom pencarian.',
      card2Action: function (count) {
        return 'Buka ' + count + ' Istilah';
      },
      card3Title: 'Etika Digital & Pancasila',
      card3Description:
        'Pahami bagaimana lima nilai Pancasila serta hak dan kewajiban warga negara diterapkan dalam aktivitas internet sehari-hari.',
      card3Action: 'Pelajari Etika',
      card4Title: 'Kuis Literasi Digital',
      card4Description:
        'Pilih tantangan 10, 15, atau 20 soal acak dari artikel, kamus istilah, dan Etika Pancasila, lalu adu akurasi dan kecepatanmu di 3 papan skor.',
      card4Action: 'Mulai Kuis',
    },
    articles: {
      eyebrow: 'Artikel & Kamus',
      headingArticles: 'Sepuluh Panduan Praktis Literasi Digital',
      subtitleArticles:
        'Kumpulan 10 bacaan terpercaya dari rujukan resmi seputar 4 pilar literasi digital, cek fakta, phishing, UU PDP, deepfake AI, keamanan 2FA, hingga hak cipta.',
      headingGlossary: 'Kamus Literasi Digital',
      subtitleGlossary:
        'Pelajari istilah penting di dunia digital beserta contoh kasus nyata dan cara menyikapinya dengan bahasa yang mudah dipahami.',
      tabArticles: 'Artikel',
      tabGlossary: 'Kamus',
      readMinutes: function (mins) {
        return mins + ' mnt';
      },
      readArticleBtn: 'Baca Artikel',
      searchPlaceholder: 'Cari istilah (misalnya: phishing, doxing, deepfake)...',
      searchAriaLabel: 'Cari istilah literasi digital',
      termCount: function (filtered, total) {
        return filtered + ' dari ' + total + ' istilah';
      },
      noTermTitle: 'Istilah tidak ditemukan',
      noTermDesc: 'Coba kata kunci lain seperti phishing, doxing, atau echo chamber.',
      resetSearch: 'Reset Pencarian',
      exploreTermBtn: 'Pelajari',
      termMetaSummary: function (variantsCount, sourcesCount) {
        return variantsCount + ' jenis · ' + sourcesCount + ' sumber';
      },
    },
    articleDetail: {
      backToList: 'Kembali ke Daftar Artikel',
      articleBadgePrefix: 'Artikel',
      readTime: function (mins) {
        return mins + ' menit baca';
      },
      sourcesTitle: 'Sumber & Tautan Referensi Resmi',
      sourcesSubtitle:
        'Buka tautan berikut untuk membaca rujukan asli dari lembaga resmi terkait.',
      relatedEyebrow: 'Bacaan Terkait',
      relatedHeading: 'Baca Artikel Lainnya',
      readArticleBtn: 'Baca Artikel',
    },
    glossaryDetail: {
      backToGlossary: 'Kembali ke Kamus Istilah',
      termBadgePrefix: 'Istilah',
      readTime: function (mins) {
        return mins + ' menit baca';
      },
      overviewHeading: 'Penjelasan Lengkap',
      preventionHeading: 'Cara Mencegah & Menyikapinya',
      sourcesTitle: 'Sumber & Tautan Referensi Terpercaya',
      sourcesSubtitle:
        'Buka tautan berikut untuk mempelajari dokumen dan rujukan asli dari lembaga terpercaya.',
      relatedEyebrow: 'Istilah Terkait',
      relatedHeading: 'Pelajari Istilah Lainnya',
      exploreTermBtn: 'Pelajari Istilah',
    },
    ethics: {
      eyebrow: 'Etika & Pancasila',
      heading: 'Etika Digital Berlandaskan Pancasila',
      subtitle:
        'Lima nilai Pancasila menjadi kompas perilaku mahasiswa agar ruang digital tetap jujur, empatik, dan mempersatukan.',
      pancasilaEyebrow: 'Lima Nilai Dasar di Ruang Digital',
      pancasilaHeading: 'Keterkaitan Pancasila dengan Etika Digital',
      pancasilaSubtitle:
        'Pilih salah satu sila di bawah untuk melihat penerapan nilainya dalam kehidupan digital mahasiswa sehari-hari.',
      silaOfFive: function (num) {
        return 'Sila ke-' + num + ' dari 5';
      },
      selectPrincipleAria: 'Pilih Sila Pancasila',
      civicEyebrow: 'Keseimbangan Peran Warga Negara',
      civicHeading: 'Hak dan Kewajiban Warga Negara di Ruang Digital',
      civicSubtitle:
        'Kebebasan mengakses informasi dan berpendapat di dunia maya selalu berjalan beriringan dengan tanggung jawab terhadap sesama warga negara.',
      rightsTitle: 'Hak Warga Negara di Ruang Digital',
      rightsSubtitle: 'Apa yang berhak diterima setiap pengguna internet.',
      dutiesTitle: 'Kewajiban Warga Negara di Ruang Digital',
      dutiesSubtitle: 'Tanggung jawab bersama agar internet tetap sehat.',
    },
    quiz: {
      eyebrow: function (mode) {
        return 'Kuis Interaktif · ' + mode + ' Soal Acak';
      },
      heading: 'Kuis Literasi Digital',
      subtitle:
        'Pilih mode 10, 15, atau 20 soal dari bank 90 soal. Peringkat papan skor ditentukan dari jumlah jawaban benar terbanyak dan waktu pengerjaan tercepat.',
      modeSelectLabel: 'Pilih Jumlah Soal',
      modeOptionLabel: function (mode) {
        return mode + ' Soal';
      },
      modeOptionDesc: function (mode) {
        if (mode === 10) return 'Cepat & ringkas';
        if (mode === 15) return 'Tantangan menengah';
        return 'Tantangan penuh';
      },
      statQuestions: 'Soal / Sesi',
      statBank: 'Bank Soal',
      statBestScore: 'Skor Tertinggi',
      readyCardEyebrow: 'Siap Menguji Pemahaman?',
      readyCardTitle: 'Atur Sesi Kuis',
      activePlayerLabel: 'Nama User',
      lockedPlayerNote:
        'Papan skor diperbarui otomatis jika jawaban benarmu lebih banyak atau waktumu lebih cepat pada skor yang sama. Nama user dapat diganti lewat menu pojok kanan atas.',
      startButton: function (mode) {
        return 'Mulai Kuis ' + mode + ' Soal';
      },
      leaderboardsEyebrow: 'Papan Skor Real-Time · Top 10',
      leaderboardsHeading: 'Peringkat 3 Mode Kuis',
      leaderboardsSubtitle:
        'Urutan ditentukan dari jumlah jawaban benar tertinggi, lalu waktu tercepat jika skor seri.',
      adminActiveNotice: 'Mode Admin aktif — kamu dapat mereset papan skor.',
      questionCounter: function (current, total) {
        return 'Soal ' + current + ' dari ' + total;
      },
      typeTrueFalse: 'Benar / Salah',
      typeMultipleChoice: 'Pilihan Ganda',
      savingScore: 'Menyimpan skor ke papan peringkat...',
      autoAdvanceHint: 'Pilih jawaban untuk otomatis lanjut ke soal berikutnya.',
      resultEyebrow: 'Hasil Akhir Kuis',
      correctLabel: 'Benar',
      wrongLabel: 'Salah',
      allLabel: 'Semua',
      newBestBadge: 'Rekor Baru!',
      recordCreatedNote: 'Skor pertamamu berhasil dicatat ke Papan Skor.',
      recordImprovedNote: function (prev, prevTime) {
        return (
          'Rekor barumu mengalahkan catatan sebelumnya (' +
          prev +
          ' benar · ' +
          prevTime +
          ') dan berhasil diperbarui di Papan Skor.'
        );
      },
      recordNotImprovedNote: function (best, total, bestTime) {
        return (
          'Rekor terbaikmu sebelumnya (' +
          best +
          '/' +
          total +
          ' benar · ' +
          bestTime +
          ') masih lebih unggul, sehingga Papan Skor mempertahankan catatan terbaikmu.'
        );
      },
      finalScoreLabel: 'Skor Akhir Kamu',
      bestScoreLabel: 'Top Skor Mode Ini',
      rankTimeLabel: 'Peringkat & Waktu',
      noRecordYet: 'Belum ada rekor tercatat',
      playAgainBtn: function (mode) {
        return 'Main Lagi (' + mode + ' Soal Baru)';
      },
      backToLobbyBtn: 'Lihat 3 Papan Skor & Ganti Mode',
      reviewHeading: 'Pembahasan Jawaban',
      reviewAllHeading: function (total) {
        return 'Pembahasan Seluruh Soal (' + total + ')';
      },
      reviewSubtitle:
        'Tinjau kembali hasil benar/salah beserta penjelasan lengkap untuk setiap soal yang baru saja kamu kerjakan.',
      reviewEmptyWrong: 'Hebat! Tidak ada jawaban yang salah pada sesi kuis ini.',
      reviewEmptyCorrect:
        'Belum ada jawaban benar pada sesi ini. Pelajari pembahasan di tab Semua.',
      questionPrefix: 'Soal',
      badgeCorrect: 'Benar',
      badgeWrong: 'Salah',
      yourAnswerLabel: 'Jawaban kamu:',
      correctAnswerLabel: 'Jawaban benar:',
    },
    leaderboard: {
      title: 'Papan Skor',
      titleForMode: function (mode) {
        return 'Leaderboard ' + mode + ' Soal';
      },
      subtitle: 'Top 10 skor benar tertinggi & waktu tercepat',
      topTenTag: 'Top 10',
      cloudLabel: 'Sinkron Online',
      localLabel: 'Mode Lokal',
      loadingLabel: 'Memuat papan skor...',
      emptyTitle: 'Belum ada peserta',
      emptyDescMode: function (mode) {
        return 'Selesaikan kuis ' + mode + ' soal untuk menjadi peringkat #1!';
      },
      youBadge: 'Kamu',
      rankLabel: 'Peringkat',
      correctWord: 'benar',
      resetBtn: 'Reset',
      resettingBtn: 'Mereset...',
      confirmResetLabel: 'Hapus semua skor?',
      confirmYes: 'Ya, Reset',
      confirmCancel: 'Batal',
    },
    offline: {
      bannerText:
        'Anda sedang offline. Artikel, Etika, dan Kuis tetap dapat diakses dari cache lokal.',
    },
    pwa: {
      installBtn: 'Install App',
      installBtnAria: 'Install aplikasi ke perangkat Anda',
      modalTitle: 'Install Literasi Digital',
      modalSubtitle:
        'Pasang aplikasi ini ke layar utama agar dapat dibuka seperti aplikasi asli dan tetap dapat diakses secara offline.',
      closeAria: 'Tutup panduan instalasi',
      iosSteps: [
        'Ketuk ikon Bagikan (Share) di bilah bawah browser Safari.',
        'Gulir ke bawah lalu pilih "Tambahkan ke Layar Utama" (Add to Home Screen).',
        'Ketuk Tambah di pojok kanan atas untuk menyimpan aplikasi.',
      ],
      gotItBtn: 'Mengerti',
    },
    footer: {
      brand: 'Platform Literasi Digital',
      subtitle: 'Gelaran OBE • Prodi Informatika',
    },
  },

  en: {
    appTitle: 'Student Digital Literacy Platform',
    brandShort: 'Digital Literacy',
    brandAriaLabel: 'Digital Literacy — Back to Home',
    nav: {
      home: 'Home',
      articles: 'Articles',
      ethics: 'Ethics',
      quiz: 'Quiz',
      openMenuAria: 'Open settings menu',
      closeMenuAria: 'Close settings menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile bottom navigation',
    },
    menu: {
      panelAriaLabel: 'Profile and display settings menu',
      registeredUserLabel: 'User Name',
      switchUserAria: 'Change name / Log out',
      appearanceLabel: 'Appearance',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      toggleThemeAria: 'Toggle dark or light mode',
      languageLabel: 'Language',
      langId: 'Indonesia',
      langEn: 'English',
      adminSectionLabel: 'Admin Access',
      adminLoginBtn: 'Admin Login (Google)',
      adminLogoutBtn: 'Admin Logout',
      adminLoggingIn: 'Signing in...',
      adminActiveBadge: 'Admin Active',
      adminErrorNotConfigured:
        'Firebase is not configured yet. Add your Firebase config inside js/firebase.js.',
      adminErrorNotAuthorized:
        'This Google account is not authorized as an Admin.',
      adminErrorPopupClosed: 'Login window was closed before finishing.',
      adminErrorNetwork: 'Unable to reach authentication service. Try again.',
    },
    onboarding: {
      heading: 'Welcome to the Digital Literacy Platform',
      description:
        'Enter your name to get started. Your name is saved automatically on this device and will be used on the quiz leaderboard.',
      nameLabel: 'User Name',
      namePlaceholder: 'Enter your name',
      submitButton: 'Enter Platform',
      errorEmpty: 'Please enter your name first.',
      errorTooShort: 'Name must be at least 2 characters long.',
      deviceNote:
        'You can change your name anytime from the top-right menu, and your leaderboard entries will update automatically.',
      languageLabel: 'Language',
    },
    home: {
      heroTitle: 'Think Critically Online, Act Ethically in Digital Spaces',
      heroDescription:
        'A concise learning space for university students to spot hoaxes, apply Pancasila-based digital ethics, and test their verification skills through an interactive quiz.',
      aboutEyebrow: 'About This Platform',
      aboutHeading: 'Why Digital Literacy Matters for Everyone',
      aboutParagraphs: [
        'The Student Digital Literacy Platform is designed as a concise, trustworthy, and device-friendly self-learning hub to help university students and everyday internet users navigate today’s fast-moving world of social media and artificial intelligence. With hoaxes, phishing scams, personal data leaks, and online harassment on the rise, the ability to verify information critically has become an essential everyday life skill.',
        'All learning content on this platform is curated systematically from official guidelines and credible references. You can read 10 practical guides on anti-hoax verification and digital security, explore 10 essential glossary terms complete with attack variants and real-world case examples, and learn how the five principles of Pancasila alongside digital citizen rights and duties apply online.',
        'Beyond reading, you can challenge yourself with an interactive quiz in 10, 15, or 20 randomized question modes from a 90-question bank, complete with detailed answer explanations and 3 dedicated Top 10 leaderboards ranked by highest accuracy and fastest completion time. The platform supports light and dark themes, Indonesian and English switching, and smooth responsiveness across phones, tablets, laptops, and desktops.',
      ],
      featuresEyebrow: 'Four Core Features',
      featuresHeading: 'Four Core Pillars of Learning',
      card1Title: 'Anti-Hoax Articles',
      card1Description:
        'Explore the 4 pillars of digital literacy, fact-checking techniques, data privacy law, 2FA account security, and academic citation ethics from verified sources.',
      card1Action: function (count) {
        return 'Read ' + count + ' Articles';
      },
      card2Title: 'Digital Glossary',
      card2Description:
        'Browse essential cybersecurity and digital literacy terms such as Phishing, Deepfake, Doxing, and 2FA with instant search.',
      card2Action: function (count) {
        return 'Browse ' + count + ' Terms';
      },
      card3Title: 'Digital Ethics & Pancasila',
      card3Description:
        'Learn how the five principles of Pancasila along with digital citizen rights and duties guide everyday online behavior.',
      card3Action: 'Explore Ethics',
      card4Title: 'Digital Literacy Quiz',
      card4Description:
        'Pick 10, 15, or 20 randomized questions from articles, glossary terms, and Pancasila ethics, then compete on accuracy and speed across 3 leaderboards.',
      card4Action: 'Start Quiz',
    },
    articles: {
      eyebrow: 'Articles & Glossary',
      headingArticles: 'Ten Practical Digital Literacy Guides',
      subtitleArticles:
        'Ten trusted guides backed by official sources covering the 4 pillars, fact-checking, phishing, data privacy law, AI deepfakes, 2FA security, and copyright.',
      headingGlossary: 'Digital Literacy Glossary',
      subtitleGlossary:
        'Learn key terms in digital literacy and cybersecurity with real-world examples and practical prevention tips.',
      tabArticles: 'Articles',
      tabGlossary: 'Glossary',
      readMinutes: function (mins) {
        return mins + ' min';
      },
      readArticleBtn: 'Read Article',
      searchPlaceholder: 'Search terms (e.g., phishing, doxing, deepfake)...',
      searchAriaLabel: 'Search digital literacy terms',
      termCount: function (filtered, total) {
        return filtered + ' of ' + total + ' terms';
      },
      noTermTitle: 'No matching terms found',
      noTermDesc: 'Try another keyword such as phishing, doxing, or echo chamber.',
      resetSearch: 'Reset Search',
      exploreTermBtn: 'Explore',
      termMetaSummary: function (variantsCount, sourcesCount) {
        return variantsCount + ' types · ' + sourcesCount + ' sources';
      },
    },
    articleDetail: {
      backToList: 'Back to Articles',
      articleBadgePrefix: 'Article',
      readTime: function (mins) {
        return mins + ' min read';
      },
      sourcesTitle: 'Official Sources & Reference Links',
      sourcesSubtitle:
        'Open the links below to read original references from the respective official institutions.',
      relatedEyebrow: 'Related Reading',
      relatedHeading: 'Read More Articles',
      readArticleBtn: 'Read Article',
    },
    glossaryDetail: {
      backToGlossary: 'Back to Digital Glossary',
      termBadgePrefix: 'Term',
      readTime: function (mins) {
        return mins + ' min read';
      },
      overviewHeading: 'Detailed Overview',
      preventionHeading: 'How to Prevent & Respond',
      sourcesTitle: 'Trusted Sources & Reference Links',
      sourcesSubtitle:
        'Open the links below to explore official documentation and guidance from trusted institutions.',
      relatedEyebrow: 'Related Terms',
      relatedHeading: 'Explore More Terms',
      exploreTermBtn: 'Explore Term',
    },
    ethics: {
      eyebrow: 'Ethics & Pancasila',
      heading: 'Digital Ethics Grounded in Pancasila',
      subtitle:
        'The five principles of Pancasila serve as a moral compass for students to keep digital spaces honest, empathetic, and unifying.',
      pancasilaEyebrow: 'Five Core Values in Digital Spaces',
      pancasilaHeading: 'Connecting Pancasila to Digital Ethics',
      pancasilaSubtitle:
        'Choose a principle below to see how its values guide everyday student life online.',
      silaOfFive: function (num) {
        return 'Principle ' + num + ' of 5';
      },
      selectPrincipleAria: 'Select a Pancasila Principle',
      civicEyebrow: 'Balancing Digital Citizenship',
      civicHeading: 'Citizen Rights and Duties in Digital Spaces',
      civicSubtitle:
        'Freedom to access information and express ideas online always goes hand in hand with responsibility toward fellow citizens.',
      rightsTitle: 'Citizen Rights in Digital Spaces',
      rightsSubtitle: 'What every internet user is entitled to experience.',
      dutiesTitle: 'Citizen Duties in Digital Spaces',
      dutiesSubtitle: 'Shared responsibilities to keep the internet healthy.',
    },
    quiz: {
      eyebrow: function (mode) {
        return 'Interactive Quiz · ' + mode + ' Random Questions';
      },
      heading: 'Digital Literacy Quiz',
      subtitle:
        'Choose 10, 15, or 20 questions from a 90-question bank. Leaderboard rankings prioritize highest correct answers, with fastest completion time breaking ties.',
      modeSelectLabel: 'Choose Question Count',
      modeOptionLabel: function (mode) {
        return mode + ' Questions';
      },
      modeOptionDesc: function (mode) {
        if (mode === 10) return 'Quick warm-up';
        if (mode === 15) return 'Standard challenge';
        return 'Full challenge';
      },
      statQuestions: 'Questions / Run',
      statBank: 'Question Bank',
      statBestScore: 'Top Score',
      readyCardEyebrow: 'Ready to Test Your Skills?',
      readyCardTitle: 'Configure Quiz Session',
      activePlayerLabel: 'User Name',
      lockedPlayerNote:
        'Your leaderboard record updates automatically when you score higher or finish faster on the same score. You can change your user name anytime from the top-right menu.',
      startButton: function (mode) {
        return 'Start ' + mode + '-Question Quiz';
      },
      leaderboardsEyebrow: 'Real-Time Leaderboards · Top 10',
      leaderboardsHeading: 'Standings Across All 3 Quiz Modes',
      leaderboardsSubtitle:
        'Ranked by highest correct answers first, then fastest completion time on ties.',
      adminActiveNotice: 'Admin mode active — leaderboard reset controls unlocked.',
      questionCounter: function (current, total) {
        return 'Question ' + current + ' of ' + total;
      },
      typeTrueFalse: 'True / False',
      typeMultipleChoice: 'Multiple Choice',
      savingScore: 'Saving your score to the leaderboard...',
      autoAdvanceHint: 'Select an option to advance automatically to the next question.',
      resultEyebrow: 'Final Quiz Results',
      correctLabel: 'Correct',
      wrongLabel: 'Incorrect',
      allLabel: 'All',
      newBestBadge: 'New Record!',
      recordCreatedNote: 'Your first score has been recorded on the Leaderboard.',
      recordImprovedNote: function (prev, prevTime) {
        return (
          'Your new run beat your previous record (' +
          prev +
          ' correct · ' +
          prevTime +
          ') and updated the Leaderboard.'
        );
      },
      recordNotImprovedNote: function (best, total, bestTime) {
        return (
          'Your previous record (' +
          best +
          '/' +
          total +
          ' correct · ' +
          bestTime +
          ') remains stronger, so the Leaderboard keeps your best run.'
        );
      },
      finalScoreLabel: 'Your Final Score',
      bestScoreLabel: 'Mode Top Score',
      rankTimeLabel: 'Rank & Time',
      noRecordYet: 'No record yet',
      playAgainBtn: function (mode) {
        return 'Play Again (' + mode + ' New Questions)';
      },
      backToLobbyBtn: 'View All 3 Leaderboards & Modes',
      reviewHeading: 'Answer Explanations',
      reviewAllHeading: function (total) {
        return 'All Question Explanations (' + total + ')';
      },
      reviewSubtitle:
        'Review which answers were right or wrong along with the full explanation for each question.',
      reviewEmptyWrong: 'Awesome! You had zero incorrect answers in this run.',
      reviewEmptyCorrect:
        'No correct answers in this run yet. Review all explanations under All.',
      questionPrefix: 'Question',
      badgeCorrect: 'Correct',
      badgeWrong: 'Incorrect',
      yourAnswerLabel: 'Your answer:',
      correctAnswerLabel: 'Correct answer:',
    },
    leaderboard: {
      title: 'Leaderboard',
      titleForMode: function (mode) {
        return mode + '-Question Leaderboard';
      },
      subtitle: 'Top 10 by highest accuracy & fastest time',
      topTenTag: 'Top 10',
      cloudLabel: 'Live Sync',
      localLabel: 'Local Mode',
      loadingLabel: 'Loading leaderboard...',
      emptyTitle: 'No players yet',
      emptyDescMode: function (mode) {
        return 'Finish a ' + mode + '-question quiz to claim the #1 spot!';
      },
      youBadge: 'You',
      rankLabel: 'Rank',
      correctWord: 'correct',
      resetBtn: 'Reset',
      resettingBtn: 'Resetting...',
      confirmResetLabel: 'Clear all scores?',
      confirmYes: 'Yes, Reset',
      confirmCancel: 'Cancel',
    },
    offline: {
      bannerText:
        'You are offline. Articles, Ethics, and Quiz remain available from local cache.',
    },
    pwa: {
      installBtn: 'Install App',
      installBtnAria: 'Install app to your device',
      modalTitle: 'Install Digital Literacy',
      modalSubtitle:
        'Add this app to your home screen to launch it like a native app and keep accessing it offline.',
      closeAria: 'Close installation guide',
      iosSteps: [
        'Tap the Share icon at the bottom bar of Safari.',
        'Scroll down and choose "Add to Home Screen".',
        'Tap Add in the top-right corner to save the app.',
      ],
      gotItBtn: 'Got It',
    },
    footer: {
      brand: 'Digital Literacy Platform',
      subtitle: 'OBE Showcase • Informatics Program',
    },
  },
};

export function getTranslations(language = 'id') {
  return language === 'en' ? UI_TRANSLATIONS.en : UI_TRANSLATIONS.id;
}

if (typeof window !== 'undefined') {
  window.LitDigitalData = window.LitDigitalData || {};
  window.LitDigitalData.UI_TRANSLATIONS = UI_TRANSLATIONS;
}

export default UI_TRANSLATIONS;
