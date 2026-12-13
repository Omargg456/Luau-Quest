'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-26'] = {
  id: 'adv-26',
  number: 26,
  title: 'TeleportService — نقل اللاعبين بين الأماكن والسيرفرات وإرسال البيانات (TeleportAsync / JobId / SafeTeleport)',
  videoUrl: 'https://www.youtube.com/watch?v=vNsAGifGCvA',
  summary: 'في الحلقة السادسة والعشرين من مسار المحترفين نتعلّم خدمة **`TeleportService`** لنقل اللاعبين بين عدة **أماكن (`Places`)** داخل نفس اللعبة (مثل اللوبي ← ساحة القتال في أنظمة `Matchmaking`)! نغطّي إنشاء مكان جديد من `Asset Manager > Places`، النقل بـ **`TeleportAsync(placeId, { player }, options)`** (يجب تمرير اللاعبين داخل **جدول `{}`**!)، تخصيص شاشة الانتقال بـ **`SetTeleportGui()`** واستقبالها في المكان الثاني عبر **`GetArrivingTeleportGui()`** في `ReplicatedFirst`، استخدام **`TeleportOptions`** لإنشاء **سيرفرات محجوزة (`ShouldReserveServer = true`)** وإرسال بيانات الإعدادات عبر **`SetTeleportData()`** واستقبالها بـ **`player:GetJoinData().TeleportData`**، الفرق بين **`PlaceId`** و **`JobId`** (للحاق بصديق في سيرفر محدد)، ومعالجة فشل النقل بأمان عبر وحدة **`SafeTeleport`** وحدث **`TeleportInitFailed`**!',
  sections: [
    {
      heading: '1. إنشاء أماكن متعددة (`Places`) والنقل بـ `TeleportAsync()` وشاشة الانتقال (00:00 – 20:07)',
      body: `اللعبة الواحدة في روبلوكس يمكن أن تحتوي على عدة **أماكن (\`Places\`)** (مثلاً اللوبي الرئيسي + خرائط الجولات) من خلال \`View > Asset Manager > Places > Add New Place\`:
- **النقل من السيرفر (\`ServerScriptService\`):** نستخدم **\`TeleportService:TeleportAsync(placeId, { player })\`** — ==انتبه: المعامل الثاني يجب أن يكون جدولاً (\`Table\`) من اللاعبين== حتى لو كنت تنقل لاعباً واحداً! (ويجب نشر كلا المكانين على روبلوكس لاختبار النقل الفعلي خارج Studio).
- **شاشة انتقال مخصصة (\`Custom Teleport Screen\`):**
  - في المكان الأول (من \`LocalScript\`): نضبطها بـ **\`TeleportService:SetTeleportGui(teleportGui)\`**.
  - في المكان الثاني (من \`LocalScript\` داخل \`ReplicatedFirst\`): نستقبلها بـ **\`TeleportService:GetArrivingTeleportGui()\`**، نزيل شاشة روبلوكس الافتراضية، ونعرضها في \`PlayerGui\` حتى يكتمل التحميل ثم نحذفها!`,
      code: `-- 1. النقل من السيرفر (Script في ServerScriptService):
local TeleportService = game:GetService("TeleportService")
local placeId = 1234567890

game.Players.PlayerAdded:Connect(function(player)
  TeleportService:TeleportAsync(placeId, { player }) -- جدول { player }!
end)

-- 2. في المكان الأول (LocalScript):
TeleportService:SetTeleportGui(game.ReplicatedStorage:WaitForChild("TeleportGui"))

-- 3. في المكان الثاني (LocalScript في ReplicatedFirst):
local arrivingGui = TeleportService:GetArrivingTeleportGui()
if arrivingGui then
  arrivingGui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")
end`,
      gameUse: `تُستخدم الأماكن المتعددة في ألعاب الـ Matchmaking (مثل *Doors* و *BedWars*) لفصل اللوبي عن ساحات اللعب وتخفيف الضغط على السيرفر!`
    },
    {
      heading: '2. `TeleportOptions` (السيرفرات المحجوزة وإرسال البيانات بين السيرفرات) (20:08 – 27:51)',
      body: `لتخصيص عملية النقل ننشئ كائن **\`local options = Instance.new("TeleportOptions")\`** ونمرّره كمعامل ثالث لـ \`TeleportAsync(placeId, players, options)\`:
- **السيرفرات المحجوزة (\`Reserved Servers\`):** بضبط **\`options.ShouldReserveServer = true\`** ينشئ روبلوكس سيرفراً خاصاً حصرياً لمجموعة اللاعبين المنقولين معاً لا يمكن لأي غريب الانضمام إليه!
- **إرسال بيانات الإعدادات (\`SetTeleportData\`):** نضع إعدادات الجولة (مثل الصعوبة وعدد الأرواح) في جدول ونرسله عبر **\`options:SetTeleportData(data)\`**، ثم نستقبله في المكان الثاني عبر **\`player:GetJoinData().TeleportData\`**!
- **تنبيه أمني:** استخدم \`TeleportData\` للإعدادات غير الحساسة فقط (الصعوبة، الخريطة)، أما البيانات المهمة مثل العملات والتقدم فاحفظها دائماً في **\`DataStore\`**!`,
      code: `-- في المكان الأول (السيرفر):
local options = Instance.new("TeleportOptions")
options.ShouldReserveServer = true
options:SetTeleportData({ Difficulty = "Hard", Lives = 3 })
TeleportService:TeleportAsync(placeId, { player }, options)

-- في المكان الثاني (السيرفر عند PlayerAdded):
local joinData = player:GetJoinData()
local tpData = joinData.TeleportData
if tpData then
  print("Difficulty:", tpData.Difficulty, "Lives:", tpData.Lives)
end`,
      warningTip: `لا ترسل العملات أو الأدوات الحساسة عبر \`TeleportData\` لأنها قابلة للتلاعب؛ استخدم \`DataStoreService\` دائماً للتقدم والعملات!`
    },
    {
      heading: '3. `PlaceId` مقابل `JobId` ومعالجة فشل النقل (`SafeTeleport`) (27:52 – 45:18)',
      body: `لإدارة السيرفرات المحددة وحماية النقل من أخطاء الشبكة:
- **الفرق بين \`PlaceId\` و \`JobId\`:**
  - **\`PlaceId\`:** رقم المكان (الخريطة) — ثابت لكل السيرفرات التي تشغّل ذلك المكان.
  - **\`game.JobId\`:** المعرّف الفريد لـ **سيرفر محدد بعينه** يعمل حالياً! يُستخدم مع \`player.FollowUserId\` و \`GetPlayerPlaceInstanceAsync()\` و \`TeleportToPlaceInstance(placeId, jobId, player)\` لإرسال اللاعب إلى **نفس سيرفر صديقه بالضبط** (بشرط ألا يكون السيرفر محجوزاً).
- **معالجة فشل النقل (\`SafeTeleport\` Module):** لأن النقل عبر الشبكة قد يفشل، نستخدم وحدة \`SafeTeleport\` (من توثيق روبلوكس الرسمي) تغلّف \`TeleportAsync\` داخل حلقة إعادة محاولة بـ \`pcall()\` (حتى 5 محاولات) وتربط حدث **\`TeleportService.TeleportInitFailed\`** لإعادة المحاولة تلقائياً!`,
      code: `-- معرفة JobId السيرفر الحالي:
print("Current Server JobId:", game.JobId)

-- النقل الآمن عبر وحدة SafeTeleport في ReplicatedStorage:
local SafeTeleport = require(game.ReplicatedStorage:WaitForChild("SafeTeleport"))
SafeTeleport(placeId, { player }, options)`,
      techTip: `استخدم \`SafeTeleport\` دائماً في الألعاب الحقيقية بدلاً من استدعاء \`TeleportAsync\` مرة واحدة بدون إعادة محاولة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-teleportservice-async',
      name: 'TeleportService:TeleportAsync(placeId, { players }, options)',
      category: 'Services',
      desc: 'نقل لاعب أو مجموعة لاعبين (داخل جدول `{}`) إلى مكان آخر مع دعم `TeleportOptions` و `ShouldReserveServer`.',
      example: 'TS:TeleportAsync(placeId, { player }, options)'
    },
    {
      id: 'tool-teleport-data-gui',
      name: 'SetTeleportData / GetJoinData & SetTeleportGui',
      category: 'Services',
      desc: 'إرسال إعدادات الجولة بين السيرفرات واستقبالها بـ `player:GetJoinData().TeleportData` وتخصيص شاشة الانتقال.',
      example: 'options:SetTeleportData({ Difficulty = "Hard" })'
    },
    {
      id: 'tool-jobid-safeteleport',
      name: 'game.JobId & SafeTeleport (TeleportInitFailed)',
      category: 'Architecture',
      desc: 'التمييز بين `PlaceId` (المكان) و `JobId` (السيرفر المحدد)، وإعادة محاولة النقل الفاشل بأمان بـ `pcall`.',
      example: 'print("Server ID:", game.JobId)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هو الخطأ الشائع في كتابة `TeleportService:TeleportAsync(placeId, player)` عند نقل لاعب واحد؟',
      options: [
        'يجب تمرير اللاعبين داخل **جدول (`{ player }`)** وليس كائن `player` بمفرده',
        'يجب تمرير `player.Name` كنص',
        '`TeleportAsync` يعمل في `LocalScript` فقط',
        'لا يوجد أي خطأ في هذا السطر'
      ],
      correctIndex: 0,
      explanation: 'صحيح! المعامل الثاني لـ `TeleportAsync` يجب أن يكون دائماً جدولاً من اللاعبين (`{ player }`).',
      wrongHint: 'تذكّر التنبيه المهم في الدقيقة 10:46!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هو الفرق الأساسي بين `PlaceId` و `JobId`؟',
      options: [
        '`PlaceId` هو معرّف **المكان (الخريطة)**، بينما `JobId` هو المعرّف الفريد لـ **سيرفر محدد بعينه** يعمل حالياً',
        'كلاهما متطابقان تماماً',
        '`JobId` هو اسم اللاعب',
        '`PlaceId` يتغير كل ثانية'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `PlaceId` يحدد المكان، بينما `game.JobId` يحدد سيرفراً محدداً داخل ذلك المكان.',
      wrongHint: 'تذكّر شرح `PlaceId` و `JobId` في الدقيقة 28:14!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في المكان الثاني، كيف تستقبل البيانات التي أرسلتها عبر `options:SetTeleportData(...)` من المكان الأول؟',
      options: [
        '`player:GetJoinData().TeleportData`',
        '`TeleportService:GetAsync()`',
        '`game.Workspace.TeleportData`',
        '`player.leaderstats.TeleportData`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! نستدعي `player:GetJoinData()` عند `PlayerAdded` ثم نقرأ الخاصية `.TeleportData`.',
      wrongHint: 'تذكّر السطر الذي كتبه الشارح في المكان الثاني في الدقيقة 24:58!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات TeleportService',
      prompt: 'طابق كل أداة من الفيديو السادس والعشرين بدورها الصحيح:',
      items: [
        { label: 'options.ShouldReserveServer = true', answer: 'إنشاء سيرفر خاص محجوز حصرياً لمجموعة اللاعبين المنقولين' },
        { label: 'TS:SetTeleportGui(gui)', answer: 'تعيين شاشة انتقال مخصصة تظهر أثناء النقل بين الأماكن' },
        { label: 'TS:GetArrivingTeleportGui()', answer: 'استقبال شاشة الانتقال في المكان الثاني داخل ReplicatedFirst' },
        { label: 'SafeTeleport Module', answer: 'إعادة محاولة النقل تلقائياً داخل pcall عند فشل الشبكة' }
      ],
      choices: [
        'إنشاء سيرفر خاص محجوز حصرياً لمجموعة اللاعبين المنقولين',
        'تعيين شاشة انتقال مخصصة تظهر أثناء النقل بين الأماكن',
        'استقبال شاشة الانتقال في المكان الثاني داخل ReplicatedFirst',
        'إعادة محاولة النقل تلقائياً داخل pcall عند فشل الشبكة'
      ],
      explanation: 'رائع! أتقنت `TeleportService` ونقل اللاعبين والبيانات بين السيرفرات.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Matchmaking Teleport Data)',
      prompt: `طبّق منطق تجهيز بيانات النقل (\`TeleportData\`) الذي تعلمته في الفيديو السادس والعشرين:
- أنشئ جدول \`local tpData = { Difficulty = "Hard", Lives = 3 }\`.
- أنشئ جدول اللاعبين \`local queue = { "Player1", "Player2" }\`.
- إذا كان \`#queue >= 2\`، اطبع \`"Teleporting " .. #queue .. " players (" .. tpData.Difficulty .. ")"\`.`,
      starterCode: `local tpData = { Difficulty = "Hard", Lives = 3 }
local queue = { "Player1", "Player2" }

-- تحقق من #queue >= 2 واطبع رسالة النقل المطلوبة
`,
      hint: 'if #queue >= 2 then print("Teleporting " .. #queue .. " players (" .. tpData.Difficulty .. ")") end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Teleporting 2 players (Hard)'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! جهّزت منطق الـ Matchmaking و `TeleportData` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Teleporting 2 players (Hard)"`.' };
      }
    }
  ]
};
