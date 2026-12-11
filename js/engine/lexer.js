'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 2. ENGINE: LEXER ==================== */
window.LuauQuest.Engine = window.LuauQuest.Engine || {};
window.LuauQuest.Engine.Lexer = (function () {
  const KEYWORDS = new Set(['local','function','end','if','then','elseif','else','return','for','in','while','do','repeat','until','and','or','not','true','false','nil','break']);
  const MAX_CODE_LEN = 30000;

  function tokenize(src) {
    if (typeof src !== 'string') src = '';
    if (src.length > MAX_CODE_LEN) throw new Error('حجم الكود تجاوز الحد المسموح (30,000 حرف).');
    const tokens = []; let i = 0, line = 1; const len = src.length;
    while (i < len) {
      const ch = src[i];
      if (ch === '\n') { line++; i++; continue; }
      if (/\s/.test(ch)) { i++; continue; }
      if (src.slice(i, i + 4) === '--[[') {
        i += 4;
        while (i < len && src.slice(i, i + 2) !== ']]') { if (src[i] === '\n') line++; i++; }
        i += 2; continue;
      }
      if (ch === '-' && src[i + 1] === '-') { while (i < len && src[i] !== '\n') i++; continue; }
      if (ch === '"' || ch === "'") {
        const quote = ch, startLine = line; i++; let val = '', closed = false;
        while (i < len) {
          if (src[i] === '\n') break;
          if (src[i] === '\\' && i + 1 < len) { const n = src[i + 1]; val += n === 'n' ? '\n' : n === 't' ? '\t' : n; i += 2; continue; }
          if (src[i] === quote) { closed = true; i++; break; }
          val += src[i++];
        }
        if (!closed) throw new Error(`Line ${startLine}: علامة التنصيص (${quote}) غير مغلقة أو غير متطابقة.`);
        tokens.push({ type: 'string', value: val, quote, line: startLine }); continue;
      }
      if (/\d/.test(ch) || (ch === '.' && /\d/.test(src[i + 1] || ''))) {
        let raw = '';
        while (i < len && /[\d_.]/.test(src[i])) { if (src[i] === '.' && src[i + 1] === '.') break; raw += src[i++]; }
        const num = Number(raw.replace(/_/g, ''));
        if (Number.isNaN(num)) throw new Error(`Line ${line}: رقم غير صالح (${raw}).`);
        tokens.push({ type: 'number', value: num, raw, line }); continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        let id = ''; while (i < len && /[A-Za-z0-9_]/.test(src[i])) id += src[i++];
        tokens.push({ type: KEYWORDS.has(id) ? 'kw' : 'id', value: id, line }); continue;
      }
      const three = src.slice(i, i + 3);
      if (three === '..=' || three === '...') { tokens.push({ type: 'op', value: three, line }); i += 3; continue; }
      const two = src.slice(i, i + 2);
      if (['==','~=','<=','>=','..','+=','-=','*=','/='].includes(two)) { tokens.push({ type: 'op', value: two, line }); i += 2; continue; }
      if ('+-*/%^#()[]{},.:;=<>'.includes(ch)) { tokens.push({ type: 'op', value: ch, line }); i++; continue; }
      throw new Error(`Line ${line}: رمز غير معروف (${ch}).`);
    }
    tokens.push({ type: 'eof', value: '', line }); return tokens;
  }
  return { tokenize };
})();
