'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 1B. SPACED REPETITION ENGINE (v7.0) ==================== */
window.LuauQuest.SRS = (function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  // Leitner boxes 1..5 -> intervals in days
  const INTERVALS = [0, 1, 3, 7, 14, 30];

  function getLessonTrackMap() {
    const map = {};
    (window.LuauQuest.Roadmap || []).forEach(n => {
      if (n.type === 'lesson') map[n.id] = n.track || 'beginner';
    });
    return map;
  }

  // Build all eligible SRS items from completed lessons (quiz predict/fill + toolbox cards)
  function collectBank(state) {
    const completed = new Set(state.completedLessons || []);
    const lessons = window.LuauQuest.Lessons || {};
    const trackMap = getLessonTrackMap();
    const items = [];

    Object.values(lessons).forEach(lesson => {
      if (!completed.has(lesson.id)) return;
      const track = trackMap[lesson.id] || 'beginner';

      (lesson.quiz || []).forEach(q => {
        if (q.type === 'predict' || q.type === 'fill') {
          items.push({
            id: `q:${lesson.id}:${q.id}`,
            kind: 'quiz',
            track,
            lessonId: lesson.id,
            lessonNum: lesson.number,
            lessonTitle: lesson.title,
            data: q
          });
        }
      });

      (lesson.unlocks || []).forEach(u => {
        items.push({
          id: `t:${lesson.id}:${u.id}`,
          kind: 'tool',
          track,
          lessonId: lesson.id,
          lessonNum: lesson.number,
          lessonTitle: lesson.title,
          data: u
        });
      });
    });

    return items;
  }

  function getEntry(state, itemId) {
    const srs = (state && state.srs) || {};
    return srs[itemId] || { box: 0, nextDue: 0, reps: 0, lapses: 0 };
  }

  function isDue(entry, now) {
    return !entry || !entry.nextDue || entry.nextDue <= now;
  }

  // rating: 'again' | 'hard' | 'good'
  function computeNext(entry, rating, now = Date.now()) {
    const curBox = entry && Number.isInteger(entry.box) ? entry.box : 0;
    let nextBox = curBox;
    let lapses = (entry && entry.lapses) || 0;
    const reps = ((entry && entry.reps) || 0) + 1;

    if (rating === 'again') {
      nextBox = 1;
      lapses += 1;
    } else if (rating === 'hard') {
      nextBox = Math.max(1, Math.min(curBox || 1, 2));
    } else {
      nextBox = Math.min(5, curBox + 1);
    }

    const days = INTERVALS[nextBox] || 1;
    return {
      box: nextBox,
      nextDue: now + days * DAY_MS,
      reps,
      lapses
    };
  }

  function getStats(state, now = Date.now()) {
    const bank = collectBank(state);
    let dueCount = 0;
    let masteredCount = 0;
    const byTrack = {
      beginner: { total: 0, scoreSum: 0, due: 0 },
      gui: { total: 0, scoreSum: 0, due: 0 },
      advanced: { total: 0, scoreSum: 0, due: 0 }
    };

    bank.forEach(item => {
      const e = getEntry(state, item.id);
      const due = isDue(e, now);
      if (due) dueCount++;
      if (e.box >= 4) masteredCount++;
      const t = byTrack[item.track] || byTrack.beginner;
      t.total++;
      t.scoreSum += (e.box / 5);
      if (due) t.due++;
    });

    const trackStrength = {};
    Object.entries(byTrack).forEach(([k, v]) => {
      trackStrength[k] = {
        total: v.total,
        due: v.due,
        pct: v.total ? Math.round((v.scoreSum / v.total) * 100) : 0
      };
    });

    return { total: bank.length, dueCount, masteredCount, trackStrength };
  }

  function buildQueue(state, opts = {}) {
    const { mode = 'mixed', limit = 10, practiceAll = false } = opts;
    const now = Date.now();
    let bank = collectBank(state);
    if (mode === 'quiz') bank = bank.filter(i => i.kind === 'quiz');
    else if (mode === 'tool') bank = bank.filter(i => i.kind === 'tool');

    let pool = practiceAll ? bank.slice() : bank.filter(i => isDue(getEntry(state, i.id), now));
    // Sort: lowest box first, then oldest due
    pool.sort((a, b) => {
      const ea = getEntry(state, a.id), eb = getEntry(state, b.id);
      if (ea.box !== eb.box) return ea.box - eb.box;
      return (ea.nextDue || 0) - (eb.nextDue || 0);
    });
    return pool.slice(0, limit);
  }

  function formatInterval(box) {
    const d = INTERVALS[Math.max(1, Math.min(5, box))] || 1;
    return d === 1 ? 'يوم واحد' : `${d} أيام`;
  }

  return {
    INTERVALS, collectBank, getEntry, isDue, computeNext, getStats, buildQueue, formatInterval
  };
})();
