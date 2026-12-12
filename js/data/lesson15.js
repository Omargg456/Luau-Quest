'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-15'] = {
  id: 'lesson-15',
  number: 15,
  title: 'Random — الأرقام العشوائية (math.random & Color3.fromRGB)',
  videoUrl: 'https://www.youtube.com/watch?v=5r1iB1aGuJk',
  summary: 'في هذه الحلقة نتعلم كيفية إضافة عنصر **الحظ والعشوائية (`Randomization`)** إلى ألعابنا باستخدام دالة **`math.random()`**! نبدأ بمحاكاة رمي النرد (من 1 إلى 6)، ثم نبني مشروع تلوين `Baseplate` بألوان عشوائية عبر **`Color3.fromRGB()`** وحلقة `while true do` مع `task.wait()`، ونتعرف على قاعدة ترتيب المدى (`min <= max`) وتوليد الأرقام العشرية بين `0` و `1` عند ترك القوسين فارغين.',
  sections: [
    {
      heading: '1. مفهوم العشوائية ودالة `math.random(min, max)` (00:00 – 03:11)',
      body: `تخيّل رمي حجر نرد سداسي الأوجه: لا يمكنك التنبؤ مسبقاً بأي رقم سيظهر بين \`1\` و \`6\`. نفس الفكرة تُستخدم في ألعاب روبلوكس مثل فقس البيض في \`Pet Simulator\`، أنظمة الـ \`RNG\`، أو اختيار خريطة عشوائية للمباراة!
- نضيف \`Script\` جديداً داخل \`Workspace\` باسم \`Random\`.
- نستخدم دالة **\`math.random(min, max)\`** من مكتبة \`math\` المدمجة (بأحرف صغيرة بالكامل).
- تستقبل الدالة **رقمين** يحددان المدى: الحد الأدنى (\`min\`) والحد الأقصى (\`max\`)، وكلاهما **مشمول** في الاختيار (مثلاً \`math.random(1, 6)\` يختار رقماً صحيحاً من \`1\` إلى \`6\`).`,
      code: `-- محاكاة رمي نرد سداسي (من 1 إلى 6 شاملة):
local randomNumber = math.random(1, 6)
print("Rolled:", randomNumber)`,
      techTip: `يمكنك أيضاً استخدام **أرقام سالبة** في المدى طالما الحد الأدنى أصغر من الحد الأقصى، مثل: \`math.random(-20, 50)\`.`,
      gameUse: `تُستخدم \`math.random()\` لتحديد نسبة الحظ في الصناديق (Loot Boxes)، مقدار الضرر العشوائي للسلاح، أو اختيار موقع ظهور عشوائي للعملات.`
    },
    {
      heading: '2. مشروع عملي: ألوان عشوائية بـ `Color3.fromRGB()` و `while true do` (03:12 – 06:56)',
      body: `في الدرس #11 غيّرنا لون \`Baseplate\` عبر \`BrickColor.new()\` بأسماء ألوان ثابتة؛ لكن يوجد خاصية أخرى هي **\`Color\`** تقبل **3 أرقام** (أحمر \`R\`، أخضر \`G\`، أزرق \`B\`) كل منها بين \`0\` و \`255\`!
- نولّد 3 أرقام عشوائية بين \`0\` و \`255\` لكل من \`redValue\` و \`greenValue\` و \`blueValue\`.
- نعيّنها على الأرضية عبر **\`Color3.fromRGB(redValue, greenValue, blueValue)\`**.
- نضع الكود داخل حلقة **\`while true do\`** (حلقة مستمرة طوال اللعبة) مع **\`task.wait(2)\`** ضرورية جداً حتى لا تتجمّد اللعبة وحتى نرى اللون يتغيّر كل ثانيتين!`,
      code: `local baseplate = game.Workspace.Baseplate

while true do
  local redValue = math.random(0, 255)
  local greenValue = math.random(0, 255)
  local blueValue = math.random(0, 255)

  baseplate.Color = Color3.fromRGB(redValue, greenValue, blueValue)
  task.wait(2) -- ضروري جداً داخل while true do لمنع تجميد اللعبة!
end`,
      warningTip: `احذر عند استخدام \`while true do\`: نسيان \`task.wait()\` بداخلها يسبب انهيار وتجميد السكريبت فوراً!`,
      gameUse: `\`Color3.fromRGB()\` تمنحك أكثر من **16 مليون لون** مختلف، مما يجعلها مثالية للإضاءة المتغيرة، تخصيص ألوان السيارات، وتأثيرات النيون.`
    },
    {
      heading: '3. فخ المدى المعكوس (`interval is empty`) و `math.random()` بدون أرقام (06:57 – 09:12)',
      body: `هناك نقطتان مهمتان جداً يجب الانتباه لهما عند استخدام \`math.random\`:
- **فخ المدى المعكوس:** يجب أن يكون الرقم الأول (\`min\`) **أصغر من أو يساوي** الرقم الثاني (\`max\`). إذا كتبت \`math.random(50, -20)\` فسيظهر خطأ أحمر: **\`invalid argument #2 to 'random' (interval is empty)\`**! الصحيح هو \`math.random(-20, 50)\`.
- **استدعاء \`math.random()\` بدون أي أرقام:** إذا تركت القوسين فارغين \`math.random()\`، تُرجع الدالة تلقائياً **رقماً عشرياً (Decimal)** عشوائياً بين \`0\` و \`1\` (مثل \`0.4827...\`) — وهو ممتاز جداً لخاصية \`Transparency\` أو حسابات النسب المئوية!`,
      code: `-- ❌ خطأ (interval is empty): الحد الأدنى أكبر من الحد الأقصى
-- local bad = math.random(50, -20)

-- ✅ صحيح:
local good = math.random(-20, 50)
print("Range:", good)

-- ✅ بدون أرقام: يُرجع رقماً عشرياً بين 0 و 1 (مثالي للشفافية!)
local randomDecimal = math.random()
print("Decimal 0..1:", randomDecimal)`,
      gameUse: `تحدي نهاية الفيديو (\`Learning Objective\`): جرّب استخدام \`math.random()\` لتغيير \`Transparency\` لقطعة \`Part\` بشكل عشوائي، أو تغيير \`Color\` بـ \`Color3.fromRGB()\`!`
    }
  ],
  unlocks: [
    {
      id: 'tool-math-random',
      name: 'math.random(min, max)',
      category: 'Functions',
      desc: 'دالة تُرجع رقماً صحيحاً عشوائياً بين `min` و `max` (شاملة)، أو رقماً عشرياً بين `0` و `1` إذا تُركت فارغة.',
      example: 'local dice = math.random(1, 6)\nlocal dec = math.random()'
    },
    {
      id: 'tool-color3-rgb',
      name: 'Color3.fromRGB(r, g, b)',
      category: 'Properties',
      desc: 'إنشاء لون دقيق باستخدام 3 أرقام للأحمر والأخضر والأزرق (كل رقم من `0` إلى `255`) لتعيينه على خاصية `Color`.',
      example: 'workspace.Part.Color = Color3.fromRGB(255, 100, 0)'
    },
    {
      id: 'tool-while-true-do',
      name: 'while true do ... task.wait() end',
      category: 'Patterns',
      desc: 'حلقة مستمرة طوال تشغيل اللعبة (يجب دائماً وضع `task.wait()` بداخلها لمنع تجميد اللعبة).',
      example: 'while true do\n  print("Tick")\n  task.wait(1)\nend'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا تُرجع دالة `math.random()` عندما نكتبها بقوسين **فارغين** بدون أي أرقام؟',
      options: [
        'خطأ أحمر لأنها تحتاج رقمين دائماً',
        'رقماً عشرياً عشوائياً بين `0` و `1`',
        'الرقم `0` دائماً',
        'لوناً عشوائياً من نوع `BrickColor`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! عند استدعاء `math.random()` بدون وسائط تُرجع رقماً عشرياً بين `0` و `1`، وهو مثالي لـ `Transparency` والنسب المئوية.',
      wrongHint: 'تذكّر الملاحظة الإضافية في آخر دقيقة من الفيديو حول ترك قوسي `math.random()` فارغين!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا يظهر خطأ `interval is empty` عند تنفيذ السطر `math.random(50, -20)`؟',
      options: [
        'لأن `math.random` لا تقبل أرقاماً سالبة أبداً',
        'لأن الرقم الأول (`50`) أكبر من الرقم الثاني (`-20`)، بينما يجب أن يكون الحد الأدنى أولاً',
        'لأننا نسينا استخدام `Color3.fromRGB`',
        'لأن الرقم `50` كبير جداً'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! في `math.random(min, max)` يجب أن يكون `min <= max` دائماً؛ الصحيح هو `math.random(-20, 50)`.',
      wrongHint: 'قارن بين الرقم الأول (`50`) والرقم الثاني (`-20`): أيهما الأصغر؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج عكس حدود المدى في \`math.random(10, 1)\` مما سبب خطأ \`interval is empty\`.
صلّح الكود ليولّد رقماً عشوائياً بين \`1\` و \`10\` ويطبعه بنجاح:`,
      starterCode: `local roll = math.random(10, 1)
print(roll)`,
      hint: 'اعكس الرقمين ليصبح الحد الأدنى أولاً: `math.random(1, 10)`.',
      validate: (res, code) => {
        const hasValidCall = /math\.random\s*\(\s*1\s*,\s*10\s*\)/.test(code);
        const printedNum = res.printEvents.flat().some(p => p.type === 'number' && p.value >= 1 && p.value <= 10);
        if (hasValidCall && printedNum) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! صحّحت المدى إلى `math.random(1, 10)` وطُبع الرقم العشوائي بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من كتابة `math.random(1, 10)` وطباعة الناتج.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق الأدوات بوظائفها',
      prompt: 'طابق كل تعبير من الفيديو الخامس عشر بنتيجته الصحيحة:',
      items: [
        { label: 'math.random(1, 6)', answer: 'رقم صحيح عشوائي بين 1 و 6 (شاملة)' },
        { label: 'math.random()', answer: 'رقم عشري عشوائي بين 0 و 1' },
        { label: 'Color3.fromRGB(0, 255, 0)', answer: 'إنشاء لون أخضر نقي عبر قيم RGB' },
        { label: 'task.wait(2) داخل while true do', answer: 'منع تجميد اللعبة وإتاحة رؤية التغيير كل ثانيتين' }
      ],
      choices: [
        'رقم صحيح عشوائي بين 1 و 6 (شاملة)',
        'رقم عشري عشوائي بين 0 و 1',
        'إنشاء لون أخضر نقي عبر قيم RGB',
        'منع تجميد اللعبة وإتاحة رؤية التغيير كل ثانيتين'
      ],
      explanation: 'رائع! أصبحت تتقن العشوائية و `Color3.fromRGB` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق هدف الفيديو الخامس عشر على \`game.Workspace.Part\`:
- ولّد 3 أرقام عشوائية (\`r, g, b\`) بين \`0\` و \`255\` باستخدام \`math.random(0, 255)\`.
- عيّن لون القطعة عبر \`game.Workspace.Part.Color = Color3.fromRGB(r, g, b)\`.
- غيّر \`game.Workspace.Part.Transparency\` إلى رقم عشوائي بين \`0\` و \`1\` باستخدام \`math.random()\`.`,
      starterCode: `local part = game.Workspace.Part

-- ولّد r, g, b وغيّر part.Color و part.Transparency هنا
`,
      hint: 'local r = math.random(0, 255) ... ثم part.Color = Color3.fromRGB(r, g, b) ثم part.Transparency = math.random()',
      validate: (res, code) => {
        const hasRandRange = /math\.random\s*\(\s*0\s*,\s*255\s*\)/.test(code);
        const hasRGB = /Color3\.fromRGB\s*\(/.test(code);
        const hasRandDec = /math\.random\s*\(\s*\)/.test(code);
        const tOk = typeof res.workspace.Part.Transparency === 'number' && res.workspace.Part.Transparency >= 0 && res.workspace.Part.Transparency <= 1;
        const missing = [];
        if (!hasRandRange) missing.push('استخدام `math.random(0, 255)`');
        if (!hasRGB) missing.push('استخدام `Color3.fromRGB(...)`');
        if (!hasRandDec) missing.push('استخدام `math.random()` لـ `Transparency`');
        if (!tOk) missing.push('تعيين `part.Transparency`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! غيّرت لون وشفافية القطعة عشوائياً بـ `Color3.fromRGB` و `math.random()` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
