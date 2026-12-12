'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-17'] = {
  id: 'lesson-17',
  number: 17,
  title: 'Tables — الجداول (Arrays / Dictionaries / pairs & ipairs)',
  videoUrl: 'https://www.youtube.com/watch?v=PIyj-A9SZd4',
  summary: 'المفهوم الجديد الأخير والأهم في سلسلة المبتدئين قبل بناء لعبتك الأولى: **الجداول (`Tables`)** لتجميع عدة قيم في حاوية واحدة! نغطّي **المصفوفات (`Arrays`)** وفهرس البداية من `1` ومعامل الطول `#`، الإضافة والحذف والبحث عبر **`table.insert`** و **`table.remove`** و **`table.find`**، ثم **القواميس (`Dictionaries`)** بنظام المفتاح والقيمة، وأخيراً التكرار الاحترافي بـ **`pairs()`** و **`ipairs()`** و **`:GetChildren()`**.',
  sections: [
    {
      heading: '1. المصفوفات (`Arrays`)، الفهرس يبدأ من `1`، ومعامل الطول `#` (00:00 – 07:20)',
      body: `**الجدول (\`Table\`)** هو بنية بيانات تجمع عدة قيم (حتى من أنواع مختلفة: \`Number\`, \`String\`, \`Boolean\`) داخل حاوية واحدة باستخدام **الأقواس المعقوفة \`{ }\`**.
النوع الأول هو **المصفوفة (\`Array\`)** حيث تُرتّب القيم بالتسلسل وتُفصل بفواصل \`,\`:
- **قاعدة ذهبية في \`Luau\`:** الترقيم (الفهرس / \`Index\`) يبدأ دائماً من **\`1\`** (وليس \`0\` كما في لغات أخرى!).
- للوصول لأي عنصر نستخدم الأقواس المربعة: \`myArray[1]\` للعنصر الأول، \`myArray[3]\` للثالث.
- لمعرفة عدد العناصر تلقائياً نضع رمز **\`#\`** قبل اسم الجدول (\`#myArray\`)، وهو مثالي مع حلقة \`for index = 1, #myArray do\`.
- إذا كتبت \`print(myArray)\` مباشرة، قد يعرض مرجع الجدول في الذاكرة؛ ولطباعة العناصر واحداً تلو الآخر نمر عليها بحلقة \`for\`.`,
      code: `local myArray = {10, "Hello", true, 500}

print(myArray[1]) -- 10
print(myArray[3]) -- true

-- طباعة كل العناصر تلقائياً باستخدام معامل الطول #
for index = 1, #myArray do
  print(myArray[index])
end`,
      gameUse: `المصفوفات تخزّن قوائم الأسلحة في حقيبة اللاعب، قائمة اللاعبين الأحياء في الجولة، أو أسماء الخرائط المتاحة للتصويت.`
    },
    {
      heading: '2. الإضافة والحذف والبحث: `table.insert` و `table.remove` و `table.find` (07:21 – 14:04)',
      body: `لتعديل المصفوفات أثناء تشغيل اللعبة، توفّر روبلوكس مكتبة **\`table\`** بثلاث دوال أساسية:
- **\`table.insert(myArray, value)\`:** تضيف القيمة الجديدة إلى **نهاية** المصفوفة.
- **\`table.remove(myArray, index)\`:** تحذف العنصر الموجود في **الموقع (\`index\`)** المحدد — ==انتبه: المعامل الثاني هو رقم الموقع وليس القيمة نفسها==!
- **\`table.find(myArray, value)\`:** تبحث عن القيمة داخل المصفوفة وتُرجع **رقم موقعها (\`index\`)** إن وُجدت، أو تُرجع **\`nil\`** إن لم توجد (تغنيك عن كتابة حلقة بحث يدوية!).`,
      code: `local myArray = {10, 20, 30}

table.insert(myArray, 40) -- أصبحت: {10, 20, 30, 40}
table.remove(myArray, 4)  -- يحذف الموقع الرابع (40) -> {10, 20, 30}

local index = table.find(myArray, 20)
if index ~= nil then
  print("Found 20 at index:", index) -- 2
end`,
      warningTip: `فخ شهير: في \`table.insert(arr, 40)\` الرقم \`40\` هو **القيمة** المضافة، أما في \`table.remove(arr, 4)\` فالرقم \`4\` هو **رقم الموقع (Index)** المطلوب حذفه!`,
      gameUse: `عندما يشتري لاعب حيواناً أليفاً نضيفه بـ \`table.insert\`، وعندما يبيعه نبحث عن موقعه بـ \`table.find\` ثم نحذفه بـ \`table.remove\`.`
    },
    {
      heading: '3. القواميس (`Dictionaries`): نظام المفتاح والقيمة (`Key = Value`) (14:05 – 19:50)',
      body: `النوع الثاني من الجداول هو **القاموس (\`Dictionary\`)** — تماماً مثل قاموس اللغة: لكل **مفتاح (\`Key\`)** قيمة مرتبطة به (\`Value\`)!
هناك طريقتان لكتابة المفاتيح والوصول إليها أو تعديلها:
- **طريقة الأقواس المربعة \`["Key"]\`:** تقبل أي نص (حتى لو فيه مسافات!) وتُقرأ وتُعدّل بـ \`menu["Cheeseburger"] = 5\`.
- **طريقة الاسم المباشر (بدون أقواس):** مثل \`cheeseburger = 15\` وتُقرأ وتُعدّل بالنقطة \`menu.cheeseburger = 5\`.`,
      code: `-- الطريقة الأولى: مفاتيح نصية داخل ["..."]
local menu = {
  ["Cheeseburger"] = 15,
  ["Cola"] = 4,
  ["Pancakes"] = 8,
  ["Milk"] = 4
}

print(menu["Cheeseburger"]) -- 15
menu["Cheeseburger"] = 5    -- تعديل السعر إلى 5
print(menu["Cheeseburger"]) -- 5

-- الطريقة الثانية: مفاتيح مباشرة والوصول بالنقطة (.)
local prices = {
  sword = 100,
  shield = 75
}
print(prices.sword) -- 100`,
      gameUse: `القواميس مثالية لجداول أسعار المتجر، إحصائيات الأسلحة (\`damage\`, \`cooldown\`, \`rarity\`)، وبيانات حفظ اللاعبين في \`DataStore\`.`
    },
    {
      heading: '4. التكرار بـ `pairs()` و `ipairs()` و `_` و `:GetChildren()` (19:51 – 27:53)',
      body: `بدل الحلقات الرقمية التقليدية، توفّر \`Luau\` طريقتين احترافيتين للمرور على الجداول (تُرجع كل دورة متغيرين: المفتاح/الفهرس والقيمة):
- **\`pairs(dictionary)\`:** تمرّ على **القواميس (\`Dictionaries\`)** (وكل الجداول) بترتيب غير مضمون.
- **\`ipairs(array)\`:** تمرّ على **المصفوفات (\`Arrays\`)** ==بالترتيب المتسلسل الصحيح من \`1\` حتى النهاية==.
- **الشرطة السفلية \`_\`:** إذا لم تحتاج متغير الفهرس داخل الحلقة، استبدله بـ \`_\` لتوضيح أنك تتجاهله (\`for _, part in pairs(...)\`).
- **تطبيق عملي في روبلوكس — \`:GetChildren()\`:** دالة تُرجع **جدولاً (\`Table\`)** يحتوي كل الأبناء داخل أي \`Model\` أو \`Folder\`، فتستطيع المرور على كل القطع وتعديلها دفعة واحدة!`,
      code: `-- 1. المرور على قاموس باستخدام pairs()
local menu = { ["Cheeseburger"] = 15, ["Cola"] = 4 }
for item, price in pairs(menu) do
  print(item, price)
end

-- 2. المرور على مصفوفة بالترتيب باستخدام ipairs()
local nums = {10, 20, 30}
for index, num in ipairs(nums) do
  print(index, num)
end

-- 3. المرور على كل القطع داخل Model عبر :GetChildren()
local model = game.Workspace
for _, child in pairs(model:GetChildren()) do
  print(child.Name)
end`,
      gameUse: `بإتقانك لـ \`Tables\` و \`pairs/ipairs\` و \`:GetChildren()\` اليوم، تكون قد أنهيت **جميع المفاهيم البرمجية في مسار المبتدئين** وأصبحت جاهزاً لبناء **لعبتك الأولى الكاملة** في الحلقة #18!`
    }
  ],
  unlocks: [
    {
      id: 'tool-arrays-length',
      name: 'Arrays & #table',
      category: 'Data Types',
      desc: 'مصفوفة قيم مرتبة داخل `{ }` تبدأ من الفهرس `1`، ويُحسب طولها بمعامل `#`.',
      example: 'local arr = {10, 20, 30}\nprint(arr[1], #arr)'
    },
    {
      id: 'tool-table-lib',
      name: 'table.insert / remove / find',
      category: 'Functions',
      desc: 'دوال مكتبة `table`: الإضافة للنهاية (`insert`)، الحذف برقم الموقع (`remove`)، والبحث عن موقع قيمة (`find`).',
      example: 'table.insert(arr, 40)\nlocal i = table.find(arr, 40)\ntable.remove(arr, i)'
    },
    {
      id: 'tool-dictionaries',
      name: 'Dictionaries ({ ["Key"] = Value })',
      category: 'Data Types',
      desc: 'جداول تربط كل قيمة بمفتاح وصفي لسهولة القراءة والتعديل عبر `dict["Key"]` أو `dict.Key`.',
      example: 'local menu = { ["Cola"] = 4 }\nmenu["Cola"] = 5'
    },
    {
      id: 'tool-pairs-ipairs',
      name: 'pairs() & ipairs()',
      category: 'Syntax',
      desc: 'حلقات للمرور على كل عناصر الجدول: `pairs` للقواميس، و `ipairs` للمصفوفات بالترتيب المتسلسل.',
      example: 'for k, v in pairs(menu) do print(k, v) end'
    },
    {
      id: 'tool-get-children',
      name: ':GetChildren()',
      category: 'Functions',
      desc: 'تُرجع جدولاً بكل الأبناء المباشرين داخل `Model` أو `Folder` أو `Workspace` لتعديلهم جماعياً.',
      example: 'for _, part in pairs(model:GetChildren()) do\n  print(part.Name)\nend'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيُطبع في `Output` عند تشغيل هذا الكود في `Luau`؟',
      code: `local items = {"Sword", "Shield", "Potion"}
print(items[2], #items)`,
      options: [
        '`Potion 3`',
        '`Shield 3` (لأن الترقيم يبدأ من `1` وعدد العناصر `3`)',
        '`Sword 2`',
        '`nil 3`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! الترقيم في `Luau` يبدأ من `1`، لذا `items[2]` هو `"Shield"`، ومعامل الطول `#items` يساوي `3`.',
      wrongHint: 'تذكّر: في `Luau` العنصر الأول هو `[1]` وليس `[0]`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `table.remove(arr, 2)` و `table.find(arr, 2)`؟',
      options: [
        '`table.remove` تحذف العنصر الموجود في **الموقع رقم 2**، بينما `table.find` تبحث عن **القيمة `2`** وترجع موقعها',
        'كلاهما يحذف القيمة `2` من المصفوفة',
        '`table.find` تضيف الرقم `2` إلى نهاية المصفوفة',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `table.remove` تأخذ **رقم الموقع (Index)**، بينما `table.find` تأخذ **القيمة (Value)** وتُرجع موقعها أو `nil`.',
      wrongHint: 'تذكّر تحذير الفيديو: ماذا يمثل المعامل الثاني في `table.remove` مقارنة بـ `table.insert` و `table.find`؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج حاول طباعة أول عنصر في المصفوفة باستخدام \`scores[0]\` فطُبع \`nil\`!
صلّح الفهرس ليطبع الرقم \`100\` بنجاح:`,
      starterCode: `local scores = {100, 200, 300}
print(scores[0])`,
      hint: 'في `Luau` تبدأ المصفوفات من الفهرس `1` وليس `0` (`scores[1]`).',
      validate: (res) => {
        const ok = res.printEvents.flat().some(p => p.type === 'number' && p.value === 100);
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! عدّلت الفهرس إلى `scores[1]` وطُبع `100` بنجاح.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `scores[1]` للحصول على `100`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات الجداول',
      prompt: 'طابق كل أداة من الفيديو السابع عشر بدورها الصحيح:',
      items: [
        { label: 'table.insert(t, val)', answer: 'إضافة قيمة جديدة إلى نهاية المصفوفة' },
        { label: 'table.find(t, val)', answer: 'البحث عن قيمة وإرجاع موقعها أو nil' },
        { label: 'ipairs(array)', answer: 'التكرار على مصفوفة بالترتيب المتسلسل (1, 2, 3...)' },
        { label: 'model:GetChildren()', answer: 'إرجاع جدول يحتوي كل الأبناء داخل الكائن' }
      ],
      choices: [
        'إضافة قيمة جديدة إلى نهاية المصفوفة',
        'البحث عن قيمة وإرجاع موقعها أو nil',
        'التكرار على مصفوفة بالترتيب المتسلسل (1, 2, 3...)',
        'إرجاع جدول يحتوي كل الأبناء داخل الكائن'
      ],
      explanation: 'رائع! أتقنت المصفوفات والقواميس و `pairs/ipairs` و `:GetChildren()`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق ما تعلمته في الفيديو السابع عشر:
- أنشئ قاموساً باسم \`menu\` يحتوي \`["Burger"] = 15\` و \`["Cola"] = 4\`.
- عدّل سعر \`menu["Burger"]\` ليصبح \`10\`.
- أنشئ مصفوفة \`local nums = {10, 20}\`، أضف لها \`30\` باستخدام \`table.insert\`, واطبع \`menu["Burger"]\` و \`#nums\` بـ \`print()\`.`,
      starterCode: `-- أنشئ القاموس menu وعدّل السعر، وأنشئ المصفوفة nums وأضف 30\n`,
      hint: 'local menu = { ["Burger"] = 15, ["Cola"] = 4 } ثم menu["Burger"] = 10 ثم local nums = {10, 20} ثم table.insert(nums, 30) ثم print(menu["Burger"], #nums)',
      validate: (res, code) => {
        const hasInsert = /table\.insert\s*\(/.test(code);
        const numsPrinted = res.printEvents.flat().filter(p => p.type === 'number').map(p => p.value);
        const has10 = numsPrinted.includes(10);
        const has3 = numsPrinted.includes(3);
        const missing = [];
        if (!hasInsert) missing.push('استخدام `table.insert(...)`');
        if (!has10) missing.push('طباعة السعر الجديد `10` لـ `menu["Burger"]`');
        if (!has3) missing.push('طباعة طول المصفوفة `#nums` (`3`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! جمعت بين القواميس والمصفوفات و `table.insert` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
