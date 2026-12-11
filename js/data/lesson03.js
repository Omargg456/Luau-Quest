'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-03'] = {
  id: 'lesson-03', number: 3, title: 'Data Types — أنواع البيانات الأساسية',
  videoUrl: 'https://www.youtube.com/watch?v=guBUdlA1s6A',
  summary: 'في هذا الدرس ننتقل من مجرد الطباعة العشوائية إلى فهم "طبيعة" المعلومات التي يتعامل معها محرك روبلوكس: القيم المنطقية (Boolean)، الأرقام (Number)، والنصوص (String).',
  sections: [
    { heading: '1. لماذا نحتاج أنواع البيانات؟ (من نافذة Properties إلى الكود)', body: 'في روبلوكس ستوديو، لما تحدد أي Part وتفتح نافذة Properties، تلاحظ أن كل خاصية تقبل نوعاً مختلفاً من القيم: BrickColor تأخذ لوناً، CastShadow مربع اختيار (تشغيل/إيقاف)، و Transparency رقماً بين 0 و 1. لو كانت كل الخصائص من نوع واحد، ما كنا قدرنا نبني لعبة حقيقية.', code: `-- CastShadow   -> Boolean (true / false)\n-- Transparency -> Number  (0 إلى 1)\n-- Name         -> String  ("MyPart")`, techTip: 'نوع البيانات يحدد للكمبيوتر كيف يخزّن القيمة وما العمليات المسموح بها عليها. تستطيع جمع رقمين (10 + 5)، لكن لا تستطيع جمع كلمة "Sword" مع قيمة منطقية true.', gameUse: 'بيانات اللاعب هي خليط من هذه الأنواع: الاسم (String)، الصحة والذهب والسرعة (Number)، وهل اللاعب حي أو يمتلك VIP (Boolean).' },
    { heading: '2. القيم المنطقية — Boolean', body: 'نوع بيانات لا يقبل إلا قيمتين فقط: true (صح / مفعّل) أو false (خطأ / مطفأ). يُكتب بأحرف صغيرة دائماً وبدون علامات تنصيص.', code: `print(true)\nprint(false)`, techTip: 'لغة Luau حساسة لحالة الأحرف (Case-Sensitive): كتابة True أو FALSE خطأ. ووضع true داخل تنصيص "true" يحوّلها إلى String!', gameUse: 'عمود المنطق في الألعاب: isAlive، canAttack (أثناء الـ Cooldown)، isDoorOpen، و hasDoubleJump.' },
    { heading: '3. الأرقام — Number', body: 'تُستخدم لأي قيمة عددية: أرقام موجبة (100)، سالبة (-100)، وعشرية باستخدام النقطة (100.50) بدون علامات تنصيص.', code: `print(100)\nprint(-100)\nprint(100.50)`, techTip: 'لغة Luau تجمع كل الأرقام تحت نوع واحد هو number (64-bit floating-point)، وتسمح بالشرطة السفلية لتسهيل القراءة مثل 1_000_000.', gameUse: 'صحة اللاعب (100)، WalkSpeed (16)، Cooldown (0.75)، والشفافية Transparency (من 0 إلى 1).' },
    { heading: '4. النصوص — String', body: 'سلسلة حروف أو كلمات أو جمل محصورة بين علامتي تنصيص مزدوجة "..." أو مفردة \'...\' وكلاهما يُنشئ نفس نوع البيانات.', code: `print("This is a string.")\nprint('This is also a string.')`, techTip: 'وجود نوعين من التنصيص يسهّل كتابة الجمل التي تحتوي اقتباساً بداخلها مثل "Ahmad\'s Sword". وتذكّر: "100" نص بينما 100 رقم.', gameUse: 'أسماء اللاعبين، حوارات الـ NPCs، نصوص الواجهة UI، ومعرّفات العناصر مثل "MythicKatana".' }
  ],
  unlocks: [
    { id: 'tool-boolean', name: 'Boolean (true / false)', category: 'Data Types', desc: 'نوع بيانات منطقي له قيمتان فقط للتحكم في الحالات والتشغيل/الإيقاف.', example: 'print(true)\nprint(false)' },
    { id: 'tool-number', name: 'Number (100, -50, 3.14)', category: 'Data Types', desc: 'نوع البيانات الرقمي للأعداد الصحيحة والسالبة والعشرية بدون تنصيص.', example: 'print(100)\nprint(-25.5)' },
    { id: 'tool-string', name: 'String ("..." / \'...\')', category: 'Data Types', desc: 'نوع البيانات النصي للحروف والجمل داخل تنصيص مزدوج أو مفرد.', example: 'print("Hello Roblox")\nprint(\'Level 1\')' },
    { id: 'tool-case-sensitivity', name: 'Case Sensitivity', category: 'Syntax', desc: 'لغة Luau تفرق بين الأحرف الكبيرة والصغيرة: true و print يجب أن تكون lowercase.', example: '-- صح: print(true)\n-- خطأ: Print(True)' },
    { id: 'tool-quotes-rule', name: 'Matching Quotes Pattern', category: 'Patterns', desc: 'علامة التنصيص التي تبدأ بها النص يجب أن تكون نفسها التي تنهيه بها.', example: 'print("Player\'s HP")' }
  ],
  quiz: [
    { id: 'q1', type: 'predict', badge: 'توقّع المخرجات', prompt: 'أي من الأسطر التالية يطبع قيمة من نوع Boolean حقيقية (وليس نصاً أو خطأ)؟', code: `A) print("true")\nB) print(True)\nC) print(false)\nD) print('false')`, options: ['السطر A', 'السطر B', 'السطر C — كلمة false بأحرف صغيرة وبدون تنصيص', 'السطر D'], correctIndex: 2, explanation: 'السطر C هو الوحيد الصحيح كـ Boolean.' },
    { id: 'q2', type: 'debug', badge: 'اكتشف الخطأ وصلّحه', prompt: 'هذا الكود فيه خطآن في كتابة القيمة المنطقية والنص. عدّل الأسطر لتصبح صالحة في Luau:', starterCode: `print(True)\nprint("Welcome to Roblox')`, validatorId: 'lesson03_q2', hint: 'اكتب true بأحرف صغيرة ووحّد علامات التنصيص في السطر الثاني.' },
    { id: 'q3', type: 'fill', badge: 'أكمل النوع المناسب', prompt: 'اختر نوع البيانات الصحيح لكل خاصية داخل لعبة روبلوكس:', items: [{ label: 'CastShadow = true', answer: 'Boolean' }, { label: 'Transparency = 0.5', answer: 'Number' }, { label: 'WeaponName = "Katana"', answer: 'String' }, { label: 'ScoreChange = -25', answer: 'Number' }], choices: ['Boolean','Number','String'] },
    { id: 'q4', type: 'order', badge: 'رتّب الأسطر', prompt: 'رتّب الأسطر بحيث يطبع أولاً اسم اللعبة (String)، ثم حالة السيرفر (Boolean)، ثم عدد اللاعبين (Number):', lines: [{ id: 'l2', text: 'print(true) -- Server Open' }, { id: 'l3', text: 'print(24) -- Max Players' }, { id: 'l1', text: 'print("Island Maker") -- Game Title' }], correctOrder: ['l1','l2','l3'] },
    { id: 'q5', type: 'code', badge: 'تحدي كتابة كود حر', prompt: 'اكتب 3 أسطر print() تطبع: (1) قيمة Boolean، (2) رقم سالب أو عشري، و (3) نص بعلامات تنصيص مفردة (\'...\').', starterCode: `-- اكتب الحل هنا (3 أوامر print)\n`, validatorId: 'lesson03_q5' }
  ]
};
