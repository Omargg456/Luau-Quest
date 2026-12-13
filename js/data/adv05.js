'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-05'] = {
  id: 'adv-05',
  number: 5,
  title: 'Remote Events — التواصل أحادي الاتجاه (FireServer / FireClient / FireAllClients)',
  videoUrl: 'https://www.youtube.com/watch?v=rxBldFKWaTc',
  summary: 'في الحلقة الخامسة من مسار المحترفين نتعلّم العمود الفقري للتواصل الآمن بين العميل والسيرفر: **`RemoteEvent` (التواصل أحادي الاتجاه)**! نغطّي لماذا نضع الـ `RemoteEvent` في **`ReplicatedStorage`**، ولماذا لا يجب تعديل العملات من العميل (للحماية من الغش والـ Exploiters)، ونتقن أنماط التواصل الثلاثة: **من العميل إلى السيرفر (`:FireServer()` / `.OnServerEvent`)** مع تمرير `player` تلقائياً، و **من السيرفر إلى لاعب واحد (`:FireClient(player, ...)` / `.OnClientEvent`)**، و **من السيرفر إلى جميع اللاعبين (`:FireAllClients(...)`)**، بالإضافة إلى اختبار عدة لاعبين عبر **`Local Server`** في ستوديو!',
  sections: [
    {
      heading: '1. أين نضع `RemoteEvent`؟ ولماذا نحتاجها للحماية (`Security`)؟ (00:00 – 06:27)',
      body: `تذكّر أن بعض الخدمات يراها السيرفر فقط (\`ServerScriptService\`, \`ServerStorage\`) وبعضها يراها العميل فقط (\`StarterGui\`, \`StarterPlayer\`).
- **المكان القياسي للـ \`RemoteEvent\`:** نضعها دائماً داخل **\`ReplicatedStorage\`** لأنها الخدمة المشتركة التي يستطيع **السيرفر والعميل** الوصول إليها معاً!
- **لماذا لا نغيّر العملات مباشرة في \`LocalScript\`؟**
  - أي تعديل على \`Coins.Value\` في العميل يظهر على شاشة اللاعب فقط ولا يُنسخ للسيرفر (\`Server\` يظل يرى القيمة الأصلية \`50\`!).
  - لو سمحنا للعميل بالتحكم المباشر، لاستطاع أي مخترق (\`Exploiter\`) إعطاء نفسه ملايين العملات. لذلك يجب أن يرسل العميل **طلباً عبر \`RemoteEvent\`** ويتولى **السيرفر** التحقق والتنفيذ!`,
      gameUse: `كل نظام شراء في متجر، إطلاق رصاص، أو تفاعل لاعب مع العالم يبدأ بإرسال إشارة \`RemoteEvent\` من العميل إلى السيرفر.`
    },
    {
      heading: '2. من العميل إلى السيرفر (`:FireServer()` → `.OnServerEvent`) وتمرير المعاملات (06:28 – 15:42)',
      body: `لإرسال إشارة من \`LocalScript\` إلى \`Server Script\` (مثلاً عند الضغط على زر \`GiveCurrency\`):
- **في العميل (\`LocalScript\`):** نستدعي **\`remoteEvent:FireServer(arg1, arg2, ...)\`** — ==لا نمرّر \`player\` هنا== لأن روبلوكس يرسله تلقائياً (Implicitly) كأول معامل!
- **في السيرفر (\`Script\`):** نستقبل الإشارة عبر **\`remoteEvent.OnServerEvent:Connect(function(player, arg1, arg2, ...) ... end)\`** — ويجب دائماً أن يكون **\`player\` هو المعامل الأول** متبوعاً ببقية المعاملات المرسلة!`,
      code: `-- في LocalScript (العميل):
local giveCurrency = game.ReplicatedStorage:WaitForChild("GiveCurrency")
button.MouseButton1Click:Connect(function()
  giveCurrency:FireServer(50) -- لا نمرّر player هنا!
end)

-- في Script داخل ServerScriptService (السيرفر):
local giveCurrency = game.ReplicatedStorage.GiveCurrency
giveCurrency.OnServerEvent:Connect(function(player, coinsAmount)
  -- player يصل تلقائياً كأول معامل!
  player.leaderstats.Coins.Value += coinsAmount
end)`,
      warningTip: `الخطأ الأكثر شيوعاً للمبتدئين: نسيان معامل \`player\` الأول في \`.OnServerEvent:Connect(function(player, ...))\` أو تمرير \`LocalPlayer\` يدوياً داخل \`:FireServer()\`!`
    },
    {
      heading: '3. من السيرفر إلى لاعب واحد (`:FireClient`) أو إلى الجميع (`:FireAllClients`) (15:43 – 32:09)',
      body: `لإرسال إشارة في الاتجاه المعاكس (من السيرفر إلى العميل، مثل رسالة ترحيب أو إعلان جولة جديدة):
- **إلى لاعب محدد (\`:FireClient\`):**
  - في السيرفر: **\`greetEvent:FireClient(player, "Hello " .. player.Name)\`** — هنا **\`player\` إلزامي كأول معامل** لتحديد المستلم!
  - في العميل: **\`greetEvent.OnClientEvent:Connect(function(message) ... end)\`** — لا يوجد معامل \`player\` هنا لأن العميل يعرف نفسه بالفعل!
- **إلى جميع اللاعبين معاً (\`:FireAllClients\`):**
  - في السيرفر: **\`announceEvent:FireAllClients("Round starting!")\`** — لا نمرّر \`player\` لأنها تُرسل للجميع بسطر واحد (بدلاً من عمل حلقة \`for\` على كل اللاعبين).
  - في العميل: نستقبلها بنفس الحدث **\`.OnClientEvent\`** تماماً!
- **اختبار عدة لاعبين في ستوديو:** من تبويب \`Test > Clients and Servers\` اختر \`Local Server\` مع \`2 Players\` ثم \`Start\` لمحاكاة سيرفر ولاعبين حقيقيين معاً!`,
      code: `-- في السيرفر (Script):
greetEvent:FireClient(player, "Hello new player: " .. player.Name)
announceEvent:FireAllClients("Global Announcement!")

-- في العميل (LocalScript):
greetEvent.OnClientEvent:Connect(function(message)
  greetingLabel.Text = message
end)
announceEvent.OnClientEvent:Connect(function(msg)
  announcementLabel.Text = msg
  announcementLabel.Visible = true
end)`,
      gameUse: `\`:FireAllClients()\` مثالية لألعاب الجولات (مثل *Murder Mystery 2*) لتحديث شريط حالة الجولة (\`Intermission / Round Starting\`) لجميع اللاعبين في نفس اللحظة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-remote-c2s',
      name: 'RemoteEvent:FireServer() / .OnServerEvent',
      category: 'Architecture',
      desc: 'إرسال إشارة من العميل إلى السيرفر؛ يصل `player` تلقائياً كأول معامل في `.OnServerEvent`.',
      example: '-- Client: event:FireServer(50)\n-- Server: event.OnServerEvent:Connect(function(player, amt) end)'
    },
    {
      id: 'tool-remote-s2c',
      name: 'RemoteEvent:FireClient(player, ...) / .OnClientEvent',
      category: 'Architecture',
      desc: 'إرسال إشارة من السيرفر إلى لاعب محدد (`player` إلزامي كأول معامل في `:FireClient`).',
      example: '-- Server: event:FireClient(player, "Hi!")\n-- Client: event.OnClientEvent:Connect(function(msg) end)'
    },
    {
      id: 'tool-remote-all',
      name: 'RemoteEvent:FireAllClients(...)',
      category: 'Architecture',
      desc: 'بثّ إشارة من السيرفر إلى جميع اللاعبين في السيرفر بسطر واحد (تُستقبل عبر `.OnClientEvent`).',
      example: 'announceEvent:FireAllClients("Round Starting!")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هو المكان القياسي لوضع الـ `RemoteEvent` حتى يتمكن كل من السيرفر والعميل من الوصول إليها؟',
      options: [
        '`ServerStorage`',
        '`ReplicatedStorage`',
        '`ServerScriptService`',
        '`Lighting`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `ReplicatedStorage` مشتركة ويمكن الوصول إليها من السيرفر والعميل معاً، عكس `ServerStorage` و `ServerScriptService` المعزولتين للسيرفر فقط.',
      wrongHint: 'تذكّر الخدمة المشتركة التي وضع فيها الشارح كل الـ `RemoteEvent` في الدقيقة 5:04!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أرسل العميل `giveCurrency:FireServer(50)`. ما هي المعاملات الصحيحة التي يجب أن تستقبلها الدالة في السيرفر داخل `giveCurrency.OnServerEvent:Connect(...)`؟',
      options: [
        '`function(amount)` فقط',
        '`function(player, amount)` (لأن روبلوكس يمرّر `player` تلقائياً كأول معامل)',
        '`function(amount, player)`',
        'لا يمكن تمرير معاملات مع `FireServer`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! عند استدعاء `:FireServer(50)` يضيف روبلوكس `player` تلقائياً كأول معامل في `.OnServerEvent(player, 50)`.',
      wrongHint: 'تذكّر القاعدة الذهبية: `player` يصل دائماً كأول معامل في `OnServerEvent`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أرسل السيرفر إعلاناً عاماً لجميع اللاعبين عبر `announce:FireAllClients("Start!")`. بأي حدث يستقبله كل لاعب في `LocalScript`؟',
      options: [
        '`announce.OnServerEvent`',
        '`announce.OnClientEvent`',
        '`announce.OnAllClientsEvent`',
        '`announce.Triggered`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! كل من `:FireClient()` و `:FireAllClients()` يُستقبلان في العميل بنفس الحدث `.OnClientEvent`.',
      wrongHint: 'تذكّر مراجعة نهاية الفيديو: جانب العميل واحد في كلتا الحالتين!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق اتجاهات RemoteEvent الثلاثة',
      prompt: 'طابق كل دالة من الفيديو الخامس باتجاه التواصل الصحيح:',
      items: [
        { label: 'event:FireServer(arg)', answer: 'من العميل إلى السيرفر (يصل player تلقائياً في OnServerEvent)' },
        { label: 'event:FireClient(player, arg)', answer: 'من السيرفر إلى لاعب محدد واحد (يُستقبل في OnClientEvent)' },
        { label: 'event:FireAllClients(arg)', answer: 'من السيرفر إلى جميع اللاعبين معاً بسطر واحد' },
        { label: 'ReplicatedStorage', answer: 'المجلد المشترك لوضع RemoteEvents بين السيرفر والعميل' }
      ],
      choices: [
        'من العميل إلى السيرفر (يصل player تلقائياً في OnServerEvent)',
        'من السيرفر إلى لاعب محدد واحد (يُستقبل في OnClientEvent)',
        'من السيرفر إلى جميع اللاعبين معاً بسطر واحد',
        'المجلد المشترك لوضع RemoteEvents بين السيرفر والعميل'
      ],
      explanation: 'رائع! أتقنت جميع اتجاهات `RemoteEvent` أحادية الاتجاه.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (RemoteEvent)',
      prompt: `طبّق التواصل عبر \`RemoteEvent\` في \`game.ReplicatedStorage\`:
- أنشئ \`RemoteEvent\` باسم \`"GiveCoins"\` داخل \`game.ReplicatedStorage\`.
- اربط \`GiveCoins.OnServerEvent:Connect(function(player, amount) ... end)\` ليضيف \`amount\` إلى \`player.leaderstats.Coins.Value\`.
- استدعِ \`GiveCoins:FireServer(50)\` لتجربة زيادة العملات من \`100\` إلى \`150\`.`,
      starterCode: `-- أنشئ RemoteEvent باسم GiveCoins في ReplicatedStorage واربط OnServerEvent ثم استدعِ FireServer(50)\n`,
      hint: 'local ev = Instance.new("RemoteEvent") ev.Name = "GiveCoins" ev.Parent = game.ReplicatedStorage ثم اربط ev.OnServerEvent واستدعِ ev:FireServer(50).',
      validate: (res) => {
        const ev = res.services.ReplicatedStorage.FindFirstChild('GiveCoins');
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const evOk = Boolean(ev && ev.ClassName === 'RemoteEvent');
        const coinsOk = coins === 150;
        const missing = [];
        if (!evOk) missing.push('إنشاء `RemoteEvent` باسم `"GiveCoins"` في `ReplicatedStorage`');
        if (!coinsOk) missing.push('ربط `OnServerEvent` واستدعاء `:FireServer(50)` ليصبح `Coins == 150`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت التواصل الآمن عبر `RemoteEvent` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
