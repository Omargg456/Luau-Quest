'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-10'] = {
  id: 'adv-10',
  number: 10,
  title: 'CollectionService — الوسوم وإدارة مجموعات الكائنات (Tags / GetTagged)',
  videoUrl: 'https://www.youtube.com/watch?v=POsw3BZH-bc',
  summary: 'في الحلقة العاشرة من مسار المحترفين نتعلّم **`CollectionService`** — الأداة التي تنقذك من تكرار نفس السكريبت عشرات المرات داخل قطع الأوبي (`Kill Bricks`) أو العملات! نتعلّم إنشاء الوسوم (`Tags`) عبر **`Tag Editor`**، جلب كل الكائنات التي تحمل وسماً محدداً بـ **`GetTagged()`** وتشغيلها من **سكريبت واحد فقط**، والفرق بين الدوال الثلاث المتشابهة (**`GetTagged`, `GetTags`, `GetAllTags`**)، وإضافة/إزالة وفحص الوسوم برمجياً أثناء اللعب عبر **`AddTag`, `RemoveTag`, `HasTag`**، والتقاط الإضافة والحذف حياً عبر **`GetInstanceAddedSignal`** و **`GetInstanceRemovedSignal`**!',
  sections: [
    {
      heading: '1. مشكلة تكرار السكريبتات + `Tag Editor` و `GetTagged()` (00:00 – 09:05)',
      body: `إذا كان لديك 6 (أو 100!) قطعة \`KillBrick\` في لعبتك ووضعت سكريبتاً منفصلاً داخل كل قطعة، فسيصبح تعديل الكود كابوساً وسيضعف أداء اللعبة.
- **الحل — \`CollectionService\`:**
  1. نفتح **\`Tag Editor\`** من تبويب \`View\` وننشئ وسماً (\`Tag\`) جديداً باسم \`"KillBricks"\`.
  2. نحدد جميع قطع القتل ونطبّق عليها الوسم \`"KillBricks"\` (يظهر أيضاً في نافذة \`Properties > Tags\`).
  3. في **سكريبت واحد فقط** داخل \`ServerScriptService\`، نجلب الخدمة بـ \`game:GetService("CollectionService")\` ثم نجلب جدول كل القطع الموسومة بـ **\`:GetTagged("KillBricks")\`** (مع الانتباه لحساسية الأحرف الكبيرة/الصغيرة!) ونمر عليها بحلقة \`for\` واحدة!`,
      code: `local CollectionService = game:GetService("CollectionService")
local killBricks = CollectionService:GetTagged("KillBricks")

for _, killBrick in pairs(killBricks) do
  killBrick.Touched:Connect(function(hit)
    local hum = hit.Parent and hit.Parent:FindFirstChild("Humanoid")
    if hum then
      hum.Health = 0
    end
  end)
end`,
      gameUse: `بدلاً من 100 سكريبت لـ 100 قطعة قتل أو 200 عملة، سكريبت واحد فقط مع \`CollectionService:GetTagged()\` يديرها جميعاً بأعلى أداء وأسهل صيانة!`
    },
    {
      heading: '2. الفرق بين `GetTagged()` و `GetTags()` و `GetAllTags()` (09:06 – 13:24)',
      body: `ثلاث دوال متشابهة في الاسم قد تربك المبرمجين، إليك الفرق الدقيق بينها:
- **\`CollectionService:GetTagged("KillBricks")\`:** تُرجع جدولاً بجميع **الكائنات (\`Instances\`)** التي تحمل هذا الوسم المحدد (الأكثر استخداماً!).
- **\`CollectionService:GetTags(part)\`:** تُرجع جدولاً بجميع **الوسوم (\`Tags\`)** الموجودة على كائن واحد محدد (مثلاً لو كان على \`Part1\` وسمان \`"KillBricks"\` و \`"NewTag"\`).
- **\`CollectionService:GetAllTags()\`:** تُرجع جدولاً بجميع **الوسوم** المُعرَّفة في اللعبة بأكملها (بدون تمرير أي معاملات).`,
      code: `-- 1. كل الكائنات التي تحمل وسم "KillBricks":
local bricks = CollectionService:GetTagged("KillBricks")

-- 2. كل الوسوم الموجودة على قطعة واحدة محددة:
local partTags = CollectionService:GetTags(workspace.Part1)

-- 3. كل الوسوم الموجودة في اللعبة بالكامل:
local allTags = CollectionService:GetAllTags()`,
      techTip: `احفظها هكذا: \`GetTagged(tag)\` ← تُرجع **كائنات**، بينما \`GetTags(inst)\` و \`GetAllTags()\` ← تُرجع **أسماء وسوم (Strings)**.`
    },
    {
      heading: '3. `AddTag`, `RemoveTag`, `HasTag` وأحداث `Added` / `Removed` (13:25 – 23:19)',
      body: `يمكنك إدارة الوسوم ديناميكياً أثناء تشغيل اللعبة:
- **\`:AddTag(instance, "TagName")\`:** إضافة وسم لكائن أثناء اللعب.
- **\`:RemoveTag(instance, "TagName")\`:** إزالة وسم من كائن أثناء اللعب.
- **\`:HasTag(instance, "TagName")\`:** فحص هل يحمل الكائن هذا الوسم (\`true\` أو \`false\`).
- **أحداث الإضافة والحذف الحية:**
  - **\`:GetInstanceAddedSignal("KillBricks"):Connect(function(inst) ... end)\`:** يعمل تلقائياً في أي لحظة يُضاف فيها الوسم لكائن جديد (أو يظهر كائن جديد عبر \`StreamingEnabled\`).
  - **\`:GetInstanceRemovedSignal("KillBricks"):Connect(function(inst) ... end)\`:** يعمل لحظة إزالة الوسم من كائن (أو اختفائه خارج مدى الرؤية في \`Instance Streaming\`) لإيقاف تشغيله وتوفير الأداء!`,
      code: `CollectionService:AddTag(newPart, "KillBricks")

if CollectionService:HasTag(newPart, "KillBricks") then
  print("Part is now a KillBrick!")
end

CollectionService:GetInstanceAddedSignal("KillBricks"):Connect(function(inst)
  print("Added to KillBricks:", inst.Name)
end)

CollectionService:RemoveTag(newPart, "KillBricks")`,
      gameUse: `دمج \`CollectionService\` مع \`Instance Streaming\` و OOP يسمح لك بإيقاف حركة العوائق البعيدة عن اللاعب تلقائياً وإعادة تشغيلها عند اقترابه!`
    }
  ],
  unlocks: [
    {
      id: 'tool-collection-gettagged',
      name: 'CollectionService:GetTagged(tag)',
      category: 'Services',
      desc: 'جلب جدول بجميع الكائنات التي تحمل وسماً محدداً لإدارتها من سكريبت واحد بدل تكرار السكريبتات.',
      example: 'local CS = game:GetService("CollectionService")\nfor _, p in pairs(CS:GetTagged("KillBricks")) do end'
    },
    {
      id: 'tool-collection-crud',
      name: 'CollectionService (:AddTag / :RemoveTag / :HasTag)',
      category: 'Services',
      desc: 'إضافة وإزالة وفحص الوسوم على الكائنات برمجياً أثناء تشغيل اللعبة.',
      example: 'CS:AddTag(part, "Lava")\nif CS:HasTag(part, "Lava") then end'
    },
    {
      id: 'tool-collection-signals',
      name: 'GetInstanceAddedSignal / GetInstanceRemovedSignal',
      category: 'Events',
      desc: 'التقاط لحظة إضافة أو إزالة وسم من أي كائن حياً أثناء اللعب (مثالي مع StreamingEnabled).',
      example: 'CS:GetInstanceAddedSignal("Lava"):Connect(function(p) end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الفائدة الأساسية من استخدام `CollectionService` بدلاً من وضع سكريبت منفصل داخل كل قطعة `KillBrick`؟',
      options: [
        'إدارة جميع القطع من **سكريبت واحد فقط** مما يحسّن الأداء (`Optimization`) ويسهّل التعديل والصيانة',
        'تغيير لون القطع تلقائياً إلى الأحمر',
        'منع اللاعبين من القفز',
        'حذف `ServerScriptService`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! سكريبت واحد مع `CollectionService:GetTagged()` يدير عشرات أو مئات القطع بكفاءة عالية وسهولة تعديل.',
      wrongHint: 'تذكّر مقدمة الفيديو ومثال الـ 6 قطع `KillBricks` في الدقيقة 1:42!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `CollectionService:GetTagged("KillBricks")` و `CollectionService:GetTags(part)`؟',
      options: [
        '`GetTagged` تُرجع جدولاً بـ **الكائنات** التي تحمل الوسم، بينما `GetTags` تُرجع جدولاً بـ **أسماء الوسوم** الموجودة على كائن واحد',
        'كلاهما يُرجعان نفس النتيجة تماماً',
        '`GetTags` تحذف الوسوم من القطعة',
        '`GetTagged` تُرجع أسماء اللاعبين فقط'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `GetTagged(tag)` تُرجع الكائنات (`Instances`)، بينما `GetTags(instance)` تُرجع أسماء الوسوم (`Strings`) على ذلك الكائن.',
      wrongHint: 'تذكّر المقارنة بين الدوال الثلاث في الدقيقة 9:12!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أضفت وسماً لقطعة عبر `CollectionService:AddTag(part, "Lava")`. أي دالة تستخدمها داخل جملة `if` للتحقق من وجود هذا الوسم على القطعة؟',
      options: [
        '`CollectionService:GetAllTags(part)`',
        '`CollectionService:HasTag(part, "Lava")`',
        '`CollectionService:RemoveTag(part, "Lava")`',
        '`part:FindFirstChild("Lava")`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `CollectionService:HasTag(instance, tag)` تُرجع `true` إذا كان الكائن يحمل الوسم و `false` خلاف ذلك.',
      wrongHint: 'اسم الدالة يبدأ بكلمة `Has...`!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال CollectionService',
      prompt: 'طابق كل دالة من الفيديو العاشر بوظيفتها الصحيحة:',
      items: [
        { label: 'CS:GetTagged("Coins")', answer: 'جلب جدول بجميع الكائنات التي تحمل وسم Coins' },
        { label: 'CS:AddTag(part, "Coins")', answer: 'إضافة وسم Coins إلى القطعة برمجياً أثناء اللعب' },
        { label: 'CS:HasTag(part, "Coins")', answer: 'التحقق (true/false) هل تحمل القطعة وسم Coins' },
        { label: 'CS:GetInstanceAddedSignal("Coins")', answer: 'حدث يعمل تلقائياً عند إضافة وسم Coins لكائن جديد' }
      ],
      choices: [
        'جلب جدول بجميع الكائنات التي تحمل وسم Coins',
        'إضافة وسم Coins إلى القطعة برمجياً أثناء اللعب',
        'التحقق (true/false) هل تحمل القطعة وسم Coins',
        'حدث يعمل تلقائياً عند إضافة وسم Coins لكائن جديد'
      ],
      explanation: 'رائع! أتقنت خدمة `CollectionService` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (CollectionService)',
      prompt: `طبّق ما تعلمته في الفيديو العاشر:
- اجلب خدمة \`CollectionService\` عبر \`game:GetService("CollectionService")\`.
- أضف وسم \`"KillBricks"\` إلى \`game.Workspace.Part\` عبر \`:AddTag()\`.
- تحقق بـ \`:HasTag(game.Workspace.Part, "KillBricks")\` واطبع \`"Tagged!"\`.
- مرّ على \`CollectionService:GetTagged("KillBricks")\` بحلقة \`for\` وغيّر \`BrickColor\` لكل قطعة إلى \`BrickColor.new("Really red")\`.`,
      starterCode: `local CS = game:GetService("CollectionService")
local part = game.Workspace.Part

-- أضف الوسم "KillBricks" لـ part وتحقق بـ HasTag ثم لوّن كل GetTagged("KillBricks") بـ Really red
`,
      hint: 'CS:AddTag(part, "KillBricks") if CS:HasTag(part, "KillBricks") then print("Tagged!") end for _, p in pairs(CS:GetTagged("KillBricks")) do p.BrickColor = BrickColor.new("Really red") end',
      validate: (res) => {
        const p = res.workspace.Part;
        const hasTag = res.services.CollectionService.HasTag(p, 'KillBricks');
        const colOk = Boolean(p && p.BrickColor === 'Really red');
        const outOk = res.outputs.some(s => String(s).includes('Tagged!'));
        const missing = [];
        if (!hasTag) missing.push('إضافة وسم `"KillBricks"` إلى `Part` عبر `AddTag`');
        if (!outOk) missing.push('طباعة `"Tagged!"` بعد التحقق بـ `HasTag`');
        if (!colOk) missing.push('تغيير `BrickColor` إلى `Really red` عبر حلقة على `GetTagged("KillBricks")`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت `CollectionService` (`AddTag` / `HasTag` / `GetTagged`) بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
