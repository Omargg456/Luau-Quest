'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-01'] = {
  id: 'rb-01',
  title: 'بوابة التحدي #1 — أساسيات البيانات والمتغيرات',
  subtitle: 'بعد الدروس #1–#4: أثبت إتقانك للطباعة، أنواع البيانات (`String`, `Number`, `Boolean`)، المتغيرات (`local`)، وتحديث قيمها بدون تكرار. حل البرونزي على الأقل لكسر البوابة!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 100, fileName: 'PlayerProfile.lua',
      title: 'بطاقة بيانات اللاعب (Player Profile)',
      story: 'في بداية أي لعبة روبلوكس، نهيّئ بيانات اللاعب الأساسية في متغيرات واضحة ونطبعها في الـ `Output`.',
      requirements: [
        'عرّف 3 متغيرات محلية (`local`) لتمثيل: اسم اللاعب (`String`)، صحته أو مستواه (`Number`)، وهل هو حي (`Boolean`).',
        'اطبع القيم الثلاث باستخدام `print()` بأي أسماء متغيرات تحبها (يفضّل `camelCase`).'
      ],
      hint: 'local playerName = "Ahmad" ثم local playerHealth = 100 ثم local isAlive = true ثم اطبع كل متغير بـ print().',
      starterCode: `-- أنشئ 3 متغيرات محلية (String, Number, Boolean) واطبعها\nlocal playerName = ""\n`,
      referenceSolution: `local playerName = "Ahmad"\nlocal playerHealth = 100\nlocal isAlive = true\nprint(playerName)\nprint(playerHealth)\nprint(isAlive)`,
      evaluate: (res, code) => {
        const flat = res.printEvents.flat();
        const hasStr = flat.some(p => p.type === 'string' && String(p.value).trim().length > 0);
        const hasNum = flat.some(p => p.type === 'number');
        const hasBool = flat.some(p => p.type === 'boolean');
        const customVars = Object.keys(res.locals || {}).length + (res.userGlobals ? res.userGlobals.length : 0);
        const tests = [
          { name: 'طباعة نص غير فارغ (`String`)', pass: hasStr, detail: hasStr ? 'OK' : 'لم يُطبع نص' },
          { name: 'طباعة رقم (`Number`)', pass: hasNum, detail: hasNum ? 'OK' : 'لم يُطبع رقم' },
          { name: 'طباعة قيمة منطقية (`Boolean`)', pass: hasBool, detail: hasBool ? 'OK' : 'لم يُطبع Boolean' },
          { name: 'تخزين البيانات في 3 متغيرات على الأقل', pass: customVars >= 3, detail: `Variables: ${customVars}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `local`', ok: /\blocal\b/.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 150, fileName: 'ShopUpdate.lua',
      title: 'تحديث أسعار المتجر (Variable Reassignment)',
      story: 'أردت عمل تخفيض مؤقت على سيف في متجرك: اطبع السعر القديم ثم حدّث نفس المتغير (بدون إعادة كتابة `local`) واطبع السعر الجديد!',
      requirements: [
        'عرّف متغيراً محلياً للسعر الابتدائي (مثلاً `local swordPrice = 200`) واطبعه.',
        'حدّث نفس المتغير إلى قيمة جديدة أقل (مثلاً `swordPrice = 120`) **بدون** إعادة كتابة `local`، ثم اطبعه مجدداً.',
        'عرّف متغيراً منطقياً `local isOnSale = false`، ثم غيّره إلى `true` واطبعه.'
      ],
      hint: 'local swordPrice = 200\nprint(swordPrice)\nswordPrice = 120\nprint(swordPrice)',
      starterCode: `local swordPrice = 200\nlocal isOnSale = false\n\n-- اطبع القيم الابتدائية ثم حدّثها واطبعها مجدداً\n`,
      referenceSolution: `local swordPrice = 200\nlocal isOnSale = false\nprint(swordPrice)\nprint(isOnSale)\nswordPrice = 120\nisOnSale = true\nprint(swordPrice)\nprint(isOnSale)`,
      evaluate: (res, code) => {
        const nums = res.printEvents.flat().filter(p => p.type === 'number').map(p => p.value);
        const bools = res.printEvents.flat().filter(p => p.type === 'boolean').map(p => p.value);
        const twoDiffNums = nums.length >= 2 && new Set(nums).size >= 2;
        const hasTrue = bools.includes(true);
        const tests = [
          { name: 'طباعة السعر القديم ثم السعر الجديد (رقمان مختلفان)', pass: twoDiffNums, detail: `Numbers: [${nums.join(', ')}]` },
          { name: 'تحديث الحالة المنطقية وطباعة `true`', pass: hasTrue, detail: `Booleans: [${bools.join(', ')}]` },
          { name: 'استخدام `local` في التعريف الأول', pass: /\blocal\b/.test(code), detail: 'local OK' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تحديث بدون إعادة `local`', ok: twoDiffNums }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب)', xp: 220, fileName: 'TypeAudit.lua',
      title: 'تقرير فحص أنواع البيانات (`typeof` + أرقام سالبة وعشرية)',
      story: 'نظام فحص جودة لبيانات اللعبة يطبع قيماً متنوعة (رقم سالب، رقم عشري، نص بتنسيق مفرد) ويتأكد من أنواعها الحقيقية عبر `typeof()`.',
      requirements: [
        'عرّف متغيرات محلية تشمل: رقماً سالباً (مثل `-25`)، رقماً عشرياً (مثل `0.75`)، ونصاً مكتوباً بعلامات تنصيص مفردة `\'...\'`.',
        'اطبع القيم الثلاث، ثم اطبع نتيجة `typeof()` لمتغير رقمي ومتغير نصي (`"number"` و `"string"`).'
      ],
      hint: 'local dmg = -25\nlocal speed = 0.75\nlocal tag = \'VIP\'\nprint(dmg, speed, tag)\nprint(typeof(dmg), typeof(tag))',
      starterCode: `-- عرّف رقماً سالباً، رقماً عشرياً، ونصاً بتنسيق مفرد وافحصهم بـ typeof()\n`,
      referenceSolution: `local damage = -25\nlocal cooldown = 0.75\nlocal rankTitle = 'Champion'\nprint(damage)\nprint(cooldown)\nprint(rankTitle)\nprint(typeof(damage))\nprint(typeof(rankTitle))`,
      evaluate: (res, code) => {
        const flat = res.printEvents.flat();
        const hasNeg = flat.some(p => p.type === 'number' && p.value < 0);
        const hasDec = flat.some(p => p.type === 'number' && !Number.isInteger(p.value));
        const hasSingleQ = res.tokens.some(t => t.type === 'string' && t.quote === "'" && t.value.length > 0);
        const hasTypeof = /\btypeof\s*\(/.test(code);
        const printedTypes = flat.some(p => p.type === 'string' && p.value === 'number') && flat.some(p => p.type === 'string' && p.value === 'string');
        const tests = [
          { name: 'طباعة رقم سالب (`< 0`)', pass: hasNeg, detail: hasNeg ? 'OK' : 'ناقص رقم سالب' },
          { name: 'طباعة رقم عشري (`Decimal`)', pass: hasDec, detail: hasDec ? 'OK' : 'ناقص رقم عشري' },
          { name: "استخدام نص بعلامات تنصيص مفردة `'...'`", pass: hasSingleQ, detail: hasSingleQ ? 'OK' : 'ناقص تنصيص مفرد' },
          { name: 'استخدام `typeof()` وطباعة `"number"` و `"string"`', pass: hasTypeof && printedTypes, detail: printedTypes ? 'OK' : 'راجع typeof()' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `local`', ok: /\blocal\b/.test(code) }] };
      }
    }
  ]
};
