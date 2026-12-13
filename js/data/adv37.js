'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-37'] = {
  id: 'adv-37',
  number: 37,
  title: 'Raycasting — إطلاق الأشعة والأسلحة والـ Shapecasts (Raycast / RaycastParams / Spherecast)',
  videoUrl: 'https://www.youtube.com/watch?v=u6I17z6ggUg',
  summary: 'في الحلقة السابعة والثلاثين من مسار المحترفين نتقن أحد أشهر وأهم المفاهيم في برمجة روبلوكس: **إطلاق الأشعة (`Raycasting`)**! نغطّي مفهوم الشعاع الخفي (`Origin` + `Direction`) وإطلاقه عبر **`workspace:Raycast(origin, direction, params)`**، قراءة خصائص النتيجة **`RaycastResult`** الخمس (`Instance`, `Position`, `Material`, `Normal`, `Distance`)، بناء دالة **تصوير الشعاع (`visualizeRay`)** بحساب `length = direction.Magnitude` و `midpoint = origin + direction * 0.5`، تصفية الأجسام عبر **`RaycastParams.new()`** (`FilterDescendantsInstances` و `Enum.RaycastFilterType.Exclude / Include`)، بناء **نظام سلاح ناري متكامل (`Gun System`)** مع تجنّب تسريب الذاكرة (`Memory Leaks`)، ثم ترقية السلاح إلى **`workspace:Spherecast()`** لإطلاق مقذوفات ذات حجم (`Volume / Shapecasts`)!',
  sections: [
    {
      heading: '1. أساسيات `workspace:Raycast()` و `RaycastResult` وتصوير الشعاع (`visualizeRay`) (00:00 – 14:30)',
      body: `**\`Raycasting\`** هو إطلاق خط خفي من نقطة بداية (**\`Origin\`**) في اتجاه وطول محددين (**\`Direction\`**) لاكتشاف أول جسم يصطدم به في العالم 3D:
- **إطلاق الشعاع:** نستدعي **\`local rayResult = workspace:Raycast(origin, direction, params)\`**.
- **خصائص \`RaycastResult\` (إذا لم يكن \`nil\`):**
  - **\`rayResult.Instance\`:** الجزء (\`BasePart\`) الذي اصطدم به الشعاع.
  - **\`rayResult.Position\`:** نقطة الاصطدام الدقيقة (\`Vector3\`).
  - **\`rayResult.Material\`:** مادة الجسم المصاب.
  - **\`rayResult.Normal\`:** المتجه العمودي على السطح المصاب.
  - **\`rayResult.Distance\`:** المسافة بالستادز من \`Origin\` حتى نقطة الاصطدام.
- **تصوير الشعاع بصرياً (\`visualizeRay\`):** نحسب طول الليزر \`length = direction.Magnitude\` ونقطة المنتصف **\`midpoint = origin + direction * 0.5\`**، ثم نضبط \`part.Size = Vector3.new(0.1, 0.1, length)\` و \`part.CFrame = CFrame.new(midpoint, origin + direction)\` ونحذفه بـ \`Debris:AddItem(part, 0.5)\`!`,
      code: `local origin = originPart.Position
local direction = Vector3.new(100, 0, 0) -- 100 ستاد باتجاه +X

local rayResult = workspace:Raycast(origin, direction)
if rayResult then
  print("Hit:", rayResult.Instance.Name, "at distance:", rayResult.Distance)
end

-- تصوير الشعاع بصرياً:
local length = direction.Magnitude
local midpoint = origin + direction * 0.5
laser.Size = Vector3.new(0.1, 0.1, length)
laser.CFrame = CFrame.new(midpoint, origin + direction)`,
      gameUse: `يُستخدم \`Raycast\` في الأسلحة النارية (\`Hitscan Guns\`)، الأبراج الآلية (\`Turrets\`)، أنظمة البناء ووضع الأثاث، واكتشاف ضربات السيوف!`
    },
    {
      heading: '2. معاملات التصفية (`RaycastParams`) وبناء نظام سلاح ناري بدون تسريب ذاكرة (14:31 – 34:25)',
      body: `لتجاهل أجسام معيّنة (مثل شخصية اللاعب نفسه أو مؤثرات الطلقات البصرية) نستخدم **\`RaycastParams.new()\`**:
- **\`params.FilterDescendantsInstances = { player.Character, bulletVisualsFolder }\`**
- **\`params.FilterType = Enum.RaycastFilterType.Exclude\`** (استبعاد القائمة) أو **\`Include\`** (الاقتصار على القائمة فقط).
- **نظام السلاح الناري (\`Gun System\`):**
  1. في \`LocalScript\` داخل \`Tool\`: عند \`Tool.Activated\` نرسل \`pointPart.Position\` و \`mouse.Hit.Position\` عبر \`RemoteEvent:FireServer()\`.
  2. في \`Server Script\`: نحسب **\`direction = (mousePos - origin).Unit * distanceMultiplier\`**، نُنشئ \`RaycastParams\` **جديداً ومحلّياً داخل الحدث** (لتجنب **تسريب الذاكرة \`Memory Leak\`** من تراكم مراجع الطلقات المحذوفة في جدول عالمي!)، ونضع الطلقات البصرية في مجلد \`BulletVisuals\` نستبعده قبل إطلاق الشعاع، ثم نبحث عن شخصية الهدف عبر **\`rayResult.Instance:FindFirstAncestorOfClass("Model")\`** ونُلحق الضرر بـ \`humanoid:TakeDamage(damage)\`!`,
      code: `fireGun.OnServerEvent:Connect(function(player, origin, mousePos)
  local direction = (mousePos - origin).Unit * 50

  -- إنشاء RaycastParams محلياً في كل طلقة لمنع تسريب الذاكرة:
  local params = RaycastParams.new()
  params.FilterType = Enum.RaycastFilterType.Exclude
  params.FilterDescendantsInstances = { player.Character, workspace.BulletVisuals }

  local result = workspace:Raycast(origin, direction, params)
  if result then
    local model = result.Instance:FindFirstAncestorOfClass("Model")
    local hum = model and model:FindFirstChildOfClass("Humanoid")
    if hum then
      hum:TakeDamage(15)
    end
  end
end)`,
      warningTip: `احذر! لا تُخزّن مراجع الطلقات البصرية في جدول عالمي (\`Global Table\`) دون حذفها؛ لأن \`Debris:AddItem\` يحذفها من \`Workspace\` لكن المرجع يبقى في الجدول مسبباً **تسريب ذاكرة (\`Memory Leak\`)**! ضعها في مجلد واحد (\`BulletVisuals\`) واستبعد المجلد!`
    },
    {
      heading: '3. الأشعة ذات الحجم (`Spherecast` و `Blockcast` / `Shapecasts`) (34:26 – 46:02)',
      body: `الشعاع العادي (\`Raycast\`) خط رفيع جداً؛ أما إذا أردت رصاصة ضخمة أو صندوق تصادم بحجم فعلي (**\`Volume\`**)، فنستخدم **\`Shapecasts\`** مثل **\`workspace:Spherecast(origin, radius, direction, params)\`** أو \`Blockcast\`:
- تأخذ \`Spherecast\` **4 معاملات** بإضافة **\`radius\`** (نصف قطر الكرة بالستادز) كمعامل ثانٍ!
- لتصوير طلقة \`Spherecast\` بأسطوانة (\`Cylinder\`):
  - الطول = \`distance = (endPos - origin).Magnitude\` (على محور \`X\` للأسطوانة في روبلوكس).
  - القطر = \`bulletRadius * 2\` (على محورَي \`Y\` و \`Z\`).
  - نُوجّهها عبر \`CFrame.lookAt(midpoint, endPos) * CFrame.Angles(0, math.rad(90), 0)\` لتتطابق الأسطوانة مع مسار الطلقة!`,
      code: `local bulletRadius = 2
local result = workspace:Spherecast(origin, bulletRadius, direction, params)

local endPos = result and result.Position or (origin + direction)
local distance = (endPos - origin).Magnitude
local midpoint = origin + direction * 0.5

bullet.Size = Vector3.new(distance, bulletRadius * 2, bulletRadius * 2)
bullet.CFrame = CFrame.lookAt(midpoint, endPos) * CFrame.Angles(0, math.rad(90), 0)`,
      techTip: `استخدم \`Spherecast\` للأسلحة ذات المقذوفات العريضة (مثل كرات الطاقة والليزر العريض) لتوسيع الـ Hitbox وجعل الإصابة أكثر سلاسة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-workspace-raycast',
      name: 'workspace:Raycast() & RaycastResult',
      category: 'Functions',
      desc: 'إطلاق شعاع خفي (`origin`, `direction`, `params`) وقراءة `Instance`, `Position`, `Material`, `Normal`, `Distance`.',
      example: 'local res = workspace:Raycast(origin, direction, params)'
    },
    {
      id: 'tool-raycast-params',
      name: 'RaycastParams.new() (Exclude / Include)',
      category: 'Data Types',
      desc: 'تصفية الأجسام المستثناة أو المشمولة في الشعاع مع تجنّب تسريب الذاكرة باستخدام مجلد للطلقات.',
      example: 'local p = RaycastParams.new()\np.FilterType = Enum.RaycastFilterType.Exclude'
    },
    {
      id: 'tool-spherecast-shapecast',
      name: 'workspace:Spherecast(origin, radius, direction, params)',
      category: 'Functions',
      desc: 'إطلاق شعاع بحجم كروي (`Volume`) لإنشاء طلقات عريضة و Hitboxes أكبر من الشعاع الرفيع.',
      example: 'local res = workspace:Spherecast(origin, 2, direction, params)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند استخدام `workspace:Raycast(origin, direction, params)` وعدم اصطدام الشعاع بأي جسم، ماذا تُرجع الدالة؟',
      options: [
        'جدولاً فارغاً `{}`',
        '`nil` (لذلك نفحص دائماً `if rayResult then` قبل قراءة خصائصه)',
        '`0`',
        '`false`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! إذا لم يصطدم الشعاع بشيء ترجع `nil`، وإذا اصطدم ترجع كائن `RaycastResult` بخصائصه الخمس.',
      wrongHint: 'تذكّر الشرط `if rayResult then` في الدقيقة 6:21!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في دالة تصوير الشعاع (`visualizeRay`)، كيف نحسب نقطة المنتصف (`midpoint`) الصحيحة لوضع جزء الليزر بين البداية والنهاية؟',
      options: [
        '`origin + direction * 0.5`',
        '`origin * direction`',
        '`direction - origin`',
        '`origin / 2`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `origin + direction * 0.5` تضع مركز قطعة الليزر في منتصف المسافة تماماً بين نقطة البداية ونهاية الشعاع.',
      wrongHint: 'تذكّر معادلة `midpoint` التي شرحها في الدقيقة 9:18!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا حذّر الشارح في تعديل المونتاج من وضع الطلقات البصرية في جدول عالمي (`excludedParts`) مع `Debris:AddItem`، وكيف أصلح ذلك؟',
      options: [
        'لأن مراجع الطلقات المحذوفة تبقى متراكمة في الجدول مسببةً **تسريب ذاكرة (`Memory Leak`)**؛ والحل وضعها في مجلد واحد (`BulletVisuals`) وإنشاء `RaycastParams` محلياً في كل طلقة',
        'لأن `Debris` لا يعمل مع `Raycast`',
        'لأن الجداول في Luau لا تقبل أكثر من 5 عناصر',
        'لجعل الليزر أبطأ'
      ],
      correctIndex: 0,
      explanation: 'صحيح! إنشاء قائمة الاستبعاد محلياً مع استبعاد مجلد `BulletVisuals` يمنع تسريب الذاكرة ويحافظ على أداء السيرفر.',
      wrongHint: 'تذكّر ملاحظة "Post-edit BrawlDev" في الدقيقة 28:43!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Raycasting & Shapecasts',
      prompt: 'طابق كل أداة من الفيديو السابع والثلاثين بدورها الصحيح:',
      items: [
        { label: 'rayResult.Instance & .Position', answer: 'الجسم المصاب ونقطة الاصطدام الدقيقة (Vector3)' },
        { label: 'Enum.RaycastFilterType.Exclude', answer: 'استبعاد قائمة الأجسام المحددة من اكتشاف الشعاع' },
        { label: 'FindFirstAncestorOfClass("Model")', answer: 'الوصول لموديل الشخصية انطلاقاً من أي طرف أصابه الشعاع' },
        { label: 'workspace:Spherecast(origin, r, dir, params)', answer: 'إطلاق شعاع بحجم كروي (Volume) لإنشاء طلقات ذات Hitbox أوسع' }
      ],
      choices: [
        'الجسم المصاب ونقطة الاصطدام الدقيقة (Vector3)',
        'استبعاد قائمة الأجسام المحددة من اكتشاف الشعاع',
        'الوصول لموديل الشخصية انطلاقاً من أي طرف أصابه الشعاع',
        'إطلاق شعاع بحجم كروي (Volume) لإنشاء طلقات ذات Hitbox أوسع'
      ],
      explanation: 'رائع! أتقنت الـ `Raycasting` والـ `RaycastParams` والـ `Spherecast` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Ray Midpoint & Length)',
      prompt: `طبّق حسابات تصوير الشعاع (\`visualizeRay\`) التي تعلمتها في الفيديو السابع والثلاثين:
- لديك \`local origin = Vector3.new(0, 0, 0)\` و \`local direction = Vector3.new(0, 0, 100)\`.
- احسب \`local length = direction.Magnitude\` و \`local midpoint = origin + direction * 0.5\`.
- اطبع \`"Len: " .. length .. " MidZ: " .. midpoint.Z\` (\`"Len: 100 MidZ: 50"\`).`,
      starterCode: `local origin = Vector3.new(0, 0, 0)
local direction = Vector3.new(0, 0, 100)

-- احسب length و midpoint واطبع "Len: 100 MidZ: 50"
`,
      hint: 'local length = direction.Magnitude local midpoint = origin + direction * 0.5 print("Len: " .. length .. " MidZ: " .. midpoint.Z)',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Len: 100 MidZ: 50'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! حسبت طول الشعاع ونقطة المنتصف لتصوير الـ `Raycast` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Len: 100 MidZ: 50"`.' };
      }
    }
  ]
};
