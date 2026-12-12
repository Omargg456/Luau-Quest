'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-11'] = {
  id: 'lesson-11',
  number: 11,
  title: 'Loops — الحلقات التكرارية (for / while / task.wait)',
  videoUrl: 'https://www.youtube.com/watch?v=sipD9pFL2lU',
  summary: 'في هذه الحلقة نتقن أحد أهم أركان البرمجة: **الحلقات التكرارية (`Loops`)** لتكرار الأوامر تلقائياً بدون نسخ ولصق! نتعلم **حلقة `for` الرقمية** (البداية، النهاية، الخطوة، والعدّ التنازلي)، **حلقة `while`** مع التحذير من الحلقات اللانهائية، **الحلقات المتداخلة (`Nested Loops`)**، ومشروع تلوين `Baseplate` تلقائياً باستخدام `BrickColor.new()` و `task.wait()`.',
  sections: [
    {
      heading: '1. لماذا نحتاج الحلقات (`Loops`)؟ وحلقة `for` الرقمية (00:00 – 05:29)',
      body: `نبدأ بتعطيل سكريبت الحلقة السابقة وإنشاء \`Script\` جديد داخل \`Workspace\` باسم \`Loops\`.
لو أردت طباعة 3 جمل (\`Statement 1, 2, 3\`) خمس مرات، فنسخها ولصقها سيأخذ عشرات الأسطر!
**الحل:** **حلقة \`for\` (\`for Loop\`)** عندما نعرف بالضبط **كم مرة** نريد تكرار الكود:
- نكتب \`for\` ثم اسم **متغير العداد (\`Counter\`)** (مثلاً \`myCounter\` أو \`i\`) ثم \`=\` ثم **3 أرقام** مفصولة بفواصل:
  - **قيمة البداية (Start):** مثل \`1\`.
  - **قيمة النهاية (End):** مثل \`5\`.
  - **قيمة الزيادة / الخطوة (Increment):** مثل \`1\` (كم يزيد العداد في كل دورة).
- نختم السطر بكلمة \`do\` (وليس \`then\`!)، ثم نكتب الأوامر بداخلها وتُغلق بـ \`end\`.`,
      code: `-- حلقة for تطبع 3 جمل 5 مرات تلقائياً (من 1 إلى 5 بخطوة +1):
for myCounter = 1, 5, 1 do
  print("Statement 1")
  print("Statement 2")
  print("Statement 3")
end`,
      techTip: `إذا كانت الخطوة تساوي \`1\`، يمكنك اختصار الحلقة وكتابة \`for i = 1, 5 do\` مباشرة لأن \`Luau\` تفترض الخطوة \`1\` افتراضياً!`,
      gameUse: `تُستخدم حلقة \`for\` لعدّاد تنازلي قبل بدء الجولة (\`10..1\`)، أو لتوليد 20 عملة ذهبية في الخريطة تلقائياً.`
    },
    {
      heading: '2. حلقة `while` وفخ الحلقة اللانهائية (`Infinite Loop`) (05:30 – 09:05)',
      body: `النوع الثاني هو **حلقة \`while\` (\`while Loop\`)** وتُستخدم عندما **لا نعرف عدد التكرارات مسبقاً**، بل نريد استمرار التكرار طالما شرط معيّن يساوي \`true\`:
- نعرّف متغير العداد **قبل** الحلقة: \`local myWhileCounter = 1\`.
- نكتب \`while myWhileCounter <= 5 do\` ثم الأوامر.
- **الخطوة الحاسمة:** داخل حلقة \`while\` ==يجب أن تحدّث قيمة العداد بنفسك== (\`myWhileCounter = myWhileCounter + 1\` أو \`myWhileCounter += 1\`)!
- إذا نسيت تحديث العداد، سيبقى \`1\` للأبد ولن ينتهي الشرط أبداً مما يسبب **حلقة لا نهائية (Infinite Loop)** تجمّد اللعبة!`,
      code: `local myWhileCounter = 1

while myWhileCounter <= 5 do
  print("Loop iteration:", myWhileCounter)
  myWhileCounter = myWhileCounter + 1 -- ضروري جداً لمنع التجميد!
end`,
      warningTip: `احذر! نسيان زيادة العداد (أو نسيان \`task.wait()\`) داخل \`while\` يسبب حلقة لا نهائية تجمّد \`Roblox Studio\` فوراً.`,
      gameUse: `تُستخدم \`while\` في الأنظمة المستمرة مثل: \`while isGameRunning do\` لتحديث مؤقت الجولة، أو \`while bossHealth > 0 do\` لإطلاق هجمات الزعيم.`
    },
    {
      heading: '3. العدّ التنازلي (`Decrement`) والخطوات المخصصة (09:10 – 11:10)',
      body: `يمكنك التحكم بالعداد في حلقة \`for\` بحرية كاملة:
- **العدّ التنازلي (للخلف):** ابدأ بالرقم الأكبر، ثم الأصغر، ثم خطوة **سالبة** مثل \`-1\`: \`for i = 5, 1, -1 do\`.
- **خطوات أكبر من 1:** مثل البدء من \`2\` إلى \`6\` بخطوة \`2\` (\`for i = 2, 6, 2 do\`) فتعمل الحلقة 3 مرات فقط (\`2\` ثم \`4\` ثم \`6\`).`,
      code: `-- عدّ تنازلي من 5 إلى 1 (خطوة -1):
for i = 5, 1, -1 do
  print("Countdown:", i)
end

-- القفز بخطوة +2 (2، 4، 6):
for i = 2, 6, 2 do
  print("Even:", i)
end`,
      gameUse: `العدّ التنازلي (\`for i = 10, 1, -1 do\`) مع \`task.wait(1)\` هو الطريقة القياسية لبناء مؤقت بدء المباراة في ألعاب روبلوكس!`
    },
    {
      heading: '4. الحلقات المتداخلة (`Nested Loops`) (11:11 – 12:48)',
      body: `يمكنك وضع **حلقة داخل حلقة أخرى** (تُسمى **\`Nested Loops\`**):
- في كل دورة واحدة للحلقة الخارجية، تنفّذ الحلقة الداخلية **كامل دوراتها** من البداية للنهاية!
- في مثال الفيديو: الحلقة الخارجية تطبع \`"A"\` من 1 إلى 5، وبداخلها حلقة تطبع \`"B"\` خمس مرات — فيطبع \`A\` مرة ثم \`B\` خمس مرات، ثم \`A\` الثانية ثم \`B\` خمس مرات، وهكذا!`,
      code: `for outer = 1, 3, 1 do
  print("A")
  for inner = 1, 2, 1 do
    print("B")
  end
end
-- الناتج: A, B, B, A, B, B, A, B, B`,
      gameUse: `الحلقات المتداخلة تُستخدم لبناء الشبكات (Grids) مثل خريطة من صفوف وأعمدة (10×10 بلاطات) أو موجات الأعداء (5 موجات، في كل موجة 10 أعداء).`
    },
    {
      heading: '5. مشروع عملي: تغيير لون `Baseplate` باستخدام `BrickColor.new()` و `task.wait()` (12:49 – 17:41)',
      body: `لأن الحلقات تنفّذ الأوامر بسرعة فائقة جداً (في أجزاء من الملي ثانية)، لو غيّرت لون قطعة 3 مرات داخل حلقة بدون انتظار لن ترى إلا اللون الأخير!
- **الحل:** نستخدم دالة \`task.wait(seconds)\` من مكتبة \`task\` لإيقاف السكريبت مؤقتاً لعدد محدد من الثواني (مثلاً \`task.wait(1)\` = ثانية واحدة) قبل الانتقال للسطر التالي.
- ولتغيير اللون نستخدم \`BrickColor.new("ColorName")\` مع مطابقة اسم اللون بدقة (مثل \`"Toothpaste"\`، \`"Really red"\`، \`"Gold"\`).
- **مهم:** نضع \`task.wait(1)\` أيضاً بعد آخر لون داخل الحلقة حتى لا يقفز فوراً للون الأول في الدورة التالية!`,
      code: `local baseplate = game.Workspace.Baseplate

for myCounter = 1, 10, 1 do
  baseplate.BrickColor = BrickColor.new("Toothpaste")
  task.wait(1)
  baseplate.BrickColor = BrickColor.new("Really red")
  task.wait(1)
  baseplate.BrickColor = BrickColor.new("Gold")
  task.wait(1)
end`,
      gameUse: `دمج الحلقات مع \`task.wait()\` و \`BrickColor.new()\` يصنع أضواء الديسكو، إشارات المرور، منصات الأوبي التي تختفي وتظهر كل ثانيتين، والعدّ التنازلي للسباقات.`
    }
  ],
  unlocks: [
    {
      id: 'tool-for-loop',
      name: 'for i = start, stop, step do ... end',
      category: 'Syntax',
      desc: 'حلقة تكرارية لعدد محدد من المرات (تصاعدياً بخطوة موجبة أو تنازلياً بخطوة سالبة مثل `-1`).',
      example: 'for i = 1, 5, 1 do\n  print(i)\nend'
    },
    {
      id: 'tool-while-loop',
      name: 'while condition do ... end',
      category: 'Syntax',
      desc: 'حلقة تستمر بالتكرار طالما الشرط يساوي `true` (تذكر دائماً تحديث العداد لتجنب التجميد!).',
      example: 'local i = 1\nwhile i <= 5 do\n  print(i)\n  i = i + 1\nend'
    },
    {
      id: 'tool-nested-loops',
      name: 'Nested Loops (حلقات متداخلة)',
      category: 'Patterns',
      desc: 'وضع حلقة داخل حلقة أخرى؛ لكل دورة خارجية تكتمل جميع دورات الحلقة الداخلية.',
      example: 'for r = 1, 3 do\n  for c = 1, 3 do\n    print(r, c)\n  end\nend'
    },
    {
      id: 'tool-task-wait',
      name: 'task.wait(seconds)',
      category: 'Functions',
      desc: 'إيقاف تنفيذ السكريبت مؤقتاً لعدد محدد من الثواني قبل الانتقال للسطر التالي.',
      example: 'print("3")\ntask.wait(1)\nprint("2")'
    },
    {
      id: 'tool-brickcolor-new',
      name: 'BrickColor.new("Name")',
      category: 'Properties',
      desc: 'إنشاء لون قياسي من ألوان روبلوكس لتعيينه على خاصية `BrickColor` للقطع.',
      example: 'workspace.Part.BrickColor = BrickColor.new("Really red")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'كم مرة ستطبع هذه الحلقة؟ وما هي الأرقام التي ستظهر في `Output`؟',
      code: `for i = 2, 6, 2 do
  print(i)
end`,
      options: [
        '5 مرات (`2, 3, 4, 5, 6`)',
        '3 مرات (`2, 4, 6`)',
        '6 مرات (`1, 2, 3, 4, 5, 6`)',
        'مرتين فقط (`2, 4`)'
      ],
      correctIndex: 1,
      explanation: 'صحيح! تبدأ من `2` وتزيد بمقدار `2` في كل دورة (`2` ← `4` ← `6`) فتعمل 3 مرات.',
      wrongHint: 'انتبه للرقم الثالث (الخطوة = `2`): ابدأ من `2` وأضف `2` في كل مرة حتى تصل إلى `6`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الذي سيحدث إذا نسيت كتابة `myWhileCounter = myWhileCounter + 1` داخل حلقة `while myWhileCounter <= 5 do`؟',
      options: [
        'ستزيد روبلوكس العداد تلقائياً بمقدار 1',
        'ستتوقف الحلقة بعد دورة واحدة فقط',
        'ستحدث حلقة لا نهائية (Infinite Loop) لأن الشرط سيبقى `true` للأبد مما يجمّد اللعبة',
        'سيتحول لون `Baseplate` إلى الأحمر'
      ],
      correctIndex: 2,
      explanation: 'ممتاز! على عكس حلقة `for` التي تزيد العداد تلقائياً، في حلقة `while` يجب أن تحدّث العداد بنفسك وإلا ستتجمّد اللعبة.',
      wrongHint: 'تذكّر تحذير الفيديو في حلقة `while`: هل تتغير قيمة `1` تلقائياً إذا لم نحدثها؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد عدّاً تنازلياً من \`3\` إلى \`1\`، لكنه نسي الإشارة السالبة في الخطوة فصارت \`1\` بدل \`-1\` ولم تعمل الحلقة!
صلّح الكود ليطبع \`3\` ثم \`2\` ثم \`1\`:`,
      starterCode: `for i = 3, 1, 1 do
  print(i)
end`,
      hint: 'في العدّ التنازلي يجب أن تكون الخطوة سالبة: `for i = 3, 1, -1 do`.',
      validate: (res) => {
        const nums = res.printEvents.flat().filter(p => p.type === 'number').map(p => p.value);
        if (nums.length === 3 && nums[0] === 3 && nums[1] === 2 && nums[2] === 1) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! غيّرت الخطوة إلى `-1` وطبع العدّ التنازلي `3, 2, 1` بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'المطلوب طباعة `3` ثم `2` ثم `1` بالترتيب باستخدام خطوة `-1`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أنواع الحلقات والأدوات',
      prompt: 'طابق كل أداة من الفيديو الحادي عشر بدورها الصحيح:',
      items: [
        { label: 'for i = 1, 5, 1 do', answer: 'تكرار لعدد محدد ومعروف من المرات' },
        { label: 'while condition do', answer: 'تكرار غير محدد يستمر طالما الشرط true' },
        { label: 'task.wait(1)', answer: 'إيقاف السكريبت ثانية واحدة قبل السطر التالي' },
        { label: 'BrickColor.new("Gold")', answer: 'إنشاء لون روبلوكس لتغيير لون Part' }
      ],
      choices: [
        'تكرار لعدد محدد ومعروف من المرات',
        'تكرار غير محدد يستمر طالما الشرط true',
        'إيقاف السكريبت ثانية واحدة قبل السطر التالي',
        'إنشاء لون روبلوكس لتغيير لون Part'
      ],
      explanation: 'رائع! أتقنت الفروق بين `for` و `while` واستخدام `task.wait` و `BrickColor.new`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق ما تعلمته في الفيديو الحادي عشر:
- اكتب حلقة \`for\` تعدّ من \`1\` إلى \`4\` وتطبع رقم العداد في كل دورة.
- بعد الحلقة (أو بداخلها)، غيّر \`game.Workspace.Part.BrickColor\` إلى \`BrickColor.new("Really red")\`.`,
      starterCode: `-- اكتب حلقة for من 1 إلى 4 وغيّر لون game.Workspace.Part\n`,
      hint: 'for i = 1, 4, 1 do print(i) end ثم game.Workspace.Part.BrickColor = BrickColor.new("Really red")',
      validate: (res, code) => {
        const hasFor = /\bfor\b/.test(code);
        const nums = res.printEvents.flat().filter(p => p.type === 'number').map(p => p.value);
        const countOk = nums.includes(1) && nums.includes(2) && nums.includes(3) && nums.includes(4);
        const colOk = res.workspace.Part.BrickColor === 'Really red';
        const missing = [];
        if (!hasFor) missing.push('استخدام حلقة `for`');
        if (!countOk) missing.push('طباعة الأرقام `1, 2, 3, 4`');
        if (!colOk) missing.push('تغيير `BrickColor` إلى `BrickColor.new("Really red")`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! نفّذت حلقة `for` وغيّرت `BrickColor` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
