'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-10'] = {
  id: 'lesson-10',
  number: 10,
  title: 'Operators — العوامل المنطقية وعوامل المقارنة',
  videoUrl: 'https://www.youtube.com/watch?v=udv7SG5ZTbQ',
  summary: 'في هذه الحلقة نطوّر الجمل الشرطية (`if`) من شرط واحد بسيط إلى شروط دقيقة ومتعددة باستخدام **نوعين من العوامل (`Operators`)**: **العوامل المنطقية (`and`, `or`, `not`)** لدمج أو عكس الشروط، و**عوامل المقارنة الستة (`==`, `~=`, `>`, `<`, `>=`, `<=`)** مع الانتباه للأقواس مع `not` وترتيب الرموز الصحيح.',
  sections: [
    {
      heading: '1. العوامل المنطقية: `and` و `or` لدمج أكثر من شرط (00:00 – 04:56)',
      body: `نبدأ بتعطيل السكريبت السابق وإنشاء \`Script\` جديد داخل \`Workspace\` باسم \`Operators\`.
تتيح لنا **العوامل المنطقية (\`Logical Operators\`)** وضع **أكثر من شرط واحد** داخل نفس جملة \`if\`:
- **عامل \`and\` (و):** يتطلب أن يكون **الشرط الأيسر والشرط الأيمن كلاهما \`true\`** حتى يتنفّذ الكود؛ إذا فشل أحدهما فقط يفشل الشرط كله!
- **عامل \`or\` (أو):** يكفي أن يكون **أحد الشرطين فقط \`true\`** حتى يتنفّذ الكود (وإذا كان الأيسر \`true\` ينتقل المحرك للتنفيذ مباشرة دون الحاجة لفحص الأيمن).`,
      code: `-- عامل and: يجب تحقق الشرطين معاً
if 2 + 2 == 4 and 5 + 5 == 10 then
  print("Both conditions are true!") -- ✅ يُطبع
end

if 2 + 2 == 4 and 5 + 6 == 10 then
  print("لن يُطبع لأن الشرط الأيمن خطأ!")
end

-- عامل or: يكفي تحقق شرط واحد فقط
if 2 + 2 == 4 or 5 + 6 == 10 then
  print("At least one condition is true!") -- ✅ يُطبع
end`,
      gameUse: `تستخدم \`and\` عندما تشترط عدة متطلبات معاً (مثل: \`if hasKey and isDoorLocked then\`)، وتستخدم \`or\` للبدائل (مثل: \`if isAdmin or isVip then\`).`
    },
    {
      heading: '2. عامل النفي `not` وأهمية الأقواس `()` (04:56 – 07:25)',
      body: `العامل المنطقي الثالث هو **\`not\`**، ولا يُوضع بين شرطين بل **قبل الشرط مباشرة** لعكس قيمته المنطقية:
- \`not true\` تُصبح \`false\`.
- \`not false\` تُصبح \`true\`.
- **فخ شائع مع الأرقام والمعادلات:** إذا كتبت \`if not 2 + 2 == 4 then\` بدون أقواس، سيقرأ المحرك \`not 2\` أولاً ويحاول جمع قيمة منطقية مع رقم فيظهر خطأ!
- **الحل:** ضع المعادلة داخل أقواس \`()\` هكذا: \`if not (2 + 2 == 4) then\`.`,
      code: `-- عكس القيمة المنطقية مباشرة:
if not false then
  print("Opposite of false is true!") -- ✅ يُطبع
end

-- استخدام الأقواس () مع المعادلات لتجنب الأخطاء:
if not (2 + 2 == 5) then
  print("2 + 2 is NOT equal to 5!") -- ✅ يُطبع
end`,
      warningTip: `احذر! كتابة \`not 2 + 2 == 4\` بدون أقواس تعطي خطأ \`attempt to perform arithmetic on boolean and number\`. ضع التعبير دائماً داخل أقواس: \`not (2 + 2 == 4)\`.`,
      gameUse: `يُستخدم \`not\` بكثرة لفحص عدم وجود حالة معيّنة، مثل: \`if not isCooldown then\` للسماح للاعب بالهجوم.`
    },
    {
      heading: '3. عوامل المقارنة الستة (`Relational Operators`) (07:25 – 11:48)',
      body: `في الدرس #8 تعلّمنا \`==\` فقط، لكن في \`Luau\` يوجد **6 عوامل مقارنة** أساسية تعيد دائماً \`true\` أو \`false\`:
- \`==\` **يساوي** (Equals): مثل \`2 + 2 == 4\` → \`true\`.
- \`~=\` **لا يساوي** (Not Equals — نكتب رمز \`~\` المتموّج ثم \`=\`): مثل \`2 + 2 ~= 4\` → \`false\`.
- \`>\` **أكبر من** (Greater Than): مثل \`2 + 3 > 4\` → \`true\`.
- \`<\` **أصغر من** (Less Than): مثل \`2 + 3 < 4\` → \`false\`.
- \`>=\` **أكبر من أو يساوي** (Greater Than or Equal To): مثل \`2 + 2 >= 4\` → \`true\`.
- \`<=\` **أصغر من أو يساوي** (Less Than or Equal To): مثل \`2 + 2 <= 4\` → \`true\`.`,
      code: `local coins = 100

if coins ~= 0 then
  print("You have some coins!")
end

if coins >= 100 then
  print("You can buy the Sword!")
end

if coins < 50 then
  print("Low balance!")
end`,
      warningTip: `انتبه لترتيب الرموز! علامة \`>\` أو \`<\` تأتي **دائماً على اليسار** قبل \`=\`:
- ✅ الصحيح: \`>=\` و \`<=\` و \`~=\`
- ❌ الخطأ: \`=>\` أو \`=<\` أو \`!=\` (في \`Luau\` نستخدم \`~=\` وليس \`!=\`!)`,
      gameUse: `عوامل المقارنة الستة تدير كل قوانين الألعاب: \`if health <= 0 then\` للموت، \`if level >= 10 then\` لفتح عالم جديد، و \`if team ~= "Red" then\` للتمييز بين الفرق.`
    },
    {
      heading: '4. ربط عدة عوامل في شرط واحد وتحدي الحلقة (`Learning Objective`) (11:49 – 13:14)',
      body: `يمكنك دمج أكثر من عامل منطقي (\`and\` / \`or\` / \`not\`) مع عوامل المقارنة الستة في نفس جملة \`if\` لبناء شروط دقيقة جداً.
- **تحدي نهاية الفيديو (\`Learning Objective\`):** اكتب جملاً شرطية تجمع بين \`and\` و \`or\` وعوامل المقارنة مثل \`>=\` و \`~=\` وتحقّق من نتائجها في \`Output\`.`,
      code: `local level = 12
local coins = 250
local isBanned = false

if level >= 10 and coins >= 200 and not isBanned then
  print("VIP Dungeon Unlocked!")
end`,
      gameUse: `بإتقانك لـ \`Operators\` اليوم أصبحت جاهزاً تماماً لكتابة أي منطق شرطي معقّد في ألعابك، والانتقال للدرس القادم (**Loops — الحلقات التكرارية**)!`
    }
  ],
  unlocks: [
    {
      id: 'tool-logical-ops',
      name: 'and / or / not (Logical Operators)',
      category: 'Syntax',
      desc: 'عوامل منطقية لدمج الشروط (`and` يتطلب الكل، `or` يكفي واحد) أو عكسها (`not`).',
      example: 'if level >= 5 and not isBanned then\n  print("Welcome!")\nend'
    },
    {
      id: 'tool-not-equals',
      name: '~= (Not Equals)',
      category: 'Syntax',
      desc: 'عامل المقارنة "لا يساوي" في `Luau` (يُكتب `~=` وليس `!=`).',
      example: 'if playerName ~= "" then\n  print(playerName)\nend'
    },
    {
      id: 'tool-relational-ops',
      name: '>, <, >=, <= (Relational Operators)',
      category: 'Syntax',
      desc: 'عوامل المقارنة العددية: أكبر من `>`، أصغر من `<`، أكبر أو يساوي `>=`، أصغر أو يساوي `<=`.',
      example: 'if coins >= 100 then\n  print("Enough coins!")\nend'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيُطبع في `Output` عند تشغيل هذا الكود؟',
      code: `if 2 + 2 == 4 and 5 + 6 == 10 then
  print("A")
elseif 2 + 2 == 4 or 5 + 6 == 10 then
  print("B")
else
  print("C")
end`,
      options: [
        'سيطبع `A`',
        'سيطبع `B`',
        'سيطبع `C`',
        'سيطبع `A` و `B` معاً'
      ],
      correctIndex: 1,
      explanation: 'صحيح! الشرط الأول فشل لأن `and` يتطلب تحقق الطرفين (`5 + 6 == 10` خطأ)، بينما نجح `elseif` لأن `or` يكفي فيه تحقق طرف واحد (`2 + 2 == 4`).',
      wrongHint: 'تذكّر الفرق بين `and` (يجب تحقق الكل) و `or` (يكفي تحقق واحد).'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي سطر مكتوب بصيغة **صحيحة 100%** في لغة `Luau` للتحقق من أن `x` لا يساوي `5` وأنه أكبر من أو يساوي `10`؟',
      options: [
        '`if x != 5 and x => 10 then`',
        '`if x ~= 5 and x >= 10 then`',
        '`if x ~= 5 and x =< 10 then`',
        '`if not x = 5 and x >= 10 then`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! في `Luau` نكتب "لا يساوي" كـ `~=` و"أكبر من أو يساوي" كـ `>=` (الرمز على اليسار ثم `=`).',
      wrongHint: 'انتبه لرمزين: في `Luau` لا يوجد `!=` ولا `=>`!'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج نسي وضع الأقواس حول المعادلة بعد \`not\` وكتب \`=>\` بالترتيب الخاطئ.
صلّح الكود حتى يطبع \`"Passed!"\` بدون أخطاء:`,
      starterCode: `local score = 10

if not 2 + 2 == 5 and score => 10 then
  print("Passed!")
end`,
      hint: 'ضع الأقواس حول `(2 + 2 == 5)`، وصحّح `=>` لتصبح `>=`.',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).toLowerCase().includes('passed'));
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! أضفت الأقواس وصحّحت `>=` واشتغل الشرط بنجاح.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Passed!"` بعد إصلاح الأقواس و `>=`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق العوامل الستة والمنطقية',
      prompt: 'طابق كل عامل بدوره الصحيح في `Luau`:',
      items: [
        { label: '~=', answer: 'لا يساوي (Not Equals)' },
        { label: '>=', answer: 'أكبر من أو يساوي' },
        { label: 'and', answer: 'يتطلب تحقق الشرطين معاً' },
        { label: 'not', answer: 'يعكس القيمة المنطقية (true ↔ false)' }
      ],
      choices: [
        'لا يساوي (Not Equals)',
        'أكبر من أو يساوي',
        'يتطلب تحقق الشرطين معاً',
        'يعكس القيمة المنطقية (true ↔ false)'
      ],
      explanation: 'رائع! صرت تتقن جميع العوامل المنطقية وعوامل المقارنة في `Luau`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `اكتب شرط \`if\` يختبر المتغيرات التالية:
- \`local coins = 150\` و \`local level = 5\` و \`local isBanned = false\`.
- استخدم \`and\` و \`>=\` و \`not\` للتحقق أن \`coins >= 100\` و \`level >= 5\` و \`not isBanned\`.
- إذا تحقق الشرط اطبع \`"Unlocked"\`.`,
      starterCode: `local coins = 150
local level = 5
local isBanned = false

-- اكتب جملة if هنا
`,
      hint: 'if coins >= 100 and level >= 5 and not isBanned then print("Unlocked") end',
      validate: (res, code) => {
        const hasAnd = /\band\b/.test(code);
        const hasGte = />=/.test(code);
        const hasNot = /\bnot\b/.test(code);
        const okOut = res.outputs.some(s => String(s).toLowerCase().includes('unlocked'));
        const missing = [];
        if (!hasAnd) missing.push('استخدام `and`');
        if (!hasGte) missing.push('استخدام `>=`');
        if (!hasNot) missing.push('استخدام `not`');
        if (!okOut) missing.push('طباعة `"Unlocked"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! دمجت العوامل المنطقية وعوامل المقارنة بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
