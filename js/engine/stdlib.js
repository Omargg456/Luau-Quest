'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Engine = window.LuauQuest.Engine || {};

/* ==================== 3C. ENGINE: LUAU STDLIB (v5.0) ==================== */
window.LuauQuest.Engine.StdLib = (function () {
  const { createSafeMap, assertSafeKey } = window.LuauQuest.Security;
  const { multi, unwrapFirst } = window.LuauQuest.Engine.Types;

  // Convert common Lua patterns (%d, %a, %w, %s, %u, %l, %p, %., etc.) to JS RegExp safely
  function luaPatternToRegex(pat, flags = '') {
    let out = '';
    const s = String(pat);
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '%' && i + 1 < s.length) {
        const n = s[++i];
        const map = {
          d: '[0-9]', D: '[^0-9]', a: '[A-Za-z]', A: '[^A-Za-z]',
          w: '[A-Za-z0-9]', W: '[^A-Za-z0-9]', s: '\\s', S: '\\S',
          l: '[a-z]', L: '[^a-z]', u: '[A-Z]', U: '[^A-Z]', p: '[^\\w\\s]'
        };
        out += map[n] || ('\\' + n);
      } else if (ch === '-') {
        out += '*?';
      } else {
        out += ch;
      }
    }
    return new RegExp(out, flags);
  }

  function luaFormat(fmt, ...args) {
    let idx = 0;
    return String(fmt).replace(/%([+\-# 0]*)(\d*)(?:\.(\d+))?([sdifqQxX%])/g, (_, flags, width, prec, spec) => {
      if (spec === '%') return '%';
      const val = args[idx++];
      let str = '';
      if (spec === 's') str = val == null ? 'nil' : String(val);
      else if (spec === 'q') str = JSON.stringify(String(val ?? ''));
      else if (spec === 'd' || spec === 'i') str = String(Math.trunc(Number(val) || 0));
      else if (spec === 'f') str = (Number(val) || 0).toFixed(prec !== undefined ? Number(prec) : 6);
      else if (spec === 'x') str = (Math.trunc(Number(val) || 0) >>> 0).toString(16);
      else if (spec === 'X') str = (Math.trunc(Number(val) || 0) >>> 0).toString(16).toUpperCase();
      const w = Number(width) || 0;
      if (w > str.length) {
        const pad = flags.includes('0') ? '0' : ' ';
        str = flags.includes('-') ? str.padEnd(w, ' ') : str.padStart(w, pad);
      }
      return str;
    });
  }

  function arrayLen(t) {
    if (!t || typeof t !== 'object') return 0;
    let n = 0;
    while (t[n + 1] !== undefined) n++;
    return n;
  }

  function build(ctx) {
    const { metatables, runSync, activeCoroutines } = ctx;

    const stringLib = Object.assign(createSafeMap(), {
      upper: (s) => String(s).toUpperCase(),
      lower: (s) => String(s).toLowerCase(),
      len: (s) => String(s).length,
      reverse: (s) => String(s).split('').reverse().join(''),
      rep: (s, n, sep = '') => {
        const count = Math.max(0, Math.min(5000, Math.floor(Number(n) || 0)));
        if (count === 0) return '';
        const out = Array(count).fill(String(s)).join(String(sep));
        if (out.length > 50000) throw new Error('تجاوز string.rep الحد المسموح للطول.');
        return out;
      },
      sub: (s, i, j) => {
        const str = String(s), L = str.length;
        let start = Number(i) || 1;
        let end = j === undefined || j === null ? L : Number(j);
        if (start < 0) start = L + start + 1;
        if (end < 0) end = L + end + 1;
        start = Math.max(1, start); end = Math.min(L, end);
        return start > end ? '' : str.slice(start - 1, end);
      },
      find: (s, pat, init = 1, plain = false) => {
        const str = String(s), start = Math.max(0, (Number(init) || 1) - 1);
        const slice = str.slice(start);
        if (plain) {
          const idx = slice.indexOf(String(pat));
          return idx >= 0 ? multi(start + idx + 1, start + idx + String(pat).length) : null;
        }
        try {
          const m = slice.match(luaPatternToRegex(pat));
          if (!m) return null;
          return multi(start + m.index + 1, start + m.index + m[0].length, ...m.slice(1));
        } catch {
          const idx = slice.indexOf(String(pat));
          return idx >= 0 ? multi(start + idx + 1, start + idx + String(pat).length) : null;
        }
      },
      gmatch: (s, pat) => {
        const str = String(s);
        const re = luaPatternToRegex(pat, 'g');
        const matches = [];
        let m;
        while ((m = re.exec(str)) !== null) {
          if (m[0] === '') { re.lastIndex++; continue; }
          matches.push(m.length > 1 ? (m.length === 2 ? m[1] : multi(...m.slice(1))) : m[0]);
        }
        let idx = 0;
        return () => (idx < matches.length ? matches[idx++] : null);
      },
      match: (s, pat, init = 1) => {
        const slice = String(s).slice(Math.max(0, (Number(init) || 1) - 1));
        const m = slice.match(luaPatternToRegex(pat));
        if (!m) return null;
        return m.length > 1 ? (m.length === 2 ? m[1] : multi(...m.slice(1))) : m[0];
      },
      gsub: (s, pat, repl, maxN) => {
        const str = String(s);
        let count = 0;
        const limit = maxN === undefined ? Infinity : Number(maxN);
        const re = luaPatternToRegex(pat, 'g');
        const out = str.replace(re, (...args) => {
          if (count >= limit) return args[0];
          count++;
          if (typeof repl === 'function') {
            const res = repl(args[0]);
            return res == null ? args[0] : String(res);
          }
          return String(repl);
        });
        return multi(out, count);
      },
      split: (s, sep = ',') => {
        const parts = String(s).split(String(sep));
        const tbl = createSafeMap();
        parts.forEach((p, idx) => { tbl[idx + 1] = p; });
        return tbl;
      },
      format: luaFormat,
      byte: (s, i = 1) => String(s).charCodeAt((Number(i) || 1) - 1) || null,
      char: (...codes) => codes.map(c => String.fromCharCode(Number(c) || 0)).join('')
    });

    const tableLib = Object.assign(createSafeMap(), {
      insert: (t, p, v) => {
        const len = arrayLen(t);
        if (v === undefined) { t[len + 1] = p; return; }
        for (let i = len; i >= p; i--) t[i + 1] = t[i];
        t[p] = v;
      },
      remove: (t, pos) => {
        const len = arrayLen(t);
        if (len === 0) return null;
        const idx = pos === undefined ? len : Number(pos);
        const val = t[idx];
        for (let i = idx; i < len; i++) t[i] = t[i + 1];
        delete t[len];
        return val;
      },
      find: (t, val, init = 1) => {
        const len = arrayLen(t);
        for (let i = Math.max(1, Number(init) || 1); i <= len; i++) if (t[i] === val) return i;
        return null;
      },
      concat: (t, sep = '', i = 1, j) => {
        const len = arrayLen(t), end = j === undefined ? len : Number(j), arr = [];
        for (let k = Number(i) || 1; k <= end; k++) arr.push(String(t[k] ?? ''));
        return arr.join(String(sep));
      },
      clone: (t) => {
        const c = createSafeMap();
        if (t && typeof t === 'object') Object.keys(t).forEach(k => { c[k] = t[k]; });
        return c;
      },
      clear: (t) => { if (t && typeof t === 'object') Object.keys(t).forEach(k => delete t[k]); },
      create: (count, val) => {
        const c = createSafeMap(), n = Math.min(5000, Math.max(0, Number(count) || 0));
        if (val !== undefined) for (let i = 1; i <= n; i++) c[i] = val;
        return c;
      },
      sort: (t, cmp) => {
        const len = arrayLen(t), arr = [];
        for (let i = 1; i <= len; i++) arr.push(t[i]);
        arr.sort((a, b) => cmp ? (cmp(a, b) ? -1 : cmp(b, a) ? 1 : 0) : (a < b ? -1 : a > b ? 1 : 0));
        for (let i = 1; i <= len; i++) t[i] = arr[i - 1];
      },
      unpack: (t, i = 1, j) => {
        const len = arrayLen(t), end = j === undefined ? len : Number(j), arr = [];
        for (let k = Number(i) || 1; k <= end; k++) arr.push(t[k]);
        return multi(...arr);
      },
      pack: (...args) => {
        const t = createSafeMap();
        args.forEach((v, idx) => { t[idx + 1] = v; });
        t.n = args.length;
        return t;
      },
      maxn: (t) => {
        let m = 0;
        if (t && typeof t === 'object') Object.keys(t).forEach(k => { const n = Number(k); if (Number.isInteger(n) && n > m) m = n; });
        return m;
      }
    });

    const mathLib = Object.assign(createSafeMap(), {
      pi: Math.PI, huge: Infinity,
      floor: Math.floor, ceil: Math.ceil, abs: Math.abs, max: Math.max, min: Math.min,
      round: Math.round, sqrt: Math.sqrt, pow: Math.pow, exp: Math.exp, log: Math.log, log10: Math.log10,
      sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2,
      rad: (d) => d * Math.PI / 180, deg: (r) => r * 180 / Math.PI,
      sign: (x) => x > 0 ? 1 : x < 0 ? -1 : 0,
      fmod: (a, b) => a % b,
      modf: (x) => { const i = Math.trunc(x); return multi(i, x - i); },
      lerp: (a, b, t) => a + (b - a) * t,
      clamp: (x, lo, hi) => Math.max(lo, Math.min(hi, x)),
      random: (a, b) => {
        if (a === undefined) return Math.random();
        if (b === undefined) {
          if (a < 1) throw new Error("invalid argument #1 to 'random' (interval is empty)");
          return Math.floor(Math.random() * a) + 1;
        }
        if (a > b) throw new Error("invalid argument #2 to 'random' (interval is empty)");
        return Math.floor(Math.random() * (b - a + 1)) + a;
      },
      randomseed: () => {}
    });

    const coroutineLib = Object.assign(createSafeMap(), {
      create: (fn) => {
        if (typeof fn !== 'function') throw new Error('coroutine.create يتطلب دالة (function).');
        return { _isCoroutine: true, _fn: fn, _gen: null, _status: 'suspended' };
      },
      status: (co) => (co && co._isCoroutine ? co._status : 'dead'),
      close: (co) => {
        if (!co || !co._isCoroutine) return multi(false, 'expected thread');
        co._status = 'dead';
        co._gen = null;
        return multi(true);
      },
      running: () => activeCoroutines[activeCoroutines.length - 1] || null,
      isyieldable: () => activeCoroutines.length > 0,
      yield: (...vals) => {
        if (activeCoroutines.length === 0) throw new Error('لا يمكن استدعاء coroutine.yield() خارج coroutine!');
        return { _coYield: true, values: vals };
      },
      resume: (co, ...args) => {
        if (!co || !co._isCoroutine) return multi(false, 'expected thread');
        if (co._status === 'dead') return multi(false, 'cannot resume dead coroutine');
        if (co._status === 'running') return multi(false, 'cannot resume running coroutine');
        co._status = 'running';
        activeCoroutines.push(co);
        try {
          let step;
          if (!co._gen) {
            if (typeof co._fn._gen === 'function') {
              co._gen = co._fn._gen(...args);
              step = co._gen.next();
            } else {
              const res = co._fn(...args);
              co._status = 'dead';
              return res && res._multi ? multi(true, ...res.values) : multi(true, res ?? null);
            }
          } else {
            step = co._gen.next(args);
          }
          if (step.done) {
            co._status = 'dead';
            const v = step.value;
            return v && v._multi ? multi(true, ...v.values) : multi(true, v ?? null);
          }
          if (step.value && step.value._coYield) {
            co._status = 'suspended';
            return multi(true, ...step.value.values);
          }
          co._status = 'dead';
          return multi(true, step.value ?? null);
        } catch (err) {
          co._status = 'dead';
          return multi(false, err.message);
        } finally {
          activeCoroutines.pop();
        }
      },
      wrap: (fn) => {
        const co = coroutineLib.create(fn);
        return (...args) => {
          const res = coroutineLib.resume(co, ...args).values;
          if (!res[0]) throw new Error(res[1]);
          return res.length <= 2 ? (res[1] ?? null) : multi(...res.slice(1));
        };
      }
    });

    const osLib = Object.assign(createSafeMap(), {
      clock: () => Number((performance.now() / 1000).toFixed(4)),
      time: () => Math.floor(Date.now() / 1000)
    });

    const globals = {
      string: stringLib,
      table: tableLib,
      math: mathLib,
      coroutine: coroutineLib,
      os: osLib,
      tick: () => Date.now() / 1000,
      unpack: tableLib.unpack,
      error: (msg) => { throw new Error(String(msg ?? 'Error')); },
      setmetatable: (tbl, mt) => {
        if (!tbl || typeof tbl !== 'object') throw new Error('setmetatable يتطلب table.');
        if (mt === null || mt === undefined) metatables.delete(tbl);
        else metatables.set(tbl, mt);
        return tbl;
      },
      getmetatable: (tbl) => (tbl && typeof tbl === 'object' ? (metatables.get(tbl) || null) : null),
      rawget: (tbl, k) => { assertSafeKey(k); return tbl && typeof tbl === 'object' && Object.prototype.hasOwnProperty.call(tbl, k) ? tbl[k] : null; },
      rawset: (tbl, k, v) => { assertSafeKey(k); if (tbl && typeof tbl === 'object') tbl[k] = v; return tbl; },
      rawequal: (a, b) => a === b,
      select: (idx, ...args) => idx === '#' ? args.length : multi(...args.slice(Math.max(0, (Number(idx) || 1) - 1))),
      next: (tbl, k) => {
        if (!tbl || typeof tbl !== 'object') return null;
        const keys = Object.keys(tbl);
        if (k === null || k === undefined) return keys.length ? multi(keys[0], tbl[keys[0]]) : null;
        const pos = keys.indexOf(String(k));
        return pos >= 0 && pos + 1 < keys.length ? multi(keys[pos + 1], tbl[keys[pos + 1]]) : null;
      }
    };

    return globals;
  }

  return { build, luaFormat };
})();
