'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 6A. UI: IN-APP DIALOGS (v6.0) ==================== */
window.LuauQuest.Dialogs = (function () {
  const { escapeHtml } = window.LuauQuest.Security;

  function openModal(opts) {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.className = 'modal lq-dialog-overlay';
      const isPrompt = opts.mode === 'prompt';
      const isAlert = opts.mode === 'alert';
      const confirmCls = opts.danger ? 'btn-danger' : 'btn-primary';

      overlay.innerHTML = `
        <div class="modal-card lq-dialog-card" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3>${escapeHtml(opts.title || 'تأكيد')}</h3>
            <button type="button" class="icon-btn lq-dlg-x" aria-label="إغلاق">✕</button>
          </div>
          <div class="modal-body">
            ${opts.message ? `<p class="muted" style="margin-bottom:12px">${escapeHtml(opts.message)}</p>` : ''}
            ${isPrompt ? `<input type="text" class="input lq-dlg-input" value="${escapeHtml(opts.defaultValue || '')}" placeholder="${escapeHtml(opts.placeholder || '')}" autocomplete="off" dir="ltr" />` : ''}
            <div class="btn-row" style="justify-content:flex-end;margin-top:16px">
              ${!isAlert ? `<button type="button" class="btn btn-outline lq-dlg-cancel">${escapeHtml(opts.cancelText || 'إلغاء')}</button>` : ''}
              <button type="button" class="btn ${confirmCls} lq-dlg-ok">${escapeHtml(opts.okText || (isAlert ? 'حسناً' : 'تأكيد'))}</button>
            </div>
          </div>
        </div>
      `;

      const inp = overlay.querySelector('.lq-dlg-input');
      const okBtn = overlay.querySelector('.lq-dlg-ok');
      const cancelBtn = overlay.querySelector('.lq-dlg-cancel');
      const closeX = overlay.querySelector('.lq-dlg-x');

      function finish(val) {
        document.removeEventListener('keydown', onKey);
        overlay.remove();
        resolve(val);
      }

      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); finish(isPrompt ? null : false); }
        else if (e.key === 'Enter' && (!isPrompt || document.activeElement === inp)) {
          e.preventDefault();
          finish(isPrompt ? inp.value : true);
        }
      }

      okBtn.onclick = () => finish(isPrompt ? inp.value : true);
      if (cancelBtn) cancelBtn.onclick = () => finish(isPrompt ? null : false);
      closeX.onclick = () => finish(isPrompt ? null : false);
      overlay.onclick = (e) => { if (e.target === overlay) finish(isPrompt ? null : false); };
      document.addEventListener('keydown', onKey);
      document.body.appendChild(overlay);
      if (inp) { inp.focus(); inp.select(); } else okBtn.focus();
    });
  }

  return {
    prompt: (title, message, defaultValue = '') => openModal({ mode: 'prompt', title, message, defaultValue, okText: 'حفظ' }),
    confirm: (title, message, danger = false) => openModal({ mode: 'confirm', title, message, danger, okText: danger ? 'نعم، متأكد' : 'تأكيد' }),
    alert: (title, message) => openModal({ mode: 'alert', title, message, okText: 'حسناً' })
  };
})();
