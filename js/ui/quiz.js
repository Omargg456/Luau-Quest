'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 8. UI: QUIZ (VISUAL & CLEAR) ==================== */
window.LuauQuest.Quiz = (function () {
  const { escapeHtml, formatInline, formatRichText } = window.LuauQuest.Security;

  function highlightLuau(code) {
    const tokenRe = /(--\[\[[\s\S]*?\]\]|--[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`])*`)|\b(true|false|nil)\b|\b(local|function|end|if|then|else|elseif|return|for|in|while|do|repeat|until|break|continue|and|or|not)\b|\b(print|warn|error|assert|pcall|xpcall|require|pairs|ipairs|next|select|tostring|tonumber|type|typeof|setmetatable|getmetatable|rawget|rawset|unpack|tick)\b|\b(game|workspace|script|Instance|Vector3|CFrame|UDim|UDim2|Color3|BrickColor|TweenInfo|RaycastParams|Random|Enum|task|math|string|table|coroutine|os)\b|(-?\d+(?:_\d+)*(?:\.\d+)?)/g;
    let out = '', last = 0, m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      const full = escapeHtml(m[0]);
      if (m[1]) out += `<span class="tok-com">${full}</span>`;
      else if (m[2]) out += `<span class="tok-str">${full}</span>`;
      else if (m[3]) out += `<span class="tok-bool">${full}</span>`;
      else if (m[4]) out += `<span class="tok-kw">${full}</span>`;
      else if (m[5]) out += `<span class="tok-fn">${full}</span>`;
      else if (m[6]) out += `<span class="tok-api">${full}</span>`;
      else if (m[7]) out += `<span class="tok-num">${full}</span>`;
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function validateCodeQuestion(q, code) {
    const res = window.LuauQuest.Engine.Runtime.run(code);
    if (!res.ok) {
      return { ok: false, output: res.outputs, error: res.error, msg: 'هناك خطأ في الكود. راجع نافذة `Output` بالأسفل.' };
    }
    if (typeof q.validate === 'function') {
      return q.validate(res, code);
    }
    const flat = res.printEvents.flat();
    if (q.validatorId === 'lesson03_q2') {
      const hasTrue = flat.some(p => p.type === 'boolean' && p.value === true);
      const hasStr = flat.some(p => p.type === 'string' && String(p.value).toLowerCase().includes('roblox'));
      if (hasTrue && hasStr) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! صلّحت الخطأين والكود اشتغل بدون أي مشاكل.' };
      return { ok: false, output: res.outputs, error: null, msg: 'الكود اشتغل لكنه ناقص: نحتاج `print(true)` وطباعة النص الترحيبي.' };
    }
    if (q.validatorId === 'lesson03_q5') {
      const hasBool = flat.some(p => p.type === 'boolean');
      const hasNegOrDec = flat.some(p => p.type === 'number' && (p.value < 0 || !Number.isInteger(p.value)));
      const hasSingleQuoteToken = res.tokens.some(t => t.type === 'string' && t.quote === "'" && t.value.length > 0);
      const hasPrintedStr = flat.some(p => p.type === 'string' && String(p.value).length > 0);
      const missing = [];
      if (!hasBool) missing.push('قيمة `Boolean` (`true` أو `false`)');
      if (!hasNegOrDec) missing.push('رقم سالب أو عشري مثل `-10` أو `3.5`');
      if (!(hasSingleQuoteToken && hasPrintedStr)) missing.push("نص بعلامات تنصيص مفردة `'...'`");
      if (missing.length === 0) return { ok: true, output: res.outputs, error: null, msg: 'وحش! حققت كل المتطلبات الثلاثة بكودك الخاص **100%**.' };
      return { ok: false, output: res.outputs, error: null, msg: 'الكود اشتغل لكن ينقصه: ' + missing.join(' + ') };
    }
    return { ok: res.outputs.length > 0, output: res.outputs, error: null, msg: 'تم تشغيل الكود بنجاح.' };
  }

  function renderQuiz(container, lesson, state, onSolved) {
    const { Storage, Editor } = window.LuauQuest;
    const solvedIds = state.solvedQuestions[lesson.id] || [];
    const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
    container.innerHTML = '';

    lesson.quiz.forEach((q, idx) => {
      const isSolved = solvedIds.includes(q.id);
      const card = document.createElement('div'); card.className = `quiz-card ${isSolved ? 'solved' : ''}`;
      card.innerHTML = `
        <div class="quiz-head">
          <span class="badge badge-accent">سؤال ${idx + 1} • ${escapeHtml(q.badge)}</span>
          <div class="quiz-head-right">
            <button type="button" class="btn btn-warning btn-sm q-reset-btn">↺ إعادة السؤال</button>
            <span class="badge q-status ${isSolved ? 'badge-game' : 'badge-muted'}">${isSolved ? '✓ محلول (+20 XP)' : 'غير محلول'}</span>
          </div>
        </div>
        <div class="quiz-prompt-box">${formatRichText(q.prompt)}</div>
        <div class="quiz-body"></div>
        <div class="feedback-msg"></div>
      `;
      const body = card.querySelector('.quiz-body'), fb = card.querySelector('.feedback-msg');
      const resetQBtn = card.querySelector('.q-reset-btn'), statusBadge = card.querySelector('.q-status');

      const clearFb = () => { fb.className = 'feedback-msg'; fb.innerHTML = ''; };
      const markPass = (msg) => {
        fb.className = 'feedback-msg ok';
        fb.innerHTML = '✅ ' + formatInline(msg);
        card.classList.add('solved');
        statusBadge.className = 'badge q-status badge-game';
        statusBadge.textContent = '✓ محلول (+20 XP)';
        onSolved(q.id);
      };
      const markFail = (msg) => {
        fb.className = 'feedback-msg err';
        fb.innerHTML = '❌ ' + formatInline(msg);
      };

      if (q.type === 'predict') {
        if (q.code) body.innerHTML += `<pre class="code-block">${highlightLuau(q.code)}</pre>`;
        const list = document.createElement('div'); list.className = 'option-list';
        q.options.forEach((opt, i) => {
          const btn = document.createElement('button'); btn.className = 'option-btn';
          btn.innerHTML = `<span class="option-key">${LETTERS[i] || (i + 1)}</span><span>${formatInline(opt)}</span>`;
          btn.onclick = () => {
            list.querySelectorAll('.option-btn').forEach(b => b.classList.remove('correct','wrong'));
            if (i === q.correctIndex) { btn.classList.add('correct'); markPass(q.explanation); }
            else { btn.classList.add('wrong'); markFail(q.wrongHint || 'إجابة غير دقيقة — راجع الفكرة وجرّب مرة ثانية.'); }
          };
          list.appendChild(btn);
        });
        body.appendChild(list);
        resetQBtn.onclick = () => { list.querySelectorAll('.option-btn').forEach(b => b.classList.remove('correct','wrong')); clearFb(); };
      }

      if (q.type === 'fill') {
        const wrap = document.createElement('div');
        q.items.forEach(item => {
          const row = document.createElement('div'); row.className = 'fill-row';
          row.innerHTML = `<span>${highlightLuau(item.label)}</span>`;
          const sel = document.createElement('select'); sel.className = 'fill-select';
          sel.innerHTML = `<option value="">-- اختر الإجابة --</option>` + q.choices.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
          row.appendChild(sel); wrap.appendChild(row);
        });
        const checkBtn = document.createElement('button'); checkBtn.className = 'btn btn-primary'; checkBtn.style.marginTop = '12px'; checkBtn.textContent = 'تحقق من الإجابات';
        checkBtn.onclick = () => {
          let c = 0; wrap.querySelectorAll('select').forEach((s, i) => { if (s.value === q.items[i].answer) c++; });
          if (c === q.items.length) markPass(q.explanation || 'إجاباتك كلها صحيحة **100%**!');
          else markFail(`أصبت **${c}** من **${q.items.length}** — راجع الاختيارات الناقصة.`);
        };
        body.append(wrap, checkBtn);
        resetQBtn.onclick = () => { wrap.querySelectorAll('select').forEach(s => { s.value = ''; }); clearFb(); };
      }

      if (q.type === 'order') {
        let cur = q.lines.map(l => ({ ...l })); const listEl = document.createElement('div');
        const draw = () => {
          listEl.innerHTML = '';
          cur.forEach((item, i) => {
            const row = document.createElement('div'); row.className = 'order-item';
            row.innerHTML = `<code>${highlightLuau(item.text)}</code>`;
            const btns = document.createElement('div'); btns.className = 'order-btns';
            const up = document.createElement('button'); up.className = 'btn btn-outline btn-sm'; up.textContent = '↑'; up.disabled = i === 0;
            up.onclick = () => { [cur[i-1], cur[i]] = [cur[i], cur[i-1]]; draw(); };
            const dn = document.createElement('button'); dn.className = 'btn btn-outline btn-sm'; dn.textContent = '↓'; dn.disabled = i === cur.length - 1;
            dn.onclick = () => { [cur[i+1], cur[i]] = [cur[i], cur[i+1]]; draw(); };
            btns.append(up, dn); row.appendChild(btns); listEl.appendChild(row);
          });
        };
        draw();
        const checkBtn = document.createElement('button'); checkBtn.className = 'btn btn-primary'; checkBtn.textContent = 'تحقق من الترتيب';
        checkBtn.onclick = () => {
          if (cur.every((x, i) => x.id === q.correctOrder[i])) markPass(q.explanation || 'ترتيب ممتاز ومطابق للمطلوب!');
          else markFail('الترتيب غير مطابق للمطلوب — اقرأ التسلسل المطلوب في السؤال وجرّب مجدداً.');
        };
        body.append(listEl, checkBtn);
        resetQBtn.onclick = () => { cur = q.lines.map(l => ({ ...l })); draw(); clearFb(); };
      }

      if (q.type === 'debug' || q.type === 'code') {
        const draftKey = `${lesson.id}_${q.id}`, consoleBox = document.createElement('div'); consoleBox.className = 'console-box';
        const defOut = '<div style="color:#64748b">Roblox Output Console...</div>'; consoleBox.innerHTML = defOut;
        const extraButtons = q.hint ? [{
          label: '💡 تلميح', className: 'btn btn-outline',
          onClick: () => { fb.className = 'feedback-msg warn'; fb.innerHTML = '💡 ' + formatInline(q.hint); }
        }] : [];
        const editor = Editor.create({
          fileName: `${q.id}.lua`, starterCode: q.starterCode || '', initialCode: Storage.getDraft(draftKey), minHeight: 120, extraButtons,
          onChange: (v) => Storage.saveDraft(draftKey, v),
          onReset: () => { Storage.clearDraft(draftKey); consoleBox.innerHTML = defOut; clearFb(); },
          onRun: (codeVal) => {
            const res = validateCodeQuestion(q, codeVal);
            consoleBox.innerHTML = (res.output.map(o => `<div class="out-line">&gt; ${escapeHtml(o)}</div>`).join('') + (res.error ? `<div class="err-line">! ${escapeHtml(res.error)}</div>` : '')) || '<div style="color:#64748b">(لا توجد مخرجات)</div>';
            if (res.ok) markPass(res.msg); else markFail(res.msg);
          }
        });
        resetQBtn.onclick = () => editor.reset();
        body.append(editor.el, consoleBox);
      }
      container.appendChild(card);
    });
  }
  return { highlightLuau, renderQuiz, escapeHtml };
})();
