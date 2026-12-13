'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-21'] = {
  id: 'adv-21',
  number: 21,
  title: 'Gamepasses — بطاقات الشراء الدائمة وسجل المشتريات (MarketplaceService & StarterGear)',
  videoUrl: 'https://www.youtube.com/watch?v=nh7MYYL5CGE',
  summary: 'في الحلقة الحادية والعشرين من مسار المحترفين نتعلّم نظام **الـ `Gamepasses`** (عمليات الشراء لمرة واحدة بـ `Robux` التي تمنح اللاعب ميزة دائمة مثل سيف مميز أو دخول منطقة VIP)! نغطّي إنشاء الـ `Gamepass` من `Creator Hub > Monetization > Passes` (بنسبة ربح `70%` للمطور)، لماذا نستخدم **`MarketplaceService`** وليس `GamePassService` القديم، فتح نافذة الشراء من `LocalScript` بـ **`PromptGamePassPurchase(player, id)`**، التقاط إتمام الشراء على السيرفر بـ **`PromptGamePassPurchaseFinished`**، التحقق من امتلاك البطاقة عند الدخول بـ **`UserOwnsGamePassAsync(userId, id)`** داخل **`pcall()`**، تسليم أداة دائمة عبر **`Backpack` + `StarterGear`**، وحفظ إيصالات الشراء (`Receipts`) داخل **`DataStore`**!',
  sections: [
    {
      heading: '1. إنشاء `Gamepass` + `MarketplaceService` + فتح نافذة الشراء (00:00 – 12:35)',
      body: `الـ **\`Gamepass\`** هو شراء لمرة واحدة فقط (\`One-Time Purchase\`) يبقى مع حساب اللاعب للأبد:
- **الإعداد:** انشر لعبتك، ثم من موقع روبلوكس (\`Creator Hub > Monetization > Passes\`) أنشئ البطاقة، فعّل \`Item for Sale\` وحدّد السعر (يحصل المطور على **\`70%\`** من السعر)، وانسخ الـ \`Asset ID\` (ولاختبار الشراء بنفسك احذفها مؤقتاً من \`Inventory > Passes\`).
- **\`MarketplaceService\` مقابل \`GamePassService\`:** لا تستخدم \`GamePassService\` لأنه **قديم ومهجور (\`Deprecated\`)**؛ استخدم دائماً **\`game:GetService("MarketplaceService")\`**.
- **فتح نافذة الشراء (في \`LocalScript\`):** نستدعي **\`MarketplaceService:PromptGamePassPurchase(player, gamePassId)\`** (يأخذ كائن \`player\` نفسه وليس \`UserId\`!).
- **التقاط إتمام الشراء (في \`Server Script\`):** نربط حدث **\`MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, id, wasPurchased)\`** للتحقق من نجاح الشراء ومطابقة \`id == gamePassId\`!`,
      code: `-- 1. في LocalScript (فتح نافذة الشراء):
local MPS = game:GetService("MarketplaceService")
local player = game.Players.LocalPlayer
MPS:PromptGamePassPurchase(player, 123456789)

-- 2. في Server Script (التقاط الشراء على السيرفر):
local MPS = game:GetService("MarketplaceService")
local passId = 123456789

MPS.PromptGamePassPurchaseFinished:Connect(function(player, id, wasPurchased)
  if wasPurchased and id == passId then
    print(player.Name .. " bought the Gamepass!")
  end
end)`,
      warningTip: `احذر! حدث \`PromptGamePassPurchaseFinished\` ومكافأة اللاعب يجب أن يكونا في **\`Server Script\`** وليس \`LocalScript\`!`
    },
    {
      heading: '2. التحقق من الملكية عند الدخول (`UserOwnsGamePassAsync` + `pcall`) وتسليم أداة بـ `StarterGear` (12:36 – 24:07)',
      body: `قد يشتري اللاعب البطاقة من **صفحة اللعبة (\`Store Tab\`)** قبل دخوله السيرفر؛ لذلك يجب فحص ملكيته عند \`PlayerAdded\` أيضاً:
- نستخدم **\`MarketplaceService:UserOwnsGamePassAsync(player.UserId, passId)\`** (انتبه: تأخذ **\`player.UserId\`**!) داخل **\`pcall()\`** للحماية من أخطاء الشبكة.
- **سر \`Backpack\` + \`StarterGear\`:** إذا نسخت السيف إلى \`player.Backpack\` فقط فسيختفي عندما يموت اللاعب ويعيد الظهور (\`Reset\`)! لذلك ننسخ السيف إلى **\`player.Backpack\`** (للاستخدام الفوري) **و** إلى **\`player.StarterGear\`** (ليعود تلقائياً بعد كل \`Respawn\`) داخل دالة منظّمة \`giveSword(player)\`!`,
      code: `local function giveSword(player)
  local sword = game.ServerStorage:FindFirstChild("DiamondSword")
  if not sword then return end
  sword:Clone().Parent = player.Backpack
  if not player.StarterGear:FindFirstChild(sword.Name) then
    sword:Clone().Parent = player.StarterGear
  end
end

game.Players.PlayerAdded:Connect(function(player)
  local ok, ownsPass = pcall(function()
    return MPS:UserOwnsGamePassAsync(player.UserId, passId)
  end)
  if ok and ownsPass then
    giveSword(player)
  end
end)`,
      gameUse: `تجميع كود منح المكافأة في دالة واحدة \`giveSword(player)\` واستدعاؤها في كل من \`PlayerAdded\` و \`PromptGamePassPurchaseFinished\` يمنع تكرار الكود!`
    },
    {
      heading: '3. حفظ سجل المشتريات (`Purchase History` & `Receipts`) في `DataStore` (24:08 – 35:28)',
      body: `لتوثيق مشتريات اللاعبين (مفيد جداً للدعم الفني والتحقق من الشكاوى)، يمكننا حفظ **جدول إيصالات (\`Table of Receipts\`)** داخل \`DataStore\` باسم \`"PurchaseHistory"\`:
1. ننشئ جدول إيصال \`receipt = { Name = "DiamondSword", Id = id, Date = os.date("%x"), Price = 100 }\`.
2. نجلب سجل اللاعب السابق عبر \`GetAsync(player.UserId)\` داخل \`pcall()\`، وإذا كان \`nil\` (أول عملية شراء) نهيّئه كجدول فارغ \`{}\`.
3. نضيف الإيصال الجديد عبر **\`table.insert(data, receipt)\`** ثم نحفظ الجدول المحدّث بـ \`SetAsync\` داخل \`pcall()\`!`,
      code: `local receipt = {
  Name = "DiamondSword",
  Id = id,
  Date = os.date("%x"),
  Price = 100
}

local ok, history = pcall(function()
  return purchaseHistory:GetAsync(tostring(player.UserId))
end)
if ok then
  history = history or {}
  table.insert(history, receipt)
  pcall(function()
    purchaseHistory:SetAsync(tostring(player.UserId), history)
  end)
end`,
      techTip: `استخدم \`os.date("%x")\` (وليس \`os.time\`) للحصول على تاريخ الشراء بشكل نصي مقروء داخل الإيصال!`
    }
  ],
  unlocks: [
    {
      id: 'tool-mps-gamepass',
      name: 'MarketplaceService (:PromptGamePassPurchase / :UserOwnsGamePassAsync)',
      category: 'Services',
      desc: 'فتح نافذة شراء Gamepass من العميل والتحقق من امتلاكها على السيرفر (بدلاً من GamePassService المهجور).',
      example: 'MPS:PromptGamePassPurchase(player, passId)\nMPS:UserOwnsGamePassAsync(player.UserId, passId)'
    },
    {
      id: 'tool-mps-finished-event',
      name: 'MarketplaceService.PromptGamePassPurchaseFinished',
      category: 'Events',
      desc: 'حدث على السيرفر يلتقط إتمام الشراء مع `(player, passId, wasPurchased)` لتسليم الميزة فوراً.',
      example: 'MPS.PromptGamePassPurchaseFinished:Connect(function(plr, id, ok) end)'
    },
    {
      id: 'tool-receipt-datastore',
      name: 'Purchase Receipt Table in DataStore',
      category: 'Patterns',
      desc: 'توثيق عمليات الشراء في جدول إيصالات (`table.insert(history, receipt)`) محفوظ بـ `DataStoreService`.',
      example: 'table.insert(history, { Name = "VIP", Id = id, Price = 100 })'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي خدمة يجب استخدامها لبرمجة الـ `Gamepasses` في روبلوكس اليوم؟',
      options: [
        '`GamePassService`',
        '`MarketplaceService` (لأن `GamePassService` مهجورة `Deprecated`)',
        '`BadgeService`',
        '`SoundService`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `MarketplaceService` هي الخدمة الحديثة والآمنة، أما `GamePassService` فمهجورة.',
      wrongHint: 'تذكّر المقارنة في الدقيقة 7:04: `GamePassService vs MarketplaceService`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين المعامل الأول في `PromptGamePassPurchase` والمعامل الأول في `UserOwnsGamePassAsync`؟',
      options: [
        '`PromptGamePassPurchase` تأخذ كائن **`player`**، بينما `UserOwnsGamePassAsync` تأخذ **`player.UserId`**',
        'كلاهما يأخذ `player.Name`',
        'كلاهما يأخذ `player.UserId`',
        'لا يأخذان أي معاملات'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! هذا فرق دقيق يقع فيه الكثيرون: `PromptGamePassPurchase(player, id)` مقابل `UserOwnsGamePassAsync(player.UserId, id)`.',
      wrongHint: 'تذكّر تنبيه الشارح في الدقيقتين 9:48 و 14:16!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أعطيت اللاعب سيفاً بوضعه في `player.Backpack` فقط، لكن عندما مات اللاعب وعاد للظهور اختفى السيف! كيف تحل المشكلة؟',
      options: [
        'ننسخ السيف إلى `player.StarterGear` أيضاً (بالإضافة إلى `Backpack`) ليعود تلقائياً بعد كل `Respawn`',
        'نضع السيف في `Lighting`',
        'نحذف `Humanoid`',
        'نستدعي `PromptGamePassPurchase` من جديد بعد كل موت'
      ],
      correctIndex: 0,
      explanation: 'صحيح! وضع نسخة في `player.StarterGear` يضمن بقاء الأداة مع اللاعب بعد كل إعادة ظهور (`Respawn`).',
      wrongHint: 'تذكّر القسم "Tool Gamepass (Using StarterGear)" في الدقيقة 20:49!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خطوات نظام Gamepass',
      prompt: 'طابق كل عنصر من الفيديو الحادي والعشرين بدوره الصحيح:',
      items: [
        { label: 'PromptGamePassPurchase(player, id)', answer: 'فتح نافذة شراء البطاقة على شاشة اللاعب من LocalScript' },
        { label: 'PromptGamePassPurchaseFinished', answer: 'حدث على السيرفر يلتقط إتمام الشراء (player, id, wasPurchased)' },
        { label: 'UserOwnsGamePassAsync(userId, id)', answer: 'التحقق داخل pcall عند PlayerAdded إن كان اللاعب يملك البطاقة' },
        { label: 'table.insert(history, receipt)', answer: 'إضافة إيصال الشراء الجديد إلى جدول سجل المشتريات قبل حفظه' }
      ],
      choices: [
        'فتح نافذة شراء البطاقة على شاشة اللاعب من LocalScript',
        'حدث على السيرفر يلتقط إتمام الشراء (player, id, wasPurchased)',
        'التحقق داخل pcall عند PlayerAdded إن كان اللاعب يملك البطاقة',
        'إضافة إيصال الشراء الجديد إلى جدول سجل المشتريات قبل حفظه'
      ],
      explanation: 'رائع! أتقنت نظام الـ `Gamepasses` وسجل المشتريات بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Purchase Receipt History)',
      prompt: `طبّق منطق حفظ إيصال شراء \`Gamepass\` الذي تعلمته في الفيديو الحادي والعشرين:
- أنشئ جدول \`history = {}\` وجدول \`receipt = { Name = "DiamondSword", Price = 100 }\`.
- أضف \`receipt\` إلى \`history\` باستخدام \`table.insert(history, receipt)\`.
- احفظ \`history\` في \`DataStoreService:GetDataStore("PurchaseHistory")\` للمفتاح \`"User_1"\` داخل \`pcall()\` واطبع \`"Saved receipt: " .. history[1].Name\`.`,
      starterCode: `local DSS = game:GetService("DataStoreService")
local store = DSS:GetDataStore("PurchaseHistory")

-- أنشئ history و receipt وأضفه بـ table.insert ثم احفظه في store داخل pcall واطبع الرسالة
`,
      hint: 'local history = {} local receipt = { Name = "DiamondSword", Price = 100 } table.insert(history, receipt) pcall(function() store:SetAsync("User_1", history) end) print("Saved receipt: " .. history[1].Name)',
      validate: (res) => {
        const ds = res.services.DataStoreService.GetDataStore('PurchaseHistory');
        const saved = ds && ds.GetAsync('User_1');
        const savedOk = Boolean(saved && saved[1] && saved[1].Name === 'DiamondSword');
        const outOk = res.outputs.some(s => String(s).includes('Saved receipt: DiamondSword'));
        const missing = [];
        if (!savedOk) missing.push('حفظ جدول `history` وبداخله `receipt` في `"PurchaseHistory"` للمفتاح `"User_1"`');
        if (!outOk) missing.push('طباعة `"Saved receipt: DiamondSword"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! وثّقت وحفظت إيصال شراء الـ `Gamepass` في `DataStore` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
