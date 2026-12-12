'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-04'] = {
  id: 'lesson-04',
  number: 4,
  title: 'Variables — المتغيرات وتنظيم السكريبتات',
  videoUrl: 'https://www.youtube.com/watch?v=Irtrmwc_L30',
  summary: 'في هذه الحلقة ننظّم مشروعنا أولاً (تعطيل السكريبت القديم بـ `Enabled`، إعادة التسمية، وإنشاء سكريبت جديد)، ثم نتقن واحداً من أهم مفاهيم البرمجة: **المتغيرات (`Variables`)** باستخدام `local`، ولماذا تغنينا عن التكرار، مع أسلوب التسمية `camelCase` وتجنب خطأ `Unknown global` والإكمال التلقائي بـ `Tab`.',
  sections: [
    {
      heading: '1. تنظيم السكريبتات: خاصية `Enabled`، إعادة التسمية، وفتح سكريبت جديد (00:00 – 02:23)',
      body: `قبل كتابة أي متغير، يعلّمنا الفيديو عادة تنظيمية مهمة جداً: لو استمررنا بكتابة كل الدروس في نفس السكريبت فسيصبح طويلاً وفوضوياً بسرعة!
خطوات تنظيم سكريبتاتك في \`Roblox Studio\`:
- **تعطيل السكريبت القديم بدون حذفه:** حدّد السكريبت في \`Explorer\` ← انزل في \`Properties\` وأزل علامة الصح عن خاصية \`Enabled\`. لو ضغطت \`Play\` الآن، ==لن يطبع السكريبت المعطّل أي شيء في \`Output\`==.
- **إعادة التسمية (Rename):** اضغط \`Stop\`، ثم كليك يمين على السكريبت القديم ← **Rename** ← سمّه \`PrintingDataTypes\`.
- **إنشاء سكريبت الحلقة الجديدة:** اضغط \`+\` بجانب \`Workspace\` ← أضف \`Script\` عادياً ← أعد تسميته إلى \`Variables\`.
- **تنظيف التبويبات:** أغلق تبويب السكريبت القديم بعلامة \`X\` حتى تبقى شاشتك منظّمة بين تبويب اللعبة وتبويب \`Variables\`.`,
      techTip: `يمكنك الضغط على مفتاح \`F2\` بعد تحديد أي عنصر في \`Explorer\` لإعادة تسميته فوراً بدون الحاجة للضغط كليك يمين.`,
      gameUse: `تعطيل سكريبت مؤقتاً عبر \`Enabled = false\` طريقة سريعة يستخدمها المطورون لعزل المشاكل ومعرفة أي سكريبت يسبب خطأ في اللعبة دون حذف كوده.`
    },
    {
      heading: '2. ما هو المتغير (`Variable`) وكيف نكتبه؟ (02:24 – 05:18)',
      body: `المتغير بأبسط تعريف ممكن هو: **اسم يُشير إلى قيمة أخرى (Reference to another value)**.
عندما تربط اسماً بقيمة معيّنة، يصبح ذلك الاسم يتصرف كأنه القيمة نفسها في أي مكان تستخدمه فيه داخل السكريبت.

نحذف سطر \`print("Hello world!")\` الافتراضي ونكتب أول متغير لنا على السطر 1:
- نبدأ بكلمة \`local\` **بأحرف صغيرة** (سيُشرح دورها العميق لاحقاً في السلسلة، المهم الآن كتابتها دائماً قبل المتغير الجديد).
- ثم **اسم المتغير** من اختيارك (مثلاً \`myVariable\`).
- ثم علامة المساواة \`=\` التي تعني **تعيين وتخزين القيمة**.
- ثم **القيمة** على اليمين (أي نوع بيانات تعلمناه في الدرس #3: \`Number\` أو \`String\` أو \`Boolean\`).

وعندما تطبع \`print(myVariable)\` وتضغط \`Play\`، قد تتفاجأ أن \`Output\` يطبع \`100\` وليس كلمة \`myVariable\` — لأن \`myVariable\` مجرد مرجع يُشير إلى الرقم \`100\`!`,
      code: `-- تعريف متغير يُشير إلى الرقم 100 ثم طباعته:
local myVariable = 100
print(myVariable) -- يطبع 100 في Output (وليس كلمة myVariable!)`,
      warningTip: `انتبه للفرق الحاسم عند استخدام \`print()\`:
- \`print(myVariable)\` **بدون تنصيص** يطبع **قيمة المتغير** (\`100\`).
- \`print("myVariable")\` **داخل تنصيص** يطبع **النص الحرفي** \`myVariable\` فقط!`,
      gameUse: `المتغيرات هي ذاكرة لعبتك: \`local playerHealth = 100\` أو \`local weaponName = "Katana"\` أو \`local isVip = true\`.`
    },
    {
      heading: '3. قوة المتغيرات: تعديل واحد يغيّر الكود كله بدون تكرار (05:24 – 07:32)',
      body: `تخيّل أنك كتبت \`print(5)\` ثلاث مرات (أو عشرات المرات) في سكريبت واحد، ثم قررت تغيير الرقم إلى \`50\` — ستضطر لتعديل كل سطر يدوياً واحداً تلو الآخر!
أما عند استخدام متغير:
- تخزّن القيمة **في مكان واحد فقط** بالأعلى: \`local myVariable = 100\`.
- تستخدم \`print(myVariable)\` (يمكنك نسخ السطر ولصقه بـ \`Ctrl + C\` و \`Ctrl + V\`) ثلاث مرات فتطبع \`100\` ثلاث مرات.
- الآن عدّل الرقم في السطر الأول فقط من \`100\` إلى \`50\` وشغّل اللعبة — ==ستطبع الأسطر الثلاثة كلها \`50\` تلقائياً== من تعديل واحد فقط!`,
      code: `local myVariable = 50

-- تعديل السطر الأول فقط يحدّث نتيجة الأسطر الثلاثة معاً:
print(myVariable)
print(myVariable)
print(myVariable)`,
      techTip: `يمكنك أيضاً **تحديث قيمة نفس المتغير لاحقاً** داخل السكريبت **بدون** إعادة كتابة \`local\`:\n\`local coins = 100\` ثم لاحقاً \`coins = 150\`. (إعادة كتابة \`local\` تصنع متغيراً جديداً منفصلاً!).`,
      gameUse: `في أي لعبة حقيقية نضع ثوابت التوازن في أعلى السكريبت مثل \`local maxPlayers = 12\` أو \`local swordDamage = 25\`؛ فلو أردت تعديل صعوبة اللعبة لاحقاً تعدّل رقماً واحداً فقط.`
    },
    {
      heading: '4. تسمية `camelCase`، خطأ `Unknown global`، والإكمال التلقائي بـ `Tab` (07:33 – 08:50)',
      body: `لتنظيم أسماء المتغيرات بشكل احترافي، نتّبع أسلوب \`camelCase\`:
- **الحرف الأول من الكلمة الأولى** صغير (lowercase).
- **الحرف الأول من كل كلمة تالية** كبير (Uppercase) بدون أي مسافات، وبقية الحروف صغيرة — مثل تطوير الاسم في الفيديو من \`myVariable\` إلى \`myVariableIs50\`.

**ماذا يحدث عندما تغيّر اسم المتغير في السطر 1 فقط؟**
- ستظهر خطوط تحذير تحت أوامر \`print(myVariable)\` بالأسفل مع رسالة خطأ: **\`Unknown global 'myVariable'\`** — لأن الاسم القديم لم يعد معرّفاً!
- لتصليحها بسرعة بدون كتابة الاسم الطويل كاملاً: بمجرد أن تبدأ بكتابة \`myVariable\` وتظهر قائمة الاقتراحات في محرر روبلوكس، اضغط مفتاح \`Tab\` ليكملها المحرر عنك فوراً.`,
      code: `-- مثال الفيديو بعد إعادة تسمية المتغير بأسلوب camelCase:
local myVariableIs50 = 50

print(myVariableIs50)
print(myVariableIs50)
print(myVariableIs50)`,
      warningTip: `قواعد تسمية المتغيرات الصالحة في \`Luau\`:
- **ممنوع المسافات** داخل الاسم (اكتب \`playerWalkSpeed\` وليس \`player walk speed\`).
- **ممنوع البدء برقم** (اكتب \`level1\` وليس \`1level\`).
- **ممنوع استخدام الكلمات المحجوزة** مثل \`local\` أو \`true\` أو \`end\` كاسم متغير.`,
      gameUse: `الأسماء الواضحة بأسلوب \`camelCase\` تجعل كودك يُقرأ مثل الجمل الطبيعية، فلو عدت لمشروعك بعد أسابيع ستفهم فوراً ما يعنيه \`currentStamina\` مقارنة بـ \`x\`.`
    },
    {
      heading: '5. تحدي نهاية الفيديو (`Learning Objective`) (08:51 – 09:38)',
      body: `في نهاية الحلقة يطلب منك الشارح توسيع التجربة لتشمل كل أنواع البيانات التي تعلمتها في الدرس #3 وليس الأرقام فقط:
- أنشئ عدة متغيرات باستخدام \`local\` وبأسماء واضحة بأسلوب \`camelCase\`.
- اجعلها تحمل **أنواع بيانات مختلفة**: نصاً \`String\`، رقماً \`Number\`، وقيمة منطقية \`Boolean\` (\`true\` أو \`false\`).
- اطبع كل متغير باستخدام \`print()\` وتأكّد من ظهور قيمه الصحيحة في \`Output\`. *(طبّق هذا التحدي مباشرة في سؤال الكود الحر في الكويز بالأسفل!)*`,
      code: `-- مثال متكامل لتحدي نهاية الفيديو الرابع:
local playerName = "Ahmad"
local playerHealth = 100
local isGameActive = true

print(playerName)
print(playerHealth)
print(isGameActive)`,
      gameUse: `بعد إتقان المتغيرات اليوم، أصبحت جاهزاً لكسر **بوابة التحدي #1 (Roadblock #1)** بمشاريع حقيقية، ثم الانتقال لتعديل خصائص الأجسام (\`Properties\`) برمجياً في الدرس #5!`
    }
  ],
  unlocks: [
    {
      id: 'tool-local-var',
      name: 'local name = value',
      category: 'Syntax',
      desc: 'إنشاء متغير محلي يُشير إلى قيمة (`Number`, `String`, `Boolean`) لتسهيل استخدامها وتعديلها من مكان واحد.',
      example: 'local score = 100\nprint(score)'
    },
    {
      id: 'tool-camelcase',
      name: 'camelCase Naming',
      category: 'Patterns',
      desc: 'أسلوب تسمية احترافي: الحرف الأول صغير ثم الحرف الأول من كل كلمة تالية كبير بدون مسافات.',
      example: 'local myVariableIs50 = 50\nlocal playerMaxHealth = 100'
    },
    {
      id: 'tool-script-enabled',
      name: 'Script.Enabled',
      category: 'Properties',
      desc: 'خاصية منطقية (`Boolean`) في `Properties` لتعطيل السكريبت مؤقتاً بدون حذفه عند تشغيل `Play`.',
      example: '-- في Properties: أزل الصح عن Enabled لتعطيل السكريبت'
    },
    {
      id: 'tool-unknown-global',
      name: 'Unknown global Error',
      category: 'Syntax',
      desc: 'خطأ يظهر عند محاولة استخدام اسم متغير غير معرّف أو بعد تغيير اسمه دون تحديث بقية الأسطر.',
      example: '-- لو غيّرت local score إلى local coins\n-- يجب تحديث print(score) إلى print(coins)'
    },
    {
      id: 'tool-tab-autocomplete',
      name: 'Tab Autocomplete',
      category: 'Studio UI',
      desc: 'اضغط مفتاح `Tab` أثناء كتابة اسم المتغير ليُكمله محرر `Roblox Studio` تلقائياً بدون أخطاء إملائية.',
      example: '-- اكتب myVar ثم اضغط Tab لإكمال myVariableIs50'
    },
    {
      id: 'tool-var-reassign',
      name: 'Variable Reassignment',
      category: 'Patterns',
      desc: 'تحديث قيمة متغير موجود مسبقاً بكتابة اسمه و `=` والقيمة الجديدة بدون إعادة كتابة `local`.',
      example: 'local hp = 100\nhp = 75\nprint(hp) -- 75'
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
      explanation: 'صحيح! السطر الثاني حدّث قيمة `myVariable` من `100` إلى `50` قبل تنفيذ `print()`، لذلك الناتج هو `50`.',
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
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق هدف الفيديو الرابع: عرّف **3 متغيرات** باستخدام \`local\` لأنواع البيانات الثلاثة واطبعها كلها بـ \`print()\`:
- متغير يحمل نصاً \`String\` (مثل اسم لاعب).
- متغير يحمل رقماً \`Number\` (مثل الصحة أو العملات).
- متغير يحمل قيمة منطقية \`Boolean\` (\`true\` أو \`false\`).`,
      starterCode: `-- عرّف 3 متغيرات (String, Number, Boolean) واطبعها هنا\n`,
      hint: 'مثال: `local name = "Ahmad"` و `local hp = 100` و `local alive = true` ثم اطبع كل متغير بـ `print()`.',
      validate: (res) => {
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
    },
    {
      id: 'q6',
      type: 'fill',
      badge: 'تنظيم السكريبتات وحل الأخطاء',
      prompt: 'طابق كل موقف من الفيديو الرابع بالتصرف أو التفسير الصحيح:',
      items: [
        { label: 'إزالة الصح عن Script.Enabled', answer: 'إيقاف تشغيل السكريبت مؤقتاً بدون حذفه' },
        { label: 'تغيير اسم المتغير في السطر 1 فقط', answer: 'يظهر خطأ Unknown global في أسطر print القديمة' },
        { label: 'الضغط على Tab عند ظهور الاقتراح', answer: 'إكمال اسم المتغير تلقائياً بسرعة وبدون أخطاء' },
        { label: 'تغيير قيمة المتغير من 100 إلى 50', answer: 'تحديث الناتج في كل أسطر print المرتبطة به تلقائياً' }
      ],
      choices: [
        'إيقاف تشغيل السكريبت مؤقتاً بدون حذفه',
        'يظهر خطأ Unknown global في أسطر print القديمة',
        'إكمال اسم المتغير تلقائياً بسرعة وبدون أخطاء',
        'تحديث الناتج في كل أسطر print المرتبطة به تلقائياً'
      ],
      explanation: 'ممتاز! الآن أنهيت الدروس الأربعة الأولى بالكامل وأصبحت جاهزاً لبوابة التحدي #1 ثم الدرس #5 (Properties)!'
    }
  ]
};
