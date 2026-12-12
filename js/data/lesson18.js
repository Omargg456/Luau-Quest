'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-18'] = {
  id: 'lesson-18',
  number: 18,
  title: 'Final Game — بناء لعبتك الأولى (Timed Obby & Coins)',
  videoUrl: 'https://www.youtube.com/watch?v=72jPOsUr_Bc',
  summary: 'الحلقة الختامية لمسار المبتدئين! نجمع كل ما تعلمناه في الـ 17 حلقة السابقة لبناء **أول لعبة روبلوكس متكاملة**: لعبة **أوبي بوقت محدد (`Timed Obby`)** مع بوابات تُفتح بزر ومؤقت تنازلي، وعملات عشوائية تُضاف إلى `leaderstats`. نطبّق معمارية المجلدات المنظمة داخل `Workspace`، وضع السكريبتات في **`ServerScriptService`**، خاصية **`CanCollide`**، دالة **`Players:GetPlayerFromCharacter()`**، وعامل الاختصار **`+=`**.',
  sections: [
    {
      heading: '1. هيكلة اللعبة في `Explorer` وتجهيز المرحلة الأولى (00:00 – 06:36)',
      body: `تتكوّن لعبتنا الأولى من مسار عقبات (Obby) فريد: كل مرحلة تبدأ بـ **زر (\`Button\`)** عند الوقوف عليه تُفتح **بوابة (\`Gate\`)** في نهاية المرحلة لعدد محدد من الثواني فقط (مؤقت تنازلي)، مع **عملات ذهبية كروية (\`Coins\`)** تمنحك من \`1\` إلى \`5\` عملات عشوائياً في \`leaderstats\`.
لتنظيم المشروع باحترافية، ننشئ داخل \`Workspace\` مجسّماً (\`Model\`) باسم \`MainGame\` وبداخله **4 مجلدات (\`Folders\`)**:
- \`Coins\` (لكل العملات).
- \`Gates\` (لكل البوابات — نسمّي البوابة الأولى \`Stage1\` ونفعّل \`Anchored\`).
- \`Buttons\` (لكل الأزرار — نسمّي الزر الأول **بنفس الاسم \`Stage1\`** مع \`Anchored\` وخامة \`Neon\` ولون أحمر).
- \`Stages\` (بداخله \`Model\` لكل مرحلة مثل \`Stage1\` يحتوي منصات القفز).
- **قيم الإعدادات داخل كل زر:** نضيف داخل زر \`Stage1\` كائنين: \`BoolValue\` باسم \`Touched\` (للـ Debounce) و \`IntValue\` باسم \`Duration\` بقيمة \`10\` (مدة فتح البوابة بالثواني).`,
      techTip: `تسمية الزر والبوابة **بنفس الاسم الدقيق (\`Stage1\`, \`Stage2\`...)** فكرة معمارية ذكية جداً! بفضلها يستطيع سكريبت واحد فقط تشغيل **عشرات المراحل** تلقائياً عبر \`Gates:FindFirstChild(button.Name)\` دون كتابة سكريبت منفصل لكل مرحلة!`,
      gameUse: `هكذا تُبنى الألعاب القابلة للتوسع (Scalable): لإضافة مرحلة جديدة (\`Stage2\`) يكفي تكرار الزر والبوابة وتغيير اسميهما إلى \`Stage2\` فقط دون لمس سطر كود واحد!`
    },
    {
      heading: '2. سكريبت الأزرار والبوابات (`MainScript` داخل `ServerScriptService`) وخاصية `CanCollide` (06:37 – 14:44)',
      body: `نضع سكريبت اللعبة الرئيسي داخل **\`ServerScriptService\`** (وليس \`Workspace\`) ونسمّيه \`MainScript\`:
- نصل إلى \`MainGame\` و \`Gates\` و \`Buttons\` بأمان عبر \`:WaitForChild()\`.
- نمرّ على جميع الأزرار بحلقة \`for _, button in pairs(buttons:GetChildren()) do\` ونربط حدث \`button.Touched\`.
- نتحقق من 3 شروط معاً: \`if humanoid and touched and touched.Value == false then\` ثم نستدعي دالة \`activateButton(button, touched)\`.
- **كيف نفتح البوابة للاعب؟** نضبط \`gate.Transparency = 0.5\` ونغيّر خاصية **\`gate.CanCollide = false\`** (لأن \`CanCollide = false\` تسمح للاعب بالمرور عبر القطعة دون اصطدام!).
- نشغّل حلقة عدّ تنازلي \`while timer > 0 do\` تطبع الثواني المتبقية وتنتظر \`task.wait(1)\`، وعند انتهائها نعيد \`gate.Transparency = 0\` و \`gate.CanCollide = true\` و \`touched.Value = false\`.`,
      code: `local mainGame = game.Workspace:WaitForChild("MainGame")
local gates = mainGame:WaitForChild("Gates")
local buttons = mainGame:WaitForChild("Buttons")

local function activateButton(button, touched)
  touched.Value = true
  local duration = button:FindFirstChild("Duration")
  local gate = gates:FindFirstChild(button.Name)

  if gate and duration then
    gate.Transparency = 0.5
    gate.CanCollide = false -- فتح البوابة للمرور

    local timer = duration.Value
    while timer > 0 do
      print("Time left:", timer)
      task.wait(1)
      timer = timer - 1
    end

    gate.Transparency = 0
    gate.CanCollide = true -- إغلاق البوابة مجدداً
  end

  touched.Value = false
end`,
      gameUse: `خاصية \`CanCollide\` هي الأساس لصناعة الأبواب التفاعلية، الجسور الوهمية في الأوبي، والعملات التي يمر اللاعب من خلالها لجمعها دون أن تعيقه.`
    },
    {
      heading: '3. نظام العملات العشوائية و `GetPlayerFromCharacter()` وعامل `+=` (14:45 – 21:05)',
      body: `نضيف كرة صفراء مضيئة (\`Sphere\`، خامة \`Neon\`، \`Anchored = true\`، \`CanCollide = false\`) داخل مجلد \`Coins\` ونضيف بداخلها \`BoolValue\` باسم \`Touched\`.
ثم ننشئ سكريبت ثانياً في \`ServerScriptService\` باسم \`PlayerStats\` يقوم بـ:
- إنشاء مجلد \`leaderstats\` و \`IntValue\` باسم \`Coins\` عند \`PlayerAdded\`.
- المرور على جميع العملات بحلقة \`pairs(coins:GetChildren())\` وربط \`.Touched\`.
- **كيف نصل لكائن \`Player\` انطلاقاً من \`otherPart\`؟** نستخدم الدالة الذهبية: **\`game.Players:GetPlayerFromCharacter(otherPart.Parent)\`**!
- عند تحقق الشروط الأربعة (\`humanoid and player and touched and touched.Value == false\`): نولّد رقماً عشوائياً \`local randomAmount = math.random(1, 5)\`، ونضيفه باستخدام **عامل الجمع المختصر \`+=\`** (\`player.leaderstats.Coins.Value += randomAmount\`)، ثم نجعل العملة شبه شفافة (\`coin.Transparency = 0.75\`).`,
      code: `-- داخل سكريبت PlayerStats في ServerScriptService:
coin.Touched:Connect(function(otherPart)
  local humanoid = otherPart.Parent:FindFirstChild("Humanoid")
  local player = game.Players:GetPlayerFromCharacter(otherPart.Parent)
  local touched = coin:FindFirstChild("Touched")

  if humanoid and player and touched and touched.Value == false then
    touched.Value = true
    local randomAmount = math.random(1, 5)
    player.leaderstats.Coins.Value += randomAmount -- اختصار أنظف من x = x + y
    coin.Transparency = 0.75
  end
end)`,
      techTip: `عامل الاختصار \`+=\` (Compound Operator) يعمل أيضاً مع بقية العمليات: \`-=\` للطرح، \`*=\` للضرب، و \`/=\` للقسمة — مثلاً \`timer -= 1\` بدلاً من \`timer = timer - 1\`.`,
      gameUse: `دالة \`Players:GetPlayerFromCharacter(character)\` هي الجسر الأساسي في روبلوكس للانتقال من الجسم ثلاثي الأبعاد في \`Workspace\` إلى بيانات اللاعب و \`leaderstats\` في \`game.Players\`!`
    },
    {
      heading: '4. توسيع اللعبة بمراحل جديدة والتهنئة بختام مسار المبتدئين! (21:06 – 23:59)',
      body: `لأننا صمّمنا الكود بذكاء باستخدام الحلقات و \`:GetChildren()\` ومطابقة الأسماء، لإضافة **المرحلة الثانية (\`Stage2\`)** وعملات إضافية:
- نكرّر منصات المرحلة ونسمّي الـ \`Model\` الجديد \`Stage2\`.
- نكرّر الزر والبوابة ونسمّيهما \`Stage2\` (ويمكن تقليل قيمة \`Duration\` لزيادة الصعوبة!).
- نكرّر العملات ونوزّعها في الخريطة — ==وسيشتغل كل شيء تلقائياً بدون تعديل حرف واحد في الكود==!

🎉 **مبروك لك إتمام جميع حلقات مسار المبتدئين الـ 18!** أصبحت الآن تمتلك أساساً قوياً في \`Luau\` وجاهزاً للانطلاق نحو **مسار المحترفين (Advanced)** و **مسار الواجهات (GUI)**!`,
      gameUse: `تحدي ختامي: جرّب إضافة \`KillBrick\` من الدرس #14 أسفل المنصات في لعبتك، أو إضافة زر يغيّر لون البوابة عند فتحها!`
    }
  ],
  unlocks: [
    {
      id: 'tool-prop-cancollide',
      name: 'Part.CanCollide',
      category: 'Properties',
      desc: 'خاصية منطقية (`Boolean`) تحدد هل يصطدم اللاعب بالقطعة (`true`) أم يستطيع المرور من خلالها (`false`).',
      example: 'gate.CanCollide = false -- فتح البوابة للمرور'
    },
    {
      id: 'tool-get-player-from-char',
      name: 'Players:GetPlayerFromCharacter(char)',
      category: 'Functions',
      desc: 'تُرجع كائن اللاعب (`Player`) من `game.Players` انطلاقاً من مجسم شخصيته (`otherPart.Parent`) في `Workspace`.',
      example: 'local player = game.Players:GetPlayerFromCharacter(hit.Parent)'
    },
    {
      id: 'tool-compound-ops',
      name: '+= / -= (Compound Operators)',
      category: 'Syntax',
      desc: 'عوامل اختصار لتحديث قيمة متغير أو خاصية مباشرة (مثل `coins.Value += 5` بدل `coins.Value = coins.Value + 5`).',
      example: 'score += 10\ntimer -= 1'
    },
    {
      id: 'tool-scalable-game-arch',
      name: 'Scalable Folder + Name Matching',
      category: 'Patterns',
      desc: 'تنظيم العناصر في مجلدات (`Buttons`, `Gates`, `Coins`) وربطها برمجياً بحلقة `:GetChildren()` ومطابقة `.Name`.',
      example: 'local gate = gates:FindFirstChild(button.Name)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في لعبتنا النهائية (`Timed Obby`)، ما الخاصية التي نغيّرها إلى `false` ليتمكن اللاعب من المرور عبر البوابة (`Gate`)؟',
      options: [
        '`gate.Anchored = false`',
        '`gate.CanCollide = false`',
        '`gate.CastShadow = false`',
        '`gate.Enabled = false`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `CanCollide = false` تسمح للاعب بالمرور عبر البوابة دون اصطدام، بينما تبقى `Anchored = true` حتى لا تسقط البوابة بالجاذبية.',
      wrongHint: 'ما الخاصية المسؤولة عن الاصطدام (Collision) مع القطعة؟'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عندما يلمس اللاعب عملة (`coin.Touched`)، كيف نحصل على كائن `Player` لتحديث `player.leaderstats.Coins.Value`؟',
      options: [
        '`game.Workspace:FindFirstChild("Player")`',
        '`game.Players:GetPlayerFromCharacter(otherPart.Parent)`',
        '`Instance.new("Player")`',
        '`otherPart:GetChildren()`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `game.Players:GetPlayerFromCharacter(otherPart.Parent)` تحوّل مجسم الشخصية (`Character`) إلى كائن اللاعب (`Player`).',
      wrongHint: 'تذكّر الدالة الموجودة داخل `game.Players` التي تأخذ `otherPart.Parent` وترجع كائن اللاعب.'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد فتح البوابة (\`game.Workspace.Part\`) بتقليل الشفافية إلى \`0.5\` والسماح بالمرور عبر \`CanCollide = false\`، لكنه عكس قيمة \`CanCollide\`!
صلّح الكود لفتح البوابة بنجاح:`,
      starterCode: `local gate = game.Workspace.Part
gate.Transparency = 0.5
gate.CanCollide = true`,
      hint: 'للسماح للاعب بالمرور عبر البوابة يجب ضبط `gate.CanCollide = false`.',
      validate: (res) => {
        const p = res.workspace.Part;
        const tOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.5) < 0.001;
        const cOk = p.CanCollide === false;
        if (tOk && cOk) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! فُتحت البوابة بنجاح (`Transparency = 0.5` و `CanCollide = false`).' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من ضبط `gate.CanCollide = false` مع `gate.Transparency = 0.5`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أركان اللعبة النهائية',
      prompt: 'طابق كل أداة من مشروع اللعبة النهائية بدورها الصحيح:',
      items: [
        { label: 'gates:FindFirstChild(button.Name)', answer: 'إيجاد البوابة المطابقة لاسم الزر تلقائياً لأي مرحلة' },
        { label: 'gate.CanCollide = false', answer: 'السماح للاعب بالمرور عبر البوابة المفتوحة' },
        { label: 'GetPlayerFromCharacter(hit.Parent)', answer: 'الوصول لكائن Player لتحديث leaderstats' },
        { label: 'coins.Value += randomAmount', answer: 'إضافة عدد عشوائي من العملات باستخدام عامل الاختصار' }
      ],
      choices: [
        'إيجاد البوابة المطابقة لاسم الزر تلقائياً لأي مرحلة',
        'السماح للاعب بالمرور عبر البوابة المفتوحة',
        'الوصول لكائن Player لتحديث leaderstats',
        'إضافة عدد عشوائي من العملات باستخدام عامل الاختصار'
      ],
      explanation: 'رائع! أتقنت معمارية لعبتك الأولى بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'التحدي الختامي لمسار المبتدئين 🏆',
      prompt: `اكتب سكريبتاً مصغّراً يجمع أهم مهارات اللعبة النهائية:
- عرّف \`local coins = 0\` ثم أضف إليها رقماً عشوائياً بين \`1\` و \`5\` باستخدام \`math.random(1, 5)\` وعامل الاختصار \`+=\`.
- افتح \`game.Workspace.Part\` بجعل \`Transparency = 0.5\` و \`CanCollide = false\`.
- اطبع قيمة \`coins\` بـ \`print(coins)\`.`,
      starterCode: `local coins = 0
local gate = game.Workspace.Part

-- أضف رقم عشوائي (1..5) بـ += وافتح البوابة واطبع coins
`,
      hint: 'coins += math.random(1, 5) ثم gate.Transparency = 0.5 ثم gate.CanCollide = false ثم print(coins)',
      validate: (res, code) => {
        const hasPlusEq = /\+=/.test(code);
        const hasRand = /math\.random\s*\(\s*1\s*,\s*5\s*\)/.test(code);
        const p = res.workspace.Part;
        const gateOk = typeof p.Transparency === 'number' && Math.abs(p.Transparency - 0.5) < 0.001 && p.CanCollide === false;
        const printedOk = res.printEvents.flat().some(x => x.type === 'number' && x.value >= 1 && x.value <= 5);
        const missing = [];
        if (!hasPlusEq) missing.push('استخدام عامل الاختصار `+=`');
        if (!hasRand) missing.push('استخدام `math.random(1, 5)`');
        if (!gateOk) missing.push('فتح البوابة (`Transparency = 0.5` و `CanCollide = false`)');
        if (!printedOk) missing.push('طباعة `coins` (بين 1 و 5)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: '🏆 مبروك! أنهيت التحدي الختامي لمسار المبتدئين بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
