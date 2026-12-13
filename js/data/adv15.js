'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-15'] = {
  id: 'adv-15',
  number: 15,
  title: 'CFrames — الإحداثيات والدوران والمتجهات الاتجاهية (Angles / ToWorldSpace / LookVector)',
  videoUrl: 'https://www.youtube.com/watch?v=8Ycrq3yp-ME',
  summary: 'في الحلقة الخامسة عشرة من مسار المحترفين نتقن أقوى نوع بيانات ثلاثي الأبعاد في روبلوكس: **`CFrame` (Coordinate Frame)** الذي يجمع **الموقع (`Position`) والدوران (`Orientation`) معاً** في كائن واحد! نغطّي **`CFrame.new(x, y, z)`**، تدوير الكائنات عبر **`CFrame.Angles()`** مع **`math.rad()`** (لتحويل الدرجات إلى راديان)، توجيه قطعة لتنظر نحو هدف محدد عبر **`CFrame.new(startPos, lookPos)`**، دمج الـ CFrames بعملية **الضرب (`*`)** بدل الجمع، الفرق بين الإحداثيات العالمية والنسبية عبر **`:ToWorldSpace()`**، المتجهات الاتجاهية الثلاثة (**`LookVector`**, **`RightVector`**, **`UpVector`**)، وتحريك **`Model`** كامل عبر **`PrimaryPart.CFrame`** و `WeldConstraint`!',
  sections: [
    {
      heading: '1. أساسيات `CFrame` و `CFrame.Angles()` وتوجيه قطعة نحو هدف (00:00 – 13:28)',
      body: `بينما \`Vector3\` يمثّل 3 أرقام فقط (موقع أو حجم)، فإن **\`CFrame\`** يجمع **الموقع والدوران معاً** في قيمة واحدة:
- **نقل قطعة:** \`part.CFrame = CFrame.new(0, 0, 25)\`.
- **تدوير قطعة بـ \`CFrame.Angles(rx, ry, rz)\`:** انتبه! هذه الدالة تقبل الزوايا بوحدة **الراديان (\`Radians\`)** وليس الدرجات، لذلك نستخدم دائماً **\`math.rad(degrees)\`** (مثلاً \`CFrame.Angles(0, math.rad(45), 0)\` لتدوير القطعة 45 درجة حول محور \`Y\`).
- **توجيه قطعة لتنظر نحو هدف (\`Face Towards a Part\`):** يمكنك تمرير متجهين إلى \`CFrame.new(startPos, lookPos)\` فتبقى القطعة في \`startPos\` ولكن وجهها الأمامي يدور مباشرة نحو \`lookPos\`!`,
      code: `local part = script.Parent

-- 1. موقع جديد:
part.CFrame = CFrame.new(0, 5, 25)

-- 2. تدوير 45 درجة حول محور Y (باستخدام math.rad!):
part.CFrame = CFrame.Angles(0, math.rad(45), 0)

-- 3. توجيه القطعة لتنظر مباشرة نحو LookPart:
local lookPart = workspace:WaitForChild("LookPart")
part.CFrame = CFrame.new(part.Position, lookPart.Position)`,
      warningTip: `لا تكتب \`CFrame.Angles(0, 45, 0)\` مباشرة لأن 45 بالراديان تعادل أكثر من 2500 درجة! استخدم دائماً \`math.rad(45)\`.`
    },
    {
      heading: '2. دمج الـ `CFrame` بالضرب (`*`) والإحداثيات النسبية (`:ToWorldSpace()`) (13:29 – 21:42)',
      body: `لتحريك أو تدوير قطعة بالنسبة لحالتها الحالية باستخدام \`CFrame\`:
- **قاعدة الضرب (\`*\`):** في \`Vector3\` نجمع بالـ \`+\`، أما عند دمج \`CFrame\` مع \`CFrame\` آخر فنستخدم **علامة الضرب (\`*\`)**!
  - مثال: \`part.CFrame = part.CFrame * CFrame.new(25, 0, 0)\`.
- **الإحداثيات العالمية (\`Global\`) مقابل النسبية (\`Relative / Local\`):**
  - إذا كانت القطعة مائلة بزاوية 45 درجة وأردت تحريكها بالنسبة لمحاورها المحلية (كما في التبديل بـ \`Ctrl + L\` في ستوديو)، نستخدم **\`:ToWorldSpace(offsetCFrame)\`** (مثل تتبّع حيوان أليف خلف ظهر اللاعب دائماً أينما التفت!).`,
      code: `-- إزاحة CFrame بالضرب (*):
part.CFrame = part.CFrame * CFrame.new(25, 0, 0)

-- تحريك نسبي لمحاور القطعة المحلية عبر ToWorldSpace:
part.CFrame = part.CFrame:ToWorldSpace(CFrame.new(0, 5, 0))`,
      gameUse: `لجعل حيوان أليف (\`Pet\`) يتبع اللاعب خلف ظهره أينما التفت، نستخدم \`pet.CFrame = hrp.CFrame:ToWorldSpace(CFrame.new(0, 0, 4))\`!`
    },
    {
      heading: '3. المتجهات الاتجاهية (`LookVector` / `RightVector` / `UpVector`) وتحريك `Model` (21:43 – 30:51)',
      body: `يوفّر كل \`CFrame\` ثلاث خصائص اتجاهية جاهزة من نوع \`Vector3\` (طولها 1 ستد) لتحديد اتجاهات القطعة بدقة:
- **\`part.CFrame.LookVector\`:** الاتجاه الذي ينظر إليه **الوجه الأمامي** للقطعة (الأكثر استخداماً في إطلاق المقذوفات والأشعة!).
- **\`part.CFrame.RightVector\`:** الاتجاه إلى **يمين** القطعة.
- **\`part.CFrame.UpVector\`:** الاتجاه إلى **أعلى** القطعة.
  - لتحريك القطعة 25 ستد للأمام في الاتجاه الذي تنظر إليه: \`part.Position += part.CFrame.LookVector * 25\`.
- **تحريك \`Model\` كامل:** لأن الـ \`Model\` لا يملك خاصية \`CFrame\` مباشرة، نربط قطعه معاً بـ **\`WeldConstraint\`** ونحدد له **\`PrimaryPart\`**، ثم نعدّل **\`model.PrimaryPart.CFrame\`** فيتحرك الموديل بأكمله معاً!`,
      code: `-- تحريك القطعة 25 ستد في اتجاه وجهها الأمامي (LookVector):
local lookVec = part.CFrame.LookVector
part.Position = part.Position + (lookVec * 25)

-- تحريك Model كامل عبر PrimaryPart.CFrame (مع WeldConstraint):
model.PrimaryPart.CFrame = model.PrimaryPart.CFrame * CFrame.new(50, 0, 0)`,
      gameUse: `\`LookVector\` هو الأساس في إطلاق الرصاصات للأمام، دفع اللاعب للأمام (\`Dash\`)، وحساب اتجاه الكاميرا!`
    }
  ],
  unlocks: [
    {
      id: 'tool-cframe-new-angles',
      name: 'CFrame.new() & CFrame.Angles(math.rad(...))',
      category: 'Data Types',
      desc: 'نوع بيانات يجمع الموقع والدوران معاً؛ و `CFrame.Angles` يتطلب `math.rad()` لتحويل الدرجات إلى راديان.',
      example: 'part.CFrame = CFrame.new(0, 5, 0) * CFrame.Angles(0, math.rad(45), 0)'
    },
    {
      id: 'tool-cframe-toworldspace',
      name: 'CFrame * CFrame & :ToWorldSpace()',
      category: 'Data Types',
      desc: 'دمج الـ CFrames بالضرب (`*`) وتحريك الكائنات بالنسبة لمحاورها المحلية عبر `:ToWorldSpace()`.',
      example: 'pet.CFrame = hrp.CFrame:ToWorldSpace(CFrame.new(0, 0, 4))'
    },
    {
      id: 'tool-cframe-vectors',
      name: 'LookVector / RightVector / UpVector',
      category: 'Data Types',
      desc: 'متجهات اتجاهية من `CFrame` تحدد الأمام واليمين والأعلى للقطعة لتحريكها أو إطلاق مقذوفات بدقة.',
      example: 'part.Position += part.CFrame.LookVector * 25'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الوحدة التي تقبلها دالة `CFrame.Angles(x, y, z)`، وكيف نمرّر لها زاوية `45` درجة بشكل صحيح؟',
      options: [
        'تقبل الدرجات مباشرة: `CFrame.Angles(0, 45, 0)`',
        'تقبل الراديان (`Radians`)؛ فنستخدم `math.rad(45)` مثل: `CFrame.Angles(0, math.rad(45), 0)`',
        'تقبل نصوصاً مثل `"45deg"`',
        'تقبل قيماً بين `0` و `1` فقط'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `CFrame.Angles` يعمل بوحدة الراديان، لذلك نحول الدرجات دائماً باستخدام `math.rad(45)`.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 8:19 حول الراديان و `math.rad()`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي العملية الحسابية الصحيحة لدمج `CFrame` مع `CFrame` آخر (مثل إزاحة `part.CFrame` بمقدار `CFrame.new(25, 0, 0)`)؟',
      options: [
        'الجمع (`+`)',
        'الضرب (`*`)',
        'القسمة (`/`)',
        'النقطتان (`..`)'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! لدمج أو تطبيق إزاحة بين `CFrame` و `CFrame` نستخدم علامة الضرب `*` وليس الجمع `+`.',
      wrongHint: 'تذكّر الفارق الجوهري بين `Vector3` و `CFrame` في الدقيقة 16:51!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الخاصية التي تُرجع متجه الاتجاه الذي ينظر إليه الوجه الأمامي للقطعة؟',
      options: [
        '`part.CFrame.LookVector`',
        '`part.Size`',
        '`part.BrickColor`',
        '`part.Anchored`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `part.CFrame.LookVector` يُرجع `Vector3` يمثل اتجاه الوجه الأمامي للقطعة.',
      wrongHint: 'تذكّر المتجهات الثلاثة في الدقيقة 22:04: `LookVector`, `RightVector`, `UpVector`!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات CFrame',
      prompt: 'طابق كل تعبير من الفيديو الخامس عشر بوظيفته الصحيحة:',
      items: [
        { label: 'CFrame.new(startPos, lookPos)', answer: 'وضع القطعة في startPos وتوجيه وجهها الأمامي نحو lookPos' },
        { label: 'cf:ToWorldSpace(offset)', answer: 'تطبيق إزاحة نسبية لمحاور القطعة المحلية (مثل خلف ظهر اللاعب)' },
        { label: 'part.CFrame.LookVector * 25', answer: 'متجه إزاحة بمقدار 25 ستد في الاتجاه الأمامي للقطعة' },
        { label: 'model.PrimaryPart.CFrame', answer: 'تحريك Model كامل مرتبط بـ WeldConstraint عبر قطعته الرئيسية' }
      ],
      choices: [
        'وضع القطعة في startPos وتوجيه وجهها الأمامي نحو lookPos',
        'تطبيق إزاحة نسبية لمحاور القطعة المحلية (مثل خلف ظهر اللاعب)',
        'متجه إزاحة بمقدار 25 ستد في الاتجاه الأمامي للقطعة',
        'تحريك Model كامل مرتبط بـ WeldConstraint عبر قطعته الرئيسية'
      ],
      explanation: 'رائع! أتقنت أساسيات وعمليات `CFrame` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (CFrame Operations)',
      prompt: `طبّق ما تعلمته في الفيديو الخامس عشر:
- اضبط \`game.Workspace.Part.CFrame = CFrame.new(10, 5, 0)\`.
- ثم أزِحها بمقدار \`(5, 0, 10)\` باستخدام ضرب الـ CFrames: \`part.CFrame = part.CFrame * CFrame.new(5, 0, 10)\`.
- اطبع \`part.Position.X\` و \`part.Position.Z\`.`,
      starterCode: `local part = game.Workspace.Part

-- اضبط part.CFrame إلى (10, 5, 0) ثم اضربها في CFrame.new(5, 0, 10) واطبع X و Z
`,
      hint: 'part.CFrame = CFrame.new(10, 5, 0) part.CFrame = part.CFrame * CFrame.new(5, 0, 10) print(part.Position.X) print(part.Position.Z)',
      validate: (res) => {
        const p = res.workspace.Part;
        const posOk = Boolean(p && p.Position.X === 15 && p.Position.Y === 5 && p.Position.Z === 10);
        const outOk = res.outputs.some(s => String(s).includes('15')) && res.outputs.some(s => String(s).includes('10'));
        const missing = [];
        if (!posOk) missing.push('ضبط `part.CFrame` وضربها لتصبح النتيجة `(15, 5, 10)`');
        if (!outOk) missing.push('طباعة `part.Position.X` (`15`) و `part.Position.Z` (`10`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت عمليات `CFrame` والضرب ثلاثي الأبعاد بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
