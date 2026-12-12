'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-16'] = {
  id: 'lesson-16',
  number: 16,
  title: 'Playerstats — لوحة النقاط (Instance.new & leaderstats)',
  videoUrl: 'https://www.youtube.com/watch?v=FPo3UNTfk-w',
  summary: 'في هذه الحلقة نبني واحدة من أشهر ميزات ألعاب روبلوكس: **لوحة النقاط وإحصائيات اللاعبين (`leaderstats`)** التي تظهر أعلى يمين الشاشة! نتعلم أولاً إنشاء الكائنات برمجياً أثناء اللعب عبر **`Instance.new()`**، ثم نستخدم كائنات القيم (`IntValue`, `NumberValue`, `StringValue`, `BoolValue`)، ونفرّق بين كائن اللاعب (`Players`) وشخصيته (`Workspace`)، ثم نربط كل ذلك مع `PlayerAdded` وحلقة زيادة العملات عبر `.Value`.',
  sections: [
    {
      heading: '1. إنشاء الكائنات برمجياً أثناء اللعب باستخدام `Instance.new()` (00:00 – 04:22)',
      body: `كل عنصر داخل لعبتك في \`Explorer\` (سواء \`Part\` أو \`Script\` أو \`Model\` أو \`Folder\`) يُسمّى **كائناً (\`Instance\`)**.
بدل إضافته يدوياً بعلامة \`+\` قبل التشغيل، يمكنك إنشاؤه **أثناء تشغيل اللعبة** عبر دالة **\`Instance.new("ClassName")\`**:
- نمرّر نوع الكائن كـ \`String\` بين القوسين، مثل \`Instance.new("Part")\`.
- **خطوة أساسية:** الكائن الجديد لا يظهر في اللعبة إلا بعد تحديد **أبيه (\`Parent\`)**، مثل \`newPart.Parent = game.Workspace\`.
- يُفضّل ضبط خصائص الكائن (مثل \`Name\` أو \`Color\`) **قبل** تعيين \`Parent\`.`,
      code: `-- إنشاء Part جديد برمجياً أثناء تشغيل اللعبة:
local newPart = Instance.new("Part")
newPart.Name = "NewInstancePart"
newPart.Parent = game.Workspace`,
      gameUse: `\`Instance.new()\` هي الأداة التي تبني بها طلقات الرصاص، العملات التي تظهر في الخريطة، مجلدات الإحصائيات، وتأثيرات الانفجار أثناء اللعب.`
    },
    {
      heading: '2. كائنات القيم (`Value Objects`) والفرق بين `Players` و `Workspace` (04:23 – 06:58)',
      body: `يمكن تحويل أنواع البيانات التي تعلمناها في الدرس #3 إلى **كائنات (\`Instances\`)** داخل \`Explorer\` تحتوي على خاصية \`.Value\`:
- **\`IntValue\`:** لتخزين **أرقام صحيحة فقط** (مثل العملات، القتلات، المستوى).
- **\`NumberValue\`:** للأرقام الصحيحة والعشرية.
- **\`StringValue\`:** للنصوص (مثل الرتبة أو اسم الفريق).
- **\`BoolValue\`:** للقيم المنطقية (\`true\` / \`false\`).

**فرق مهم جداً قبل بناء لوحة النقاط:**
- مجلد **\`game.Players\`** يحتوي على **كائن اللاعب (\`Player\`)** (وبداخله \`Backpack\` و \`PlayerGui\` و \`PlayerScripts\`) — ==وهنا نضع مجلد \`leaderstats\`==.
- بينما مجلد **\`game.Workspace\`** يحتوي على **شخصية اللاعب ثلاثية الأبعاد (\`Character\`)**.`,
      techTip: `عند إنشاء أي \`IntValue\` أو \`StringValue\`، القيمة المخزّنة بداخله توجد دائماً في خاصية **\`.Value\`** (بحرف \`V\` كبير).`,
      gameUse: `وضع الإحصائيات داخل كائن \`Player\` في \`game.Players\` يحافظ عليها حتى لو ماتت شخصية اللاعب (\`Character\`) وأعيد إحياؤها في \`Workspace\`.`
    },
    {
      heading: '3. بناء نظام `leaderstats` وزيادة العملات تلقائياً (07:00 – 12:21)',
      body: `لإظهار إحصائيات كل لاعب أعلى يمين الشاشة تلقائياً، نربط حدث \`game.Players.PlayerAdded\` وننفّذ 3 خطوات دقيقة:
- ننشئ مجلداً بـ \`Instance.new("Folder")\` ونسمّيه **\`"leaderstats"\` بأحرف صغيرة بالكامل** (أي حرف كبير مثل \`Leaderstats\` يمنع روبلوكس من التعرّف عليه!) ثم نضعه داخل \`player\`.
- ننشئ \`Instance.new("IntValue")\` ونسمّيه \`"Coins"\`، نضبط \`coins.Value = 0\`، ونضعه داخل \`leaderstats\`.
- **تحديث القيمة داخل حلقة:** نستخدم \`coins.Value = coins.Value + 1\` داخل \`while true do\` مع \`task.wait(1)\`.`,
      code: `game.Players.PlayerAdded:Connect(function(player)
  -- 1. إنشاء مجلد leaderstats (بأحرف صغيرة بالكامل!)
  local leaderstats = Instance.new("Folder")
  leaderstats.Name = "leaderstats"
  leaderstats.Parent = player

  -- 2. إنشاء قيمة العملات Coins داخل leaderstats
  local coins = Instance.new("IntValue")
  coins.Name = "Coins"
  coins.Value = 0
  coins.Parent = leaderstats

  -- 3. زيادة العملات بمقدار 1 كل ثانية
  while true do
    task.wait(1)
    coins.Value = coins.Value + 1
  end
end)`,
      warningTip: `احذر من خطأين شهيرين جداً:
- كتابة \`leaderstats.Name = "Leaderstats"\` بحرف \`L\` كبير لن يُظهر لوحة النقاط أبداً! يجب أن تكون \`"leaderstats"\` كلها صغيرة.
- كتابة \`coins = coins + 1\` بدون \`.Value\` تسبب خطأ \`attempt to perform arithmetic (add) on Instance and number\`. اكتب دائماً \`coins.Value = coins.Value + 1\`.`,
      gameUse: `تحدي نهاية الفيديو (\`Learning Objective\`): أضف إحصائيات أخرى داخل \`leaderstats\` مثل \`StringValue\` للرتبة (\`"Rank"\`) أو \`NumberValue\` للنقاط!`
    }
  ],
  unlocks: [
    {
      id: 'tool-instance-new',
      name: 'Instance.new("ClassName")',
      category: 'Functions',
      desc: 'إنشاء أي كائن روبلوكس جديد (`Part`, `Folder`, `IntValue`...) برمجياً أثناء تشغيل اللعبة.',
      example: 'local p = Instance.new("Part")\np.Parent = game.Workspace'
    },
    {
      id: 'tool-leaderstats',
      name: 'leaderstats Folder',
      category: 'Patterns',
      desc: 'مجلد داخل كائن `Player` يجب أن يُسمّى `"leaderstats"` بأحرف صغيرة لتعرض روبلوكس محتوياته في لوحة النقاط.',
      example: 'local ls = Instance.new("Folder")\nls.Name = "leaderstats"\nls.Parent = player'
    },
    {
      id: 'tool-value-objects',
      name: 'IntValue / NumberValue / StringValue / BoolValue',
      category: 'Data Types',
      desc: 'كائنات تحفظ القيم داخل `Explorer` وتُقرأ وتُعدّل عبر خاصية `.Value`.',
      example: 'local coins = Instance.new("IntValue")\ncoins.Name = "Coins"\ncoins.Value = 0'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أنشأت مجلداً داخل `player` باسم `"Leaderstats"` (بحرف `L` كبير) ووضعت بداخله `Coins`، لكن لم تظهر لوحة النقاط أعلى يمين الشاشة. ما السبب؟',
      options: [
        'لأن `Coins` يجب أن تكون `BoolValue`',
        'لأن اسم المجلد يجب أن يكون `"leaderstats"` بأحرف صغيرة بالكامل حتى تتعرف عليه روبلوكس',
        'لأن المجلد يجب أن يوضع داخل `Baseplate`',
        'لأننا لم نضع `task.wait(5)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! روبلوكس تتعرف على لوحة النقاط فقط إذا كان اسم المجلد `"leaderstats"` بأحرف صغيرة بالكامل.',
      wrongHint: 'تذكّر حساسية الأحرف في اسم مجلد لوحة النقاط في الفيديو!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا يظهر خطأ `attempt to perform arithmetic (add) on Instance and number` عند كتابة `coins = coins + 1`؟',
      options: [
        'لأن `coins` هو كائن `IntValue` وليس رقماً؛ يجب تعديل خاصية `coins.Value` بدلاً من الكائن نفسه',
        'لأن `IntValue` لا يقبل الجمع أبداً',
        'لأننا نسينا وضع علامات تنصيص حول الرقم `1`',
        'لأن `coins` موجود داخل `Workspace`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `coins` هو الكائن (`Instance`)، أما الرقم المخزّن بداخله فهو `coins.Value`، لذلك نكتب `coins.Value = coins.Value + 1`.',
      wrongHint: 'ما هي الخاصية التي تحمل الرقم داخل كائن `IntValue`؟'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أنشأ \`IntValue\` باسم \`Coins\` لكنه نسي \`.Value\` عند زيادة العملات فظهر خطأ!
صلّح الكود ليطبع \`10\` في \`Output\`:`,
      starterCode: `local coins = Instance.new("IntValue")
coins.Name = "Coins"
coins.Value = 5
coins = coins + 5
print(coins.Value)`,
      hint: 'عدّل السطر الرابع ليصبح `coins.Value = coins.Value + 5`.',
      validate: (res) => {
        const printed10 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 10);
        if (printed10) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! عدّلت `coins.Value` بنجاح وطُبع الرقم `10`.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من استخدام `coins.Value = coins.Value + 5` لطباعة `10`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم والكائنات',
      prompt: 'طابق كل عنصر من الفيديو السادس عشر بدوره الصحيح:',
      items: [
        { label: 'Instance.new("Part")', answer: 'إنشاء كائن جديد برمجياً أثناء تشغيل اللعبة' },
        { label: 'leaderstats.Name = "leaderstats"', answer: 'تفعيل ظهور الإحصائيات في لوحة النقاط أعلى اليمين' },
        { label: 'IntValue', answer: 'كائن قيمة مخصص لتخزين الأرقام الصحيحة فقط' },
        { label: 'game.Players', answer: 'المجلد الذي يحتوي كائنات اللاعبين (مكان leaderstats)' }
      ],
      choices: [
        'إنشاء كائن جديد برمجياً أثناء تشغيل اللعبة',
        'تفعيل ظهور الإحصائيات في لوحة النقاط أعلى اليمين',
        'كائن قيمة مخصص لتخزين الأرقام الصحيحة فقط',
        'المجلد الذي يحتوي كائنات اللاعبين (مكان leaderstats)'
      ],
      explanation: 'رائع! أصبحت تتقن `Instance.new` وبناء نظام `leaderstats` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `طبّق ما تعلمته في الفيديو السادس عشر:
- أنشئ \`Folder\` باسم \`"leaderstats"\` عبر \`Instance.new("Folder")\` وضع \`Parent = game.Workspace\`.
- أنشئ \`IntValue\` باسم \`"Coins"\` بقيمة ابتدائية \`100\` وضع \`Parent = leaderstats\`.
- اطبع \`coins.Value\` في \`Output\`.`,
      starterCode: `-- أنشئ مجلد leaderstats وبداخله IntValue باسم Coins وقيمته 100\n`,
      hint: 'local leaderstats = Instance.new("Folder") leaderstats.Name = "leaderstats" leaderstats.Parent = game.Workspace ثم IntValue بـ Value = 100 و Parent = leaderstats',
      validate: (res, code) => {
        const hasFolder = /Instance\.new\s*\(\s*["']Folder["']\s*\)/.test(code);
        const hasInt = /Instance\.new\s*\(\s*["']IntValue["']\s*\)/.test(code);
        const hasLSName = /["']leaderstats["']/.test(code);
        const printed100 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 100);
        const missing = [];
        if (!hasFolder) missing.push('إنشاء `Instance.new("Folder")`');
        if (!hasLSName) missing.push('تسميته `"leaderstats"`');
        if (!hasInt) missing.push('إنشاء `Instance.new("IntValue")`');
        if (!printed100) missing.push('طباعة `coins.Value` (`100`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت `leaderstats` و `Coins` باستخدام `Instance.new()` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
