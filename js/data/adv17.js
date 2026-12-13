'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-17'] = {
  id: 'adv-17',
  number: 17,
  title: 'DataStore — حفظ بيانات اللاعبين والحماية بـ pcall() و Scopes',
  videoUrl: 'https://www.youtube.com/watch?v=TIZ3qsCX5S0',
  summary: 'في الحلقة السابعة عشرة من مسار المحترفين نتعلّم أهم نظام في أي لعبة حقيقية على روبلوكس: **`DataStoreService`** لحفظ تقدّم اللاعبين بين جلسات اللعب (على **السيرفر `Script` فقط**)! نغطّي تفعيل **`Enable Studio Access to API Services`** بعد نشر اللعبة، الوصول إلى المخازن عبر **`GetDataStore(name, scope)`**، الدوال الخمس (**`SetAsync`, `GetAsync`, `IncrementAsync`, `RemoveAsync`, `UpdateAsync`**)، حماية كل طلب شبكي بـ **`pcall()`** لمنع ضياع البيانات وتوقف السكريبت عند تعثّر السيرفر، استخدام **`player.UserId`** كمفتاح دائم بدل اسم اللاعب، تنظيم البيانات بالـ **`Scopes`** والجداول، ونصائح الأداء وتجنّب الـ `Throttling`!',
  sections: [
    {
      heading: '1. الإعداد والدوال الأساسية (`SetAsync`, `GetAsync`, `IncrementAsync`, `RemoveAsync`) (00:00 – 17:08)',
      body: `يُخزِّن \`DataStore\` البيانات على سيرفرات روبلوكس على شكل **قاموس (\`Key -> Value\`)** ولا يعمل إلا من **السيرفر (\`Script\` في \`ServerScriptService\`)**:
- **تفعيل الاختبار في ستوديو:** انشر اللعبة أولاً (\`File > Publish to Roblox\`)، ثم من \`Game Settings > Security\` فعّل **\`Enable Studio Access to API Services\`**.
- **الدوال الأربع الأساسية:**
  - **\`:SetAsync(key, value)\`:** حفظ أو استبدال قيمة المفتاح.
  - **\`:GetAsync(key)\`:** استرجاع القيمة المحفوظة للمفتاح (أو \`nil\` إن لم تكن موجودة).
  - **\`:IncrementAsync(key, delta)\`:** زيادة أو إنقاص قيمة **رقمية** بمقدار \`delta\` (مثلاً \`+5\` أو \`-5\`).
  - **\`:RemoveAsync(key)\`:** حذف المفتاح وقيمته نهائياً من الـ DataStore (يعود \`nil\`).`,
      code: `local DataStoreService = game:GetService("DataStoreService")
local playerCoins = DataStoreService:GetDataStore("PlayerCoins")

playerCoins:SetAsync("User_1001", 50)
local coins = playerCoins:GetAsync("User_1001")
print("Saved coins:", coins) -- 50`,
      warningTip: `تذكّر دائماً: \`DataStoreService\` يعمل على **السيرفر فقط** ولا يمكن استدعاؤه أبداً من \`LocalScript\`!`
    },
    {
      heading: '2. الحماية الإلزامية بـ `pcall()` + الفرق بين `SetAsync()` و `UpdateAsync()` (17:09 – 31:27)',
      body: `التواصل مع سيرفرات روبلوكس قد يفشل مؤقتاً بسبب الشبكة؛ وإذا فشل بدون حماية سيتوقف السكريبت وقد تضيع بيانات اللاعب!
- **الحل — \`pcall(function() ... end)\` (Protected Call):** يلتقط الأخطاء بأمان ويُرجع قيمتين:
  1. **\`success\`** (\`true\` عند النجاح، \`false\` عند الفشل).
  2. **\`result\`** (البيانات المُرجَعة عند النجاح، أو **رسالة الخطأ \`errorMessage\`** عند الفشل).
- **\`SetAsync()\` مقابل \`UpdateAsync(key, transformFn)\`:**
  - \`SetAsync\` أسرع وأبسط لكنه يستبدل القيمة مباشرة دون فحص القيمة القديمة (قد يسبّب تضارباً لو حدث طلبا حفظ في نفس اللحظة).
  - \`UpdateAsync\` يمرّر القيمة القديمة لدالة \`Callback\` (\`function(oldValue) return newValue end\`) ويعيد المحاولة تلقائياً لضمان اتساق وأمان البيانات!`,
      code: `local success, currentCoins = pcall(function()
  return playerCoins:GetAsync("User_1001")
end)

if success then
  print("Loaded safely:", currentCoins)
else
  warn("DataStore error:", currentCoins)
end

-- التحديث الآمن عبر UpdateAsync:
local ok, updated = pcall(function()
  return playerCoins:UpdateAsync("User_1001", function(oldVal)
    return (oldVal or 0) + 50
  end)
end)`,
      techTip: `اجعلها عادة دائمة: **لا تستدعِ أي دالة \`Async\` في \`DataStoreService\` بدون تغليفها بـ \`pcall()\`!**`
    },
    {
      heading: '3. الـ `Scopes` + لماذا نستخدم `player.UserId`؟ + نصائح الأداء (31:28 – 46:59)',
      body: `لتنظيم بيانات لعبتك باحترافية وتجنّب الأخطاء الشائعة:
- **لماذا \`player.UserId\` وليس \`player.Name\`؟** ==لأن اللاعب يستطيع تغيير اسمه في روبلوكس (بـ 1000 Robux)==، فلو حفظت بياناته باسمه سيخسر كل تقدّمه عند تغيير الاسم! أما **\`player.UserId\`** فثابت لا يتغير أبداً!
- **التنظيم بالـ \`Scopes\`:** يمكنك تمرير معامل ثانٍ لـ \`GetDataStore("PlayerInventory", "Coins")\` لتقسيم المخزن إلى نطاقات فرعية منظّمة.
- **تجنّب الـ \`Throttling\` (الاختناق):** لا تستدعِ \`SetAsync\` في كل مرة يلتقط فيها اللاعب عملة واحدة! بدلاً من ذلك احفظ البيانات عند خروج اللاعب أو دورياً كل 60 ثانية، واجمع البيانات المترابطة في **جدول واحد (\`Table\`)** لتقليل عدد الطلبات!`,
      code: `local DataStoreService = game:GetService("DataStoreService")
local coinsStore = DataStoreService:GetDataStore("PlayerInventory", "Coins")

game.Players.PlayerAdded:Connect(function(player)
  local key = tostring(player.UserId)
  local ok, saved = pcall(function()
    return coinsStore:GetAsync(key)
  end)
  if ok and saved then
    player.leaderstats.Coins.Value = saved
  end
end)`,
      gameUse: `حفظ بيانات اللاعب (العملات، المستوى، الحقيبة) داخل **جدول واحد** مرتبط بـ \`player.UserId\` يحمي لعبتك من قيود الطلبات (\`Rate Limits\`) ويبقي كودك نظيفاً وسريعاً!`
    }
  ],
  unlocks: [
    {
      id: 'tool-datastore-async',
      name: 'DataStoreService (:GetAsync / :SetAsync / :UpdateAsync)',
      category: 'Services',
      desc: 'حفظ واسترجاع وتحديث بيانات اللاعبين الدائمة على سيرفرات روبلوكس (يعمل على السيرفر فقط).',
      example: 'local ds = game:GetService("DataStoreService"):GetDataStore("Coins")\nds:SetAsync(tostring(player.UserId), 100)'
    },
    {
      id: 'tool-pcall-protection',
      name: 'pcall() — Protected Call',
      category: 'Functions',
      desc: 'تنفيذ الأكواد الحساسة (مثل طلبات DataStore) بأمان وإرجاع `(success, resultOrError)` لمنع توقف السكريبت.',
      example: 'local ok, data = pcall(function() return ds:GetAsync(key) end)'
    },
    {
      id: 'tool-datastore-userid-scopes',
      name: 'player.UserId Keys & DataStore Scopes',
      category: 'Architecture',
      desc: 'استخدام `player.UserId` الثابت كمفتاح دائم، وتنظيم المخازن بـ `Scopes` والجداول لتجنّب `Throttling`.',
      example: 'DataStoreService:GetDataStore("PlayerData", "Coins")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا يجب استخدام `player.UserId` كمفتاح (`Key`) في `DataStore` بدلاً من `player.Name`؟',
      options: [
        'لأن اللاعب يستطيع تغيير اسمه في روبلوكس، أما `player.UserId` فثابت لا يتغير أبداً',
        'لأن `DataStore` لا يقبل نصوصاً كمفاتيح',
        'لأن `player.Name` يعمل في `LocalScript` فقط',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! إذا غيّر اللاعب اسمه في روبلوكس فسيخسر بياناته لو كانت محفوظة باسمه، بينما `player.UserId` دائم وثابت.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 38:07 حول تغيير الاسم في روبلوكس!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي القيمتان اللتان تُرجعهما دالة `pcall(function() ... end)`؟',
      options: [
        '`(player, coins)`',
        '`(success, resultOrErrorMessage)` — قيمة `Boolean` لنجاح التنفيذ، تليها النتيجة أو رسالة الخطأ',
        'ترجع رقماً عشوائياً فقط',
        'لا تُرجع أي قيمة'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `pcall()` تحمي السكريبت من التوقف وتُرجع `success` (`true`/`false`) متبوعة بالنتيجة أو رسالة الخطأ.',
      wrongHint: 'تذكّر قسم `pcall` في الدقيقة 20:16!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لتجنّب اختناق طلبات السيرفر (`Throttling`) في `DataStore`، ما هي الممارسة الأفضل؟',
      options: [
        'استدعاء `SetAsync` في كل مرة يجمع فيها اللاعب عملة واحدة',
        'حفظ البيانات عند خروج اللاعب أو دورياً (مثلاً كل 60 ثانية) وتجميع البيانات المترابطة في جدول واحد',
        'إنشاء 50 `DataStore` منفصلاً لكل لاعب',
        'تشغيل `DataStore` داخل `LocalScript`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! تقليل عدد طلبات الحفظ وتجميع البيانات في جدول واحد يمنع الـ `Throttling` ويحافظ على استقرار لعبتك.',
      wrongHint: 'تذكّر نصائح التحسين في نهاية الفيديو (الدقيقة 42:44)!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال DataStoreService',
      prompt: 'طابق كل دالة من الفيديو السابع عشر بوظيفتها الصحيحة:',
      items: [
        { label: 'ds:SetAsync(key, val)', answer: 'حفظ أو استبدال قيمة المفتاح مباشرة في DataStore' },
        { label: 'ds:GetAsync(key)', answer: 'استرجاع القيمة المحفوظة للمفتاح من سيرفرات روبلوكس' },
        { label: 'ds:UpdateAsync(key, fn)', answer: 'تحديث القيمة بأمان عبر دالة Callback تقرأ القيمة القديمة' },
        { label: 'ds:RemoveAsync(key)', answer: 'حذف المفتاح وبياناته نهائياً من الـ DataStore' }
      ],
      choices: [
        'حفظ أو استبدال قيمة المفتاح مباشرة في DataStore',
        'استرجاع القيمة المحفوظة للمفتاح من سيرفرات روبلوكس',
        'تحديث القيمة بأمان عبر دالة Callback تقرأ القيمة القديمة',
        'حذف المفتاح وبياناته نهائياً من الـ DataStore'
      ],
      explanation: 'رائع! أتقنت جميع دوال `DataStoreService`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (DataStore + pcall)',
      prompt: `طبّق حفظ واسترجاع بيانات اللاعب بأمان باستخدام \`pcall()\`:
- اجلب \`DataStoreService\` عبر \`game:GetService("DataStoreService")\` واحصل على مخزن \`"PlayerCoins"\` عبر \`:GetDataStore("PlayerCoins")\`.
- استخدم \`pcall\` لحفظ \`250\` للمفتاح \`"User_1001"\` عبر \`:SetAsync("User_1001", 250)\`.
- استخدم \`pcall\` لاسترجاع القيمة بـ \`:GetAsync("User_1001")\` واطبعها (\`250\`).`,
      starterCode: `local DSS = game:GetService("DataStoreService")
local coinsStore = DSS:GetDataStore("PlayerCoins")

-- احفظ 250 للمفتاح "User_1001" داخل pcall ثم استرجعها واطبعها
`,
      hint: 'pcall(function() coinsStore:SetAsync("User_1001", 250) end) ثم local ok, val = pcall(function() return coinsStore:GetAsync("User_1001") end) if ok then print(val) end',
      validate: (res) => {
        const ds = res.services.DataStoreService.GetDataStore('PlayerCoins');
        const savedOk = ds && ds.GetAsync('User_1001') === 250;
        const outOk = res.outputs.some(s => String(s).trim() === '250');
        const missing = [];
        if (!savedOk) missing.push('حفظ `250` للمفتاح `"User_1001"` في `"PlayerCoins"`');
        if (!outOk) missing.push('استرجاع القيمة وطباعة `250`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! حفظت واسترجعت بيانات اللاعب بـ `DataStoreService` و `pcall()` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
