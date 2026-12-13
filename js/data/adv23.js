'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-23'] = {
  id: 'adv-23',
  number: 23,
  title: 'String Functions — دوال النصوص المتقدمة (len / find / gsub / split / format / match)',
  videoUrl: 'https://www.youtube.com/watch?v=tji_rwua5F4',
  summary: 'في الحلقة الثالثة والعشرين من مسار المحترفين نتقن أشهر **10 دوال في مكتبة النصوص (`string` Library)** في روبلوكس لقراءة وتعديل وتنسيق النصوص باحترافية! نغطّي **`string.len`** لحساب الطول، **`string.find`** و **`string.match`** و **`string.gmatch`** للبحث والمطابقة، **`string.gsub`** للاستبدال الشامل بنص أو جدول أو دالة مع نمط `%w+`، **`string.split`** لتقسيم النص إلى جدول، **`string.upper` / `string.lower`**، **`string.format`** (`%s`, `%d`, `%010d`, `%.2f`)، و **`string.reverse`** و **`string.rep`**!',
  sections: [
    {
      heading: '1. الطول والبحث والاستبدال الشامل (`len`, `find`, `gsub`, `split`) (00:00 – 12:07)',
      body: `أكثر دوال معالجة النصوص استخداماً في الألعاب (مثل أوامر الشات وتصفية النصوص):
- **\`string.len(str)\`:** يُرجع عدد الأحرف في النص (بما فيها المسافات والرموز؛ مثلاً \`"Hello World!"\` طوله \`12\`).
- **\`string.find(str, pattern)\`:** يبحث عن نمط داخل النص ويُرجع رقمين: **فهرس البداية وفهرس النهاية** (يبدأ العد في Luau من \`1\`!).
- **\`string.gsub(str, pattern, replacement)\`:** الاستبدال الشامل (\`Global Substitution\`)؛ يُرجع **النص الجديد + عدد مرات الاستبدال**. ويمكن أن يكون \`replacement\` نصاً، أو **قاموساً (\`Table\`)** لاستبدال عدة كلمات دفعة واحدة، أو **دالة (\`Function\`)**، كما يُستخدم النمط \`"%w+"\` لالتقاط كل كلمة!
- **\`string.split(str, separator)\`:** يُقسّم النص إلى جدول (\`Array\`) بناءً على الفاصل المحدد (مثلاً \`" "\` للمسافة؛ وانتبه أن الفاصل الافتراضي في روبلوكس هو الفاصلة \`","\`!).`,
      code: `local text = "Hello World!"
print(string.len(text))             -- 12
local s, e = string.find(text, "Hello")
print(s, e)                         -- 1  5

local newStr, count = string.gsub("Hello World World", "World", "BrawlDev")
print(newStr, count)                -- "Hello BrawlDev BrawlDev"  2

local words = string.split("Hello World", " ")
print(words[1], words[2])           -- Hello  World`,
      gameUse: `\`string.split(message, " ")\` هي الأداة الأساسية لبناء **أوامر الأدمن في الشات** (مثل \`/give Ahmad 500\`)!`
    },
    {
      heading: '2. حالة الأحرف والتنسيق المتقدم (`upper`, `lower`, `format`) (12:08 – 19:37)',
      body: `لتوحيد النصوص وتنسيق الأرقام والرسائل بدقة عالية:
- **\`string.upper(str)\` و \`string.lower(str)\`:** تحويل جميع أحرف النص إلى أحرف كبيرة أو صغيرة (مفيد جداً لمقارنة أوامر الشات بدون حساسية لحالة الأحرف!).
- **\`string.format(formatStr, ...)\`:** تنسيق القوالب باستخدام محددات (\`Specifiers\`) تبدأ بـ \`%\`:
  - **\`%s\`** للنصوص، **\`%d\`** للأعداد الصحيحة، **\`%f\`** للأعداد العشرية.
  - **الأعلام والعرض والدقة (\`Flags / Width / Precision\`):**
    - \`"%010d"\` يملأ الرقم بأصفار من اليسار ليصبح طوله 10 خانات (مثلاً \`100\` ← \`0000000100\`).
    - \`"%.2f"\` يضبط الرقم العشري على خانتين بعد الفاصلة (مثلاً \`100\` ← \`100.00\`).`,
      code: `print(string.upper("hello"))               -- "HELLO"
print(string.lower("ROBLOX"))              -- "roblox"

print(string.format("Hello %s!", "Roblox")) -- "Hello Roblox!"
print(string.format("%06d", 42))            -- "000042"
print(string.format("%.2f", 100))           -- "100.00"`,
      techTip: `استخدم \`string.format("%02d:%02d", mins, secs)\` لتنسيق عدّاد الوقت في لعبتك بشكل احترافي (مثل \`02:05\` بدلاً من \`2:5\`)!`
    },
    {
      heading: '3. المطابقة والعكس والتكرار والتكرار الشامل (`match`, `reverse`, `rep`, `gmatch`) (19:38 – 24:48)',
      body: `أربع دوال سريعة ومفيدة لمهام النصوص المتنوعة:
- **\`string.match(str, pattern)\`:** تشبه \`find\` لكنها تُرجع **القيمة المطابقة نفسها** (أو \`nil\` إذا لم تجدها) بدلاً من الفهارس!
- **\`string.reverse(str)\`:** تعكس ترتيب أحرف النص بالكامل.
- **\`string.rep(str, n)\`:** تكرر النص \`n\` مرة متتالية.
- **\`string.gmatch(str, pattern)\`:** تُرجع **مُكرّراً (\`Iterator\`)** يُستخدم مباشرة داخل حلقة \`for word in string.gmatch(str, "%w+") do\` للمرور على كل كلمة (مع تجاهل الرموز مثل \`!\`).`,
      code: `print(string.match("Hello World", "World")) -- "World"
print(string.reverse("Roblox"))             -- "xolboR"
print(string.rep("Ha", 3))                  -- "HaHaHa"

for word in string.gmatch("Hello World!", "%w+") do
  print(word) -- Hello ثم World
end`,
      gameUse: `استخدم \`string.gmatch(text, "%w+")\` لاستخراج جميع الكلمات النظيفة من جملة بدون علامات الترقيم!`
    }
  ],
  unlocks: [
    {
      id: 'tool-string-basic',
      name: 'string.len / .find / .split / .upper / .lower',
      category: 'Functions',
      desc: 'قراءة طول النص، البحث عن فهارس نمط، تقسيم النص إلى جدول، وتوحيد حالة الأحرف.',
      example: 'local parts = string.split("/give Omar 100", " ")'
    },
    {
      id: 'tool-string-gsub-format',
      name: 'string.gsub() & string.format()',
      category: 'Functions',
      desc: 'الاستبدال الشامل للنصوص بنص/جدول/دالة، وتنسيق النصوص والأرقام (`%s`, `%d`, `%02d`, `%.2f`).',
      example: 'string.format("Coins: %04d", 50)'
    },
    {
      id: 'tool-string-match-rep',
      name: 'string.match / .gmatch / .reverse / .rep',
      category: 'Functions',
      desc: 'استخراج القيم المطابقة، التكرار على الأنماط بـ `gmatch`, عكس النص، وتكراره.',
      example: 'for w in string.gmatch("Hi Roblox!", "%w+") do print(w) end'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `string.find("Hello World", "World")` و `string.match("Hello World", "World")`؟',
      options: [
        '`string.find` تُرجع **فهرسي البداية والنهاية** (`7, 11`)، أما `string.match` فتُرجع **الكلمة المطابقة نفسها** (`"World"`) أو `nil`',
        'كلاهما يُرجعان نفس النتيجة تماماً',
        '`string.match` تحذف الكلمة من النص',
        '`string.find` تحوّل النص لأحرف كبيرة'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `find` تُرجع فهارس الموقع (`startIndex, endIndex`)، بينما `match` تُرجع القيمة المطابقة نفسها.',
      wrongHint: 'تذكّر المقارنة التي ذكرها الشارح في الدقيقة 19:38!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا تُرجع دالة `string.format("%.2f", 100)`؟',
      options: [
        '`"100"`',
        '`"100.00"` (تُنسّق الرقم كعدد عشري بخانتين بعد الفاصلة)',
        '`"00100"`',
        '`200`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `%.2f` تحدد دقة الفاصلة العشرية بخانتين بعد النقطة فتُنتج `"100.00"`.',
      wrongHint: 'تذكّر قسم Float Point Precision في الدقيقة 18:28!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في روبلوكس، إذا أردت تقسيم جملة `"Hello World"` إلى كلمات مفصولة بمسافة عبر `string.split`، ماذا يجب أن تمرّر كمعامل ثانٍ؟',
      options: [
        'لا نمرّر شيئاً لأن المسافة هي الافتراضية',
        'نمرّر المسافة `" "` صراحةً (`string.split(str, " ")`) لأن الفاصل الافتراضي في روبلوكس هو الفاصلة `","`',
        'نمرّر الرقم `2`',
        'نمرّر `true`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! الفاصل الافتراضي في `string.split` في روبلوكس هو الفاصلة `","`، لذا يجب تمرير `" "` عند التقسيم بالمسافة.',
      wrongHint: 'تذكّر ملاحظة الشارح في الدقيقة 11:29 حول الفاصل الافتراضي في روبلوكس!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال مكتبة string',
      prompt: 'طابق كل دالة من الفيديو الثالث والعشرين بوظيفتها الصحيحة:',
      items: [
        { label: 'string.len("Hi!")', answer: 'إرجاع طول النص (عدد الأحرف = 3)' },
        { label: 'string.gsub(s, "a", "b")', answer: 'استبدال كل a بـ b وإرجاع النص الجديد وعدد الاستبدالات' },
        { label: 'string.rep("Ha", 3)', answer: 'تكرار النص 3 مرات ("HaHaHa")' },
        { label: 'string.gmatch(s, "%w+")', answer: 'إرجاع مُكرّر (Iterator) للمرور على جميع الكلمات بحلقة for' }
      ],
      choices: [
        'إرجاع طول النص (عدد الأحرف = 3)',
        'استبدال كل a بـ b وإرجاع النص الجديد وعدد الاستبدالات',
        'تكرار النص 3 مرات ("HaHaHa")',
        'إرجاع مُكرّر (Iterator) للمرور على جميع الكلمات بحلقة for'
      ],
      explanation: 'رائع! أتقنت دوال مكتبة `string` العشر بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (String Functions)',
      prompt: `طبّق دوال النصوص التي تعلمتها في الفيديو الثالث والعشرين:
- لديك النص \`local msg = "hello roblox"\`.
- اطبع طوله باستخدام \`string.len(msg)\` (\`12\`).
- اطبعه بأحرف كبيرة باستخدام \`string.upper(msg)\` (\`"HELLO ROBLOX"\`).
- اطبع نصاً منسقاً بـ \`string.format("Score: %d", 50)\` (\`"Score: 50"\`).`,
      starterCode: `local msg = "hello roblox"

-- اطبع طول msg ثم أحرفها الكبيرة ثم "Score: 50" عبر string.format
`,
      hint: 'print(string.len(msg)) print(string.upper(msg)) print(string.format("Score: %d", 50))',
      validate: (res) => {
        const lenOk = res.outputs.some(s => String(s).trim() === '12');
        const upOk = res.outputs.some(s => String(s).includes('HELLO ROBLOX'));
        const fmtOk = res.outputs.some(s => String(s).includes('Score: 50'));
        const missing = [];
        if (!lenOk) missing.push('طباعة طول النص `12` عبر `string.len`');
        if (!upOk) missing.push('طباعة `"HELLO ROBLOX"` عبر `string.upper`');
        if (!fmtOk) missing.push('طباعة `"Score: 50"` عبر `string.format`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت دوال مكتبة `string` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
