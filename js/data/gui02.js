'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-02'] = {
  id: 'gui-02',
  number: 2,
  title: 'TextLabel — ملصق النص وربطه بالعملات (Properties & LocalScript)',
  videoUrl: 'https://www.youtube.com/watch?v=mZiWXE1uy2M',
  summary: 'في الحلقة الثانية من مسار الواجهات نتعمّق في عنصر **`TextLabel`** وخصائصه المشتركة مع أغلب عناصر الواجهة: **الخصائص العامة** (`BackgroundColor3`, `BackgroundTransparency`, `BorderSizePixel`, `BorderColor3`, `Visible`, `ZIndex`)، **خصائص النص** (`FontFace`, `Text`, `TextSize`, `TextColor3`, `TextStrokeTransparency`, `TextStrokeColor3`)، ثم نبني مشروعاً عملياً كاملاً: **عرض عملات اللاعب (`CurrencyLabel`)** عبر `LocalScript` و `Players.LocalPlayer` و `coins.Changed`!',
  sections: [
    {
      heading: '1. إنشاء `TextLabel` والخصائص العامة (`General Properties`) (00:00 – 06:20)',
      body: `ننشئ \`ScreenGui\` باسم \`MainGui\` داخل \`StarterGui\` ثم نضيف بداخلها **\`TextLabel\`**.
أهم الخصائص العامة (المشتركة أيضاً مع \`Frame\` و \`TextButton\` وغيرها):
- **\`BackgroundColor3\`:** لون الخلفية بنظام **RGB** (أحمر، أخضر، أزرق — يُعدّل بالكود عبر \`Color3.fromRGB()\`).
- **\`BackgroundTransparency\`:** شفافية الخلفية فقط من \`0\` (ظاهر كلياً / Opaque) إلى \`1\` (مخفي كلياً / Transparent) — لاحظ أن النص يبقى ظاهراً حتى لو كانت الخلفية \`1\`!
- **\`BorderSizePixel\` و \`BorderColor3\`:** سُمك الإطار الخارجي بالبكسل (من \`0\` بدون إطار حتى \`100\` كحد أقصى) ولون الإطار.
- **\`Visible\` (\`Boolean\`):** إظهار (\`true\`) أو إخفاء (\`false\`) العنصر بالكامل.
- **\`ZIndex\` (\`Number\`):** تماماً مثل \`DisplayOrder\` لكن بين **العناصر داخل نفس الـ \`ScreenGui\`**! القيمة الافتراضية \`1\`، ==والعنصر ذو الرقم الأكبر يظهر في الأمام فوق الآخرين==.`,
      code: `local label = script.Parent.CurrencyLabel
label.BackgroundColor3 = Color3.fromRGB(255, 165, 0)
label.BackgroundTransparency = 0.2
label.BorderSizePixel = 5
label.ZIndex = 2`,
      gameUse: `تُستخدم \`BackgroundTransparency = 1\` بكثرة عندما تريد عرض نص نظيف فوق الشاشة بدون أي خلفية مربعة خلفه.`
    },
    {
      heading: '2. خصائص النص (`Text Properties`) وإضافة حدود للنص (`TextStroke`) (06:21 – 08:52)',
      body: `لجعل النص واضحاً وجذاباً نستخدم قسم **Text** في \`Properties\`:
- **\`FontFace\`:** اختيار نوع الخط (مثل \`PermanentMarker\` أو \`HighwayGothic\`) مع التحكم بالسمك (\`Bold\`) والميلان (\`Italic\`).
- **\`Text\` (\`String\`):** النص الظاهر داخل الملصق (مثل \`"Roblox"\` أو عدد العملات).
- **\`TextSize\` (\`Number\`):** حجم الخط (الافتراضي \`14\`، ويمكن تكبيره إلى \`52\` أو \`75\` لوضوح أعلى).
- **\`TextColor3\`:** لون النص نفسه (مثلاً أبيض \`Color3.fromRGB(255, 255, 255)\`).
- **\`TextStrokeTransparency\` و \`TextStrokeColor3\`:** إضافة **إطار خارجي حول الحروف (Outline)**؛ افتراضياً تكون شفافيته \`1\` (مخفي)، وبخفضها إلى \`0\` يظهر الإطار ويمكن تغيير لونه عبر \`TextStrokeColor3\`.`,
      code: `label.Text = "Roblox"
label.TextSize = 52
label.TextColor3 = Color3.fromRGB(255, 255, 255)
label.TextStrokeTransparency = 0 -- إظهار الإطار حول الحروف
label.TextStrokeColor3 = Color3.fromRGB(0, 0, 0)`,
      gameUse: `إضافة \`TextStrokeTransparency = 0\` بلون أسود حول نص أبيض يجعل النص مقروءاً بوضوح على أي خلفية (سواء سماء فاتحة أو كهف مظلم)!`
    },
    {
      heading: '3. مشروع عملي: ربط `CurrencyLabel` بـ `leaderstats.Coins` عبر `LocalScript` (08:53 – 15:24)',
      body: `نطبّق الآن أشهر استخدام لـ \`TextLabel\` في ألعاب روبلوكس: **عرض عملات اللاعب على الشاشة وتحديثها تلقائياً**!
- نسمّي الملصق \`CurrencyLabel\`.
- في **\`ServerScriptService\`** نضع \`Script\` عادياً ينشئ \`leaderstats\` و \`Coins\` (\`IntValue\`) عند \`PlayerAdded\`.
- داخل **\`MainGui\`** نضيف **\`LocalScript\`** (ضروري جداً لأن الواجهة تعمل على جهاز اللاعب **Client**!).
- **ميزة \`LocalScript\` الذهبية:** نصل للاعب الحالي بسطر واحد فقط: **\`local player = game.Players.LocalPlayer\`** *(لا تعمل هذه الخاصية في \`Script\` السيرفر العادي أبداً!)*.
- ننتظر \`leaderstats\` و \`Coins\` عبر \`:WaitForChild()\`، ثم نربط حدث **\`coins.Changed:Connect(function() ... end)\`** ليحدّث \`currencyLabel.Text = coins.Value\` تلقائياً في كل مرة تتغير فيها عملات اللاعب على السيرفر!`,
      code: `-- داخل LocalScript في MainGui:
local player = game.Players.LocalPlayer
local leaderstats = player:WaitForChild("leaderstats")
local coins = leaderstats:WaitForChild("Coins")
local currencyLabel = script.Parent.CurrencyLabel

-- تحديث النص فور تغيّر قيمة العملات على السيرفر:
coins.Changed:Connect(function()
  currencyLabel.Text = coins.Value
end)`,
      warningTip: `تذكّر دائماً: \`game.Players.LocalPlayer\` تعمل **فقط داخل \`LocalScript\`** (العميل). استخدامها داخل \`Script\` عادي في \`ServerScriptService\` يُرجع \`nil\`!`,
      gameUse: `نفس نمط \`value.Changed:Connect()\` ستستخدمه لتحديث شريط الصحة، عدّاد الجواهر، المستوى (\`Level\`)، ومؤقت الجولة على شاشة اللاعب لحظياً.`
    }
  ],
  unlocks: [
    {
      id: 'tool-textlabel-bg',
      name: 'BackgroundColor3 / Transparency / Border',
      category: 'Properties',
      desc: 'خصائص مظهر خلفية وحدود عناصر الواجهة (`BackgroundColor3`, `BackgroundTransparency`, `BorderSizePixel`, `BorderColor3`).',
      example: 'label.BackgroundTransparency = 1\nlabel.BorderSizePixel = 0'
    },
    {
      id: 'tool-zindex',
      name: 'GuiObject.ZIndex',
      category: 'Properties',
      desc: 'رقم يحدد ترتيب الطبقات بين العناصر داخل نفس الـ `ScreenGui` (الرقم الأكبر يظهر في الأمام).',
      example: 'label1.ZIndex = 2 -- يظهر فوق label2 (ZIndex = 1)'
    },
    {
      id: 'tool-text-props',
      name: 'TextSize / TextColor3 / TextStroke',
      category: 'Properties',
      desc: 'خصائص تنسيق النص وحجمه ولونه وإطاره الخارجي (`TextStrokeTransparency = 0` لإظهار الإطار).',
      example: 'label.TextSize = 48\nlabel.TextStrokeTransparency = 0'
    },
    {
      id: 'tool-localplayer',
      name: 'Players.LocalPlayer',
      category: 'Properties',
      desc: 'مرجع مباشر للاعب الحالي — يعمل **فقط داخل `LocalScript`** للوصول لبياناته وواجهته.',
      example: 'local player = game.Players.LocalPlayer'
    },
    {
      id: 'tool-value-changed',
      name: 'Value.Changed:Connect()',
      category: 'Events',
      desc: 'حدث يعمل تلقائياً كلما تغيّرت قيمة `IntValue` أو `StringValue` لتحديث الـ GUI لحظياً.',
      example: 'coins.Changed:Connect(function()\n  currencyLabel.Text = coins.Value\nend)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'إذا ضبطت `label.BackgroundTransparency = 1` على `TextLabel`، ماذا يحدث؟',
      options: [
        'يختفي النص والخلفية معاً',
        'تختفي الخلفية فقط ويظل النص ظاهراً على الشاشة',
        'يتحول لون الإطار إلى الأسود',
        'يتوقف `LocalScript` عن العمل'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `BackgroundTransparency` تؤثر على الخلفية فقط (`1` = مخفية كلياً)، بينما يبقى النص ظاهراً.',
      wrongHint: 'تذكّر ملاحظة الفيديو عندما حرّك الشارح منزلق `BackgroundTransparency` إلى `1`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `DisplayOrder` و `ZIndex` في واجهات روبلوكس؟',
      options: [
        '`DisplayOrder` ترتّب بين عدة `ScreenGui`، بينما `ZIndex` ترتّب بين العناصر (`TextLabel`, `Frame`...) داخل نفس الـ `ScreenGui`',
        'كلاهما خاصية واحدة بنفس الاسم',
        '`ZIndex` تغيّر حجم الخط فقط',
        '`DisplayOrder` تعمل على `TextLabel` فقط'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `DisplayOrder` على مستوى `ScreenGui`، أما `ZIndex` فعلى مستوى العناصر بداخلها (وفي كليهما الرقم الأكبر يظهر في الأمام).',
      wrongHint: 'تذكّر مقارنة الشارح بين `DisplayOrder` من الدرس #1 و `ZIndex` في هذا الدرس.'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أين يمكننا استخدام `game.Players.LocalPlayer` بشكل صحيح؟',
      options: [
        'داخل `Script` عادي في `ServerScriptService` فقط',
        'داخل `LocalScript` فقط (مثل `LocalScript` داخل `ScreenGui`)',
        'داخل `Workspace` فقط',
        'لا تعمل في أي نوع من السكريبتات'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `LocalPlayer` تعمل فقط في `LocalScript` لأنها تعمل على جهاز اللاعب نفسه (Client).',
      wrongHint: 'تذكّر سبب إضافة `LocalScript` داخل `MainGui` في مثال العملات.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص TextLabel',
      prompt: 'طابق كل خاصية من الفيديو الثاني بوظيفتها الصحيحة:',
      items: [
        { label: 'BorderSizePixel = 5', answer: 'إضافة إطار خارجي بسُمك 5 بكسل حول العنصر' },
        { label: 'TextStrokeTransparency = 0', answer: 'إظهار إطار خارجي (Outline) حول الحروف' },
        { label: 'ZIndex = 2', answer: 'إظهار هذا العنصر أمام العناصر ذات ZIndex = 1' },
        { label: 'coins.Changed:Connect(...)', answer: 'تحديث النص تلقائياً فور تغيّر قيمة العملات' }
      ],
      choices: [
        'إضافة إطار خارجي بسُمك 5 بكسل حول العنصر',
        'إظهار إطار خارجي (Outline) حول الحروف',
        'إظهار هذا العنصر أمام العناصر ذات ZIndex = 1',
        'تحديث النص تلقائياً فور تغيّر قيمة العملات'
      ],
      explanation: 'رائع! أتقنت خصائص `TextLabel` وربطها بالعملات.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (CurrencyLabel)',
      prompt: `أنشئ \`TextLabel\` برمجياً باسم \`"CurrencyLabel"\` داخل \`game.StarterGui\` واضبط خصائصها:
- \`Text = "100 Coins"\` و \`TextSize = 36\`.
- \`BackgroundTransparency = 1\` و \`TextStrokeTransparency = 0\`.
- \`ZIndex = 2\`.
- اطبع \`label.Text\` في \`Output\`.`,
      starterCode: `-- أنشئ TextLabel باسم CurrencyLabel داخل game.StarterGui واضبط خصائصها\n`,
      hint: 'local label = Instance.new("TextLabel") label.Name = "CurrencyLabel" label.Text = "100 Coins" label.TextSize = 36 label.BackgroundTransparency = 1 label.TextStrokeTransparency = 0 label.ZIndex = 2 label.Parent = game.StarterGui print(label.Text)',
      validate: (res) => {
        const lbl = res.services.StarterGui.FindFirstChild('CurrencyLabel');
        const outOk = res.outputs.some(s => String(s).includes('100 Coins'));
        const missing = [];
        if (!lbl || lbl.ClassName !== 'TextLabel') missing.push('إنشاء `TextLabel` باسم `"CurrencyLabel"` داخل `game.StarterGui`');
        if (lbl && lbl.Text !== '100 Coins') missing.push('`Text = "100 Coins"`');
        if (lbl && lbl.TextSize !== 36) missing.push('`TextSize = 36`');
        if (lbl && lbl.BackgroundTransparency !== 1) missing.push('`BackgroundTransparency = 1`');
        if (lbl && lbl.TextStrokeTransparency !== 0) missing.push('`TextStrokeTransparency = 0`');
        if (lbl && lbl.ZIndex !== 2) missing.push('`ZIndex = 2`');
        if (!outOk) missing.push('طباعة `label.Text`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أنشأت `CurrencyLabel` وضبطت كل خصائصها بدقة **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
