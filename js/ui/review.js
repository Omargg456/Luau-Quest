'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 11. UI: SMART REVIEW (SRS v7.0) ==================== */
window.LuauQuest.ReviewUI = (function () {
  const { escapeHtml, formatInline, formatRichText } = window.LuauQuest.Security;

  let activeMode = 'mixed';
  let session = null;

  function render(onStateChange, showToast) {
    const host = document.getElementById('review-mount');
    if (!host) return;
    if (session) renderSession(host, onStateChange, showToast);
    else renderDashboard(host, onStateChange, showToast);
  }

  function renderDashboard(host, onStateChange, showToast) {
    const { Storage, SRS } = window.LuauQuest;
    const state = Storage.load();
    const stats = SRS.getStats(state);
    const tracks = [
      { id: 'beginner', label: '🟢 مسار المبتدئين' },
      { id: 'gui', label: '🎨 مسار الواجهات (GUI)' },
      { id: 'advanced', label: '🔴 مسار المحترفين' }
    ];

    host.innerHTML = `
      <div class="lesson-banner srs-banner">
        <div class="node-meta">
          <span class="badge badge-accent">🧠 Spaced Repetition (Leitner 5-Box)</span>
          <span class="badge badge-game">أسئلة الدروس + بطاقات Toolbox</span>
        </div>
        <h2>المراجعة الذكية بالتكرار المتباعد (SRS)</h2>
        <p>كل درس تنهيه يدخل تلقائياً هنا. الأسئلة والبطاقات التي تتقنها تتباعد مراجعتها (1 ← 3 ← 7 ← 14 ← 30 يوماً)، وما تخطئ فيه يعود للمراجعة غداً.</p>
      </div>

      <div class="srs-stats-grid">
        <div class="srs-stat-card">
          <span class="muted">مستحق للمراجعة اليوم</span>
          <strong class="srs-big ${stats.dueCount > 0 ? 'warn' : 'ok'}">${stats.dueCount}</strong>
        </div>
        <div class="srs-stat-card">
          <span class="muted">إجمالي بنك المراجعة</span>
          <strong class="srs-big">${stats.total}</strong>
        </div>
        <div class="srs-stat-card">
          <span class="muted">مفاهيم راسخة (صندوق 4–5)</span>
          <strong class="srs-big ok">${stats.masteredCount}</strong>
        </div>
      </div>

      <div class="lesson-section">
        <h3>📊 قوة الذاكرة حسب المسار</h3>
        <div class="srs-tracks-wrap">
          ${tracks.map(t => {
            const ts = stats.trackStrength[t.id] || { total: 0, due: 0, pct: 0 };
            return `
              <div class="srs-track-row">
                <div class="progress-bar-label">
                  <span><strong>${t.label}</strong> (${ts.total} عنصر • ${ts.due} مستحق)</span>
                  <span>${ts.pct}%</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${ts.pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="lesson-section">
        <h3>🚀 ابدأ جلسة مراجعة</h3>
        ${stats.total === 0 ? `
          <p class="muted" style="margin-top:8px">أنهِ أول درس في أي مسار (أجب على كويز الدرس) لتُضاف أسئلته وبطاقات أدواته تلقائياً إلى بنك المراجعة الذكية!</p>
        ` : `
          <div class="filter-pills" style="margin:12px 0">
            <button type="button" class="filter-pill ${activeMode === 'mixed' ? 'active' : ''}" data-srs-mode="mixed">🔀 مختلط (أسئلة + بطاقات)</button>
            <button type="button" class="filter-pill ${activeMode === 'quiz' ? 'active' : ''}" data-srs-mode="quiz">🧪 أسئلة الدروس فقط</button>
            <button type="button" class="filter-pill ${activeMode === 'tool' ? 'active' : ''}" data-srs-mode="tool">🃏 بطاقات Toolbox فقط</button>
          </div>
          <div class="btn-row">
            <button type="button" id="srs-start-due" class="btn btn-primary" ${stats.dueCount === 0 ? 'disabled' : ''}>
              ▶ ابدأ مراجعة المستحق اليوم (${Math.min(10, stats.dueCount)})
            </button>
            <button type="button" id="srs-start-free" class="btn btn-outline">
              ⚡ تدريب حر سريع (10 بطاقات)
            </button>
          </div>
        `}
      </div>
    `;

    host.querySelectorAll('[data-srs-mode]').forEach(btn => {
      btn.onclick = () => { activeMode = btn.dataset.srsMode; renderDashboard(host, onStateChange, showToast); };
    });

    const startDue = host.querySelector('#srs-start-due');
    if (startDue) {
      startDue.onclick = () => startSession(false, onStateChange, showToast);
    }
    const startFree = host.querySelector('#srs-start-free');
    if (startFree) {
      startFree.onclick = () => startSession(true, onStateChange, showToast);
    }
  }

  function startSession(practiceAll, onStateChange, showToast) {
    const { Storage, SRS } = window.LuauQuest;
    const queue = SRS.buildQueue(Storage.load(), { mode: activeMode, limit: 10, practiceAll });
    if (!queue.length) {
      showToast('لا توجد عناصر مطابقة لهذا النمط حالياً!');
      return;
    }
    session = { queue, idx: 0, correct: 0, xpEarned: 0, revealed: false };
    render(onStateChange, showToast);
  }

  function finishCard(item, rating, onStateChange, showToast) {
    const { Storage, SRS } = window.LuauQuest;
    const state = Storage.load();
    const prev = SRS.getEntry(state, item.id);
    const next = SRS.computeNext(prev, rating);
    const xpGain = rating === 'good' ? 15 : rating === 'hard' ? 5 : 0;
    Storage.updateSrsItem(item.id, next, xpGain);

    if (rating === 'good') session.correct++;
    session.xpEarned += xpGain;
    session.idx++;
    session.revealed = false;
    onStateChange();

    if (session.idx >= session.queue.length) {
      const done = session;
      session = null;
      showToast(`🎉 أنهيت جلسة المراجعة! (${done.correct}/${done.queue.length} ممتاز • +${done.xpEarned} XP)`);
    }
    render(onStateChange, showToast);
  }

  function renderSession(host, onStateChange, showToast) {
    const { Storage, SRS, Quiz } = window.LuauQuest;
    const item = session.queue[session.idx];
    const entry = SRS.getEntry(Storage.load(), item.id);
    const pct = Math.round(((session.idx) / session.queue.length) * 100);

    host.innerHTML = `
      <div class="lesson-header">
        <button type="button" id="srs-exit-btn" class="btn btn-ghost">← إنهاء الجلسة</button>
        <div class="lesson-actions">
          <span class="badge badge-accent">بطاقة ${session.idx + 1} / ${session.queue.length}</span>
          <span class="badge badge-muted">الصندوق ${entry.box || 0}/5</span>
        </div>
      </div>
      <div class="progress-track" style="margin-bottom:18px"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div id="srs-card-host" class="quiz-card srs-card"></div>
    `;

    host.querySelector('#srs-exit-btn').onclick = () => { session = null; render(onStateChange, showToast); };
    const cardHost = host.querySelector('#srs-card-host');

    if (item.kind === 'tool') {
      const u = item.data;
      cardHost.innerHTML = `
        <div class="quiz-head">
          <span class="badge badge-video">🃏 بطاقة استرجاع — Toolbox</span>
          <span class="badge badge-muted">الدرس #${Number(item.lessonNum)} • ${escapeHtml(u.category)}</span>
        </div>
        <div class="srs-flash-front">
          <div class="muted" style="margin-bottom:6px">ما وظيفة هذه الأداة وكيف تُكتب في Luau؟</div>
          <div class="tool-name" style="font-size:1.3rem;text-align:center">${escapeHtml(u.name)}</div>
        </div>
        ${session.revealed ? `
          <div class="srs-flash-back">
            <div>${formatRichText(u.desc)}</div>
            <pre class="code-block">${Quiz.highlightLuau(u.example)}</pre>
            <div class="btn-row" style="justify-content:center;margin-top:16px">
              <button type="button" class="btn btn-danger" data-rate="again">❌ نسيتها (غداً)</button>
              <button type="button" class="btn btn-warning" data-rate="hard">😅 بصعوبة (${SRS.formatInterval(Math.max(1, Math.min(entry.box || 1, 2)))})</button>
              <button type="button" class="btn btn-success" data-rate="good">✅ تذكرتها (+15 XP • ${SRS.formatInterval(Math.min(5, (entry.box || 0) + 1))})</button>
            </div>
          </div>
        ` : `
          <div class="btn-row" style="justify-content:center;margin-top:18px">
            <button type="button" id="srs-flip-btn" class="btn btn-primary">👁️ إظهار الإجابة</button>
          </div>
        `}
      `;
      const flip = cardHost.querySelector('#srs-flip-btn');
      if (flip) flip.onclick = () => { session.revealed = true; renderSession(host, onStateChange, showToast); };
      cardHost.querySelectorAll('[data-rate]').forEach(b => {
        b.onclick = () => finishCard(item, b.dataset.rate, onStateChange, showToast);
      });
      return;
    }

    // Quiz item ('predict' or 'fill')
    const q = item.data;
    const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
    cardHost.innerHTML = `
      <div class="quiz-head">
        <span class="badge badge-accent">🧪 مراجعة سؤال — ${escapeHtml(q.badge)}</span>
        <span class="badge badge-muted">الدرس #${Number(item.lessonNum)}</span>
      </div>
      <div class="quiz-prompt-box">${formatRichText(q.prompt)}</div>
      <div id="srs-q-body"></div>
      <div id="srs-q-fb" class="feedback-msg"></div>
      <div id="srs-q-next" class="btn-row hidden" style="justify-content:flex-end"></div>
    `;

    const qBody = cardHost.querySelector('#srs-q-body');
    const fb = cardHost.querySelector('#srs-q-fb');
    const nextRow = cardHost.querySelector('#srs-q-next');

    function showNext(isCorrect) {
      nextRow.classList.remove('hidden');
      nextRow.innerHTML = '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isCorrect ? 'btn btn-success' : 'btn btn-primary';
      btn.textContent = isCorrect ? 'التالي (+15 XP) ←' : 'التالي (سيُراجع غداً) ←';
      btn.onclick = () => finishCard(item, isCorrect ? 'good' : 'again', onStateChange, showToast);
      nextRow.appendChild(btn);
    }

    if (q.type === 'predict') {
      if (q.code) qBody.innerHTML += `<pre class="code-block">${Quiz.highlightLuau(q.code)}</pre>`;
      const list = document.createElement('div'); list.className = 'option-list';
      let answered = false;
      q.options.forEach((opt, i) => {
        const btn = document.createElement('button'); btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-key">${LETTERS[i] || (i + 1)}</span><span>${formatInline(opt)}</span>`;
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          if (i === q.correctIndex) {
            btn.classList.add('correct');
            fb.className = 'feedback-msg ok';
            fb.innerHTML = '✅ ' + formatInline(q.explanation || 'إجابة صحيحة!');
            showNext(true);
          } else {
            btn.classList.add('wrong');
            const corrBtn = list.querySelectorAll('.option-btn')[q.correctIndex];
            if (corrBtn) corrBtn.classList.add('correct');
            fb.className = 'feedback-msg err';
            fb.innerHTML = '❌ ' + formatInline(q.explanation || q.wrongHint || 'إجابة غير دقيقة.');
            showNext(false);
          }
        };
        list.appendChild(btn);
      });
      qBody.appendChild(list);
    } else if (q.type === 'fill') {
      const wrap = document.createElement('div');
      q.items.forEach(it => {
        const row = document.createElement('div'); row.className = 'fill-row';
        row.innerHTML = `<span>${Quiz.highlightLuau(it.label)}</span>`;
        const sel = document.createElement('select'); sel.className = 'fill-select';
        sel.innerHTML = `<option value="">-- اختر الإجابة --</option>` + q.choices.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        row.appendChild(sel); wrap.appendChild(row);
      });
      const checkBtn = document.createElement('button'); checkBtn.type = 'button'; checkBtn.className = 'btn btn-primary'; checkBtn.style.marginTop = '12px'; checkBtn.textContent = 'تحقق من الإجابات';
      checkBtn.onclick = () => {
        checkBtn.disabled = true;
        let c = 0;
        wrap.querySelectorAll('select').forEach((s, i) => {
          s.disabled = true;
          if (s.value === q.items[i].answer) c++;
        });
        const ok = c === q.items.length;
        fb.className = ok ? 'feedback-msg ok' : 'feedback-msg err';
        fb.innerHTML = ok ? '✅ ' + formatInline(q.explanation || 'إجاباتك كلها صحيحة!') : `❌ أصبت ${c} من ${q.items.length}.`;
        showNext(ok);
      };
      qBody.append(wrap, checkBtn);
    }
  }

  return { render };
})();
