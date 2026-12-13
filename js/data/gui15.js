'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-15'] = {
  id: 'gui-15',
  number: 15,
  title: 'UI Constraints — قيود الحجم ونسبة العرض للارتفاع (AspectRatio / UIScale)',
  videoUrl: 'https://www.youtube.com/watch?v=A2HxjcHNcXk',
  summary: 'في الحلقة الخامسة عشرة من مسار الواجهات نتقن **قيود ومعدّلات الحجم (`UI Constraints & Size Modifiers`)** لضمان عدم تمدّد أو تشوّه الواجهات والصور على أي شاشة! نغطّي **`UIScale`** لتكبير وتصغير العنصر وجميع أبنائه تناسبياً (مثالي للأنيميشن بـ `TweenService`)، وخاصية **`AutomaticSize`** لتعديل حجم الـ `Frame` تلقائياً حسب محتواه، و **`UISizeConstraint`** و **`UITextSizeConstraint`** لوضع حدّين أدنى وأقصى للحجم والنص، وأخيراً **`UIAspectRatioConstraint`** لمنع تمدّد وتشويه الصور والأيقونات!',
  sections: [
    {
      heading: '1. `UIScale` والتحجيم التناسبي من المركز (00:00 – 02:25)',
      body: `الـ **\`UIScale\`** كائن بسيط يملك خاصية واحدة فقط هي **\`Scale\`** (\`Number\`، الافتراضي \`1\`):
- عند وضع \`UIScale\` داخل \`Frame\`، فإنه يضرب حجم الـ \`Frame\` **وجميع العناصر الأبناء بداخله** بنسبة \`Scale\` (\`2\` = الضعف، \`0.5\` = النصف) بشكل تناسبي تماماً.
- **حيلة احترافية:** اضبط \`AnchorPoint\` للـ \`Frame\` على \`0.5, 0.5\` وضعه في المركز حتى يكبر ويصغر من **المنتصف** بدل الزاوية العلوية اليسرى!`,
      code: `local uiScale = Instance.new("UIScale")
uiScale.Scale = 1.2 -- تكبير الإطار وكل أبنائه بنسبة 120%
uiScale.Parent = frame`,
      gameUse: `تُستخدم \`UIScale\` مع \`TweenService\` لعمل أنيميشن فتح وإغلاق القوائم (\`Scale: 0 -> 1\`) وتأثير نبض الأزرار عند التمرير عليها!`
    },
    {
      heading: '2. التحجيم التلقائي (`AutomaticSize`) (02:26 – 03:42)',
      body: `أحياناً يكون المحتوى داخل الـ \`Frame\` (مثل \`TextLabel\` أو عدة عناصر داخل \`UIGridLayout\`) أكبر من الإطار نفسه فيخرج عن حدوده:
- خاصية **\`AutomaticSize\`** على الـ \`Frame\` (افتراضياً \`None\`) تسمح للإطار بأن **يعدّل حجمه تلقائياً** ليحتوي جميع أبنائه تماماً!
- يمكنك اختيار المحور المطلوب: \`Enum.AutomaticSize.X\` أو \`Y\` أو **\`XY\`** (للاثنين معاً).`,
      code: `frame.AutomaticSize = Enum.AutomaticSize.XY -- تمدّد الإطار تلقائياً ليحتوي كل أبنائه`,
      gameUse: `\`AutomaticSize = XY\` ممتاز لصناديق الحوار (\`Dialogue Boxes\`) والإشعارات (\`Tooltips\`) التي يتغير طول نصها باستمرار.`
    },
    {
      heading: '3. `UISizeConstraint` و `UITextSizeConstraint` (الحد الأدنى والأقصى) (03:43 – 05:54)',
      body: `حتى مع استخدام \`Scale\` و \`TextScaled\`، قد يصبح الزر أو النص **أكبر من اللازم** على شاشات التلفاز أو **أصغر من اللازم** على الهواتف! الحل هما هذان القيدان:
- **\`UISizeConstraint\`:** يوضع داخل عنصر GUI ويحدد **\`MaxSize\`** و **\`MinSize\`** بالبكسل (فلو ضبطت \`MaxSize = 100, 100\` لن يتجاوز العنصر \`100×100\` بكسل حتى لو ضبطت حجمه على \`500×500\`!).
- **\`UITextSizeConstraint\`:** يعمل بنفس الفكرة تماماً لكن **لحجم النص** داخل \`TextLabel\` أو \`TextButton\` مع \`TextScaled = true\` عبر **\`MaxTextSize\`** و **\`MinTextSize\`** (مثلاً بين \`30\` و \`40\` فلا يكبر النص أكثر من \`40\` ولا يصغر أقل من \`30\`).`,
      code: `local txtConstraint = Instance.new("UITextSizeConstraint")
txtConstraint.MinTextSize = 16
txtConstraint.MaxTextSize = 40
txtConstraint.Parent = textLabel`,
      gameUse: `إضافة \`UITextSizeConstraint\` مع \`TextScaled = true\` يضمن بقاء النصوص مقروءة ومريحة للعين على شاشات 4K والهواتف الصغيرة معاً.`
    },
    {
      heading: '4. `UIAspectRatioConstraint` لمنع تمدّد وتشويه الصور والواجهات (05:55 – 09:42)',
      body: `إذا وضعت \`ImageLabel\` بـ \`Scale\` وتغيّرت أبعاد شاشة اللاعب (من شاشة عريضة إلى هاتف طولي)، ==ستتمدّد الصورة وتتشوّه نسبها==!
- الحل السحري هو إضافة **\`UIAspectRatioConstraint\`** داخل الـ \`ImageLabel\` أو الـ \`Frame\`:
  - يحافظ على **نسبة العرض إلى الارتفاع (\`AspectRatio\`)** ثابتة مهما تغيّر حجم الشاشة (\`1\` = مربع مثالي \`1:1\`، \`1.77\` = شاشة \`16:9\`).
- **هدف التعلّم في نهاية الفيديو:** بناء لوحة HUD (شريط صحة + عملات + أيقونات) محمية بـ \`UIAspectRatioConstraint\` و \`UITextSizeConstraint\`، مع زر تبديل (\`Toggle HUD\`) يخفيها ويظهرها بسلاسة عبر تحريك \`UIScale\` بـ \`TweenService\`!`,
      code: `local ratio = Instance.new("UIAspectRatioConstraint")
ratio.AspectRatio = 1 -- يحافظ على شكل مربع مثالي 1:1 بدون تمدّد!
ratio.Parent = iconImage`,
      gameUse: `ضع \`UIAspectRatioConstraint\` (\`AspectRatio = 1\`) داخل كل أيقونة دائرية أو مربعة في لعبتك (أيقونة العملات، القلب، الصور المصغرة) حتى لا تتشوّه أبداً على الهواتف!`
    }
  ],
  unlocks: [
    {
      id: 'tool-uiscale',
      name: 'UIScale (Scale)',
      category: 'Studio UI',
      desc: 'مضاعفة أو تصغير حجم عنصر GUI وكل أبنائه تناسبياً — مثالي للأنيميشن مع `TweenService`.',
      example: 'uiScale.Scale = 1.5'
    },
    {
      id: 'tool-automaticsize',
      name: 'GuiObject.AutomaticSize',
      category: 'Properties',
      desc: 'تعديل حجم الـ `Frame` تلقائياً (`X`, `Y`, أو `XY`) ليحتوي جميع عناصره الداخلية بدون قصّ.',
      example: 'frame.AutomaticSize = Enum.AutomaticSize.XY'
    },
    {
      id: 'tool-size-constraints',
      name: 'UISizeConstraint & UITextSizeConstraint',
      category: 'Studio UI',
      desc: 'وضع حد أدنى وأقصى لحجم العنصر (`MinSize`/`MaxSize`) أو لحجم النص (`MinTextSize`/`MaxTextSize`).',
      example: 'tc.MinTextSize = 16\ntc.MaxTextSize = 40'
    },
    {
      id: 'tool-aspectratio',
      name: 'UIAspectRatioConstraint (AspectRatio)',
      category: 'Studio UI',
      desc: 'قفل نسبة العرض إلى الارتفاع لمنع تمدّد وتشويه الصور والأيقونات على الشاشات المختلفة.',
      example: 'ratio.AspectRatio = 1 -- مربع مثالي 1:1'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الأداة الصحيحة لمنع تمدّد وتشويه شكل `ImageLabel` (أيقونة مربعة) عندما يلعب اللاعب من شاشة هاتف ضيقة؟',
      options: [
        '`UIListLayout`',
        '`UIAspectRatioConstraint` (بقيمة `AspectRatio = 1`)',
        '`UIPadding`',
        '`UIGradient`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `UIAspectRatioConstraint` تقفل نسبة العرض إلى الارتفاع وتمنع تمدّد وتشويه الصور على جميع الشاشات.',
      wrongHint: 'تذكّر القسم الأخير من الفيديو: كيف حافظ الشارح على شكل الصورة دون أن تتمدّد؟'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما ميزة استخدام `UIScale` داخل `Frame` بدلاً من تعديل `Frame.Size` عند عمل أنيميشن فتح قائمة؟',
      options: [
        'يكبّر ويصغّر الـ `Frame` **وجميع العناصر الأبناء بداخله** تناسبياً عبر خاصية واحدة هي `Scale`',
        'يغيّر لون الخلفية تلقائياً',
        'يضيف شريط تمرير عمودي',
        'يمنع اللاعب من الضغط على الأزرار'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `UIScale` تحجّم العنصر وكل أبنائه معاً بنسبة واحدة (`Scale`) وهي مثالية مع `TweenService`.',
      wrongHint: 'تذكّر شرح `UIScale` في الدقيقتين الأولى والثانية من الفيديو.'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'فعّلت `TextScaled = true` على `TextLabel` وأضفت بداخله `UITextSizeConstraint` بـ `MinTextSize = 20` و `MaxTextSize = 40`. ما الذي سيحدث؟',
      options: [
        'سيبقى حجم النص دائماً محصوراً بين `20` و `40` مهما كبرت أو صغرت الشاشة',
        'سيتوقف `TextScaled` عن العمل نهائياً',
        'سيصبح حجم النص `60`',
        'سيختفي النص على الهواتف'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `UITextSizeConstraint` يقيّد حجم النص بين الحد الأدنى (`20`) والحد الأقصى (`40`).',
      wrongHint: 'انظر لاسمي الخاصيتين: `MinTextSize` و `MaxTextSize`.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق قيود ومعدّلات الحجم',
      prompt: 'طابق كل أداة من الفيديو الخامس عشر بوظيفتها الصحيحة:',
      items: [
        { label: 'UIScale', answer: 'تكبير أو تصغير العنصر وجميع أبنائه بنسبة Scale' },
        { label: 'AutomaticSize = XY', answer: 'تمدّد الـ Frame تلقائياً ليحتوي كل عناصره الداخلية' },
        { label: 'UISizeConstraint', answer: 'تحديد MinSize و MaxSize بالبكسل لعنصر GUI' },
        { label: 'UIAspectRatioConstraint', answer: 'الحفاظ على نسبة العرض للارتفاع ومنع تشوّه الصور' }
      ],
      choices: [
        'تكبير أو تصغير العنصر وجميع أبنائه بنسبة Scale',
        'تمدّد الـ Frame تلقائياً ليحتوي كل عناصره الداخلية',
        'تحديد MinSize و MaxSize بالبكسل لعنصر GUI',
        'الحفاظ على نسبة العرض للارتفاع ومنع تشوّه الصور'
      ],
      explanation: 'رائع! أتقنت جميع قيود ومعدّلات الحجم.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (UI Constraints)',
      prompt: `طبّق قيود الحجم والتناسب على بطاقة \`"HudCard"\`:
- أنشئ \`Frame\` باسم \`"HudCard"\` داخل \`game.StarterGui\` واضبط \`AutomaticSize = Enum.AutomaticSize.XY\`.
- أضف بداخله \`UIScale\` بـ \`Scale = 1.2\`.
- أضف بداخله \`UIAspectRatioConstraint\` بـ \`AspectRatio = 1\`.
- أضف بداخله \`UITextSizeConstraint\` بـ \`MinTextSize = 14\` و \`MaxTextSize = 36\`.`,
      starterCode: `-- أنشئ HudCard وأضف بداخله UIScale و UIAspectRatioConstraint و UITextSizeConstraint\n`,
      hint: 'local f = Instance.new("Frame") f.Name = "HudCard" f.AutomaticSize = Enum.AutomaticSize.XY f.Parent = game.StarterGui ثم أضف القيود الثلاثة بـ Parent = f.',
      validate: (res) => {
        const f = res.services.StarterGui.FindFirstChild('HudCard');
        const sc = f && f.FindFirstChildOfClass('UIScale');
        const ar = f && f.FindFirstChildOfClass('UIAspectRatioConstraint');
        const tc = f && f.FindFirstChildOfClass('UITextSizeConstraint');
        const missing = [];
        if (!f || f.AutomaticSize !== 'XY') missing.push('`HudCard` بـ `AutomaticSize = Enum.AutomaticSize.XY`');
        if (!sc || sc.Scale !== 1.2) missing.push('`UIScale` بـ `Scale = 1.2`');
        if (!ar || ar.AspectRatio !== 1) missing.push('`UIAspectRatioConstraint` بـ `AspectRatio = 1`');
        if (!tc || tc.MinTextSize !== 14 || tc.MaxTextSize !== 36) missing.push('`UITextSizeConstraint` (`MinTextSize = 14`, `MaxTextSize = 36`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت قيود الحجم والتناسب الاحترافية بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
