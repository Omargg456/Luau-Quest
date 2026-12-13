'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-06'] = {
  id: 'adv-06',
  number: 6,
  title: 'Remote Functions — التواصل ثنائي الاتجاه (InvokeServer / OnServerInvoke)',
  videoUrl: 'https://www.youtube.com/watch?v=cwMMFL-ZtFY',
  summary: 'في الحلقة السادسة من مسار المحترفين نوسّع معرفتنا بالتواصل بين العميل والسيرفر عبر **`RemoteFunction` (التواصل ثنائي الاتجاه — Two-Way Communication)**! نغطّي كيف يرسل العميل طلباً بـ **`:InvokeServer(...)`** وينتظر **نتيجة مُرجَعة (`return`)** من السيرفر عبر **`OnServerInvoke = function(player, ...)`**، والفرق الجوهري بين **الحدث (`Event` بـ `:Connect()`)** و **دالة الاستدعاء (`Callback` بـ `= function()`)**، ولماذا نقتصر على اتجاه `Client -> Server -> Client`، ونختم ببناء **نظام متجر أدوات متكامل (`Tools Shop System`)** مع `ServerStorage` و `:Clone()`!',
  sections: [
    {
      heading: '1. التواصل ثنائي الاتجاه (`:InvokeServer()` و `.OnServerInvoke`) (00:00 – 15:52)',
      body: `في الدرس السابق تعلمنا أن \`RemoteEvent\` تواصل **أحادي الاتجاه** (تُرسل إشارة دون انتظار رد). أما **\`RemoteFunction\`** (تُوضع أيضاً في \`ReplicatedStorage\`) فتوفّر تواصلاً **ثنائي الاتجاه**:
- **في العميل (\`LocalScript\`):** نستدعي **\`local success = buyRemote:InvokeServer(arg1, ...)\`** — يتوقف الكود في هذا السطر مؤقتاً بانتظار رد السيرفر (\`return\`) ثم يخزّن النتيجة في المتغير \`success\`.
- **في السيرفر (\`Script\`):** لا نستخدم \`:Connect()\`! بل نُسند دالة مباشرة إلى **\`buyRemote.OnServerInvoke = function(player, ...)\`** (لاحظ عدم وجود قوس إغلاق \`)\` بعد \`end\`!) ونعيد النتيجة بكلمة **\`return\`**!`,
      code: `-- في السيرفر (Script داخل ServerScriptService):
local buyRemote = game.ReplicatedStorage.BuyButton

buyRemote.OnServerInvoke = function(player)
  local coins = player.leaderstats.Coins
  if coins.Value >= 50 then
    coins.Value -= 50
    return true -- إعادة النتيجة للعميل!
  end
  return false
end

-- في العميل (LocalScript داخل ScreenGui):
local buyRemote = game.ReplicatedStorage:WaitForChild("BuyButton")
buyButton.MouseButton1Click:Connect(function()
  local purchaseSuccessful = buyRemote:InvokeServer()
  if purchaseSuccessful then
    promptLabel.Text = "Purchase Successful!"
  else
    promptLabel.Text = "Purchase Failed!"
  end
end)`,
      warningTip: `تذكّر فرق الصياغة المهم: في \`RemoteFunction\` نكتب \`remote.OnServerInvoke = function(player) ... end\` (بدون \`:Connect(\` وبدون قوس \`)\` بعد \`end\`)!`
    },
    {
      heading: '2. الفرق بين `Event` و `Callback` + لماذا نتجنّب `InvokeClient`؟ (15:53 – 19:20)',
      body: `سؤالان جوهريان لكل مطوّر محترف في روبلوكس:
- **الفرق بين الحدث (\`Event\`) ودالة الاستدعاء (\`Callback\`):**
  - **\`Event\`** (مثل \`OnServerEvent\` أو \`Touched\`): إشارة يمكن أن تتكرر عدة مرات متتالية ولا ينتظر المُرسِل أي نتيجة منها؛ لذلك نربطها بـ \`:Connect()\`.
  - **\`Callback\`** (مثل \`OnServerInvoke\`): دالة واحدة فقط تُستدعى وتعيد نتيجة (\`return\`) ينتظرها الطرف المُستدعي قبل إكمال سطوره التالية؛ لذلك نُسندها بـ \`= function()\`.
- **لماذا نُحذّر من \`Server -> Client -> Server\` (\`:InvokeClient()\`)؟** لأن السيرفر يملك بالفعل كل البيانات الموثوقة، والاعتماد على رد من جهاز العميل قد يُجمّد السيرفر للأبد إذا غادر اللاعب أو تلاعب بالرد! إذا أراد السيرفر إبلاغ العميل بشيء، نستخدم \`RemoteEvent:FireClient()\` فقط.`,
      techTip: `الاستخدام الذهبي للـ \`RemoteFunction\` هو دائماً في اتجاه **\`Client -> Server -> Client\`** (طلب من اللاعب ← تحقق وتنفيذ في السيرفر ← إعادة نتيجة \`true/false\` أو بيانات لتحديث واجهة اللاعب).`
    },
    {
      heading: '3. تحدي نهاية الفيديو: بناء نظام متجر أدوات (`Tools Shop System`) (19:21 – 31:08)',
      body: `نجمع كل ما تعلمناه (الأدوات + \`ServerStorage\` + \`RemoteFunction\` + \`:Clone()\`) لبناء متجر حقيقي:
1. نضع الأدوات القابلة للشراء (\`Sword\`, \`Flashlight\`, \`Knife\`) داخل **\`ServerStorage\`** (آمنة ولا يراها العميل).
2. عند ضغط زر الشراء في العميل، نرسل اسم الأداة وسعرها عبر \`buyRemote:InvokeServer("Sword", 10)\`.
3. في السيرفر: نتحقق من \`coins.Value >= toolPrice\`، نخصم السعر، نبحث عن الأداة في \`ServerStorage:FindFirstChild(toolName)\`، ثم **ننسخها بـ \`tool:Clone()\`** ونضع النسخة في **\`player.Backpack\`**، وأخيراً نُرجع \`true\` للعميل ليحدّث واجهة المتجر!`,
      code: `buyRemote.OnServerInvoke = function(player, toolName, toolPrice)
  local coins = player.leaderstats.Coins
  if coins.Value >= toolPrice then
    local tool = game.ServerStorage:FindFirstChild(toolName)
    if tool then
      coins.Value -= toolPrice
      local clonedTool = tool:Clone()
      clonedTool.Parent = player.Backpack
      return true
    end
  end
  return false
end`,
      gameUse: `في الألعاب الحقيقية للأمان الأقصى، احتفظ بجدول الأسعار داخل السيرفر (لا تثق بسعر يُرسله العميل!) وتحقق منه دائماً على السيرفر.`
    }
  ],
  unlocks: [
    {
      id: 'tool-remotefunction-invoke',
      name: 'RemoteFunction:InvokeServer() / .OnServerInvoke',
      category: 'Architecture',
      desc: 'تواصل ثنائي الاتجاه (`Client -> Server -> Client`) يرسل طلباً وينتظر نتيجة مُرجَعة (`return`) من السيرفر.',
      example: '-- Server: rf.OnServerInvoke = function(player, item) return true end\n-- Client: local ok = rf:InvokeServer("Sword")'
    },
    {
      id: 'tool-event-vs-callback',
      name: 'Event (:Connect) vs Callback (= function)',
      category: 'Architecture',
      desc: 'الأحداث تُربط بـ `:Connect()` ولا تُرجع قيماً، أما الـ Callback فتُسند بـ `= function()` وتعيد قيمة بـ `return`.',
      example: 'rf.OnServerInvoke = function(player)\n  return player.leaderstats.Coins.Value\nend'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الصياغة **الصحيحة 100%** لاستقبال استدعاء `RemoteFunction` على السيرفر؟',
      options: [
        '`buyRemote.OnServerInvoke:Connect(function(player) return true end)`',
        '`buyRemote.OnServerInvoke = function(player) return true end`',
        '`buyRemote.OnServerEvent = function(player) return true end`',
        '`buyRemote:FireServer(function(player) end)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `OnServerInvoke` هي Callback وليست Event، لذلك نُسند لها الدالة بـ `= function(player) ... end` بدون `:Connect()`.',
      wrongHint: 'تذكّر الفرق بين صياغة `Event` وصياغة `Callback` في الدقيقة 8:30!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `RemoteEvent` و `RemoteFunction`؟',
      options: [
        '`RemoteEvent` تواصل أحادي الاتجاه لا ينتظر رداً، أما `RemoteFunction` فتواصل ثنائي الاتجاه ينتظر قيمة مُرجَعة (`return`)',
        '`RemoteFunction` تعمل بدون `ReplicatedStorage`',
        '`RemoteEvent` تُرجع قيمة `Boolean` دائماً',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `RemoteFunction` تتيح للعميل استدعاء السيرفر عبر `:InvokeServer()` وانتظار النتيجة المُرجَعة (`return`).',
      wrongHint: 'تذكّر عنواني الفيديو الخامس والسادس: One-Way vs Two-Way Communication!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في تحدي نظام المتجر، أين وضع الشارح الأدوات الأصلية (`Sword`, `Flashlight`, `Knife`) قبل نسخها بـ `:Clone()` إلى حقيبة اللاعب؟',
      options: [
        'داخل `StarterGui`',
        'داخل `ServerStorage`',
        'داخل `Lighting`',
        'داخل `Workspace`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `ServerStorage` هي المكان الآمن لحفظ الأدوات والنماذج التي ينسخها السيرفر للاعبين عند الشراء.',
      wrongHint: 'تذكّر الخدمة الخاصة بالسيرفر التي نقل إليها الشارح الأدوات في الدقيقة 21:41!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مفاهيم RemoteFunction',
      prompt: 'طابق كل عنصر من الفيديو السادس بدوره الصحيح:',
      items: [
        { label: 'rf:InvokeServer(arg)', answer: 'إرسال طلب من العميل للسيرفر وانتظار النتيجة المُرجَعة' },
        { label: 'rf.OnServerInvoke = fn', answer: 'دالة Callback على السيرفر تعالج الطلب وتعيد نتيجة بـ return' },
        { label: 'tool:Clone()', answer: 'إنشاء نسخة من الأداة في ServerStorage لوضعها في Backpack' },
        { label: 'Server -> Client -> Server', answer: 'اتجاه غير مُوصى به؛ نستخدم RemoteEvent:FireClient بدلاً منه' }
      ],
      choices: [
        'إرسال طلب من العميل للسيرفر وانتظار النتيجة المُرجَعة',
        'دالة Callback على السيرفر تعالج الطلب وتعيد نتيجة بـ return',
        'إنشاء نسخة من الأداة في ServerStorage لوضعها في Backpack',
        'اتجاه غير مُوصى به؛ نستخدم RemoteEvent:FireClient بدلاً منه'
      ],
      explanation: 'رائع! أتقنت `RemoteFunction` ونظام المتجر بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (RemoteFunction Shop)',
      prompt: `طبّق نظام شراء بـ \`RemoteFunction\`:
- أنشئ \`RemoteFunction\` باسم \`"BuyItem"\` داخل \`game.ReplicatedStorage\`.
- اضبط \`BuyItem.OnServerInvoke = function(player, price) ... end\` ليتحقق من \`player.leaderstats.Coins.Value >= price\`؛ إذا نجح يخصم \`price\` ويُرجع \`true\`، وإلا يُرجع \`false\`.
- استدعِ \`local ok = BuyItem:InvokeServer(40)\` واطبع \`ok\`.`,
      starterCode: `-- أنشئ BuyItem في ReplicatedStorage واضبط OnServerInvoke ثم اختبره بـ InvokeServer(40)\n`,
      hint: 'local rf = Instance.new("RemoteFunction") rf.Name = "BuyItem" rf.Parent = game.ReplicatedStorage ثم rf.OnServerInvoke = function(player, price) ... end ثم local ok = rf:InvokeServer(40) print(ok)',
      validate: (res) => {
        const rf = res.services.ReplicatedStorage.FindFirstChild('BuyItem');
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const rfOk = Boolean(rf && rf.ClassName === 'RemoteFunction' && typeof rf.OnServerInvoke === 'function');
        const coinsOk = coins === 60;
        const outOk = res.outputs.some(s => String(s).trim() === 'true');
        const missing = [];
        if (!rfOk) missing.push('إنشاء `RemoteFunction` باسم `"BuyItem"` وضبط `OnServerInvoke`');
        if (!coinsOk) missing.push('خصم `40` من `Coins` ليصبح `60`');
        if (!outOk) missing.push('طباعة نتيجة `InvokeServer(40)` (`true`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت نظام شراء ثنائي الاتجاه بـ `RemoteFunction` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
