/* Kamus Terjemahan Antarmuka (Bahasa Indonesia & Bahasa Inggris — ES Module) */
export const UI_TRANSLATIONS = {
  id: {
    appTitle: 'NETRA: Nalar Etis & Literasi Ruang Maya',
    brandShort: 'NETRA',
    brandAriaLabel: 'NETRA, Kembali ke Beranda',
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
      registeredUserLabel: 'Pengguna',
      switchUserAria: 'Ganti nama atau keluar',
      appearanceLabel: 'Tampilan',
      lightMode: 'Terang',
      darkMode: 'Gelap',
      toggleThemeAria: 'Ubah mode gelap atau terang',
      paletteLabel: 'Palet Warna',
      palettes: {
        terracotta: 'Terracotta',
        sage: 'Forest Sage',
        cobalt: 'Editorial Cobalt',
        plum: 'Deep Plum',
        monochrome: 'Monochrome',
      },
      languageLabel: 'Bahasa',
      langId: 'Indonesia',
      langEn: 'English',
      adminSectionLabel: 'Akses Admin NETRA',
      adminLoginBtn: 'Masuk Admin (Google)',
      adminLogoutBtn: 'Keluar Admin',
      adminLoggingIn: 'Memproses...',
      adminActiveBadge: 'Aktif',
      adminErrorNotConfigured:
        'Konfigurasi Firebase belum diisi. Lengkapi pengaturan di file js/firebase.js terlebih dahulu.',
      adminErrorNotAuthorized:
        'Akun Google ini tidak terdaftar sebagai Admin.',
      adminErrorPopupClosed: 'Jendela masuk ditutup sebelum verifikasi selesai.',
      adminErrorNetwork: 'Koneksi ke layanan autentikasi gagal. Coba beberapa saat lagi.',
    },
    onboarding: {
      heading: 'Melihat Jernih di Ruang Digital',
      description: '',
      nameLabel: 'Nama Lengkap atau Panggilan',
      namePlaceholder: 'Contoh: Raka Pratama',
      submitButton: 'Masuk ke NETRA',
      errorEmpty: 'Masukkan namamu terlebih dahulu.',
      errorTooShort: 'Nama minimal terdiri dari 2 karakter.',
      deviceNote:
        'Nama dapat diubah kapan saja melalui menu di pojok kanan atas.',
      languageLabel: 'Bahasa',
    },
    home: {
      heroTitle: 'Melihat Jernih di Ruang Digital',
      heroDescription:
        'Nalar Etis & Literasi Ruang Maya adalah ruang belajar ringkas bagi mahasiswa dan masyarakat untuk memeriksa kebenaran kabar, menjaga keamanan akun, mempraktikkan etika Pancasila, serta menguji ketelitian lewat kuis berperingkat.',
      aboutEyebrow: 'Tentang NETRA',
      aboutHeading: 'Kejernihan Pandang di Tengah Riuh Internet',
      aboutParagraphs: [
        '"Netra" berarti mata atau kejernihan pandang, sekaligus merujuk pada "Net" sebagai ruang internet. Setiap hari kita menerima puluhan pesan berantai, potongan video viral, hingga tautan mencurigakan di grup kelas dan media sosial. Tanpa kebiasaan memeriksa sumber, siapa pun (baik mahasiswa maupun masyarakat umum) mudah terkecoh hoaks, jebakan phishing, kebocoran data pribadi, atau ikut terseret perundungan daring.',
        'NETRA (Nalar Etis & Literasi Ruang Maya) hadir sebagai ruang belajar mandiri yang ringkas dan bersumber dari rujukan resmi supaya nyaman dibaca lewat HP maupun laptop. Di sini kamu bisa membaca 10 artikel panduan anti-hoaks dan keamanan akun, menelusuri 10 kamus istilah digital lengkap dengan ragam modus dan kasus nyatanya, serta mempelajari penerapan lima sila Pancasila beserta hak dan kewajiban warga negara di internet.',
        'Setelah memahami materinya, kamu dapat langsung melatih ketelitian lewat kuis acak 10, 15, atau 20 soal dari bank 90 soal yang dilengkapi pembahasan tiap nomor serta 3 papan skor Top 10 berdasarkan ketepatan dan kecepatan. NETRA dibangun sebagai karya Gelar Karya OBE Program Studi Informatika, FTIK Universitas Pancasakti Tegal (2026).',
      ],
      featuresEyebrow: 'Ruang Materi',
      featuresHeading: 'Pilih Topik yang Ingin Dipelajari',
      card1Title: 'Artikel Panduan',
      card1Description:
        'Kurikulum 4 pilar, verifikasi fakta, pelindungan data UU PDP, keamanan akun 2FA, hingga etika sitasi akademik.',
      card1Action: function (count) {
        return 'Buka ' + count + ' Artikel';
      },
      card2Title: 'Kamus Istilah',
      card2Description:
        'Referensi cepat untuk istilah seperti Phishing, Deepfake, Doxing, hingga Echo Chamber lengkap dengan cara mencegahnya.',
      card2Action: function (count) {
        return 'Telusuri ' + count + ' Istilah';
      },
      card3Title: 'Etika Pancasila',
      card3Description:
        'Penerapan lima sila Pancasila beserta batas hak dan kewajiban warga negara saat berinteraksi di ruang daring.',
      card3Action: 'Pelajari Etika',
      card4Title: 'Uji Pemahaman',
      card4Description:
        'Latihan soal acak dengan tiga pilihan durasi, pembahasan langsung tiap nomor, dan peringkat berdasarkan ketepatan serta kecepatan.',
      card4Action: 'Mulai Kuis',
    },
    articles: {
      eyebrow: 'Pustaka',
      headingArticles: 'Panduan Literasi Digital',
      subtitleArticles:
        'Sepuluh bacaan terkurasi dari lembaga rujukan mengenai verifikasi informasi, keamanan akun, privasi data, dan hak cipta.',
      headingGlossary: 'Kamus Istilah',
      subtitleGlossary:
        'Rangkuman istilah keamanan dan media daring beserta pola serangan, kasus di lapangan, serta langkah antisipasinya.',
      tabArticles: 'Artikel',
      tabGlossary: 'Kamus',
      readMinutes: function (mins) {
        return mins + ' mnt';
      },
      readArticleBtn: 'Baca',
      searchPlaceholder: 'Cari istilah, mis. phishing, doxing, atau deepfake',
      searchAriaLabel: 'Cari istilah',
      termCount: function (filtered, total) {
        return filtered + ' dari ' + total + ' entri';
      },
      noTermTitle: 'Tidak ada hasil yang cocok',
      noTermDesc: 'Gunakan kata kunci lain seperti phishing, doxing, atau echo chamber.',
      resetSearch: 'Atur Ulang',
      exploreTermBtn: 'Buka',
      termMetaSummary: function (variantsCount, sourcesCount) {
        return variantsCount + ' ragam · ' + sourcesCount + ' rujukan';
      },
    },
    articleDetail: {
      backToList: 'Daftar Artikel',
      articleBadgePrefix: 'Artikel',
      readTime: function (mins) {
        return mins + ' menit baca';
      },
      sourcesTitle: 'Rujukan Resmi',
      sourcesSubtitle:
        'Tautan berikut mengarah langsung ke dokumen dan halaman lembaga terkait.',
      relatedEyebrow: 'Selanjutnya',
      relatedHeading: 'Artikel Terkait',
      readArticleBtn: 'Baca',
    },
    glossaryDetail: {
      backToGlossary: 'Kamus Istilah',
      termBadgePrefix: 'Istilah',
      readTime: function (mins) {
        return mins + ' menit baca';
      },
      overviewHeading: 'Ulasan Utama',
      preventionHeading: 'Langkah Pencegahan',
      sourcesTitle: 'Rujukan Pendukung',
      sourcesSubtitle:
        'Telusuri dokumen asli dari lembaga rujukan melalui tautan di bawah ini.',
      relatedEyebrow: 'Selanjutnya',
      relatedHeading: 'Istilah Terkait',
      exploreTermBtn: 'Lihat',
    },
    ethics: {
      eyebrow: 'Pedoman Etika',
      heading: 'Etika Ruang Digital',
      subtitle:
        'Nilai luhur Pancasila sebagai pegangan praktis dalam berbicara, menyaring informasi, dan menghargai sesama di internet.',
      pancasilaEyebrow: 'Lima Sila',
      pancasilaHeading: 'Implementasi di Lingkungan Kampus',
      pancasilaSubtitle:
        'Pilih sila di samping untuk membaca maknanya beserta contoh sikap yang relevan dalam keseharian mahasiswa.',
      silaOfFive: function (num) {
        return 'Sila ' + num + ' dari 5';
      },
      selectPrincipleAria: 'Pilih Sila Pancasila',
      civicEyebrow: 'Warga Digital',
      civicHeading: 'Hak dan Kewajiban',
      civicSubtitle:
        'Kebebasan mengakses informasi dan menyampaikan pendapat selalu berjalan beriringan dengan tanggung jawab bersama.',
      rightsTitle: 'Hak Warga Digital',
      rightsSubtitle: 'Jaminan dasar yang layak diterima setiap pengguna internet.',
      dutiesTitle: 'Kewajiban Warga Digital',
      dutiesSubtitle: 'Tanggung jawab bersama untuk menjaga ekosistem daring tetap aman.',
    },
    quiz: {
      eyebrow: function (mode) {
        return 'Evaluasi · ' + mode + ' Soal Acak';
      },
      heading: 'Uji Pemahaman',
      subtitle:
        'Pilih paket 10, 15, atau 20 pertanyaan dari bank 90 soal. Peringkat dihitung dari jumlah jawaban benar terbanyak, lalu durasi tercepat.',
      modeSelectLabel: 'Pilih Paket Soal',
      modeOptionLabel: function (mode) {
        return mode + ' Soal';
      },
      modeOptionDesc: function (mode) {
        if (mode === 10) return 'Sesi singkat';
        if (mode === 15) return 'Sesi standar';
        return 'Sesi penuh';
      },
      statQuestions: 'Jumlah Soal',
      statBank: 'Bank Pertanyaan',
      statBestScore: 'Rekor Terbaik',
      readyCardEyebrow: 'Pengaturan Sesi',
      readyCardTitle: 'Siap Memulai',
      activePlayerLabel: 'Peserta',
      lockedPlayerNote:
        'Peringkat diperbarui otomatis saat skormu lebih tinggi atau waktumu lebih singkat. Nama peserta dapat diubah melalui menu kanan atas.',
      startButton: function (mode) {
        return 'Mulai (' + mode + ' Soal)';
      },
      leaderboardsEyebrow: 'Papan Peringkat',
      leaderboardsHeading: 'Sepuluh Besar Tiap Mode',
      leaderboardsSubtitle:
        'Diurutkan berdasarkan ketepatan jawaban tertinggi dan waktu penyelesaian tersingkat.',
      adminActiveNotice: 'Mode Admin aktif. Kendali reset papan peringkat tersedia.',
      questionCounter: function (current, total) {
        return 'Nomor ' + current + ' dari ' + total;
      },
      typeTrueFalse: 'Benar / Salah',
      typeMultipleChoice: 'Pilihan Ganda',
      savingScore: 'Menyimpan hasil ke papan peringkat...',
      autoAdvanceHint: 'Pilih satu jawaban untuk lanjut otomatis ke nomor berikutnya.',
      resultEyebrow: 'Ringkasan Hasil',
      correctLabel: 'Benar',
      wrongLabel: 'Salah',
      allLabel: 'Semua',
      newBestBadge: 'Rekor Baru',
      recordCreatedNote: 'Skor pertamamu telah tercatat di papan peringkat.',
      recordImprovedNote: function (prev, prevTime) {
        return (
          'Hasil ini melampaui catatan sebelumnya (' +
          prev +
          ' benar · ' +
          prevTime +
          ') dan langsung diperbarui.'
        );
      },
      recordNotImprovedNote: function (best, total, bestTime) {
        return (
          'Rekor sebelumnya (' +
          best +
          '/' +
          total +
          ' benar · ' +
          bestTime +
          ') masih lebih unggul, sehingga catatan terbaikmu tetap dipertahankan.'
        );
      },
      finalScoreLabel: 'Skor Sesi',
      bestScoreLabel: 'Rekor Mode Ini',
      rankTimeLabel: 'Peringkat & Durasi',
      noRecordYet: 'Belum tercatat',
      playAgainBtn: function (mode) {
        return 'Ulangi (' + mode + ' Soal Baru)';
      },
      backToLobbyBtn: 'Lihat Papan Peringkat',
      reviewHeading: 'Pembahasan Jawaban',
      reviewAllHeading: function (total) {
        return 'Semua Nomor (' + total + ')';
      },
      reviewSubtitle:
        'Tinjau ulang setiap jawaban beserta penjelasan ringkas untuk memperkuat pemahaman.',
      reviewEmptyWrong: 'Seluruh pertanyaan pada sesi ini berhasil dijawab tepat.',
      reviewEmptyCorrect:
        'Belum ada jawaban tepat pada sesi ini. Periksa penjelasannya di tab Semua.',
      questionPrefix: 'Nomor',
      badgeCorrect: 'Benar',
      badgeWrong: 'Salah',
      yourAnswerLabel: 'Jawabanmu:',
      correctAnswerLabel: 'Kunci jawaban:',
    },
    leaderboard: {
      title: 'Papan Peringkat',
      titleForMode: function (mode) {
        return 'Mode ' + mode + ' Soal';
      },
      subtitle: 'Top 10 berdasarkan skor tertinggi dan waktu tercepat',
      topTenTag: 'Top 10',
      cloudLabel: 'Sinkron',
      localLabel: 'Lokal',
      loadingLabel: 'Memuat data peringkat...',
      emptyTitle: 'Belum ada catatan',
      emptyDescMode: function (mode) {
        return 'Selesaikan mode ' + mode + ' soal untuk menempati posisi pertama.';
      },
      youBadge: 'Anda',
      rankLabel: 'Peringkat',
      correctWord: 'benar',
      resetBtn: 'Reset',
      resettingBtn: 'Mereset...',
      confirmResetLabel: 'Hapus seluruh skor?',
      confirmYes: 'Ya, Hapus',
      confirmCancel: 'Batal',
    },
    offline: {
      bannerText:
        'Koneksi terputus. Seluruh artikel, materi etika, dan kuis tetap dapat diakses secara lokal.',
    },
    pwa: {
      installBtn: 'Pasang',
      installBtnAria: 'Pasang NETRA ke perangkat',
      modalTitle: 'Pasang NETRA',
      modalSubtitle:
        'Tambahkan NETRA ke layar utama supaya bisa dibuka langsung seperti aplikasi dan tetap siap dipakai saat offline.',
      closeAria: 'Tutup panduan',
      iosSteps: [
        'Ketuk tombol Bagikan (Share) pada bilah bawah Safari.',
        'Gulir ke bawah lalu pilih "Tambahkan ke Layar Utama" (Add to Home Screen).',
        'Ketuk Tambah di pojok kanan atas untuk menyimpan.',
      ],
      gotItBtn: 'Mengerti',
    },
    footer: {
      brand: 'NETRA',
      subtitle: 'Nalar Etis & Literasi Ruang Maya',
      copyright: '© 2026 Informatika 1A · FTIK Universitas Pancasakti Tegal',
    },
  },

  en: {
    appTitle: 'NETRA: Ethical Reasoning & Digital Literacy',
    brandShort: 'NETRA',
    brandAriaLabel: 'NETRA, Back to Home',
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
      registeredUserLabel: 'Participant',
      switchUserAria: 'Change name or sign out',
      appearanceLabel: 'Appearance',
      lightMode: 'Light',
      darkMode: 'Dark',
      toggleThemeAria: 'Switch between dark and light mode',
      paletteLabel: 'Color Palette',
      palettes: {
        terracotta: 'Terracotta',
        sage: 'Forest Sage',
        cobalt: 'Editorial Cobalt',
        plum: 'Deep Plum',
        monochrome: 'Monochrome',
      },
      languageLabel: 'Language',
      langId: 'Indonesia',
      langEn: 'English',
      adminSectionLabel: 'NETRA Admin Access',
      adminLoginBtn: 'Admin Sign In (Google)',
      adminLogoutBtn: 'Sign Out Admin',
      adminLoggingIn: 'Signing in...',
      adminActiveBadge: 'Active',
      adminErrorNotConfigured:
        'Firebase is not configured yet. Add your project credentials in js/firebase.js first.',
      adminErrorNotAuthorized:
        'This Google account is not authorized as Admin.',
      adminErrorPopupClosed: 'The sign-in window closed before verification completed.',
      adminErrorNetwork: 'Unable to reach authentication service. Please try again.',
    },
    onboarding: {
      heading: 'See Clearly in the Digital Space',
      description: '',
      nameLabel: 'Full Name or Nickname',
      namePlaceholder: 'e.g. Raka Pratama',
      submitButton: 'Enter NETRA',
      errorEmpty: 'Please enter your name first.',
      errorTooShort: 'Name must be at least 2 characters.',
      deviceNote:
        'You can update your name anytime from the top-right menu.',
      languageLabel: 'Language',
    },
    home: {
      heroTitle: 'See Clearly in the Digital Space',
      heroDescription:
        'Ethical Reasoning & Digital Literacy is a concise study space for students and the public to verify claims, safeguard accounts, practice Pancasila digital ethics, and sharpen judgment through ranked quizzes.',
      aboutEyebrow: 'About NETRA',
      aboutHeading: 'Clear Sight in a Noisy Online World',
      aboutParagraphs: [
        '"Netra" means the eye or clarity of sight, while echoing "Net" for the connected web. Every day our chats and feeds fill up with forwarded rumors, out-of-context clips, and suspicious links. Without a steady habit of checking sources, anyone (students and the wider public alike) can fall for hoaxes, phishing traps, data leaks, or online harassment.',
        'NETRA (Ethical Reasoning & Digital Literacy) is built as a self-paced, source-backed learning space that reads cleanly on both phones and laptops. Inside, you can read 10 practical guides on fact-checking and account security, search 10 digital glossary entries with real attack patterns and cases, and explore how Pancasila’s five principles and civic rights apply online.',
        'Whenever you want to put your reading to the test, try a randomized 10-, 15-, or 20-question quiz drawn from a 90-question bank, complete with per-item explanations and 3 Top 10 standings ranked by accuracy and speed. NETRA was created for the 2026 OBE Showcase of the Informatics Study Program, FTIK Universitas Pancasakti Tegal.',
      ],
      featuresEyebrow: 'Curriculum',
      featuresHeading: 'Choose a Topic to Explore',
      card1Title: 'Study Guides',
      card1Description:
        'The 4 literacy pillars, fact-checking methods, UU PDP data protection, 2FA account safety, and academic citation ethics.',
      card1Action: function (count) {
        return 'Read ' + count + ' Guides';
      },
      card2Title: 'Digital Glossary',
      card2Description:
        'Fast lookup for terms like Phishing, Deepfake, Doxing, and Echo Chamber with real cases and safeguards.',
      card2Action: function (count) {
        return 'Browse ' + count + ' Terms';
      },
      card3Title: 'Pancasila Ethics',
      card3Description:
        'Applying Indonesia’s five foundational principles alongside digital rights and responsibilities on campus.',
      card3Action: 'Explore Ethics',
      card4Title: 'Knowledge Quiz',
      card4Description:
        'Timed practice across three session lengths with instant answer breakdowns and ranked standings.',
      card4Action: 'Take Quiz',
    },
    articles: {
      eyebrow: 'Library',
      headingArticles: 'Digital Literacy Guides',
      subtitleArticles:
        'Ten source-backed reads on verification habits, account security, personal data protection, and copyright.',
      headingGlossary: 'Digital Glossary',
      subtitleGlossary:
        'Concise entries on online threats and media habits with attack patterns, real incidents, and safeguards.',
      tabArticles: 'Articles',
      tabGlossary: 'Glossary',
      readMinutes: function (mins) {
        return mins + ' min';
      },
      readArticleBtn: 'Read',
      searchPlaceholder: 'Search terms, e.g. phishing, doxing, deepfake',
      searchAriaLabel: 'Search glossary terms',
      termCount: function (filtered, total) {
        return filtered + ' of ' + total + ' entries';
      },
      noTermTitle: 'No matching entries',
      noTermDesc: 'Try another keyword such as phishing, doxing, or echo chamber.',
      resetSearch: 'Reset',
      exploreTermBtn: 'Open',
      termMetaSummary: function (variantsCount, sourcesCount) {
        return variantsCount + ' types · ' + sourcesCount + ' sources';
      },
    },
    articleDetail: {
      backToList: 'All Articles',
      articleBadgePrefix: 'Article',
      readTime: function (mins) {
        return mins + ' min read';
      },
      sourcesTitle: 'Official References',
      sourcesSubtitle:
        'Follow these links to consult primary publications from each institution.',
      relatedEyebrow: 'Continue Reading',
      relatedHeading: 'Related Articles',
      readArticleBtn: 'Read',
    },
    glossaryDetail: {
      backToGlossary: 'Glossary Index',
      termBadgePrefix: 'Entry',
      readTime: function (mins) {
        return mins + ' min read';
      },
      overviewHeading: 'Overview',
      preventionHeading: 'Prevention Steps',
      sourcesTitle: 'Supporting References',
      sourcesSubtitle:
        'Consult the original institutional guidance through the links below.',
      relatedEyebrow: 'Continue Reading',
      relatedHeading: 'Related Terms',
      exploreTermBtn: 'View',
    },
    ethics: {
      eyebrow: 'Ethics Guide',
      heading: 'Digital Civic Ethics',
      subtitle:
        'Pancasila’s five principles translated into everyday standards for speech, verification, and mutual respect online.',
      pancasilaEyebrow: 'Five Principles',
      pancasilaHeading: 'Campus Practice',
      pancasilaSubtitle:
        'Select any principle to review its digital value and concrete application in university life.',
      silaOfFive: function (num) {
        return 'Principle ' + num + ' of 5';
      },
      selectPrincipleAria: 'Select a Pancasila Principle',
      civicEyebrow: 'Citizenship',
      civicHeading: 'Rights and Duties',
      civicSubtitle:
        'Online freedom to learn and speak always carries a shared responsibility toward other users.',
      rightsTitle: 'Digital Rights',
      rightsSubtitle: 'Core protections every internet user can rightfully expect.',
      dutiesTitle: 'Digital Duties',
      dutiesSubtitle: 'Shared responsibilities that keep online communities safe and civil.',
    },
    quiz: {
      eyebrow: function (mode) {
        return 'Assessment · ' + mode + ' Random Questions';
      },
      heading: 'Knowledge Quiz',
      subtitle:
        'Choose 10, 15, or 20 questions from a 90-item bank. Standings rank highest accuracy first, with fastest completion breaking ties.',
      modeSelectLabel: 'Session Length',
      modeOptionLabel: function (mode) {
        return mode + ' Questions';
      },
      modeOptionDesc: function (mode) {
        if (mode === 10) return 'Quick run';
        if (mode === 15) return 'Standard run';
        return 'Full run';
      },
      statQuestions: 'Questions',
      statBank: 'Question Bank',
      statBestScore: 'Personal Best',
      readyCardEyebrow: 'Session Setup',
      readyCardTitle: 'Ready to Begin',
      activePlayerLabel: 'Participant',
      lockedPlayerNote:
        'Standings update automatically whenever you beat your score or finish faster on a tie. Change your name anytime from the top-right menu.',
      startButton: function (mode) {
        return 'Start (' + mode + ' Questions)';
      },
      leaderboardsEyebrow: 'Standings',
      leaderboardsHeading: 'Top 10 Across All Modes',
      leaderboardsSubtitle:
        'Ranked by highest accuracy first and shortest completion duration second.',
      adminActiveNotice: 'Admin mode active. Standings reset controls are enabled.',
      questionCounter: function (current, total) {
        return 'Item ' + current + ' of ' + total;
      },
      typeTrueFalse: 'True / False',
      typeMultipleChoice: 'Multiple Choice',
      savingScore: 'Recording score to standings...',
      autoAdvanceHint: 'Select an option to advance automatically.',
      resultEyebrow: 'Session Summary',
      correctLabel: 'Correct',
      wrongLabel: 'Incorrect',
      allLabel: 'All',
      newBestBadge: 'New Best',
      recordCreatedNote: 'Your initial score has been posted to the standings.',
      recordImprovedNote: function (prev, prevTime) {
        return (
          'This run surpassed your previous best (' +
          prev +
          ' correct · ' +
          prevTime +
          ') and updated the board.'
        );
      },
      recordNotImprovedNote: function (best, total, bestTime) {
        return (
          'Your earlier record (' +
          best +
          '/' +
          total +
          ' correct · ' +
          bestTime +
          ') remains higher and stays on the board.'
        );
      },
      finalScoreLabel: 'Session Score',
      bestScoreLabel: 'Mode Best',
      rankTimeLabel: 'Rank & Duration',
      noRecordYet: 'Not recorded',
      playAgainBtn: function (mode) {
        return 'Retry (' + mode + ' New Items)';
      },
      backToLobbyBtn: 'View Standings',
      reviewHeading: 'Answer Breakdown',
      reviewAllHeading: function (total) {
        return 'All Items (' + total + ')';
      },
      reviewSubtitle:
        'Review each response with concise rationale to reinforce key concepts.',
      reviewEmptyWrong: 'Every item in this session was answered accurately.',
      reviewEmptyCorrect:
        'No accurate answers recorded in this session. Inspect explanations under All.',
      questionPrefix: 'Item',
      badgeCorrect: 'Correct',
      badgeWrong: 'Incorrect',
      yourAnswerLabel: 'Your response:',
      correctAnswerLabel: 'Correct answer:',
    },
    leaderboard: {
      title: 'Standings',
      titleForMode: function (mode) {
        return mode + '-Question Mode';
      },
      subtitle: 'Top 10 by highest accuracy and shortest duration',
      topTenTag: 'Top 10',
      cloudLabel: 'Live',
      localLabel: 'Local',
      loadingLabel: 'Loading standings...',
      emptyTitle: 'No entries yet',
      emptyDescMode: function (mode) {
        return 'Complete the ' + mode + '-question mode to claim rank #1.';
      },
      youBadge: 'You',
      rankLabel: 'Rank',
      correctWord: 'correct',
      resetBtn: 'Reset',
      resettingBtn: 'Resetting...',
      confirmResetLabel: 'Clear all scores?',
      confirmYes: 'Yes, Clear',
      confirmCancel: 'Cancel',
    },
    offline: {
      bannerText:
        'Connection lost. All articles, ethics guides, and quiz items remain accessible locally.',
    },
    pwa: {
      installBtn: 'Install',
      installBtnAria: 'Install NETRA to device',
      modalTitle: 'Install NETRA',
      modalSubtitle:
        'Save a shortcut so NETRA opens like a standalone app and stays ready even offline.',
      closeAria: 'Close guide',
      iosSteps: [
        'Tap the Share button in Safari’s bottom bar.',
        'Scroll down and choose "Add to Home Screen".',
        'Tap Add in the top-right corner to finish.',
      ],
      gotItBtn: 'Done',
    },
    footer: {
      brand: 'NETRA',
      subtitle: 'Ethical Reasoning & Digital Literacy',
      copyright: '© 2026 Informatics 1A · FTIK Universitas Pancasakti Tegal',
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
