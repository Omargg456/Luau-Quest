'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-beg-02'] = {
  id: 'rb-beg-02',
  title: 'بوابة التحدي #2 — الدوال والخصائص والمنطق الشرطي',
  subtitle: 'بعد الدروس #5–#10: اختبر مهاراتك في `Properties`, `Functions`, `return`, `if / elseif / else`, `Scoping`, و `Operators` (`and / or / not / >=`).',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 120, fileName: 'SmartPart.lua',
      title: 'منسّق القطع الذكي (`Properties` + `Function`)',
      story: 'ابنِ دالة قابلة لإعادة الاستخدام تعدّل خصائص `game.Workspace.Part` بلمسة واحدة.',
      requirements: [
        'عرّف دالة `stylePart(trans, mat)` تضبط `game.Workspace.Part.Transparency = trans` و `game.Workspace.Part.Material = mat` و `CastShadow = false`.',
        'استدعِ الدالة بالقيم `(0.5, "Neon")`.'
      ],
      hint: 'function stylePart(trans, mat) local p = game.Workspace.Part p.Transparency = trans p.Material = mat p.CastShadow = false end',
      starterCode: `function stylePart(trans, mat)\n  -- عدّل خصائص game.Workspace.Part هنا\nend\n\nstylePart(0.5, "Neon")`,
      referenceSolution: `function stylePart(trans, mat)\n  local p = game.Workspace.Part\n  p.Transparency = trans\n  p.Material = mat\n  p.CastShadow = false\nend\nstylePart(0.5, "Neon")`,
      evaluate: (res, code) => {
        const p = res.workspace.Part;
        const fn = res.locals.stylePart || res.globals.stylePart;
        const tOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.5) < 0.001;
        const mOk = p.Material === 'Neon';
        const sOk = p.CastShadow === false;
        const tests = [
          { name: 'تعريف الدالة `stylePart`', pass: typeof fn === 'function', detail: typeof fn === 'function' ? 'OK' : 'غير موجودة' },
          { name: '`Transparency == 0.5` و `Material == "Neon"`', pass: tOk && mOk, detail: `T=${p.Transparency}, M=${p.Material}` },
          { name: '`CastShadow == false`', pass: sOk, detail: `CastShadow=${p.CastShadow}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `local`', ok: /\blocal\b/.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 170, fileName: 'WeaponShop.lua',
      title: 'حاسبة متجر الأسلحة (`Parameters` + `Math` + `return`)',
      story: 'نظام متجر يحسب السعر بعد الخصم ويُرجع النتيجة بـ `return` مع تحديث شفافية منصة العرض.',
      requirements: [
        'اكتب دالة `calculateFinalPrice(price, discountPercent)` تُرجع السعر بعد الخصم عبر `return`.',
        'عدّل `game.Workspace.Part.Transparency` إلى `0.25`.'
      ],
      hint: 'return price - (price * discountPercent / 100) ثم game.Workspace.Part.Transparency = 0.25',
      starterCode: `function calculateFinalPrice(price, discountPercent)\n  return price\nend\n\ngame.Workspace.Part.Transparency = 0\nprint(calculateFinalPrice(100, 20))`,
      referenceSolution: `function calculateFinalPrice(price, discountPercent)\n  return price * (1 - discountPercent / 100)\nend\ngame.Workspace.Part.Transparency = 0.25\nprint(calculateFinalPrice(100, 20))`,
      evaluate: (res, code) => {
        const fn = res.locals.calculateFinalPrice || res.globals.calculateFinalPrice;
        const tests = [];
        if (typeof fn !== 'function') tests.push({ name: 'وجود `calculateFinalPrice`', pass: false, detail: 'غير موجودة' });
        else [[100,20,80],[250,10,225],[500,0,500],[400,50,200]].forEach(([p,d,ex]) => {
          const act = fn(p, d);
          tests.push({ name: `سعر ${p} بخصم ${d}%`, pass: typeof act === 'number' && Math.abs(act - ex) < 0.001, detail: `Expected ${ex} | Got ${act}` });
        });
        const tOk = Math.abs((res.workspace.Part.Transparency || 0) - 0.25) < 0.001;
        tests.push({ name: '`workspace.Part.Transparency == 0.25`', pass: tOk, detail: `T=${res.workspace.Part.Transparency}` });
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `return`', ok: /\breturn\b/.test(code) }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب)', xp: 260, fileName: 'CombatEngine.lua',
      title: 'محرك الضرر الحرج والدروع (`if` + `Operators` + `Scoping`)',
      story: 'احسب الضرر النهائي بدقة: مضاعفة الضربة الحرجة (×2)، خصم الدرع، ومنع أي ضرر سالب أقل من `0`.',
      requirements: [
        'اكتب دالة `calculateDamage(baseDamage, armor, isCrit)`.',
        'إذا كان `isCrit == true` ضاعف الضرر الأساسي (`baseDamage * 2`).',
        'اطرح `armor`، وإذا كانت النتيجة أقل من `0` أرجع `0`.'
      ],
      hint: 'local dmg = baseDamage\nif isCrit then dmg = dmg * 2 end\nlocal finalDmg = dmg - armor\nif finalDmg < 0 then return 0 end\nreturn finalDmg',
      starterCode: `function calculateDamage(baseDamage, armor, isCrit)\n  return 0\nend\n\nprint(calculateDamage(50, 10, true))`,
      referenceSolution: `function calculateDamage(baseDamage, armor, isCrit)\n  local dmg = baseDamage\n  if isCrit then\n    dmg = dmg * 2\n  end\n  local finalDmg = dmg - armor\n  if finalDmg < 0 then\n    return 0\n  end\n  return finalDmg\nend`,
      evaluate: (res, code) => {
        const fn = res.locals.calculateDamage || res.globals.calculateDamage;
        const tests = [];
        if (typeof fn !== 'function') tests.push({ name: 'وجود `calculateDamage`', pass: false, detail: 'غير موجودة' });
        else [[50,10,false,40],[50,10,true,90],[30,50,false,0],[25,0,true,50],[20,45,true,0]].forEach(([b,a,c,ex]) => {
          const act = fn(b, a, c);
          tests.push({ name: `ضرر ${b} / درع ${a} / Crit=${c}`, pass: typeof act === 'number' && Math.abs(act - ex) < 0.001, detail: `Expected ${ex} | Got ${act}` });
        });
        return { passed: tests.length > 0 && tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `local` و `if`', ok: /\blocal\b/.test(code) && /\bif\b/.test(code) }] };
      }
    }
  ]
};
