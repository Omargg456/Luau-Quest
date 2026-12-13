'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-04'] = {
  id: 'adv-04',
  number: 4,
  title: 'Task Library — جدولة المهام وتعدد التنفيذ (wait / delay / cancel / spawn / defer)',
  videoUrl: 'https://www.youtube.com/watch?v=BPYT_I6OPps',
  summary: 'في الحلقة الرابعة من مسار المحترفين نتعلّم **مكتبة جدولة المهام (`task` Library)** للتحكم الدقيق في توقيت وترتيب وتوازي تنفيذ الأكواد! نغطّي الدوال الخمس الأساسية: **`task.wait(sec)`** لإيقاف السكريبت مؤقتاً، **`task.delay(sec, fn)`** لتأجيل دالة في الخلفية بدون تجميد السكريبت، **`task.cancel(thread)`** لإلغاء مهمة مؤجّلة عند تغيّر الشروط، **`task.spawn(fn)`** لتشغيل حلقتين أو مهمتين **في نفس الوقت**، و **`task.defer(fn)`** لتأخير المهام غير العاجلة إلى ما بعد انتهاء الكود الحالي!',
  sections: [
    {
      heading: '1. `task.wait()` مقابل `task.delay()` و `task.cancel()` (00:00 – 09:25)',
      body: `في الوضع الافتراضي ينفّذ السكريبت الأوامر **بالترتيب** واحداً تلو الآخر. للتحكم في التوقيت نستخدم:
- **\`task.wait(seconds)\`:** يوقف (**يجمّد**) السكريبت تماماً لعدد الثواني المحدد قبل الانتقال للسطر التالي (وإذا تركت الأقواس فارغة \`task.wait()\` ينتظر فريم واحد فقط).
- **\`task.delay(seconds, fn)\`:** يجدول تنفيذ الدالة \`fn\` بعد \`seconds\` ثانية في الخلفية **دون أن يوقف السكريبت** — أي أن الأكواد التي بعده تعمل فوراً!
- **\`task.cancel(delayTask)\`:** إذا حفظت نتيجة \`task.delay(...)\` في متغير، يمكنك **إلغاء تنفيذها نهائياً** قبل حلول وقتها إذا تغيّرت ظروف اللعبة!`,
      code: `print("1. Before")

-- جدولة مهمة بعد 5 ثوانٍ بدون إيقاف السكريبت:
local myDelay = task.delay(5, function()
  print("3. Delayed task ran!")
end)

print("2. After (runs immediately!)")

-- إلغاء المهمة المؤجّلة قبل أن تعمل:
if math.random(1, 2) == 1 then
  task.cancel(myDelay)
  print("Delayed task cancelled!")
end`,
      gameUse: `\`task.delay\` + \`task.cancel\` ممتازان لتفجير قنبلة مؤقّتة يمكن للاعب إبطال مفعولها (\`Defuse\`) قبل انتهاء العد التنازلي!`
    },
    {
      heading: '2. `task.spawn()` — تشغيل حلقتين أو مهمتين في نفس الوقت (09:26 – 14:34)',
      body: `إذا كتبت حلقة \`while isLooping do\` قبل حلقة \`for i = 1, 10 do\`، فلن يصل السكريبت أبداً للحلقة الثانية لأن الحلقة الأولى ستحجز التنفيذ للأبد!
- **الحل — \`task.spawn(fn)\`:** ينشئ **مسار تنفيذ مستقل (\`Thread\`)** يبدأ تشغيل الدالة \`fn\` فوراً **بالتوازي** مع بقية السكريبت!
- بهذه الطريقة تعمل حلقة \`while\` وحلقة \`for\` **في نفس الوقت**، وعندما تنتهي حلقة \`for\` تضبط \`isLooping = false\` فتتوقف حلقة \`while\` بسلاسة!`,
      code: `local isLooping = true

-- تشغيل حلقة while في مسار مستقل بالتوازي:
task.spawn(function()
  while isLooping do
    print("While loop tick")
    task.wait()
  end
end)

-- الحلقة الثانية تعمل في نفس الوقت!
for i = 1, 5 do
  print("For loop:", i)
  task.wait()
end

isLooping = false -- يوقف حلقة while بأمان!`,
      gameUse: `\`task.spawn\` ضروري في أنظمة الجولات (\`Round Systems\`) لتشغيل عدّاد الوقت بالتوازي مع حركة الأعداء أو مؤثرات الخريطة.`
    },
    {
      heading: '3. `task.defer()` — تأجيل المهام ذات الأولوية المنخفضة (14:35 – 19:00)',
      body: `الـ **\`task.defer(fn)\`** يشبه مزيجاً بين \`task.spawn\` و \`task.delay\`:
- يطلب من محرك روبلوكس تشغيل الدالة \`fn\` **بعد أن ينتهي الكود الحالي من التنفيذ** في أقرب وقت مناسب (في نهاية دورة الفريم الحالية)، حتى لا تزاحم المهام العاجلة أو تسبب اختناقاً (\`Throttling\`).
- مثال: لو وضعت \`task.defer(function() print("Defer") end)\` قبل حلقة \`for\` طويلة ثم \`print("After")\`، سيطبع كل ما في الحلقة و \`After\` أولاً، ثم ينفّذ \`Defer\` في النهاية!`,
      code: `print("Before")

task.defer(function()
  print("Defer (runs after current work!)")
end)

print("After")`,
      techTip: `ملخص الاستخدام: \`task.wait\` للإيقاف المؤقت، \`task.delay\` للتأجيل بوقت محدد، \`task.cancel\` للإلغاء، \`task.spawn\` للتشغيل الفوري المتوازي، و \`task.defer\` للتنفيذ بعد انتهاء المهام الحالية.`
    }
  ],
  unlocks: [
    {
      id: 'tool-task-delay-cancel',
      name: 'task.delay() & task.cancel()',
      category: 'Functions',
      desc: 'جدولة تنفيذ دالة بعد مدة محددة بدون تجميد السكريبت، وإلغائها بـ `task.cancel(thread)` عند تغيّر الشروط.',
      example: 'local t = task.delay(5, function() print("Boom!") end)\ntask.cancel(t)'
    },
    {
      id: 'tool-task-spawn',
      name: 'task.spawn(fn)',
      category: 'Functions',
      desc: 'تشغيل دالة أو حلقة فوراً في مسار مستقل (`Thread`) بالتوازي مع بقية السكريبت.',
      example: 'task.spawn(function()\n  while active do task.wait(1) end\nend)'
    },
    {
      id: 'tool-task-defer',
      name: 'task.defer(fn)',
      category: 'Functions',
      desc: 'تأجيل تنفيذ دالة غير عاجلة إلى ما بعد انتهاء الكود الحالي في نهاية دورة الفريم.',
      example: 'task.defer(function() print("Runs last") end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `task.wait(5)` و `task.delay(5, fn)`؟',
      options: [
        '`task.wait(5)` يوقف السكريبت بالكامل 5 ثوانٍ، أما `task.delay(5, fn)` فيجدول الدالة بعد 5 ثوانٍ ويكمل السكريبت فوراً بدون توقف',
        'كلاهما يوقفا السكريبت بالكامل',
        '`task.delay` يعمل في `LocalScript` فقط',
        '`task.wait` لا يقبل أرقاماً'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `task.wait` يجمّد التنفيذ الحالي، بينما `task.delay` غير معطّل (`Non-yielding`) ويكمل السكريبت عمله فوراً.',
      wrongHint: 'تذكّر ما طُبع في الفيديو: طُبعت `Before` و `After` معاً ثم بعد 5 ثوانٍ طُبعت `After times 2`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لديك حلقة `while isLooping do` وحلقة `for i = 1, 10 do` وتريد تشغيلهما **في نفس الوقت** داخل نفس السكريبت. أي دالة تستخدم؟',
      options: [
        '`task.cancel()`',
        '`task.spawn()`',
        '`task.wait()`',
        '`part:Destroy()`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `task.spawn(function() ... end)` يشغّل الحلقة في مسار مستقل بالتوازي مع بقية السكريبت.',
      wrongHint: 'تذكّر الدالة التي استخدمها الشارح في الدقيقة 13:14 لتشغيل الـ `while` و `for` معاً!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'جدولت مهمة بـ `local t = task.delay(5, explode)`، ثم أبطل اللاعب القنبلة بعد ثانيتين. كيف تلغي الانفجار؟',
      options: [
        '`t:Destroy()`',
        '`task.cancel(t)`',
        '`task.defer(t)`',
        '`task.wait(0)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `task.cancel(t)` يلغي المهمة المؤجّلة فوراً قبل تنفيذها.',
      wrongHint: 'ما الدالة التي تلغي (`cancel`) مهمة مجدولة؟'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال مكتبة task الخمس',
      prompt: 'طابق كل دالة من الفيديو الرابع بوظيفتها الصحيحة:',
      items: [
        { label: 'task.wait(3)', answer: 'إيقاف السكريبت 3 ثوانٍ قبل إكمال الأسطر التالية' },
        { label: 'task.delay(3, fn)', answer: 'تشغيل دالة بعد 3 ثوانٍ بدون إيقاف السكريبت' },
        { label: 'task.spawn(fn)', answer: 'تشغيل دالة أو حلقة فوراً بالتوازي مع السكريبت' },
        { label: 'task.defer(fn)', answer: 'تأجيل الدالة لتعمل بعد انتهاء الكود الحالي' }
      ],
      choices: [
        'إيقاف السكريبت 3 ثوانٍ قبل إكمال الأسطر التالية',
        'تشغيل دالة بعد 3 ثوانٍ بدون إيقاف السكريبت',
        'تشغيل دالة أو حلقة فوراً بالتوازي مع السكريبت',
        'تأجيل الدالة لتعمل بعد انتهاء الكود الحالي'
      ],
      explanation: 'رائع! أتقنت مكتبة جدولة المهام (`task`) بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (task.spawn & task.delay)',
      prompt: `طبّق ما تعلمته في الفيديو الرابع:
- استخدم \`task.spawn(function() ... end)\` لطباعة \`"Parallel task"\`.
- استخدم \`task.delay(2, function() ... end)\` لطباعة \`"Delayed task"\`.
- اطبع \`"Main flow"\` في النهاية.`,
      starterCode: `-- استخدم task.spawn و task.delay لطباعة الرسائل المطلوبة\n`,
      hint: 'task.spawn(function() print("Parallel task") end) ثم task.delay(2, function() print("Delayed task") end) ثم print("Main flow")',
      validate: (res) => {
        const sOk = res.outputs.some(s => String(s).toLowerCase().includes('parallel task'));
        const dOk = res.outputs.some(s => String(s).toLowerCase().includes('delayed task'));
        const mOk = res.outputs.some(s => String(s).toLowerCase().includes('main flow'));
        const missing = [];
        if (!sOk) missing.push('طباعة `"Parallel task"` عبر `task.spawn`');
        if (!dOk) missing.push('طباعة `"Delayed task"` عبر `task.delay`');
        if (!mOk) missing.push('طباعة `"Main flow"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت جدولة المهام بـ `task.spawn` و `task.delay` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
