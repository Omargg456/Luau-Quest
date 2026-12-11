'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-01'] = {
  id: 'rb-01', title: 'بوابة التحدي #1 — أساسيات البيانات والمتغيرات والمنطق',
  subtitle: 'حل المشروع البرونزي على الأقل لكسر البوابة. الفحص سلوكي بالكامل — اكتب بأسلوبك الخاص!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 100, fileName: 'PlayerProfile.lua', title: 'بطاقة بيانات اللاعب (Player Profile)',
      story: 'في بداية أي لعبة روبلوكس، نهيّئ بيانات اللاعب الأساسية ونتحقق من أنواعها في الـ Output.',
      requirements: ['عرّف 3 متغيرات (يفضّل باستخدام local) لتمثيل: اسم اللاعب (String)، صحته أو مستواه (Number)، وهل هو حي (Boolean).', 'اطبع القيم الثلاث باستخدام print() بأي أسماء متغيرات تحبها.'],
      hint: 'local playerName = "Ahmad" ثم print(playerName) وكرر للرقم والـ Boolean.',
      starterCode: `-- أنشئ بيانات اللاعب واطبعها\nlocal playerName = ""\n`,
      referenceSolution: `local playerName = "Ahmad"\nlocal health = 100\nlocal isAlive = true\nprint(playerName)\nprint(health)\nprint(isAlive)`,
      evaluate: (res, code) => {
        const flat = res.printEvents.flat();
        const hasStr = flat.some(p => p.type === 'string' && String(p.value).trim().length > 0);
        const hasNum = flat.some(p => p.type === 'number');
        const hasBool = flat.some(p => p.type === 'boolean');
        const builtins = new Set(['game','workspace','script','require','print','warn','tostring','tonumber','type','typeof','assert','pcall','pairs','ipairs','table','math','string','task','wait','Instance','BrickColor','Color3','Vector3','UDim2']);
        const customVars = Object.keys(res.locals).length + Object.keys(res.globals).filter(k => !builtins.has(k)).length;
        const tests = [
          { name: 'طباعة نص غير فارغ (String)', pass: hasStr, detail: hasStr ? 'OK' : 'لم يُطبع نص' },
          { name: 'طباعة رقم (Number)', pass: hasNum, detail: hasNum ? 'OK' : 'لم يُطبع رقم' },
          { name: 'طباعة قيمة منطقية (Boolean)', pass: hasBool, detail: hasBool ? 'OK' : 'لم يُطبع Boolean' },
          { name: 'تخزين البيانات في 3 متغيرات على الأقل', pass: customVars >= 3, detail: `Variables: ${customVars}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام local (أفضل ممارسة)', ok: /\blocal\b/.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 150, fileName: 'WeaponShop.lua', title: 'حاسبة متجر الأسلحة + تحديث Part',
      story: 'نظام متجر يحسب السعر بعد الخصم ويعدّل شفافية القطعة في Workspace.',
      requirements: ['اكتب دالة calculateFinalPrice(price, discountPercent) ترجع السعر بعد الخصم بأي معادلة صحيحة.', 'عدّل خاصية workspace.Part.Transparency لتصبح 0.5.'],
      hint: 'return price - (price * discountPercent / 100) ثم workspace.Part.Transparency = 0.5',
      starterCode: `function calculateFinalPrice(price, discountPercent)\n  return price\nend\n\nworkspace.Part.Transparency = 0\nprint(calculateFinalPrice(100, 20))`,
      referenceSolution: `function calculateFinalPrice(price, discountPercent)\n  return price * (1 - discountPercent / 100)\nend\nworkspace.Part.Transparency = 0.5`,
      evaluate: (res, code) => {
        const fn = res.locals.calculateFinalPrice || res.globals.calculateFinalPrice; const tests = [];
        if (typeof fn !== 'function') tests.push({ name: 'وجود الدالة calculateFinalPrice', pass: false, detail: 'غير موجودة' });
        else [[100,20,80],[250,10,225],[500,0,500],[400,50,200]].forEach(([p,d,ex]) => { const act = fn(p, d); tests.push({ name: `سعر ${p} بخصم ${d}%`, pass: typeof act === 'number' && Math.abs(act - ex) < 0.001, detail: `Expected ${ex} | Got ${act}` }); });
        const tOk = Math.abs((res.workspace.Part.Transparency || 0) - 0.5) < 0.001;
        tests.push({ name: 'workspace.Part.Transparency == 0.5', pass: tOk, detail: `Transparency = ${res.workspace.Part.Transparency}` });
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام local', ok: /\blocal\b/.test(code) }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب)', xp: 250, fileName: 'CombatEngine.lua', title: 'محرك حساب الضرر الحرج والدروع (Combat Crit System)',
      story: 'احسب الضرر مع مضاعفة الضربة الحرجة وخصم الدرع بدون السماح أبداً بضرر سالب.',
      requirements: ['اكتب دالة calculateDamage(baseDamage, armor, isCrit).', 'إذا كان isCrit يساوي true يضاعف الضرر الأساسي (×2).', 'اطرح armor، وإذا كانت النتيجة أقل من 0 أرجع 0.'],
      hint: 'استخدم if isCrit then ... end ثم if finalDamage < 0 then return 0 end أو math.max(0, ...).',
      starterCode: `function calculateDamage(baseDamage, armor, isCrit)\n  return 0\nend\n\nprint(calculateDamage(50, 10, true))`,
      referenceSolution: `function calculateDamage(baseDamage, armor, isCrit)\n  local dmg = isCrit and (baseDamage * 2) or baseDamage\n  return math.max(0, dmg - armor)\nend`,
      evaluate: (res, code) => {
        const fn = res.locals.calculateDamage || res.globals.calculateDamage; const tests = [];
        if (typeof fn !== 'function') tests.push({ name: 'وجود calculateDamage', pass: false, detail: 'غير موجودة' });
        else [[50,10,false,40],[50,10,true,90],[30,50,false,0],[25,0,true,50],[20,45,true,0]].forEach(([b,a,c,ex]) => { const act = fn(b, a, c); tests.push({ name: `ضرر ${b} / درع ${a} / Crit=${c}`, pass: typeof act === 'number' && Math.abs(act - ex) < 0.001, detail: `Expected ${ex} | Got ${act}` }); });
        return { passed: tests.length > 0 && tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام local', ok: /\blocal\b/.test(code) }] };
      }
    }
  ]
};
