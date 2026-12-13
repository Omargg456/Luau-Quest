'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-30'] = {
  id: 'adv-30',
  number: 30,
  title: 'Subscriptions — الاشتراكات الشهرية ومنح/سحب المزايا (MarketplaceService & RemoteFunction)',
  videoUrl: 'https://www.youtube.com/watch?v=rmLBSnxGXQA',
  summary: 'في الحلقة الثلاثين من مسار المحترفين نتعلّم نظام **الاشتراكات الشهرية (`Subscriptions`)** الذي يتيح للمطور كسب `Robux` بشكل شهري متكرر مقابل مزايا مستمرة (مثل فتح قاعة VIP تتقفل تلقائياً عند إلغاء الاشتراك)! نغطّي إنشاء الاشتراك وتفعيله من `Creator Hub > Monetization > Subscriptions` (يتطلب توثيق الهاتف أو الهوية)، لماذا يكون معرّف الاشتراك **`SubscriptionId` نصاً (`String` مثل `"EXP-..."`)** وليس رقماً، فتح نافذة الاشتراك من `LocalScript` بـ **`MarketplaceService:PromptSubscriptionPurchase(player, subId)`**، فحص حالة الاشتراك على السيرفر بـ **`MarketplaceService:GetUserSubscriptionStatusAsync(player, subId)`** داخل **`pcall()`** مع حدث **`Players.UserSubscriptionStatusChanged`**، وأخيراً الحل الاحترافي لجعل مزايا مثل **باب VIP محلية لكل مشترك فقط** عبر **`RemoteFunction`** و **`PromptSubscriptionPurchaseFinished`**!',
  sections: [
    {
      heading: '1. إنشاء الاشتراك وتفعيله + فتح نافذة الشراء (`PromptSubscriptionPurchase`) (00:00 – 09:35)',
      body: `الاشتراكات (\`Subscriptions\`) هي طريقة الربح الثالثة في روبلوكس إلى جانب \`Gamepasses\` (شراء لمرة واحدة) و \`Developer Products\` (شراء متكرر عند الطلب):
- **الإعداد في \`Creator Hub\`:** بعد نشر اللعبة (مع توثيق الهاتف أو الهوية في حسابك)، من \`Monetization > Subscriptions\` أنشئ الاشتراك، اختر السعر الشهري (\`$2.99\` إلى \`$14.99\`) ونوع المنتج (\`Durable\`, \`Consumable\`, أو \`Currency\`)، ثم ==لا تنسَ تفعيل الاشتراك (\`Active\`)== ونسخ الـ \`Subscription ID\`.
- **انتبه لنوع المعرّف (\`subId\`):** على عكس \`Gamepass\` و \`Dev Product\`، معرّف الاشتراك يبدأ بـ \`"EXP-..."\` لذلك **يجب وضعه بين علامتي تنصيص كـ \`String\`**!
- **فتح نافذة الاشتراك (في \`LocalScript\`):** نستدعي **\`MarketplaceService:PromptSubscriptionPurchase(player, subId)\`**!`,
      code: `-- داخل LocalScript (في StarterGui أو StarterPlayerScripts):
local MPS = game:GetService("MarketplaceService")
local player = game.Players.LocalPlayer
local subId = "EXP-1234567890123456789" -- String وليس Number!

task.wait(5)
MPS:PromptSubscriptionPurchase(player, subId)`,
      warningTip: `تذكّر دائماً: معرّف الاشتراك (\`subId\`) يُكتب **كنص (\`String\`)** بين علامتي تنصيص لأنه يبدأ بـ \`EXP-\`، ويجب تحويل حالة الاشتراك إلى \`Active\` قبل اختباره!`
    },
    {
      heading: '2. منح وسحب المزايا على السيرفر (`GetUserSubscriptionStatusAsync` & `UserSubscriptionStatusChanged`) (09:36 – 17:46)',
      body: `للتحقق من اشتراك اللاعب عند دخوله (\`PlayerAdded\`) وعند تغيّر حالة اشتراكه أثناء اللعب:
- نستخدم **\`MarketplaceService:GetUserSubscriptionStatusAsync(player, subId)\`** داخل **\`pcall()\`**؛ وتُرجع جدول \`response\` يحتوي على الخاصية المنطقية **\`response.IsSubscribed\`** (\`true\` لمنح المزايا، و \`false\` لسحبها عند انتهاء الاشتراك!).
- لالتقاط الاشتراك أو الإلغاء حياً أثناء اللعب على السيرفر، نربط حدث **\`Players.UserSubscriptionStatusChanged:Connect(function(player, changedSubId)\`** ونتحقق من \`changedSubId == subId\` ثم نستدعي دالة الفحص \`checkSubStatus(player, subId)\`!`,
      code: `local MPS = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local subId = "EXP-1234567890123456789"

local function checkSubStatus(player, subscriptionId)
  local ok, response = pcall(function()
    return MPS:GetUserSubscriptionStatusAsync(player, subscriptionId)
  end)
  if not ok then
    warn("Failed to check subscription status")
    return
  end
  if response.IsSubscribed then
    print("Grant benefits to", player.Name)
  else
    print("Revoke benefits from", player.Name)
  end
end

Players.PlayerAdded:Connect(function(player)
  checkSubStatus(player, subId)
end)

Players.UserSubscriptionStatusChanged:Connect(function(player, changedSubId)
  if changedSubId == subId then
    checkSubStatus(player, changedSubId)
  end
end)`,
      techTip: `لا تنسَ وضع \`return\` داخل \`if not ok then ... return end\` حتى لا يحاول الكود قراءة \`response.IsSubscribed\` إذا فشل الـ \`pcall()\`!`
    },
    {
      heading: '3. الحل الاحترافي: جعل باب الـ VIP محلياً لكل مشترك فقط (`RemoteFunction` + Client) (17:47 – 27:32)',
      body: `مشكلة مهمة جداً: إذا أخفيت \`VIPDoor\` (\`Transparency = 1, CanCollide = false\`) من **\`Server Script\`** عند اشتراك لاعب واحد، فسيختفي الباب **لجميع اللاعبين في السيرفر** حتى غير المشتركين!
- **الحل المعماري النظيف:**
  1. نضع **\`RemoteFunction\`** باسم \`GetUserSubStatus\` في \`ReplicatedStorage\`.
  2. على **السيرفر**: يستقبل \`OnServerInvoke(player, subscriptionId)\`، يفحص \`GetUserSubscriptionStatusAsync\` داخل \`pcall()\`، ويُرجع \`response.IsSubscribed\` (\`true\` أو \`false\`) للعميل فقط!
  3. على **العميل (\`LocalScript\`)**: يستدعي \`GetUserSubStatus:InvokeServer(subId)\` عند الدخول وعند حدث **\`MarketplaceService.PromptSubscriptionPurchaseFinished\`**، ويخفي \`VIPDoor\` محلياً على جهاز المشترك وحده!`,
      code: `-- 1. في Server Script:
local getSubRF = game.ReplicatedStorage:WaitForChild("GetUserSubStatus")
getSubRF.OnServerInvoke = function(player, subscriptionId)
  local ok, res = pcall(function()
    return MPS:GetUserSubscriptionStatusAsync(player, subscriptionId)
  end)
  return ok and res.IsSubscribed or false
end

-- 2. في LocalScript:
local function updateDoor()
  local isSub = getSubRF:InvokeServer(subId)
  vipDoor.Transparency = isSub and 1 or 0
  vipDoor.CanCollide = not isSub
end
updateDoor()
MPS.PromptSubscriptionPurchaseFinished:Connect(updateDoor)`,
      gameUse: `هذا النمط (\`RemoteFunction\` يسأل السيرفر + تعديل \`CanCollide\` محلياً في \`LocalScript\`) هو الطريقة الصحيحة لكل أبواب الـ VIP والمناطق الخاصة في ألعاب روبلوكس!`
    }
  ],
  unlocks: [
    {
      id: 'tool-mps-subscription',
      name: 'MarketplaceService (:PromptSubscriptionPurchase / :GetUserSubscriptionStatusAsync)',
      category: 'Services',
      desc: 'فتح نافذة الاشتراك الشهري من العميل وفحص حالة الاشتراك (`response.IsSubscribed`) على السيرفر داخل `pcall()`.',
      example: 'MPS:PromptSubscriptionPurchase(player, "EXP-12345")'
    },
    {
      id: 'tool-sub-status-events',
      name: 'UserSubscriptionStatusChanged & PromptSubscriptionPurchaseFinished',
      category: 'Events',
      desc: 'التقاط تغيّر حالة الاشتراك حياً على السيرفر أو انتهاء نافذة الاشتراك على العميل لتحديث المزايا فوراً.',
      example: 'Players.UserSubscriptionStatusChanged:Connect(function(plr, subId) end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هو نوع البيانات الصحيح لمعرّف الاشتراك (`SubscriptionId`) عند كتابته في الكود؟',
      options: [
        'رقم (`Number`) مثل `123456`',
        'نص (`String`) بين علامتي تنصيص مثل `"EXP-123456..."` لأنه يبدأ ببادئة `EXP-`',
        '`Boolean` (`true`/`false`)',
        '`Vector3`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! معرّف الاشتراك يبدأ بـ `EXP-` ولذلك يجب تمريره كـ `String`.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 8:30 عند لصق `subId`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الخاصية المنطقية التي نفحصها داخل الجدول المُرجَع من `MarketplaceService:GetUserSubscriptionStatusAsync(player, subId)`؟',
      options: [
        '`response.IsSubscribed`',
        '`response.HasBadge`',
        '`response.WalkSpeed`',
        '`response.PurchaseGranted`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `response.IsSubscribed` تُرجع `true` إذا كان اشتراك اللاعب نشطاً و `false` خلاف ذلك.',
      wrongHint: 'تذكّر الشرط داخل دالة `checkSubStatus` في الدقيقة 12:14!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا نقل الشارح إخفاء `VIPDoor` إلى `LocalScript` باستخدام `RemoteFunction` بدلاً من إخفائه مباشرة من `Server Script`؟',
      options: [
        'لأن إخفاء الباب من السيرفر سيفتحه لجميع اللاعبين في السيرفر حتى غير المشتركين، أما عبر `LocalScript` فيُفتح للمشترك وحده',
        'لأن `CanCollide` لا يعمل على السيرفر',
        'لأن `ServerScriptService` لا يرى `Workspace`',
        'لتقليل حجم الباب فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! التغيير على السيرفر ينتشر لكل اللاعبين، بينما التحقق على السيرفر عبر `RemoteFunction` والتعديل في `LocalScript` يفتح الباب للمشترك فقط.',
      wrongHint: 'تذكّر اختبار اللاعبَين في `Local Server` في الدقيقة 18:11!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Subscriptions',
      prompt: 'طابق كل أداة من الفيديو الثلاثين بوظيفتها الصحيحة:',
      items: [
        { label: 'PromptSubscriptionPurchase(player, subId)', answer: 'فتح نافذة الاشتراك الشهري على شاشة اللاعب من LocalScript' },
        { label: 'GetUserSubscriptionStatusAsync(player, subId)', answer: 'فحص حالة اشتراك اللاعب على السيرفر داخل pcall' },
        { label: 'Players.UserSubscriptionStatusChanged', answer: 'حدث على السيرفر يعمل عند تغيّر حالة اشتراك اللاعب' },
        { label: 'RemoteFunction (GetUserSubStatus)', answer: 'إرجاع response.IsSubscribed من السيرفر إلى LocalScript بأمان' }
      ],
      choices: [
        'فتح نافذة الاشتراك الشهري على شاشة اللاعب من LocalScript',
        'فحص حالة اشتراك اللاعب على السيرفر داخل pcall',
        'حدث على السيرفر يعمل عند تغيّر حالة اشتراك اللاعب',
        'إرجاع response.IsSubscribed من السيرفر إلى LocalScript بأمان'
      ],
      explanation: 'رائع! أتقنت نظام الاشتراكات الشهرية (`Subscriptions`) بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Local VIP Door Subscription)',
      prompt: `طبّق منطق فتح/إغلاق \`VIPDoor\` بناءً على حالة الاشتراك:
- لديك \`local part = game.Workspace.Part\` و \`local isSubscribed = true\`.
- إذا كان \`isSubscribed\` صحيحاً، اجعل \`part.Transparency = 1\` و \`part.CanCollide = false\` واطبع \`"VIP Unlocked!"\`.`,
      starterCode: `local part = game.Workspace.Part
local isSubscribed = true

-- إذا كان isSubscribed صحيحاً افتح الباب (Transparency = 1, CanCollide = false) واطبع "VIP Unlocked!"
`,
      hint: 'if isSubscribed then part.Transparency = 1 part.CanCollide = false print("VIP Unlocked!") end',
      validate: (res) => {
        const p = res.workspace.Part;
        const doorOk = Boolean(p && p.Transparency === 1 && p.CanCollide === false);
        const outOk = res.outputs.some(s => String(s).includes('VIP Unlocked!'));
        if (doorOk && outOk) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! فتحت باب الـ VIP للمشترك بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من ضبط `Transparency = 1` و `CanCollide = false` وطباعة `"VIP Unlocked!"`.' };
      }
    }
  ]
};
