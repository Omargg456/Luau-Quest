'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-11'] = {
  id: 'adv-11',
  number: 11,
  title: 'Module Scripts — المعمارية المعيارية ومشاركة الكود (require & Utility Modules)',
  videoUrl: 'https://www.youtube.com/watch?v=xYMbv8cS1os',
  summary: 'في الحلقة الحادية عشرة من مسار المحترفين نتعلّم النوع الثالث من السكريبتات في روبلوكس: **`ModuleScript`** — الحل الاحترافي لمنع تكرار الكود (`Duplicate Code`) ومشاركة الدوال والمتغيرات بين عدة سكريبتات! نغطّي كيف يعمل الـ `ModuleScript` كـ **جدول (`Table`) يُرجع قيمة واحدة فقط (`return module`)**، وكيف يستطيع كل من السيرفر والعميل الوصول إليه عند وضعه في `ReplicatedStorage`، واستدعاءه عبر **`require()`** (مع ملاحظة أن الكود بداخله لا يعمل إلا عند استدعاء `require()`!)، وطرق كتابة الدوال بداخله، وبناء **آلة حاسبة مساعدة (`BasicCalculator Utility Module`)**!',
  sections: [
    {
      heading: '1. ما هو `ModuleScript`؟ وكيف نستدعيه بـ `require()`؟ (00:00 – 07:52)',
      body: `إذا احتجت نفس الدالة أو المتغيرات في 3 سكريبتات مختلفة، فإن نسخ ولصق الكود في كل سكريبت يسبّب فوضى وصعوبة في التعديل.
- **الحل — \`ModuleScript\`:** سكريبت مشترك يُرجع جدولاً (\`local module = {} ... return module\`) يمكن لأي \`Script\` أو \`LocalScript\` استيراده واستخدام ما بداخله!
- **أين نضعه؟** إذا أردت أن يستخدمه **السيرفر والعميل معاً** ضعه في **\`ReplicatedStorage\`**، وإذا كان للسيرفر فقط ضعه في \`ServerScriptService\` أو \`ServerStorage\`.
- **الاستيراد عبر \`require()\`:**
  - خطأ المبتدئين: كتابة \`local mod = game.ReplicatedStorage.MyModule\` فقط (هذا يجلب الكائن نفسه وليس الجدول!).
  - الصحيح: **\`local mod = require(game.ReplicatedStorage.MyModule)\`** لاستلام الجدول المُرجَع والوصول لكل متغيراته ودواله!`,
      code: `-- داخل ModuleScript باسم MyModule في ReplicatedStorage:
local module = {
  myNumber = 10,
  myString = "Hello World"
}
return module

-- داخل Script في ServerScriptService:
local myMod = require(game.ReplicatedStorage.MyModule)
print(myMod.myNumber) -- 10
print(myMod.myString) -- Hello World`,
      gameUse: `تُستخدم الـ \`ModuleScripts\` لحفظ إعدادات اللعبة (\`Config\`), بيانات الأسلحة والأسعار، ودوال الحسابات المشتركة في مكان واحد منظم!`
    },
    {
      heading: '2. متى يعمل كود الـ `ModuleScript`؟ + طرق إضافة الدوال وقاعدة الـ `return` (07:53 – 14:22)',
      body: `ثلاث قواعد ذهبية يجب أن تعرفها عن \`ModuleScript\`:
- **لا يعمل من تلقاء نفسه:** أي كود تكتبه داخل \`ModuleScript\` (مثل \`print("Activated!")\`) **لن يعمل أبداً** عند تشغيل اللعبة إلا في اللحظة التي يستدعي فيها سكريبت آخر \`require(moduleScript)\`!
- **طرق إضافة الدوال والمتغيرات للجدول:** يمكنك كتابتها داخل الجدول مباشرة، أو خارجه بصياغة أنظف وأوضح:
  - \`function module.myFunction() ... end\`
  - أو \`module.myNumber = 10\`
- **قاعدة الإرجاع الواحدة (\`Return Rule\`):** الـ \`ModuleScript\` ==يجب أن يُرجع قيمة واحدة فقط== (\`return module\`) — ولهذا السبب نضع كل دوالنا ومتغيراتنا داخل **جدول واحد** ونُرجع ذلك الجدول!`,
      code: `local module = {}

print("Module loaded on require!")

function module.greet(name)
  print("Hello, " .. name .. "!")
end

return module`,
      techTip: `إذا نسيت سطر \`return module\` في نهاية الـ \`ModuleScript\` أو أرجعت أكثر من قيمة، سيُظهر روبلوكس خطأً فورياً عند استدعاء \`require()\`!`
    },
    {
      heading: '3. تطبيق عملي: بناء وحدة أدوات مساعدة (`BasicCalculator Utility Module`) (14:23 – 22:16)',
      body: `نطبّق المعمارية المعيارية ببناء \`ModuleScript\` باسم \`BasicCalculator\` يحتوي على دوال الجمع والطرح والضرب والقسمة (\`add\`, \`subtract\`, \`multiply\`, \`divide\`)، ثم نستدعيها من سكريبت خارجي في \`ServerScriptService\`:
- هذا النمط يُعرف بـ **\`Utility Script\`** (مكتبة دوال مساعدة قابلة لإعادة الاستخدام في أي مكان في لعبتك مثل مكتبات البحث أو حفظ البيانات).`,
      code: `-- ModuleScript باسم BasicCalculator في ReplicatedStorage:
local BasicCalculator = {}

function BasicCalculator.add(num1, num2)
  return num1 + num2
end

function BasicCalculator.subtract(num1, num2)
  return num1 - num2
end

function BasicCalculator.multiply(num1, num2)
  return num1 * num2
end

function BasicCalculator.divide(num1, num2)
  return num1 / num2
end

return BasicCalculator`,
      gameUse: `ابدأ بتقسيم لعبتك إلى وحدات صغيرة مركّزة (\`CombatModule\`, \`ShopModule\`, \`MathUtils\`) بدلاً من حشر آلاف الأسطر في سكريبت واحد ضخم!`
    }
  ],
  unlocks: [
    {
      id: 'tool-modulescript-require',
      name: 'ModuleScript & require()',
      category: 'Architecture',
      desc: 'سكريبت مشترك يُرجع جدولاً واحداً (`return module`) ويُستدعى من السيرفر أو العميل عبر `require(moduleScript)`.',
      example: 'local Calc = require(game.ReplicatedStorage.BasicCalculator)\nprint(Calc.add(5, 5))'
    },
    {
      id: 'tool-utility-module',
      name: 'Utility Module Pattern',
      category: 'Patterns',
      desc: 'تجميع الدوال المتكررة في `ModuleScript` واحد لمنع تكرار الكود وتسهيل الصيانة في المشاريع الكبيرة.',
      example: 'local Utils = {}\nfunction Utils.add(a, b) return a + b end\nreturn Utils'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الدالة الصحيحة لجلب الجدول المُرجَع من `ModuleScript` داخل سكريبت آخر؟',
      options: [
        '`game:GetService("MyModule")`',
        '`require(game.ReplicatedStorage.MyModule)`',
        '`game.ReplicatedStorage.MyModule:Play()`',
        '`game.ReplicatedStorage.MyModule:FireServer()`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! نستخدم `require(moduleScript)` لتشغيل الـ `ModuleScript` واستلام الجدول الذي يُرجعه.',
      wrongHint: 'تذكّر الدالة التي شرحها الفيديو في الدقيقة 5:36!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كتبت `print("Hello")` داخل `ModuleScript` في `ReplicatedStorage` وشغّلت اللعبة دون أن يستدعيه أي سكريبت آخر. ما الذي سيُطبع في `Output`؟',
      options: [
        'سيُطبع `"Hello"` فوراً',
        'لن يُطبع شيء؛ لأن `ModuleScript` لا يعمل إلا عندما يستدعيه سكريبت آخر عبر `require()`',
        'سيُطبع `"Hello"` مرتين',
        'سيظهر خطأ أحمر'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! الـ `ModuleScript` يبقى ساكناً ولا يُنفّذ أي كود بداخله حتى يستدعيه سكريبت آخر بـ `require()`.',
      wrongHint: 'تذكّر القسم "Running code on require()" في الدقيقة 7:53!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كم قيمة يُسمح للـ `ModuleScript` أن يُرجعها عبر كلمة `return`؟',
      options: [
        'قيمة واحدة فقط (ولذلك نضع كل دوالنا ومتغيراتنا داخل جدول واحد ونُرجعه)',
        'حتى 10 قيم مفصولة بفواصل',
        'لا يحتاج إلى `return` أبداً',
        'يُرجع أرقاماً فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! القاعدة الصارمة هي أن `ModuleScript` يُرجع قيمة واحدة فقط، لذلك نجمع كل شيء في `table` واحد.',
      wrongHint: 'تذكّر "Module Script Return Rule" في الدقيقة 13:46!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مفاهيم ModuleScript',
      prompt: 'طابق كل مفهوم من الفيديو الحادي عشر بدوره الصحيح:',
      items: [
        { label: 'require(mod)', answer: 'تشغيل الـ ModuleScript واستلام الجدول المُرجَع منه' },
        { label: 'return module', answer: 'إرجاع القيمة الواحدة (الجدول) في نهاية الـ ModuleScript' },
        { label: 'ReplicatedStorage', answer: 'المكان الأنسب لوحدة يحتاجها السيرفر والعميل معاً' },
        { label: 'Utility Module', answer: 'وحدة دوال مساعدة (مثل BasicCalculator) لمنع تكرار الكود' }
      ],
      choices: [
        'تشغيل الـ ModuleScript واستلام الجدول المُرجَع منه',
        'إرجاع القيمة الواحدة (الجدول) في نهاية الـ ModuleScript',
        'المكان الأنسب لوحدة يحتاجها السيرفر والعميل معاً',
        'وحدة دوال مساعدة (مثل BasicCalculator) لمنع تكرار الكود'
      ],
      explanation: 'رائع! أتقنت أساسيات `ModuleScript` والمعمارية المعيارية.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (BasicCalculator Module)',
      prompt: `طبّق نمط \`BasicCalculator\` الذي تعلمته في الفيديو الحادي عشر:
- أنشئ جدولاً باسم \`Calc\` يحتوي على دالتين: \`Calc.add(a, b)\` تُرجع \`a + b\`، و \`Calc.multiply(a, b)\` تُرجع \`a * b\`.
- اطبع ناتج \`Calc.add(5, 5)\` (\`10\`) وناتج \`Calc.multiply(5, 5)\` (\`25\`).`,
      starterCode: `local Calc = {}

-- أضف دالتي Calc.add و Calc.multiply ثم اطبع ناتج (5, 5) لكل منهما
`,
      hint: 'function Calc.add(a, b) return a + b end و function Calc.multiply(a, b) return a * b end ثم print(Calc.add(5, 5)) و print(Calc.multiply(5, 5))',
      validate: (res) => {
        const addOk = res.outputs.some(s => String(s).trim() === '10');
        const mulOk = res.outputs.some(s => String(s).trim() === '25');
        const missing = [];
        if (!addOk) missing.push('طباعة ناتج `Calc.add(5, 5)` (`10`)');
        if (!mulOk) missing.push('طباعة ناتج `Calc.multiply(5, 5)` (`25`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت واستدعيت وحدة `BasicCalculator` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
