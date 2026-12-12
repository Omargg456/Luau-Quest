'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-09'] = {
  id: 'lesson-09',
  number: 9,
  title: 'Scoping — نطاق المتغيرات (local / Global / nil)',
  videoUrl: 'https://www.youtube.com/watch?v=CJfDSEN-Q5Q',
  summary: 'في هذه الحلقة نكشف أخيراً سر كلمة `local` التي كتبناها في كل الدروس السابقة! نفهم **النطاق (`Scoping`)** ولماذا يُحسّن الأداء والأمان، الفرق بين المتغيرات المحلية (`local`) والعامة (`Global`)، نوع البيانات الجديد **`nil`** (لا شيء)، حدود النطاق داخل الدوال وكتل `if / else`، وقاعدة **الترتيب قبل الاستخدام**.',
  sections: [
    {
      heading: '1. سر كلمة `local` ولماذا نحتاج النطاق (`Scoping`)؟ (00:00 – 03:00)',
      body: `في الدروس السابقة كنا نكتب \`local\` دائماً قبل المتغيرات والدوال دون التعمق في معناها؛ واليوم نعرف السبب الحقيقي:
- **النطاق (\`Scope\`):** هو ==المساحة أو الكتلة البرمجية التي يعيش فيها المتغير ويمكن الوصول إليه بداخلها==.
- لو أنشأت عشرات المتغيرات في أعلى السكريبت وجعلتها متاحة في كل مكان بالرغم من أنك تحتاجها في جزء صغير فقط، فهذا يسبب:
  - **ضعفاً في الأداء (Optimization):** محرك روبلوكس يضطر للاحتفاظ بكل تلك المتغيرات وإدارتها طوال السكريبت.
  - **أماناً وتنظيماً أقل:** من الأفضل دائماً حصر المتغير في المكان الذي تحتاجه فيه فقط (مثل داخل دالة معيّنة).`,
      code: `-- متغير معرّف على مستوى السكريبت كله (File/Script Scope):
local myAmazingBaseplate = game.Workspace.Baseplate

local function myGreatFunction()
  -- يمكن الوصول لـ myAmazingBaseplate هنا لأنه في النطاق الأعلى
end`,
      gameUse: `حصر المتغيرات المؤقتة داخل الدوال وكتل \`if\` يجعل سكريبتات لعبتك أسرع، أنظف، وخالية من تداخل الأسماء (Name Collisions).`
    },
    {
      heading: '2. المتغيرات المحلية داخل الدالة vs خطأ `Unknown global` (03:00 – 05:25)',
      body: `جرّب الفيديو مثالاً عملياً داخل دالة \`myGreatFunction()\`:
- عرّفنا متغيراً محلياً بداخلها: \`local trueStatement = true\`, ثم طبعناه بـ \`print(trueStatement)\` داخل الدالة واستدعيناها فطبع \`true\` بنجاح.
- **المفاجأة:** عندما قصصنا سطر \`print(trueStatement)\` ونقلناه **خارج الدالة**، أظهر روبلوكس فوراً خطأ: **\`Unknown global 'trueStatement'\`**!
- **السبب:** لأن \`trueStatement\` وُلد داخل نطاق الدالة فقط، فبمجرد الخروج من \`end\` لا يعود موجوداً ولا يراه أي كود خارجها.
- أما إذا نقلنا تعريف \`local trueStatement = true\` إلى أعلى السكريبت (خارج الدالة)، فيختفي الخطأ ويصبح متاحاً في كامل السكريبت.`,
      code: `local function myGreatFunction()
  local trueStatement = true
  print(trueStatement) -- ✅ يعمل هنا (داخل نطاق الدالة)
end

myGreatFunction()
-- print(trueStatement) -- ❌ خطأ! خارج نطاق الدالة (nil / Unknown global)`,
      warningTip: `قاعدة ذهبية في \`Luau\`: ==الأبناء يرون متغيرات الأب، لكن الأب لا يرى متغيرات الأبناء==! أي أن الدالة ترى المتغيرات المعرّفة فوقها، لكن الكود خارج الدالة لا يرى المتغيرات المعرّفة بداخلها.`,
      gameUse: `لو أردت مشاركة قيمة بين عدة دوال في نفس السكريبت (مثل \`local score = 0\`)، عرّفها في أعلى السكريبت؛ أما الحسابات المؤقتة فاجعلها \`local\` داخل الدالة فقط.`
    },
    {
      heading: '3. المتغيرات المحلية (`local`) مقابل العامة (`Global`) (05:25 – 06:17)',
      body: `إذا حذفت كلمة \`local\` وكتبت \`trueStatement = true\` مباشرة، فأنت تنشئ **متغيراً عاماً (\`Global Variable\`)**:
- ينصح الشارح بقوة بـ **تجنّب المتغيرات العامة** والالتزام دائماً بكلمة \`local\`.
- المتغيرات المحلية أسرع في محرك \`Luau\`، وتمنع الأخطاء العشوائية الناتجة عن تعديل متغير بالخطأ من مكان آخر في السكريبت.`,
      code: `-- ✅ الأفضل دائماً (Local):
local playerSpeed = 16

-- ❌ غير مُنصح به (Global بدون local):
-- playerSpeed = 16`,
      techTip: `في لغة \`Luau\` الحديثة، الوصول للمتغيرات المحلية (\`local\`) يتم عبر سجلات سريعة (Registers) مما يجعلها أسرع من المتغيرات العامة (\`Global\`).`
    },
    {
      heading: '4. نوع البيانات `nil` ونطاق كتل `if / else` (06:17 – 08:48)',
      body: `في هذا الجزء يقدّم الفيديو نوع بيانات جديداً ومهماً جداً هو **\`nil\`**:
- \`nil\` يعني **لا شيء / قيمة غير موجودة (Nothing value)**.
- لاحظ أن \`if result == nil then\` تُرجع \`true\` إذا كانت \`result\` تساوي \`nil\`.
- **نطاق الكتل (\`Block Scope\`):** كل كتلة \`if ... then ... end\` أو \`else ... end\` لها **نطاق خاص بها تماماً مثل الدوال**!
  - المتغير \`local result1 = true\` المعرّف داخل \`if\` لا يمكن قراءته بعد \`end\`.
  - المتغير \`local result2 = false\` المعرّف داخل \`else\` يعيش فقط داخل \`else\`.`,
      code: `local function testScope()
  local result = nil

  if result == nil then
    local result1 = true
    print(result1) -- ✅ يعمل هنا فقط
  else
    local result2 = false
    print(result2) -- ✅ يعمل هنا فقط
  end

  -- print(result1) -- ❌ خطأ! خارج نطاق كتلة if
end

testScope()`,
      gameUse: `ستستخدم \`nil\` يومياً في ألعاب روبلوكس للتحقق هل الكائن موجود أم لا، مثل: \`if workspace:FindFirstChild("Door") ~= nil then\`.`
    },
    {
      heading: '5. قاعدة الترتيب: لا تستخدم المتغير قبل تعريفه! + تحدي الحلقة (08:49 – 10:15)',
      body: `القاعدة الأخيرة في النطاق بسيطة وحاسمة: لأن \`Luau\` تقرأ السكريبت **من الأعلى للأسفل**، لا يمكنك طباعة أو استخدام متغير \`local\` في سطر يسبق سطر تعريفه!
- **تحدي نهاية الفيديو (\`Learning Objective\`):** أنشئ متغيرات داخل الدوال وداخل فروع \`if / else\`، جرّب تحريك أوامر \`print()\` داخل وخارج الكتل لترى بنفسك أين يعمل المتغير وأين يعطي \`nil\` أو خطأ نطاق.`,
      code: `-- ❌ خطأ: محاولة استخدام المتغير قبل تعريفه
-- print(mySecondVariable)

-- ✅ صحيح: عرّف المتغير أولاً ثم استخدمه
local mySecondVariable = "Hello Scope!"
print(mySecondVariable)`,
      gameUse: `فهم النطاق (\`Scoping\`) و \`nil\` اليوم سيحميك من 80% من أخطاء \`attempt to index nil\` التي يقع فيها المبتدئون في الحلقات القادمة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-scoping',
      name: 'Scoping (نطاق المتغيرات)',
      category: 'Patterns',
      desc: 'المساحة البرمجية (السكريبت، الدالة، أو كتلة `if`) التي يكون فيها المتغير `local` مرئياً وقابلاً للاستخدام.',
      example: 'if true then\n  local x = 10 -- مرئي هنا فقط\nend'
    },
    {
      id: 'tool-nil-type',
      name: 'nil (Nothing Value)',
      category: 'Data Types',
      desc: 'نوع بيانات يمثل "لا شيء" أو غياب القيمة؛ ويُستخدم للتحقق هل المتغير أو الكائن فارغ أم لا.',
      example: 'local target = nil\nif target == nil then\n  print("No target")\nend'
    },
    {
      id: 'tool-local-vs-global',
      name: 'Local vs Global Variables',
      category: 'Patterns',
      desc: 'استخدم `local` دائماً للأداء والأمان وعزل المتغيرات، وتجنّب المتغيرات العامة (بدون `local`).',
      example: 'local coins = 50 -- ✅\n-- coins = 50    -- ❌ Global'
    },
    {
      id: 'tool-declare-before-use',
      name: 'Declare Before Use',
      category: 'Syntax',
      desc: 'يجب تعريف المتغير المحلي `local` في سطر أعلى من أي سطر يحاول قراءته أو طباعته.',
      example: 'local msg = "Hi"\nprint(msg)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا يمثل نوع البيانات `nil` في لغة `Luau`؟',
      options: [
        'الرقم `0` بالضبط',
        'نص فارغ `""`',
        'لا شيء / قيمة غير موجودة (Nothing value)',
        'القيمة المنطقية `false` فقط'
      ],
      correctIndex: 2,
      explanation: 'صحيح! `nil` هو نوع بيانات مستقل يعني "لا شيء" أو عدم وجود قيمة.',
      wrongHint: 'تذكّر تعريف الشارح لـ `nil`: "a nothing value — a value that doesn\'t exist".'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيُطبع في `Output` عند تشغيل هذا الكود؟',
      code: `local function test()
  local secret = "Hidden"
end

test()
print(secret)`,
      options: [
        'سيطبع `Hidden`',
        'سيطبع `nil` (لأن `secret` متغير محلي داخل الدالة ولا يُرى خارجها)',
        'سيطبع `test`',
        'سيطبع `true`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! لأن `secret` عُرّف بـ `local` داخل الدالة، فخارج الدالة يكون غير موجود (`nil` / Unknown global في ستوديو).',
      wrongHint: 'أين تم تعريف `local secret`؟ هل `print(secret)` داخل نفس النطاق أم خارجه؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج عرّف \`local reward = 100\` **داخل** كتلة \`if\` ثم حاول طباعته **خارجها** فطُبع \`nil\`!
انقل تعريف \`local reward\` إلى النطاق الأعلى (قبل \`if\`) وحدّث قيمته بداخلها حتى يُطبع \`100\` بنجاح:`,
      starterCode: `local isWinner = true

if isWinner == true then
  local reward = 100
end

print(reward)`,
      hint: 'عرّف `local reward = 0` (أو `nil`) قبل جملة `if`، ثم داخل `if` اكتب `reward = 100` بدون `local`.',
      validate: (res, code) => {
        const printed100 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 100);
        const hasLocal = /\blocal\s+reward\b/.test(code);
        if (printed100 && hasLocal) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! رفعت `local reward` للنطاق الأعلى وحُدّثت قيمته إلى `100` بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من تعريف `local reward` قبل `if` وتعيين `reward = 100` بداخلها ثم طباعته.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق قواعد النطاق',
      prompt: 'طابق كل حالة من الفيديو التاسع بنتيجتها الصحيحة:',
      items: [
        { label: 'local x = 5 داخل function', answer: 'متاح داخل الدالة فقط وغير مرئي خارجها' },
        { label: 'local x = 5 في أعلى السكريبت', answer: 'متاح في السكريبت كله وداخل الدوال أسفله' },
        { label: 'طباعة متغير local قبل سطر تعريفه', answer: 'يفشل / يطبع nil لأنه لم يُعرَّف بعد' },
        { label: 'local result = nil', answer: 'تجهيز متغير بقيمة فارغة (لا شيء)' }
      ],
      choices: [
        'متاح داخل الدالة فقط وغير مرئي خارجها',
        'متاح في السكريبت كله وداخل الدوال أسفله',
        'يفشل / يطبع nil لأنه لم يُعرَّف بعد',
        'تجهيز متغير بقيمة فارغة (لا شيء)'
      ],
      explanation: 'رائع! أصبحت تفهم قواعد الـ `Scoping` بدقة كاملة.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق مثال الفيديو التاسع:
- عرّف متغيراً محلياً \`local status = nil\`.
- اكتب جملة \`if status == nil then\` تعرّف بداخلها متغيراً محلياً وتطبع \`"Empty"\`.
- أضف فرع \`else\` يطبع \`"HasValue"\`.`,
      starterCode: `-- عرّف local status = nil واختبرها بـ if / else\n`,
      hint: 'local status = nil ثم if status == nil then local msg = "Empty" print(msg) else print("HasValue") end',
      validate: (res, code) => {
        const hasNil = /\bnil\b/.test(code);
        const hasIf = /\bif\b/.test(code) && /\belse\b/.test(code);
        const printedEmpty = res.outputs.some(s => String(s).toLowerCase().includes('empty'));
        const missing = [];
        if (!hasNil) missing.push('استخدام `nil`');
        if (!hasIf) missing.push('استخدام `if ... else`');
        if (!printedEmpty) missing.push('طباعة `"Empty"` عند تحقق `status == nil`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت `nil` ونطاق `if / else` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
