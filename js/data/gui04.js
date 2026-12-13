'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-04'] = {
  id: 'gui-04',
  number: 4,
  title: 'Scale vs Offset (UDim2) — تحجيم وموضع الواجهات لجميع الأجهزة',
  videoUrl: 'https://www.youtube.com/watch?v=em_XglmWSEU',
  summary: 'من أهم الحلقات التقنية في مسار الواجهات! نحل مشكلة خروج الواجهة عن الشاشة على الهواتف والأجهزة المختلفة: نفهم الفرق بين **الفضاء ثلاثي الأبعاد (`X, Y, Z`) وثنائي الأبعاد (`X, Y`)** ونقطة الأصل `(0, 0)` أعلى اليسار، والفرق الجوهري بين **`Offset` (بكسل ثابت)** و **`Scale` (نسبة مئوية من `0` إلى `1`)**، وكيف نختبر لعبتنا على **محاكي الأجهزة (`Device Emulators`)**، ثم نبرمج `Position` و `Size` باستخدام نوع البيانات **`UDim`** و **`UDim2.new()`**!',
  sections: [
    {
      heading: '1. المشكلة الحقيقية: لماذا تختفي الواجهة على الهواتف؟ + الفضاء 2D ونقطة الأصل (00:00 – 04:26)',
      body: `قد تصمّم \`TextLabel\` وتبدو ممتازة على شاشة الكمبيوتر، لكن بمجرد تصغير النافذة أو فتح اللعبة على **هاتف أو آيباد** تجدها مقصوصة أو مختفية تماماً خارج الشاشة!
لفهم السبب والحل، نقارن بين الفضاءين:
- **الفضاء ثلاثي الأبعاد (\`3D Workspace\`):** يستخدم 3 محاور \`(X, Y, Z)\` ونقطة الأصل \`(0, 0, 0)\` في وسط العالم.
- **شاشة الواجهات ثنائية الأبعاد (\`2D GUI\`):** تستخدم محورين فقط \`(X, Y)\` — المحور \`X\` أفقي (من اليسار إلى اليمين) والمحور \`Y\` عمودي (من الأعلى إلى الأسفل).
- **نقطة الأصل (\`2D Origin\`):** تقع دائماً في **الزاوية العلوية اليسرى للشاشة \`(0, 0)\`**؛ كلما زاد \`X\` تحرك العنصر يميناً، وكلما زاد \`Y\` نزل العنصر للأسفل.
- **\`Offset\`:** يمثل عدد **البكسلات الثابتة (Pixels)** بعيداً عن نقطة الأصل (مثل \`500\` بكسل يميناً و \`500\` بكسل للأسفل) — ==وبسبب أنه رقم بكسل ثابت، لا يتأقلم مع الشاشات الصغيرة==!`,
      gameUse: `معظم لاعبي روبلوكس يلعبون من الهواتف والأجهزة اللوحية؛ إهمال \`Scale\` يعني أن أكثر من نصف لاعبيك لن يتمكنوا من رؤية أزرار لعبتك!`
    },
    {
      heading: '2. `Scale` مقابل `Offset` — القاعدة الذهبية للواجهات المتجاوبة (04:27 – 09:52)',
      body: `عند فتح خاصية \`Position\` أو \`Size\` في \`Properties\`، ستجد لكل من \`X\` و \`Y\` قيمتين: **\`Scale\`** و **\`Offset\`**:
- **\`Offset\` (بكسل ثابت):** رقم بالبكسل لا يتغير عند تغيّر حجم الشاشة.
- **\`Scale\` (نسبة من الشاشة):** رقم عشري بين **\`0\` و \`1\`** يُحسب تلقائياً كنسبة من دقة شاشة اللاعب (\`0\` = بداية الشاشة، \`0.5\` = منتصف الشاشة / 50%، \`1\` = نهاية الشاشة / 100%).
- **توصية الشارح الذهبية:** ==اجعل قيم \`Offset\` دائماً \`0\` واستخدم \`Scale\` فقط== لكل من \`Position\` و \`Size\` (مثلاً \`Size\` بمقياس \`0.5\` و \`0.5\` يعني نصف عرض ونصف ارتفاع أي شاشة سواء هاتف أو تلفاز!).`,
      techTip: `عندما تغيّر حجم أو موضع عنصر بالماوس في ستوديو، إذا كانت قيمة \`Scale\` صفراً فسيعدّل ستوديو الـ \`Offset\` تلقائياً! لذلك ابدأ بوضع قيمة \`Scale\` صغيرة وتصفير \`Offset\` أولاً.`,
      gameUse: `باستخدام \`Scale\` في \`Position\` و \`Size\` مع \`TextScaled = true\` من الدرس #3، ستحصل على واجهة متناسقة 100% على كل الأجهزة تلقائياً.`
    },
    {
      heading: '3. اختبار واجهتك على الهواتف عبر محاكي الأجهزة (`Device Emulators`) (09:53 – 12:22)',
      body: `كيف تتأكد أن واجهتك ممتازة على iPhone أو iPad بدون امتلاك الجهاز؟ توفّر روبلوكس ميزة **\`Device Emulators\`**:
- من الشريط العلوي افتح تبويب **\`Test\`** ← قسم **\`Emulation\`** ← اضغط **\`Device\`**.
- من القائمة اليسرى اختر نوع الجهاز (مثل **\`iPhone 14 Pro\`** أو Tablet أو Console).
- من القائمة اليمنى اختر طريقة العرض: \`Physical Size\` (الحجم الفيزيائي الحقيقي)، أو **\`Actual Resolution\`** (الأفضل للاختبار)، أو \`Fit to Window\`.
- وعند الضغط على \`Play\` ستدخل اللعبة بأزرار الجوال الحقيقية (عصا التحكم + زر القفز) لتختبر واجهتك كما يراها لاعب الجوال!`,
      gameUse: `اجعل اختبار واجهتك على محاكي هاتف مثل \`iPhone 14 Pro\` عادة ثابتة بعد تصميم أي قائمة أو متجر في لعبتك.`
    },
    {
      heading: '4. نوعا البيانات `UDim` و `UDim2` وتعديل `Position` و `Size` بالكود (12:23 – 18:49)',
      body: `لماذا تحتوي \`Position\` و \`Size\` على 4 أرقام؟ لأن نوع بياناتهما هو **\`UDim2\`**:
- **\`UDim\` (بُعد واحد):** يجمع قيمتين لمحور واحد فقط هما \`(Scale, Offset)\`.
- **\`UDim2\` (بُعدان):** يجمع قيمتي \`UDim\` لمحوري \`X\` و \`Y\` معاً، أي **4 أرقام بالترتيب**:
  \`UDim2.new(xScale, xOffset, yScale, yOffset)\`.
- لتعديل موضع أو حجم عنصر واجهة أثناء اللعب نستخدم \`LocalScript\` داخل العنصر ونكتب \`UDim2.new(...)\` (بحرف \`U\` و \`D\` كبيرين!).`,
      code: `-- داخل LocalScript في TextLabel:
local text = script.Parent

task.wait(5)
print("GUI has been changed!")

-- تحريك الموضع إلى منتصف الشاشة باستخدام Scale فقط (Offsets = 0):
text.Position = UDim2.new(0.5, 0, 0.5, 0)

-- تصغير الحجم إلى ربع عرض وربع ارتفاع الشاشة:
text.Size = UDim2.new(0.25, 0, 0.25, 0)`,
      techTip: `اختصار حديث ورائع في \`Luau\`: بدل كتابة الأصفار للـ \`Offset\` في كل مرة، يمكنك استخدام **\`UDim2.fromScale(0.5, 0.5)\`** وهي تساوي تماماً \`UDim2.new(0.5, 0, 0.5, 0)\`! (ويوجد أيضاً \`UDim2.fromOffset(200, 50)\` للبكسل).`,
      warningTip: `تذكّر دائماً ترتيب الأرقام الأربعة في \`UDim2.new()\`: **(X Scale, X Offset, Y Scale, Y Offset)** — الخلط بين الـ Scale والـ Offset هو أكثر خطأ يضع الواجهة خارج الشاشة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-scale-vs-offset',
      name: 'Scale (0..1) vs Offset (Pixels)',
      category: 'Patterns',
      desc: '`Scale` نسبة مئوية من الشاشة (0 إلى 1) تتجاوب مع كل الأجهزة، بينما `Offset` بكسلات ثابتة لا تتجاوب.',
      example: '-- استخدم Scale واجعل Offset = 0:\nlabel.Size = UDim2.new(0.5, 0, 0.25, 0)'
    },
    {
      id: 'tool-udim-udim2',
      name: 'UDim2.new(xS, xO, yS, yO)',
      category: 'Data Types',
      desc: 'نوع بيانات ثنائي الأبعاد لـ `Position` و `Size` في الواجهات يجمع `(xScale, xOffset, yScale, yOffset)`.',
      example: 'text.Position = UDim2.new(0.5, 0, 0.5, 0)\ntext.Size = UDim2.fromScale(0.25, 0.25)'
    },
    {
      id: 'tool-device-emulator',
      name: 'Device Emulator (Test -> Device)',
      category: 'Studio UI',
      desc: 'أداة في تبويب `Test` لمحاكاة شاشات الهواتف والأجهزة اللوحية والكونسول واختبار تجاوب الواجهات.',
      example: '-- Test -> Emulation -> Device -> iPhone 14 Pro'
    },
    {
      id: 'tool-2d-origin',
      name: '2D Screen Origin (0, 0)',
      category: 'Patterns',
      desc: 'نقطة الأصل في شاشة الواجهات 2D تقع في الزاوية العلوية اليسرى؛ `X` يزداد يميناً و `Y` يزداد للأسفل.',
      example: '-- (0, 0) أعلى اليسار | (0.5, 0.5) المنتصف | (1, 1) أسفل اليمين'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أين تقع نقطة الأصل `(0, 0)` في نظام إحداثيات الواجهات ثنائية الأبعاد (`2D GUI`) في روبلوكس؟',
      options: [
        'في منتصف الشاشة تماماً',
        'في الزاوية العلوية اليسرى من الشاشة (Top-Left Corner)',
        'في الزاوية السفلية اليمنى من الشاشة',
        'فوق قطعة `SpawnLocation` في `Workspace`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! نقطة الأصل `(0, 0)` تقع أعلى يسار الشاشة؛ بزيادة `X` يتحرك العنصر يميناً، وبزيادة `Y` ينزل للأسفل.',
      wrongHint: 'تذكّر ما حدث في الفيديو عندما ضبط الشارح موضع `TextLabel` على `{0, 0}, {0, 0}`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا ينصح الشارح باستخدام `Scale` وتصفير `Offset` عند ضبط `Position` و `Size`؟',
      options: [
        'لأن `Offset` لا يعمل على أجهزة الكمبيوتر',
        'لأن `Scale` يُحسب كنسبة مئوية (0..1) من دقة الشاشة فيتأقلم تلقائياً مع الهواتف والآيباد والكمبيوتر والتلفاز',
        'لأن `Scale` يجعل لون الخلفية شفافاً تلقائياً',
        'لأن `UDim2.new()` لا تقبل أرقاماً أكبر من `1`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `Scale` يتناسب مع أي دقة شاشة، أما `Offset` فهو عدد بكسلات ثابت قد يخرج عن الشاشات الصغيرة.',
      wrongHint: 'ماذا حدث للـ `TextLabel` في بداية الفيديو عندما صغّر الشارح نافذة ستوديو وهي تستخدم `Offset`؟'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في السطر `UDim2.new(0.25, 0, 0.5, 0)`، ماذا يمثل الرقم `0.5`؟',
      options: [
        '`X Scale` (نسبة العرض)',
        '`X Offset` (بكسل أفقي)',
        '`Y Scale` (نسبة المحور العمودي — 50%)',
        '`Y Offset` (بكسل عمودي)'
      ],
      correctIndex: 2,
      explanation: 'صحيح! الترتيب دائماً `(xScale, xOffset, yScale, yOffset)`؛ فالرقم الثالث (`0.5`) هو `Y Scale`.',
      wrongHint: 'عدّ المعاملات الأربعة بالترتيب: 1: `X Scale`، 2: `X Offset`، 3: `Y Scale`، 4: `Y Offset`.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم والأدوات',
      prompt: 'طابق كل مصطلح من الفيديو الرابع بدوره الصحيح:',
      items: [
        { label: 'UDim', answer: 'قيمة أحادية البُعد لمحور واحد (Scale و Offset)' },
        { label: 'UDim2', answer: 'قيمة ثنائية الأبعاد تجمع X و Y (4 أرقام)' },
        { label: 'Scale (0 to 1)', answer: 'نسبة مئوية تتأقلم مع دقة شاشة كل جهاز' },
        { label: 'Test -> Device Emulator', answer: 'اختبار الواجهة على شاشات الهواتف والكونسول داخل ستوديو' }
      ],
      choices: [
        'قيمة أحادية البُعد لمحور واحد (Scale و Offset)',
        'قيمة ثنائية الأبعاد تجمع X و Y (4 أرقام)',
        'نسبة مئوية تتأقلم مع دقة شاشة كل جهاز',
        'اختبار الواجهة على شاشات الهواتف والكونسول داخل ستوديو'
      ],
      explanation: 'رائع! أتقنت `Scale` و `Offset` و `UDim2` ومحاكاة الأجهزة بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (UDim2)',
      prompt: `طبّق مثال الفيديو الرابع برمجياً:
- أنشئ \`TextLabel\` باسم \`"ResponsiveLabel"\` داخل \`game.StarterGui\`.
- اضبط \`label.Position = UDim2.new(0.5, 0, 0.5, 0)\` (أو \`UDim2.fromScale(0.5, 0.5)\`).
- اضبط \`label.Size = UDim2.new(0.25, 0, 0.25, 0)\` (أو \`UDim2.fromScale(0.25, 0.25)\`).
- اطبع \`label.Size\` في \`Output\`.`,
      starterCode: `-- أنشئ ResponsiveLabel واضبط Position و Size باستخدام UDim2\n`,
      hint: 'local label = Instance.new("TextLabel") label.Name = "ResponsiveLabel" label.Position = UDim2.new(0.5, 0, 0.5, 0) label.Size = UDim2.new(0.25, 0, 0.25, 0) label.Parent = game.StarterGui print(label.Size)',
      validate: (res, code) => {
        const lbl = res.services.StarterGui.FindFirstChild('ResponsiveLabel');
        const usedUDim2 = /UDim2\.(new|fromScale)\s*\(/.test(code);
        const posOk = lbl && String(lbl.Position).replace(/\s/g, '') === '{0.5,0},{0.5,0}';
        const sizeOk = lbl && String(lbl.Size).replace(/\s/g, '') === '{0.25,0},{0.25,0}';
        const outOk = res.outputs.some(s => String(s).includes('0.25'));
        const missing = [];
        if (!lbl || lbl.ClassName !== 'TextLabel') missing.push('إنشاء `TextLabel` باسم `"ResponsiveLabel"` داخل `game.StarterGui`');
        if (!usedUDim2) missing.push('استخدام `UDim2.new()` أو `UDim2.fromScale()`');
        if (!posOk) missing.push('`Position = UDim2.new(0.5, 0, 0.5, 0)`');
        if (!sizeOk) missing.push('`Size = UDim2.new(0.25, 0, 0.25, 0)`');
        if (!outOk) missing.push('طباعة `label.Size`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! ضبطت `Position` و `Size` بـ `UDim2` متجاوب 100% لجميع الأجهزة!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
