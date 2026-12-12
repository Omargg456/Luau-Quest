'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-14'] = {
  id: 'lesson-14',
  number: 14,
  title: 'FindFirstChild & WaitForChild — البحث الآمن وبناء Kill Brick',
  videoUrl: 'https://www.youtube.com/watch?v=4cxqWRmtqyY',
  summary: 'في هذه الحلقة نتقن دالتين أساسيتين للبحث عن الكائنات داخل الهيكل الهرمي لروبلوكس بأمان: **`:FindFirstChild()`** للبحث دون التسبب بأخطاء عند عدم وجود العنصر، و **`:WaitForChild()`** للانتظار حتى يُحمَّل العنصر في اللعبة. كما نفرّق بين `Model` و `Folder`، نستخدم **`script.Parent`**، ونبني أول مشروع لعبة حقيقي: **طوبة القتل (`Kill Brick`)** باستخدام `Humanoid.Health = 0`!',
  sections: [
    {
      heading: '1. هيكل الأب والابن (`Parent / Child`)، والفرق بين `Model` و `Folder`، و `script.Parent` (00:00 – 05:20)',
      body: `في نافذة \`Explorer\` كل كائن يرتبط بعلاقة **أب (\`Parent\`)** و**ابن (\`Child\`)**: فمثلاً \`Baseplate\` ابن لـ \`Workspace\` وأب لـ \`Texture\`.
لتنظيم القطع في لعبتك لديك حاويتان أساسيتان:
- **\`Model\`:** يجمع عدة قطع معاً لتتصرف كأنها **مجسّم واحد متكامل** (عند تحديد أي قطعة بداخله يُحدّد الـ \`Model\` كله ويتحرك معاً).
- **\`Folder\`:** حاوية عامة لتنظيم القطع والسكريبتات والأصول، لكنها تسمح لك بتحديد وتحريك كل قطعة بداخلها **بشكل فردي**.
- **اختصار مفيد:** \`Ctrl + D\` لتكرار (Duplicate) أي \`Part\` بسرعة.
- **سحر \`script.Parent\`:** إذا وضعت الـ \`Script\` **داخل** الـ \`Model\` أو الـ \`Part\` مباشرة، فلا داعي لكتابة \`game.Workspace.Model\` — يكفي كتابة \`local model = script.Parent\` للوصول للأب مباشرة!`,
      code: `-- بدلاً من كتابة المسار الكامل game.Workspace.Model:
-- عندما يكون السكريبت داخل الـ Model نكتب ببساطة:
local model = script.Parent`,
      techTip: `استخدام \`script.Parent\` يجعل كودك **محمولاً (Portable)**؛ لو نقلت الـ \`Model\` إلى مجلد آخر أو غيّرت اسمه، سيبقى السكريبت يعمل دون أي تعديل!`,
      gameUse: `في ألعاب الأوبي تضع سكريبت \`KillBrick\` داخل كل طوبة حمراء باستخدام \`script.Parent\` ثم تكررها بـ \`Ctrl + D\` عشرات المرات فتعمل كلها تلقائياً.`
    },
    {
      heading: '2. البحث الآمن باستخدام `:FindFirstChild("Name")` (05:21 – 08:18)',
      body: `لو كتبت \`model.Part1\` ولم تكن \`Part1\` موجودة (مثلاً حُذفت أثناء اللعب)، فسيتوقف السكريبت فوراً بخطأ أحمر!
أما دالة **\`:FindFirstChild("Name")\`** فتبحث داخل الأب عن ابن بهذا الاسم:
- إذا وجدته تُرجع الكائن نفسه.
- إذا **لم تجده** تُرجع \`nil\` **بدون أي خطأ**!
- لذلك ندمجها دائماً مع شرط \`if part1 then\` لتنفيذ الكود فقط إذا كان العنصر موجوداً فعلاً، وإلا يتخطاه السكريبت بأمان.`,
      code: `local model = script.Parent
local part1 = model:FindFirstChild("Part1")

-- فحص آمن: لا يعمل الكود إلا إذا كانت Part1 موجودة فعلاً
if part1 then
  part1.BrickColor = BrickColor.new("Cocoa")
end`,
      warningTip: `لا تنسَ النقطتين الرأسيتين \`:\` في \`:FindFirstChild("Part1")\`، وأن اسم العنصر يُكتب كـ \`String\` داخل علامتي تنصيص.`,
      gameUse: `تُستخدم \`:FindFirstChild()\` في كل مكان للتحقق الآمن: هل يمتلك اللاعب أداة معينة في حقيبته؟ هل الجسم اللامس يحتوي على \`Humanoid\`؟`
    },
    {
      heading: '3. انتظار تحميل الكائنات باستخدام `:WaitForChild("Name")` (08:20 – 11:00)',
      body: `ماذا لو كان العنصر **غير موجود في اللحظة الأولى** عند تشغيل السكريبت، لكنه سيُضاف لاحقاً (أو لم ينتهِ تحميله بعد)؟
هنا نستخدم **\`:WaitForChild("Name")\`**:
- تُوقف السكريبت مؤقتاً وتنتظر حتى يظهر العنصر داخل الأب.
- بمجرد إضافته (كما جرّبنا في الفيديو عبر \`Test -> Run\` ثم \`Paste Into\`)، يلتقطه السكريبت ويكمل التنفيذ فوراً!
- **تحذير \`Infinite yield possible\`:** إذا انتظرت الدالة طويلاً ولم يظهر العنصر، يظهر تحذير أصفر في \`Output\` ينبّهك أن العنصر قد لا يأتي أبداً (ربما بسبب خطأ إملائي في الاسم).`,
      code: `local model = script.Parent

-- ينتظر السكريبت هنا حتى تظهر Part2 داخل model ثم يكمل:
local part2 = model:WaitForChild("Part2")
print("Part2 has been detected!")`,
      techTip: `يمكنك تمرير **مهلة زمنية اختيارية (Timeout)** كباراميتر ثانٍ، مثل \`model:WaitForChild("Part2", 5)\` لينتظر 5 ثوانٍ فقط ثم يرجع \`nil\` إذا لم يجدها.`,
      gameUse: `تُستخدم \`:WaitForChild()\` بكثرة في \`LocalScripts\` لانتظار تحميل واجهات \`PlayerGui\` أو عناصر \`ReplicatedStorage\` عند دخول اللاعب.`
    },
    {
      heading: '4. مشروع عملي: بناء طوبة القتل (`Kill Brick`) و `Humanoid` (11:06 – 15:37)',
      body: `نجمع الآن بين درس الأحداث (\`.Touched\`) ودرس اليوم (\`script.Parent\` و \`:FindFirstChild()\`) لبناء **\`KillBrick\`** حقيقية كما في ألعاب الأوبي:
- نضيف \`Part\` باللون الأحمر باسم \`KillBrick\` ونضع بداخلها \`Script\`.
- نربط حدث \`killBrick.Touched:Connect(function(otherPart) ... end)\`.
- عندما تلمس قدم اللاعب (\`otherPart\`) الطوبة، يكون أبوها (\`otherPart.Parent\`) هو **شخصية اللاعب (\`Character\`)**.
- نبحث داخل الشخصية عن كائن **\`Humanoid\`** باستخدام \`otherPart.Parent:FindFirstChild("Humanoid")\` — لأن وجود \`Humanoid\` يثبت أن اللامس هو **لاعب/شخصية** وليس مجرد قطعة عادية في العالم!
- إذا وُجد \`Humanoid\`، نضبط \`humanoid.Health = 0\` فيموت اللاعب ويعود لنقطة البداية (\`SpawnLocation\`).`,
      code: `local killBrick = script.Parent

killBrick.Touched:Connect(function(otherPart)
  -- otherPart هي القدم أو اليد؛ وأبوها هو شخصية اللاعب (Character)
  local humanoid = otherPart.Parent:FindFirstChild("Humanoid")

  if humanoid then
    humanoid.Health = 0 -- يصفر صحة اللاعب فوراً!
  end
end)`,
      gameUse: `هذا الكود البسيط هو أساس كل عوائق الليزر والحمم (Lava) في ألعاب الأوبي، ويمكنك تعديله ليكون \`humanoid.Health = humanoid.Health - 20\` لصنع فخ يسبب ضرراً جزئياً فقط!`
    }
  ],
  unlocks: [
    {
      id: 'tool-script-parent',
      name: 'script.Parent',
      category: 'Properties',
      desc: 'مرجع مباشر للأب الذي يحتوي السكريبت الحالي، يغنيك عن كتابة المسار الطويل من `game.Workspace`.',
      example: 'local killBrick = script.Parent'
    },
    {
      id: 'tool-find-first-child',
      name: ':FindFirstChild("Name")',
      category: 'Functions',
      desc: 'يبحث عن ابن بالاسم داخل كائن ويرجعه إن وُجد، أو يرجع `nil` بأمان بدون إظهار خطأ.',
      example: 'local hum = hit.Parent:FindFirstChild("Humanoid")\nif hum then hum.Health = 0 end'
    },
    {
      id: 'tool-wait-for-child',
      name: ':WaitForChild("Name")',
      category: 'Functions',
      desc: 'يُوقف السكريبت مؤقتاً وينتظر حتى يُحمَّل أو يُضاف الابن المطلوب قبل إكمال الكود.',
      example: 'local door = workspace:WaitForChild("Door")'
    },
    {
      id: 'tool-model-vs-folder',
      name: 'Model vs Folder',
      category: 'Studio UI',
      desc: '`Model` يجمع القطع كجسم واحد متكامل، بينما `Folder` ينظم الأصول مع إبقاء تحديد القطع فردياً.',
      example: '-- Ctrl + D لتكرار Part بسرعة داخل Model أو Folder'
    },
    {
      id: 'tool-humanoid-health',
      name: 'Humanoid.Health',
      category: 'Properties',
      desc: 'الكائن `Humanoid` داخل شخصية اللاعب يتحكم بصحته (`Health = 0` تقتل اللاعب وتعيد إحياءه).',
      example: 'humanoid.Health = 0'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `model.Part1` و `model:FindFirstChild("Part1")` إذا كانت `Part1` **غير موجودة**؟',
      options: [
        'كلاهما يوقف السكريبت بخطأ أحمر',
        '`model.Part1` يرمي خطأ ويوقف السكريبت، بينما `:FindFirstChild("Part1")` يرجع `nil` بأمان دون خطأ',
        '`:FindFirstChild("Part1")` ينشئ `Part1` جديدة تلقائياً',
        '`model.Part1` ينتظر للأبد حتى تظهر القطعة'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `:FindFirstChild()` مصمّمة للبحث الآمن، فترجع `nil` عند عدم وجود العنصر لتتعامل معها بـ `if` بدون أخطاء.',
      wrongHint: 'تذكّر لماذا حذف الشارح `Part1` في الفيديو واختبر `:FindFirstChild()` مع `if part1 then`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في مشروع `KillBrick`، لماذا نكتب `otherPart.Parent:FindFirstChild("Humanoid")` وليس `otherPart:FindFirstChild("Humanoid")`؟',
      options: [
        'لأن `otherPart` هي جزء من الجسم (مثل القدم أو اليد)، أما `Humanoid` فيوجد داخل الأب (`Character`)',
        'لأن `Humanoid` موجود داخل `Baseplate`',
        'لأن `:FindFirstChild()` لا تعمل إلا بعد كلمة `.Parent` دائماً',
        'لأن `otherPart` هي السكريبت نفسه'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! الجزء الذي يلمس الطوبة هو القدم أو اليد (`otherPart`)، وأبوها هو مجسم الشخصية (`Character`) الذي يحتوي على `Humanoid`.',
      wrongHint: 'تذكّر هيكل شخصية اللاعب في `Explorer`: أين يقع `Humanoid` مقارنة بـ `RightFoot`؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد البحث بأمان عن \`"Part"\` داخل \`game.Workspace\` باستخدام \`:FindFirstChild()\`, لكنه استخدم نقطة \`.\` بدل نقطتين \`:\` ونسي علامات التنصيص!
صلّح الكود ليطبع \`"Found!"\`:`,
      starterCode: `local p = game.Workspace.FindFirstChild(Part)
if p then
  print("Found!")
end`,
      hint: 'استبدل `.FindFirstChild(Part)` بـ `:FindFirstChild("Part")` (نقطتان رأسيتان `:` + علامتا تنصيص حول `"Part"`).',
      validate: (res, code) => {
        const usedMethod = /:FindFirstChild\s*\(\s*["']Part["']\s*\)/.test(code);
        const okOut = res.outputs.some(s => String(s).toLowerCase().includes('found'));
        if (usedMethod && okOut) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! استخدمت `:FindFirstChild("Part")` بشكل صحيح وطبعت `"Found!"`.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من كتابة `game.Workspace:FindFirstChild("Part")` وطباعة `"Found!"`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق الأدوات بوظائفها',
      prompt: 'طابق كل أداة من الفيديو الرابع عشر بدورها الصحيح:',
      items: [
        { label: 'script.Parent', answer: 'الوصول مباشرة للأب الذي يحتوي السكريبت' },
        { label: ':FindFirstChild("X")', answer: 'البحث الآمن عن ابن (يرجع nil إن لم يوجد)' },
        { label: ':WaitForChild("X")', answer: 'الانتظار حتى يُحمَّل أو يُضاف الابن للعبة' },
        { label: 'humanoid.Health = 0', answer: 'قتل شخصية اللاعب وإعادتها لنقطة البداية' }
      ],
      choices: [
        'الوصول مباشرة للأب الذي يحتوي السكريبت',
        'البحث الآمن عن ابن (يرجع nil إن لم يوجد)',
        'الانتظار حتى يُحمَّل أو يُضاف الابن للعبة',
        'قتل شخصية اللاعب وإعادتها لنقطة البداية'
      ],
      explanation: 'رائع! أصبحت تتقن البحث الآمن والانتظار وبناء `KillBrick`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Kill Brick)',
      prompt: `طبّق مشروع الفيديو الرابع عشر:
- ابحث عن \`"Part"\` داخل \`game.Workspace\` باستخدام \`:FindFirstChild("Part")\`.
- اربط حدث \`.Touched:Connect(function(otherPart) ... end)\` عليها.
- داخل الحدث، ابحث عن \`"Humanoid"\` عبر \`otherPart.Parent:FindFirstChild("Humanoid")\`، وإذا وُجد اضبط \`humanoid.Health = 0\`.`,
      starterCode: `-- ابحث عن Part بـ FindFirstChild وابنِ منطق KillBrick هنا\n`,
      hint: 'local killBrick = game.Workspace:FindFirstChild("Part") ثم killBrick.Touched:Connect(function(otherPart) local hum = otherPart.Parent:FindFirstChild("Humanoid") if hum then hum.Health = 0 end end)',
      validate: (res, code) => {
        const hasFFC = /:FindFirstChild\s*\(\s*["']Part["']\s*\)/.test(code);
        const hasTouched = /\.Touched\s*:\s*Connect\s*\(/.test(code);
        const hasHum = /:FindFirstChild\s*\(\s*["']Humanoid["']\s*\)/.test(code);
        const hasHealth = /\.Health\s*=\s*0/.test(code);
        const missing = [];
        if (!hasFFC) missing.push('استخدام `:FindFirstChild("Part")`');
        if (!hasTouched) missing.push('ربط حدث `.Touched:Connect(...)`');
        if (!hasHum) missing.push('البحث عن `:FindFirstChild("Humanoid")`');
        if (!hasHealth) missing.push('تعيين `.Health = 0`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت كود `KillBrick` احترافي بالكامل باستخدام `:FindFirstChild()` و `.Touched` **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
