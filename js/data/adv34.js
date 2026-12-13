'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-34'] = {
  id: 'adv-34',
  number: 34,
  title: 'Lighting Manipulation — الإضاءة والمؤثرات ودورة الليل والنهار (Lighting / ClockTime / PointLight)',
  videoUrl: 'https://www.youtube.com/watch?v=222FqNznlkU',
  summary: 'في الحلقة الرابعة والثلاثين من مسار المحترفين نتعلّم **التحكم بالإضاءة (`Lighting Manipulation`)** لتحويل مظهر لعبتك إلى مستوى سينمائي وبناء أنظمة إضاءة ديناميكية بالبرمجة! نغطّي خصائص خدمة **`Lighting`** (`Brightness`, `GlobalShadows`, `Technology`: `ShadowMap` / `Voxel` / `Future`, الفرق بين **`Ambient`** للداخل و **`OutdoorAmbient`** للخارج، وخصائص الضباب `FogStart` / `FogEnd` / `FogColor`)، المؤثرات البصرية (`SunRaysEffect`, `ColorCorrectionEffect`, `BloomEffect`, `BlurEffect`, `DepthOfFieldEffect`) و **`Sky`** و **`Atmosphere`**، الفرق بين **`ClockTime`** (رقم `0–24`) و **`TimeOfDay`** (نص منسّق `HH:MM:SS`)، برمجة **دورة ليل ونهار (`Day/Night Cycle`)** على السيرفر بـ **`Lighting:SetMinutesAfterMidnight()`**، وتحدي بناء **مصباح شارع ذكي (`Street Lamp` + `PointLight`)** يضيء تلقائياً ليلاً عبر `GetPropertyChangedSignal("ClockTime")`!',
  sections: [
    {
      heading: '1. خصائص `Lighting` والمؤثرات البصرية و `Sky` / `Atmosphere` (00:00 – 09:38)',
      body: `تضم خدمة **\`Lighting\`** في \`Explorer\` كل ما يتحكم بجوّ ومظهر العالم:
- **الخصائص الأساسية:** \`Brightness\` (السطوع)، \`GlobalShadows\` (الظلال)، و **\`Technology\`** (\`ShadowMap\` الافتراضي، \`Voxel\` أخف ظلالاً، و \`Future\` الأكثر واقعية).
- **\`Ambient\` مقابل \`OutdoorAmbient\`:** \`Ambient\` يلوّن الإضاءة في **الأماكن المغلقة/الداخلية**، بينما \`OutdoorAmbient\` يتحكم بإضاءة **المناطق المفتوحة/الخارجية**.
- **الضباب (\`Fog\`):** يُضبط بـ \`FogStart\` و \`FogEnd\` (بالمسافة بالستادز) و \`FogColor\`.
- **المؤثرات البصرية داخل \`Lighting\`:** \`SunRaysEffect\` (أشعة الشمس)، \`ColorCorrectionEffect\` (التباين والتشبع والـ Tint)، \`BlurEffect\`، \`BloomEffect\` (توهّج الأجسام الساطعة كالـ \`Neon\`)، \`DepthOfFieldEffect\` (عزل الخلفية والتركيز على القريب)، بالإضافة إلى **\`Sky\`** (6 صور لصندوق السماء) و **\`Atmosphere\`** (\`Density\`, \`Haze\`, \`Glare\`).`,
      gameUse: `دمج \`Atmosphere\` مع \`SunRaysEffect\` و \`BloomEffect\` و \`Technology = Future\` يرفع جودة مظهر لعبتك بشكل هائل بدون كتابة سطر كود واحد!`
    },
    {
      heading: '2. الوقت داخل اللعبة (`ClockTime` vs `TimeOfDay`) وبرمجة دورة الليل والنهار (09:39 – 16:24)',
      body: `للتعامل مع وقت السماء برمجياً في \`Lighting\`:
- **\`Lighting.ClockTime\`:** قيمة **رقمية** من \`0\` (منتصف الليل) إلى \`24\` (مثلاً \`12\` الظهر، و \`14.7\` = الساعة 14:42).
- **\`Lighting.TimeOfDay\`:** قيمة **نصية** منسّقة بصيغة \`"HH:MM:SS"\`.
- **برمجة دورة الليل والنهار (\`Day/Night Cycle\`) على السيرفر:**
  - نبدأ بـ \`local minutesAfterMidnight = START_TIME * 60\` (مثلاً \`9 * 60\`).
  - نحسب زمن الانتظار \`local waitTime = 60 / TIME_SPEED\` (كلما زادت \`TIME_SPEED\` صار اليوم أسرع!).
  - داخل \`while true do\` نزيد \`minutesAfterMidnight += 1\` ونستدعي **\`Lighting:SetMinutesAfterMidnight(minutesAfterMidnight)\`** ثم \`task.wait(waitTime)\`!`,
      code: `-- Server Script في ServerScriptService:
local Lighting = game:GetService("Lighting")
local TIME_SPEED = 300
local START_TIME = 9 -- 9:00 AM

local minutesAfterMidnight = START_TIME * 60
local waitTime = 60 / TIME_SPEED

while true do
  minutesAfterMidnight += 1
  Lighting:SetMinutesAfterMidnight(minutesAfterMidnight)
  task.wait(waitTime)
end`,
      techTip: `وضع دورة الليل والنهار في **\`Server Script\`** يضمن تزامن الشمس والقمر لدى جميع اللاعبين في السيرفر في نفس اللحظة!`
    },
    {
      heading: '3. تحدي مصباح الشارع الذكي (`Street Lamp` + `PointLight` + `ClockTime`) (16:25 – 22:53)',
      body: `لإضاءة مصابيح الشوارع تلقائياً عند حلول الليل وإطفائها نهاراً:
- نضيف **\`PointLight\`** (أو \`SpotLight\` / \`SurfaceLight\`) داخل قطعة المصباح (\`Light\`).
- نراقب تغيّر \`ClockTime\` عبر **\`Lighting:GetPropertyChangedSignal("ClockTime"):Connect(function() ... end)\`**.
- نفحص شرط الليل: **\`if Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then\`** — نغيّر \`Material = Enum.Material.Neon\` واللون إلى الأصفر ونفعّل \`PointLight.Enabled = true\`، وإلا نُعيدها \`Plastic\` وأسود و \`PointLight.Enabled = false\`!`,
      code: `local Lighting = game:GetService("Lighting")
local lightPart = script.Parent:WaitForChild("Light")

Lighting:GetPropertyChangedSignal("ClockTime"):Connect(function()
  if Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then
    lightPart.Material = Enum.Material.Neon
    lightPart.Color = Color3.fromRGB(255, 255, 0)
    lightPart.PointLight.Enabled = true
  else
    lightPart.Material = Enum.Material.Plastic
    lightPart.Color = Color3.fromRGB(0, 0, 0)
    lightPart.PointLight.Enabled = false
  end
end)`,
      gameUse: `يمكنك دمج هذا السكريبت مع \`CollectionService\` (الدرس #10) لإدارة عشرات مصابيح الشوارع في المدينة بسكريبت واحد فقط!`
    }
  ],
  unlocks: [
    {
      id: 'tool-lighting-effects',
      name: 'Lighting Properties & Effects (SunRays / Bloom / DepthOfField / Atmosphere)',
      category: 'Services',
      desc: 'التحكم بـ `Technology`, `Ambient / OutdoorAmbient`, `Fog`, والمؤثرات البصرية والسماء لإضفاء طابع سينمائي.',
      example: 'game:GetService("Lighting").Brightness = 2'
    },
    {
      id: 'tool-lighting-daynight',
      name: 'Lighting.ClockTime & :SetMinutesAfterMidnight()',
      category: 'Functions',
      desc: 'بناء دورة ليل ونهار سلسة على السيرفر عبر `:SetMinutesAfterMidnight()` ومراقبة `ClockTime`.',
      example: 'Lighting:SetMinutesAfterMidnight(minutes)'
    },
    {
      id: 'tool-pointlight-clocktime',
      name: 'PointLight & GetPropertyChangedSignal("ClockTime")',
      category: 'Events',
      desc: 'تشغيل وإطفاء مصادر الإضاءة (`PointLight` / `SpotLight` / `SurfaceLight`) تلقائياً عند تغيّر وقت اليوم.',
      example: 'Lighting:GetPropertyChangedSignal("ClockTime"):Connect(function() end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين خاصية `Lighting.Ambient` وخاصية `Lighting.OutdoorAmbient`؟',
      options: [
        '`Ambient` تؤثر أكثر على الأماكن **الداخلية (المغلقة)**، بينما `OutdoorAmbient` تؤثر على الإضاءة في الأماكن **الخارجية (المفتوحة)**',
        'كلاهما متطابقتان تماماً',
        '`OutdoorAmbient` تعمل ليلاً فقط',
        '`Ambient` تغيّر سرعة اللاعب'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `Ambient` تركز على المساحات الداخلية المغلقة، و `OutdoorAmbient` على المساحات المفتوحة للخارج.',
      wrongHint: 'تذكّر تجربة الكوخ باللون الأحمر والأصفر في الدقيقة 4:05!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `Lighting.ClockTime` و `Lighting.TimeOfDay`؟',
      options: [
        '`ClockTime` رقم بين `0` و `24` (مثل `14.7`)، بينما `TimeOfDay` نص منسّق بصيغة `"HH:MM:SS"` (مثل `"14:42:00"`)',
        '`TimeOfDay` رقم و `ClockTime` نص',
        'كلاهما قيم `Boolean`',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `ClockTime` رقمي (أسهل للمقارنات البرمجية مثل `>= 18`)، أما `TimeOfDay` فنص منسّق.',
      wrongHint: 'تذكّر المقارنة في الدقيقة 10:41!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في تحدي مصباح الشارع الذكي، ما الشرط الصحيح للتحقق مما إذا كان الوقت **ليلاً** (من 6 مساءً حتى 6 صباحاً)؟',
      options: [
        '`if Lighting.ClockTime >= 18 and Lighting.ClockTime <= 6 then`',
        '`if Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then`',
        '`if Lighting.ClockTime == 12 then`',
        '`if Lighting.Brightness == 0 then`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! نستخدم **`or`** لأن الرقم لا يمكن أن يكون أكبر من 18 وأصغر من 6 في نفس اللحظة.',
      wrongHint: 'انتبه للفرق بين `and` و `or` في الدقيقة 19:41!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مؤثرات وأدوات الإضاءة',
      prompt: 'طابق كل أداة من الفيديو الرابع والثلاثين بدورها الصحيح:',
      items: [
        { label: 'BloomEffect', answer: 'إضافة توهّج ساطع حول الأجسام المضيئة مثل مادة Neon' },
        { label: 'DepthOfFieldEffect', answer: 'التركيز على الأجسام القريبة وتعتيم (Blur) الخلفية البعيدة' },
        { label: 'Lighting:SetMinutesAfterMidnight(m)', answer: 'تحديث وقت السماء بسلاسة في دورة الليل والنهار' },
        { label: 'PointLight / SpotLight / SurfaceLight', answer: 'مصادر ضوء تُضاف داخل الـ Part لإنارة محيطه' }
      ],
      choices: [
        'إضافة توهّج ساطع حول الأجسام المضيئة مثل مادة Neon',
        'التركيز على الأجسام القريبة وتعتيم (Blur) الخلفية البعيدة',
        'تحديث وقت السماء بسلاسة في دورة الليل والنهار',
        'مصادر ضوء تُضاف داخل الـ Part لإنارة محيطه'
      ],
      explanation: 'رائع! أتقنت `Lighting` والمؤثرات البصرية ودورة الليل والنهار.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Smart Street Lamp)',
      prompt: `طبّق منطق مصباح الشارع الذكي الذي تعلمته في الفيديو الرابع والثلاثين:
- اضبط \`game.Lighting.ClockTime = 20\`.
- تحقق من \`if game.Lighting.ClockTime >= 18 or game.Lighting.ClockTime <= 6 then\`، وغيّر \`game.Workspace.Part.Material = Enum.Material.Neon\` واطبع \`"Lamp ON!"\`.`,
      starterCode: `local Lighting = game:GetService("Lighting")
local lamp = game.Workspace.Part

-- اضبط ClockTime = 20 وتحقق من شرط الليل ثم اجعل lamp.Material = Enum.Material.Neon واطبع "Lamp ON!"
`,
      hint: 'Lighting.ClockTime = 20 if Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then lamp.Material = Enum.Material.Neon print("Lamp ON!") end',
      validate: (res) => {
        const p = res.workspace.Part;
        const clockOk = res.services.Lighting && res.services.Lighting.ClockTime === 20;
        const matOk = Boolean(p && String(p.Material).includes('Neon'));
        const outOk = res.outputs.some(s => String(s).includes('Lamp ON!'));
        const missing = [];
        if (!clockOk) missing.push('ضبط `Lighting.ClockTime = 20`');
        if (!matOk) missing.push('تغيير `Part.Material` إلى `Enum.Material.Neon`');
        if (!outOk) missing.push('طباعة `"Lamp ON!"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! برمجت مصباح الشارع الليلي بـ `Lighting.ClockTime` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
