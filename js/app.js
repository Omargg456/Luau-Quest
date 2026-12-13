'use strict';

/* ==================== 12. APP BOOTSTRAP (v5.0) ==================== */
(function () {
  const { Storage, Quiz, RoadblockArena, Sandbox, Security, SRS, ReviewUI } = window.LuauQuest;
  const { escapeHtml, formatInline, formatRichText, safeUrl, safeCopyText } = Security;
  let activeCategory = 'الكل';

  function showToast(msg) {
    const t = document.getElementById('toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.add('hidden'), 2800);
  }

  function switchView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + name).classList.add('active');
    document.querySelectorAll('.nav-btn[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === name));
    if (name === 'roadmap') renderRoadmap();
    if (name === 'toolbox') renderToolbox();
    if (name === 'sandbox') Sandbox.init(showToast);
    if (name === 'review' && ReviewUI) ReviewUI.render(updateHeaderStats, showToast);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderStats() {
    const state = Storage.load(), availableIds = Object.keys(window.LuauQuest.Lessons);
    const doneLessons = availableIds.filter(id => state.completedLessons.includes(id)).length;
    const totalMedals = Object.values(state.roadblockMedals).reduce((a, arr) => a + arr.length, 0);
    const rbKeys = Object.keys(window.LuauQuest.Roadblocks), brokenRbs = rbKeys.filter(id => (state.roadblockMedals[id] || []).length > 0).length;
    const total = availableIds.length + rbKeys.length, pct = total ? Math.round(((doneLessons + brokenRbs) / total) * 100) : 0;
    document.getElementById('stat-xp').textContent = state.xp;
    document.getElementById('stat-medals').textContent = totalMedals;
    document.getElementById('stat-progress').textContent = pct + '%';
    document.getElementById('toolbox-count').textContent = state.unlockedTools.length;
    const dueEl = document.getElementById('review-due-count');
    if (dueEl && SRS) dueEl.textContent = SRS.getStats(state).dueCount;
    document.getElementById('hero-progress-text').textContent = `${doneLessons}/${availableIds.length} دروس متاحة • ${brokenRbs}/${rbKeys.length} بوابات`;
    document.getElementById('hero-progress-fill').style.width = pct + '%';
    const ctaBtn = document.getElementById('hero-continue-btn');
    if (ctaBtn) {
      const nextNode = (window.LuauQuest.Roadmap || []).find(n => {
        if (n.type === 'lesson') return Boolean(window.LuauQuest.Lessons[n.id]) && !state.completedLessons.includes(n.id);
        if (n.type === 'roadblock') return Boolean(window.LuauQuest.Roadblocks[n.id]) && (state.roadblockMedals[n.id] || []).length === 0;
        return false;
      });
      if (nextNode) {
        ctaBtn.classList.remove('hidden');
        ctaBtn.textContent = nextNode.type === 'roadblock' ? `⚔️ أكمل التحدي: ${nextNode.title.split('—')[0].trim()}` : `▶ أكمل التعلم: الدرس #${nextNode.number}`;
        ctaBtn.onclick = () => {
          if (nextNode.type === 'roadblock') { RoadblockArena.open(nextNode.id, updateHeaderStats, showToast); switchView('roadblock'); }
          else openLesson(nextNode.id);
        };
      } else {
        ctaBtn.classList.add('hidden');
      }
    }
  }

  function renderTrackTabs(activeTrack) {
    const bar = document.getElementById('track-tabs');
    const descEl = document.getElementById('track-desc-bar');
    if (!bar) return;
    const tracks = window.LuauQuest.Tracks || [];
    const lessonsMap = window.LuauQuest.Lessons;
    const roadmap = window.LuauQuest.Roadmap || [];
    bar.innerHTML = '';

    tracks.forEach(tr => {
      const nodesInTrack = roadmap.filter(n => (n.track || 'beginner') === tr.id);
      const readyCount = nodesInTrack.filter(n => n.type === 'roadblock' || Boolean(lessonsMap[n.id])).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `track-tab track-${tr.id} ${activeTrack === tr.id ? 'active' : ''}`;
      btn.innerHTML = `<span>${escapeHtml(tr.badge)}</span><span class="track-tab-title">${escapeHtml(tr.title.split('(')[0].trim())}</span><span class="pill-count">${readyCount}/${nodesInTrack.length}</span>`;
      btn.onclick = () => { Storage.setActiveTrack(tr.id); renderRoadmap(); };
      bar.appendChild(btn);
    });

    const cur = tracks.find(t => t.id === activeTrack) || tracks[0];
    if (cur && descEl) {
      descEl.innerHTML = `<div class="track-desc-inner"><span class="badge badge-accent">${escapeHtml(cur.badge)}</span><span>${formatInline(cur.desc)}</span></div>`;
    }
  }

  function renderRoadmap() {
    updateHeaderStats();
    const state = Storage.load();
    const viewMode = state.roadmapView || 'map';
    const activeTrack = state.activeTrack || 'beginner';
    const lessonsMap = window.LuauQuest.Lessons;
    const list = document.getElementById('roadmap-list');

    renderTrackTabs(activeTrack);

    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === viewMode);
    });

    list.className = viewMode === 'map' ? 'roadmap-board' : 'roadmap-path';
    list.innerHTML = '';

    const filteredNodes = window.LuauQuest.Roadmap.filter(n => (n.track || 'beginner') === activeTrack);

    filteredNodes.forEach(node => {
      const card = document.createElement('div');

      if (node.type === 'roadblock') {
        const medals = state.roadblockMedals[node.id] || [], broken = medals.length > 0;
        const icons = ['bronze','silver','gold'].map((t, i) => medals.includes(t) ? ['🥉','🥈','🥇'][i] : '⚪').join(' ');
        const rbData = window.LuauQuest.Roadblocks[node.id], hasStudio = rbData && rbData.projects.some(p => p.mode === 'studio');

        card.className = viewMode === 'map'
          ? `map-card roadblock-banner ${broken ? 'broken' : ''}`
          : `node-card roadblock ${broken ? 'broken' : ''}`;

        card.innerHTML = `
          <div>
            <div class="node-meta">
              <span class="badge badge-tech">🚧 Roadblock</span>
              ${hasStudio ? '<span class="badge badge-video">🌳 Multi-Script Studio</span>' : ''}
              <span class="badge ${broken ? 'badge-game' : 'badge-muted'}">${broken ? '🔓 مكسورة' : '3 مشاريع'} • ${icons}</span>
            </div>
            <div class="node-title">${escapeHtml(node.title)}</div>
            <div class="node-desc">${formatInline(node.subtitle)}</div>
          </div>
          <button class="btn ${broken ? 'btn-outline' : 'btn-primary'}">${broken ? 'ادخل الساحة' : 'ابدأ التحدي ⚔️'}</button>
        `;
        card.onclick = () => { RoadblockArena.open(node.id, updateHeaderStats, showToast); switchView('roadblock'); };
      } else {
        const hasContent = Boolean(lessonsMap[node.id]), isDone = state.completedLessons.includes(node.id);
        const solvedCount = (state.solvedQuestions[node.id] || []).length, totalQ = hasContent ? lessonsMap[node.id].quiz.length : 0;
        const numStr = String(Number(node.number)).padStart(2, '0');

        if (viewMode === 'map') {
          card.className = `map-card ${isDone ? 'completed' : hasContent ? 'available' : 'locked'}`;
          card.innerHTML = `
            <div>
              <div class="map-card-top">
                <div class="stage-num-box">${isDone ? '✓' : numStr}</div>
                <div class="node-meta">
                  <span class="badge badge-accent">الدرس #${Number(node.number)}</span>
                  ${isDone ? '<span class="badge badge-game">✓ مكتمل</span>' : hasContent ? `<span class="badge badge-video">الكويز ${solvedCount}/${totalQ}</span>` : '<span class="badge badge-muted">قريباً</span>'}
                </div>
              </div>
              <div class="node-title" style="margin-top:10px">${escapeHtml(node.title)}</div>
              <div class="node-desc" style="margin-top:4px">${formatInline(node.subtitle)}</div>
            </div>
            <div class="map-card-footer">
              <span class="muted" style="font-size:0.8rem">${hasContent ? (isDone ? 'تم فتح الأدوات في الصندوق' : 'شرح + كويز تفاعلي') : 'مجهّز في الخريطة'}</span>
              ${hasContent ? `<button class="btn btn-sm ${isDone ? 'btn-outline' : 'btn-primary'}">${isDone ? 'مراجعة' : 'ابدأ الدرس ←'}</button>` : '<span class="muted">🔒</span>'}
            </div>
          `;
        } else {
          card.className = `node-card ${isDone ? 'completed' : hasContent ? 'available' : 'locked'}`;
          card.innerHTML = `
            <div>
              <div class="node-meta">
                <span class="badge badge-accent">الدرس #${Number(node.number)}</span>
                ${isDone ? '<span class="badge badge-game">✓ مكتمل</span>' : hasContent ? `<span class="badge badge-video">متاح الآن • الكويز ${solvedCount}/${totalQ}</span>` : '<span class="badge badge-muted">قريباً</span>'}
              </div>
              <div class="node-title">${escapeHtml(node.title)}</div>
              <div class="node-desc">${formatInline(node.subtitle)}</div>
            </div>
            <div>${hasContent ? `<button class="btn ${isDone ? 'btn-outline' : 'btn-primary'}">${isDone ? 'مراجعة' : 'ابدأ الدرس ←'}</button>` : '<span class="muted">🔒</span>'}</div>
          `;
        }

        if (hasContent) card.onclick = () => openLesson(node.id);
      }
      list.appendChild(card);
    });
  }

  function openLesson(lessonId) {
    const lesson = window.LuauQuest.Lessons[lessonId]; if (!lesson) return;
    document.getElementById('lesson-video-link').href = safeUrl(lesson.videoUrl);
    document.getElementById('lesson-banner').innerHTML = `
      <span class="badge badge-accent">الدرس #${Number(lesson.number)} • سلسلة BrawlDev</span>
      <h2>${escapeHtml(lesson.title)}</h2>
      <div>${formatRichText(lesson.summary)}</div>
    `;

    const guideEl = document.getElementById('subtab-guide'); guideEl.innerHTML = '';
    lesson.sections.forEach(sec => {
      const block = document.createElement('article'); block.className = 'lesson-section';
      block.innerHTML = `
        <div class="node-meta"><span class="badge badge-video">🎥 شرح الفيديو</span></div>
        <h3>${formatInline(sec.heading)}</h3>
        <div class="sec-body">${formatRichText(sec.body)}</div>
        ${sec.code ? `<div class="code-block"><button class="copy-btn">نسخ</button><pre>${Quiz.highlightLuau(sec.code)}</pre></div>` : ''}
        ${sec.techTip ? `<div class="callout tech"><div class="callout-head"><span class="badge badge-tech">💡 إضافة تقنية</span></div><div>${formatRichText(sec.techTip)}</div></div>` : ''}
        ${sec.gameUse ? `<div class="callout game"><div class="callout-head"><span class="badge badge-game">🎮 في الألعاب</span></div><div>${formatRichText(sec.gameUse)}</div></div>` : ''}
        ${sec.warningTip ? `<div class="callout warn-box"><div class="callout-head"><span class="badge badge-danger">⚠️ انتبه لهذا الخطأ</span></div><div>${formatRichText(sec.warningTip)}</div></div>` : ''}
      `;
      const cb = block.querySelector('.copy-btn');
      if (cb) cb.onclick = () => safeCopyText(sec.code, () => showToast('تم نسخ الكود!'));
      guideEl.appendChild(block);
    });

    const uCard = document.createElement('article'); uCard.className = 'lesson-section';
    uCard.innerHTML = `
      <h3>🧰 صندوق الأدوات الجديدة (New Unlocks)</h3>
      <div class="toolbox-grid" style="margin-top:12px">
        ${lesson.unlocks.map(u => `
          <div class="tool-card">
            <span class="badge badge-accent">${escapeHtml(u.category)}</span>
            <div class="tool-name">${escapeHtml(u.name)}</div>
            <div class="muted">${formatRichText(u.desc)}</div>
            <pre class="code-block">${Quiz.highlightLuau(u.example)}</pre>
          </div>
        `).join('')}
      </div>
      <div class="btn-row" style="margin-top:18px;justify-content:space-between">
        <button id="go-to-quiz-btn" class="btn btn-primary">🧪 انتقل لاختبار الدرس الآن ←</button>
        <div id="lesson-step-nav" class="btn-row" style="margin-top:0"></div>
      </div>
    `;
    guideEl.appendChild(uCard);
    uCard.querySelector('#go-to-quiz-btn').onclick = () => switchSubTab('quiz');

    const navHost = uCard.querySelector('#lesson-step-nav');
    const availableOrder = (window.LuauQuest.Roadmap || []).filter(n =>
      (n.type === 'lesson' && window.LuauQuest.Lessons[n.id]) || (n.type === 'roadblock' && window.LuauQuest.Roadblocks[n.id])
    );
    const curIdx = availableOrder.findIndex(n => n.id === lessonId);
    if (curIdx > 0) {
      const prevN = availableOrder[curIdx - 1];
      const pb = document.createElement('button'); pb.className = 'btn btn-outline btn-sm';
      pb.textContent = prevN.type === 'lesson' ? `→ الدرس #${prevN.number}` : '→ البوابة السابقة';
      pb.onclick = () => prevN.type === 'lesson' ? openLesson(prevN.id) : (RoadblockArena.open(prevN.id, updateHeaderStats, showToast), switchView('roadblock'));
      navHost.appendChild(pb);
    }
    if (curIdx >= 0 && curIdx + 1 < availableOrder.length) {
      const nextN = availableOrder[curIdx + 1];
      const nb = document.createElement('button'); nb.className = 'btn btn-outline btn-sm';
      nb.textContent = nextN.type === 'lesson' ? `الدرس التالي #${nextN.number} ←` : `⚔️ ${nextN.title.split('—')[0].trim()} ←`;
      nb.onclick = () => nextN.type === 'lesson' ? openLesson(nextN.id) : (RoadblockArena.open(nextN.id, updateHeaderStats, showToast), switchView('roadblock'));
      navHost.appendChild(nb);
    }

    const state = Storage.load();
    document.getElementById('quiz-badge').textContent = `${(state.solvedQuestions[lesson.id] || []).length}/${lesson.quiz.length}`;
    Quiz.renderQuiz(document.getElementById('subtab-quiz'), lesson, state, (qId) => {
      const { newlySolved, state: updated } = Storage.markQuestionSolved(lesson.id, qId, 20);
      if (newlySolved) showToast('أحسنت! +20 XP');
      const nowSolved = (updated.solvedQuestions[lesson.id] || []).length;
      document.getElementById('quiz-badge').textContent = `${nowSolved}/${lesson.quiz.length}`;
      if (nowSolved === lesson.quiz.length) {
        const { newlyCompleted } = Storage.completeLesson(lesson.id, lesson.unlocks.map(u => u.id), 50);
        if (newlyCompleted) showToast('🎉 أنهيت الدرس بالكامل! +50 XP وتم فتح الأدوات!');
      }
      updateHeaderStats();
    });
    switchSubTab('guide'); switchView('lesson');
  }

  function switchSubTab(tab) {
    document.querySelectorAll('#view-lesson .sub-tab').forEach(b => b.classList.toggle('active', b.dataset.subtab === tab));
    document.querySelectorAll('#view-lesson .subtab-panel').forEach(p => p.classList.toggle('active', p.id === 'subtab-' + tab));
  }

  function renderToolbox() {
    const state = Storage.load(), allTools = [];
    Object.values(window.LuauQuest.Lessons).forEach(l => (l.unlocks || []).forEach(u => allTools.push({ ...u, lessonNum: l.number, unlocked: state.unlockedTools.includes(u.id) })));
    const cats = ['الكل', ...new Set(allTools.map(t => t.category))], fb = document.getElementById('toolbox-filters'); fb.innerHTML = '';
    cats.forEach(cat => { const b = document.createElement('button'); b.className = `filter-pill ${activeCategory === cat ? 'active' : ''}`; b.textContent = cat; b.onclick = () => { activeCategory = cat; renderToolbox(); }; fb.appendChild(b); });
    const q = document.getElementById('toolbox-search').value.trim().toLowerCase();
    const filtered = allTools.filter(t => (activeCategory === 'الكل' || t.category === activeCategory) && (!q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)));
    const grid = document.getElementById('toolbox-grid'); grid.innerHTML = filtered.length ? '' : '<p class="muted">لا توجد أدوات مطابقة للبحث حالياً.</p>';
    filtered.forEach(tool => {
      const card = document.createElement('div'); card.className = 'tool-card'; card.style.opacity = tool.unlocked ? '1' : '0.65';
      card.innerHTML = `
        <div class="quiz-head">
          <span class="badge badge-accent">${escapeHtml(tool.category)}</span>
          <span class="badge ${tool.unlocked ? 'badge-game' : 'badge-muted'}">${tool.unlocked ? '✓ مفتوحة' : 'أنهِ كويز الدرس #' + Number(tool.lessonNum)}</span>
        </div>
        <div class="tool-name">${escapeHtml(tool.name)}</div>
        <div class="muted">${formatRichText(tool.desc)}</div>
        <pre class="code-block">${Quiz.highlightLuau(tool.example)}</pre>
      `;
      grid.appendChild(card);
    });
  }

  document.querySelectorAll('.nav-btn[data-view]').forEach(btn => { btn.onclick = () => switchView(btn.dataset.view); });
  document.querySelectorAll('.view-toggle-btn').forEach(btn => {
    btn.onclick = () => {
      Storage.setRoadmapView(btn.dataset.mode);
      renderRoadmap();
    };
  });
  document.getElementById('back-to-roadmap').onclick = () => switchView('roadmap');
  document.getElementById('rb-back-btn').onclick = () => switchView('roadmap');
  document.getElementById('lesson-print-btn').onclick = () => window.print();
  document.querySelectorAll('#view-lesson .sub-tab').forEach(b => { b.onclick = () => switchSubTab(b.dataset.subtab); });
  document.getElementById('toolbox-search').oninput = renderToolbox;
  document.getElementById('open-sync-btn').onclick = () => document.getElementById('sync-modal').classList.remove('hidden');
  document.querySelectorAll('.close-modal').forEach(btn => { btn.onclick = () => document.getElementById(btn.dataset.close).classList.add('hidden'); });
  document.getElementById('export-progress-btn').onclick = () => Storage.exportJSON();
  document.getElementById('import-progress-input').onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 512 * 1024) { showToast('الملف أكبر من الحد المسموح (500KB).'); return; }
    f.text().then(t => { Storage.importJSON(t); renderRoadmap(); showToast('تم استيراد تقدمك بأمان!'); }).catch(err => showToast('خطأ: ' + err.message));
    e.target.value = '';
  };
  document.getElementById('reset-progress-btn').onclick = async () => { if (await window.LuauQuest.Dialogs.confirm('تصفير التقدم', 'هل أنت متأكد من حذف كل نقاط XP والدروس المكتملة والمسودات؟', true)) { Storage.reset(); renderRoadmap(); showToast('تم تصفير التقدم.'); } };

  renderRoadmap();
})();
