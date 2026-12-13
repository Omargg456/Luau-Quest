'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-08'] = {
  id: 'gui-08',
  number: 8,
  title: 'SurfaceGui — عرض الواجهات على الأسطح ثلاثية الأبعاد',
  videoUrl: 'https://www.youtube.com/watch?v=I6wsrRApuus',
  summary: 'في الحلقة الثامنة من مسار الواجهات نخرج من الشاشة ثنائية الأبعاد إلى العالم ثلاثي الأبعاد عبر **`SurfaceGui`**! نتعلّم كيف نُثبّت واجهات تفاعلية (`TextLabel`, `TextButton`...) مباشرة على وجه قطعة **`Part`** في `Workspace`، ونغطي جميع خصائصها الأساسية: **`Adornee`**, **`Face`**, **`AlwaysOnTop`**, **`MaxDistance`**, **`ZOffset`**, **`LightInfluence / Brightness`**, **`ToolPunchThroughDistance`**, و **`SizingMode`** (`PixelsPerStud` مقابل `FixedSize`)!',
  sections: [
    {
      heading: '1. ما هو `SurfaceGui`؟ وأين نضعه + خاصية `Adornee` و `Face` (00:00 – 08:19)',
      body: `على عكس \`ScreenGui\` التي تلتصق بشاشة اللاعب ثنائية الأبعاد، تقوم **\`SurfaceGui\`** بلصق عناصر الواجهة مباشرة على **سطح قطعة \`Part\` ثلاثية الأبعاد** داخل \`Workspace\` (مثل اللوحات الإعلانية، شاشات المصاعد، أو أزرار الحائط).
- **أين نضعها؟** نضيف \`SurfaceGui\` مباشرة **داخل قطعة الـ \`Part\`** في \`Workspace\` (بدل \`StarterGui\`)، ثم نضع بداخلها \`TextLabel\` أو \`TextButton\`.
- **خاصية \`Adornee\`:** افتراضياً تكون فارغة فيلتصق \`SurfaceGui\` بالأب (\`Parent\`) تلقائياً؛ لكن يمكنك ضبط \`Adornee\` ليشير إلى **أي \`Part\` أخرى** (مفيد جداً إذا كان الـ \`SurfaceGui\` داخل \`Model\` أو \`StarterGui\` وتريد ربطه بقطعة محددة).
- **خاصية \`Face\`:** تحدد **على أي وجه من أوجه القطعة الستة** تظهر الواجهة (\`Front\`, \`Back\`, \`Top\`, \`Bottom\`, \`Left\`, \`Right\`).`,
      code: `local part = game.Workspace.Part
local surfaceGui = Instance.new("SurfaceGui")
surfaceGui.Name = "SignGui"
surfaceGui.Adornee = part
surfaceGui.Face = Enum.NormalId.Front
surfaceGui.Parent = part`,
      gameUse: `تُستخدم \`SurfaceGui\` لبناء لوحات المتصدرين العالمية (Global Leaderboards) في ساحة اللعبة، شاشات التلفاز، لافتات المتاجر، ولوحات أرقام المصاعد.`
    },
    {
      heading: '2. الرؤية والمسافة والطبقات: `AlwaysOnTop`, `MaxDistance`, `ZOffset` (08:20 – 11:22)',
      body: `للتحكم بمتى وكيف يرى اللاعب الـ \`SurfaceGui\` في العالم ثلاثي الأبعاد:
- **\`AlwaysOnTop\` (\`Boolean\`):** عند تفعيلها (\`true\`) تظهر الواجهة **من خلف الجدران والأرضيات** مهما كان مكان اللاعب!
- **\`MaxDistance\` (\`Number\`):** أقصى مسافة بالـ \`Studs\` (الافتراضي \`1000\`) يمكن للاعب رؤية الواجهة منها؛ إذا ابتعد أكثر من ذلك (مثلاً أكثر من \`50\` ستد) تختفي تلقائياً لتحسين الأداء والوضوح.
- **\`ZOffset\` (\`Number\`):** تماماً مثل \`DisplayOrder\` و \`ZIndex\` لكن للمقارنة بين **عدة \`SurfaceGui\` على نفس القطعة** — الرقم الأكبر يظهر في الأمام!`,
      code: `surfaceGui.AlwaysOnTop = false
surfaceGui.MaxDistance = 50
surfaceGui.ZOffset = 1`,
      gameUse: `ضبط \`MaxDistance = 50\` يمنع ازدحام الشاشة بواجهات بعيدة ويحسّن أداء اللعبة (FPS) على الأجهزة الضعيفة.`
    },
    {
      heading: '3. الإضاءة والتفاعل مع الأدوات: `LightInfluence`, `Brightness`, `ToolPunchThroughDistance` (11:23 – 16:16)',
      body: `خصائص دقيقة تتحكم بواقعية وتفاعل الـ \`SurfaceGui\`:
- **\`LightInfluence\` (\`0\` إلى \`1\`):** مدى تأثّر الواجهة بإضاءة وظلال العالم (\`1\` = تتأثر كلياً وتظلم في الظل، \`0\` = لا تتأثر بالإضاءة وتبقى واضحة حتى في الظلام).
- **\`Brightness\`:** تظهر هذه الخاصية **فقط عندما تكون \`LightInfluence < 1\` و \`AlwaysOnTop = false\`**، وتتحكم بمدى توهّج وسطوع الواجهة (مثل شاشات النيون المضيئة!).
- **\`ToolPunchThroughDistance\`:** المسافة بالـ \`Studs\` التي يُسمح للاعب فيها بالضغط على زر داخل \`SurfaceGui\` **أثناء إمساكه بأداة (\`Tool\`)** في يده.`,
      code: `surfaceGui.AlwaysOnTop = false
surfaceGui.LightInfluence = 0 -- لا تتأثر بالظلام
surfaceGui.Brightness = 3     -- سطوع واضح كشاشة مضيئة
surfaceGui.ToolPunchThroughDistance = 10`,
      warningTip: `تذكّر ملاحظة الفيديو: إذا فعّلت \`AlwaysOnTop = true\` فإن خاصية \`Brightness\` تختفي وتُعطَّل \`LightInfluence\` تلقائياً!`
    },
    {
      heading: '4. أوضاع التحجيم (`SizingMode`): `PixelsPerStud` مقابل `FixedSize` (16:17 – 19:33)',
      body: `لتحديد دقة وحجم العناصر داخل \`SurfaceGui\` لديك وضعان في **\`SizingMode\`**:
- **\`PixelsPerStud\` (الافتراضي — \`50\`):** يحدد كم بكسل يوجد في كل \`Stud\` واحد من القطعة. **انتبه للعلاقة العكسية:** ==كلما صغّرت الرقم زاد حجم النص والعناصر، وكلما كبّرت الرقم صغُرت العناصر==!
- **\`FixedSize\`:** يتيح لك تحديد دقة ثابتة للـ \`CanvasSize\` (\`X, Y\`) بالبكسل (مثل \`800 × 600\` أو \`400 × 300\`) فتكبر العناصر وتصغر تناسبياً مع حجم الـ \`Part\` عند تغييره.`,
      code: `surfaceGui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
surfaceGui.PixelsPerStud = 30`,
      gameUse: `كلا الوضعين ممتازان؛ استخدم \`PixelsPerStud\` للافتات ذات الكثافة الموحدة، و \`FixedSize\` عندما تريد أن يتمدد التصميم كاملاً مع حجم اللوحة.`
    }
  ],
  unlocks: [
    {
      id: 'tool-surfacegui',
      name: 'SurfaceGui (Adornee & Face)',
      category: 'Studio UI',
      desc: 'حاوية لعرض واجهات 2D تفاعلية على وجه محدد (`Face`) من قطعة ثلاثية الأبعاد (`Adornee`) في `Workspace`.',
      example: 'sg.Adornee = workspace.Part\nsg.Face = Enum.NormalId.Front'
    },
    {
      id: 'tool-surface-visibility',
      name: 'AlwaysOnTop / MaxDistance / ZOffset',
      category: 'Properties',
      desc: 'التحكم برؤية `SurfaceGui` خلف الجدران، أقصى مسافة رؤية بالـ `Studs`، وترتيب الطبقات بين عدة `SurfaceGui`.',
      example: 'sg.MaxDistance = 50\nsg.ZOffset = 1'
    },
    {
      id: 'tool-surface-lighting',
      name: 'LightInfluence & Brightness',
      category: 'Properties',
      desc: 'ضبط تأثّر `SurfaceGui` بإضاءة العالم (`0` = مضيئة في الظلام) والتحكم بسطوعها (`Brightness`).',
      example: 'sg.LightInfluence = 0\nsg.Brightness = 3'
    },
    {
      id: 'tool-surface-sizing',
      name: 'SizingMode (PixelsPerStud / FixedSize)',
      category: 'Properties',
      desc: 'وضعان لتحجيم العناصر على السطح ثلاثي الأبعاد (`PixelsPerStud` أو `FixedSize`).',
      example: 'sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الوظيفة الأساسية لخاصية `Adornee` في `SurfaceGui`؟',
      options: [
        'تغيير لون النص داخل اللافتة',
        'تحديد قطعة الـ `Part` التي سيلتصق بها ويُعرض عليها الـ `SurfaceGui` (خصوصاً إذا كان داخل `Model` أو `StarterGui`)',
        'تحديد أقصى مسافة رؤية بالـ `Studs`',
        'تفعيل التمرير العمودي'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `Adornee` تحدد بالضبط أي `Part` يُعرض عليها الـ `SurfaceGui` (وافتراضياً تكون هي الـ `Parent` إن تُركت فارغة).',
      wrongHint: 'تذكّر مثال الـ `Model` ذي القطعتين في الفيديو عندما نقل الشارح العرض للقطعة الثانية!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في وضع `PixelsPerStud`، ماذا يحدث لحجم النص في `SurfaceGui` إذا **قلّلت** قيمة `PixelsPerStud` من `50` إلى `20`؟',
      options: [
        'يصبح النص **أكبر** على السطح (علاقة عكسية)',
        'يصبح النص أصغر',
        'يختفي النص تماماً',
        'يتحول الوجه إلى `Back`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! في `PixelsPerStud` العلاقة عكسية: تقليل عدد البكسلات لكل Stud يجعل العناصر والنصوص تبدو أكبر.',
      wrongHint: 'تذكّر ملاحظة الشارح في الدقيقة 17 عندما جرّب تكبير وتصغير الرقم!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا قد تختفي خاصية `Brightness` من `SurfaceGui`؟',
      options: [
        'عندما تكون `LightInfluence == 1` أو عندما يكون `AlwaysOnTop == true`',
        'عندما تكون `Face == Front`',
        'عندما يكون `ZOffset == 0`',
        'عندما نضع `TextLabel` بداخلها'
      ],
      correctIndex: 0,
      explanation: 'صحيح! تظهر `Brightness` فقط عندما تكون `LightInfluence < 1` و `AlwaysOnTop = false`.',
      wrongHint: 'تذكّر تجربة الإضاءة في الفيديو عندما غيّر الشارح `LightInfluence` و `AlwaysOnTop`.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص SurfaceGui',
      prompt: 'طابق كل خاصية من الفيديو الثامن بدورها الصحيح:',
      items: [
        { label: 'Face = Enum.NormalId.Back', answer: 'عرض الواجهة على الوجه الخلفي للقطعة' },
        { label: 'MaxDistance = 50', answer: 'إخفاء الواجهة تلقائياً إذا ابتعد اللاعب أكثر من 50 Stud' },
        { label: 'AlwaysOnTop = true', answer: 'رؤية الواجهة من خلف الجدران والأرضيات' },
        { label: 'LightInfluence = 0', answer: 'جعل الواجهة واضحة ولا تتأثر بظلام العالم' }
      ],
      choices: [
        'عرض الواجهة على الوجه الخلفي للقطعة',
        'إخفاء الواجهة تلقائياً إذا ابتعد اللاعب أكثر من 50 Stud',
        'رؤية الواجهة من خلف الجدران والأرضيات',
        'جعل الواجهة واضحة ولا تتأثر بظلام العالم'
      ],
      explanation: 'رائع! أتقنت جميع خصائص `SurfaceGui` الأساسية.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (SurfaceGui)',
      prompt: `طبّق ما تعلمته في الفيديو الثامن على \`game.Workspace.Part\`:
- أنشئ \`SurfaceGui\` باسم \`"NeonSign"\` وضعها داخل \`game.Workspace.Part\`.
- اضبط \`Face = Enum.NormalId.Front\` و \`MaxDistance = 50\` و \`LightInfluence = 0\` و \`Brightness = 3\`.
- أضف بداخلها \`TextLabel\` باسم \`"SignText"\` بنص \`"OPEN"\`.`,
      starterCode: `local part = game.Workspace.Part

-- أنشئ SurfaceGui باسم NeonSign واضبط خصائصها وأضف SignText بداخلها
`,
      hint: 'local sg = Instance.new("SurfaceGui") sg.Name = "NeonSign" sg.Face = Enum.NormalId.Front sg.MaxDistance = 50 sg.LightInfluence = 0 sg.Brightness = 3 sg.Parent = part ثم TextLabel بـ Parent = sg.',
      validate: (res) => {
        const sg = res.workspace.Part.FindFirstChild('NeonSign');
        const lbl = sg && sg.FindFirstChild('SignText');
        const propsOk = Boolean(sg && sg.ClassName === 'SurfaceGui' && sg.Face === 'Front' && sg.MaxDistance === 50 && sg.LightInfluence === 0 && sg.Brightness === 3);
        const lblOk = Boolean(lbl && lbl.ClassName === 'TextLabel' && lbl.Text === 'OPEN');
        const missing = [];
        if (!propsOk) missing.push('إنشاء `NeonSign` على `Part` (`Face=Front`, `MaxDistance=50`, `LightInfluence=0`, `Brightness=3`)');
        if (!lblOk) missing.push('إضافة `TextLabel` باسم `"SignText"` بنص `"OPEN"` داخل `NeonSign`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت لافتة نيون ثلاثية الأبعاد (`SurfaceGui`) بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
