'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-13'] = {
  id: 'gui-13',
  number: 13,
  title: 'UI Layouts — تخطيط القوائم والشبكات والصفحات (Grid / List / Page)',
  videoUrl: 'https://www.youtube.com/watch?v=jRnyca_BWZQ',
  summary: 'في الحلقة الثالثة عشرة من مسار الواجهات نتخلّص من ضبط مواضع العناصر يدوياً عبر **مخططات الواجهة (`UI Layouts`)**! نتعلّم الأنواع الثلاثة الأساسية: **`UIGridLayout`** لترتيب المخزون والمتجر في صفوف وأعمدة تلقائية (`CellPadding`, `FillDirection`, `StartCorner`)، و **`UIListLayout`** للقوائم المرنة (`Padding`, `Wraps`, `HorizontalAlignment`, `HorizontalFlex`)، و **`UIPageLayout`** لبناء صفحات قابلة للتمرير والسحب مثل شاشة الهاتف مع دمجها مع `UIGridLayout`!',
  sections: [
    {
      heading: '1. لماذا نحتاج `UI Layouts`؟ و `UIGridLayout` (الشبكة التلقائية) (00:00 – 03:12)',
      body: `إذا كنت تبني حقيبة (\`Inventory\`) أو متجراً (\`Shop\`) وتكرّر الأزرار يدوياً داخل \`Frame\`، ستواجه مشكلتين: صعوبة حساب المسافات بدقة، وعدم إمكانية ترتيب العناصر الجديدة المضافة **أثناء اللعب**!
الحل هو إضافة **\`UIGridLayout\`** داخل الـ \`Frame\`:
- بمجرد تكرار أو إضافة أزرار داخل \`Frame\`، ==يرتّبها روبلوكس تلقائياً في صفوف وأعمدة منتظمة== من اليسار لليمين ثم ينزل للسطر التالي.
- **أهم خصائص \`UIGridLayout\`:**
  - **\`CellPadding\`:** المسافة الفاصلة بين كل خانة وأخرى (مثلاً \`UDim2.fromScale(0.05, 0.05)\`).
  - **\`CellSize\`:** حجم كل خانة داخل الشبكة.
  - **\`FillDirection\`:** اتجاه الملء (\`Horizontal\` أفقي افتراضياً، أو \`Vertical\` عمودي).
  - **\`StartCorner\`:** زاوية البداية (\`TopLeft\` افتراضياً، أو \`TopRight\` للبدء من اليمين لليسار — ممتاز للواجهات العربية!).`,
      code: `local grid = Instance.new("UIGridLayout")
grid.CellPadding = UDim2.fromScale(0.05, 0.05)
grid.FillDirection = Enum.FillDirection.Horizontal
grid.Parent = frame`,
      gameUse: `\`UIGridLayout\` هي الأداة الأولى لبناء حقائب اللاعبين (\`Inventory\`), متاجر الأسلحة والحيوانات الأليفة (\`Pet Shop\`), وشاشات اختيار الشخصيات.`
    },
    {
      heading: '2. `UIListLayout` — القوائم المرنة و `Wraps` و `HorizontalFlex` (03:13 – 05:04)',
      body: `إذا أردت عرض العناصر كـ **قائمة** (عمودية أو أفقية) مع الحفاظ على حجم كل عنصر بشكل مستقل، نستخدم **\`UIListLayout\`**:
- **\`Padding\` (\`UDim\`):** المسافة الفاصلة بين كل عنصر والذي يليه (مثلاً \`UDim.new(0.05, 0)\`).
- **\`Wraps\` (\`Boolean\`):** عند تفعيلها (\`true\`)، إذا امتلأ الـ \`Frame\` بالعناصر ووصلت للحافة، تنتقل العناصر الزائدة تلقائياً للعمود أو السطر التالي بدل خروجها خارج الإطار!
- **\`FillDirection\`:** عمودي (\`Vertical\`) أو أفقي (\`Horizontal\`).
- **\`HorizontalAlignment\` و \`VerticalAlignment\`:** محاذاة القائمة (\`Left\`, \`Center\`, \`Right\` / \`Top\`, \`Center\`, \`Bottom\`).
- **\`HorizontalFlex\`:** توزيع الفراغات بين العناصر تلقائياً مثل \`Fill\`, \`SpaceBetween\`, \`SpaceAround\`, و \`SpaceEvenly\`.`,
      code: `local list = Instance.new("UIListLayout")
list.Padding = UDim.new(0.05, 0)
list.FillDirection = Enum.FillDirection.Vertical
list.HorizontalAlignment = Enum.HorizontalAlignment.Center
list.Wraps = true
list.Parent = frame`,
      gameUse: `\`UIListLayout\` مثالية لقوائم المهام (\`Quests\`), أزرار القائمة الرئيسية (\`Play / Shop / Settings\`), ولوحات المتصدرين (\`Leaderboards\`).`
    },
    {
      heading: '3. `UIPageLayout` — بناء صفحات قابلة للتمرير ودمجها مع `UIGridLayout` (05:05 – 09:31)',
      body: `الـ **\`UIPageLayout\`** يحوّل كل عنصر داخل الـ \`Frame\` إلى **صفحة مستقلة** يمكن السحب والتنقل بينها بسلاسة (تماماً مثل التنقل بين صفحات الشاشة الرئيسية في الهاتف!):
- يمكنك تخصيص حركة الانتقال عبر **\`EasingStyle\`** و **\`EasingDirection\`** و **\`Padding\`** بين الصفحات.
- **الدمج الاحترافي (\`UIPageLayout\` + \`UIGridLayout\`):**
  - نضع \`UIPageLayout\` داخل الـ \`Frame\` الرئيسي.
  - بداخل الـ \`Frame\` الرئيسي نضع عدة \`Frames\` فرعية (كل واحد يمثل صفحة بحجم \`UDim2.fromScale(1, 1)\`).
  - داخل كل صفحة نضع \`UIGridLayout\` (أو \`UIListLayout\`) لترتيب الأزرار بداخلها!
- **التحكم بالكود:** توفّر \`UIPageLayout\` دوال جاهزة للتنقل بين الصفحات: **\`:Next()\`**, **\`:Previous()\`**, و **\`:JumpTo(pageFrame)\`**.`,
      code: `local pageLayout = Instance.new("UIPageLayout")
pageLayout.Padding = UDim.new(0.05, 0)
pageLayout.Parent = mainFrame

-- التنقل برمجياً للصفحة التالية أو السابقة:
pageLayout:Next()
pageLayout:Previous()`,
      gameUse: `دمج \`UIPageLayout\` مع \`UIGridLayout\` هو الطريقة المثالية لبناء شاشات شرح اللعبة (\`Tutorials\`), متاجر متعددة الصفحات، وتطبيقات الهاتف داخل ألعاب الـ Roleplay!`
    }
  ],
  unlocks: [
    {
      id: 'tool-uigridlayout',
      name: 'UIGridLayout (CellPadding / StartCorner)',
      category: 'Studio UI',
      desc: 'يرتّب عناصر الـ `Frame` تلقائياً في شبكة منتظمة من الصفوف والأعمدة للمخزون والمتاجر.',
      example: 'grid.CellPadding = UDim2.fromScale(0.05, 0.05)\ngrid.Parent = frame'
    },
    {
      id: 'tool-uilistlayout',
      name: 'UIListLayout (Padding / Wraps / Alignment)',
      category: 'Studio UI',
      desc: 'يرتّب العناصر في قائمة عمودية أو أفقية مع دعم الالتفاف (`Wraps`) والمحاذاة وتوزيع الفراغات (`Flex`).',
      example: 'list.Padding = UDim.new(0.05, 0)\nlist.Wraps = true'
    },
    {
      id: 'tool-uipagelayout',
      name: 'UIPageLayout (:Next() / :Previous() / :JumpTo())',
      category: 'Studio UI',
      desc: 'يقسّم الأبناء إلى صفحات منفصلة قابلة للتمرير والسحب مع دوال جاهزة للتنقل البرمجي بينها.',
      example: 'pageLayout:Next()\npageLayout:Previous()'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي أفضل أداة لترتيب أيقونات حقيبة اللاعب (`Inventory`) تلقائياً في **صفوف وأعمدة** متساوية الحجم داخل `Frame`؟',
      options: [
        '`UIPageLayout`',
        '`UIGridLayout`',
        '`UICorner`',
        '`ProximityPrompt`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `UIGridLayout` مصممة خصيصاً للشبكات (صفوف وأعمدة) مثل الحقائب والمتاجر.',
      wrongHint: 'تذكّر أول أداة شرحها الفيديو في الدقيقة الأولى لمثال الحقيبة (`Inventory`).'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في `UIListLayout`، ماذا تفعل خاصية `Wraps = true` عندما تزيد العناصر عن مساحة الـ `Frame`؟',
      options: [
        'تحذف العناصر الزائدة تلقائياً',
        'تنقل العناصر الزائدة تلقائياً للعمود أو السطر التالي داخل الـ `Frame` بدل خروجها عنه',
        'تحوّل القائمة إلى صفحات سحب',
        'تغيّر لون الخلفية إلى الأخضر'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `Wraps = true` تمنع خروج العناصر خارج الإطار بنقلها تلقائياً لسطر أو عمود جديد.',
      wrongHint: 'تذكّر ما حدث للأزرار الخضراء في الفيديو عندما فعّل الشارح `Wraps` في الدقيقة 3:55.'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كيف تبني شاشة رئيسية مثل الهاتف تحتوي على عدة صفحات، وفي كل صفحة شبكة أزرار مرتّبة؟',
      options: [
        'نضع `UIPageLayout` في الـ `Frame` الرئيسي، وبداخله عدة `Frames` (صفحات)، وداخل كل صفحة نضع `UIGridLayout`',
        'نضع `UIGridLayout` و `UIPageLayout` داخل نفس الـ `TextButton`',
        'نستخدم `Folder` بدلاً من `Frame`',
        'لا يمكن دمج أكثر من Layout في نفس الواجهة'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `UIPageLayout` يدير الصفحات في الإطار الأب، بينما `UIGridLayout` يرتّب الأزرار داخل كل صفحة فرعية.',
      wrongHint: 'تذكّر المثال الأخير في الفيديو (الدقيقة 6:24) عندما بنى الشارح شاشة الهاتف!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مخططات الواجهة الثلاثة',
      prompt: 'طابق كل أداة من الفيديو الثالث عشر بدورها الصحيح:',
      items: [
        { label: 'UIGridLayout', answer: 'ترتيب العناصر في شبكة صفوف وأعمدة متساوية' },
        { label: 'UIListLayout', answer: 'ترتيب العناصر في قائمة عمودية أو أفقية مرنة' },
        { label: 'UIPageLayout', answer: 'تقسيم العناصر إلى صفحات قابلة للتمرير والتنقل' },
        { label: 'StartCorner = TopRight', answer: 'بدء ملء الشبكة من الزاوية العلوية اليمنى' }
      ],
      choices: [
        'ترتيب العناصر في شبكة صفوف وأعمدة متساوية',
        'ترتيب العناصر في قائمة عمودية أو أفقية مرنة',
        'تقسيم العناصر إلى صفحات قابلة للتمرير والتنقل',
        'بدء ملء الشبكة من الزاوية العلوية اليمنى'
      ],
      explanation: 'رائع! أتقنت الفروق بين `UIGridLayout` و `UIListLayout` و `UIPageLayout`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (UI Layouts)',
      prompt: `طبّق ما تعلمته في الفيديو الثالث عشر:
- أنشئ \`Frame\` باسم \`"InventoryFrame"\` داخل \`game.StarterGui\`.
- أضف بداخله \`UIGridLayout\` واضبط \`FillDirection = Enum.FillDirection.Horizontal\` و \`CellPadding = UDim2.fromScale(0.05, 0.05)\`.
- أضف داخل \`InventoryFrame\` زرّين (\`TextButton\`) باسم \`"Slot1"\` و \`"Slot2"\`.`,
      starterCode: `-- أنشئ InventoryFrame وبداخله UIGridLayout وزرّين Slot1 و Slot2\n`,
      hint: 'local f = Instance.new("Frame") f.Name = "InventoryFrame" f.Parent = game.StarterGui ثم UIGridLayout و Slot1 و Slot2 بـ Parent = f.',
      validate: (res) => {
        const f = res.services.StarterGui.FindFirstChild('InventoryFrame');
        const g = f && f.FindFirstChildOfClass('UIGridLayout');
        const s1 = f && f.FindFirstChild('Slot1');
        const s2 = f && f.FindFirstChild('Slot2');
        const gOk = Boolean(g && g.FillDirection === 'Horizontal' && String(g.CellPadding).replace(/\s/g, '') === '{0.05,0},{0.05,0}');
        const missing = [];
        if (!f || f.ClassName !== 'Frame') missing.push('إنشاء `Frame` باسم `"InventoryFrame"` داخل `game.StarterGui`');
        if (!gOk) missing.push('إضافة `UIGridLayout` بـ `FillDirection = Horizontal` و `CellPadding = UDim2.fromScale(0.05, 0.05)`');
        if (!s1 || !s2) missing.push('إضافة زرّين `Slot1` و `Slot2` داخل `InventoryFrame`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت شبكة حقيبة (`UIGridLayout`) بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
