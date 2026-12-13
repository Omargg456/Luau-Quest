'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-08'] = {
  id: 'adv-08',
  number: 8,
  title: 'Coroutines — المسارات المتعددة والتحكم الدقيق (create / resume / wrap / yield / close)',
  videoUrl: 'https://www.youtube.com/watch?v=IyOCe716sZ0',
  summary: 'في الحلقة الثامنة من مسار المحترفين نغوص في **الـ `Coroutines` (تعدد المسارات — Multi-threading)** التي تمنحك تحكماً أدق بكثير من `task.spawn()`! نتعلّم إنشاء المسارات بـ **`coroutine.create()`** وتشغيلها بـ **`coroutine.resume()`** أو اختصارها بـ **`coroutine.wrap()`**، تمرير المعاملات، حالات المسار الثلاث عبر **`coroutine.status()`** (`suspended`, `running`, `dead`)، إيقاف المسار مؤقتاً واستئنافه من حيث توقف بـ **`coroutine.yield()`** مع إعادة قيم (`yield return`)، وإنهاء المسار نهائياً بـ **`coroutine.close()`**، والفرق العملي بينها وبين `task.spawn()`!',
  sections: [
    {
      heading: '1. إنشاء وتشغيل المسار (`coroutine.create`, `coroutine.resume`, `coroutine.wrap`) (00:00 – 12:13)',
      body: `الـ **\`Coroutine\`** هي كائن من نوع **\`thread\`** يسمح لك بتشغيل عدة مهام وحلقات بالتوازي داخل نفس السكريبت:
- **\`coroutine.create(fn)\`:** ينشئ مساراً جديداً في حالة **متوقفة مؤقتاً (\`suspended\`)** ولا يشغّله تلقائياً.
- **\`coroutine.resume(thread, arg1, arg2, ...)\`:** يشغّل (أو يستأنف) المسار، ويمكنك تمرير معاملات للدالة بعد اسم المسار مباشرة!
- **\`coroutine.wrap(fn)\`:** اختصار عملي يرجع لك **دالة جاهزة** يمكنك استدعاؤها مباشرة كأي دالة عادية (\`task2()\`) بدون الحاجة لكتابة \`coroutine.resume()\`!`,
      code: `-- الطريقة الأولى: create + resume مع تمرير معاملات
local addThread = coroutine.create(function(a, b)
  print("Sum:", a + b)
end)
coroutine.resume(addThread, 2, 3) -- يطبع: Sum: 5

-- الطريقة الثانية المختصرة: coroutine.wrap
local quickTask = coroutine.wrap(function()
  print("Wrapped coroutine ran!")
end)
quickTask()`,
      gameUse: `تُستخدم الـ \`Coroutines\` في عدّادات الوقت للجولات (\`Countdown Timers\`) وأنظمة موجات الأعداء (\`Wave Spawners\`) في ألعاب الـ Tower Defense!`
    },
    {
      heading: '2. حالات المسار (`coroutine.status`) والإيقاف المؤقت (`coroutine.yield`) والإغلاق (`coroutine.close`) (12:14 – 26:35)',
      body: `الميزة الجوهرية التي تتفوق بها \`Coroutines\` على \`task.spawn()\` هي القدرة على **إيقاف المسار مؤقتاً واستئنافه من نفس السطر**:
- **\`coroutine.status(thread)\`:** ترجع حالة المسار الحالية:
  - \`"suspended"\`: أُنشئ للتو أو متوقف مؤقتاً عند \`yield\`.
  - \`"running"\`: يعمل حالياً.
  - \`"dead"\`: انتهى تنفيذه أو أُغلق بـ \`coroutine.close()\` ولا يمكن استئنافه مجدداً.
- **\`coroutine.yield(...)\`:** يوقف المسار مؤقتاً في مكانه ويعيد التحكم للسكريبت الرئيسي؛ وعند استدعاء \`coroutine.resume()\` لاحقاً **يكمل المسار من السطر التالي مباشرة**!
- **إرجاع القيم مع \`yield\`:** عند تمرير قيم داخل \`coroutine.yield(val1, val2)\`، تستقبلها من \`coroutine.resume(thread)\` حيث يكون أول متغير مُرجَع دائماً هو **\`success\` (\`true/false\`)** متبوعاً بالقيم المُعادة!
- **\`coroutine.close(thread)\`:** يُنهي المسار ويحوّل حالته إلى \`"dead"\` نهائياً.`,
      code: `local loopThread = coroutine.create(function()
  for i = 1, 5 do
    print("Step:", i)
    coroutine.yield(i * 10) -- إيقاف مؤقت وإرجاع قيمة!
  end
end)

print(coroutine.status(loopThread)) -- "suspended"
local ok, val1 = coroutine.resume(loopThread) -- يطبع Step: 1، و val1 = 10
local ok2, val2 = coroutine.resume(loopThread) -- يكمل من Step: 2، و val2 = 20
coroutine.close(loopThread)
print(coroutine.status(loopThread)) -- "dead"`,
      techTip: `تذكّر دائماً: \`coroutine.resume(thread)\` تُرجع \`success\` (\`true\` أو \`false\`) كأول قيمة تلقائياً، ثم القيم التي مرّرتها داخل \`coroutine.yield(...)\`!`
    },
    {
      heading: '3. متى نستخدم `Coroutines` مقابل `task.spawn()`؟ (26:36 – 33:39)',
      body: `كلاهما يشغّل مهام متوازية داخل نفس السكريبت، لكن الفارق الحاسم هو **التحكم في ترتيب التنفيذ**:
- **\`task.spawn(fn)\`:** يشغّل مهمتين بشكل مستقل تماماً في نفس الوقت دون تحكم دقيق في تبادل الأدوار بينهما (مناسب للمهام البسيطة السريعة).
- **\`Coroutines\`:** تمنحك **تحكماً كاملاً في التبادل (\`Interchangeable Execution\`)** — يمكنك تشغيل جزء من المهمة الأولى (مثلاً حتى \`i == 4\`)، ثم إيقافها بـ \`coroutine.yield()\` لتنفيذ مهمة أخرى بالكامل، ثم استئناف الأولى بـ \`coroutine.resume()\` لتكمل من \`5\` إلى \`10\`!`,
      code: `-- تشغيل حلقة حتى 4 ثم yield لتنفيذ مهمة أخرى ثم resume لإكمال 5..10:
local worker = coroutine.create(function()
  for i = 1, 10 do
    print(i)
    if i == 4 then
      coroutine.yield()
    end
  end
end)

coroutine.resume(worker) -- يطبع 1..4 ثم يتوقف
print("Doing other work...")
coroutine.resume(worker) -- يكمل 5..10!`,
      gameUse: `استخدم \`task.spawn()\` للتشغيل السريع المتوازي، واستخدم \`Coroutines\` عندما تحتاج **إيقافاً مؤقتاً (\`yield\`) واستئنافاً (\`resume\`)** أو متابعة حالة المسار (\`status\`).`
    }
  ],
  unlocks: [
    {
      id: 'tool-coroutine-create-resume',
      name: 'coroutine.create() / .resume() / .wrap()',
      category: 'Functions',
      desc: 'إنشاء مسار متعدد (`thread`) وتشغيله مع تمرير المعاملات، أو اختصاره بدالة عبر `coroutine.wrap()`.',
      example: 'local co = coroutine.create(function(x) print(x) end)\ncoroutine.resume(co, 42)'
    },
    {
      id: 'tool-coroutine-yield-status',
      name: 'coroutine.yield() / .status() / .close()',
      category: 'Functions',
      desc: 'إيقاف المسار مؤقتاً مع إرجاع قيم، فحص حالته (`suspended`/`running`/`dead`)، وإغلاقه نهائياً.',
      example: 'local ok, val = coroutine.resume(co)\nprint(coroutine.status(co))'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أنشأت مساراً بـ `local co = coroutine.create(fn)` ولم تستدعِ `coroutine.resume(co)` بعد. ماذا سترجع `coroutine.status(co)`؟',
      options: [
        '`"running"`',
        '`"suspended"`',
        '`"dead"`',
        '`nil`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! عند إنشاء الـ `Coroutine` بـ `coroutine.create()` تبدأ دائماً في حالة `"suspended"` حتى تستدعي `coroutine.resume()`.',
      wrongHint: 'تذكّر حالات المسار الثلاث في الدقيقة 15:57!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الميزة الجوهرية التي توفرها `Coroutines` ولا توفرها `task.spawn()`؟',
      options: [
        'القدرة على إيقاف المسار مؤقتاً في منتصفه عبر `coroutine.yield()` ثم استئنافه من نفس النقطة بـ `coroutine.resume()`',
        '`task.spawn()` لا تعمل داخل `ServerScriptService`',
        '`Coroutines` أسرع 100 مرة في طباعة النصوص',
        '`Coroutines` تعمل في `LocalScript` فقط'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `coroutine.yield()` و `coroutine.resume()` تمنحانك تحكماً دقيقاً في إيقاف واستئناف وتبادل المهام.',
      wrongHint: 'تذكّر المقارنة بين `task.spawn()` و `Coroutines` في الدقيقة 28:13!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'استدعيت `coroutine.yield("Hello", 5)` داخل مسار. ما هي أول قيمة يُرجعها `coroutine.resume(co)` تلقائياً قبل `"Hello"` و `5`؟',
      options: [
        'قيمة `Boolean` (`true`/`false`) تدل على نجاح الاستئناف (`success`)',
        'اسم اللاعب',
        'الرقم `0`',
        'لا تُرجع شيئاً قبل `"Hello"`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `coroutine.resume()` تُرجع `success` (`true`) كأول قيمة تلقائياً، ثم القيم التي مرّرتها في `coroutine.yield(...)`.',
      wrongHint: 'تذكّر الملاحظة المهمة التي صحّحها الشارح في الدقيقة 25:22!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال مكتبة coroutine',
      prompt: 'طابق كل دالة من الفيديو الثامن بوظيفتها الصحيحة:',
      items: [
        { label: 'coroutine.create(fn)', answer: 'إنشاء مسار thread جديد في حالة suspended' },
        { label: 'coroutine.wrap(fn)', answer: 'إنشاء مسار وإرجاعه كدالة جاهزة للاستدعاء المباشر' },
        { label: 'coroutine.yield(val)', answer: 'إيقاف المسار مؤقتاً وإرجاع قيمة إلى resume' },
        { label: 'coroutine.close(co)', answer: 'إنهاء المسار وتحويل حالته إلى dead نهائياً' }
      ],
      choices: [
        'إنشاء مسار thread جديد في حالة suspended',
        'إنشاء مسار وإرجاعه كدالة جاهزة للاستدعاء المباشر',
        'إيقاف المسار مؤقتاً وإرجاع قيمة إلى resume',
        'إنهاء المسار وتحويل حالته إلى dead نهائياً'
      ],
      explanation: 'رائع! أتقنت جميع دوال الـ `Coroutines`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Coroutines)',
      prompt: `طبّق ما تعلمته في الفيديو الثامن:
- أنشئ مساراً باسم \`co\` عبر \`coroutine.create(function(a, b) ... end)\` يطبع \`"Sum: " .. (a + b)\`.
- اطبع حالة المسار قبل التشغيل عبر \`print(coroutine.status(co))\` (\`suspended\`).
- شغّل المسار بـ \`coroutine.resume(co, 10, 25)\` ثم اطبع حالته بعد الانتهاء (\`dead\`).`,
      starterCode: `-- أنشئ co بـ coroutine.create واطبع حالته قبل وبعد coroutine.resume(co, 10, 25)\n`,
      hint: 'local co = coroutine.create(function(a, b) print("Sum: " .. (a + b)) end) print(coroutine.status(co)) coroutine.resume(co, 10, 25) print(coroutine.status(co))',
      validate: (res) => {
        const suspOk = res.outputs.some(s => String(s).trim() === 'suspended');
        const sumOk = res.outputs.some(s => String(s).includes('35'));
        const deadOk = res.outputs.some(s => String(s).trim() === 'dead');
        const missing = [];
        if (!suspOk) missing.push('طباعة حالة `"suspended"` قبل التشغيل');
        if (!sumOk) missing.push('تشغيل `coroutine.resume(co, 10, 25)` وطباعة `35`');
        if (!deadOk) missing.push('طباعة حالة `"dead"` بعد الانتهاء');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت الـ `Coroutines` وحالات المسار بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
