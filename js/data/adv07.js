'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-07'] = {
  id: 'adv-07',
  number: 7,
  title: 'Vector3 — الإحداثيات ثلاثية الأبعاد والعمليات الحسابية والانتقال (Teleport)',
  videoUrl: 'https://www.youtube.com/watch?v=BUvdvh49SG4',
  summary: 'في الحلقة السابعة من مسار المحترفين نتعرّف على نوع البيانات الأشهر في العالم ثلاثي الأبعاد: **`Vector3`**! نفهم المحاور الثلاثة (**`X`**, **`Y`**, **`Z`**) وكيفية إنشاء المتجه عبر **`Vector3.new(x, y, z)`** لتعديل خصائص **`Position`**, **`Size`**, و **`Orientation`**، ونتقن العمليات الحسابية على المتجهات (الجمع `+`، الطرح `-`، الضرب `*`، القسمة `/` مع متجه آخر أو مع رقم)، ونطبّق ذلك عملياً في بناء **سكريبت نقل اللاعب (`Teleport Script`)** عبر **`HumanoidRootPart.Position`** مع رفع المحور `Y` بمقدار `+5` حتى لا يعلق اللاعب داخل القطعة!',
  sections: [
    {
      heading: '1. المحاور الثلاثة (`X`, `Y`, `Z`) وإنشاء `Vector3.new()` (00:00 – 07:54)',
      body: `أي عالم ثلاثي الأبعاد (مثل روبلوكس أو ماينكرافت) يعتمد على 3 محاور إحداثية تُخزَّن معاً في نوع بيانات واحد هو **\`Vector3\`**:
- **\`X\` و \`Z\`:** يحددان الموقع الأفقي (يمين/يسار وأمام/خلف).
- **\`Y\`:** يحدد الارتفاع (أعلى/أسفل).
- **الإنشاء بالكود:** نستخدم الباني **\`Vector3.new(x, y, z)\`** لضبط أي خاصية تتكون من 3 قيم مثل:
  - **\`part.Position\`** (الموقع في العالم).
  - **\`part.Size\`** (الأبعاد: عرض، ارتفاع، عمق).
  - **\`part.Orientation\`** (الدوران بالدرجات حول المحاور الثلاثة).`,
      code: `local part = script.Parent

-- تغيير الموقع والحجم والدوران باستخدام Vector3.new:
part.Position = Vector3.new(10, 3, 10)
part.Size = Vector3.new(4, 4, 4)
part.Orientation = Vector3.new(25, 0, 25)`,
      gameUse: `يمكنك استخدام \`Vector3\` لتحريك الأبواب، تكبير القطع، تدوير المنصات، وحساب المسافات بين اللاعبين والأعداء!`
    },
    {
      heading: '2. العمليات الحسابية على `Vector3` (الجمع، الطرح، الضرب، القسمة) (07:55 – 19:22)',
      body: `بدلاً من كتابة موقع ثابت جديد كل مرة، يمكنك إجراء عمليات حسابية مباشرة على المتجهات:
- **الجمع والطرح (\`+\` / \`-\` أو \`+=\` / \`-=\`):** لتحريك قطعة بمقدار معيّن بالنسبة لموقعها الحالي!
  - مثلاً \`part.Position += Vector3.new(0, 0, 5)\` يحرّكها 5 ستد للأمام على محور \`Z\`.
  - والطرح \`part.Position -= Vector3.new(0, 0, 5)\` يعادل تماماً \`part.Position += Vector3.new(0, 0, -5)\`.
- **الضرب والقسمة بين متجهين:** يُضرب أو يُقسم كل محور بنظيره (\`X*X, Y*Y, Z*Z\`).
- **الضرب أو القسمة برقم مفرد (\`Number\`):** يطبّق العملية على **جميع المحاور الثلاثة معاً**! فمثلاً \`Vector3.new(1, 0, 1) * 5\` يعطي \`Vector3.new(5, 0, 5)\`.`,
      code: `-- تحريك القطعة للأعلى 5 ستد بالنسبة لموقعها الحالي:
part.Position += Vector3.new(0, 5, 0)

-- مضاعفة جميع إحداثيات المتجه برقم واحد:
local v = Vector3.new(1, 0, 1) * 5 -- النتيجة: (5, 0, 5)`,
      techTip: `استخدم \`part.Position += Vector3.new(...)\` دائماً عندما تريد إزاحة القطعة من مكانها الحالي بدلاً من نقلها لإحداثيات ثابتة.`
    },
    {
      heading: '3. تطبيق عملي: سكريبت نقل اللاعب (`Teleport Script`) عبر `HumanoidRootPart` (19:23 – 24:56)',
      body: `لنقل شخصية اللاعب (\`Character\`) كاملة إلى موقع قطعة معينة (\`TeleportPart\`) في العالم:
- نستخدم القطعة المركزية غير المرئية داخل جسم اللاعب واسمها **\`HumanoidRootPart\`** لأنها تربط كل أجزاء الشخصية معاً.
- **مشكلة شائعة وحلها الذكي:** إذا نقلت \`HumanoidRootPart.Position\` مباشرة إلى \`teleportPart.Position\`، سيظهر اللاعب **داخل القطعة** وينزلق عنها!
- **الحل:** نضيف إزاحة عمودية بمقدار \`+5\` على محور \`Y\` باستخدام جمع المتجهات: **\`teleportPart.Position + Vector3.new(0, 5, 0)\`** ليقف اللاعب فوق القطعة تماماً!`,
      code: `game.Players.PlayerAdded:Connect(function(player)
  task.wait(5)
  local hrp = player.Character:WaitForChild("HumanoidRootPart")
  local teleportPart = game.Workspace.TeleportPart
  -- نقل اللاعب فوق القطعة بـ 5 ستد حتى لا يعلق بداخلها!
  hrp.Position = teleportPart.Position + Vector3.new(0, 5, 0)
end)`,
      gameUse: `هذه هي الطريقة الأساسية لبناء بوابات الانتقال (\`Portals\`), نقاط الحفظ (\`Checkpoints\`), ونقل اللاعبين إلى ساحة اللعب في بداية كل جولة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-vector3-new',
      name: 'Vector3.new(x, y, z)',
      category: 'Data Types',
      desc: 'نوع بيانات يحمل 3 إحداثيات (X, Y, Z) لضبط `Position`, `Size`, و `Orientation` في العالم ثلاثي الأبعاد.',
      example: 'part.Position = Vector3.new(10, 3, 10)'
    },
    {
      id: 'tool-vector3-math',
      name: 'Vector3 Arithmetic (+, -, *, /)',
      category: 'Data Types',
      desc: 'جمع وطرح المتجهات للإزاحة النسبية، وضرب/قسمة المتجه برقم لتعديل جميع المحاور الثلاثة معاً.',
      example: 'part.Position += Vector3.new(0, 5, 0)'
    },
    {
      id: 'tool-hrp-teleport',
      name: 'HumanoidRootPart Teleport (+ Vector3.new(0, 5, 0))',
      category: 'Patterns',
      desc: 'نقل اللاعب عبر `HumanoidRootPart.Position` مع إضافة `Vector3.new(0, 5, 0)` ليظهر فوق المنصة بدون تعليق.',
      example: 'hrp.Position = pad.Position + Vector3.new(0, 5, 0)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي نتيجة العملية الحسابية التالية: `Vector3.new(1, 0, 2) * 5`؟',
      options: [
        '`Vector3.new(6, 5, 7)`',
        '`Vector3.new(5, 0, 10)`',
        '`Vector3.new(5, 0, 2)`',
        'خطأ برمجي — لا يمكن ضرب `Vector3` برقم'
      ],
      correctIndex: 1,
      explanation: 'صحيح! عند ضرب `Vector3` برقم مفرد، يُضرب كل محور من المحاور الثلاثة بذلك الرقم: `(1*5, 0*5, 2*5) = (5, 0, 10)`.',
      wrongHint: 'تذكّر قسم "Computing Vector & Number" في الدقيقة 17:23!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند نقل اللاعب إلى `TeleportPart`، لماذا نكتب `hrp.Position = teleportPart.Position + Vector3.new(0, 5, 0)` بدلاً من `teleportPart.Position` مباشرة؟',
      options: [
        'لأن `Vector3.new(0, 5, 0)` ترفع اللاعب 5 ستد على محور `Y` ليقف **فوق** القطعة ولا يعلق بداخلها',
        'لأن `teleportPart.Position` لا يعمل بدون جمع',
        'لتحريك اللاعب 5 ستد للأمام على محور `Z`',
        'لزيادة حجم اللاعب 5 أضعاف'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! المحور `Y` يمثل الارتفاع، فإضافة `Vector3.new(0, 5, 0)` تضمن ظهور اللاعب فوق القطعة مباشرة.',
      wrongHint: 'تذكّر أي محور يتحكم بالارتفاع (`X`, `Y`, أم `Z`)!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي قطعة داخل شخصية اللاعب (`Character`) نعدّل موقعها لنقل الشخصية بالكامل؟',
      options: [
        '`LeftFoot`',
        '`HumanoidRootPart`',
        '`Head` فقط',
        '`StarterPack`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `HumanoidRootPart` هي القطعة المركزية التي تربط جميع أجزاء الشخصية معاً.',
      wrongHint: 'تذكّر القطعة غير المرئية في منتصف الجذع التي شرحها الفيديو في الدقيقة 20:18!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص وعمليات Vector3',
      prompt: 'طابق كل تعبير من الفيديو السابع بنتيجته الصحيحة:',
      items: [
        { label: 'part.Position += Vector3.new(0, 5, 0)', answer: 'رفع القطعة 5 ستد للأعلى على محور Y' },
        { label: 'part.Size = Vector3.new(4, 4, 4)', answer: 'تحويل القطعة إلى مكعب بأبعاد 4×4×4' },
        { label: 'part.Orientation = Vector3.new(25, 0, 25)', answer: 'تدوير القطعة حول محوري X و Z بزاوية 25 درجة' },
        { label: 'Vector3.new(10, 0, 10) / 2', answer: 'النتيجة هي Vector3.new(5, 0, 5)' }
      ],
      choices: [
        'رفع القطعة 5 ستد للأعلى على محور Y',
        'تحويل القطعة إلى مكعب بأبعاد 4×4×4',
        'تدوير القطعة حول محوري X و Z بزاوية 25 درجة',
        'النتيجة هي Vector3.new(5, 0, 5)'
      ],
      explanation: 'رائع! أتقنت أساسيات وعمليات `Vector3` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Vector3 Teleport)',
      prompt: `طبّق ما تعلمته في الفيديو السابع:
- اضبط \`game.Workspace.Part.Position = Vector3.new(10, 2, 10)\` و \`game.Workspace.Part.Size = Vector3.new(4, 4, 4)\`.
- انقل \`game.Players.LocalPlayer.Character.HumanoidRootPart.Position\` إلى فوق القطعة بمقدار 5 ستد: \`game.Workspace.Part.Position + Vector3.new(0, 5, 0)\`.`,
      starterCode: `local part = game.Workspace.Part
local hrp = game.Players.LocalPlayer.Character.HumanoidRootPart

-- اضبط موقع وحجم Part ثم انقل hrp فوقها بـ +5 على محور Y
`,
      hint: 'part.Position = Vector3.new(10, 2, 10) part.Size = Vector3.new(4, 4, 4) hrp.Position = part.Position + Vector3.new(0, 5, 0)',
      validate: (res) => {
        const p = res.workspace.Part;
        const hrp = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('HumanoidRootPart');
        const pOk = Boolean(p && p.Position.X === 10 && p.Position.Y === 2 && p.Position.Z === 10 && p.Size.X === 4 && p.Size.Y === 4 && p.Size.Z === 4);
        const hOk = Boolean(hrp && hrp.Position.X === 10 && hrp.Position.Y === 7 && hrp.Position.Z === 10);
        const missing = [];
        if (!pOk) missing.push('ضبط `Part.Position = Vector3.new(10, 2, 10)` و `Size = Vector3.new(4, 4, 4)`');
        if (!hOk) missing.push('نقل `HumanoidRootPart.Position` إلى `(10, 7, 10)`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت `Vector3` ونقل اللاعب عبر `HumanoidRootPart` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
