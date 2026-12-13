'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-22'] = {
  id: 'adv-22',
  number: 22,
  title: 'Developer Products — المشتريات المتكررة ومعالجة الإيصالات (ProcessReceipt & DataStore)',
  videoUrl: 'https://www.youtube.com/watch?v=n29WMYNTZHs',
  summary: 'في الحلقة الثانية والعشرين من مسار المحترفين نتعلّم **`Developer Products`** (منتجات المطورين القابلة للشراء **بشكل متكرر بلا حدود** مثل حزم العملات أو تعزيزات السرعة المؤقتة، عكس `Gamepass` الذي يُشترى مرة واحدة فقط)! نغطّي إنشاء المنتج من `Game Settings > Monetization > Developer Products`، فتح نافذة الشراء من `LocalScript` بـ **`PromptProductPurchase(player, productId)`**، معالجة الشراء على السيرفر عبر دالة **`MarketplaceService.ProcessReceipt`** وجدول الدوال **`productFunctions[productId]`**، إرجاع **`Enum.ProductPurchaseDecision.PurchaseGranted`** أو **`NotProcessedYet`**، جلب معلومات المنتج بـ **`GetProductInfo(id, Enum.InfoType.Product)`**، ومنع تكرار منح المكافأة عبر **`PurchaseId`** و **`DataStore:UpdateAsync()`**!',
  sections: [
    {
      heading: '1. الفرق عن `Gamepass` + الإنشاء + فتح نافذة الشراء (`PromptProductPurchase`) (00:00 – 04:56)',
      body: `الفرق الجوهري بين نوعَي الشراء بـ Robux:
- **\`Gamepass\`:** يُشترى **مرة واحدة فقط** ويمنح ميزة دائمة.
- **\`Developer Product\`:** يمكن للاعب شراؤه **مرات لا محدودة** (مثل شراء 1000 عملة، إحياء فوري، أو زيادة سرعة المشي \`WalkSpeed += 50\`).
- **الإنشاء:** من \`Game Settings > Monetization > Developer Products\` أنشئ المنتج، احفظ التغييرات لتحصل على \`ProductId\`، وانسخه.
- **فتح نافذة الشراء (في \`LocalScript\`):** نستدعي **\`MarketplaceService:PromptProductPurchase(player, productId)\`** (بدلاً من \`PromptGamePassPurchase\`).`,
      code: `-- داخل LocalScript في StarterPlayerScripts:
local MPS = game:GetService("MarketplaceService")
local player = game.Players.LocalPlayer
local productId = 1756432109

task.wait(2)
MPS:PromptProductPurchase(player, productId)`,
      gameUse: `تُستخدم الـ \`Developer Products\` لكل المشتريات الاستهلاكية والمتكررة: حزم العملات، تخطّي المرحلة (\`Skip Stage\`)، الصناديق العشوائية، والتبرعات!`
    },
    {
      heading: '2. معالجة الشراء على السيرفر (`ProcessReceipt`, `productFunctions`, و `ProductPurchaseDecision`) (04:57 – 16:00)',
      body: `عكس \`Gamepass\` الذي يستخدم حدث \`.PromptGamePassPurchaseFinished\`، تعتمد \`Developer Products\` على دالة ردّ (**\`Callback\`**) واحدة فقط على السيرفر هي **\`MarketplaceService.ProcessReceipt = processReceipt\`**:
1. ننظّم مكافآت كل منتج في جدول **\`productFunctions[productId] = function(receipt, player) ... return true end\`** لتسهيل إدارة عشرات المنتجات.
2. عند الشراء، يمرّر روبلوكس جدول **\`receiptInfo\`** يحتوي \`PlayerId\` و \`ProductId\` و \`PurchaseId\`.
3. نجلب اللاعب بـ \`Players:GetPlayerByUserId(receiptInfo.PlayerId)\`، ننفّذ الدالة المناسبة داخل **\`pcall()\`**، ثم **يجب** أن نُرجع أحد قرارين:
   - **\`Enum.ProductPurchaseDecision.PurchaseGranted\`:** تم تسليم المكافأة بنجاح وأُغلق الإيصال!
   - **\`Enum.ProductPurchaseDecision.NotProcessedYet\`:** حدث خطأ أو لم يُسلَّم المنتج بعد (فيعيد روبلوكس المحاولة لاحقاً ولا يضيع حق اللاعب!).`,
      code: `local MPS = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

local productFunctions = {}
productFunctions[1756432109] = function(receipt, player)
  local hum = player.Character and player.Character:FindFirstChild("Humanoid")
  if hum then
    hum.WalkSpeed += 50
    return true
  end
  return false
end

local function processReceipt(receiptInfo)
  local player = Players:GetPlayerByUserId(receiptInfo.PlayerId)
  if not player then
    return Enum.ProductPurchaseDecision.NotProcessedYet
  end
  local handler = productFunctions[receiptInfo.ProductId]
  local ok, granted = pcall(handler, receiptInfo, player)
  if ok and granted then
    return Enum.ProductPurchaseDecision.PurchaseGranted
  end
  return Enum.ProductPurchaseDecision.NotProcessedYet
end

MPS.ProcessReceipt = processReceipt`,
      warningTip: `مهم جداً: لا تضع أكثر من سكريبت يضبط \`MarketplaceService.ProcessReceipt\`؛ لأن الأخير سيلغي الأول! اجمع كل منتجات لعبتك في سكريبت واحد داخل جدول \`productFunctions\`.`
    },
    {
      heading: '3. جلب معلومات المنتج (`GetProductInfo`) ومنع التكرار بـ `PurchaseId` + `UpdateAsync()` (16:01 – 30:52)',
      body: `لإكمال نظام المشتريات الاحترافي:
- **جلب تفاصيل المنتج:** نستخدم **\`MarketplaceService:GetProductInfo(productId, Enum.InfoType.Product)\`** داخل \`pcall()\` للحصول على الاسم والسعر والوصف لعرضها في متجر لعبتك تلقائياً.
- **حماية الإيصالات بـ \`DataStore\` (\`PurchaseId\` + \`UpdateAsync\`):** كل عملية شراء تحمل معرّفاً فريداً هو **\`receiptInfo.PurchaseId\`**. نكوّن مفتاحاً فريداً \`playerProductKey = userId .. "_" .. receiptInfo.PurchaseId\` ونحفظه في \`DataStore\` عبر **\`UpdateAsync()\`** لنتأكد 100% أن اللاعب لا يحصل على نفس المكافأة مرتين إذا أعاد روبلوكس إرسال نفس الإيصال!`,
      code: `-- جلب معلومات المنتج للعرض في المتجر:
local ok, info = pcall(function()
  return MPS:GetProductInfo(productId, Enum.InfoType.Product)
end)
if ok then
  print(info.Name, info.PriceInRobux)
end

-- مفتاح فريد لكل معاملة شراء لمنع تكرار المكافأة:
local key = receiptInfo.PlayerId .. "_" .. receiptInfo.PurchaseId`,
      techTip: `استخدام \`UpdateAsync\` مع \`receiptInfo.PurchaseId\` هو المعيار الرسمي من روبلوكس لضمان عدم ضياع أو تكرار أي عملية شراء بالـ Robux!`
    }
  ],
  unlocks: [
    {
      id: 'tool-mps-devproduct',
      name: 'MarketplaceService:PromptProductPurchase() & .ProcessReceipt',
      category: 'Services',
      desc: 'فتح نافذة شراء منتج متكرر من العميل ومعالجة الإيصالات على السيرفر عبر دالة `ProcessReceipt` واحدة.',
      example: 'MPS:PromptProductPurchase(player, productId)\nMPS.ProcessReceipt = processReceipt'
    },
    {
      id: 'tool-purchase-decision',
      name: 'Enum.ProductPurchaseDecision (PurchaseGranted / NotProcessedYet)',
      category: 'Data Types',
      desc: 'القرار الإلزامي المُرجَع من `ProcessReceipt` لإبلاغ روبلوكس بنجاح التسليم أو إعادة المحاولة.',
      example: 'return Enum.ProductPurchaseDecision.PurchaseGranted'
    },
    {
      id: 'tool-getproductinfo',
      name: 'MarketplaceService:GetProductInfo(id, Enum.InfoType.Product)',
      category: 'Services',
      desc: 'جلب جدول تفاصيل المنتج (الاسم، السعر، الوصف) داخل `pcall()` لعرضها ديناميكياً في المتجر.',
      example: 'local ok, info = pcall(MPS.GetProductInfo, MPS, id, Enum.InfoType.Product)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `Gamepass` و `Developer Product`؟',
      options: [
        '`Gamepass` يُشترى مرة واحدة فقط، بينما `Developer Product` يمكن شراؤه بشكل متكرر بلا حدود (مثل حزم العملات أو تعزيزات السرعة)',
        '`Developer Product` مجاني دائماً',
        '`Gamepass` يعمل على السيرفر فقط ولا يظهر للاعب',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! الـ `Developer Product` مخصص للمشتريات المتكررة الاستهلاكية، بينما `Gamepass` لمرة واحدة.',
      wrongHint: 'تذكّر مقدمة الفيديو في الدقيقة 0:50!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ماذا يجب أن تُرجع دالة `MarketplaceService.ProcessReceipt` عندما ينجح السيرفر في تسليم المكافأة للاعب؟',
      options: [
        '`true` فقط',
        '`Enum.ProductPurchaseDecision.PurchaseGranted`',
        '`Enum.ProductPurchaseDecision.NotProcessedYet`',
        '`"Success"`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! إرجاع `Enum.ProductPurchaseDecision.PurchaseGranted` يبلغ روبلوكس بأن المعاملة اكتملت وأُعطيت المكافأة.',
      wrongHint: 'تذكّر القيمتين في `Enum.ProductPurchaseDecision` في الدقيقة 13:28!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي خاصية داخل `receiptInfo` تُستخدم مع `UserId` لتكوين مفتاح فريد في `DataStore` يمنع تكرار منح نفس المكافأة؟',
      options: [
        '`receiptInfo.PurchaseId`',
        '`receiptInfo.WalkSpeed`',
        '`receiptInfo.Name`',
        '`receiptInfo.ClockTime`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `receiptInfo.PurchaseId` معرّف فريد لكل عملية شراء، ودمجه مع `PlayerId` يمنع تكرار منح المكافأة.',
      wrongHint: 'تذكّر قسم تتبّع سجل المشتريات في الدقيقة 19:40!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Developer Products',
      prompt: 'طابق كل أداة من الفيديو الثاني والعشرين بدورها الصحيح:',
      items: [
        { label: 'PromptProductPurchase(player, id)', answer: 'فتح نافذة شراء Developer Product من LocalScript' },
        { label: 'MPS.ProcessReceipt = fn', answer: 'دالة Callback على السيرفر لمعالجة إيصالات الشراء وتسليم المكافآت' },
        { label: 'Enum.ProductPurchaseDecision.NotProcessedYet', answer: 'إبلاغ روبلوكس بعدم اكتمال التسليم ليُعيد المحاولة لاحقاً' },
        { label: 'GetProductInfo(id, Enum.InfoType.Product)', answer: 'جلب جدول تفاصيل المنتج (الاسم والسعر والوصف) داخل pcall' }
      ],
      choices: [
        'فتح نافذة شراء Developer Product من LocalScript',
        'دالة Callback على السيرفر لمعالجة إيصالات الشراء وتسليم المكافآت',
        'إبلاغ روبلوكس بعدم اكتمال التسليم ليُعيد المحاولة لاحقاً',
        'جلب جدول تفاصيل المنتج (الاسم والسعر والوصف) داخل pcall'
      ],
      explanation: 'رائع! أتقنت نظام `Developer Products` ومعالجة الإيصالات بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (productFunctions Handler)',
      prompt: `طبّق نمط جدول \`productFunctions\` الذي تعلمته في الفيديو الثاني والعشرين:
- أنشئ جدول \`productFunctions = {}\` وسجّل دالة للمنتج رقم \`101\` تزيد \`game.Players.LocalPlayer.leaderstats.Coins.Value\` بمقدار \`200\` وتُرجع \`true\`.
- استدعِ \`local ok, res = pcall(productFunctions[101])\` وإذا كانت \`ok and res\` اطبع \`"PurchaseGranted"\`.`,
      starterCode: `local productFunctions = {}

-- سجّل productFunctions[101] لإضافة 200 عملة وإرجاع true ثم نفّذها بـ pcall واطبع "PurchaseGranted"
`,
      hint: 'productFunctions[101] = function() game.Players.LocalPlayer.leaderstats.Coins.Value += 200 return true end local ok, res = pcall(productFunctions[101]) if ok and res then print("PurchaseGranted") end',
      validate: (res) => {
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const outOk = res.outputs.some(s => String(s).includes('PurchaseGranted'));
        const missing = [];
        if (coins !== 300) missing.push('زيادة `Coins.Value` بمقدار `200` (ليصبح `300`)');
        if (!outOk) missing.push('طباعة `"PurchaseGranted"` بعد نجاح `pcall`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت نمط `productFunctions` ومعالجة الشراء بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
