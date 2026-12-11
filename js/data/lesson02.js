'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-02'] = {
  id: 'lesson-02',
  number: 2,
  title: 'Printing — إنشاء أول سكريبت وأمر الطباعة',
  videoUrl: 'https://www.youtube.com/watch?v=ei2Pc4xV1cQ',
  summary: 'أول خطوة فعلية في البرمجة بلغة `Luau`: ما هو السكريبت؟ كيف نضيف أول `Script`؟ كيف نفتح نافذة `Output` ونشغّل اللعبة بـ `Play` لنشاهد رسائلنا عبر `print()`؟',
  sections: [
    {
      heading: '1. ما هو السكريبت (`Script`) ولماذا نحتاجه؟',
      body: `تطوير الألعاب يتكون من عدة جوانب مثل البناء والتصميم وتصميم الواجهات، أما **البرمجة (Scripting)** فهي الجزء الذي يمنح لعبتك ==الحياة والوظيفة الفعلية==.
- بناء \`SpawnLocation\` يجعله مجرد مجسّم شكلي، لكن **السكريبت** هو الذي يجعل اللاعب يظهر فوقه عند الدخول ويعود إليه عند الخسارة.
- يمكنك تخيّل الـ \`Script\` كأنه **ورقة أوامر وتعليمات** يقرؤها محرك روبلوكس وينفذها خطوة بخطوة.
- نكتب هذه الأوامر بلغة برمجة خاصة بروبلوكس اسمها \`Luau\` (مبنية على لغة \`Lua\`), والالتزام بقواعد كتابتها يسمى **الـ Syntax**.`,
      techTip: `**ما الفرق بين \`Lua\` و \`Luau\`؟**
\`Luau\` هي النسخة المطوّرة والسريعة التي صممتها روبلوكس خصيصاً لمحركها انطلاقاً من \`Lua 5.1\`, وتضيف ميزات حديثة مثل الأنواع (\`Type Checking\`) وأداء أعلى بكثير.`,
      gameUse: `بدون السكريبتات، لعبتك مجرد مجسّم ثابت لا يتفاعل. بالسكريبتات تصنع المتاجر، أنظمة القتال، النقاط، الأبواب التفاعلية، والذكاء الاصطناعي للأعداء.`
    },
    {
      heading: '2. إنشاء أول `Script` وفتح نافذة `Output`',
      body: `أشهر مكانين لوضع السكريبتات العادية هما \`Workspace\` و \`ServerScriptService\`. في هذا الدرس نبدأ بوضع سكريبت داخل \`Workspace\`:
- اضغط علامة \`+\` بجانب \`Workspace\` واكتب \`Script\` ثم اختر **Script العادي**.
- سيفتح لك **محرر الكود (Script Editor)** تلقائياً، وستجد داخله سطراً افتراضياً جاهزاً هو \`print("Hello world!")\`.
- لإظهار مكان طباعة الرسائل: ارجع لتبويب اللعبة، افتح تبويب \`View\`، ثم اضغط على زر \`Output\`.
- أخيراً افتح تبويب \`Test\` واضغط \`Play\` لتجربة اللعبة، ولا تنسَ الضغط على \`Stop\` لإنهاء التجربة والعودة للتعديل.`,
      code: `-- السطر الافتراضي الذي تضعه روبلوكس في كل Script جديد:
print("Hello world!")`,
      techTip: `- لتكبير خط الكود داخل محرر ستوديو: اضغط \`Ctrl\` وحرّك عجلة الفأرة للأمام.
- في نافذة \`Output\`, لو ضغطت على اسم السكريبت بجانب الرسالة سينقلك مباشرة إلى السطر الذي نفّذ الأمر!`,
      gameUse: `نافذة \`Output\` هي "رادار المبرمج" — فيها تظهر كل رسائل الفحص وأي أخطاء برمجية باللون الأحمر مع رقم السطر بالضبط.`
    },
    {
      heading: '3. كتابة أمر `print()` وحساسية الأحرف',
      body: `أمر \`print()\` يطلب من روبلوكس طباعة أي رسالة نضعها بين قوسيه داخل نافذة \`Output\`.
للكتابة بشكل صحيح اتبع الصيغة الدقيقة:
- اكتب كلمة \`print\` **بأحرف صغيرة بالكامل**.
- افتح قوسين \`( )\` وبداخلهما علامتي تنصيص مزدوجتين \`"..."\`.
- اكتب رسالتك داخل علامتي التنصيص مثل \`print("Hello!")\`.`,
      code: `-- سكريبت يطبع سلسلة رسائل بالترتيب من الأعلى للأسفل
print("Hello!")
print("How are you doing?")
print("I'm doing very well!")`,
      warningTip: `لغة \`Luau\` ==حساسة لحالة الأحرف (Case-Sensitive)==:
- كتابة \`print("Hi")\` **صحيحة**.
- كتابة \`Print("Hi")\` أو \`PRINT("Hi")\` **خطأ** وسيظهر لك تنبيه أحمر في \`Output\`.`,
      gameUse: `يستخدم المحترفون \`print()\` يومياً للـ **Debugging** (تتبع الكود): مثلاً تكتب \`print("Player clicked buy")\` داخل دالة الشراء لتتأكد هل الكود وصل لهذه النقطة فعلاً أم لا.`
    },
    {
      heading: '4. تسلسل التنفيذ من الأعلى للأسفل',
      body: `يمكنك كتابة عدد لا نهائي من أوامر \`print()\` تحت بعضها، وكل سطر جديد تضغط له \`Enter\` ينتقل لرقم السطر التالي.
محرك روبلوكس يقرأ السكريبت **بالتسلسل من السطر 1 نزولاً للأسفل**، لذلك ستظهر الرسائل في \`Output\` بنفس الترتيب الذي كتبتها به تماماً.`,
      code: `print("Line 1: Game Started")
print("Line 2: Loading Map...")
print("Line 3: Ready to Play!")`,
      techTip: `يمكنك أيضاً طباعة **أكثر من قيمة** في نفس أمر \`print()\` بفصلها بفاصلة، مثل: \`print("Score:", 100)\`.`,
      gameUse: `تسلسل التنفيذ من الأعلى للأسفل يعني أنه يجب دائماً تجهيز البيانات أو المتغيرات في السطور العلوية قبل استخدامها في السطور السفلية.`
    }
  ],
  unlocks: [
    {
      id: 'tool-print',
      name: 'print(value)',
      category: 'Functions',
      desc: 'دالة مدمجة تطبع أي رسالة أو قيمة في نافذة `Output` للفحص والتتبع.',
      example: 'print("Hello Roblox!")'
    },
    {
      id: 'tool-output-window',
      name: 'Output Window',
      category: 'Studio UI',
      desc: 'النافذة التي تعرض مخرجات `print()` والتحذيرات والأخطاء البرمجية أثناء تشغيل اللعبة.',
      example: '-- لإظهارها: View -> Output'
    },
    {
      id: 'tool-script-object',
      name: 'Script (Server Script)',
      category: 'Studio UI',
      desc: 'ملف الأوامر البرمجية الذي يضيف الوظائف والتفاعل للعبة (يوضع في `Workspace` أو `ServerScriptService`).',
      example: '-- اضغط + بجانب ServerScriptService أو Workspace -> Script'
    },
    {
      id: 'tool-top-down',
      name: 'Top-Down Execution',
      category: 'Patterns',
      desc: 'ينفذ المحرك الأوامر بالترتيب من السطر الأول نزولاً إلى آخر سطر.',
      example: 'print("First")\nprint("Second")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي سطر من الأسطر التالية مكتوب بصيغة `print()` **صحيحة 100%** في لغة `Luau`؟',
      code: `A) Print("Hello!")
B) print("Hello!")
C) print(Hello!)
D) PRINT("Hello!")`,
      options: [
        'السطر `A` — لأن حرف `P` كبير',
        'السطر `B` — كلمة `print` بأحرف صغيرة مع أقواس وتنصيص',
        'السطر `C` — لأن النص لا يحتاج علامات تنصيص',
        'السطر `D` — لأن كل الحروف كبيرة'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! السطر `B` هو الوحيد الصحيح لأن `print` يجب أن تكون lowercase والنص داخل تنصيص.',
      wrongHint: 'تذكّر: لغة `Luau` حساسة لحالة الأحرف، والنصوص تحتاج علامات تنصيص.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'شغّلت لعبتك بالضغط على `Play` ولم تظهر لك رسالة `print("Hello world!")` في أي مكان. ما السبب الأرجح؟',
      options: [
        'أن نافذة `Output` غير مفتوحة من تبويب `View`',
        'أن لون الـ `Baseplate` رمادي',
        'أن السكريبت يحتاج على الأقل 5 أسطر ليشتغل',
        'أن أداة `Scale` كانت مفعّلة'
      ],
      correctIndex: 0,
      explanation: 'صحيح تماماً! بدون فتح نافذة `Output` من تبويب `View` لن ترى مخرجات أوامر `print()`.',
      wrongHint: 'أين تظهر رسائل `print()` داخل `Roblox Studio`؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `هذا السكريبت فيه خطأ يمنعه من الطباعة بشكل صحيح.
صلّح الكود حتى يطبع عبارة ترحيبية بنجاح في \`Output\`:`,
      starterCode: `Print("Hello Developer!")`,
      hint: 'انتبه لحالة أول حرف في كلمة `Print` — يجب أن تكون كلها أحرفاً صغيرة.',
      validate: (res, code) => {
        const flat = res.printEvents.flat();
        const ok = flat.some(p => p.type === 'string' && String(p.value).trim().length > 0);
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! حولت `Print` إلى `print` واشتغل السكريبت بنجاح.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة نص باستخدام `print("...")`.' };
      }
    },
    {
      id: 'q4',
      type: 'order',
      badge: 'رتّب المحادثة',
      prompt: `رتّب أوامر \`print()\` التالية بحيث تظهر المحادثة في \`Output\` بالترتيب الطبيعي من الأعلى للأسفل:`,
      lines: [
        { id: 'p3', text: 'print("I am doing very well!")' },
        { id: 'p1', text: 'print("Hello!")' },
        { id: 'p2', text: 'print("How are you doing?")' }
      ],
      correctOrder: ['p1', 'p2', 'p3'],
      explanation: 'مضبوط! المحرك ينفذ الأوامر من السطر 1 إلى السطر 3 بالترتيب.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر',
      prompt: `طبّق هدف الفيديو العملي: اكتب قصة قصيرة أو حواراً من **3 أسطر على الأقل** باستخدام \`print()\` بحيث يطبع كل سطر رسالة نصية مختلفة في \`Output\`:`,
      starterCode: `-- اكتب 3 أوامر print() على الأقل هنا\n`,
      hint: 'مثال: اكتب 3 أسطر تحت بعضها تبدأ بـ `print("...")` وفي كل سطر جملة مختلفة.',
      validate: (res) => {
        const strOutputs = res.printEvents.filter(ev => ev.some(p => p.type === 'string' && String(p.value).trim().length > 0));
        if (strOutputs.length >= 3) {
          return { ok: true, output: res.outputs, error: null, msg: 'مبدع! طبعت **3 رسائل نصية** بالترتيب بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: `طبعت حالياً **${strOutputs.length}** رسائل نصية — نحتاج **3** على الأقل.` };
      }
    }
  ]
};
