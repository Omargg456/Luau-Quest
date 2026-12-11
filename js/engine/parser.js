'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 3. ENGINE: PARSER ==================== */
window.LuauQuest.Engine.Parser = (function () {
  function parse(tokens) {
    let pos = 0, depth = 0;
    const MAX_DEPTH = 60;
    const peek = (off = 0) => tokens[pos + off] || tokens[tokens.length - 1];
    const next = () => tokens[pos++];
    const match = (type, val) => { const t = peek(); if (t.type === type && (val === undefined || t.value === val)) { pos++; return t; } return null; };
    const expect = (type, val, msg) => { const t = match(type, val); if (!t) throw new Error(`Line ${peek().line}: ${msg || `متوقع '${val || type}' لكن ظهر '${peek().value}'`}`); return t; };

    function enterDepth() { if (++depth > MAX_DEPTH) throw new Error('تداخل الكود عميق جداً (Recursion/Nesting limit).'); }
    function leaveDepth() { depth--; }

    function parseBlock(stopKws) {
      enterDepth();
      const body = [];
      while (peek().type !== 'eof') {
        if (peek().type === 'kw' && stopKws.includes(peek().value)) break;
        if (match('op', ';')) continue;
        body.push(parseStmt());
      }
      leaveDepth();
      return body;
    }

    function parseStmt() {
      const t = peek();
      if (match('kw', 'local')) {
        if (match('kw', 'function')) {
          const name = expect('id', undefined, 'يجب كتابة اسم الدالة بعد function').value;
          return { type: 'LocalFunc', name, fn: parseFuncBody(false), line: t.line };
        }
        const names = [expect('id', undefined, 'متوقع اسم متغير بعد local').value];
        while (match('op', ',')) names.push(expect('id').value);
        let values = [];
        if (match('op', '=')) { values.push(parseExpr()); while (match('op', ',')) values.push(parseExpr()); }
        return { type: 'LocalDecl', names, values, line: t.line };
      }
      if (match('kw', 'function')) {
        let target = { type: 'Var', name: expect('id').value, line: t.line }; let isMethod = false;
        while (match('op', '.')) target = { type: 'Member', obj: target, prop: expect('id').value };
        if (match('op', ':')) { target = { type: 'Member', obj: target, prop: expect('id').value }; isMethod = true; }
        return { type: 'FuncAssign', target, fn: parseFuncBody(isMethod), line: t.line };
      }
      if (match('kw', 'if')) {
        const branches = []; const cond = parseExpr();
        expect('kw', 'then', "ناقص كلمة 'then' بعد شرط if");
        branches.push({ cond, body: parseBlock(['elseif','else','end']) });
        while (match('kw', 'elseif')) {
          const c = parseExpr(); expect('kw', 'then', "ناقص كلمة 'then' بعد elseif");
          branches.push({ cond: c, body: parseBlock(['elseif','else','end']) });
        }
        let elseBody = null;
        if (match('kw', 'else')) elseBody = parseBlock(['end']);
        expect('kw', 'end', "ناقص كلمة 'end' لإغلاق جملة if");
        return { type: 'If', branches, elseBody, line: t.line };
      }
      if (match('kw', 'while')) {
        const cond = parseExpr(); expect('kw', 'do', "ناقص 'do' بعد while");
        const body = parseBlock(['end']); expect('kw', 'end', "ناقص 'end' لإغلاق while");
        return { type: 'While', cond, body, line: t.line };
      }
      if (match('kw', 'for')) {
        const firstVar = expect('id').value;
        if (match('op', '=')) {
          const start = parseExpr(); expect('op', ','); const stop = parseExpr();
          const step = match('op', ',') ? parseExpr() : null;
          expect('kw', 'do', "ناقص 'do' في حلقة for"); const body = parseBlock(['end']); expect('kw', 'end', "ناقص 'end'");
          return { type: 'ForNum', varName: firstVar, start, stop, step, body, line: t.line };
        }
        const vars = [firstVar]; while (match('op', ',')) vars.push(expect('id').value);
        expect('kw', 'in', "متوقع '=' أو 'in'"); const iterExpr = parseExpr();
        expect('kw', 'do', "ناقص 'do'"); const body = parseBlock(['end']); expect('kw', 'end', "ناقص 'end'");
        return { type: 'ForIn', vars, iterExpr, body, line: t.line };
      }
      if (match('kw', 'return')) {
        const isEnd = peek().type === 'eof' || (peek().type === 'kw' && ['end','else','elseif'].includes(peek().value));
        const values = [];
        if (!isEnd) { values.push(parseExpr()); while (match('op', ',')) values.push(parseExpr()); }
        return { type: 'Return', values, line: t.line };
      }
      if (match('kw', 'break')) return { type: 'Break', line: t.line };
      const expr = parsePostfix();
      if (['=','+=','-=','*=','/=','..='].includes(peek().value) && peek().type === 'op') {
        const op = next().value; return { type: 'Assign', target: expr, op, rhs: parseExpr(), line: t.line };
      }
      if (expr.type === 'Call' || expr.type === 'MethodCall') return { type: 'ExprStmt', expr, line: t.line };
      throw new Error(`Line ${t.line}: جملة غير مكتملة أو غير صالحة بالقرب من '${t.value}'.`);
    }

    function parseFuncBody(includeSelf) {
      expect('op', '('); const params = includeSelf ? ['self'] : [];
      if (!match('op', ')')) {
        if (match('op', '...')) params.push('...');
        else { params.push(expect('id').value); while (match('op', ',')) { if (match('op', '...')) { params.push('...'); break; } params.push(expect('id').value); } }
        expect('op', ')');
      }
      const body = parseBlock(['end']); expect('kw', 'end', "ناقص 'end' لإغلاق الدالة");
      return { type: 'FuncExpr', params, body };
    }

    const parseExpr = () => parseOr();
    function parseOr() { let l = parseAnd(); while (match('kw', 'or')) l = { type: 'Binary', op: 'or', left: l, right: parseAnd() }; return l; }
    function parseAnd() { let l = parseCmp(); while (match('kw', 'and')) l = { type: 'Binary', op: 'and', left: l, right: parseCmp() }; return l; }
    function parseCmp() { let l = parseConcat(); while (peek().type === 'op' && ['==','~=','<','>','<=','>='].includes(peek().value)) l = { type: 'Binary', op: next().value, left: l, right: parseConcat() }; return l; }
    function parseConcat() { let l = parseAdd(); while (match('op', '..')) l = { type: 'Binary', op: '..', left: l, right: parseAdd() }; return l; }
    function parseAdd() { let l = parseMul(); while (peek().type === 'op' && ['+','-'].includes(peek().value)) l = { type: 'Binary', op: next().value, left: l, right: parseMul() }; return l; }
    function parseMul() { let l = parseUnary(); while (peek().type === 'op' && ['*','/','%','^'].includes(peek().value)) l = { type: 'Binary', op: next().value, left: l, right: parseUnary() }; return l; }
    function parseUnary() {
      if (match('kw', 'not')) return { type: 'Unary', op: 'not', arg: parseUnary() };
      if (match('op', '-')) return { type: 'Unary', op: '-', arg: parseUnary() };
      if (match('op', '#')) return { type: 'Unary', op: '#', arg: parseUnary() };
      return parsePostfix();
    }
    function parsePostfix() {
      let expr = parsePrimary();
      while (true) {
        if (match('op', '.')) expr = { type: 'Member', obj: expr, prop: expect('id').value };
        else if (match('op', '[')) { const idx = parseExpr(); expect('op', ']'); expr = { type: 'Index', obj: expr, idx }; }
        else if (match('op', ':')) { const method = expect('id').value; expr = { type: 'MethodCall', obj: expr, method, args: parseArgList() }; }
        else if (peek().type === 'op' && peek().value === '(') expr = { type: 'Call', callee: expr, args: parseArgList() };
        else break;
      }
      return expr;
    }
    function parseArgList() {
      expect('op', '('); const args = [];
      if (!match('op', ')')) { args.push(parseExpr()); while (match('op', ',')) args.push(parseExpr()); expect('op', ')'); }
      return args;
    }
    function parsePrimary() {
      const t = peek();
      if (match('number')) return { type: 'Literal', kind: 'number', value: t.value, raw: t.raw };
      if (match('string')) return { type: 'Literal', kind: 'string', value: t.value, quote: t.quote };
      if (match('kw', 'true')) return { type: 'Literal', kind: 'boolean', value: true };
      if (match('kw', 'false')) return { type: 'Literal', kind: 'boolean', value: false };
      if (match('kw', 'nil')) return { type: 'Literal', kind: 'nil', value: null };
      if (match('kw', 'function')) return parseFuncBody(false);
      if (match('id')) return { type: 'Var', name: t.value, line: t.line };
      if (match('op', '(')) { enterDepth(); const e = parseExpr(); expect('op', ')'); leaveDepth(); return e; }
      if (match('op', '{')) {
        enterDepth();
        const entries = []; let arrIdx = 1;
        while (!match('op', '}')) {
          if (match('op', '[')) { const kExpr = parseExpr(); expect('op', ']'); expect('op', '='); entries.push({ keyExpr: kExpr, val: parseExpr() }); }
          else if (peek().type === 'id' && peek(1).type === 'op' && peek(1).value === '=') { const k = next().value; next(); entries.push({ key: k, val: parseExpr() }); }
          else entries.push({ key: arrIdx++, val: parseExpr() });
          match('op', ',') || match('op', ';');
        }
        leaveDepth();
        return { type: 'Table', entries };
      }
      throw new Error(`Line ${t.line}: تعبير غير متوقع بالقرب من '${t.value}'.`);
    }
    return parseBlock([]);
  }
  return { parse };
})();
