'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 1. HARDENED STORAGE ==================== */
window.LuauQuest.Storage = (function () {
  const { isSafeKey } = window.LuauQuest.Security;
  const KEY = 'luau_quest_state_v4';
  const MAX_IMPORT_BYTES = 512 * 1024;

  const defaultState = () => ({
    xp: 0,
    completedLessons: [],
    solvedQuestions: {},
    unlockedTools: [],
    roadblockMedals: {},
    savedDrafts: {},
    roadmapView: 'map',
    activeTrack: 'beginner',
    srs: {}
  });

  function sanitizeStringArray(arr, maxLen = 200) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(x => typeof x === 'string' && x.length <= 80 && isSafeKey(x)).slice(0, maxLen);
  }

  function sanitizeRecordOfArrays(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    for (const [k, v] of Object.entries(obj)) {
      if (isSafeKey(k) && k.length <= 80) out[k] = sanitizeStringArray(v, 50);
    }
    return out;
  }

  function sanitizeDrafts(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    let count = 0;
    for (const [k, v] of Object.entries(obj)) {
      if (!isSafeKey(k) || k.length > 80 || count >= 60) continue;
      if (typeof v === 'string' && v.length <= 25000) {
        out[k] = v; count++;
      } else if (Array.isArray(v) && v.length <= 80) {
        out[k] = v
          .filter(n => n && typeof n === 'object' && typeof n.name === 'string' && typeof n.className === 'string' && typeof n.parentPath === 'string')
          .map(n => ({
            parentPath: String(n.parentPath).slice(0, 240),
            className: String(n.className).slice(0, 40),
            name: String(n.name).slice(0, 40),
            source: typeof n.source === 'string' ? n.source.slice(0, 20000) : undefined,
            props: (n.props && typeof n.props === 'object' && !Array.isArray(n.props)) ? n.props : undefined
          }));
        count++;
      }
    }
    return out;
  }

  function sanitizeSrs(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
    let count = 0;
    for (const [k, v] of Object.entries(obj)) {
      if (!isSafeKey(k) || k.length > 120 || count >= 1500) continue;
      if (!v || typeof v !== 'object' || Array.isArray(v)) continue;
      const box = Number.isInteger(v.box) && v.box >= 0 && v.box <= 5 ? v.box : 0;
      const nextDue = typeof v.nextDue === 'number' && Number.isFinite(v.nextDue) && v.nextDue >= 0 ? Math.floor(v.nextDue) : 0;
      const reps = Number.isInteger(v.reps) && v.reps >= 0 ? v.reps : 0;
      const lapses = Number.isInteger(v.lapses) && v.lapses >= 0 ? v.lapses : 0;
      out[k] = { box, nextDue, reps, lapses };
      count++;
    }
    return out;
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaultState();
    const xp = (typeof raw.xp === 'number' && Number.isFinite(raw.xp) && raw.xp >= 0 && raw.xp <= 1000000) ? Math.floor(raw.xp) : 0;
    const roadmapView = raw.roadmapView === 'timeline' ? 'timeline' : 'map';
    const activeTrack = ['beginner', 'gui', 'advanced'].includes(raw.activeTrack) ? raw.activeTrack : 'beginner';
    return {
      xp,
      completedLessons: sanitizeStringArray(raw.completedLessons),
      solvedQuestions: sanitizeRecordOfArrays(raw.solvedQuestions),
      unlockedTools: sanitizeStringArray(raw.unlockedTools),
      roadblockMedals: sanitizeRecordOfArrays(raw.roadblockMedals),
      savedDrafts: sanitizeDrafts(raw.savedDrafts),
      roadmapView,
      activeTrack,
      srs: sanitizeSrs(raw.srs)
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY) || localStorage.getItem('luau_quest_state_v3') || localStorage.getItem('luau_quest_state_v1');
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw));
    } catch { return defaultState(); }
  }

  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(sanitizeState(state))); } catch {}
  }

  function setRoadmapView(mode) {
    const state = load();
    state.roadmapView = mode === 'timeline' ? 'timeline' : 'map';
    save(state);
    return state.roadmapView;
  }

  function setActiveTrack(track) {
    const state = load();
    state.activeTrack = ['beginner', 'gui', 'advanced'].includes(track) ? track : 'beginner';
    save(state);
    return state.activeTrack;
  }

  function markQuestionSolved(lessonId, qId, xpReward = 20) {
    const state = load();
    if (!state.solvedQuestions[lessonId]) state.solvedQuestions[lessonId] = [];
    if (!state.solvedQuestions[lessonId].includes(qId)) {
      state.solvedQuestions[lessonId].push(qId); state.xp += xpReward; save(state);
      return { newlySolved: true, state };
    }
    return { newlySolved: false, state };
  }

  function completeLesson(lessonId, toolIds = [], bonusXp = 50) {
    const state = load(); let newlyCompleted = false;
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId); state.xp += bonusXp; newlyCompleted = true;
    }
    toolIds.forEach(id => { if (!state.unlockedTools.includes(id)) state.unlockedTools.push(id); });
    save(state); return { newlyCompleted, state };
  }

  function awardMedal(rbId, tier, xpReward = 100) {
    const state = load();
    if (!state.roadblockMedals[rbId]) state.roadblockMedals[rbId] = [];
    if (!state.roadblockMedals[rbId].includes(tier)) {
      state.roadblockMedals[rbId].push(tier); state.xp += xpReward; save(state);
      return { newlyEarned: true, state };
    }
    return { newlyEarned: false, state };
  }

  function updateSrsItem(itemId, entry, xpReward = 0) {
    const state = load();
    if (!state.srs) state.srs = {};
    if (isSafeKey(itemId)) state.srs[itemId] = entry;
    if (xpReward > 0) state.xp += xpReward;
    save(state);
    return state;
  }

  function saveDraft(key, data) { const s = load(); s.savedDrafts[key] = data; save(s); }
  function clearDraft(key) { const s = load(); delete s.savedDrafts[key]; save(s); }
  function getDraft(key) { return load().savedDrafts[key]; }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'luau-quest-progress.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importJSON(text) {
    if (typeof text !== 'string' || text.length > MAX_IMPORT_BYTES) {
      throw new Error('حجم ملف النسخ الاحتياطي كبير جداً (الحد الأقصى 500KB).');
    }
    const parsed = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || typeof parsed.xp !== 'number' || !Array.isArray(parsed.completedLessons)) {
      throw new Error('ملف التقدم غير صالح أو تالف.');
    }
    const clean = sanitizeState(parsed);
    save(clean);
    return clean;
  }

  function reset() {
    localStorage.removeItem(KEY); localStorage.removeItem('luau_quest_state_v3'); localStorage.removeItem('luau_quest_state_v1');
    return defaultState();
  }

  return {
    load, save, setRoadmapView, setActiveTrack, markQuestionSolved, completeLesson,
    awardMedal, updateSrsItem, saveDraft, clearDraft, getDraft, exportJSON, importJSON, reset
  };
})();
