'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-07'] = {
  id: 'lesson-07',
  number: 7,
  title: 'Parameters, Math, & Returns — الباراميترات والرياضيات والإرجاع',
  videoUrl: 'https://www.youtube.com/watch?v=kcxHckKcQxQ',
  summary: 'في هذه الحلقة نربط أربعة مفاهيم أساسية معاً: **العمليات الحسابية (`+`, `-`, `*`, `/`)** داخل سكريبت `Math`، ثم تطوير الدوال عبر **الباراميترات (`Parameters`) والوسائط (`Arguments`)** لتمرير قيم مختلفة لدالة `addition(number1, number2)`، ثم **جملة الإرجاع (`return`)** لإعادة الناتج وتخزينه في متغير خارجي (`local printResult = addition(8, 2)`), مع تذكير مهم بحفظ المشروع باستمرار (`Ctrl + S`).',
  sections: [
    {
      heading: '1. العمليات الحسابية الأساسية (`Math Operators`) في `Luau` (00:00 – 03:11)',
      body: `نبدأ بتعطيل سكريبت \`Functions\` من الدرس السابق وإنشاء \`Script\` جديد داخل \`Workspace\` باسم \`Math\`.
لإجراء الحسابات الرياضية الأساسية نضع رقمين وبينهما رمز العملية الحسابية، ويمكن تخزين الناتج مباشرة في متغير \`local\`:
- **الجمع (\`+\`):** مثل \`local addition = 2 + 2\` ← يطبع \`4\`.
- **الطرح (\`-\`):** مثل \`2 - 2\` ← \`0\`.
- **الضرب (\`*\` — عبر \`Shift + 8\`):** مثل \`2 * 2\` ← \`4\`.
- **القسمة (\`/\`):** مثل \`2 / 2\` ← \`1\`.`,
      code: `local addition = 2 + 2
print(addition) -- 4

print(2 - 2) -- 0
print(2 * 2) -- 4
print(2 / 2) -- 1`,
      warningTip: `تأكد دائماً أن القيم الحسابية تُكتب كأرقام (\`Number\`) بدون علامات تنصيص؛ لا يمكنك جمع نص \`String\` أو \`Boolean\` مع رقم.`,
      gameUse: `العمليات الحسابية تدير كل أرقام اللعبة: حساب الضرر، خصم تكلفة الشراء من العملات، مضاعفة النقاط، وحساب النسب المئوية.`
    },
    {
      heading: '2. الباراميترات (`Parameters`) والوسائط (`Arguments`) داخل الدوال (03:12 – 09:11)',
      body: `الآن نعطّل سكريبت \`Math\` ونعيد تفعيل سكريبت \`Functions\` من الدرس #6 لنطوّر دوالنا!
بدل أن تعطي الدالة نفس النتيجة الثابتة في كل استدعاء، نضيف **باراميترات (\`Parameters\`)** داخل القوسين \`()\` عند تعريف الدالة (نفس فكرة المتغيرات المؤقتة، نفصل بينها بفاصلة \`,\`):
- في مثال الفيديو: نعرّف \`local function addition(number1, number2)\` ونحسب \`local result = number1 + number2\` ثم \`print(result)\`.
- **الفرق بين \`Parameter\` و \`Argument\`:**
  - **\`Parameters\`:** الأسماء التي نكتبها في **تعريف الدالة** (\`number1, number2\`).
  - **\`Arguments\`:** القيم الفعلية التي نمرّرها عند **استدعاء الدالة** مثل \`addition(5, 2)\` و \`addition(3, 2)\` و \`addition(9, 4)\`.
- وهكذا تعطينا نفس الدالة نتائج مختلفة (\`7\`، \`5\`، \`13\`) حسب الوسائط التي نرسلها في كل استدعاء!`,
      code: `-- number1 و number2 هما الباراميترات (Parameters):
local function addition(number1, number2)
  local result = number1 + number2
  print(result)
end

-- القيم المرسلة هنا هي الوسائط (Arguments):
addition(5, 2) -- يطبع 7
addition(3, 2) -- يطبع 5
addition(9, 4) -- يطبع 13`,
      techTip: `يمكن للباراميترات استقبال **أي نوع بيانات** (\`Number\`, \`String\`, \`Boolean\`...) طالما أن العمليات التي تجريها داخل الدالة متوافقة مع ذلك النوع!`,
      gameUse: `الدوال ذات الباراميترات هي أساس الأنظمة القابلة لإعادة الاستخدام في الألعاب، مثل دالة \`damagePlayer(player, amount)\` أو \`spawnEnemy(enemyType, level)\`.`
    },
    {
      heading: '3. إرجاع النتائج بكلمة `return` وتخزينها في متغير (09:12 – 11:52)',
      body: `ماذا لو أردنا أن تُعيد الدالة النتيجة إلى مكان الاستدعاء بدلاً من طباعتها فقط داخل الدالة؟ هنا نستخدم كلمة **\`return\`** (بأحرف صغيرة):
- نحذف \`print(result)\` من داخل دالة \`addition\` ونكتب بدلاً منها **\`return result\`**.
- خارج الدالة ننشئ متغيراً يستقبل الناتج المُرجَع: \`local printResult = addition(8, 2)\`.
- عند استدعاء \`addition(8, 2)\`، تجمع الدالة \`8 + 2\` وتُرجع \`10\` مباشرة إلى المتغير \`printResult\`، ثم نطبعه بـ \`print(printResult)\` فيظهر \`10\` في \`Output\`!`,
      code: `local function addition(number1, number2)
  local result = number1 + number2
  return result -- يُرجع الناتج إلى مكان الاستدعاء
end

local printResult = addition(8, 2)
print(printResult) -- يطبع 10`,
      warningTip: `أي سطر يُكتب **بعد** \`return\` داخل نفس الدالة لن يُنفَّذ أبداً لأن \`return\` ينهي الدالة فوراً ويخرج منها بالقيمة.`,
      gameUse: `استخدام \`return\` يفصل "الحساب" عن "التصرف": مثلاً دالة \`calculateFinalPrice(price, discount)\` ترجع السعر النهائي، ثم تقرر أنت هل تعرضه في واجهة أو تخصمه من رصيد اللاعب.`
    },
    {
      heading: '4. تذكير الحفظ (`Ctrl + S`) وتحدي نهاية الفيديو (`Learning Objective`) (11:53 – 13:17)',
      body: `قبل إنهاء الحلقة يذكّرنا الشارح بعادة حاسمة: **احفظ مشروعك باستمرار** عبر \`File -> Save to File\` أو اختصار **\`Ctrl + S\`** حتى لا تفقد تقدمك.
- **تحدي نهاية الفيديو (\`Learning Objective\`):** أنشئ دوال جديدة للطرح (\`subtraction\`) والضرب (\`multiplication\`) والقسمة (\`division\`)، أو أضف باراميتراً ثالثاً \`number3\` إلى دالتك واستخدم \`return\` لإرجاع النتيجة وطباعتها!
- *(طبّق ذلك مباشرة في سؤال الكود الحر في الكويز بالأسفل!)*`,
      code: `local function multiplyThree(n1, n2, n3)
  return n1 * n2 * n3
end

local answer = multiplyThree(2, 3, 4)
print(answer) -- 24`,
      gameUse: `في الدرس القادم (**If Statements — الجمل الشرطية**) ستستخدم هذه الدوال والنتائج لاتخاذ قرارات ذكية داخل لعبتك!`
    }
  ],
  unlocks: [
    {
      id: 'tool-func-params',
      name: 'Parameters & Arguments',
      category: 'Functions',
      desc: 'الباراميترات هي المتغيرات المستقبِلة في تعريف الدالة، والوسائط هي القيم المُرسَلة عند استدعائها.',
      example: 'local function addition(number1, number2)\n  print(number1 + number2)\nend\naddition(5, 2)'
    },
    {
      id: 'tool-math-ops',
      name: 'Math Operators (+, -, *, /)',
      category: 'Syntax',
      desc: 'العمليات الحسابية الأساسية في `Luau`: الجمع `+`، الطرح `-`، الضرب `*` (`Shift + 8`)، والقسمة `/`.',
      example: 'local addition = 2 + 2\nlocal mult = 5 * 3'
    },
    {
      id: 'tool-func-return',
      name: 'return value',
      category: 'Functions',
      desc: 'إرجاع قيمة من داخل الدالة إلى مكان الاستدعاء وتخزينها في متغير خارجي لاستخدامها لاحقاً.',
      example: 'local function addition(a, b)\n  return a + b\nend\nlocal res = addition(8, 2)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيطبع هذا الكود في نافذة `Output`؟',
      code: `local function addition(number1, number2)
  local result = number1 + number2
  return result
end

local printResult = addition(8, 2)
print(printResult)`,
      options: [
        'لن يطبع شيئاً لأن `return` لا يطبع في `Output`',
        'سيطبع `10`',
        'سيطبع `82`',
        'سيُظهر خطأ `Unknown global printResult`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! دالة `addition(8, 2)` أرجعت `10` عبر `return`، وخُزّن الناتج في `printResult` ثم طُبع بـ `print(printResult)`.',
      wrongHint: 'تتبّع قيمة `number1 + number2` عندما تكون `8` و `2`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `print()` و `return` داخل دالة؟',
      options: [
        '`return` يطبع في `Output` فقط، بينما `print` يوقف اللعبة',
        '`return` يُعيد قيمة من الدالة لاستخدامها وتخزينها في الكود، بينما `print` يعرض رسالة في `Output` فقط',
        'لا يوجد أي فرق بينهما في `Luau`',
        '`return` يُستخدم فقط مع النصوص `String`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `return` يُرجع قيمة لنتيجة الاستدعاء في الكود، بينما `print` يطبع في نافذة `Output` للمعاينة والتتبع.',
      wrongHint: 'هل يمكنك تخزين ناتج `print()` في متغير؟ لا، هذا دور `return`.'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `الدالة \`subNumbers\` تفترض أن تُرجع ناتج طرح \`a - b\`، لكنها نسيت كلمة \`return\` فتبقى \`result\` فارغة (\`nil\`).
أضف \`return\` داخل الدالة حتى يُطبع \`15\` عند استدعاء \`subNumbers(25, 10)\`:`,
      starterCode: `local function subNumbers(a, b)
  local diff = a - b
end

local result = subNumbers(25, 10)
print(result)`,
      hint: 'أضف `return diff` قبل كلمة `end` داخل الدالة.',
      validate: (res) => {
        const flat = res.printEvents.flat();
        const printed15 = flat.some(p => p.type === 'number' && p.value === 15);
        if (printed15) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! أضفت `return diff` وأرجعت الدالة القيمة `15` بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من كتابة `return diff` داخل الدالة قبل `end`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم',
      prompt: 'طابق كل مصطلح بمعناه الصحيح في الفيديو السابع:',
      items: [
        { label: 'local function addition(number1, number2)', answer: 'تعريف دالة بباراميترات (Parameters)' },
        { label: 'addition(5, 2)', answer: 'تمرير وسائط (Arguments) واستدعاء الدالة' },
        { label: 'return result', answer: 'إرجاع ناتج العملية الحسابية إلى مكان الاستدعاء' },
        { label: 'Ctrl + S', answer: 'حفظ مشروع Roblox Studio بسرعة لتجنب فقدان العمل' }
      ],
      choices: [
        'تعريف دالة بباراميترات (Parameters)',
        'تمرير وسائط (Arguments) واستدعاء الدالة',
        'إرجاع ناتج العملية الحسابية إلى مكان الاستدعاء',
        'حفظ مشروع Roblox Studio بسرعة لتجنب فقدان العمل'
      ],
      explanation: 'رائع! أصبحت تفرّق بدقة بين الباراميترات، الوسائط، و `return`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق هدف الفيديو السابع: اكتب دالة محلية باسم \`calcTotal(price, tax)\` تُرجع عبر \`return\` ناتج \`price + tax\`، ثم استدعِها بالقيم \`100\` و \`20\` وخزّن الناتج في متغير واطبعه بـ \`print()\` (ليطبع \`120\`).`,
      starterCode: `-- عرّف calcTotal(price, tax) واستخدم return ثم اطبع النتيجة\n`,
      hint: 'local function calcTotal(price, tax) return price + tax end ثم local total = calcTotal(100, 20) ثم print(total)',
      validate: (res, code) => {
        const fn = res.locals.calcTotal || res.globals.calcTotal;
        const hasReturn = /\breturn\b/.test(code);
        const printed120 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 120);
        const fnOk = typeof fn === 'function' && fn(100, 20) === 120 && fn(50, 5) === 55;
        const missing = [];
        if (!fnOk) missing.push('تعريف `calcTotal(price, tax)` لتحسب `price + tax`');
        if (!hasReturn) missing.push('استخدام `return` لإرجاع الناتج');
        if (!printed120) missing.push('طباعة الناتج `120` عبر `print()`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! أنشأت دالة تستخدم الباراميترات و `return` وطبعت `120` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
