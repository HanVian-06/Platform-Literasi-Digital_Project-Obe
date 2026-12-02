/* ============================================================================
   Modul Integrasi Firebase (Firestore + Google Auth) via CDN + Fallback Lokal
   Platform Literasi Digital Mahasiswa — 100% Vanilla JavaScript (Tanpa Bundler)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   KONFIGURASI FIREBASE
   Isi nilai di bawah dari Firebase Console -> Project Settings -> Your Apps (Web).
   Jika dibiarkan kosong, aplikasi otomatis berjalan pada Mode Lokal (localStorage).
   ---------------------------------------------------------------------------- */
var firebaseConfig = {
  apiKey: 'AIzaSyDC5_ebbdD-Hh317N-FQ5AlBFswUAG_6fg',
  authDomain: 'platform-literasi-digital-obe.firebaseapp.com',
  projectId: 'platform-literasi-digital-obe',
  storageBucket: 'platform-literasi-digital-obe.firebasestorage.app',
  messagingSenderId: '211614593156',
  appId: '1:211614593156:web:d9b54e70942001303752d1',
  adminEmail: 'danni.clasher038@gmail.com', // Email Google Admin (boleh lebih dari satu, pisahkan dengan koma)
};

(function (root) {
  'use strict';

  var FIREBASE_SDK_VERSION = '11.4.0';
  var FIREBASE_CDN_BASE =
    'https://www.gstatic.com/firebasejs/' + FIREBASE_SDK_VERSION + '/';
  var QUIZ_MODES = [10, 15, 20];
  var LEADERBOARD_LIMIT = 10;
  var AUTH_ERROR_AUTO_CLEAR_MS = 4000;

  function isRealConfigValue(value) {
    if (typeof value !== 'string') return false;
    var trimmed = value.trim();
    if (!trimmed) return false;
    if (/^(YOUR_|GANTI_|ISI_|REPLACE_|EXAMPLE|PLACEHOLDER)/i.test(trimmed)) {
      return false;
    }
    return true;
  }

  function isFirebaseConfigured(cfg) {
    return Boolean(
      cfg &&
        isRealConfigValue(cfg.apiKey) &&
        isRealConfigValue(cfg.authDomain) &&
        isRealConfigValue(cfg.projectId) &&
        isRealConfigValue(cfg.appId)
    );
  }

  function parseAdminEmails(raw) {
    if (typeof raw !== 'string') return [];
    return raw
      .split(',')
      .map(function (item) {
        return item.trim().toLowerCase();
      })
      .filter(function (item) {
        return item.length > 0 && item.indexOf('@') !== -1;
      });
  }

  function sanitizeDocId(rawId) {
    var cleaned = String(rawId || '')
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 64);
    if (cleaned.length < 2) {
      return 'client_' + Date.now();
    }
    return cleaned;
  }

  function normalizePlayerName(name) {
    var cleaned = String(name || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40);
    return cleaned.length >= 2 ? cleaned : 'Peserta';
  }

  function getCollectionName(mode) {
    return 'leaderboard_' + mode;
  }

  var isConfigured = isFirebaseConfigured(firebaseConfig);
  var allowedAdminEmails = parseAdminEmails(firebaseConfig.adminEmail);

  /* State Autentikasi Admin & Daftar Subscriber */
  var authState = {
    adminUser: null,
    isAdmin: false,
    authLoading: false,
    authError: null,
  };
  var authListeners = [];
  var authErrorTimer = null;

  /* Instance Firebase SDK (dimuat secara malas via dynamic import CDN) */
  var sdkPromise = null;
  var authObserverBound = false;

  function getAuthSnapshot() {
    return {
      adminUser: authState.adminUser ? Object.assign({}, authState.adminUser) : null,
      isAdmin: authState.isAdmin,
      authLoading: authState.authLoading,
      authError: authState.authError,
    };
  }

  function notifyAuthListeners() {
    var snapshot = getAuthSnapshot();
    authListeners.forEach(function (listener) {
      try {
        listener(snapshot);
      } catch (e) {
        /* Abaikan error pada listener eksternal */
      }
    });
  }

  function clearAuthErrorTimer() {
    if (authErrorTimer !== null) {
      clearTimeout(authErrorTimer);
      authErrorTimer = null;
    }
  }

  function clearAuthError() {
    clearAuthErrorTimer();
    if (authState.authError !== null) {
      authState.authError = null;
      notifyAuthListeners();
    }
  }

  function setAuthError(code) {
    clearAuthErrorTimer();
    authState.authError = code;
    notifyAuthListeners();
    if (code) {
      authErrorTimer = setTimeout(function () {
        authErrorTimer = null;
        authState.authError = null;
        notifyAuthListeners();
      }, AUTH_ERROR_AUTO_CLEAR_MS);
    }
  }

  async function ensureFirebaseSdk() {
    if (!isConfigured) return null;
    if (sdkPromise) return sdkPromise;

    sdkPromise = (async function () {
      try {
        var modules = await Promise.all([
          import(FIREBASE_CDN_BASE + 'firebase-app.js'),
          import(FIREBASE_CDN_BASE + 'firebase-auth.js'),
          import(FIREBASE_CDN_BASE + 'firebase-firestore.js'),
        ]);

        var appMod = modules[0];
        var authMod = modules[1];
        var firestoreMod = modules[2];

        var app =
          appMod.getApps && appMod.getApps().length > 0
            ? appMod.getApp()
            : appMod.initializeApp({
                apiKey: firebaseConfig.apiKey.trim(),
                authDomain: firebaseConfig.authDomain.trim(),
                projectId: firebaseConfig.projectId.trim(),
                storageBucket: (firebaseConfig.storageBucket || '').trim(),
                messagingSenderId: (firebaseConfig.messagingSenderId || '').trim(),
                appId: firebaseConfig.appId.trim(),
              });

        var auth = authMod.getAuth(app);
        var db = firestoreMod.getFirestore(app);

        var ctx = {
          app: app,
          auth: auth,
          db: db,
          authMod: authMod,
          firestoreMod: firestoreMod,
        };

        bindAuthStateObserver(ctx);
        return ctx;
      } catch (err) {
        sdkPromise = null;
        return null;
      }
    })();

    return sdkPromise;
  }

  async function checkIsAuthorizedAdmin(ctx, user) {
    if (!user || user.emailVerified === false) return false;
    var email = String(user.email || '')
      .trim()
      .toLowerCase();

    if (email && allowedAdminEmails.indexOf(email) !== -1) {
      return true;
    }

    try {
      var adminDocRef = ctx.firestoreMod.doc(ctx.db, 'admins', user.uid);
      var adminSnap = await ctx.firestoreMod.getDoc(adminDocRef);
      if (adminSnap.exists()) {
        var data = adminSnap.data();
        return Boolean(data && data.role === 'admin');
      }
    } catch (e) {
      /* Jika gagal membaca koleksi admins, lanjutkan dengan hasil cek email */
    }
    return false;
  }

  function bindAuthStateObserver(ctx) {
    if (authObserverBound || !ctx || !ctx.authMod || !ctx.auth) return;
    authObserverBound = true;

    ctx.authMod.onAuthStateChanged(ctx.auth, async function (user) {
      if (!user) {
        authState.adminUser = null;
        authState.isAdmin = false;
        notifyAuthListeners();
        return;
      }

      var authorized = await checkIsAuthorizedAdmin(ctx, user);
      if (authorized) {
        authState.adminUser = {
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || '',
        };
        authState.isAdmin = true;
        authState.authLoading = false;
        notifyAuthListeners();
      } else {
        authState.adminUser = null;
        authState.isAdmin = false;
        notifyAuthListeners();
      }
    });
  }

  function subscribeAuth(listener) {
    if (typeof listener !== 'function') {
      return function () {};
    }
    authListeners.push(listener);
    listener(getAuthSnapshot());

    if (isConfigured) {
      ensureFirebaseSdk();
    }

    return function () {
      authListeners = authListeners.filter(function (fn) {
        return fn !== listener;
      });
    };
  }

  async function loginAdmin() {
    clearAuthError();

    if (!isConfigured) {
      setAuthError('not-configured');
      return false;
    }

    authState.authLoading = true;
    notifyAuthListeners();

    try {
      var ctx = await ensureFirebaseSdk();
      if (!ctx) {
        authState.authLoading = false;
        setAuthError('network');
        return false;
      }

      var provider = new ctx.authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      var cred = await ctx.authMod.signInWithPopup(ctx.auth, provider);
      var user = cred && cred.user ? cred.user : null;

      var authorized = await checkIsAuthorizedAdmin(ctx, user);
      if (!authorized) {
        try {
          await ctx.authMod.signOut(ctx.auth);
        } catch (signOutErr) {
          /* Abaikan error saat membersihkan sesi non-admin */
        }
        authState.adminUser = null;
        authState.isAdmin = false;
        authState.authLoading = false;
        setAuthError('not-authorized');
        return false;
      }

      authState.adminUser = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
      };
      authState.isAdmin = true;
      authState.authLoading = false;
      authState.authError = null;
      notifyAuthListeners();
      return true;
    } catch (err) {
      authState.authLoading = false;
      var errCode = err && err.code ? String(err.code) : '';
      if (
        errCode === 'auth/popup-closed-by-user' ||
        errCode === 'auth/cancelled-popup-request'
      ) {
        setAuthError('popup-closed');
      } else {
        setAuthError('network');
      }
      return false;
    }
  }

  async function logoutAdmin() {
    clearAuthError();
    authState.authLoading = true;
    notifyAuthListeners();

    try {
      if (isConfigured) {
        var ctx = await ensureFirebaseSdk();
        if (ctx) {
          await ctx.authMod.signOut(ctx.auth);
        }
      }
    } catch (err) {
      /* Tetap bersihkan state lokal meskipun jaringan bermasalah */
    }

    authState.adminUser = null;
    authState.isAdmin = false;
    authState.authLoading = false;
    authState.authError = null;
    notifyAuthListeners();
  }

  function mapFirestoreDocToEntry(docSnap, mode, computeRankScoreFn) {
    var data = docSnap.data() || {};
    var score = Math.max(0, Math.min(mode, Math.floor(Number(data.score) || 0)));
    var durationSeconds = Math.min(
      7200,
      Math.max(1, Math.floor(Number(data.time) || 1))
    );
    var totalQuestions = Number(data.totalQuestions) || mode;
    var percentage =
      typeof data.percentage === 'number' && Number.isFinite(data.percentage)
        ? Math.max(0, Math.min(100, Math.round(data.percentage)))
        : Math.round((score / totalQuestions) * 100);
    var rankScore =
      typeof data.rankScore === 'number' && Number.isFinite(data.rankScore)
        ? data.rankScore
        : typeof computeRankScoreFn === 'function'
        ? computeRankScoreFn(score, durationSeconds)
        : score * 100000 - durationSeconds;

    return {
      id: docSnap.id,
      clientId: typeof data.clientId === 'string' ? data.clientId : docSnap.id,
      deviceId: typeof data.clientId === 'string' ? data.clientId : docSnap.id,
      playerName: normalizePlayerName(data.name),
      score: score,
      totalQuestions: totalQuestions,
      percentage: percentage,
      durationSeconds: durationSeconds,
      rankScore: rankScore,
      mode: mode,
      completedAt:
        typeof data.createdAt === 'string' ? data.createdAt : '',
    };
  }

  function subscribeCloudLeaderboards(options) {
    var opts = options || {};
    var computeRankScoreFn = opts.computeRankScore;
    var onModeUpdate =
      typeof opts.onModeUpdate === 'function' ? opts.onModeUpdate : function () {};
    var onFallback =
      typeof opts.onFallback === 'function' ? opts.onFallback : function () {};

    if (!isConfigured) {
      onFallback();
      return function () {};
    }

    var disposed = false;
    var unsubscribes = [];

    ensureFirebaseSdk().then(function (ctx) {
      if (disposed) return;
      if (!ctx) {
        onFallback();
        return;
      }

      var fs = ctx.firestoreMod;
      QUIZ_MODES.forEach(function (mode) {
        try {
          var q = fs.query(
            fs.collection(ctx.db, getCollectionName(mode)),
            fs.orderBy('rankScore', 'desc'),
            fs.limit(LEADERBOARD_LIMIT)
          );

          var unsub = fs.onSnapshot(
            q,
            function (snapshot) {
              if (disposed) return;
              var entries = [];
              snapshot.forEach(function (docSnap) {
                entries.push(
                  mapFirestoreDocToEntry(docSnap, mode, computeRankScoreFn)
                );
              });
              onModeUpdate(mode, entries);
            },
            function () {
              if (!disposed) {
                onFallback();
              }
            }
          );

          unsubscribes.push(unsub);
        } catch (err) {
          onFallback();
        }
      });
    });

    return function () {
      disposed = true;
      unsubscribes.forEach(function (unsub) {
        try {
          unsub();
        } catch (e) {
          /* Abaikan */
        }
      });
      unsubscribes = [];
    };
  }

  async function saveScoreToCloud(
    mode,
    entry,
    isBetterScoreFn,
    computeRankScoreFn
  ) {
    if (!isConfigured || !entry) return null;
    if (QUIZ_MODES.indexOf(mode) === -1) return null;

    try {
      var ctx = await ensureFirebaseSdk();
      if (!ctx) return null;

      var fs = ctx.firestoreMod;
      var safeClientId = sanitizeDocId(
        entry.clientId || entry.deviceId || entry.id
      );
      if (safeClientId.length < 4) {
        safeClientId = 'client_' + safeClientId;
      }

      var safeName = normalizePlayerName(entry.playerName);
      var safeScore = Math.max(
        0,
        Math.min(mode, Math.floor(Number(entry.score) || 0))
      );
      var safeTime = Math.min(
        7200,
        Math.max(1, Math.floor(Number(entry.durationSeconds) || 1))
      );
      var safePercentage = Math.max(
        0,
        Math.min(100, Math.round((safeScore / mode) * 100))
      );
      var safeRankScore =
        typeof computeRankScoreFn === 'function'
          ? computeRankScoreFn(safeScore, safeTime)
          : safeScore * 100000 - safeTime;
      var safeCreatedAt =
        typeof entry.completedAt === 'string' &&
        entry.completedAt.length >= 10 &&
        entry.completedAt.length <= 40
          ? entry.completedAt
          : new Date().toISOString();

      /* Payload wajib memuat tepat 9 field sesuai firestore.rules */
      var payload = {
        clientId: safeClientId,
        name: safeName,
        score: safeScore,
        totalQuestions: mode,
        percentage: safePercentage,
        time: safeTime,
        rankScore: safeRankScore,
        mode: mode,
        createdAt: safeCreatedAt,
      };

      var docRef = fs.doc(ctx.db, getCollectionName(mode), safeClientId);
      var existingSnap = await fs.getDoc(docRef);

      if (!existingSnap.exists()) {
        await fs.setDoc(docRef, payload);
        return {
          status: 'created',
          previousBestScore: null,
          previousBestDuration: null,
        };
      }

      var prev = existingSnap.data() || {};
      var prevScore = Math.floor(Number(prev.score) || 0);
      var prevTime = Math.max(1, Math.floor(Number(prev.time) || 1));
      var prevRankScore =
        typeof prev.rankScore === 'number'
          ? prev.rankScore
          : prevScore * 100000 - prevTime;

      var improved =
        typeof isBetterScoreFn === 'function'
          ? isBetterScoreFn(
              { score: safeScore, durationSeconds: safeTime },
              { score: prevScore, durationSeconds: prevTime }
            )
          : safeRankScore > prevRankScore;

      if (improved && safeRankScore > prevRankScore) {
        await fs.setDoc(docRef, payload);
        return {
          status: 'improved',
          previousBestScore: prevScore,
          previousBestDuration: prevTime,
        };
      }

      if (prev.name !== safeName) {
        try {
          await fs.updateDoc(docRef, { name: safeName });
        } catch (renameErr) {
          /* Abaikan jika gagal memperbarui nama saat offline */
        }
      }

      return {
        status: 'not-improved',
        previousBestScore: prevScore,
        previousBestDuration: prevTime,
      };
    } catch (err) {
      return null;
    }
  }

  async function renameAcrossCloud(clientId, newName) {
    if (!isConfigured) return 0;
    var safeClientId = sanitizeDocId(clientId);
    var cleanName = normalizePlayerName(newName);
    if (safeClientId.length < 4 || cleanName.length < 2) return 0;

    try {
      var ctx = await ensureFirebaseSdk();
      if (!ctx) return 0;

      var fs = ctx.firestoreMod;
      var updatedCount = 0;

      await Promise.all(
        QUIZ_MODES.map(async function (mode) {
          var colName = getCollectionName(mode);
          var seenIds = new Set();

          /* 1. Cek dokumen langsung berdasarkan ID clientId */
          try {
            var directRef = fs.doc(ctx.db, colName, safeClientId);
            var directSnap = await fs.getDoc(directRef);
            if (directSnap.exists()) {
              seenIds.add(directSnap.id);
              var directData = directSnap.data() || {};
              if (
                directData.clientId === safeClientId &&
                directData.name !== cleanName
              ) {
                await fs.updateDoc(directRef, { name: cleanName });
                updatedCount += 1;
              }
            }
          } catch (e) {
            /* Lanjut cek query bila perlu */
          }

          /* 2. Cek jika ada dokumen dengan field clientId sama namun docId berbeda */
          try {
            var q = fs.query(
              fs.collection(ctx.db, colName),
              fs.where('clientId', '==', String(clientId).trim())
            );
            var querySnap = await fs.getDocs(q);
            var updates = [];
            querySnap.forEach(function (docSnap) {
              if (seenIds.has(docSnap.id)) return;
              var data = docSnap.data() || {};
              if (data.name !== cleanName) {
                updates.push(
                  fs.updateDoc(docSnap.ref, { name: cleanName }).then(function () {
                    updatedCount += 1;
                  })
                );
              }
            });
            if (updates.length > 0) {
              await Promise.all(updates);
            }
          } catch (e) {
            /* Abaikan jika offline atau query tidak diizinkan */
          }
        })
      );

      return updatedCount;
    } catch (err) {
      return 0;
    }
  }

  async function resetCloudLeaderboard(mode) {
    if (!isConfigured || !authState.isAdmin) return false;
    if (QUIZ_MODES.indexOf(mode) === -1) return false;

    try {
      var ctx = await ensureFirebaseSdk();
      if (!ctx) return false;

      var fs = ctx.firestoreMod;
      var snap = await fs.getDocs(
        fs.collection(ctx.db, getCollectionName(mode))
      );
      if (snap.empty) return true;

      var docs = [];
      snap.forEach(function (docSnap) {
        docs.push(docSnap.ref);
      });

      /* Hapus per batch (maksimal 400 dokumen per commit) */
      for (var i = 0; i < docs.length; i += 400) {
        var batch = fs.writeBatch(ctx.db);
        var chunk = docs.slice(i, i + 400);
        chunk.forEach(function (ref) {
          batch.delete(ref);
        });
        await batch.commit();
      }

      return true;
    } catch (err) {
      return false;
    }
  }

  var api = {
    isConfigured: isConfigured,
    subscribeAuth: subscribeAuth,
    loginAdmin: loginAdmin,
    logoutAdmin: logoutAdmin,
    clearAuthError: clearAuthError,
    subscribeCloudLeaderboards: subscribeCloudLeaderboards,
    saveScoreToCloud: saveScoreToCloud,
    renameAcrossCloud: renameAcrossCloud,
    resetCloudLeaderboard: resetCloudLeaderboard,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LitDigitalFirebase = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
