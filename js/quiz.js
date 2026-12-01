/* ============================================================================
   Modul Mesin Kuis, Penyimpanan Papan Skor, & Preferensi User (Vanilla JS)
   ============================================================================ */
(function (root) {
  'use strict';

  var QUIZ_MODES = [10, 15, 20];
  var QUIZ_SESSION_LENGTH = 20;
  var MAX_RANK_DURATION_SECONDS = 7200;
  var MAX_LEADERBOARD_ENTRIES = 10;

  var RECENT_QUESTIONS_STORAGE_KEY = 'pldm_quiz_recent_questions_v2';
  var PLAYER_NAME_STORAGE_KEY = 'pldm_quiz_last_player_name_v1';
  var CLIENT_ID_STORAGE_KEY = 'pldm_client_id_v1';
  var DEVICE_USER_STORAGE_KEY = 'pldm_device_user_v1';
  var THEME_STORAGE_KEY = 'pldm_theme_v1';
  var PALETTE_STORAGE_KEY = 'pldm_palette_v1';
  var VALID_PALETTES = ['terracotta', 'sage', 'cobalt', 'plum', 'monochrome'];
  var LANGUAGE_STORAGE_KEY = 'pldm_language_v1';
  var LOCAL_LEADERBOARDS_UPDATED_EVENT = 'pldm:local-leaderboards-updated';

  function getDefaultStorage() {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  }

  function getLeaderboardStorageKey(mode) {
    var m = mode || QUIZ_SESSION_LENGTH;
    return 'pldm_quiz_leaderboard_v3_' + m;
  }

  function getHighScoreStorageKey(mode) {
    var m = mode || QUIZ_SESSION_LENGTH;
    return 'pldm_quiz_high_score_v4_' + m;
  }

  function normalizePlayerName(name) {
    return String(name || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40);
  }

  function normalizeNameKey(name) {
    return normalizePlayerName(name).toLowerCase();
  }

  function computeRankScore(score, durationSeconds) {
    var safeScore = Math.max(0, Math.floor(Number(score) || 0));
    var safeDuration = Math.min(
      MAX_RANK_DURATION_SECONDS,
      Math.max(1, Math.floor(Number(durationSeconds) || 1))
    );
    return safeScore * 100000 - safeDuration;
  }

  function isBetterScore(next, prev) {
    if (next.score !== prev.score) {
      return next.score > prev.score;
    }
    return next.durationSeconds < prev.durationSeconds;
  }

  function shuffleItems(items, rng) {
    var randomFn = typeof rng === 'function' ? rng : Math.random;
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var raw = randomFn();
      var clamped = Number.isFinite(raw)
        ? Math.min(Math.max(raw, 0), 0.9999999)
        : 0;
      var j = Math.floor(clamped * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function randomizeQuestionOptions(question, rng) {
    if (!question || question.type !== 'multiple-choice' || !Array.isArray(question.options) || question.options.length <= 2) {
      return question;
    }
    return Object.assign({}, question, {
      options: shuffleItems(question.options, rng),
    });
  }

  function selectRandomQuestions(pool, count, rng, recentQuestionIds) {
    var targetCount = typeof count === 'number' ? count : QUIZ_SESSION_LENGTH;
    var randomFn = typeof rng === 'function' ? rng : Math.random;
    var recentList = Array.isArray(recentQuestionIds) ? recentQuestionIds : [];

    if (targetCount <= 0 || !Array.isArray(pool) || pool.length === 0) {
      return [];
    }

    var safeCount = Math.min(targetCount, pool.length);
    var recentSet = new Set(recentList);
    var unseen = pool.filter(function (q) {
      return !recentSet.has(q.id);
    });
    var seen = pool.filter(function (q) {
      return recentSet.has(q.id);
    });

    var selected;
    if (unseen.length >= safeCount) {
      selected = shuffleItems(unseen, randomFn).slice(0, safeCount);
    } else {
      var recentOrder = new Map();
      recentList.forEach(function (id, index) {
        recentOrder.set(id, index);
      });
      var sortedSeen = seen.slice().sort(function (a, b) {
        return (recentOrder.get(a.id) || 0) - (recentOrder.get(b.id) || 0);
      });
      var needed = safeCount - unseen.length;
      var candidateLimit = Math.min(
        sortedSeen.length,
        Math.max(needed, sortedSeen.length - safeCount)
      );
      var oldestSlice = sortedSeen.slice(0, candidateLimit);
      var backfill =
        oldestSlice.length >= needed
          ? shuffleItems(oldestSlice, randomFn).slice(0, needed)
          : shuffleItems(oldestSlice, randomFn).concat(
              shuffleItems(sortedSeen.slice(candidateLimit), randomFn).slice(
                0,
                needed - oldestSlice.length
              )
            );
      selected = shuffleItems(unseen.concat(backfill), randomFn);
    }

    return selected.map(function (question) {
      return randomizeQuestionOptions(question, randomFn);
    });
  }

  function buildUpdatedRecentIds(previousRecentIds, newSessionIds, poolSize, sessionLength) {
    var safeSessionLength = Math.max(1, sessionLength || QUIZ_SESSION_LENGTH);
    var maxHistory = Math.max(0, (poolSize || 0) - safeSessionLength);
    if (maxHistory === 0) return [];

    var prevList = Array.isArray(previousRecentIds) ? previousRecentIds : [];
    var nextList = Array.isArray(newSessionIds) ? newSessionIds : [];
    var newSet = new Set(nextList);
    var dedupedPrev = prevList.filter(function (id) {
      return !newSet.has(id);
    });
    var combined = dedupedPrev.concat(nextList);
    if (combined.length <= maxHistory) {
      return combined;
    }
    return combined.slice(combined.length - maxHistory);
  }

  function getScoreFeedback(correctCount, totalCount, language) {
    var lang = language === 'en' ? 'en' : 'id';
    if (!totalCount || totalCount <= 0) {
      return lang === 'en'
        ? {
            title: 'Quiz Not Started',
            summary: 'Start the quiz to test your digital literacy skills.',
          }
        : {
            title: 'Kuis Belum Dimulai',
            summary: 'Mulai kuis untuk menguji pemahaman literasi digitalmu.',
          };
    }

    var ratio = correctCount / totalCount;
    if (lang === 'en') {
      if (ratio === 1) {
        return {
          title: 'Perfect & Sharp!',
          summary:
            'You answered all ' +
            totalCount +
            ' questions correctly. Your grasp of digital literacy articles, glossary terms, and Pancasila digital ethics is outstanding.',
        };
      }
      if (ratio >= 0.8) {
        return {
          title: 'Great Job! Digital-Ready',
          summary:
            'Your awareness of hoaxes, account security, digital terms, and Pancasila ethics is strong. Review the few missed explanations below.',
        };
      }
      if (ratio >= 0.6) {
        return {
          title: 'Good Progress, Keep Practicing',
          summary:
            'You have a solid digital literacy foundation. Study the explanations below and try again to climb the leaderboard.',
        };
      }
      return {
        title: 'Let’s Keep Learning Together',
        summary:
          'It is totally fine to miss a few. Read the explanations for each question below and retry anytime with fresh questions.',
      };
    }

    if (ratio === 1) {
      return {
        title: 'Sempurna & Sangat Teliti!',
        summary:
          'Seluruh ' +
          totalCount +
          ' soal berhasil dijawab tepat. Pemahamanmu terhadap artikel, kamus istilah, dan etika digital Pancasila sudah luar biasa.',
      };
    }
    if (ratio >= 0.8) {
      return {
        title: 'Hebat! Sangat Siap di Ruang Digital',
        summary:
          'Penguasaan materi anti-hoaks, keamanan akun, istilah digital, dan etika Pancasila sudah kuat. Cek kembali pembahasan soal yang terlewat di bawah.',
      };
    }
    if (ratio >= 0.6) {
      return {
        title: 'Cukup Baik, Terus Berlatih',
        summary:
          'Dasar literasi digitalmu sudah baik. Pelajari pembahasan soal yang salah di bawah lalu coba lagi untuk menaikkan peringkatmu.',
      };
    }
    return {
      title: 'Ayo Pelajari Lagi Bersama',
      summary:
        'Tidak apa-apa jika masih ada yang keliru. Baca pembahasan setiap soal dan materi artikel terkait, lalu ulangi kuis dengan soal baru.',
    };
  }

  function evaluateQuiz(questions, answers, language) {
    var qList = Array.isArray(questions) ? questions : [];
    var ansMap = answers || {};
    var reviews = qList.map(function (question) {
      var userOptionId = ansMap[question.id] !== undefined ? ansMap[question.id] : null;
      var userOption = (question.options || []).find(function (opt) {
        return opt.id === userOptionId;
      });
      var correctOption = (question.options || []).find(function (opt) {
        return opt.id === question.correctOptionId;
      });
      var isCorrect = userOptionId === question.correctOptionId;
      return {
        question: question,
        userOptionId: userOptionId,
        userOptionLabel: userOption ? userOption.label : null,
        correctOptionLabel: correctOption ? correctOption.label : '-',
        isCorrect: isCorrect,
      };
    });

    var correctCount = reviews.filter(function (item) {
      return item.isCorrect;
    }).length;
    var totalCount = qList.length;
    var percentage =
      totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    return {
      correctCount: correctCount,
      totalCount: totalCount,
      percentage: percentage,
      feedback: getScoreFeedback(correctCount, totalCount, language),
      reviews: reviews,
    };
  }

  function sortLeaderboard(entries) {
    var list = Array.isArray(entries) ? entries.slice() : [];
    return list.sort(function (a, b) {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      if (a.durationSeconds !== b.durationSeconds) {
        return a.durationSeconds - b.durationSeconds;
      }
      return String(a.completedAt || '').localeCompare(String(b.completedAt || ''));
    });
  }

  function formatDuration(seconds) {
    var safe = Math.max(0, Math.floor(Number(seconds) || 0));
    var mins = Math.floor(safe / 60);
    var secs = safe % 60;
    return (
      String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0')
    );
  }

  function filterGlossaryTerms(terms, query) {
    var list = Array.isArray(terms) ? terms : [];
    var cleaned = String(query || '')
      .trim()
      .toLowerCase();
    if (!cleaned) return list;

    return list.filter(function (item) {
      var haystack = [
        item.term,
        item.category,
        item.definition,
        (item.overview || []).join(' '),
        (item.variants || [])
          .map(function (v) {
            return v.name + ' ' + v.description;
          })
          .join(' '),
        (item.realCases || []).join(' '),
        (item.preventionTips || []).join(' '),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.indexOf(cleaned) !== -1;
    });
  }

  /* --------------------------------------------------------------------------
     Penyimpanan Papan Skor & Riwayat Soal (localStorage)
     -------------------------------------------------------------------------- */
  function isValidLeaderboardEntry(value) {
    if (!value || typeof value !== 'object') return false;
    return (
      typeof value.id === 'string' &&
      typeof value.playerName === 'string' &&
      value.playerName.trim().length > 0 &&
      typeof value.score === 'number' &&
      Number.isFinite(value.score) &&
      typeof value.totalQuestions === 'number' &&
      Number.isFinite(value.totalQuestions) &&
      value.totalQuestions > 0 &&
      typeof value.percentage === 'number' &&
      Number.isFinite(value.percentage) &&
      typeof value.durationSeconds === 'number' &&
      Number.isFinite(value.durationSeconds) &&
      typeof value.completedAt === 'string'
    );
  }

  function getEntryClientId(entry) {
    if (!entry) return undefined;
    var id =
      (entry.clientId && String(entry.clientId).trim()) ||
      (entry.deviceId && String(entry.deviceId).trim());
    return id && id.length > 0 ? id : undefined;
  }

  function loadLeaderboard(mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    if (!st) return [];
    try {
      var raw = st.getItem(getLeaderboardStorageKey(m));
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return sortLeaderboard(parsed.filter(isValidLeaderboardEntry)).slice(
        0,
        MAX_LEADERBOARD_ENTRIES
      );
    } catch (e) {
      return [];
    }
  }

  function loadLocalLeaderboards(storage) {
    return {
      10: loadLeaderboard(10, storage),
      15: loadLeaderboard(15, storage),
      20: loadLeaderboard(20, storage),
    };
  }

  function saveLeaderboardCache(entries, mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    if (!st) return;
    try {
      var trimmed = sortLeaderboard(entries).slice(0, MAX_LEADERBOARD_ENTRIES);
      st.setItem(getLeaderboardStorageKey(m), JSON.stringify(trimmed));
    } catch (e) {
      /* Abaikan */
    }
  }

  function resetLeaderboard(mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    if (!st) return;
    var lbKey = getLeaderboardStorageKey(m);
    var hsKey = getHighScoreStorageKey(m);
    try {
      if (typeof st.removeItem === 'function') {
        st.removeItem(lbKey);
        st.removeItem(hsKey);
      } else {
        st.setItem(lbKey, '[]');
        st.setItem(hsKey, '');
      }
    } catch (e) {
      /* Abaikan */
    }
  }

  function loadHighScore(mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    if (!st) return null;
    try {
      var raw = st.getItem(getHighScoreStorageKey(m));
      if (raw === null) return null;
      var parsed = Number.parseInt(raw, 10);
      if (!Number.isFinite(parsed) || parsed < 0) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveHighScore(score, mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    var safeScore = Math.max(0, Math.floor(Number(score) || 0));
    var previous = loadHighScore(m, st);
    if (previous === null || safeScore > previous) {
      if (st) {
        try {
          st.setItem(getHighScoreStorageKey(m), String(safeScore));
        } catch (e) {
          /* Abaikan */
        }
      }
      return { highScore: safeScore, isNewRecord: true };
    }
    return { highScore: previous, isNewRecord: false };
  }

  function recordLeaderboardEntry(input, mode, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var m = mode || QUIZ_SESSION_LENGTH;
    var cleanName = normalizePlayerName(input.playerName);
    var safeName = cleanName || 'Peserta';
    var normalizedTargetName = normalizeNameKey(safeName);
    var targetClientId = getEntryClientId(input);
    var safeScore = Math.max(0, Math.min(m, Math.floor(Number(input.score) || 0)));
    var safeDuration = Math.min(
      MAX_RANK_DURATION_SECONDS,
      Math.max(1, Math.floor(Number(input.durationSeconds) || 1))
    );

    var existing = loadLeaderboard(m, st);
    var existingIndex = existing.findIndex(function (item) {
      var itemClientId = getEntryClientId(item);
      if (targetClientId) {
        return Boolean(itemClientId) && itemClientId === targetClientId;
      }
      return !itemClientId && normalizeNameKey(item.playerName) === normalizedTargetName;
    });

    var previousEntry = existingIndex >= 0 ? existing[existingIndex] : null;

    if (
      previousEntry &&
      !isBetterScore(
        { score: safeScore, durationSeconds: safeDuration },
        {
          score: previousEntry.score,
          durationSeconds: previousEntry.durationSeconds,
        }
      )
    ) {
      if (previousEntry.playerName !== safeName) {
        var renamedEntry = Object.assign({}, previousEntry, {
          clientId: targetClientId || previousEntry.clientId,
          deviceId: targetClientId || previousEntry.deviceId,
          playerName: safeName,
        });
        var updatedWithName = existing.map(function (item, idx) {
          return idx === existingIndex ? renamedEntry : item;
        });
        if (st) {
          try {
            st.setItem(getLeaderboardStorageKey(m), JSON.stringify(updatedWithName));
          } catch (e) {
            /* Abaikan */
          }
        }
        return {
          entries: updatedWithName,
          entry: renamedEntry,
          rank: existingIndex + 1,
          status: 'not-improved',
          previousEntry: renamedEntry,
        };
      }

      return {
        entries: existing,
        entry: previousEntry,
        rank: existingIndex + 1,
        status: 'not-improved',
        previousEntry: previousEntry,
      };
    }

    var entry = {
      id:
        (previousEntry && previousEntry.id) ||
        'lb-' + m + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      clientId: targetClientId,
      deviceId: targetClientId,
      playerName: safeName,
      score: safeScore,
      totalQuestions: m,
      percentage: Math.max(0, Math.min(100, Math.round((safeScore / m) * 100))),
      durationSeconds: safeDuration,
      rankScore: computeRankScore(safeScore, safeDuration),
      mode: m,
      completedAt: new Date().toISOString(),
    };

    var withoutPrevious =
      existingIndex >= 0
        ? existing.filter(function (_, idx) {
            return idx !== existingIndex;
          })
        : existing;

    var updated = sortLeaderboard(withoutPrevious.concat([entry])).slice(
      0,
      MAX_LEADERBOARD_ENTRIES
    );

    if (st) {
      try {
        st.setItem(getLeaderboardStorageKey(m), JSON.stringify(updated));
      } catch (e) {
        /* Abaikan */
      }
    }

    var foundIndex = updated.findIndex(function (item) {
      return item.id === entry.id;
    });

    return {
      entries: updated,
      entry: entry,
      rank: foundIndex >= 0 ? foundIndex + 1 : null,
      status: previousEntry ? 'improved' : 'created',
      previousEntry: previousEntry,
    };
  }

  function renameLeaderboardEntriesByClientId(clientId, newName, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var safeClientId = String(clientId || '').trim();
    var cleanName = normalizePlayerName(newName);
    if (!st || safeClientId.length < 2 || cleanName.length < 2) {
      return 0;
    }

    var updatedCount = 0;
    QUIZ_MODES.forEach(function (mode) {
      var entries = loadLeaderboard(mode, st);
      var changed = false;
      var nextEntries = entries.map(function (entry) {
        var entryClientId = getEntryClientId(entry);
        if (entryClientId === safeClientId && entry.playerName !== cleanName) {
          changed = true;
          updatedCount += 1;
          return Object.assign({}, entry, {
            clientId: safeClientId,
            deviceId: safeClientId,
            playerName: cleanName,
          });
        }
        return entry;
      });
      if (changed) {
        try {
          st.setItem(getLeaderboardStorageKey(mode), JSON.stringify(nextEntries));
        } catch (e) {
          /* Abaikan */
        }
      }
    });

    if (updatedCount > 0 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(LOCAL_LEADERBOARDS_UPDATED_EVENT));
    }

    return updatedCount;
  }

  function loadRecentQuestionIds(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return [];
    try {
      var raw = st.getItem(RECENT_QUESTIONS_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        return typeof item === 'string';
      });
    } catch (e) {
      return [];
    }
  }

  function saveRecentQuestionIds(ids, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return;
    try {
      st.setItem(RECENT_QUESTIONS_STORAGE_KEY, JSON.stringify(ids || []));
    } catch (e) {
      /* Abaikan */
    }
  }

  /* --------------------------------------------------------------------------
     Preferensi Pengguna Perangkat (clientId, Nama User, Tema, Bahasa)
     -------------------------------------------------------------------------- */
  function generateClientId() {
    if (
      typeof crypto !== 'undefined' &&
      typeof crypto.randomUUID === 'function'
    ) {
      return 'client-' + crypto.randomUUID();
    }
    return 'client-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
  }

  function getOrCreateClientId(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (st) {
      try {
        var existingId = st.getItem(CLIENT_ID_STORAGE_KEY);
        if (existingId && existingId.trim().length >= 4) {
          return existingId.trim();
        }
        var rawProfile = st.getItem(DEVICE_USER_STORAGE_KEY);
        if (rawProfile) {
          var parsed = JSON.parse(rawProfile);
          var legacyId =
            parsed && typeof parsed.clientId === 'string' && parsed.clientId.trim().length >= 4
              ? parsed.clientId.trim()
              : parsed && typeof parsed.deviceId === 'string' && parsed.deviceId.trim().length >= 4
              ? parsed.deviceId.trim()
              : null;
          if (legacyId) {
            st.setItem(CLIENT_ID_STORAGE_KEY, legacyId);
            return legacyId;
          }
        }
      } catch (e) {
        /* Buat baru */
      }
    }

    var created = generateClientId();
    if (st) {
      try {
        st.setItem(CLIENT_ID_STORAGE_KEY, created);
      } catch (e) {
        /* Abaikan */
      }
    }
    return created;
  }

  function loadDeviceUser(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return null;
    try {
      var raw = st.getItem(DEVICE_USER_STORAGE_KEY);
      if (!raw) return null;
      var item = JSON.parse(raw);
      if (!item || typeof item !== 'object') return null;
      var rawId =
        typeof item.clientId === 'string' && item.clientId.trim().length > 0
          ? item.clientId.trim()
          : typeof item.deviceId === 'string' && item.deviceId.trim().length > 0
          ? item.deviceId.trim()
          : '';
      if (
        rawId.length === 0 ||
        typeof item.name !== 'string' ||
        normalizePlayerName(item.name).length < 2
      ) {
        return null;
      }

      try {
        if (!st.getItem(CLIENT_ID_STORAGE_KEY)) {
          st.setItem(CLIENT_ID_STORAGE_KEY, rawId);
        }
      } catch (e) {
        /* Abaikan */
      }

      return {
        clientId: rawId,
        deviceId: rawId,
        name: normalizePlayerName(item.name),
        registeredAt:
          typeof item.registeredAt === 'string'
            ? item.registeredAt
            : new Date().toISOString(),
      };
    } catch (e) {
      return null;
    }
  }

  function registerDeviceUser(rawName, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    var cleanName = normalizePlayerName(rawName);
    if (cleanName.length < 2) return null;

    var clientId = getOrCreateClientId(st);
    var profile = {
      clientId: clientId,
      deviceId: clientId,
      name: cleanName,
      registeredAt: new Date().toISOString(),
    };

    if (st) {
      try {
        st.setItem(CLIENT_ID_STORAGE_KEY, clientId);
        st.setItem(DEVICE_USER_STORAGE_KEY, JSON.stringify(profile));
        st.setItem(PLAYER_NAME_STORAGE_KEY, cleanName);
      } catch (e) {
        /* Abaikan */
      }
    }

    return profile;
  }

  function logoutDeviceUser(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return null;
    var clientId = getOrCreateClientId(st);
    try {
      st.setItem(CLIENT_ID_STORAGE_KEY, clientId);
      if (typeof st.removeItem === 'function') {
        st.removeItem(DEVICE_USER_STORAGE_KEY);
        st.removeItem(PLAYER_NAME_STORAGE_KEY);
      } else {
        st.setItem(DEVICE_USER_STORAGE_KEY, '');
        st.setItem(PLAYER_NAME_STORAGE_KEY, '');
      }
    } catch (e) {
      /* Abaikan */
    }
    return clientId;
  }

  function loadTheme(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return 'light';
    try {
      return st.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function saveTheme(theme, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return;
    try {
      st.setItem(THEME_STORAGE_KEY, theme === 'dark' ? 'dark' : 'light');
    } catch (e) {
      /* Abaikan */
    }
  }

  function loadPalette(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return 'terracotta';
    try {
      var saved = st.getItem(PALETTE_STORAGE_KEY);
      return VALID_PALETTES.indexOf(saved) !== -1 ? saved : 'terracotta';
    } catch (e) {
      return 'terracotta';
    }
  }

  function savePalette(palette, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return;
    try {
      var valid = VALID_PALETTES.indexOf(palette) !== -1 ? palette : 'terracotta';
      st.setItem(PALETTE_STORAGE_KEY, valid);
    } catch (e) {
      /* Abaikan */
    }
  }

  function loadLanguage(storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return 'id';
    try {
      return st.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function saveLanguage(language, storage) {
    var st = storage !== undefined ? storage : getDefaultStorage();
    if (!st) return;
    try {
      st.setItem(LANGUAGE_STORAGE_KEY, language === 'en' ? 'en' : 'id');
    } catch (e) {
      /* Abaikan */
    }
  }

  var api = {
    QUIZ_MODES: QUIZ_MODES,
    QUIZ_SESSION_LENGTH: QUIZ_SESSION_LENGTH,
    MAX_RANK_DURATION_SECONDS: MAX_RANK_DURATION_SECONDS,
    MAX_LEADERBOARD_ENTRIES: MAX_LEADERBOARD_ENTRIES,
    LOCAL_LEADERBOARDS_UPDATED_EVENT: LOCAL_LEADERBOARDS_UPDATED_EVENT,
    normalizePlayerName: normalizePlayerName,
    normalizeNameKey: normalizeNameKey,
    computeRankScore: computeRankScore,
    isBetterScore: isBetterScore,
    shuffleItems: shuffleItems,
    randomizeQuestionOptions: randomizeQuestionOptions,
    selectRandomQuestions: selectRandomQuestions,
    buildUpdatedRecentIds: buildUpdatedRecentIds,
    getScoreFeedback: getScoreFeedback,
    evaluateQuiz: evaluateQuiz,
    sortLeaderboard: sortLeaderboard,
    formatDuration: formatDuration,
    filterGlossaryTerms: filterGlossaryTerms,
    loadLeaderboard: loadLeaderboard,
    loadLocalLeaderboards: loadLocalLeaderboards,
    saveLeaderboardCache: saveLeaderboardCache,
    resetLeaderboard: resetLeaderboard,
    loadHighScore: loadHighScore,
    saveHighScore: saveHighScore,
    recordLeaderboardEntry: recordLeaderboardEntry,
    renameLeaderboardEntriesByClientId: renameLeaderboardEntriesByClientId,
    loadRecentQuestionIds: loadRecentQuestionIds,
    saveRecentQuestionIds: saveRecentQuestionIds,
    getOrCreateClientId: getOrCreateClientId,
    loadDeviceUser: loadDeviceUser,
    registerDeviceUser: registerDeviceUser,
    logoutDeviceUser: logoutDeviceUser,
    loadTheme: loadTheme,
    saveTheme: saveTheme,
    loadPalette: loadPalette,
    savePalette: savePalette,
    VALID_PALETTES: VALID_PALETTES,
    loadLanguage: loadLanguage,
    saveLanguage: saveLanguage,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LitDigitalQuiz = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
