'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-08'] = {
  id: 'lesson-08',
  number: 8,
  title: 'If Statements — الجمل الشرطية (if / elseif / else)',
  videoUrl: 'https://www.youtube.com/watch?v=sTyqW1vSPSk',
  summary: 'في هذه الحلقة نضيف **المنطق واتخاذ القرار** إلى سكريبتاتنا باستخدام **الجمل الشرطية (`if`, `elseif`, `else`)**. نتعلم الفرق الحاسم بين `=` (التعيين) و `==` (المقارنة)، كيف يتفرّع الكود حسب تحقق الشرط، دمج الشروط داخل دالة `addition(number1, number2)`، والفرق الجوهري بين استخدام `if ... elseif` مقابل كتابة جملتي `if` منفصلتين.',
  sections: [
    {
      heading: '1. ما هي جملة `if` والفرق بين `=` و `==`؟ (00:00 – 03:35)',
      body: `نبدأ بتعطيل سكريبت الحلقة السابقة وإنشاء \`Script\` جديد داخل \`Workspace\` باسم \`IfStatements\`.
تُستخدم جملة \`if\` لتنفيذ جزء محدد من الكود **فقط إذا تحقق شرط معيّن** (يعيد قيمة منطقية \`true\` أو \`false\`):
- نبدأ بكلمة \`if\` **بأحرف صغيرة**، ثم نكتب الشرط، ثم كلمة \`then\`، ونضغط \`Enter\` فيُغلق المحرر الكتلة بـ \`end\` تلقائياً.
- **القاعدة الذهبية للمقارنة:**
  - علامة \`=\` الواحدة هي **عامل تعيين (Assignment)** لتخزين قيمة داخل متغير.
  - علامتا \`==\` هما **عامل مقارنة (Comparison)** للتحقق هل الطرفان متساويان أم لا!
- إذا كان الشرط \`2 + 2 == 4\` (\`true\`) ينفّذ المحرك ما بداخل الكتلة، أما إذا كان \`2 + 3 == 4\` (\`false\`) فيتخطّى الكتلة بالكامل ولا يطبع شيئاً.`,
      code: `-- مقارنة صحيحة (تُرجع true فينفّذ الأمر بداخلها):
if 2 + 2 == 4 then
  print("2 + 2 does equal to 4")
end

-- مقارنة خاطئة (تُرجع false فيتخطاها المحرك):
if 2 + 3 == 4 then
  print("لن يُطبع هذا السطر!")
end`,
      warningTip: `خطأ شائع جداً للمبتدئين: كتابة \`if 2 + 2 = 4 then\` بعلامة يساوي واحدة — هذا يسبب خطأ صياغة لأن \`=\` للتعيين وليس للمقارنة! استخدم \`==\` دائماً في المقارنات.`,
      gameUse: `جملة \`if\` هي عقل لعبتك: \`if playerCoins >= 100 then\` لفتح المتجر، أو \`if health <= 0 then\` لإعادة إحياء اللاعب.`
    },
    {
      heading: '2. إضافة فرع `else` عندما يفشل الشرط (03:35 – 05:00)',
      body: `ماذا لو أردنا تنفيذ كود بديل في حال **فشل** شرط \`if\`؟ هنا نستخدم كلمة \`else\`:
- تُكتب \`else\` على نفس مستوى محاذاة \`if\` و \`end\`، و**بدون** شرط و**بدون** كلمة \`then\`.
- إذا كان شرط \`if\` يساوي \`false\`، يقفز المحرك مباشرة إلى فرع \`else\` وينفّذ ما بداخله.`,
      code: `if 2 + 3 == 4 then
  print("2 + 3 equals 4")
else
  print("The if statement failed!")
end`,
      techTip: `حافظ دائماً على محاذاة \`if\` و \`else\` و \`end\` على نفس العمود، مع إزاحة (\`Indentation\`) للأسطر بداخل كل فرع ليبقى الكود نظيفاً وسهل القراءة.`,
      gameUse: `فرع \`else\` مثالي لرسائل الرفض: إذا كان رصيد اللاعب يكفي نشتري السيف، وإلا (\`else\`) نطبع رسالة "رصيدك غير كافٍ!".`
    },
    {
      heading: '3. التحقق من عدة شروط باستخدام `elseif` (05:00 – 07:25)',
      body: `أحياناً نحتاج اختبار **أكثر من شرط بالتسلسل** قبل الوصول إلى \`else\`. هنا نستخدم \`elseif\` (كلمة واحدة متصلة بدون مسافة!):
- يفحص المحرك \`if\` أولاً؛ إذا فشلت ينتقل لفحص \`elseif\` الأولى، ثم الثانية، وهكذا.
- **بمجرد نجاح أول شرط:** ينفّذ المحرك فرعه فقط و==يتخطّى كل بقية فروع \`elseif\` و \`else\`==.
- لا يدخل المحرك إلى \`else\` إلا إذا **فشلت كل الشروط** التي قبلها.`,
      code: `if 2 + 3 == 4 then
  print("2 + 3 == 4")
elseif 2 + 5 == 4 then
  print("2 + 5 == 4")
elseif 1 + 1 == 2 then
  print("1 + 1 does equal to 2")
else
  print("None of the conditions worked!")
end`,
      warningTip: `في لغة \`Luau\` تُكتب \`elseif\` **كلمة واحدة متصلة** (وليس \`else if\` بمسافة) ويجب أن تنتهي بكلمة \`then\`.`,
      gameUse: `تُستخدم \`if / elseif / else\` في أنظمة الرتب والمستويات: لو النقاط 1000+ رتبة ذهبية، \`elseif\` 500+ فضية، \`else\` برونزية.`
    },
    {
      heading: '4. دمج `if / elseif / else` داخل دالة بباراميترات (07:26 – 10:40)',
      body: `نجمع الآن بين الدرس #7 (الدوال والباراميترات) ودرس اليوم (الجمل الشرطية) في مثال الفيديو الكامل لدالة \`addition(number1, number2)\`:
- تحسب الدالة \`local result = number1 + number2\`.
- ثم تفحص قيمة \`result\`: هل تساوي \`4\`؟ أم \`6\`؟ أم غير ذلك (\`else\`)؟
- عند استدعائها بقيم مختلفة (\`(2, 2)\` و \`(3, 3)\` و \`(4, 2)\` و \`(10, 10)\`) يتصرف الكود بذكاء حسب الناتج في كل مرة!`,
      code: `local function addition(number1, number2)
  local result = number1 + number2

  if result == 4 then
    print("The result is equal to 4")
  elseif result == 6 then
    print("The result is equal to 6")
  else
    print("None of these results add up")
  end
end

addition(2, 2)   -- يطبع: The result is equal to 4
addition(3, 3)   -- يطبع: The result is equal to 6
addition(4, 2)   -- يطبع: The result is equal to 6
addition(10, 10) -- يطبع: None of these results add up`,
      gameUse: `دمج الدوال مع الجمل الشرطية هو النمط الأكثر استخداماً في برمجة ألعاب روبلوكس — مثل دالة \`buyItem(player, itemName)\` التي تفحص السعر والرصيد وتقرر النتيجة.`
    },
    {
      heading: '5. الفرق المهم: `if / elseif` مقابل جملتي `if` منفصلتين (10:41 – 12:48)',
      body: `في نهاية الحلقة يوضّح الشارح فرقاً دقيقاً ومهماً جداً:
- في هيكل **\`if ... elseif ... else\`**: يدخل المحرك في **فرع واحد فقط** كحد أقصى (أول شرط يتحقق) ثم يتخطى الباقي.
- أما إذا كتبت **جملتي \`if\` منفصلتين** تحت بعضهما: يفحص المحرك **كل جملة \`if\` بشكل مستقل**؛ فإذا تحقق الشرطان معاً سيُنفّذ **كلا الفرعين**!
- **تحدي نهاية الفيديو (\`Learning Objective\`):** جرّب بناء دالة تحتوي على \`if / elseif / else\` واختبرها بقيم مختلفة لتتأكد من عمل كل فرع.`,
      code: `local result = 4

-- جملتا if منفصلتان: يُفحص كل منهما بشكل مستقل (يطبع الرسالتين معاً!)
if result == 4 then
  print("First if passed!")
end

if result == 4 then
  print("Second if passed too!")
end`,
      gameUse: `تستخدم جمل \`if\` المنفصلة عندما يمكن تحقق أكثر من حالة في نفس الوقت (مثلاً: اللاعب يمتلك VIP **و** مستواه فوق 10 فيحصل على المكافأتين معاً).`
    }
  ],
  unlocks: [
    {
      id: 'tool-if-then-end',
      name: 'if condition then ... end',
      category: 'Syntax',
      desc: 'جملة شرطية تنفّذ الكود بداخلها فقط إذا كان الشرط يساوي `true`.',
      example: 'if score == 100 then\n  print("Winner!")\nend'
    },
    {
      id: 'tool-elseif-else',
      name: 'elseif / else',
      category: 'Syntax',
      desc: 'فروع إضافية للجملة الشرطية: `elseif` لفحص شرط بديل، و `else` كخيار أخير عند فشل كل الشروط.',
      example: 'if x == 1 then\n  print("One")\nelseif x == 2 then\n  print("Two")\nelse\n  print("Other")\nend'
    },
    {
      id: 'tool-comparison-eq',
      name: '== (Comparison Operator)',
      category: 'Syntax',
      desc: 'عامل المقارنة للتحقق من تساوي قيمتين (يعيد `true` أو `false`)، ويختلف عن `=` المخصص للتعيين.',
      example: 'if 2 + 2 == 4 then\n  print("Equal!")\nend'
    },
    {
      id: 'tool-multi-if-vs-elseif',
      name: 'Multiple if vs elseif',
      category: 'Patterns',
      desc: '`if/elseif` ينفّذ فرعاً واحداً فقط كحد أقصى، بينما جمل `if` المنفصلة تُفحص كلها وقد تُنفّذ معاً.',
      example: 'if isVip then giveBonus() end\nif isWeekend then giveDoubleXP() end'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الصحيح بين `=` و `==` في لغة `Luau`؟',
      options: [
        '`=` للمقارنة بين قيمتين، و `==` لتعريف المتغيرات',
        '`=` لتعيين وتخزين قيمة في متغير، و `==` للمقارنة والتحقق من التساوي داخل الشروط',
        'كلاهما متطابقان تماماً ويمكن التبديل بينهما داخل `if`',
        '`==` تُستخدم فقط مع النصوص `String`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `=` للتعيين (Assignment) و `==` للمقارنة (Comparison) وتُرجع قيمة `Boolean` (`true` أو `false`).',
      wrongHint: 'تذكّر الخطأ الذي ظهر في الفيديو عند كتابة `if 2 + 2 = 4 then`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'توقّع المخرجات',
      prompt: 'ماذا سيُطبع في نافذة `Output` عند تشغيل هذا الكود؟',
      code: `local score = 10

if score == 5 then
  print("Low")
elseif score == 10 then
  print("Medium")
elseif score == 10 then
  print("Also Ten")
else
  print("Other")
end`,
      options: [
        'سيطبع `Medium` ثم `Also Ten`',
        'سيطبع `Medium` فقط (لأن `elseif` يتوقف عند أول شرط يتحقق)',
        'سيطبع `Other` فقط',
        'لن يطبع شيئاً'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! في هيكل `if / elseif / else`، بمجرد تحقق أول شرط (`Medium`) يتم تجاهل بقية الفروع تلقائياً.',
      wrongHint: 'في سلسلة `if / elseif / else` كم فرعاً يمكن تنفيذه كحد أقصى؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج ارتكب خطأين شائعين في جملة \`if\` (استخدم \`=\` بدل \`==\`، وكتب \`else if\` بمسافة بدل \`elseif\`).
صلّح الكود حتى يطبع \`"Six!"\` بنجاح:`,
      starterCode: `local num = 6

if num = 4 then
  print("Four!")
else if num == 6 then
  print("Six!")
else
  print("Other")
end`,
      hint: 'غيّر `num = 4` إلى `num == 4`، واجمع `else if` لتصبح كلمة واحدة `elseif`.',
      validate: (res) => {
        const flat = res.printEvents.flat();
        const ok = flat.some(p => p.type === 'string' && String(p.value).includes('Six'));
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! صلّحت `==` و `elseif` وطُبعت `"Six!"` بنجاح.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Six!"` بعد إصلاح `==` و `elseif`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق فروع الجملة الشرطية',
      prompt: 'طابق كل كلمة مفتاحية بدورها الصحيح في `Luau`:',
      items: [
        { label: 'if ... then', answer: 'بداية فحص الشرط الأول' },
        { label: 'elseif ... then', answer: 'فحص شرط بديل إذا فشل الشرط السابق' },
        { label: 'else', answer: 'التنفيذ الافتراضي عند فشل جميع الشروط السابقة' },
        { label: 'جملتا if منفصلتان', answer: 'يُفحص كل شرط بشكل مستقل وقد يُنفّذ كلاهما' }
      ],
      choices: [
        'بداية فحص الشرط الأول',
        'فحص شرط بديل إذا فشل الشرط السابق',
        'التنفيذ الافتراضي عند فشل جميع الشروط السابقة',
        'يُفحص كل شرط بشكل مستقل وقد يُنفّذ كلاهما'
      ],
      explanation: 'رائع! أصبحت تتقن بنية الجمل الشرطية بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق مثال الفيديو الثامن: اكتب دالة محلية باسم \`checkSum(a, b)\` تحسب \`a + b\` وتستخدم \`if / elseif / else\`:
- إذا كان الناتج \`== 4\` تطبع \`"Four"\`.
- \`elseif\` إذا كان الناتج \`== 6\` تطبع \`"Six"\`.
- \`else\` تطبع \`"Other"\`.
ثم استدعِها 3 مرات: \`checkSum(2, 2)\` و \`checkSum(3, 3)\` و \`checkSum(5, 5)\`.`,
      starterCode: `-- اكتب دالة checkSum(a, b) باستخدام if / elseif / else واستدعِها\n`,
      hint: 'local function checkSum(a, b) local r = a + b if r == 4 then print("Four") elseif r == 6 then print("Six") else print("Other") end end',
      validate: (res, code) => {
        const hasElseIf = /\belseif\b/.test(code);
        const hasElse = /\belse\b/.test(code);
        const outs = res.outputs.map(s => String(s).trim().toLowerCase());
        const has4 = outs.some(s => s.includes('four'));
        const has6 = outs.some(s => s.includes('six'));
        const hasOther = outs.some(s => s.includes('other'));
        const missing = [];
        if (!hasElseIf) missing.push('استخدام `elseif`');
        if (!hasElse) missing.push('استخدام `else`');
        if (!has4) missing.push('طباعة `"Four"` عند `checkSum(2, 2)`');
        if (!has6) missing.push('طباعة `"Six"` عند `checkSum(3, 3)`');
        if (!hasOther) missing.push('طباعة `"Other"` عند `checkSum(5, 5)`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت دالة `checkSum` بـ `if / elseif / else` ونجحت في كل الحالات الثلاث **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
