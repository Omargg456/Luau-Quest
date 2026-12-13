'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-25'] = {
  id: 'adv-25',
  number: 25,
  title: 'ReplicatedFirst — شاشات التحميل والتحميل المسبق (Loading Screen & ContentProvider)',
  videoUrl: 'https://www.youtube.com/watch?v=NIstQ3krceg',
  summary: 'في الحلقة الخامسة والعشرين من مسار المحترفين نتعلّم خدمة **`ReplicatedFirst`** — الحاوية التي تُنسخ إلى جهاز اللاعب (**العميل**) كـ **أولوية رقم 1 قبل تحميل أي شيء آخر في اللعبة** (حتى قبل `Workspace` و `StarterGui`)! نغطّي الفرق الجوهري بين **`ReplicatedFirst`** (للأصول التي يجب تحميلها أولاً مثل شاشة التحميل) و **`ReplicatedStorage`** (للأصول المشتركة طوال اللعب)، وبناء **شاشة تحميل مخصصة (`Custom Loading Screen`)** عبر **`ReplicatedFirst:RemoveDefaultLoadingScreen()`** وتفعيل `IgnoreGuiInset`، ثم تحويلها إلى شاشة تحميل **حقيقية** باستخدام خدمة **`ContentProvider`** ودالة **`PreloadAsync({ asset })`** مع حساب نسبة التقدم `index / #assets` وتحديث شريط التحميل ديناميكياً!',
  sections: [
    {
      heading: '1. الفرق بين `ReplicatedFirst` و `ReplicatedStorage` (00:00 – 06:00)',
      body: `كلتاهما حاويتان للنسخ (\`Replication\`) بين السيرفر والعميل، لكن لكل منهما وظيفة مختلفة:
- **\`ReplicatedStorage\`:** مخصصة للأصول **المشتركة (\`Shared Assets\`)** التي يحتاجها السيرفر والعميل طوال اللعب (مثل \`ModuleScripts\` و \`RemoteEvents\` و \`RemoteFunctions\`).
- **\`ReplicatedFirst\`:** مخصصة للأصول التي يجب **نسخها للعميل أولاً قبل أي شيء آخر في اللعبة** (قبل \`Workspace\` و \`StarterGui\` وباقي الخدمات)، وأشهر استخدام لها هو **شاشة التحميل المخصصة (\`Custom Loading Screen\`)** والأصوات أو الصور التي تريد ظهورها فوراً عند دخول اللاعب!`,
      gameUse: `وضع شاشة التحميل داخل \`ReplicatedFirst\` يمنع اللاعب من رؤية الخريطة وهي تتشكّل قطعة تلو الأخرى عند الدخول، ويمنح لعبتك طابعاً احترافياً من الثانية الأولى!`
    },
    {
      heading: '2. بناء شاشة تحميل مخصصة وإزالة الشاشة الافتراضية (`RemoveDefaultLoadingScreen`) (06:01 – 16:17)',
      body: `لبناء شاشة تحميل مخصصة تعمل فور دخول اللاعب:
1. ننشئ \`ScreenGui\` باسم \`LoadingScreen\` ونفعّل خاصية **\`IgnoreGuiInset = true\`** حتى تغطي الشاشة كاملة بما فيها الشريط العلوي، وبداخلها \`Frame\` و \`TextLabel\` وشريط تقدم \`LoadingBar > Bar\` (يبدأ بعرض \`UDim2.new(0, 0, 1, 0)\`).
2. ننشئ **\`LocalScript\`** داخل **\`ReplicatedFirst\`** ونضع \`LoadingScreen\` بداخل هذا الـ \`LocalScript\`.
3. في الكود، نُزيل شاشة تحميل روبلوكس الافتراضية فوراً عبر **\`ReplicatedFirst:RemoveDefaultLoadingScreen()\`**، ثم ننسخ شاشة التحميل (\`:Clone()\`) ونضعها داخل **\`player:WaitForChild("PlayerGui")\`**!`,
      code: `-- داخل LocalScript في ReplicatedFirst (وبداخله ScreenGui باسم LoadingScreen):
local Players = game:GetService("Players")
local ReplicatedFirst = game:GetService("ReplicatedFirst")

ReplicatedFirst:RemoveDefaultLoadingScreen()

local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

local loadingScreen = script:WaitForChild("LoadingScreen"):Clone()
loadingScreen.Parent = playerGui`,
      warningTip: `لا تنسَ تفعيل \`IgnoreGuiInset = true\` على \`LoadingScreen\` حتى لا يظهر فراغ علوي خلف شريط روبلوكس العلوي!`
    },
    {
      heading: '3. التحميل المسبق الحقيقي للأصول عبر `ContentProvider:PreloadAsync()` (16:18 – 24:20)',
      body: `بدلاً من مؤقّت وهمي (\`task.wait(5)\`)، نستخدم خدمة **\`ContentProvider\`** لتحميل أصول اللعبة فعلياً خطوة بخطوة:
- نجلب قائمة حاويات اللعبة عبر **\`local assets = game:GetChildren()\`**.
- نمرّ عليها بحلقة \`for index, asset in pairs(assets) do\`:
  1. نُحمّل الأصل مسبقاً عبر **\`ContentProvider:PreloadAsync({ asset })\`** (لاحظ الأقواس المعقوفة \`{ asset }\` لأن الدالة تقبل **جدولاً**!).
  2. نحدّث نص التحميل: \`loadingText.Text = "Loading " .. asset.Name .. "..."\`.
  3. نحسب نسبة التقدم: **\`local progress = index / #assets\`** ونحدّث عرض الشريط: **\`bar.Size = UDim2.new(progress, 0, 1, 0)\`** (ويمكنك استخدام \`TweenService\` لتنعيم حركة ولون الشريط!).
- بعد انتهاء الحلقة، نعرض \`"Loading Complete!"\` ثم نحذف الشاشة عبر \`loadingScreen:Destroy()\`.`,
      code: `local ContentProvider = game:GetService("ContentProvider")
local assets = game:GetChildren()

for index, asset in pairs(assets) do
  loadingText.Text = "Loading " .. asset.Name .. "..."
  ContentProvider:PreloadAsync({ asset })
  local progress = index / #assets
  bar.Size = UDim2.new(progress, 0, 1, 0)
end

loadingText.Text = "Loading Complete!"
task.wait(1)
loadingScreen:Destroy()`,
      techTip: `تحدي نهاية الفيديو: ادمج \`TweenService\` داخل الحلقة لتنعيم تمدّد \`bar.Size\` وتغيير لونه تدريجياً بدلاً من القفز المباشر!`
    }
  ],
  unlocks: [
    {
      id: 'tool-replicatedfirst-loading',
      name: 'ReplicatedFirst:RemoveDefaultLoadingScreen()',
      category: 'Services',
      desc: 'حاوية تُنسخ للعميل أولاً قبل باقي اللعبة؛ وتُستخدم مع `RemoveDefaultLoadingScreen()` لعرض شاشة تحميل مخصصة.',
      example: 'game:GetService("ReplicatedFirst"):RemoveDefaultLoadingScreen()'
    },
    {
      id: 'tool-contentprovider-preload',
      name: 'ContentProvider:PreloadAsync({ asset })',
      category: 'Services',
      desc: 'تحميل الأصول والحاويات مسبقاً في جدول وحساب نسبة التقدم `index / #assets` لشريط التحميل.',
      example: 'local CP = game:GetService("ContentProvider")\nCP:PreloadAsync({ asset })'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `ReplicatedFirst` و `ReplicatedStorage`؟',
      options: [
        '`ReplicatedFirst` تُنسخ للعميل **أولاً قبل تحميل أي شيء آخر** (مثل شاشة التحميل)، بينما `ReplicatedStorage` للأصول المشتركة طوال اللعب',
        'كلاهما متطابقان تماماً في توقيت التحميل',
        '`ReplicatedFirst` يعمل على السيرفر فقط',
        '`ReplicatedStorage` مخصص لشاشات التحميل فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `ReplicatedFirst` يملك أولوية النسخ رقم 1 للعميل قبل `Workspace` و `StarterGui`.',
      wrongHint: 'تذكّر المقارنة في بداية الفيديو (الدقيقة 3:07)!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الدالة التي نستدعيها لإخفاء شاشة تحميل روبلوكس الافتراضية واستبدالها بشاشتنا المخصصة؟',
      options: [
        '`ReplicatedFirst:Destroy()`',
        '`ReplicatedFirst:RemoveDefaultLoadingScreen()`',
        '`ContentProvider:ClearScreen()`',
        '`Players:HideLoadingScreen()`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `ReplicatedFirst:RemoveDefaultLoadingScreen()` تزيل شاشة التحميل الافتراضية فوراً.',
      wrongHint: 'تذكّر السطر الذي كتبه الشارح في الدقيقة 11:20!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كيف نمرّر عنصراً واحداً (`asset`) إلى دالة `ContentProvider:PreloadAsync(...)` بشكل صحيح؟',
      options: [
        '`ContentProvider:PreloadAsync(asset)` بدون أقواس معقوفة',
        '`ContentProvider:PreloadAsync({ asset })` داخل جدول `{}` لأن الدالة تقبل جدولاً من الأصول',
        '`ContentProvider:PreloadAsync("asset")` كنص',
        '`ContentProvider:PreloadAsync(100)` كرقم'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `PreloadAsync` تتطلب جدولاً (`Table`) من الأصول، لذلك نكتب `{ asset }`.',
      wrongHint: 'تذكّر تنبيه الشارح حول الأقواس المعقوفة في الدقيقة 19:43!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خطوات شاشة التحميل الاحترافية',
      prompt: 'طابق كل خطوة من الفيديو الخامس والعشرين بوظيفتها الصحيحة:',
      items: [
        { label: 'IgnoreGuiInset = true', answer: 'تغطية كامل الشاشة بما فيها الشريط العلوي لروبلوكس' },
        { label: 'ReplicatedFirst:RemoveDefaultLoadingScreen()', answer: 'إزالة شاشة التحميل الافتراضية لروبلوكس' },
        { label: 'ContentProvider:PreloadAsync({ asset })', answer: 'التحميل المسبق الفعلي لكل أصل قبل إكمال الحلقة' },
        { label: 'index / #assets', answer: 'حساب نسبة التقدم (من 0 إلى 1) لضبط X Scale لشريط التحميل' }
      ],
      choices: [
        'تغطية كامل الشاشة بما فيها الشريط العلوي لروبلوكس',
        'إزالة شاشة التحميل الافتراضية لروبلوكس',
        'التحميل المسبق الفعلي لكل أصل قبل إكمال الحلقة',
        'حساب نسبة التقدم (من 0 إلى 1) لضبط X Scale لشريط التحميل'
      ],
      explanation: 'رائع! أتقنت `ReplicatedFirst` و `ContentProvider` وبناء شاشات التحميل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Loading Progress Calculation)',
      prompt: `طبّق منطق حساب تقدم شاشة التحميل الذي تعلمته في الفيديو الخامس والعشرين:
- لديك جدول \`local assets = {"Workspace", "Players", "Lighting", "ReplicatedStorage"}\`.
- مرّ على \`assets\` بحلقة \`for i, name in pairs(assets) do\` واحسب \`local progress = i / #assets\` واطبع \`"Loading " .. name .. " (" .. (progress * 100) .. "%)"\`.`,
      starterCode: `local assets = {"Workspace", "Players", "Lighting", "ReplicatedStorage"}

-- مرّ على assets واحسب progress = i / #assets واطبع النص المطلوب
`,
      hint: 'for i, name in pairs(assets) do local progress = i / #assets print("Loading " .. name .. " (" .. (progress * 100) .. "%)") end',
      validate: (res) => {
        const ok1 = res.outputs.some(s => String(s).includes('Loading Workspace (25%)'));
        const ok2 = res.outputs.some(s => String(s).includes('Loading ReplicatedStorage (100%)'));
        if (ok1 && ok2) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت حساب تقدم التحميل (`index / #assets`) بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Loading Workspace (25%)"` حتى `"Loading ReplicatedStorage (100%)"`.' };
      }
    }
  ]
};
