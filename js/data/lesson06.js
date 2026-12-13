'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-06'] = {
  id: 'lesson-06',
  number: 6,
  title: 'Functions — الدوال وتنظيم الكود بدون تكرار',
  videoUrl: 'https://www.youtube.com/watch?v=f7aFVY5lCW4',
  summary: 'في هذه الحلقة نتعلم واحداً من أهم مفاهيم البرمجة: **الدوال (`Functions`)**. نرى أولاً مشكلة تكرار الأسطر عند تعديل الخصائص، ثم نبني أول دالة باستخدام `local function ... end`، ونفهم الإزاحة (`Indentation`)، والفرق الحاسم بين **تعريف الدالة** و**استدعائها (`Calling`)**، مع اختصارات المحرر (`Ctrl + C / V / X / A`) ومثال `printABC()`.',
  sections: [
    {
      heading: '1. لماذا نحتاج الدوال؟ (مشكلة التكرار + اختصارات النسخ واللصق) (00:00 – 02:50)',
      body: `نبدأ بتنظيم مشروعنا كالمعتاد: نعطّل سكريبت \`Properties\` من الدرس السابق، ونضيف \`Script\` جديداً داخل \`Workspace\` باسم \`Functions\`.
تخيّل هذا السيناريو من الفيديو:
- نعرّف مرجعاً للأرضية: \`local myBaseplate = game.Workspace.Baseplate\`.
- نريد تغيير \`Transparency\` إلى \`1\` ثم \`0.5\` ثم \`0\` (3 أسطر).
- ماذا لو أردنا تكرار هذه العملية 3 مرات؟ بنسخ الأسطر الثلاثة بـ \`Ctrl + C\` ولصقها بـ \`Ctrl + V\` سنصل فوراً إلى 6 ثم 9 ثم عشرات الأسطر المكررة!
- **الحل الاحترافي:** نستخدم **الدالة (\`Function\`)** — وهي ==كتلة تجمع عدة أسطر من الكود وتُشغَّل كلها بسطر واحد فقط== في أي وقت نحتاجها.`,
      code: `-- بدون دوال: تكرار ممل يصعب تعديله لاحقاً
local myBaseplate = game.Workspace.Baseplate
myBaseplate.Transparency = 1
myBaseplate.Transparency = 0.5
myBaseplate.Transparency = 0
-- تخيل تكرار هذه الأسطر 10 مرات في لعبتك!`,
      techTip: `**اختصارات سريعة ذكرها الفيديو داخل المحرر:**
- \`Ctrl + C\` نسخ (Copy)
- \`Ctrl + V\` لصق (Paste)
- \`Ctrl + X\` قص (Cut)
- \`Ctrl + A\` تحديد الكل (Select All)
- \`Ctrl + Z\` تراجع (Undo)`,
      gameUse: `في الألعاب الحقيقية نكرر نفس العمليات مئات المرات (مثل إعطاء نقاط للاعب، تشغيل صوت انفجار، أو فتح باب) — بدون دوال سيصبح كود اللعبة مستحيل الصيانة.`
    },
    {
      heading: '2. كيف نكتب دالة (`local function ... end`) ومفهوم الإزاحة (02:51 – 04:55)',
      body: `لبناء أول دالة لنا في \`Luau\`، نكتب الصيغة التالية بالترتيب:
- كلمة \`local\` ثم مسافة ثم كلمة \`function\` **بأحرف صغيرة**.
- **اسم الدالة** بأسلوب \`camelCase\` (مثل \`changeTransparency\`).
- قوسين مفتوح ومغلق \`()\` ثم نضغط \`Enter\`.
- سيضيف \`Roblox Studio\` كلمة \`end\` تلقائياً ويضع **إزاحة (Indentation)** للداخل؛ أي سطر مكتوب داخل هذه الإزاحة بين \`function\` و \`end\` يُعتبر جزءاً من الدالة.
- نستخدم \`Ctrl + X\` لقص أسطر تعديل الشفافية ثم \`Ctrl + V\` للصقها داخل الدالة.`,
      code: `local myBaseplate = game.Workspace.Baseplate

local function changeTransparency()
  myBaseplate.Transparency = 1
  myBaseplate.Transparency = 0.5
  myBaseplate.Transparency = 0
end`,
      warningTip: `لا تنسَ كلمة \`end\` لإغلاق الدالة، وحافظ على الإزاحة (\`Indentation\`) داخلها حتى يبقى كودك واضحاً وسهل القراءة.`,
      gameUse: `تنظيم الأوامر داخل دوال بأسماء واضحة مثل \`openDoor()\` أو \`healPlayer()\` يجعل أي مبرمج يفهم وظيفة كودك من أول نظرة.`
    },
    {
      heading: '3. الفخ الأشهر للمبتدئين: تعريف الدالة ≠ تشغيلها! (04:56 – 06:35)',
      body: `لو ضغطت \`Play\` مباشرة بعد كتابة الدالة في الخطوة السابقة، ==لن يحدث أي تغيير في \`Baseplate\`==!
لماذا؟ لأننا **عرّفنا (Created)** الدالة فقط، ولم **نستدعِها (Call)** بعد!
- **لاستدعاء الدالة وتشغيلها:** نكتب اسمها متبوعاً بقوسين \`()\` خارج جسم الدالة، مثل: \`changeTransparency()\`.
- بمجرد استدعائها، ينفذ المحرك كل الأسطر الموجودة بداخلها بالترتيب.
- وإذا أردت تشغيلها مرتين أو ثلاثاً، يكفي كتابة \`changeTransparency()\` في سطر جديد — سطر واحد يعادل نسخ 5 أسطر كاملة!`,
      code: `local myBaseplate = game.Workspace.Baseplate

local function changeTransparency()
  myBaseplate.Transparency = 1
  myBaseplate.Transparency = 0.5
  myBaseplate.Transparency = 0
  myBaseplate.Transparency = 1
  myBaseplate.Transparency = 0.5
end

-- استدعاء الدالة لتعمل فعلياً:
changeTransparency()
changeTransparency()`,
      warningTip: `تذكّر دائماً:
- **كتابة \`changeTransparency\` بدون أقواس \`()\`** لا تشغّل الدالة!
- **يجب استدعاء الدالة بعد تعريفها** (أسفل كلمة \`end\`) لأن \`Luau\` تقرأ السكريبت من الأعلى للأسفل.`,
      gameUse: `فصل التعريف عن الاستدعاء هو ما يسمح لك لاحقاً بربط الدالة بزر أو لمس \`Part\`، فلا تعمل إلا في اللحظة التي يضغط فيها اللاعب.`
    },
    {
      heading: '4. مثال تطبيقي واضح: دالة `printABC()` (06:36 – 08:01)',
      body: `لرؤية أثر الاستدعاء المتكرر بوضوح في نافذة \`Output\`، يمسح الفيديو الكود السابق (\`Ctrl + A\` ثم \`Backspace\`) ويبني دالة بسيطة تطبع الحروف \`A\` و \`B\` و \`C\`:
- نعرّف \`local function printABC()\` وبداخلها 3 أوامر \`print()\`.
- نستدعي \`printABC()\` ثلاث مرات تحتها.
- عند التشغيل سيظهر في \`Output\` تسع رسائل: \`A, B, C\` تتكرر 3 مرات كاملة بالترتيب!`,
      code: `local function printABC()
  print("A")
  print("B")
  print("C")
end

-- استدعاء الدالة 3 مرات يطبع A, B, C ثلاث مرات (9 أسطر في Output):
printABC()
printABC()
printABC()`,
      techTip: `في الحلقات القادمة ستتعلم كيف تمرر **مدخلات (Parameters)** داخل القوسين \`()\` لتصبح نفس الدالة أكثر مرونة (مثل \`printMessage("Hello")\`).`,
      gameUse: `دوال مثل \`printABC()\` هي نفس الفكرة التي ستبني بها دالة \`resetRound()\` التي تعيد تهيئة الجولة في لعبتك كلما انتهى الوقت.`
    },
    {
      heading: '5. تحدي نهاية الفيديو (`Learning Objective`) (08:02 – 08:36)',
      body: `في نهاية الحلقة يطلب منك الشارح تطبيق ما تعلمته بإنشاء دوال خاصة بك تقوم بمهام مختلفة:
- أنشئ دالة تغيّر خصائص قطعة \`Part\` (مثل تغيير \`Material\` و \`Transparency\` و \`CastShadow\`) ثم استدعِها.
- أو أنشئ دالة تطبع سلسلة رسائل واستدعِها أكثر من مرة.
- *(جرّب تنفيذ هذا التحدي مباشرة في سؤال الكود الحر في الكويز بالأسفل!)*`,
      code: `local part = game.Workspace.Part

local function makeMagicPart()
  part.Material = "Neon"
  part.Transparency = 0.5
  print("Magic Part Ready!")
end

makeMagicPart()`,
      gameUse: `بإتقانك للدوال اليوم، أصبحت قادراً على كتابة كود منظّم وقابل لإعادة الاستخدام، ومستعداً تماماً للدرس القادم (**Parameters, Math, & Returns — الباراميترات والرياضيات والإرجاع**) لتجعل دوالك تستقبل قيماً وتُرجع نتائج!`
    }
  ],
  unlocks: [
    {
      id: 'tool-local-function',
      name: 'local function name() ... end',
      category: 'Syntax',
      desc: 'تعريف دالة محلية تجمع عدة أوامر داخل كتلة واحدة قابلة لإعادة الاستخدام في أي وقت.',
      example: 'local function sayHi()\n  print("Hi!")\nend'
    },
    {
      id: 'tool-function-call',
      name: 'functionName() (Calling)',
      category: 'Functions',
      desc: 'استدعاء الدالة لتنفيذ الأوامر بداخلها؛ بدون كتابة الاسم مع القوسين `()` لن تعمل الدالة.',
      example: 'sayHi()\nsayHi()'
    },
    {
      id: 'tool-indentation',
      name: 'Indentation (الإزاحة)',
      category: 'Patterns',
      desc: 'ترك مسافة بادئة للأوامر داخل الدالة بين `function` و `end` لتوضيح تبعيتها وتسهيل قراءة الكود.',
      example: 'local function test()\n  print("Inside!")\nend'
    },
    {
      id: 'tool-dry-pattern',
      name: 'Code Reuse (تجنب التكرار)',
      category: 'Patterns',
      desc: 'وضع الأوامر المتكررة داخل دالة واحدة واستدعائها بسطر واحد بدل نسخ ولصق نفس الكود في كل مكان.',
      example: 'changeTransparency()\nchangeTransparency()'
    },
    {
      id: 'tool-editor-shortcuts',
      name: 'Ctrl + C / V / X / A',
      category: 'Studio UI',
      desc: 'اختصارات التحرير الأساسية في محرر ستوديو: النسخ (`C`)، اللصق (`V`)، القص (`X`)، وتحديد الكل (`A`).',
      example: '-- Ctrl+A ثم Backspace لمسح محتوى السكريبت بسرعة'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'شغّلت هذا السكريبت بالضبط في `Roblox Studio`. ماذا سيظهر داخل نافذة `Output`؟',
      code: `local function greet()
  print("Hello!")
  print("Welcome!")
end`,
      options: [
        'سيطبع `Hello!` ثم `Welcome!`',
        'لن يطبع شيئاً أبداً لأننا عرّفنا الدالة ولم نستدعِها',
        'سيطبع كلمة `greet` فقط',
        'سيظهر خطأ أحمر في `Output`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! تعريف الدالة وحده لا يشغّلها — يجب استدعاؤها بكتابة `greet()` أسفل كلمة `end`.',
      wrongHint: 'ابحث في الكود: هل يوجد سطر يستدعي الدالة `greet()` خارج `function ... end`؟'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'كم عدد الرسائل (الأسطر) التي ستُطبع في `Output` عند تشغيل هذا الكود؟',
      code: `local function printABC()
  print("A")
  print("B")
  print("C")
end

printABC()
printABC()`,
      options: [
        '3 أسطر (`A`, `B`, `C` مرة واحدة)',
        '6 أسطر (`A`, `B`, `C` مرتين بالترتيب)',
        '2 سطر فقط',
        '0 — لن يُطبع شيء'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! كل استدعاء لـ `printABC()` يطبع 3 أسطر، واستدعاؤها مرتين يطبع 6 أسطر بالترتيب (`A, B, C, A, B, C`).',
      wrongHint: 'كم سطر `print` داخل الدالة؟ وكم مرة تم استدعاء `printABC()`؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج كتب دالة \`sayReady\` لكنها لم تطبع شيئاً عند التشغيل لأنه نسي إغلاقها بـ \`end\` أو لم يستدعِها بشكل صحيح.
صلّح الكود حتى تطبع \`"Ready!"\` في \`Output\`:`,
      starterCode: `local function sayReady()
  print("Ready!")
end

sayReady`,
      hint: 'لتشغيل الدالة يجب وضع القوسين `()` بعد اسمها: `sayReady()`.',
      validate: (res, code) => {
        const flat = res.printEvents.flat();
        const ok = flat.some(p => p.type === 'string' && String(p.value).toLowerCase().includes('ready'));
        const hasFn = /\bfunction\s+sayReady\s*\(/.test(code);
        if (ok && hasFn) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! أضفت القوسين `sayReady()` واشتغلت الدالة بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من استدعاء الدالة عبر `sayReady()` مع القوسين.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم والاختصارات',
      prompt: 'طابق كل عنصر من الفيديو السادس بدوره الصحيح:',
      items: [
        { label: 'local function myFunc() ... end', answer: 'تعريف دالة محلية جديدة' },
        { label: 'myFunc()', answer: 'استدعاء الدالة لتنفيذ الكود بداخلها' },
        { label: 'Ctrl + X', answer: 'قص السطر المحدد (Cut)' },
        { label: 'Ctrl + A', answer: 'تحديد كامل كود السكريبت (Select All)' }
      ],
      choices: [
        'تعريف دالة محلية جديدة',
        'استدعاء الدالة لتنفيذ الكود بداخلها',
        'قص السطر المحدد (Cut)',
        'تحديد كامل كود السكريبت (Select All)'
      ],
      explanation: 'رائع! أتقنت صياغة الدوال واختصارات المحرر الأساسية.'
    },
    {
      id: 'q5',
      type: 'order',
      badge: 'رتّب الكود الصحيح',
      prompt: 'رتّب الأسطر التالية لتعريف دالة `setupPart` بشكل صحيح ثم استدعائها:',
      lines: [
        { id: 'f3', text: '  part.Transparency = 0.5' },
        { id: 'f1', text: 'local part = game.Workspace.Part' },
        { id: 'f5', text: 'setupPart()' },
        { id: 'f2', text: 'local function setupPart()' },
        { id: 'f4', text: 'end' }
      ],
      correctOrder: ['f1', 'f2', 'f3', 'f4', 'f5'],
      explanation: 'ترتيب مثالي 100%! نعرّف المرجع، ثم نعرّف الدالة، ثم نغلقها بـ `end`، ثم نستدعيها.'
    },
    {
      id: 'q6',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق هدف الفيديو السادس:
- عرّف دالة محلية باسم \`stylePart\` باستخدام \`local function stylePart()\`.
- بداخلها: غيّر \`game.Workspace.Part.Material\` إلى \`"Neon"\` و \`game.Workspace.Part.Transparency\` إلى \`0.5\` واطبع رسالة في \`Output\`.
- **استدعِ الدالة** \`stylePart()\` حتى تتنفذ فعلياً!`,
      starterCode: `-- عرّف دالة stylePart واستدعِها هنا\n`,
      hint: 'local function stylePart() ... end ثم في السطر الأخير اكتب stylePart()',
      validate: (res, code) => {
        const p = res.workspace.Part;
        const hasFn = /\blocal\s+function\s+stylePart\s*\(\s*\)/.test(code);
        const called = /\bstylePart\s*\(\s*\)/.test(code.replace(/local\s+function\s+stylePart\s*\(\s*\)/, ''));
        const mOk = p.Material === 'Neon';
        const tOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.5) < 0.001;
        const printed = res.outputs.length > 0;
        const missing = [];
        if (!hasFn) missing.push('تعريف `local function stylePart()`');
        if (!called) missing.push('استدعاء `stylePart()`');
        if (!mOk) missing.push('`Material = "Neon"`');
        if (!tOk) missing.push('`Transparency = 0.5`');
        if (!printed) missing.push('طباعة رسالة بـ `print()` داخل الدالة');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! عرّفت الدالة `stylePart` واستدعيتها ونفّذت كل التعديلات بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
