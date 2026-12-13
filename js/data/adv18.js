'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-18'] = {
  id: 'adv-18',
  number: 18,
  title: 'Ordered DataStore — لوحات الصدارة العالمية (GetSortedAsync / Pages / Global Leaderboard)',
  videoUrl: 'https://www.youtube.com/watch?v=GfKYmecLVn4',
  summary: 'في الحلقة الثامنة عشرة من مسار المحترفين نتعلّم نوعاً خاصاً من مخازن البيانات هو **`OrderedDataStore`** لترتيب القيم الرقمية تلقائياً وبناء **لوحات الصدارة العالمية (`Global Leaderboards`)** عبر جميع سيرفرات اللعبة! نغطّي الوصول إليه عبر **`GetOrderedDataStore()`**، جلب الصفحات المرتّبة بـ **`GetSortedAsync(ascending, pageSize, minVal, maxVal)`**، استخراج المدخلات (`entry.key` و `entry.value`) عبر **`:GetCurrentPage()`**، التنقل بين عدة صفحات باستخدام **`pages.IsFinished`** و **`:AdvanceToNextPageAsync()`**، وبناء **سكريبت لوحة صدارة عالمية متكامل** مع `Players:GetNameFromUserIdAsync()` و `pcall()`!',
  sections: [
    {
      heading: '1. بنية `OrderedDataStore` وجلب الصفحات بـ `GetSortedAsync()` (00:00 – 10:11)',
      body: `الـ \`DataStore\` العادي لا يرتّب المدخلات؛ ولذلك يوفّر روبلوكس **\`OrderedDataStore\`** الذي يقبل **قيماً رقمية فقط** ويرتّبها تلقائياً في شكل **صفحات (\`Pages\`)** مثل كتاب مقسّم لصفحات (مثلاً 5 أو 10 لاعبين في كل صفحة):
- **الوصول للمخزن:** \`local store = DataStoreService:GetOrderedDataStore("PlayerCoins")\`.
- **جلب الصفحات المرتّبة — \`:GetSortedAsync(ascending, pageSize, minVal, maxVal)\`:**
  - **\`ascending\` (\`Boolean\`):** \`false\` للترتيب **التنازلي** (من الأعلى للأقل — الأكثر استخداماً للوحات الصدارة!)، أو \`true\` للتصاعدي.
  - **\`pageSize\` (\`Number\`):** عدد المدخلات في كل صفحة (مثلاً \`10\` لعرض أفضل 10 لاعبين).
  - **\`minVal\` و \`maxVal\` (اختياريان):** لتصفية القيم الأقل من حد أدنى أو الأعلى من حد أقصى.`,
      code: `local DataStoreService = game:GetService("DataStoreService")
local playerCoins = DataStoreService:GetOrderedDataStore("PlayerCoins")

playerCoins:SetAsync("PlayerA", 10)
playerCoins:SetAsync("PlayerB", 25)

-- جلب الصفحات مرتّبة تنازلياً (false) بـ 10 مدخلات لكل صفحة:
local pages = playerCoins:GetSortedAsync(false, 10)`,
      gameUse: `يُستخدم \`OrderedDataStore\` في كل لوحة صدارة عالمية: أغنى 10 لاعبين، أكثر اللاعبين قتلاً، أو أسرع أوقات إنهاء الـ Obby!`
    },
    {
      heading: '2. استخراج المدخلات (`:GetCurrentPage()`) والتنقل بين عدة صفحات (10:12 – 17:11)',
      body: `بعد استلام كائن \`pages\` من \`GetSortedAsync()\`:
- نستخرج جدول مدخلات الصفحة الحالية عبر **\`local entries = pages:GetCurrentPage()\`**.
- كل عنصر (\`entry\`) داخل الجدول يحتوي على خاصيتين أساسيتين: **\`entry.key\`** (المفتاح) و **\`entry.value\`** (القيمة الرقمية).
- **المرور على عدة صفحات متتالية:** نستخدم حلقة \`while true do\`، ونفحص خاصية **\`pages.IsFinished\`**:
  - إذا كانت \`true\` نخرج بـ \`break\` لأننا وصلنا لآخر صفحة.
  - وإلا ننتقل للصفحة التالية عبر **\`pages:AdvanceToNextPageAsync()\`**!`,
      code: `while true do
  local entries = pages:GetCurrentPage()
  for rank, entry in pairs(entries) do
    print(rank .. " - " .. entry.key .. ": " .. entry.value)
  end

  if pages.IsFinished then
    break
  else
    pages:AdvanceToNextPageAsync()
  end
end`,
      techTip: `احرص على وضع \`local entries = pages:GetCurrentPage()\` **داخل** حلقة \`while true do\` حتى تتحدّث القائمة في كل صفحة جديدة!`
    },
    {
      heading: '3. برمجة لوحة صدارة عالمية (`Global Leaderboard`) مع `GetNameFromUserIdAsync` (17:12 – 28:28)',
      body: `لبناء لوحة صدارة عالمية حقيقية على \`SurfaceGui\` تتحدّث دورياً:
1. نحفظ عملات كل لاعب في \`OrderedDataStore\` باستخدام **\`player.UserId\`** كمفتاح (داخل \`pcall()\`).
2. في حلقة دورية (كل 10–60 ثانية)، نجلب أفضل 10 لاعبين بـ \`GetSortedAsync(false, 10)\` داخل \`pcall()\`.
3. لأن المفتاح هو \`UserId\` وليس الاسم، نحوّله إلى اسم اللاعب عبر **\`game.Players:GetNameFromUserIdAsync(tonumber(entry.key))\`**.
4. ننسخ قالب الصف (\`item:Clone()\`)، نحدّث نصوص \`RankText\` و \`NameText\` و \`CashText\`، ثم نضعه داخل حاوية اللوحة (\`PlayersContainer\` المزوّدة بـ \`UIListLayout\`) — ولا تنسَ تنظيف الصفوف القديمة قبل كل تحديث!`,
      code: `local ok, pages = pcall(function()
  return playerMoney:GetSortedAsync(false, 10)
end)

if ok then
  for rank, entry in pairs(pages:GetCurrentPage()) do
    local username = game.Players:GetNameFromUserIdAsync(tonumber(entry.key))
    local row = itemTemplate:Clone()
    row.RankText.Text = "#" .. rank
    row.NameText.Text = username
    row.CashText.Text = tostring(entry.value)
    row.Parent = playersContainer
  end
end`,
      gameUse: `لا تنسَ حذف الصفوف القديمة داخل \`PlayersContainer\` (مع استثناء \`UIListLayout\`) قبل إضافة الصفوف الجديدة في كل تحديث حتى لا تتكرر الأسماء!`
    }
  ],
  unlocks: [
    {
      id: 'tool-ordered-datastore',
      name: 'DataStoreService:GetOrderedDataStore()',
      category: 'Services',
      desc: 'مخزن بيانات خاص يقبل قيماً رقمية فقط ويرتّبها تلقائياً لبناء لوحات الصدارة العالمية.',
      example: 'local ods = DSS:GetOrderedDataStore("GlobalCoins")'
    },
    {
      id: 'tool-getsortedasync-pages',
      name: ':GetSortedAsync() / :GetCurrentPage() / :AdvanceToNextPageAsync()',
      category: 'Functions',
      desc: 'جلب البيانات مرتّبة تصاعدياً أو تنازلياً في صفحات مع `entry.key`, `entry.value`, و `pages.IsFinished`.',
      example: 'local pages = ods:GetSortedAsync(false, 10)\nlocal entries = pages:GetCurrentPage()'
    },
    {
      id: 'tool-getnamefromuserid',
      name: 'Players:GetNameFromUserIdAsync(userId)',
      category: 'Functions',
      desc: 'تحويل `UserId` المحفوظ في الـ DataStore إلى اسم اللاعب (`Username`) لعرضه على لوحة الصدارة.',
      example: 'local name = game.Players:GetNameFromUserIdAsync(1001)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي القيمة التي نمرّرها للمعامل الأول (`ascending`) في `GetSortedAsync(ascending, 10)` لترتيب لوحة الصدارة **تنازلياً (من أعلى نقاط إلى أقل نقاط)**؟',
      options: [
        '`true`',
        '`false`',
        '`10`',
        '`"Descending"`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `ascending = false` يعني ترتيباً تنازلياً من القيمة الأعلى إلى الأقل (Top 10).',
      wrongHint: 'تذكّر معنى كلمة `ascending` (تصاعدي) — فما عكسها؟'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الخاصية التي نفحصها داخل حلقة `while true do` لمعرفة هل وصلنا إلى **آخر صفحة** في `OrderedDataStore`؟',
      options: [
        '`pages.IsFinished`',
        '`pages.Completed`',
        '`pages.Length`',
        '`pages.Destroyed`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! عندما تكون `pages.IsFinished == true` نخرج من الحلقة بـ `break`، وإلا نستدعي `pages:AdvanceToNextPageAsync()`.',
      wrongHint: 'تذكّر القسم "Looping through Multiple Pages" في الدقيقة 14:55!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'حفظت بيانات اللاعبين باستخدام `player.UserId` كمفتاح. أي دالة تستخدمها لتحويل `entry.key` إلى **اسم اللاعب (`Username`)** لعرضه على لوحة الصدارة؟',
      options: [
        '`game.Players:GetNameFromUserIdAsync(userId)`',
        '`game.Players:GetPlayers()`',
        '`DataStoreService:GetAsync(userId)`',
        '`tostring(userId)`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `game.Players:GetNameFromUserIdAsync(userId)` تجلب اسم اللاعب الحالي انطلاقاً من الـ `UserId`.',
      wrongHint: 'تذكّر الدالة التي استدعاها الشارح من `game.Players` في الدقيقة 24:39!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات OrderedDataStore',
      prompt: 'طابق كل أداة من الفيديو الثامن عشر بوظيفتها الصحيحة:',
      items: [
        { label: 'GetOrderedDataStore("Coins")', answer: 'فتح مخزن بيانات رقمي يدعم الترتيب التلقائي' },
        { label: 'GetSortedAsync(false, 10)', answer: 'جلب الصفحات مرتّبة تنازلياً بـ 10 مدخلات لكل صفحة' },
        { label: 'pages:GetCurrentPage()', answer: 'استخراج جدول المدخلات (entry.key و entry.value) للصفحة الحالية' },
        { label: 'pages:AdvanceToNextPageAsync()', answer: 'الانتقال إلى الصفحة التالية من نتائج الترتيب' }
      ],
      choices: [
        'فتح مخزن بيانات رقمي يدعم الترتيب التلقائي',
        'جلب الصفحات مرتّبة تنازلياً بـ 10 مدخلات لكل صفحة',
        'استخراج جدول المدخلات (entry.key و entry.value) للصفحة الحالية',
        'الانتقال إلى الصفحة التالية من نتائج الترتيب'
      ],
      explanation: 'رائع! أتقنت `OrderedDataStore` ولوحات الصدارة العالمية.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Global Leaderboard Logic)',
      prompt: `طبّق منطق فرز وعرض قائمة الصدارة:
- لديك جدول \`entries = { {key = "Ahmad", value = 500}, {key = "Omar", value = 300} }\`.
- مرّ على \`entries\` بحلقة \`for rank, entry in pairs(entries) do\` واطبع لكل لاعب: \`"#" .. rank .. " " .. entry.key .. ": " .. entry.value\`.`,
      starterCode: `local entries = {
  { key = "Ahmad", value = 500 },
  { key = "Omar", value = 300 }
}

-- مرّ على entries بحلقة for واطبع #rank key: value
`,
      hint: 'for rank, entry in pairs(entries) do print("#" .. rank .. " " .. entry.key .. ": " .. entry.value) end',
      validate: (res) => {
        const ok1 = res.outputs.some(s => String(s).includes('#1 Ahmad: 500'));
        const ok2 = res.outputs.some(s => String(s).includes('#2 Omar: 300'));
        if (ok1 && ok2) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! عرضت قائمة الصدارة العالمية بالتنسيق الصحيح بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"#1 Ahmad: 500"` و `"#2 Omar: 300"` داخل حلقة `for`.' };
      }
    }
  ]
};
