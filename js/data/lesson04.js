'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-04'] = {
  id: 'lesson-04',
  number: 4,
  title: 'Variables — المتغيرات وتنظيم الكود',
  videoUrl: 'https://www.youtube.com/watch?v=Irtrmwc_L30',
  summary: 'نتعلم كيف ننظّم سكريبتاتنا (تعطيل وإعادة تسمية السكريبت)، ثم نتقن واحداً من أهم مفاهيم البرمجة: **المتغيرات** باستخدام `local`، ولماذا تغنينا عن التكرار، مع أسلوب التسمية الاحترافي `camelCase`.',
  sections: [
    {
      heading: '1. تنظيم السكريبتات: خاصية `Enabled` وإعادة التسمية',
      body: `قبل كتابة الكود، نطبّق عادة تنظيمية مهمة جداً حتى لا يصبح سكريبت واحد طويلاً وفوضوياً:
- لإيقاف سكريبت قديم بدون حذفه: حدّده في \`Explorer\` ثم أزل علامة الصح من خاصية \`Enabled\` في \`Properties\`. عند تشغيل \`Play\` لن ينفّذ هذا السكريبت شيئاً.
- لتنظيم ملفاتك: اضغط كليك يمين على السكريبت واختر **Rename** (مثلاً سمِّ القديم \`PrintingDataTypes\` والجديد \`Variables\`).`,
      techTip: `يمكنك أيضاً استخدام اختصار \`F2\` بعد تحديد أي عنصر في \`Explorer\` لإعادة تسميته فوراً بدون كليك يمين.`,
      gameUse: `تعطيل سكريبت مؤقتاً بـ \`Enabled = false\` طريقة سريعة لعزل المشاكل ومعرفة أي سكريبت يسبب خطأ في لعبتك بدون مسح كوده.`
    },
    {
      heading: '2. ما هو المتغير (`Variable`) وكيف نكتبه؟',
      body: `المتغير بكل بساطة هو **اسم يُشير إلى قيمة معينة** (Reference to a value).
بدل كتابة القيمة نفسها في كل مكان، نُعطيها اسماً واضحاً ونستخدم ذلك الاسم لاحقاً.

يتكون تعريف المتغير من **4 أجزاء** واضحة:
- كلمة \`local\` بأحرف صغيرة في البداية.
- **اسم المتغير** من اختيارك (مثل \`myVariable\`).
- علامة المساواة \`=\` التي تعني **تعيين/تخزين القيمة**.
- **القيمة** نفسها (قد تكون \`Number\` أو \`String\` أو \`Boolean\`).`,
      code: `-- إنشاء متغير يحمل الرقم 100 ثم طباعته
local myVariable = 100
print(myVariable) -- سيطبع 100 في Output (وليس كلمة myVariable!)`,
      warningTip: `لاحظ الفرق الجوهري عند الطباعة:
- \`print(myVariable)\` بدون تنصيص يطبع **قيمة المتغير** (\`100\`).
- \`print("myVariable")\` داخل تنصيص يطبع **الكلمة نفسها** كنص عادي!`,
      gameUse: `المتغيرات هي ذاكرة لعبتك: \`local playerHealth = 100\` أو \`local weaponName = "Katana"\` أو \`local isVip = true\`.`
    },
    {
      heading: '3. لماذا المتغيرات قوية جداً؟ (تعديل واحد يغيّر كل شيء)',
      body: `تخيّل أنك كتبت \`print(5)\` عشر مرات في سكريبت واحد، ثم قررت تغيير الرقم إلى \`50\` — ستضطر لتعديله يدوياً في **10 أماكن مختلفة**!
أما مع المتغير:
- تخزّن القيمة **مرة واحدة فقط** في الأعلى: \`local myVariable = 100\`.
- تستخدم \`myVariable\` في كل أوامر \`print()\`.
- عندما تغيّر السطر الأول فقط إلى \`50\`، ==يتحدث الناتج تلقائياً في كل السكريبت==.`,
      code: `local myVariable = 50

-- تعديل السطر الأول فقط يغيّر نتيجة الأسطر الثلاثة معاً:
print(myVariable)
print(myVariable)
print(myVariable)`,
      techTip: `يمكنك أيضاً **تغيير قيمة المتغير لاحقاً** في نفس السكريبت بدون إعادة كتابة \`local\`:\n\`local coins = 100\` ثم لاحقاً \`coins = 150\`. (إعادة كتابة \`local\` تصنع متغيراً جديداً منفصلاً!).`,
      gameUse: `في أي لعبة، تخزّن مثلاً \`local maxPlayers = 12\` أو \`local baseDamage = 25\` في أعلى السكريبت؛ ولو أردت موازنة صعوبة اللعبة لاحقاً، تعدّل رقماً واحداً فقط.`
    },
    {
      heading: '4. أسلوب التسمية الاحترافي (`camelCase`) والإكمال التلقائي',
      body: `يُنصح دائماً باتباع أسلوب \`camelCase\` عند تسمية المتغيرات:
- **الكلمة الأولى** تبدأ بحرف صغير (lowercase).
- **كل كلمة تليها** تبدأ بحرف كبير (Uppercase) بدون مسافات، مثل: \`myVariableIs50\` أو \`playerWalkSpeed\`.

وتذكّر: إذا غيّرت اسم المتغير في الأعلى، يجب تحديث اسمه في كل سطر يستخدمه وإلا سيظهر خطأ **Unknown global**. ولتوفير الوقت استخدم مفتاح \`Tab\` للإكمال التلقائي في محرر روبلوكس.`,
      code: `-- أمثلة ممتازة على تسمية camelCase لأنواع البيانات الثلاثة:
local playerName = "Ahmad"
local playerHealth = 100
local isGameActive = true

print(playerName)
print(playerHealth)
print(isGameActive)`,
      warningTip: `قواعد تسمية المتغيرات في \`Luau\`:
- **ممنوع المسافات** داخل اسم المتغير (استخدم \`myScore\` وليس \`my score\`).
- **ممنوع أن يبدأ الاسم برقم** (اكتب \`level1\` وليس \`1level\`).
- **ممنوع استخدام الكلمات المحجوزة** كاسم متغير مثل \`local\` أو \`true\` أو \`end\`.`,
      gameUse: `الأسماء الواضحة بأسلوب \`camelCase\` تجعل كودك يُقرأ مثل الجمل الطبيعية، فلو رجعت لمشروعك بعد شهر ستفهم فوراً ما يفعله \`currentStamina\` مقارنة بـ \`x\`.`
    }
  ],
  unlocks: [
    {
      id: 'tool-local-var',
      name: 'local name = value',
      category: 'Syntax',
      desc: 'إنشاء متغير محلي يخزّن قيمة (`Number`, `String`, `Boolean`) للرجوع إليها وتعديلها من مكان واحد.',
      example: 'local score = 100\nprint(score)'
    },
    {
      id: 'tool-camelcase',
      name: 'camelCase Naming',
      category: 'Patterns',
      desc: 'أسلوب تسمية احترافي: الحرف الأول صغير ثم الحرف الأول من كل كلمة تالية كبير بدون مسافات.',
      example: 'local playerMaxHealth = 100'
    },
    {
      id: 'tool-script-enabled',
      name: 'Script.Enabled',
      category: 'Properties',
      desc: 'خاصية منطقية (`Boolean`) في `Properties` لتفعيل أو تعطيل تشغيل السكريبت مؤقتاً بدون حذفه.',
      example: '-- في Properties: أزل الصح عن Enabled لتعطيل السكريبت'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيطبع هذا الكود بالضبط داخل نافذة `Output`؟',
      code: `local myVariable = 100
myVariable = 50
print(myVariable)`,
      options: [
        'سيطبع النص `myVariable`',
        'سيطبع الرقم `100` فقط',
        'سيطبع الرقم `50` فقط',
        'سيُظهر خطأ لأننا غيّرنا قيمة المتغير'
      ],
      correctIndex: 2,
      explanation: 'صحيح! السطر الثاني حدّث قيمة `myVariable` من `100` إلى `50` قبل تنفيذ `print()`, لذلك الناتج هو `50`.',
      wrongHint: 'تتبّع الكود من الأعلى للأسفل: ما آخر قيمة خُزّنت داخل `myVariable` قبل سطر الطباعة؟'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي اسم متغير من الأسماء التالية يتّبع أسلوب `camelCase` وصالح 100% في `Luau`؟',
      options: [
        '`player walk speed`',
        '`1stPlayerHealth`',
        '`playerWalkSpeed`',
        '`local`'
      ],
      correctIndex: 2,
      explanation: 'رائع! `playerWalkSpeed` يبدأ بحرف صغير بدون مسافات أو أرقام في البداية، وكل كلمة جديدة تبدأ بحرف كبير.',
      wrongHint: 'تذكّر: ممنوع المسافات، ممنوع البدء برقم، وممنوع الكلمات المحجوزة.'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج غيّر اسم المتغير في السطر 1 لكنه نسي تعديله في سطر الطباعة (ووضع تنصيصاً بالخطأ).
صلّح السطر 2 بحيث يطبع **قيمة** المتغير \`heroCoins\` (\`250\`) وليس اسمه كنص:`,
      starterCode: `local heroCoins = 250
print("myVariable")`,
      hint: 'استبدل `"myVariable"` باسم المتغير الحقيقي `heroCoins` **بدون** علامات تنصيص.',
      validate: (res, code) => {
        const flat = res.printEvents.flat();
        const printed250 = flat.some(p => p.type === 'number' && p.value === 250);
        const usedVar = /print\s*\(\s*heroCoins\s*\)/.test(code);
        if (printed250 && usedVar) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! طبعت قيمة المتغير `heroCoins` (`250`) بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من تمرير `heroCoins` بدون علامات تنصيص داخل `print()`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'أكمل مكونات المتغير',
      prompt: 'في السطر `local playerScore = 500`، طابق كل جزء بدوره الصحيح:',
      items: [
        { label: 'local', answer: 'كلمة تعريف متغير محلي' },
        { label: 'playerScore', answer: 'اسم المتغير (camelCase)' },
        { label: '=', answer: 'علامة تعيين القيمة' },
        { label: '500', answer: 'القيمة المخزّنة (Number)' }
      ],
      choices: [
        'كلمة تعريف متغير محلي',
        'اسم المتغير (camelCase)',
        'علامة تعيين القيمة',
        'القيمة المخزّنة (Number)'
      ],
      explanation: 'ممتاز! صرت تعرف تشريح أي متغير في `Luau` بوضوح كامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر',
      prompt: `طبّق هدف الفيديو الرابع: عرّف **3 متغيرات** باستخدام \`local\` لأنواع البيانات الثلاثة واطبعها كلها بـ \`print()\`:
- متغير يحمل نصاً \`String\` (مثل اسم لاعب).
- متغير يحمل رقماً \`Number\` (مثل الصحة أو العملات).
- متغير يحمل قيمة منطقية \`Boolean\` (\`true\` أو \`false\`).`,
      starterCode: `-- عرّف 3 متغيرات (String, Number, Boolean) واطبعها هنا\n`,
      hint: 'مثال: `local name = "Ahmad"` و `local hp = 100` و `local alive = true` ثم اطبع كل متغير بـ `print()`.',
      validate: (res, code) => {
        const flat = res.printEvents.flat();
        const hasStr = flat.some(p => p.type === 'string' && String(p.value).trim().length > 0);
        const hasNum = flat.some(p => p.type === 'number');
        const hasBool = flat.some(p => p.type === 'boolean');
        const localCount = Object.keys(res.locals || {}).length;
        const missing = [];
        if (localCount < 3) missing.push(`تعريف 3 متغيرات باستخدام \`local\` (الموجود حالياً: ${localCount})`);
        if (!hasStr) missing.push('طباعة متغير `String`');
        if (!hasNum) missing.push('طباعة متغير `Number`');
        if (!hasBool) missing.push('طباعة متغير `Boolean`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! عرّفت الـ 3 متغيرات بـ `local` وطبعت الأنواع الثلاثة بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
