'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-09'] = {
  id: 'gui-09',
  number: 9,
  title: 'BillboardGui — الواجهات العائمة وشريط الصحة المخصص (Custom Health Bar)',
  videoUrl: 'https://www.youtube.com/watch?v=ZH7sJD_k-Ts',
  summary: 'في الحلقة التاسعة من مسار الواجهات نتعلّم **`BillboardGui`** — الواجهة ثلاثية الأبعاد العائمة التي **تواجه كاميرا اللاعب دائماً** من أي زاوية (مثل أسماء اللاعبين وأشرطة الصحة فوق الرؤوس)! نغطّي ضبط الحجم بالـ **`Scale`** بدل `Offset`، والفرق بين **`SizeOffset`**, **`StudsOffset`**, و **`StudsOffsetWorldSpace`**، وإخفاء الواجهة عن لاعب محدد عبر **`PlayerToHideFrom`**، ثم نبني مشروعاً كاملاً: **شريط صحة مخصص (`Custom Health Bar`)** باستخدام `:GetPropertyChangedSignal("Health")` ومعادلة `Health / MaxHealth`!',
  sections: [
    {
      heading: '1. ما هو `BillboardGui`؟ والفرق بينه وبين `SurfaceGui` + قاعدة `Scale` (00:00 – 06:08)',
      body: `الـ **\`BillboardGui\`** يُوضع مثل \`SurfaceGui\` داخل قطعة \`Part\` في \`Workspace\` (أو فوق رأس الشخصية \`Head\`)، لكن الفرق الجوهري بينهما:
- **\`SurfaceGui\`:** ملتصقة بوجه واحد فقط من القطعة؛ لو درت خلف القطعة لن تراها.
- **\`BillboardGui\`:** ==تطفو في العالم ثلاثي الأبعاد وتلتفّ تلقائياً لتواجه كاميرا اللاعب من أي زاوية==!
- **قاعدة الحجم الذهبية (\`Scale\` vs \`Offset\`):** افتراضياً يأتي \`BillboardGui\` و \`TextLabel\` بقيم \`Offset\` (بكسل ثابت)، فيكبر بشكل غريب كلما ابتعدت!
  - **الحل:** صفّر قيم \`Offset\` واستخدم \`Scale\` فقط في \`BillboardGui.Size\` (مثلاً \`UDim2.fromScale(5, 2)\` أي \`5 × 2\` ستد)، واجعل العنصر الداخلي \`Size = UDim2.fromScale(1, 1)\` مع تفعيل \`TextScaled = true\`.`,
      code: `local bb = Instance.new("BillboardGui")
bb.Name = "NameTag"
bb.Size = UDim2.fromScale(5, 2) -- بالـ Studs (Scale) بدل البكسل الثابت!
bb.Parent = game.Workspace.Part`,
      gameUse: `تُستخدم \`BillboardGui\` لأسماء اللاعبين والرتب (VIP / Admin) فوق الرؤوس، أشرطة صحة الزعماء والأعداء، وعلامات المهام (\`!\` / \`?\`) فوق الشخصيات.`
    },
    {
      heading: '2. تحريك الموضع: `SizeOffset` مقابل `StudsOffset` مقابل `StudsOffsetWorldSpace` (06:09 – 09:53)',
      body: `افتراضياً يظهر الـ \`BillboardGui\` في منتصف القطعة تماماً، ولرفعه فوقها (مثلاً فوق رأس اللاعب) لديك 3 خصائص:
- **\`SizeOffset\` (\`Vector2: X, Y\`):** يحرّك الواجهة بمضاعفات حجمها نفسه (مثل \`Y = 1\` لرفعها بمقدار ارتفاع واحد فوق القطعة).
- **\`StudsOffset\` (\`Vector3: X, Y, Z\`):** يحرّك الواجهة بوحدة الـ \`Studs\` على المحاور الثلاثة **نسبةً لزاوية الكاميرا** (مثلاً \`Vector3.new(0, 3, 0)\`).
- **\`StudsOffsetWorldSpace\` (\`Vector3: X, Y, Z\`):** يحرّك الواجهة بوحدة الـ \`Studs\` **نسبةً لمحاور العالم الثابتة (World Space)** وليس الكاميرا.`,
      code: `bb.StudsOffset = Vector3.new(0, 3, 0) -- رفع الواجهة 3 Studs فوق القطعة`,
      techTip: `لرفع شريط صحة أو اسم فوق رأس اللاعب، يكفي عادةً ضبط \`StudsOffset = Vector3.new(0, 2.5, 0)\` أو \`SizeOffset = Vector2.new(0, 1)\`.`
    },
    {
      heading: '3. إخفاء الواجهة عن لاعب محدد باستخدام `PlayerToHideFrom` (09:54 – 11:45)',
      body: `أحياناً لا تريد أن يرى اللاعب شريط صحته أو اسمه العائم فوق رأسه هو شخصياً، بينما يراه بقية اللاعبين في السيرفر!
- خاصية **\`PlayerToHideFrom\`** تقبل **كائن لاعب (\`Player\`)** وتُخفي الـ \`BillboardGui\` عن ذلك اللاعب فقط مع بقائها ظاهرة للجميع.`,
      code: `-- داخل Server Script في BillboardGui:
task.wait(5)
script.Parent.PlayerToHideFrom = game.Players:GetPlayers()[1]`,
      gameUse: `مثالية لإخفاء اسم اللاعب أو شريط صحته العائم عن شاشته الخاصة في ألعاب التصويب والقتال (PvP) حتى لا يحجب رؤيته.`
    },
    {
      heading: '4. مشروع عملي: بناء شريط صحة مخصص (`Custom Health Bar`) (11:46 – 21:47)',
      body: `نطبّق كل ما تعلمناه لبناء **شريط صحة حي فوق رأس الشخصية**:
- نضع \`BillboardGui\` باسم \`HealthBar\` داخل \`Head\`، وبداخلها \`Frame\` داكن (\`Size = 1,0,1,0\`) كخلفية للشريط.
- داخل \`Frame\` نضع \`TextLabel\` أخضر باسم \`Meter\` (الشريط المتحرك)، و \`TextLabel\` آخر باسم \`Label\` (\`BackgroundTransparency = 1\`, \`TextScaled = true\`) لعرض النص \`Health / MaxHealth\`.
- نضع **\`Script\` عادياً** (وليس \`LocalScript\` لأننا نحدّثه في العالم ثلاثي الأبعاد للجميع!) داخل \`Frame\`.
- نربط حدث **\`humanoid:GetPropertyChangedSignal("Health"):Connect(...)\`**، ونحسب نسبة العرض بالمعادلة الذهبية:
  **\`humanoid.Health / humanoid.MaxHealth\`** (مثلاً \`50 / 100 = 0.5\` أي نصف الشريط تماماً!).
- لإخفاء شريط صحة روبلوكس الافتراضي: نضبط \`Humanoid.HealthDisplayType = AlwaysOff\`.`,
      code: `-- داخل Script في Frame (داخل BillboardGui -> Head -> Character):
local frame = script.Parent
local meter = frame.Meter
local label = frame.Label
local character = frame.Parent.Parent.Parent
local humanoid = character:WaitForChild("Humanoid")

local function updateHealthBar()
  label.Text = humanoid.Health .. "/" .. humanoid.MaxHealth
  meter.Size = UDim2.new(humanoid.Health / humanoid.MaxHealth, 0, 1, 0)
end

updateHealthBar() -- تحديث ابتدائي فور التشغيل
humanoid:GetPropertyChangedSignal("Health"):Connect(updateHealthBar)`,
      gameUse: `نفس معادلة النسبة (\`current / max\`) داخل \`UDim2.new(current / max, 0, 1, 0)\` هي الطريقة القياسية لبناء كل أشرطة التقدّم في روبلوكس: الصحة، الطاقة (Stamina)، الخبرة (XP)، وشريط التحميل!`
    }
  ],
  unlocks: [
    {
      id: 'tool-billboardgui',
      name: 'BillboardGui (3D Floating UI)',
      category: 'Studio UI',
      desc: 'واجهة 2D تطفو فوق قطعة في العالم ثلاثي الأبعاد وتلتفّ دائماً لتواجه كاميرا اللاعب من كل الزوايا.',
      example: 'local bb = Instance.new("BillboardGui")\nbb.Size = UDim2.fromScale(5, 1)'
    },
    {
      id: 'tool-studsoffset',
      name: 'SizeOffset / StudsOffset / StudsOffsetWorldSpace',
      category: 'Properties',
      desc: 'تحريك موضع `BillboardGui` فوق القطعة إما بنسبة حجمها (`SizeOffset`) أو بالـ `Studs` نسبةً للكاميرا أو للعالم.',
      example: 'bb.StudsOffset = Vector3.new(0, 3, 0)'
    },
    {
      id: 'tool-playertohidefrom',
      name: 'BillboardGui.PlayerToHideFrom',
      category: 'Properties',
      desc: 'إخفاء `BillboardGui` عن لاعب محدد فقط مع بقائها ظاهرة لبقية اللاعبين في السيرفر.',
      example: 'billboardGui.PlayerToHideFrom = player'
    },
    {
      id: 'tool-prop-changed-signal',
      name: ':GetPropertyChangedSignal("Prop")',
      category: 'Events',
      desc: 'الاستماع لتغيّر خاصية واحدة محددة فقط (مثل `"Health"`) بدلاً من كل خصائص الكائن، وهو أدق وأسرع من `.Changed`.',
      example: 'humanoid:GetPropertyChangedSignal("Health"):Connect(updateBar)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `SurfaceGui` و `BillboardGui` في العالم ثلاثي الأبعاد؟',
      options: [
        '`SurfaceGui` تلتصق بوجه واحد من القطعة، بينما `BillboardGui` تطفو وتواجه كاميرا اللاعب دائماً من أي زاوية',
        '`BillboardGui` تُوضع داخل `StarterGui` فقط',
        '`SurfaceGui` لا تقبل `TextLabel`',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `SurfaceGui` ثابتة على وجه معيّن من القطعة، أما `BillboardGui` فتلتفّ تلقائياً لتواجه كاميرا اللاعب باستمرار.',
      wrongHint: 'تذكّر مقارنة الشارح في الدقيقتين الأولى والثانية من الفيديو!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في مشروع شريط الصحة (`Custom Health Bar`)، إذا كانت `humanoid.Health == 50` و `humanoid.MaxHealth == 100`، ما المعادلة الصحيحة لحساب `X Scale` لـ `meter.Size`؟',
      options: [
        '`humanoid.Health * humanoid.MaxHealth`',
        '`humanoid.Health / humanoid.MaxHealth` (لتُعطي `0.5` أي نصف عرض الشريط)',
        '`humanoid.MaxHealth - humanoid.Health`',
        '`humanoid.Health + 100`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! قسمة `Health / MaxHealth` تعطي دائماً نسبة بين `0` و `1`، وهي بالضبط ما يحتاجه `X Scale` في `UDim2.new()`!',
      wrongHint: 'ما ناتج `50 / 100`؟ إنه `0.5` أي 50% من عرض الشريط!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما وظيفة خاصية `PlayerToHideFrom` في `BillboardGui`؟',
      options: [
        'طرد اللاعب من السيرفر',
        'إخفاء الـ `BillboardGui` عن ذلك اللاعب المحدد فقط مع بقائها ظاهرة لبقية اللاعبين',
        'إخفاء شخصية اللاعب بالكامل',
        'تغيير لون شريط الصحة'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `PlayerToHideFrom` تُخفي الواجهة العائمة عن لاعب محدد فقط دون التأثير على رؤية بقية اللاعبين.',
      wrongHint: 'تذكّر تجربة الفيديو عندما أخفى الشارح الـ `BillboardGui` عن نفسه وبقيت ظاهرة في السيرفر.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ودوال BillboardGui',
      prompt: 'طابق كل أداة من الفيديو التاسع بدورها الصحيح:',
      items: [
        { label: 'StudsOffset', answer: 'إزاحة الواجهة بالـ Studs نسبةً لزاوية الكاميرا' },
        { label: 'StudsOffsetWorldSpace', answer: 'إزاحة الواجهة بالـ Studs نسبةً لمحاور العالم الثابتة' },
        { label: 'GetPropertyChangedSignal("Health")', answer: 'تشغيل الكود فقط عند تغيّر صحة الـ Humanoid' },
        { label: 'UDim2.new(hp / maxHp, 0, 1, 0)', answer: 'تعديل عرض شريط الصحة كنسبة مئوية من الصحة القصوى' }
      ],
      choices: [
        'إزاحة الواجهة بالـ Studs نسبةً لزاوية الكاميرا',
        'إزاحة الواجهة بالـ Studs نسبةً لمحاور العالم الثابتة',
        'تشغيل الكود فقط عند تغيّر صحة الـ Humanoid',
        'تعديل عرض شريط الصحة كنسبة مئوية من الصحة القصوى'
      ],
      explanation: 'رائع! أتقنت جميع مفاهيم `BillboardGui` وشريط الصحة المخصص.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Custom Health Bar)',
      prompt: `طبّق معادلة شريط الصحة من الفيديو التاسع:
- أنشئ \`BillboardGui\` باسم \`"HealthBar"\` داخل \`game.Workspace.Part\` مع \`Size = UDim2.fromScale(5, 1)\` و \`StudsOffset = Vector3.new(0, 2, 0)\`.
- أضف بداخلها \`TextLabel\` باسم \`"Meter"\`.
- اربط \`humanoid:GetPropertyChangedSignal("Health")\` (لـ \`game.Players.LocalPlayer.Character.Humanoid\`) ليحدّث \`meter.Size = UDim2.new(humanoid.Health / humanoid.MaxHealth, 0, 1, 0)\`.
- اختبرها بخفض \`humanoid.Health = 50\`.`,
      starterCode: `local humanoid = game.Players.LocalPlayer.Character:WaitForChild("Humanoid")
local bb = Instance.new("BillboardGui")
bb.Name = "HealthBar"
bb.Size = UDim2.fromScale(5, 1)
bb.StudsOffset = Vector3.new(0, 2, 0)
bb.Parent = game.Workspace.Part

local meter = Instance.new("TextLabel")
meter.Name = "Meter"
meter.Parent = bb

-- اربط humanoid:GetPropertyChangedSignal("Health") وحدّث meter.Size ثم جرّب humanoid.Health = 50
`,
      hint: 'humanoid:GetPropertyChangedSignal("Health"):Connect(function() meter.Size = UDim2.new(humanoid.Health / humanoid.MaxHealth, 0, 1, 0) end) ثم humanoid.Health = 50',
      validate: (res) => {
        const bb = res.workspace.Part.FindFirstChild('HealthBar');
        const meter = bb && bb.FindFirstChild('Meter');
        const sizeOk = Boolean(meter && String(meter.Size).replace(/\s/g, '') === '{0.5,0},{1,0}');
        const bbOk = Boolean(bb && bb.ClassName === 'BillboardGui');
        const missing = [];
        if (!bbOk) missing.push('إنشاء `BillboardGui` باسم `"HealthBar"` داخل `Part`');
        if (!sizeOk) missing.push('تحديث `meter.Size` إلى `{0.5,0},{1,0}` عند تغيير `humanoid.Health = 50`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت شريط صحة مخصص (`BillboardGui`) يتجاوب مع `Health` بدقة **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
