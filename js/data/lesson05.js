'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-05'] = {
  id: 'lesson-05',
  number: 5,
  title: 'Properties — تعديل خصائص الكائنات برمجياً',
  videoUrl: 'https://www.youtube.com/watch?v=zuwX4qwQTs8',
  summary: 'في هذه الحلقة ننتقل من تعديل الخصائص يدوياً في نافذة `Properties` إلى **تعديلها بالكود أثناء تشغيل اللعبة**! نتعلم اختصار التراجع `Ctrl + Z`، الوصول إلى الكائنات عبر التسلسل الهرمي والنقطة (`game.Workspace.Baseplate`)، تعديل خصائص `Transparency` و `Material` و `CastShadow`، وتخزين مرجع الكائن في متغير `local` لتنظيف الكود.',
  sections: [
    {
      heading: '1. لماذا نعدّل الخصائص بالكود؟ + التراجع `Ctrl + Z` وتنظيم السكريبت (00:00 – 02:30)',
      body: `في الدروس السابقة كنا نعدّل خصائص أي \`Part\` (مثل \`BrickColor\`) يدوياً من نافذة \`Properties\` **قبل** تشغيل اللعبة.
لكن القوة الحقيقية للبرمجة هي أنك تستطيع تغيير أي خاصية **أثناء تشغيل اللعبة (Runtime)** في أي لحظة تريدها!
- **اختصار مهم في ستوديو:** إذا غيّرت لون قطعة أو خاصية بالغلط، اضغط \`Ctrl + Z\` للتراجع (Undo) فوراً، أو استخدم سهمي التراجع والإعادة في أعلى اليسار.
- **تنظيم سكريبت الحلقة:** عطّل سكريبت \`Variables\` بإزالة الصح عن \`Enabled\`، ثم أضف \`Script\` جديداً داخل \`Workspace\` وسمّه \`Properties\` واحذف السطر الافتراضي.`,
      techTip: `التعديلات التي يجريها السكريبت أثناء \`Play\` تكون **مؤقتة لوقت التشغيل فقط**؛ بمجرد الضغط على \`Stop\` يعود كل شيء في ستوديو إلى حالته الأصلية تلقائياً.`,
      gameUse: `تعديل الخصائص أثناء اللعب هو أساس التفاعل في روبلوكس: إخفاء جسر عند الضغط على زر، تحويل لون قطعة إلى أحمر عند الخطر، أو تغيير خامة الأرضية إلى جليد.`
    },
    {
      heading: '2. الوصول إلى الكائنات عبر `game` والنقطة (`.`) (02:30 – 04:25)',
      body: `قبل أن تعدّل أي خاصية، يجب أولاً أن **تُخبر روبلوكس بمكان الكائن** داخل الهيكل الهرمي لـ \`Explorer\`.
نطبّق هذا في الفيديو على أرضية \`Baseplate\` الموجودة داخل \`Workspace\`:
- نبدأ دائماً بكلمة \`game\` **بأحرف صغيرة** (تتلوّن بالأزرق في المحرر وتمثّل الـ \`DataModel\` أي اللعبة كلها).
- للنزول خطوة إلى داخل أي مجلد أو كائن نضع **نقطة (\`.\`)** ثم اسم الابن:
  - \`game.Workspace\` للوصول إلى مجلد العالم ثلاثي الأبعاد.
  - \`game.Workspace.Baseplate\` للوصول إلى قطعة \`Baseplate\` نفسها.`,
      code: `-- التنقل داخل الهيكل الهرمي (Hierarchy) باستخدام النقطة (.):
-- game  -->  Workspace  -->  Baseplate
game.Workspace.Baseplate`,
      techTip: `في لغة \`Luau\` داخل روبلوكس، يوجد اختصار مدمج جاهز هو \`workspace\` (بحرف صغير) يساوي تماماً \`game.Workspace\`, لكن كتابة \`game.Workspace\` في البداية تساعدك على استيعاب التسلسل الهرمي بوضوح.`,
      gameUse: `نفس أسلوب النقطة (\`.\`) ستستخدمه للوصول لأي كائن في لعبتك، مثل \`game.Workspace.Door\` أو \`game.Lighting.ClockTime\`.`
    },
    {
      heading: '3. تعديل `Transparency` و `Material` أثناء اللعب (04:25 – 07:20)',
      body: `بعد الوصول إلى الكائن، نضع **نقطة (\`.\`) إضافية** ثم **اسم الخاصية** ثم علامة \`=\` ثم **القيمة الجديدة** (حسب نوع بيانات الخاصية!):
- **خاصية \`Transparency\` (نوعها \`Number\`):** نكتب \`game.Workspace.Baseplate.Transparency = 1\`. عند الضغط على \`Play\` ستختفي الأرضية تماماً، وعند الضغط على \`Stop\` تعود لوضعها الطبيعي.
- **خاصية \`Material\` (تقبل \`String\`):** نختار أي خامة من قائمة الخامات مثل \`"Brick"\` ونكتب \`game.Workspace.Baseplate.Material = "Brick"\`.
- وحتى نرى خامة الطوب بوضوح مع شفافية خفيفة، نغيّر \`Transparency\` إلى \`0.25\` (ربع شفافية فقط).`,
      code: `-- تعديل الشفافية (Number) والخامة (String) على Baseplate:
game.Workspace.Baseplate.Transparency = 0.25
game.Workspace.Baseplate.Material = "Brick"`,
      techTip: `في الأكواد الاحترافية الحديثة في \`Luau\` ستشاهد أيضاً كتابة الخامات عبر \`Enum\` مثل:\n\`baseplate.Material = Enum.Material.Brick\`\nوكلا الطريقتين (\`"Brick"\` و \`Enum.Material.Brick\`) تعملان بنجاح!`,
      warningTip: `تأكد دائماً من **مطابقة حالة الأحرف** لاسم الكائن واسم الخاصية تماماً كما تظهر في \`Explorer\` و \`Properties\` (مثلاً \`Transparency\` بحرف \`T\` كبير وليس \`transparency\`).`
    },
    {
      heading: '4. تخزين الكائن في متغير `local` + تعديل `CastShadow` (07:20 – 08:48)',
      body: `لاحظ أن تكرار \`game.Workspace.Baseplate\` في كل سطر يجعل الكود طويلاً ومملاً في القراءة.
هنا ندمج ما تعلمناه في الدرس #4 (المتغيرات!) مع درس اليوم:
- نخزّن مرجع الكائن **مرة واحدة** في متغير محلي: \`local baseplate = game.Workspace.Baseplate\`.
- الآن نكتب \`baseplate.Transparency\` و \`baseplate.Material\` مباشرة بشكل أنظف وأقصر بكثير!
- وبنفس الطريقة نعدّل خاصية منطقية (\`Boolean\`) مثل \`CastShadow\` التي تكون \`true\` افتراضياً فنحولها إلى \`false\`.`,
      code: `-- الطريقة الاحترافية النظيفة: تخزين مرجع الكائن في متغير local
local baseplate = game.Workspace.Baseplate

baseplate.Transparency = 0.25
baseplate.Material = "Brick"
baseplate.CastShadow = false`,
      gameUse: `تخزين الكائنات في متغيرات \`local\` في أعلى السكريبت ليس فقط للترتيب، بل يجعل لعبتك **أسرع** لأن المحرك لا يضطر للبحث داخل \`game.Workspace\` في كل سطر مجدداً.`
    },
    {
      heading: '5. تحدي نهاية الفيديو (`Learning Objective`) (08:49 – 09:24)',
      body: `في نهاية الحلقة يطلب منك الشارح تطبيق الفكرة بيدك:
- عدّل خصائص إضافية على \`Baseplate\`، **أو** اختر إحدى قطع \`Part\` التي أنشأتها في الدروس السابقة، أعد تسميتها في \`Explorer\` (مثلاً \`MagicPart\`)، خزّنها في متغير \`local\`، وعدّل خصائصها برمجياً (\`Transparency\`, \`Material\`, \`BrickColor\`, \`CastShadow\`, \`Anchored\`).
- *(يمكنك تطبيق هذا التحدي مباشرة في سؤال الكود الحر في الكويز بالأسفل، أو في \`مختبر Studio\` ومشاهدة التغيير حياً في معاينة العالم!)*`,
      code: `-- مثال لتحدي نهاية الفيديو على قطعة Part مخصصة:
local myPart = game.Workspace.Part
myPart.Transparency = 0.5
myPart.Material = "Neon"
myPart.CastShadow = false`,
      gameUse: `في الدرس القادم (**Functions — الدوال**) ستتعلم كيف تجمّع هذه التعديلات داخل أوامر قابلة لإعادة الاستخدام لتشغيلها متى شئت في لعبتك!`
    }
  ],
  unlocks: [
    {
      id: 'tool-dot-navigation',
      name: 'game.Workspace.Object (Dot Notation)',
      category: 'Syntax',
      desc: 'التنقل داخل الهيكل الهرمي لـ `Explorer` باستخدام النقطة (`.`) للوصول إلى أي كائن أو خاصية.',
      example: 'local part = game.Workspace.Part'
    },
    {
      id: 'tool-prop-transparency',
      name: 'Part.Transparency',
      category: 'Properties',
      desc: 'خاصية رقمية (`Number`) بين `0` (ظاهر بالكامل) و `1` (مخفي بالكامل) يمكن تعديلها أثناء اللعب.',
      example: 'game.Workspace.Part.Transparency = 0.25'
    },
    {
      id: 'tool-prop-material',
      name: 'Part.Material',
      category: 'Properties',
      desc: 'خاصية تحدد خامة سطح القطعة (مثل `"Brick"`, `"Neon"`, `"Wood"`, `"Metal"` أو عبر `Enum.Material`).',
      example: 'game.Workspace.Part.Material = "Brick"'
    },
    {
      id: 'tool-prop-castshadow',
      name: 'Part.CastShadow',
      category: 'Properties',
      desc: 'خاصية منطقية (`Boolean`) تتحكم في ما إذا كانت القطعة تُلقي ظلاً (`true` أو `false`).',
      example: 'game.Workspace.Part.CastShadow = false'
    },
    {
      id: 'tool-object-var-ref',
      name: 'Object Reference Variable',
      category: 'Patterns',
      desc: 'تخزين مسار كائن في متغير `local` لتجنب تكرار `game.Workspace...` وجعل الكود أنظف وأسرع.',
      example: 'local baseplate = game.Workspace.Baseplate\nbaseplate.Transparency = 0.5'
    },
    {
      id: 'tool-undo-shortcut',
      name: 'Ctrl + Z (Undo)',
      category: 'Studio UI',
      desc: 'اختصار التراجع السريع عن آخر تعديل قمت به داخل `Roblox Studio` (مع أسهم Undo/Redo بالأعلى).',
      example: '-- Ctrl + Z للتراجع | Ctrl + Y للإعادة'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عدّلت `game.Workspace.Baseplate.Transparency = 1` داخل `Script` ثم ضغطت `Play` فاختفت الأرضية. ماذا يحدث عندما تضغط `Stop`؟',
      options: [
        'تبقى الأرضية مخفية للأبد حتى تحذف السكريبت',
        'تعود الأرضية إلى وضعها الطبيعي فوراً لأن تغييرات السكريبت تحصل أثناء التشغيل فقط',
        'تُحذف قطعة `Baseplate` نهائياً من `Explorer`',
        'يتحول لونها إلى الأصفر تلقائياً'
      ],
      correctIndex: 1,
      explanation: 'صحيح! التغييرات البرمجية تُطبّق أثناء تشغيل اللعبة (`Play`) فقط، وبمجرد الضغط على `Stop` يعود العالم لحالته الأصلية في ستوديو.',
      wrongHint: 'تذكّر ما حدث في الفيديو فور الضغط على زر `Stop` بعد اختبار الشفافية.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الطريقة الصحيحة والأكثر نظافة لتخزين مرجع قطعة `Part` داخل `Workspace` ثم تعديل شفافيتها؟',
      code: `A) local part = Game.Workspace.Part
   part.transparency = 0.5

B) local part = game.Workspace.Part
   part.Transparency = 0.5

C) local part = "game.Workspace.Part"
   part.Transparency = 0.5`,
      options: [
        'الخيار `A` — لأن `Game` بحرف كبير',
        'الخيار `B` — `game` بحرف صغير و `Transparency` بحرف `T` كبير بدون تنصيص للمسار',
        'الخيار `C` — لأن المسار يجب أن يكون داخل تنصيص'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `game` دائماً بحرف صغير، والمسار لا يوضع داخل تنصيص، واسم الخاصية `Transparency` يبدأ بحرف كبير.',
      wrongHint: 'انتبه لحساسية الأحرف في `game` و `Transparency`، وتذكّر أن علامات التنصيص تحوّل المسار إلى نص عادي!'
    },
    {
      id: 'q3',
      type: 'fill',
      badge: 'طابق الخاصية بنوع بياناتها',
      prompt: 'اختر القيمة ونوع البيانات المناسب لكل خاصية من خصائص `Part` التي تعلمناها في الفيديو الخامس:',
      items: [
        { label: 'part.Transparency = ...', answer: '0.25 (Number)' },
        { label: 'part.Material = ...', answer: '"Brick" (String)' },
        { label: 'part.CastShadow = ...', answer: 'false (Boolean)' },
        { label: 'local p = ...', answer: 'game.Workspace.Part (Object Reference)' }
      ],
      choices: [
        '0.25 (Number)',
        '"Brick" (String)',
        'false (Boolean)',
        'game.Workspace.Part (Object Reference)'
      ],
      explanation: 'رائع! ربطت بنجاح بين أنواع البيانات (الدرس #3) وخصائص الكائنات (الدرس #5).'
    },
    {
      id: 'q4',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد تعديل شفافية \`game.Workspace.Part\` إلى \`0.5\` وإيقاف الظل \`CastShadow\` إلى \`false\`، لكنه ارتكب خطأين في الكود.
صلّح الكود ليعمل بنجاح:`,
      starterCode: `local part = game.Workspace.Part
part.Transparency = "0.5"
part.CastShadow = False`,
      hint: '`Transparency` يأخذ رقماً (`0.5` بدون تنصيص)، و `CastShadow` يأخذ `Boolean` بأحرف صغيرة (`false`).',
      validate: (res) => {
        const p = res.workspace.Part;
        const tOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.5) < 0.001;
        const sOk = p.CastShadow === false;
        if (tOk && sOk) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! صلّحت الخطأين وتم تحديث `Transparency = 0.5` و `CastShadow = false` بنجاح.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: `الحالة الحالية: Transparency=${p.Transparency} (المطلوب رقم 0.5) | CastShadow=${p.CastShadow} (المطلوب false).` };
      }
    },
    {
      id: 'q5',
      type: 'order',
      badge: 'رتّب خطوات الكود النظيف',
      prompt: 'رتّب الأسطر التالية لبناء سكريبت نظيف يخزّن مرجع القطعة في متغير ثم يعدّل خصائصها:',
      lines: [
        { id: 'c3', text: 'part.Material = "Brick"' },
        { id: 'c1', text: 'local part = game.Workspace.Part' },
        { id: 'c4', text: 'part.CastShadow = false' },
        { id: 'c2', text: 'part.Transparency = 0.25' }
      ],
      correctOrder: ['c1', 'c2', 'c3', 'c4'],
      explanation: 'مضبوط! نعرّف المتغير `part` أولاً في السطر 1 ثم نعدّل خصائصه في الأسطر التالية.'
    },
    {
      id: 'q6',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق هدف الفيديو الخامس على \`game.Workspace.Part\`:
- خزّن مرجع \`game.Workspace.Part\` داخل متغير \`local\`.
- غيّر \`Transparency\` إلى \`0.25\`.
- غيّر \`Material\` إلى \`"Brick"\` (أو \`Enum.Material.Brick\`).
- غيّر \`CastShadow\` إلى \`false\`.`,
      starterCode: `-- خزّن مرجع game.Workspace.Part في متغير وعدّل الخصائص الثلاث\n`,
      hint: 'local p = game.Workspace.Part ثم p.Transparency = 0.25 ثم p.Material = "Brick" ثم p.CastShadow = false',
      validate: (res, code) => {
        const p = res.workspace.Part;
        const usedLocal = /\blocal\b/.test(code);
        const tOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.25) < 0.001;
        const mOk = p.Material === 'Brick';
        const sOk = p.CastShadow === false;
        const missing = [];
        if (!usedLocal) missing.push('تخزين المرجع في متغير `local`');
        if (!tOk) missing.push('`Transparency = 0.25`');
        if (!mOk) missing.push('`Material = "Brick"`');
        if (!sOk) missing.push('`CastShadow = false`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! عدّلت الخصائص الثلاث بنجاح باستخدام متغير `local` **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
