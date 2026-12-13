'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-16'] = {
  id: 'gui-16',
  number: 16,
  title: 'ViewportFrame — عرض المجسمات ثلاثية الأبعاد داخل الواجهة',
  videoUrl: 'https://www.youtube.com/watch?v=51hHMXf8z5c',
  summary: 'في الحلقة السادسة عشرة والختامية من مسار الواجهات نتعلّم **`ViewportFrame`** — الإطار الفريد الذي **يعرض مجسمات ثلاثية الأبعاد (`Parts` & `Models`) داخل شاشة 2D** (مثل شاشات المتجر التفاعلية والخرائط المصغّرة `Mini-maps`)! نغطّي إنشاء كاميرا مخصصة وربطها بـ **`CurrentCamera`**، تحريك وتدوير المجسمات عبر `CFrame.Angles`، تفعيل الفيزياء والأنيميشن داخل `ViewportFrame` باستخدام **`WorldModel`**، وضعها على `SurfaceGui`، وبناء **نظام عرض متجر تفاعلي يقرّب ويدوّر المجسم عند التمرير بالماوس** باستخدام `TweenService` و `RunService.RenderStepped`!',
  sections: [
    {
      heading: '1. إنشاء `ViewportFrame` وربط كاميرا مخصصة (`CurrentCamera`) (00:00 – 05:59)',
      body: `الـ **\`ViewportFrame\`** يوضع داخل \`ScreenGui\` مثل أي \`Frame\` عادي، لكن أي \`Part\` أو \`Model\` تضعه بداخله يُعرض ثلاثي الأبعاد داخل حدود الإطار!
- **لماذا ننشئ كاميرا بالكود (\`Instance.new("Camera")\`)؟** افتراضياً يستخدم \`ViewportFrame\` كاميرا ثابتة في نقطة الأصل \`(0, 0, 0)\`، وحتى لو ربطته بكاميرا ستوديو فلن تتحدث أثناء اللعب.
- **الحل القياسي:** ننشئ \`Camera\` داخل \`LocalScript\`، نضبط \`viewportCam.CFrame = CFrame.new(0, 0, 5)\`، ثم نربطها بـ **\`viewportFrame.CurrentCamera = viewportCam\`**.
- لتدوير قطعة داخل الـ \`ViewportFrame\` نستخدم: \`part.CFrame *= CFrame.Angles(0, math.rad(1), 0)\`.`,
      code: `local viewportFrame = script.Parent
local part = viewportFrame.Part

local viewportCam = Instance.new("Camera")
viewportCam.CFrame = CFrame.new(0, 0, 6)
viewportFrame.CurrentCamera = viewportCam

-- تدوير القطعة درجة واحدة حول محور Y:
part.CFrame *= CFrame.Angles(0, math.rad(1), 0)`,
      gameUse: `تُستخدم \`ViewportFrame\` لعرض الأسلحة والحيوانات الأليفة (\`Pets\`) والسيارات بشكل 3D حي داخل المتاجر والحقائب بدلاً من الصور الثابتة.`
    },
    {
      heading: '2. عرض الموديلات وتشغيل الأنيميشن عبر `WorldModel` + الإضاءة (06:00 – 13:47)',
      body: `يمكنك وضع موديل كامل (مثل شخصية لاعب \`Character\`) داخل \`ViewportFrame\`، لكن هناك قاعدة مهمة جداً:
- **مشكلة الفيزياء والأنيميشن:** الـ \`ViewportFrame\` وحده **لا يُشغّل الفيزياء أو الأنيميشن** على الشخصيات والموديلات الموضوعة بداخله!
- **الحل — \`WorldModel\`:** أضف **\`WorldModel\`** داخل \`ViewportFrame\` ثم ضع الشخصية أو الموديل داخل الـ \`WorldModel\`، ==عندها تعمل الفيزياء والأنيميشن (\`Animator:LoadAnimation(...)\`) تلقائياً==!
- **تخصيص الإضاءة والـ \`SurfaceGui\`:** يمكنك ضبط خصائص \`Ambient\` و \`LightColor\` و \`LightDirection\` على \`ViewportFrame\`، ويمكنك أيضاً وضع \`ViewportFrame\` داخل \`SurfaceGui\` لعرض مشهد 3D حي على جدار أو شاشة داخل العالم!`,
      code: `local worldModel = Instance.new("WorldModel")
worldModel.Parent = viewportFrame

-- وضع الموديل داخل WorldModel لتفعيل الفيزياء والأنيميشن:
character.Parent = worldModel`,
      techTip: `إذا أردت أن ترقص الشخصية أو تتحرك داخل \`ViewportFrame\`، تأكد دائماً من وضعها داخل \`WorldModel\` أولاً!`
    },
    {
      heading: '3. مشروع المتجر التفاعلي: تقريب وتدوير المجسم عند التمرير (`Hover` + `Spin`) (13:48 – 24:41)',
      body: `في القسم الأخير نبني نظام عرض متجر احترافي بالكامل داخل \`LocalScript\`:
- عند دخول الماوس (**\`viewportFrame.MouseEnter\`**): نستخدم **\`TweenService\`** لتقريب الـ \`PrimaryPart\` نحو الكاميرا بمقدار ستد واحد (\`defaultCFrame + defaultCFrame.LookVector\`) خلال \`0.25\` ثانية.
- عند اكتمال الـ Tween (**\`tweenIn.Completed\`**): نربط **\`RunService.RenderStepped\`** لتدوير المجسم بسلاسة كل فريم (\`CFrame.Angles(0, math.rad(1), 0)\`) ونحفظ الاتصال في متغير \`rotationConnection\`.
- عند خروج الماوس (**\`viewportFrame.MouseLeave\`**): نفصل الاتصال فوراً بـ **\`rotationConnection:Disconnect()\`** لمنع تسرّب الذاكرة، ثم نعيد المجسم بـ Tween إلى \`defaultCFrame\`!`,
      code: `local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")
local defaultCFrame = CFrame.new(0, 0, 0) * CFrame.Angles(0, math.rad(180), 0)
local rotationConnection = nil

viewportFrame.MouseEnter:Connect(function()
  local tweenIn = TweenService:Create(character.PrimaryPart, TweenInfo.new(0.25), {
    CFrame = defaultCFrame + defaultCFrame.LookVector
  })
  tweenIn:Play()
  tweenIn.Completed:Connect(function()
    rotationConnection = RunService.RenderStepped:Connect(function()
      character.PrimaryPart.CFrame *= CFrame.Angles(0, math.rad(1), 0)
    end)
  end)
end)

viewportFrame.MouseLeave:Connect(function()
  if rotationConnection then
    rotationConnection:Disconnect()
    rotationConnection = nil
  end
  TweenService:Create(character.PrimaryPart, TweenInfo.new(0.25), { CFrame = defaultCFrame }):Play()
end)`,
      warningTip: `احرص دائماً على استدعاء \`rotationConnection:Disconnect()\` عند \`MouseLeave\`؛ وإلا ستتراكم حلقات \`RenderStepped\` في كل مرة يمرّر فيها اللاعب الماوس وتُبطّئ اللعبة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-viewportframe',
      name: 'ViewportFrame (CurrentCamera / Ambient)',
      category: 'Studio UI',
      desc: 'إطار 2D يعرض مجسمات وموديلات 3D حية بداخله باستخدام كاميرا مخصصة (`CurrentCamera`).',
      example: 'local cam = Instance.new("Camera")\nviewport.CurrentCamera = cam'
    },
    {
      id: 'tool-worldmodel',
      name: 'WorldModel (Physics & Animations in UI)',
      category: 'Studio UI',
      desc: 'حاوية توضع داخل `ViewportFrame` لتفعيل الفيزياء وتشغيل الأنيميشن على الشخصيات والموديلات.',
      example: 'local wm = Instance.new("WorldModel")\nwm.Parent = viewportFrame'
    },
    {
      id: 'tool-viewport-showcase',
      name: 'Hover Zoom + RenderStepped Spin Pattern',
      category: 'Patterns',
      desc: 'نمط المتاجر الاحترافية: تقريب المجسم بـ `TweenService` وتدويره بـ `RenderStepped` مع `:Disconnect()` عند `MouseLeave`.',
      example: 'if rotConn then rotConn:Disconnect() rotConn = nil end'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'وضعت شخصية (`Character`) داخل `ViewportFrame` مباشرة لكن أنيميشن الرقص لم يعمل عليها. ما الكائن الذي يجب وضع الشخصية بداخله لتفعيل الفيزياء والأنيميشن؟',
      options: [
        '`Folder`',
        '`WorldModel` (داخل الـ `ViewportFrame`)',
        '`ScrollingFrame`',
        '`UIListLayout`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `ViewportFrame` لا يشغّل الفيزياء أو الأنيميشن بمفرده؛ يجب وضع الموديل داخل `WorldModel` بداخل الـ `ViewportFrame`.',
      wrongHint: 'تذكّر القسم الثالث من الفيديو: "Animating Models (World Models)".'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الخاصية التي نربط بها الكاميرا المخصصة (`Instance.new("Camera")`) مع الـ `ViewportFrame`؟',
      options: [
        '`viewportFrame.Adornee`',
        '`viewportFrame.CurrentCamera`',
        '`viewportFrame.CameraType`',
        '`viewportFrame.PrimaryPart`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! نضبط `viewportFrame.CurrentCamera = viewportCam` ليرى الـ `ViewportFrame` المشهد من زاوية كاميرتنا المخصصة.',
      wrongHint: 'اسم الخاصية يبدأ بكلمة `Current...`.'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام تدوير المجسم عند التمرير (`MouseEnter` / `MouseLeave`)، لماذا يجب استدعاء `rotationConnection:Disconnect()` عند خروج الماوس؟',
      options: [
        'لإيقاف حلقة `RenderStepped` ومنع تراكم الاتصالات وتسرّب الذاكرة',
        'لحذف الـ `ViewportFrame` من الشاشة',
        'لإخفاء الكاميرا',
        'لأن `TweenService` لا يعمل بدونها'
      ],
      correctIndex: 0,
      explanation: 'صحيح! فصل اتصال `RenderStepped` عند `MouseLeave` يوقف الدوران ويمنع تراكم الدوال في كل فريم.',
      wrongHint: 'ماذا سيحدث لو مرّرت الماوس 10 مرات ولم تفصل اتصال `RenderStepped`؟'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مكونات ViewportFrame',
      prompt: 'طابق كل مكون من الفيديو السادس عشر بوظيفته الصحيحة:',
      items: [
        { label: 'ViewportFrame', answer: 'عرض مجسمات 3D داخل واجهة 2D' },
        { label: 'CurrentCamera', answer: 'تحديد الكاميرا التي تصوّر المجسمات داخل ViewportFrame' },
        { label: 'WorldModel', answer: 'تفعيل الفيزياء والأنيميشن للموديلات داخل ViewportFrame' },
        { label: 'RunService.RenderStepped', answer: 'تدوير المجسم بسلاسة في كل فريم داخل LocalScript' }
      ],
      choices: [
        'عرض مجسمات 3D داخل واجهة 2D',
        'تحديد الكاميرا التي تصوّر المجسمات داخل ViewportFrame',
        'تفعيل الفيزياء والأنيميشن للموديلات داخل ViewportFrame',
        'تدوير المجسم بسلاسة في كل فريم داخل LocalScript'
      ],
      explanation: 'رائع! أتقنت جميع مفاهيم `ViewportFrame`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (ViewportFrame)',
      prompt: `طبّق أساسيات الفيديو السادس عشر:
- أنشئ \`ViewportFrame\` باسم \`"ShopPreview"\` داخل \`game.StarterGui\`.
- أنشئ \`Camera\` بـ \`CFrame = CFrame.new(0, 0, 6)\` واربطها بـ \`ShopPreview.CurrentCamera = cam\` و \`cam.Parent = ShopPreview\`.
- أنشئ \`WorldModel\` داخل \`ShopPreview\` وضع بداخله \`Part\` باسم \`"ItemPart"\`.`,
      starterCode: `-- أنشئ ShopPreview و Camera و WorldModel و ItemPart\n`,
      hint: 'local vp = Instance.new("ViewportFrame") vp.Name = "ShopPreview" vp.Parent = game.StarterGui ثم Camera و WorldModel و Part.',
      validate: (res) => {
        const vp = res.services.StarterGui.FindFirstChild('ShopPreview');
        const cam = vp && vp.CurrentCamera;
        const wm = vp && vp.FindFirstChildOfClass('WorldModel');
        const item = wm && wm.FindFirstChild('ItemPart');
        const camOk = Boolean(cam && cam.ClassName === 'Camera' && cam.CFrame && cam.CFrame.Z === 6);
        const missing = [];
        if (!vp || vp.ClassName !== 'ViewportFrame') missing.push('إنشاء `ViewportFrame` باسم `"ShopPreview"` داخل `game.StarterGui`');
        if (!camOk) missing.push('ربط `ShopPreview.CurrentCamera` بكاميرا في `CFrame.new(0, 0, 6)`');
        if (!wm || !item) missing.push('إضافة `WorldModel` وبداخله `Part` باسم `"ItemPart"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أنشأت `ViewportFrame` احترافي مع `Camera` و `WorldModel` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
