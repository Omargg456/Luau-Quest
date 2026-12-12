'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 9. UI: ROADBLOCK ARENA ==================== */
window.LuauQuest.RoadblockArena = (function () {
  const { escapeHtml, formatInline, formatRichText, safeCopyText } = window.LuauQuest.Security;

  function open(rbId, onStateChange, showToast) {
    const rb = window.LuauQuest.Roadblocks[rbId]; if (!rb) return;
    const { Storage, Engine, Editor, StudioWorkspace, Quiz } = window.LuauQuest;
    let activeTier = rb.projects[0].tier;

    function drawHeader() {
      const earned = Storage.load().roadblockMedals[rbId] || [];
      document.getElementById('rb-banner').innerHTML = `
        <div class="node-meta"><span class="badge badge-tech">🚧 Roadblock Arena</span><span class="badge ${earned.length ? 'badge-game' : 'badge-muted'}">${earned.length ? '🔓 البوابة مكسورة!' : '🔒 حل البرونزي لكسر البوابة'}</span></div>
        <h2>${escapeHtml(rb.title)}</h2><div>${formatRichText(rb.subtitle)}</div>
      `;
      document.getElementById('rb-medal-strip').innerHTML = rb.projects.map(p => `<span class="badge ${earned.includes(p.tier) ? 'badge-game' : 'badge-muted'}">${escapeHtml(p.badge)} ${earned.includes(p.tier) ? '✓' : ''}</span>`).join('');
    }
    function drawTabs() {
      const earned = Storage.load().roadblockMedals[rbId] || [], tabs = document.getElementById('rb-tier-tabs'); tabs.innerHTML = '';
      rb.projects.forEach(p => {
        const btn = document.createElement('button'); btn.className = `sub-tab ${activeTier === p.tier ? 'active' : ''}`;
        const has = earned.includes(p.tier), tag = p.mode === 'studio' ? '<span class="badge badge-video" style="font-size:0.65rem">Explorer</span>' : '';
        btn.innerHTML = `${escapeHtml(p.badge)} — ${escapeHtml(p.title)} ${tag} ${has ? '<span class="pill-count" style="background:#10b981">✓</span>' : ''}`;
        btn.onclick = () => { activeTier = p.tier; drawTabs(); drawWorkspace(); };
        tabs.appendChild(btn);
      });
    }
    function renderEval(evalRes, resultsBox, fb, proj, brief) {
      const passedCount = evalRes.tests.filter(t => t.pass).length;
      resultsBox.innerHTML = evalRes.tests.map(t => `<div class="test-row ${t.pass ? 'pass' : 'fail'}"><div><strong>${t.pass ? '✅' : '❌'} ${formatInline(t.name)}</strong></div><div class="test-detail">${escapeHtml(t.detail)}</div></div>`).join('') +
        `<div class="rubric-bar"><div style="font-weight:800;font-size:0.86rem">تقييم جودة الكود (Smart Rubric):</div><div class="rubric-chips">${evalRes.rubric.map(r => `<span class="badge ${r.ok ? 'badge-game' : 'badge-muted'}">${r.ok ? '✓' : '○'} ${escapeHtml(r.label)}</span>`).join('')}</div></div>`;
      if (evalRes.passed) {
        fb.className = 'feedback-msg ok'; fb.textContent = `🎉 كفو! نجحت في كل الاختبارات السلوكية (${passedCount}/${evalRes.tests.length}) بطريقتك الخاصة!`;
        const { newlyEarned } = Storage.awardMedal(rbId, proj.tier, proj.xp);
        if (newlyEarned) showToast(`🏅 مبروك! حصلت على ميدالية ${proj.badge} (+${proj.xp} XP)!`);
        drawHeader(); drawTabs(); onStateChange();
        const refBtn = brief.querySelector('#rb-ref-btn'); if (refBtn) refBtn.textContent = '👁️ شاهد الحل المرجعي';
      } else { fb.className = 'feedback-msg err'; fb.textContent = `اقتربت! نجح ${passedCount} من ${evalRes.tests.length} اختبارات. راجع التفاصيل وعدّل الكود.`; }
      return `${passedCount}/${evalRes.tests.length} اختبارات ناجحة`;
    }
    function drawWorkspace() {
      const proj = rb.projects.find(p => p.tier === activeTier), earned = Storage.load().roadblockMedals[rbId] || [], alreadyPassed = earned.includes(proj.tier);
      const draftKey = `${rbId}_${proj.tier}`, ws = document.getElementById('rb-workspace'); ws.innerHTML = '';
      const isStudio = proj.mode === 'studio', grid = document.createElement('div'); grid.className = `rb-grid ${isStudio ? 'full-studio' : ''}`;
      const brief = document.createElement('div'); brief.className = 'rb-panel';
      brief.innerHTML = `
        <div class="quiz-head"><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge-tech">${escapeHtml(proj.badge)} • +${Number(proj.xp)} XP</span>${isStudio ? '<span class="badge badge-video">🌳 Multi-Script Studio Mode</span>' : ''}</div><span class="badge ${alreadyPassed ? 'badge-game' : 'badge-muted'}">${alreadyPassed ? '✓ مكتمل' : 'بانتظار الحل'}</span></div>
        <h3 style="margin-bottom:8px;color:#e0e7ff">${escapeHtml(proj.title)}</h3><div class="muted">${formatRichText(proj.story)}</div>
        <h4 style="margin-top:14px;font-size:0.95rem">المطلوب تحقيقه (الفحص سلوكي بالكامل):</h4>
        <ul class="req-list">${proj.requirements.map(r => `<li>• ${formatInline(r)}</li>`).join('')}</ul>
        <div class="btn-row"><button id="rb-hint-btn" class="btn btn-outline btn-sm">💡 تلميح</button><button id="rb-ref-btn" class="btn btn-outline btn-sm">${alreadyPassed ? '👁️ شاهد الحل المرجعي' : '🔒 الحل المرجعي (يفتح بعد النجاح)'}</button></div>
        <div id="rb-hint-box" class="callout tech hidden" style="margin-top:12px">${formatRichText(proj.hint)}</div>
        <div id="rb-ref-box" class="ref-box hidden"><div style="font-weight:800;margin-bottom:6px">📌 الحل المرجعي:</div><pre class="code-block">${Quiz.highlightLuau(proj.referenceSolution)}</pre></div>
      `;
      const ideCol = document.createElement('div'); ideCol.className = 'rb-panel';
      const fb = document.createElement('div'); fb.className = 'feedback-msg';
      const resultsBox = document.createElement('div'); resultsBox.className = 'test-results';
      let lastSummary = 'لم يتم التشغيل بعد.';

      if (isStudio) {
        const mountDiv = document.createElement('div');
        StudioWorkspace.mount(mountDiv, {
          starterNodes: proj.starterNodes, initialNodes: Storage.getDraft(draftKey), allowAddObjects: Boolean(proj.allowAddObjects), showTriggers: Boolean(proj.showTriggers),
          runLabel: '▶ تشغيل وفحص المشروع (Server + Client)',
          onChange: (nodes) => Storage.saveDraft(draftKey, nodes),
          extraButtons: [{ label: '📋 نسخ كل السكريبتات للمراجعة', className: 'btn btn-outline', onClick: (nodes) => {
            const b = nodes.filter(n => n.source !== undefined).map(n => `-- [${n.parentPath}.${n.name} (${n.className})]\n${n.source}`).join('\n\n');
            safeCopyText(`مشروع Roadblock: ${proj.title}\nالنتيجة: ${lastSummary}\n\n\`\`\`lua\n${b}\n\`\`\``, () => showToast('تم نسخ جميع سكريبتات المشروع!'));
          }}],
          onRunComplete: (res, nodes) => {
            if (!res.ok) { fb.className = 'feedback-msg err'; fb.textContent = '❌ توقف أحد السكريبتات بسبب خطأ — راجع الـ Output.'; resultsBox.innerHTML = ''; lastSummary = 'خطأ: ' + res.error; return; }
            lastSummary = renderEval(proj.evaluate(res, nodes), resultsBox, fb, proj, brief);
          }
        });
        ideCol.append(mountDiv, fb, resultsBox);
      } else {
        const consoleBox = document.createElement('div'); consoleBox.className = 'console-box';
        const defOut = '<div style="color:#64748b">Roblox Output & Mock Engine Console...</div>'; consoleBox.innerHTML = defOut;
        const editor = Editor.create({
          fileName: proj.fileName, starterCode: proj.starterCode, initialCode: Storage.getDraft(draftKey), minHeight: 205,
          extraButtons: [{ label: '📋 نسخ للمراجعة مع Gemini', className: 'btn btn-outline', onClick: (v) => { safeCopyText(`مشروع Roadblock: ${proj.title}\nالنتيجة: ${lastSummary}\n\n\`\`\`lua\n${v}\n\`\`\``, () => showToast('تم نسخ الكود ونتائج الفحص!')); } }],
          onChange: (v) => Storage.saveDraft(draftKey, v),
          onReset: () => { Storage.clearDraft(draftKey); consoleBox.innerHTML = defOut; resultsBox.innerHTML = ''; fb.textContent = ''; showToast('تمت إعادة الكود الأصلي.'); },
          onRun: (codeVal) => {
            const res = Engine.Runtime.run(codeVal);
            consoleBox.innerHTML = (res.outputs.map(o => `<div class="out-line">&gt; ${escapeHtml(o)}</div>`).join('') + (res.error ? `<div class="err-line">! ${escapeHtml(res.error)}</div>` : '')) || '<div class="sys-line">[تم التنفيذ بدون مخرجات print]</div>';
            if (!res.ok) { fb.className = 'feedback-msg err'; fb.textContent = '❌ خطأ برمجي — راجع الـ Output.'; resultsBox.innerHTML = ''; lastSummary = 'خطأ: ' + res.error; return; }
            lastSummary = renderEval(proj.evaluate(res, codeVal), resultsBox, fb, proj, brief);
          }
        });
        ideCol.innerHTML = `<h4 style="margin-bottom:4px">محرر Luau التفاعلي</h4>`; ideCol.append(editor.el, fb, consoleBox, resultsBox);
      }
      brief.querySelector('#rb-hint-btn').onclick = () => brief.querySelector('#rb-hint-box').classList.toggle('hidden');
      brief.querySelector('#rb-ref-btn').onclick = async () => {
        const solvedNow = (Storage.load().roadblockMedals[rbId] || []).includes(proj.tier);
        if (!solvedNow) {
          const ok = await window.LuauQuest.Dialogs.confirm('كشف الحل المرجعي', 'لم تحل المشروع بعد! هل تريد حقاً كشف الحل المرجعي؟');
          if (!ok) return;
        }
        brief.querySelector('#rb-ref-box').classList.toggle('hidden');
      };
      grid.append(brief, ideCol); ws.appendChild(grid);
    }
    drawHeader(); drawTabs(); drawWorkspace();
  }
  return { open };
})();
