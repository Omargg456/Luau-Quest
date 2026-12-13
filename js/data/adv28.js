'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-28'] = {
  id: 'adv-28',
  number: 28,
  title: 'Time — إدارة الوقت والتاريخ الحديثة (DateTime / os.clock / time)',
  videoUrl: 'https://www.youtube.com/watch?v=hbBLg9t_Hjc',
  summary: 'في الحلقة الثامنة والعشرين من مسار المحترفين نتعلّم الطرق **الحديثة والاحترافية** لإدارة الوقت والتاريخ في روبلوكس وتجنّب الدوال القديمة المهجورة! نغطّي مفهوم **الـ `Unix Epoch` (1 يناير 1970)** والـ **`UnixTimestamp`**، إنشاء كائنات **`DateTime`** عبر **`DateTime.now()`**, **`fromUnixTimestamp()`**, **`fromUniversalTime()`**, و **`fromLocalTime()`**، حساب الوقت المنقضي عبر طرح **`.UnixTimestamp`**، تنسيق التاريخ والوقت بالرموز واللغة عبر **`FormatUniversalTime("L", "en-us")`** و **`FormatLocalTime()`**، قياس عمر السيرفر بـ **`time()`** وقياس أداء المعالج بـ **`os.clock()`**، لماذا نتجنب **`tick()`** و **`os.time()`** و **`os.date()`** و **`os.difftime()`**، وتحدي بناء **نظام أكواد بصلاحية زمنية (`Expiration Code System`)**!',
  sections: [
    {
      heading: '1. الـ `Unix Epoch` و `DateTime` وحساب الوقت المنقضي (00:00 – 11:22)',
      body: `تعتمد أنظمة الحاسوب وروبلوكس على **\`Unix Timestamp\`**: عدد الثواني المنقضية منذ تاريخ البداية المرجعي **\`Unix Epoch\` (1 يناير 1970)**.
- **إنشاء كائنات \`DateTime\` الحديثة:**
  - **\`DateTime.now()\`:** الوقت الحالي الآن.
  - **\`DateTime.fromUnixTimestamp(sec)\`:** إنشاء تاريخ من عدد ثوانٍ محدد.
  - **\`DateTime.fromUniversalTime(year, month, day, hour, min, sec)\`:** تاريخ بالتوقيت العالمي الموحّد (**\`UTC\`** — مشترك في كل دول العالم).
  - **\`DateTime.fromLocalTime(...)\`:** تاريخ حسب المنطقة الزمنية المحلية للجهاز.
- **حساب الوقت المنقضي (\`Elapsed Time\`):** ==لا يمكنك طرح كائنين من نوع \`DateTime\` مباشرة== (\`endTime - startTime\` يعطي خطأ!)؛ بل نطرح خاصية **\`.UnixTimestamp\`** لكل منهما: \`endTime.UnixTimestamp - startTime.UnixTimestamp\`!`,
      code: `local startTime = DateTime.now()
task.wait(3)
local endTime = DateTime.now()

-- طرح .UnixTimestamp لحساب الثواني المنقضية:
local elapsed = endTime.UnixTimestamp - startTime.UnixTimestamp
print("Elapsed seconds:", elapsed) -- 3`,
      warningTip: `تذكّر دائماً: كائن \`DateTime\` لا يقبل الطرح المباشر؛ استخدم \`.UnixTimestamp\` للحصول على الرقم بالثواني أولاً!`
    },
    {
      heading: '2. تنسيق التاريخ (`FormatUniversalTime` / `FormatLocalTime`) و `time()` و `os.clock()` (11:23 – 20:32)',
      body: `لتحويل الأرقام الضخمة إلى تاريخ مقروء، ولقياس الأداء بدقة:
- **تنسيق التاريخ:** نستخدم **\`dt:FormatUniversalTime(token, locale)\`** أو **\`dt:FormatLocalTime(token, locale)\`**؛ مثل الرمز \`"L"\` (للتاريخ \`6/13/2009\`) أو \`"LT"\` (للوقت) مع اللغة \`"en-us"\`.
- **\`time()\`:** تُرجع عدد الثواني منذ تشغيل السيرفر/اللعبة الحالية (تبدأ من \`0\`).
- **\`os.clock()\`:** تُرجع وقت المعالج (**\`CPU Time\`**) بدقة عالية جداً — مثالية لقياس سرعة تنفيذ الحلقات والخوارزميات وتحسين الأداء (\`Benchmarking\`)!`,
      code: `local dt = DateTime.fromUniversalTime(2009, 6, 13, 3, 19, 32)
print(dt:FormatUniversalTime("L", "en-us")) -- "6/13/2009"

-- قياس أداء كود عبر os.clock():
local t0 = os.clock()
local sum = 0
for i = 1, 100000 do sum += i end
print("CPU time:", os.clock() - t0)`,
      gameUse: `استخدم \`os.clock()\` لقياس زمن تنفيذ الأنظمة الثقيلة واكتشاف أسباب الـ Lag، واستخدم \`DateTime\` للمكافآت اليومية والأحداث المؤقتة!`
    },
    {
      heading: '3. دوال قديمة لا تستخدمها (`tick`, `os.time`, `os.date`, `os.difftime`) + نظام صلاحية الأكواد (20:33 – 32:49)',
      body: `تجنّب الدوال القديمة التالية في مشاريعك الجديدة واستبدلها بـ \`DateTime\` و \`os.clock()\`:
- **\`tick()\`** و **\`os.time()\`:** قديمة وغير متسقة عبر المناطق الزمنية — استبدلها بـ **\`DateTime.now()\`** (أو \`os.clock()\` لقياس الأداء).
- **\`os.date()\`:** لا تدعم التوطين (\`Localization\`) مثل \`DateTime:FormatLocalTime()\`.
- **\`os.difftime()\`:** غير ضرورية ولا تعمل مع \`DateTime\` — يكفي طرح \`.UnixTimestamp\`.
- **تطبيق عملي — نظام أكواد بصلاحية زمنية (\`Expiration Code System\`):** نحدّد تاريخ الانتهاء بـ \`DateTime.fromUniversalTime(...)\` (بالتوقيت العالمي \`UTC\` ليكون عادلاً لجميع اللاعبين في كل الدول!)، وعند إدخال الكود نفحص: \`expirationDate.UnixTimestamp - DateTime.now().UnixTimestamp > 0\`!`,
      code: `local validCode = "validcode"
local expiresAt = DateTime.fromUniversalTime(2027, 1, 1, 0, 0, 0)

local function redeem(inputCode)
  local now = DateTime.now()
  local isNotExpired = (expiresAt.UnixTimestamp - now.UnixTimestamp) > 0
  if isNotExpired and string.lower(inputCode) == validCode then
    print("Code redeemed successfully!")
  else
    print("Code is expired or invalid!")
  end
end`,
      techTip: `استخدم التوقيت العالمي (\`fromUniversalTime\`) دائماً للأكواد والفعاليات المؤقتة حتى لا يغش اللاعبون بتغيير ساعة أجهزتهم المحلية!`
    }
  ],
  unlocks: [
    {
      id: 'tool-datetime-modern',
      name: 'DateTime (.now / .fromUniversalTime / .UnixTimestamp)',
      category: 'Data Types',
      desc: 'الطريقة الحديثة لإدارة الوقت والتاريخ العالمي والمحلي وحساب الوقت المنقضي بطرح `.UnixTimestamp`.',
      example: 'local dt = DateTime.now()\nprint(dt.UnixTimestamp)'
    },
    {
      id: 'tool-datetime-format',
      name: 'DateTime (:FormatUniversalTime / :FormatLocalTime)',
      category: 'Functions',
      desc: 'تنسيق التواريخ والأوقات بصيغ مقروءة (`"L"`, `"LT"`, `"LTS"`) ولغات محددة مثل `"en-us"`.',
      example: 'dt:FormatUniversalTime("L", "en-us")'
    },
    {
      id: 'tool-os-clock-time',
      name: 'os.clock() & time()',
      category: 'Functions',
      desc: '`os.clock()` لقياس أداء المعالج بدقة، و `time()` لقياس عمر السيرفر الحالي (بدلاً من `tick()` القديم).',
      example: 'local t0 = os.clock()\n-- work\nprint(os.clock() - t0)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا يعطي السطر `endTime - startTime` خطأً عندما يكونان كائنين من نوع `DateTime`، وكيف نصلحه؟',
      options: [
        'لأن كائنات `DateTime` لا تقبل الطرح المباشر؛ نصلحه بطرح خاصية `.UnixTimestamp` لكل منهما (`endTime.UnixTimestamp - startTime.UnixTimestamp`)',
        'لأننا يجب أن نستخدم علامة الضرب `*` بدلاً من الطرح',
        'لأن `DateTime.now()` يعمل في `LocalScript` فقط',
        'لا يعطي أي خطأ'
      ],
      correctIndex: 0,
      explanation: 'صحيح! نستخدم `.UnixTimestamp` لتحويل كائن `DateTime` إلى رقم بالثواني قبل إجراء الطرح.',
      wrongHint: 'تذكّر الخطأ الذي ظهر في الدقيقة 10:19 وكيف أصلحه الشارح بـ `.UnixTimestamp`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي دالة هي الأنسب لقياس **سرعة أداء كود أو حلقة (`CPU Benchmarking`)** بدقة عالية؟',
      options: [
        '`tick()`',
        '`os.clock()`',
        '`os.date()`',
        '`DateTime.fromLocalTime()`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `os.clock()` تقيس وقت المعالج بالثواني بدقة عالية جداً ومثالية لتحسين الأداء.',
      wrongHint: 'تذكّر تجربة حلقة الـ 100 مليون في الدقيقة 16:46!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام أكواد بصلاحية زمنية (`Expiration Code System`)، لماذا يُفضّل استخدام `DateTime.fromUniversalTime()` بدلاً من `fromLocalTime()`؟',
      options: [
        'لأن التوقيت العالمي (`UTC`) موحّد لكل اللاعبين حول العالم بغض النظر عن مناطقهم الزمنية',
        'لأن `fromLocalTime` لا تقبل السنة والشهر',
        'لأن `fromUniversalTime` أسرع 10 مرات',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! التوقيت العالمي الموحّد (`UTC`) يضمن انتهاء صلاحية الكود في نفس اللحظة لجميع اللاعبين في كل الدول.',
      wrongHint: 'تذكّر ما أوضحه الشارح في تحدي نهاية الفيديو في الدقيقة 25:24!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال الوقت الحديثة والقديمة',
      prompt: 'طابق كل دالة من الفيديو الثامن والعشرين بوصفها الصحيح:',
      items: [
        { label: 'DateTime.now()', answer: 'الطريقة الحديثة للحصول على الوقت الحالي (تستبدل tick و os.time)' },
        { label: 'dt:FormatUniversalTime("L", "en-us")', answer: 'تنسيق التاريخ إلى نص مقروء بالصيغة واللغة المحددة' },
        { label: 'os.clock()', answer: 'قياس زمن المعالج (CPU Time) لتحسين أداء السكريبتات' },
        { label: 'time()', answer: 'إرجاع عدد الثواني منذ تشغيل السيرفر/اللعبة الحالية' }
      ],
      choices: [
        'الطريقة الحديثة للحصول على الوقت الحالي (تستبدل tick و os.time)',
        'تنسيق التاريخ إلى نص مقروء بالصيغة واللغة المحددة',
        'قياس زمن المعالج (CPU Time) لتحسين أداء السكريبتات',
        'إرجاع عدد الثواني منذ تشغيل السيرفر/اللعبة الحالية'
      ],
      explanation: 'رائع! أتقنت إدارة الوقت والتاريخ الحديثة في روبلوكس.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Expiration Code Logic)',
      prompt: `طبّق منطق التحقق من صلاحية الكود الذي تعلمته في الفيديو الثامن والعشرين:
- لديك \`local now = 1700000000\` و \`local expiresAt = 1800000000\` و \`local input = "FREEGEMS"\`.
- تحقق من أن \`(expiresAt - now) > 0\` وأن \`string.lower(input) == "freegems"\`، ثم اطبع \`"Code redeemed!"\`.`,
      starterCode: `local now = 1700000000
local expiresAt = 1800000000
local input = "FREEGEMS"

-- تحقق من عدم انتهاء الصلاحية وتطابق الكود واطبع "Code redeemed!"
`,
      hint: 'if (expiresAt - now) > 0 and string.lower(input) == "freegems" then print("Code redeemed!") end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Code redeemed!'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت نظام التحقق من صلاحية الأكواد بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Code redeemed!"` بعد التحقق من الشرطين.' };
      }
    }
  ]
};
