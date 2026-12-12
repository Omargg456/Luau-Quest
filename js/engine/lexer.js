'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 2. ENGINE: LEXER (v6.0) ==================== */
window.LuauQuest.Engine = window.LuauQuest.Engine || {};
window.LuauQuest.Engine.Lexer = (function () {
  const KEYWORDS = new Set([
    'local', 'function', 'end', 'if', 'then', 'elseif', 'else',
    'return', 'for', 'in', 'while', 'do', 'repeat', 'until',
    'and', 'or', 'not', 'true', 'false', 'nil', 'break'
  ]);
  const MAX_CODE_LEN = 40000;

  function tokenize(src) {
    if (typeof src !== 'string') src = '';
    if (src.length > MAX_CODE_LEN) throw new Error('حجم الكود تجاوز الحد المسموح (40,000 حرف).');
    const tokens = [];
    let i = 0, line = 1;
    const len = src.length;

    while (i < len) {
      const ch = src[i];
      if (ch === '\n') { line++; i++; continue; }
      if (/\s/.test(ch)) { i++; continue; }

      // Multi-line comment --[[ ... ]]
      if (src.slice(i, i + 4) === '--[[') {
        i += 4;
        while (i < len && src.slice(i, i + 2) !== ']]') { if (src[i] === '\n') line++; i++; }
        i += 2;
        continue;
      }
      // Single-line comment -- ...
      if (ch === '-' && src[i + 1] === '-') {
        while (i < len && src[i] !== '\n') i++;
        continue;
      }

      // Multi-line string [[ ... ]]
      if (ch === '[' && src[i + 1] === '[') {
        const startLine = line;
        i += 2;
        if (src[i] === '\n') { line++; i++; }
        let val = '', closed = false;
        while (i < len) {
          if (src[i] === ']' && src[i + 1] === ']') { closed = true; i += 2; break; }
          if (src[i] === '\n') line++;
          val += src[i++];
        }
        if (!closed) throw new Error(`Line ${startLine}: النص متعدد الأسطر [[ غير مغلق.`);
        tokens.push({ type: 'string', value: val, quote: '[[', line: startLine });
        continue;
      }

      // Luau interpolated string: `Hello {name}!`
      if (ch === '`') {
        const startLine = line;
        i++;
        const parts = [];
        let buf = '', closed = false;
        while (i < len) {
          if (src[i] === '\n') { line++; buf += '\n'; i++; continue; }
          if (src[i] === '\\' && i + 1 < len) {
            const n = src[i + 1];
            buf += n === 'n' ? '\n' : n === 't' ? '\t' : n === 'r' ? '\r' : n;
            i += 2; continue;
          }
          if (src[i] === '`') {
            if (buf.length > 0 || parts.length === 0) parts.push({ kind: 'text', value: buf });
            closed = true; i++; break;
          }
          if (src[i] === '{') {
            if (buf.length > 0) { parts.push({ kind: 'text', value: buf }); buf = ''; }
            i++;
            let depth = 1, exprSrc = '';
            while (i < len && depth > 0) {
              const ec = src[i];
              if (ec === '"' || ec === "'") {
                const q = ec; exprSrc += src[i++];
                while (i < len && src[i] !== q) {
                  if (src[i] === '\\' && i + 1 < len) { exprSrc += src[i] + src[i + 1]; i += 2; continue; }
                  exprSrc += src[i++];
                }
                if (i < len) exprSrc += src[i++];
                continue;
              }
              if (ec === '{') depth++;
              else if (ec === '}') { depth--; if (depth === 0) { i++; break; } }
              if (ec === '\n') line++;
              exprSrc += src[i++];
            }
            if (depth !== 0) throw new Error(`Line ${startLine}: قوس { داخل النص المُدمج غير مغلق.`);
            parts.push({ kind: 'expr', code: exprSrc, line });
            continue;
          }
          buf += src[i++];
        }
        if (!closed) throw new Error(`Line ${startLine}: النص المُدمج (\`...\`) غير مغلق.`);
        tokens.push({ type: 'interp', parts, line: startLine });
        continue;
      }

      // Single/Double quoted strings
      if (ch === '"' || ch === "'") {
        const quote = ch, startLine = line;
        i++;
        let val = '', closed = false;
        while (i < len) {
          if (src[i] === '\n') break;
          if (src[i] === '\\' && i + 1 < len) {
            const n = src[i + 1];
            val += n === 'n' ? '\n' : n === 't' ? '\t' : n === 'r' ? '\r' : n;
            i += 2; continue;
          }
          if (src[i] === quote) { closed = true; i++; break; }
          val += src[i++];
        }
        if (!closed) throw new Error(`Line ${startLine}: علامة التنصيص (${quote}) غير مغلقة أو غير متطابقة.`);
        tokens.push({ type: 'string', value: val, quote, line: startLine });
        continue;
      }

      // Numbers (decimal, hex 0x.., binary 0b.., scientific notation)
      if (/\d/.test(ch) || (ch === '.' && /\d/.test(src[i + 1] || ''))) {
        let raw = '';
        if (ch === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) {
          raw = src.slice(i, i + 2); i += 2;
          while (i < len && /[0-9a-fA-F_]/.test(src[i])) raw += src[i++];
          const num = parseInt(raw.replace(/_/g, ''), 16);
          if (Number.isNaN(num)) throw new Error(`Line ${line}: رقم ست عشري غير صالح (${raw}).`);
          tokens.push({ type: 'number', value: num, raw, line }); continue;
        }
        if (ch === '0' && (src[i + 1] === 'b' || src[i + 1] === 'B')) {
          raw = src.slice(i, i + 2); i += 2;
          while (i < len && /[01_]/.test(src[i])) raw += src[i++];
          const num = parseInt(raw.slice(2).replace(/_/g, ''), 2);
          if (Number.isNaN(num)) throw new Error(`Line ${line}: رقم ثنائي غير صالح (${raw}).`);
          tokens.push({ type: 'number', value: num, raw, line }); continue;
        }
        while (i < len && /[\d_.]/.test(src[i])) {
          if (src[i] === '.' && src[i + 1] === '.') break;
          raw += src[i++];
        }
        if ((src[i] === 'e' || src[i] === 'E') && /[+\-\d]/.test(src[i + 1] || '')) {
          raw += src[i++];
          if (src[i] === '+' || src[i] === '-') raw += src[i++];
          while (i < len && /\d/.test(src[i])) raw += src[i++];
        }
        const num = Number(raw.replace(/_/g, ''));
        if (Number.isNaN(num)) throw new Error(`Line ${line}: رقم غير صالح (${raw}).`);
        tokens.push({ type: 'number', value: num, raw, line });
        continue;
      }

      // Identifiers & Keywords
      if (/[A-Za-z_]/.test(ch)) {
        let id = '';
        while (i < len && /[A-Za-z0-9_]/.test(src[i])) id += src[i++];
        tokens.push({ type: KEYWORDS.has(id) ? 'kw' : 'id', value: id, line });
        continue;
      }

      const three = src.slice(i, i + 3);
      if (three === '..=' || three === '...' || three === '//=') {
        tokens.push({ type: 'op', value: three, line }); i += 3; continue;
      }
      const two = src.slice(i, i + 2);
      if (['==', '~=', '<=', '>=', '..', '//', '+=', '-=', '*=', '/=', '%=', '^=', '->'].includes(two)) {
        tokens.push({ type: 'op', value: two, line }); i += 2; continue;
      }
      if ('+-*/%^#()[]{},.:;=<>?|&'.includes(ch)) {
        tokens.push({ type: 'op', value: ch, line }); i++; continue;
      }
      throw new Error(`Line ${line}: رمز غير معروف (${ch}).`);
    }

    tokens.push({ type: 'eof', value: '', line });
    return tokens;
  }

  return { tokenize };
})();
