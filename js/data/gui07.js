'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-07'] = {
  id: 'gui-07',
  number: 7,
  title: 'Frame & ScrollingFrame — الحاويات والقوائم القابلة للتمرير',
  videoUrl: 'https://www.youtube.com/watch?v=H_Yp_Rf85iU',
  summary: 'في الحلقة السابعة من مسار الواجهات نتقن أهم حاويتين لتنظيم وتصميم قوائم الألعاب: **`Frame`** كحاوية تجمع عناصر الواجهة وتجعل مواضعها وأحجامها **نسبية للإطار (`Relative`)** مع خاصية **`ClipsDescendants`**، والفرق الجوهري بين **`Frame`** و **`Folder`**، ثم **`ScrollingFrame`** لبناء قوائم قابلة للتمرير عمودياً وأفقياً مع **`AutomaticCanvasSize`**, **`CanvasSize`**, و **`UIListLayout`**!',
  sections: [
    {
      heading: '1. `Frame` كحاوية نسبية (`Relative`) وخاصية `ClipsDescendants` (00:00 – 07:11)',
      body: `الـ **\`Frame\`** هو حاوية (\`Container\`) تجمع بداخله عناصر الواجهة (\`TextLabel\`, \`TextButton\`, \`TextBox\`...) داخل \`ScreenGui\` لتتحكم بها وتنقلها وتخفيها كوحدة واحدة.
أهم قاعدتين لفهم الـ \`Frame\`:
- **الموضع والحجم النسبي (\`Relative Positioning & Sizing\`):** عندما تضع عنصراً داخل \`Frame\`، تصبح نقطة الأصل \`(0, 0)\` هي **أعلى يسار الـ \`Frame\`** وليس الشاشة كلها! كما يصبح \`Scale = 1\` مساوياً لعرض أو ارتفاع الـ \`Frame\` فقط (فلو جعلت \`Size = UDim2.fromScale(1, 1)\` سيملأ الـ \`Frame\` بالكامل).
- **خاصية \`ClipsDescendants\` (\`Boolean\`):** إذا فعّلتها (\`true\`)، ==أي جزء من العناصر الأبناء يخرج خارج حدود الـ \`Frame\` يُقصّ ويختفي تلقائياً==! وإذا عطّلتها (\`false\`) تبقى العناصر ظاهرة حتى لو خرجت عن حدود الإطار.`,
      code: `local frame = Instance.new("Frame")
frame.Name = "ShopPanel"
frame.Size = UDim2.fromScale(0.5, 0.6)
frame.ClipsDescendants = true -- قصّ أي عنصر يخرج خارج حدود الإطار
frame.Parent = script.Parent`,
      gameUse: `تُستخدم \`ClipsDescendants = true\` بكثرة في أشرطة الصحة (Health Bars) والقوائم المنزلقة (Slide-in Menus) لقصّ الشريط الداخلي بنعومة داخل حدود الإطار.`
    },
    {
      heading: '2. الفرق الجوهري بين `Frame` و `Folder` داخل الواجهات (07:12 – 08:23)',
      body: `قد تسأل: لماذا نضع عناصر الواجهة داخل \`Frame\` بدل مجلد \`Folder\` عادي داخل \`ScreenGui\`؟
- **\`Folder\`:** ليس عنصر واجهة (\`GuiObject\`) ولا يملك أي خصائص مثل \`Size\` أو \`Position\` أو \`Visible\`؛ فالعناصر بداخله تبقى مرتبطة بحجم الشاشة الكاملة، وتغيير المجلد لا يحرّكها ولا يحجّمها.
- **\`Frame\`:** هو عنصر واجهة حقيقي! عندما تغيّر \`Frame.Size\` أو \`Frame.Position\` أو \`Frame.Visible\`، ==تتحرك وتتحجّم وتختفي كل العناصر بداخلها معاً تلقائياً==!`,
      techTip: `استخدم \`Frame\` دائماً لتجميع النوافذ والبطاقات (مثل نافذة المتجر أو قائمة الإعدادات)، ويمكنك جعل \`BackgroundTransparency = 1\` إذا أردت أن يكون \`Frame\` حاوية غير مرئية!`
    },
    {
      heading: '3. `ScrollingFrame` و `AutomaticCanvasSize` و `UIListLayout` (08:24 – 13:18)',
      body: `الـ **\`ScrollingFrame\`** يعمل كـ \`Frame\` لكنه يضيف **شريط تمرير (\`ScrollBar\`)** يسمح للاعب بالتمرير لمشاهدة عشرات العناصر (مثل حقيبة ممتلئة أو قائمة لاعبين طويلة):
- لترتيب العناصر تلقائياً تحت بعضها دون ضبط موضع كل عنصر يدوياً، نضيف بداخل \`ScrollingFrame\` كائن **\`UIListLayout\`**.
- **مشكلة امتلاء القائمة والحل الاحترافي:**
  - افتراضياً مساحة التمرير الداخلية (**\`CanvasSize\`**) محدودة؛ وتكبيرها يدوياً قد يغيّر حجم العناصر المبنية بالـ \`Scale\`.
  - **الحل الأفضل الذي ينصح به الشارح:** اضبط خاصية **\`AutomaticCanvasSize\`** إلى \`Y\` (للتمرير العمودي) أو \`X\` (للأفقي) أو \`XY\` (للاثنين معاً) — ==فتتمدّد مساحة التمرير تلقائياً كلما أضفت عناصر جديدة==!`,
      code: `local scroll = Instance.new("ScrollingFrame")
scroll.Name = "InventoryList"
scroll.Size = UDim2.fromScale(0.4, 0.6)
scroll.AutomaticCanvasSize = Enum.AutomaticSize.Y -- تمدّد تلقائي عمودياً
scroll.ScrollBarThickness = 10
scroll.Parent = script.Parent`,
      gameUse: `دمج \`ScrollingFrame\` + \`UIListLayout\` + \`AutomaticCanvasSize = Enum.AutomaticSize.Y\` هو المعيار الذهبي في روبلوكس لبناء أي متجر أو مخزون أو قائمة مهام!`
    },
    {
      heading: '4. تخصيص شريط التمرير، `CanvasPosition`، والتمرير الأفقي (13:19 – 16:25)',
      body: `يمكنك تخصيص شكل وسلوك الـ \`ScrollingFrame\` بسهولة عبر الخصائص التالية:
- **\`ScrollBarImageColor3\`:** تغيير لون شريط التمرير (مثل الأخضر أو الأزرق).
- **\`ScrollBarThickness\`:** تغيير سُمك شريط التمرير بالبكسل (مثلاً \`8\` أو \`20\`).
- **\`ScrollBarImageTransparency\`:** تغيير شفافية شريط التمرير.
- **\`CanvasPosition\`:** يخبرك بموقع التمرير الحالي بالبكسل (تبدأ من \`0, 0\` في الأعلى وتزداد قيمة \`Y\` كلما نزلت للأسفل).
- **التمرير الأفقي (من اليسار لليمين):** صفّر \`Y\` في \`CanvasSize\` وضع قيمة أكبر من \`0\` على \`X\` (مثلاً \`UDim2.fromScale(2, 0)\`) واضبط \`AutomaticCanvasSize\` على \`X\`!`,
      code: `scroll.ScrollBarImageColor3 = Color3.fromRGB(99, 102, 241)
scroll.ScrollBarThickness = 8
scroll.ScrollBarImageTransparency = 0.2
-- لتفعيل التمرير الأفقي:
scroll.CanvasSize = UDim2.new(2, 0, 0, 0)
scroll.AutomaticCanvasSize = Enum.AutomaticSize.X`,
      gameUse: `التمرير الأفقي ممتاز لأشرطة الشخصيات أو اختيار السيارات، بينما التمرير العمودي هو الأفضل للقوائم والمتاجر.`
    }
  ],
  unlocks: [
    {
      id: 'tool-frame-container',
      name: 'Frame & ClipsDescendants',
      category: 'Studio UI',
      desc: 'حاوية GUI تجعل مواضع وأحجام الأبناء نسبية لها، وتقصّ العناصر الخارجة عن حدودها عند تفعيل `ClipsDescendants`.',
      example: 'frame.ClipsDescendants = true\nframe.Visible = false'
    },
    {
      id: 'tool-frame-vs-folder',
      name: 'Frame vs Folder in GUI',
      category: 'Patterns',
      desc: '`Frame` عنصر واجهة يتحكم بموضع وحجم وإظهار أبنائه معاً، بينما `Folder` لا يملك أي خصائص GUI.',
      example: '-- استخدم Frame (مع BackgroundTransparency = 1 إن أردته مخفياً)'
    },
    {
      id: 'tool-scrollingframe',
      name: 'ScrollingFrame & AutomaticCanvasSize',
      category: 'Studio UI',
      desc: 'إطار قابل للتمرير عمودياً أو أفقياً؛ تفعيل `AutomaticCanvasSize` يوسّع مساحة التمرير تلقائياً مع زيادة العناصر.',
      example: 'scroll.AutomaticCanvasSize = Enum.AutomaticSize.Y\nscroll.ScrollBarThickness = 10'
    },
    {
      id: 'tool-scrollbar-props',
      name: 'CanvasSize / ScrollBarThickness / Color',
      category: 'Properties',
      desc: 'تخصيص مساحة التمرير وشكل الشريط (`CanvasSize`, `ScrollBarThickness`, `ScrollBarImageColor3`, `CanvasPosition`).',
      example: 'scroll.ScrollBarImageColor3 = Color3.fromRGB(0, 255, 128)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'وضعت `TextLabel` داخل `Frame` وضبطت حجم الـ `TextLabel` على `UDim2.fromScale(1, 1)`. ما الحجم الذي ستأخذه؟',
      options: [
        'ستغطي كامل شاشة اللاعب 100%',
        'ستغطي 100% من مساحة الـ `Frame` الأب فقط (لأن `Position` و `Size` نسبيتان للإطار الأب)',
        'ستصبح بحجم 1 بكسل × 1 بكسل فقط',
        'ستختفي تماماً من الشاشة'
      ],
      correctIndex: 1,
      explanation: 'صحيح! أي عنصر داخل `Frame` تُحسب نسب `Scale` الخاصة به نسبةً إلى حجم الـ `Frame` الأب وليس الشاشة كلها.',
      wrongHint: 'تذكّر قاعدة النسبية (Relative Sizing) عندما يكون العنصر ابناً داخل `Frame`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا تفعل خاصية `ClipsDescendants = true` على `Frame`؟',
      options: [
        'تحذف كل الأبناء داخل الـ `Frame` نهائياً',
        'تقصّ وتخفي أي جزء من العناصر الأبناء يخرج خارج حدود الـ `Frame`',
        'تضيف شريط تمرير تلقائياً',
        'تغيّر لون الخلفية إلى الأسود'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `ClipsDescendants = true` تحصر العرض البصري للأبناء داخل حدود الـ `Frame` وتخفي ما يخرج عنها.',
      wrongHint: 'تذكّر ما حدث في الفيديو عندما سحب الشارح الـ `TextLabel` خارج حدود الـ `Frame` بعد تفعيل الخاصية!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي أفضل طريقة لجعل `ScrollingFrame` يتمدّد تلقائياً كلما أضفت عناصر جديدة للقائمة عمودياً؟',
      options: [
        'زيادة `CanvasSize` يدوياً في كل مرة تضيف عنصراً',
        'ضبط خاصية `AutomaticCanvasSize = Enum.AutomaticSize.Y`',
        'تعطيل `ClipsDescendants`',
        'وضع العناصر داخل `Folder` بدلاً من `ScrollingFrame`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `AutomaticCanvasSize = Enum.AutomaticSize.Y` توسّع المساحة القابلة للتمرير تلقائياً حسب عدد العناصر.',
      wrongHint: 'تذكّر الخاصية التي نصح بها الشارح في `ScrollingFrame` بدلاً من تعديل `CanvasSize` يدوياً.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم والخصائص',
      prompt: 'طابق كل عنصر من الفيديو السابع بوظيفته الصحيحة:',
      items: [
        { label: 'Frame vs Folder', answer: 'Frame عنصر GUI يحرّك ويحجّم أبناءه معاً، بينما Folder ليس GUI' },
        { label: 'UIListLayout', answer: 'ترتيب العناصر تلقائياً في قائمة داخل ScrollingFrame' },
        { label: 'ScrollBarThickness', answer: 'التحكم بسُمك شريط التمرير بالبكسل' },
        { label: 'CanvasPosition', answer: 'معرفة موقع التمرير الحالي بالبكسل داخل القائمة' }
      ],
      choices: [
        'Frame عنصر GUI يحرّك ويحجّم أبناءه معاً، بينما Folder ليس GUI',
        'ترتيب العناصر تلقائياً في قائمة داخل ScrollingFrame',
        'التحكم بسُمك شريط التمرير بالبكسل',
        'معرفة موقع التمرير الحالي بالبكسل داخل القائمة'
      ],
      explanation: 'رائع! أتقنت الفروق بين `Frame` و `Folder` وجميع خصائص `ScrollingFrame`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (ScrollingFrame)',
      prompt: `طبّق ما تعلمته في الفيديو السابع:
- أنشئ \`ScrollingFrame\` باسم \`"ShopList"\` داخل \`game.StarterGui\`.
- اضبط \`AutomaticCanvasSize = Enum.AutomaticSize.Y\` و \`ScrollBarThickness = 8\` و \`ClipsDescendants = true\`.
- أضف بداخلها \`UIListLayout\` (عبر \`Instance.new("UIListLayout")\`) و \`TextLabel\` باسم \`"Item1"\`.`,
      starterCode: `-- أنشئ ScrollingFrame باسم ShopList واضبط خصائصها وأضف بداخلها UIListLayout و Item1\n`,
      hint: 'local list = Instance.new("ScrollingFrame") ... list.AutomaticCanvasSize = Enum.AutomaticSize.Y ... ثم أضف UIListLayout و TextLabel بـ Parent = list.',
      validate: (res) => {
        const sf = res.services.StarterGui.FindFirstChild('ShopList');
        const hasLayout = Boolean(sf && sf.FindFirstChildOfClass('UIListLayout'));
        const hasItem = Boolean(sf && sf.FindFirstChild('Item1'));
        const propsOk = Boolean(sf && sf.ClassName === 'ScrollingFrame' && sf.AutomaticCanvasSize === 'Y' && sf.ScrollBarThickness === 8 && sf.ClipsDescendants === true);
        const missing = [];
        if (!propsOk) missing.push('`ShopList` (`AutomaticCanvasSize = Enum.AutomaticSize.Y`, `ScrollBarThickness = 8`, `ClipsDescendants = true`)');
        if (!hasLayout) missing.push('إضافة `UIListLayout` داخل `ShopList`');
        if (!hasItem) missing.push('إضافة `TextLabel` باسم `"Item1"` داخل `ShopList`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت `ScrollingFrame` احترافية مع `UIListLayout` و `AutomaticCanvasSize` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
