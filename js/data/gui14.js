'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-14'] = {
  id: 'gui-14',
  number: 14,
  title: 'Appearance Modifiers — تجميل الواجهات (UICorner / UIStroke / UIPadding / UIGradient)',
  videoUrl: 'https://www.youtube.com/watch?v=Oc3NN-yJgIU',
  summary: 'في الحلقة الرابعة عشرة من مسار الواجهات نحوّل الواجهات المربعة البسيطة إلى تصميمات احترافية جذابة عبر **معدّلات المظهر (`Appearance Modifiers`)**! نتعلّم العناصر الأربعة الأساسية: **`UICorner`** لتدوير الحواف (`CornerRadius` حتى `0.5`)، و **`UIStroke`** لإضافة حدود حول النص أو الإطار (`ApplyStrokeMode`, `Thickness`, `LineJoinMode`)، و **`UIPadding`** لترك هوامش داخلية مريحة، و **`UIGradient`** لتطبيق تدرّجات لونية احترافية مع `Rotation` و `Offset` و `Transparency`!',
  sections: [
    {
      heading: '1. تدوير الحواف (`UICorner`) والحدود (`UIStroke`) (00:00 – 02:57)',
      body: `معدّلات المظهر (\`Appearance Modifiers\`) هي كائنات نضعها **داخل** \`TextLabel\` أو \`TextButton\` أو \`Frame\` لتجميل شكلها تلقائياً:
- **\`UICorner\`:** يدوّر زوايا العنصر عبر خاصية **\`CornerRadius\`** (\`UDim\`) — مثلاً \`UDim.new(0.2, 0)\` لحواف ناعمة، والحد الأقصى للـ \`Scale\` هو **\`0.5\`** (يجعل العنصر دائرياً/كبسولياً بالكامل، وأي رقم أكبر من \`0.5\` لا يُحدث فرقاً إضافياً).
- **\`UIStroke\`:** يضيف خطاً خارجياً (إطاراً) أنظف وأدق من \`BorderSizePixel\`، وله 3 خصائص أساسية:
  - **\`ApplyStrokeMode\`:** افتراضياً \`Contextual\` (فيُطبّق على النص داخل \`TextLabel\`)، ويمكن تغييره إلى **\`Border\`** لتطبيقه على **حدود المربع/الإطار نفسه**!
  - **\`Thickness\`:** سُمك الحد بالبكسل (مثلاً \`5\`).
  - **\`LineJoinMode\`:** شكل التقاء الزوايا (\`Round\` دائري، \`Bevel\` مشطوف، أو \`Miter\` حاد).`,
      code: `local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0.2, 0)
corner.Parent = button

local stroke = Instance.new("UIStroke")
stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
stroke.Thickness = 4
stroke.Color = Color3.fromRGB(255, 255, 255)
stroke.LineJoinMode = Enum.LineJoinMode.Round
stroke.Parent = button`,
      gameUse: `دمج \`UICorner\` + \`UIStroke\` (\`ApplyStrokeMode = Border\`) يعطيك أزراراً عصرية ناعمة بإطار متناسق مع الزوايا الدائرية (على عكس \`BorderSizePixel\` القديم الذي يبقى مربعاً!).`
    },
    {
      heading: '2. الهوامش الداخلية (`UIPadding`) (02:58 – 04:44)',
      body: `الـ **\`UIPadding\`** يضيف **مساحة فارغة داخلية (Padding)** من أي جهة من الجهات الأربع لدفع النص أو العناصر الداخلية بعيداً عن حواف الإطار:
- يملك 4 خصائص (كل منها \`UDim\` بـ \`Scale\` و \`Offset\`): **\`PaddingTop\`**, **\`PaddingBottom\`**, **\`PaddingLeft\`**, و **\`PaddingRight\`**.
- مثلاً ضبط \`PaddingTop = UDim.new(0.2, 0)\` يترك فراغاً بنسبة 20% في الأعلى ويدفع المحتوى للأسفل، وضبط \`PaddingLeft\` يدفعه نحو اليمين.`,
      code: `local pad = Instance.new("UIPadding")
pad.PaddingTop = UDim.new(0.1, 0)
pad.PaddingLeft = UDim.new(0.1, 0)
pad.Parent = frame`,
      gameUse: `\`UIPadding\` ضروري داخل \`ScrollingFrame\` وبطاقات النصوص حتى لا يلتصق النص أو الأزرار بحواف الإطار.`
    },
    {
      heading: '3. التدرّجات اللونية (`UIGradient`) وهدف التعلّم (Health Bar) (04:45 – 09:02)',
      body: `الـ **\`UIGradient\`** يطبّق تدرّجاً لونياً سلساً فوق خلفية العنصر (أو صورته) عبر شريط زمني من النقاط (**\`ColorSequence\` Keyframes**):
- يمكنك إضافة عدة نقاط لونية على الخط الزمني من \`0\` (البداية) إلى \`1\` (النهاية) — مثلاً أحمر عند \`0\`، برتقالي داكن عند \`0.5\`، وأصفر عند \`1\`.
- **خصائص التحكم في \`UIGradient\`:**
  - **\`Rotation\`:** تدوير زاوية التدرّج (مثلاً \`90\` ليكون عمودياً من الأعلى للأسفل بدل الأفقي).
  - **\`Offset\`:** إزاحة نقطة بداية التدرّج.
  - **\`Transparency\`:** التحكم بشفافية التدرّج.
- **هدف التعلّم في نهاية الفيديو:** تصميم شريط صحة (\`Health Bar\`) أنيق باستخدام \`UICorner\` و \`UIStroke\` و \`UIGradient\`، ومع تحدٍ إضافي لتحريكه بسلاسة بـ \`TweenService\` عند تغيّر \`humanoid:GetPropertyChangedSignal("Health")\`.`,
      code: `local grad = Instance.new("UIGradient")
grad.Rotation = 90 -- تدرج عمودي من الأعلى للأسفل
grad.Parent = healthBarFill`,
      gameUse: `يمكنك تجربة \`UICorner\` و \`UIGradient\` ومشاهدة تأثيرها فوراً في تبويب **🎨 معاينة الواجهات (GUI)** داخل \`مختبر Studio\` هنا!`
    }
  ],
  unlocks: [
    {
      id: 'tool-uicorner',
      name: 'UICorner (CornerRadius)',
      category: 'Studio UI',
      desc: 'تدوير حواف أي عنصر GUI عبر `CornerRadius` (`UDim`؛ الحد الأقصى للـ Scale هو `0.5` لشكل دائري/كبسولي).',
      example: 'corner.CornerRadius = UDim.new(0.2, 0)'
    },
    {
      id: 'tool-uistroke',
      name: 'UIStroke (ApplyStrokeMode / Thickness)',
      category: 'Studio UI',
      desc: 'إطار احترافي يدعم الزوايا الدائرية؛ يُطبّق على النص (`Contextual`) أو على الإطار (`Border`).',
      example: 'stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border\nstroke.Thickness = 4'
    },
    {
      id: 'tool-uipadding',
      name: 'UIPadding (Top / Bottom / Left / Right)',
      category: 'Studio UI',
      desc: 'إضافة هوامش ومساحات فارغة داخلية من الجهات الأربع لمنع التصاق المحتوى بحواف الإطار.',
      example: 'pad.PaddingTop = UDim.new(0.1, 0)\npad.PaddingLeft = UDim.new(0.1, 0)'
    },
    {
      id: 'tool-uigradient',
      name: 'UIGradient (Color / Rotation / Offset)',
      category: 'Studio UI',
      desc: 'تطبيق تدرّج لوني متعدد النقاط على خلفية العنصر مع إمكانية تدويره (`Rotation`) وتعديل شفافيته.',
      example: 'grad.Rotation = 90'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أضفت `UIStroke` داخل `TextLabel` فظهر الحد حول الحروف فقط؛ كيف تجعله يظهر حول **حدود المربع/الإطار الخارجي** بدلاً من الحروف؟',
      options: [
        'تغيير `ApplyStrokeMode` من `Contextual` إلى `Border`',
        'زيادة `CornerRadius` إلى `0.5`',
        'إضافة `UIPadding`',
        'تغيير `Rotation` إلى `90`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `ApplyStrokeMode = Enum.ApplyStrokeMode.Border` يطبّق الـ `UIStroke` على حدود العنصر نفسه بدلاً من النص.',
      wrongHint: 'تذكّر الخاصية التي غيّرها الشارح في `UIStroke` في الدقيقة 2:16!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في `UICorner`، ما هو الحد الأقصى لقيمة الـ `Scale` في `CornerRadius` التي تُحدث تأثيراً مرئياً على تدوير الحواف؟',
      options: [
        '`0.1`',
        '`0.5` (وأي قيمة أكبر منها لا تُحدث فرقاً إضافياً)',
        '`1.0`',
        '`100`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! عند `Scale = 0.5` تصل الحواف لأقصى تدوير ممكن (دائري/كبسولي)، ولا يتغير الشكل بعد `0.5`.',
      wrongHint: 'تذكّر ما حدث في الفيديو عندما جرّب الشارح `0.5` ثم `0.6`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا تفعل خاصية `PaddingTop = UDim.new(0.2, 0)` داخل `UIPadding` موضوع في `TextLabel`؟',
      options: [
        'تحذف 20% من النص',
        'تترك فراغاً علوياً بنسبة 20% وتدفع النص للأسفل بعيداً عن الحافة العلوية',
        'تدوّر النص بزاوية 20 درجة',
        'تغيّر لون الخلفية'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `UIPadding` يضيف هامشاً داخلياً من الجهة المحددة لدفع المحتوى بعيداً عن الحافة.',
      wrongHint: 'فكّر بمعنى `PaddingTop`: هامش داخلي في الأعلى.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق معدّلات المظهر الأربعة',
      prompt: 'طابق كل معدّل مظهر من الفيديو الرابع عشر بوظيفته الصحيحة:',
      items: [
        { label: 'UICorner', answer: 'تدوير زوايا العنصر عبر CornerRadius' },
        { label: 'UIStroke', answer: 'إضافة حد خارجي حول النص أو الإطار مع LineJoinMode' },
        { label: 'UIPadding', answer: 'ترك هوامش داخلية من الجهات الأربع' },
        { label: 'UIGradient', answer: 'تطبيق تدرّج لوني قابل للتدوير عبر Rotation' }
      ],
      choices: [
        'تدوير زوايا العنصر عبر CornerRadius',
        'إضافة حد خارجي حول النص أو الإطار مع LineJoinMode',
        'ترك هوامش داخلية من الجهات الأربع',
        'تطبيق تدرّج لوني قابل للتدوير عبر Rotation'
      ],
      explanation: 'رائع! أتقنت معدّلات المظهر الأربعة بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Appearance Modifiers)',
      prompt: `طبّق معدّلات المظهر على زر \`"StyledBtn"\`:
- أنشئ \`TextButton\` باسم \`"StyledBtn"\` داخل \`game.StarterGui\`.
- أضف بداخله \`UICorner\` بـ \`CornerRadius = UDim.new(0.2, 0)\`.
- أضف بداخله \`UIStroke\` بـ \`ApplyStrokeMode = Enum.ApplyStrokeMode.Border\` و \`Thickness = 4\`.
- أضف بداخله \`UIGradient\` بـ \`Rotation = 90\`.`,
      starterCode: `-- أنشئ StyledBtn وأضف بداخله UICorner و UIStroke و UIGradient\n`,
      hint: 'local btn = Instance.new("TextButton") btn.Name = "StyledBtn" btn.Parent = game.StarterGui ثم أضف UICorner و UIStroke و UIGradient بـ Parent = btn.',
      validate: (res) => {
        const btn = res.services.StarterGui.FindFirstChild('StyledBtn');
        const c = btn && btn.FindFirstChildOfClass('UICorner');
        const s = btn && btn.FindFirstChildOfClass('UIStroke');
        const g = btn && btn.FindFirstChildOfClass('UIGradient');
        const cOk = Boolean(c && String(c.CornerRadius).replace(/\s/g, '') === '0.2,0');
        const sOk = Boolean(s && s.ApplyStrokeMode === 'Border' && s.Thickness === 4);
        const gOk = Boolean(g && g.Rotation === 90);
        const missing = [];
        if (!btn || btn.ClassName !== 'TextButton') missing.push('إنشاء `TextButton` باسم `"StyledBtn"` داخل `game.StarterGui`');
        if (!cOk) missing.push('`UICorner` بـ `CornerRadius = UDim.new(0.2, 0)`');
        if (!sOk) missing.push('`UIStroke` بـ `ApplyStrokeMode = Border` و `Thickness = 4`');
        if (!gOk) missing.push('`UIGradient` بـ `Rotation = 90`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! جمّلت `StyledBtn` بـ `UICorner` و `UIStroke` و `UIGradient` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
