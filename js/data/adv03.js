'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-03'] = {
  id: 'adv-03',
  number: 3,
  title: 'Tools — الأدوات والأسلحة التفاعلية (Handle / Equipped / Activated / StarterGear)',
  videoUrl: 'https://www.youtube.com/watch?v=drQkCsL80KM',
  summary: 'في الحلقة الثالثة من مسار المحترفين نتعلّم بناء وبرمجة **الأدوات (`Tools`)** — مثل السيوف والأسلحة والأدوات التي يحملها اللاعب في حقيبته (`Backpack`)! نغطّي الفرق بين `Player` (في `Players`) و `Character` (في `Workspace`)، إنشاء `Tool` في **`StarterPack`** وتخصيص **`ToolTip`** و **`TextureId`**، إضافة قطعة **`Handle`** (غير مثبّتة `Anchored = false`) ليمسكها اللاعب بيده، خصائص **`CanBeDropped`** و **`RequiresHandle`** و **`ManualActivationOnly`**، الأحداث الأربعة (**`Equipped`, `Unequipped`, `Activated`, `Deactivated`**)، الفرق بين `StarterPack` و **`StarterGear`**، وتحدي نهاية الفيديو بـ `:ScaleTo()`!',
  sections: [
    {
      heading: '1. `Player` مقابل `Character` + إنشاء `Tool` في `StarterPack` مع `Handle` (00:00 – 10:43)',
      body: `قبل برمجة الأدوات، تذكّر أنه عند دخول أي لاعب ينشئ روبلوكس كائنين له:
- **\`Character\` داخل \`Workspace\`:** جسم اللاعب المرئي في العالم (قطع الجسم والملابس والإكسسوارات).
- **\`Player\` داخل \`Players\`:** يحتوي على مجلدات اللاعب مثل **\`Backpack\`** (الحقيبة) و **\`StarterGear\`** و \`PlayerGui\`.
- **إنشاء أداة للجميع (\`StarterPack\`):** أي \`Tool\` تضعه في \`StarterPack\` يُنسَخ تلقائياً إلى \`Backpack\` كل لاعب عند الدخول وعند إعادة الظهور (\`Respawn\`).
- **الخصائص الأساسية للأداة:**
  - **\`ToolTip\`:** نص وصفي يظهر عند تمرير الماوس على أيقونة الأداة في الشريط السفلي.
  - **\`TextureId\`:** صورة أيقونة الأداة بدلاً من اسمها النصي.
  - **قطعة \`Handle\`:** ليمسك اللاعب جسماً بيده عند التجهيز، أنشئ \`Part\` باسم **\`Handle\`** (حرف \`H\` كبير!) وتأكد أن **\`Anchored = false\`** وضعها داخل الـ \`Tool\`. (لاحظ أن الأداة تنتقل من \`Backpack\` إلى \`Character\` لحظة تجهيزها وتعود لـ \`Backpack\` عند إلغاء التجهيز!).
  - **\`CanBeDropped\`:** تحدد هل يستطيع اللاعب رمي الأداة في العالم بالضغط على مفتاح \`Backspace\` أم لا.`,
      code: `local tool = Instance.new("Tool")
tool.Name = "MagicWand"
tool.ToolTip = "Click to cast a spell!"
tool.CanBeDropped = false

local handle = Instance.new("Part")
handle.Name = "Handle"
handle.Anchored = false -- إلزامي حتى لا يتجمد اللاعب في مكانه!
handle.Parent = tool`,
      warningTip: `احذر! إذا نسيت \`Anchored = false\` على قطعة \`Handle\`، سيتجمّد اللاعب في مكانه لحظة تجهيز الأداة!`
    },
    {
      heading: '2. الأحداث الأربعة للأداة (`Equipped`, `Unequipped`, `Activated`, `Deactivated`) (10:44 – 14:28)',
      body: `كل \`Tool\` يوفّر 4 أحداث أساسية للتحكم الكامل بتفاعل اللاعب:
- **\`.Equipped\`:** يعمل لحظة اختيار اللاعب للأداة من الشريط السفلي (تنتقل الأداة إلى \`Character\`).
- **\`.Unequipped\`:** يعمل لحظة إخفاء الأداة وإعادتها إلى \`Backpack\`.
- **\`.Activated\`:** يعمل لحظة الضغط على زر الاستخدام أثناء حمل الأداة (الزر الأيسر للماوس على PC، لمس الشاشة على الهاتف، أو Right Trigger على الكونسول).
- **\`.Deactivated\`:** يعمل لحظة **إفلات** زر الاستخدام.`,
      code: `local tool = script.Parent

tool.Equipped:Connect(function()
  print("Tool equipped!")
end)

tool.Unequipped:Connect(function()
  print("Tool unequipped!")
end)

tool.Activated:Connect(function()
  print("Tool activated!")
end)

tool.Deactivated:Connect(function()
  print("Tool deactivated!")
end)`,
      gameUse: `في السيوف والأسلحة النارية: نستخدم \`Activated\` لإطلاق النار أو الضرب، و \`Deactivated\` لإيقاف إطلاق النار التلقائي أو شحن الضربة.`
    },
    {
      heading: '3. `RequiresHandle` و `ManualActivationOnly` و `StarterGear` وتحدي `:ScaleTo()` (14:29 – 31:27)',
      body: `ثلاث ميزات احترافية مهمة جداً للأدوات:
- **\`RequiresHandle = false\`:** يسمح بتجهيز وتفعيل الأداة **بدون وجود قطعة \`Handle\`** (ممتاز للقدرات السحرية أو الحركات اليدوية بدون جسم مرئي).
- **\`ManualActivationOnly = true\`:** يمنع اللاعب من تفعيل الأداة بالنقر العادي، ويحصر تفعيلها **برمجياً فقط** عبر استدعاء **\`tool:Activate()\`**!
- **\`StarterGear\` مقابل \`StarterPack\`:** بينما \`StarterPack\` يعطي نفس الأدوات **لجميع اللاعبين**، فإن **\`player.StarterGear\`** مخصّص **للاعب واحد فقط** (مثلاً لاعب اشترى سيف VIP أو ينتمي لفريق معيّن، فتوضع الأداة في \`Backpack\` و \`StarterGear\` ليبقى محتفظاً بها حتى بعد الـ \`Respawn\`).
- **تحدي نهاية الفيديو:** تشغيل صوت عند \`Equipped\`، استخدام متغير \`isHolding\` مع \`Activated\`/\`Deactivated\`، وتكبير/تصغير الأداة بـ **\`tool:ScaleTo(2)\`** و **\`tool:ScaleTo(1)\`**!`,
      code: `-- تفعيل الأداة برمجياً عند التجهيز مع ManualActivationOnly = true:
tool.ManualActivationOnly = true
tool.Equipped:Connect(function()
  tool:Activate()
end)

-- تكبير الأداة عند التفعيل وإعادتها عند الإفلات:
tool.Activated:Connect(function()
  tool:ScaleTo(2)
end)
tool.Deactivated:Connect(function()
  tool:ScaleTo(1)
end)`,
      gameUse: `عندما يشتري لاعب سلاحاً من المتجر، انسخه إلى \`player.Backpack\` (ليستخدمه فوراً) وإلى \`player.StarterGear\` (ليبقى معه في كل مرة يموت ويعيد الظهور!).`
    }
  ],
  unlocks: [
    {
      id: 'tool-instance-tool',
      name: 'Tool (Handle / ToolTip / CanBeDropped)',
      category: 'Studio UI',
      desc: 'أداة قابلة للتجهيز توضع في `StarterPack` أو `Backpack` مع قطعة `Handle` (`Anchored = false`).',
      example: 'tool.ToolTip = "Sword"\ntool.CanBeDropped = false'
    },
    {
      id: 'tool-events-four',
      name: 'Tool Events (Equipped / Activated / Deactivated)',
      category: 'Events',
      desc: 'الأحداث الأربعة للأداة: التجهيز (`Equipped`)، الإلغاء (`Unequipped`)، النقر (`Activated`)، والإفلات (`Deactivated`).',
      example: 'tool.Activated:Connect(function() tool:ScaleTo(2) end)'
    },
    {
      id: 'tool-startergear',
      name: 'Player.StarterGear vs StarterPack',
      category: 'Architecture',
      desc: '`StarterPack` يعطي الأدوات للجميع، بينما `player.StarterGear` يحفظ أدوات خاصة بلاعب محدد بعد الـ Respawn.',
      example: 'swordClone.Parent = player.StarterGear'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عندما يجهّز اللاعب أداة `Tool` من شريطه السفلي، إلى أين ينتقل كائن الـ `Tool` داخل نافذة `Explorer`؟',
      options: [
        'ينتقل من `player.Backpack` إلى `player.Character` داخل `Workspace`',
        'ينتقل إلى `ReplicatedStorage`',
        'يُحذف نهائياً من اللعبة',
        'يبقى داخل `StarterPack`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! عند التجهيز ينتقل الـ `Tool` من `Backpack` إلى `Character`، وعند إلغاء التجهيز يعود إلى `Backpack`.',
      wrongHint: 'تذكّر ما عرضه الشارح في نافذة `Explorer` في الدقيقة 8:55!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الشرطان الإلزاميان لقطعة المقبض (`Handle`) داخل `Tool` لكي يمسكها اللاعب بيده بشكل صحيح بدون أن يتجمّد في مكانه؟',
      options: [
        'أن يكون اسمها `"Handle"` (بحرف `H` كبير) وأن تكون `Anchored = false`',
        'أن يكون اسمها `"Part"` وأن تكون `Anchored = true`',
        'أن تكون شفافة بالكامل (`Transparency = 1`)',
        'أن تكون داخل `StarterGui`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! يجب أن يكون اسمها `"Handle"` بالضبط و `Anchored = false` حتى تتحرك مع يد اللاعب.',
      wrongHint: 'تذكّر الشرطين اللذين شدّد عليهما الشارح في الدقيقة 7:25!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين وضع أداة داخل `StarterPack` مقابل وضعها داخل `player.StarterGear`؟',
      options: [
        '`StarterPack` يعطي الأداة لجميع اللاعبين، أما `player.StarterGear` فيعطيها لذلك اللاعب المحدد فقط عند كل `Respawn`',
        'كلاهما متطابقان تماماً',
        '`StarterGear` يحذف الأداة عند الموت',
        '`StarterPack` يعمل على العميل فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `StarterGear` مخصّص لإعطاء أدوات دائمة للاعبين محددين (مثل أسلحة المتجر أو الفرق).',
      wrongHint: 'تذكّر قسم `StarterGear` في الدقيقة 17:15!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص وأحداث الـ Tool',
      prompt: 'طابق كل خاصية أو حدث من الفيديو الثالث بدوره الصحيح:',
      items: [
        { label: 'tool.Activated', answer: 'يعمل لحظة الضغط على زر الاستخدام أثناء حمل الأداة' },
        { label: 'tool.Deactivated', answer: 'يعمل لحظة إفلات زر الاستخدام' },
        { label: 'CanBeDropped = false', answer: 'منع اللاعب من رمي الأداة بمفتاح Backspace' },
        { label: 'RequiresHandle = false', answer: 'السماح بتشغيل الأداة بدون وجود قطعة Handle' }
      ],
      choices: [
        'يعمل لحظة الضغط على زر الاستخدام أثناء حمل الأداة',
        'يعمل لحظة إفلات زر الاستخدام',
        'منع اللاعب من رمي الأداة بمفتاح Backspace',
        'السماح بتشغيل الأداة بدون وجود قطعة Handle'
      ],
      explanation: 'رائع! أتقنت خصائص وأحداث الأدوات (`Tools`) بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Tool + Handle + Events)',
      prompt: `طبّق ما تعلمته في الفيديو الثالث:
- أنشئ \`Tool\` باسم \`"MagicSword"\` داخل \`game.StarterPack\` بـ \`CanBeDropped = false\` و \`ToolTip = "Press to swing"\`.
- أضف بداخله قطعة \`Part\` باسم \`"Handle"\` و \`Anchored = false\`.
- اربط \`tool.Activated\` ليكبّر الأداة بـ \`tool:ScaleTo(2)\`، واربط \`tool.Deactivated\` ليعيدها بـ \`tool:ScaleTo(1)\`.`,
      starterCode: `-- أنشئ MagicSword في StarterPack مع Handle واربط Activated و Deactivated\n`,
      hint: 'local tool = Instance.new("Tool") tool.Name = "MagicSword" tool.CanBeDropped = false tool.ToolTip = "Press to swing" tool.Parent = game.StarterPack ثم Handle و Activated/Deactivated.',
      validate: (res) => {
        const t = res.services.StarterPack.FindFirstChild('MagicSword');
        const h = t && t.FindFirstChild('Handle');
        let s1 = false, s2 = false;
        if (t && t.Activated && t.Deactivated) {
          t.Activated._fire(); s1 = t.Scale === 2;
          t.Deactivated._fire(); s2 = t.Scale === 1;
        }
        const propsOk = Boolean(t && t.ClassName === 'Tool' && t.CanBeDropped === false && t.ToolTip === 'Press to swing');
        const handleOk = Boolean(h && h.ClassName === 'Part' && h.Anchored === false);
        const missing = [];
        if (!propsOk) missing.push('إنشاء `MagicSword` في `StarterPack` (`CanBeDropped = false`, `ToolTip = "Press to swing"`)');
        if (!handleOk) missing.push('إضافة `Handle` (`Anchored = false`) داخل `MagicSword`');
        if (!s1 || !s2) missing.push('ربط `Activated` (`ScaleTo(2)`) و `Deactivated` (`ScaleTo(1)`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت وبرمجت أداة `MagicSword` بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
