'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-32'] = {
  id: 'adv-32',
  number: 32,
  title: 'Camera Manipulation — التحكم بالكاميرا والمشاهد السينمائية ووضع المشاهدة (CurrentCamera & Spectate)',
  videoUrl: 'https://www.youtube.com/watch?v=FhCNvyuZ-mE',
  summary: 'في الحلقة الثانية والثلاثين من مسار المحترفين نتعلّم **التحكم بالكاميرا (`Camera Manipulation`)** على جانب **العميل (`LocalScript` فقط)** لأن لكل لاعب كاميرته الخاصة! نغطّي إعدادات البداية في `StarterPlayer` (`CameraMaxZoomDistance`, `CameraMinZoomDistance`, `CameraMode`, و `DevCameraOcclusionMode: Invisicam`)، خصائص الكاميرا **`CameraType`** (`Custom`, `Attach`, `Fixed`, `Orbital`, و **`Scriptable`**) و **`CameraSubject`**، لماذا نستخدم **`workspace.CurrentCamera`** وليس `workspace.Camera`، تحريك الكاميرا بسلاسة للمشاهد السينمائية (**`Cutscenes`**) عبر **`TweenService`**، خصائص العرض (**`FieldOfView`** لـ Shift-to-Sprint والتكبير، و **`Focus`**)، دالة **`GetPartsObscuringTarget()`** لكشف الأجسام الحاجبة، تحويل الإحداثيات 3D إلى 2D بـ **`WorldToScreenPoint()`** و **`WorldToViewportPoint()`**، وتحدي بناء **واجهة وضع المشاهدة (`Spectator Mode GUI`)**!',
  sections: [
    {
      heading: '1. إعدادات `StarterPlayer` + `CurrentCamera` + `CameraType.Scriptable` والمشاهد السينمائية (00:00 – 13:29)',
      body: `كل تعديل على الكاميرا يتم في **\`LocalScript\`** (مثل \`StarterPlayerScripts\`):
- **إعدادات البداية في \`StarterPlayer\`:** يمكنك تقييد التقريب والتبعيد (\`CameraMinZoomDistance\` / \`CameraMaxZoomDistance\`)، قفل المنظور الأول (\`CameraMode = LockFirstPerson\`)، وتبديل \`DevCameraOcclusionMode\` إلى **\`Invisicam\`** لجعل الجدران الحاجبة شفافة بدلاً من تقريب الكاميرا!
- **\`workspace.CurrentCamera\` مقابل \`workspace.Camera\`:** استخدم دائماً **\`workspace.CurrentCamera\`** للوصول لكاميرا اللاعب المحلي.
- **سر \`CameraType = Enum.CameraType.Scriptable\`:** إذا حاولت تعديل \`camera.CFrame\` مباشرة دون تغيير \`CameraType\` إلى **\`Scriptable\`**، فسيُعيد نظام كاميرا روبلوكس الافتراضي تجاوز تعديلك فوراً!
- **المشاهد السينمائية (\`Cutscenes\`):** بعد ضبط \`CameraType = Enum.CameraType.Scriptable\`، نضع الكاميرا عند \`startPart.CFrame\` ثم نستخدم **\`TweenService:Create(camera, TweenInfo.new(2), { CFrame = endPart.CFrame }):Play()\`** لانتقال سينمائي سلس!`,
      code: `-- داخل LocalScript في StarterPlayerScripts:
local TweenService = game:GetService("TweenService")
local camera = workspace.CurrentCamera
local startPart = workspace:WaitForChild("Start")
local endPart = workspace:WaitForChild("End")

task.wait(1)
camera.CameraType = Enum.CameraType.Scriptable
camera.CFrame = startPart.CFrame

TweenService:Create(
  camera,
  TweenInfo.new(2),
  { CFrame = endPart.CFrame }
):Play()`,
      warningTip: `لا تنسَ ضبط \`camera.CameraType = Enum.CameraType.Scriptable\` قبل تحريك \`camera.CFrame\`، وإعادتها إلى \`Enum.CameraType.Custom\` عند انتهاء المشهد السينمائي!`
    },
    {
      heading: '2. `FieldOfView` و `Focus` و `GetPartsObscuringTarget` و `WorldToScreenPoint` (13:30 – 24:17)',
      body: `أدوات احترافية متقدمة في كائن الكاميرا:
- **\`camera.FieldOfView\` (\`FOV\`):** الافتراضي \`70\`. رفعه (مثلاً إلى \`90–100\`) يوسّع مجال الرؤية ويمنح إحساس السرعة عند **الجري السريع (\`Shift to Sprint\`)**، وخفضه (مثلاً إلى \`40\`) يُقرّب المشهد (\`Zoom / Aim\`)!
- **\`camera.Focus\`:** النقطة التي يمنحها محرك الرسوميات أولوية الرندر (تتحدث تلقائياً إلا في وضع \`Scriptable\` حيث يمكنك تحديثها بـ \`RunService\`).
- **\`camera:GetPartsObscuringTarget(castPoints, ignoreList)\`:** تُرجع جدولاً بكل الأجزاء التي تحجب رؤية الكاميرا لنقطة \`Vector3\` معيّنة (تذكّر إضافة الهدف نفسه إلى \`ignoreList\`!).
- **\`camera:WorldToScreenPoint(pos)\` و \`WorldToViewportPoint(pos)\`:** تحوّلان موقعاً ثلاثي الأبعاد \`Vector3\` إلى إحداثيات شاشة \`2D\` (\`vec.X, vec.Y\`) مع قيمة \`onScreen\`؛ والفرق الوحيد أن \`WorldToViewportPoint\` تتجاهل الشريط العلوي (\`GuiInset\`)!`,
      code: `-- تأثير الجري السريع (تغيير FieldOfView):
camera.FieldOfView = 90

-- تحويل موقع عملة 3D إلى موقع 2D على الشاشة:
local screenPos, onScreen = camera:WorldToScreenPoint(coin.Position)
if onScreen then
  coinIcon.Position = UDim2.fromOffset(screenPos.X, screenPos.Y)
end`,
      gameUse: `\`WorldToScreenPoint\` هي السر وراء تأثير طيران العملات من مكانها في العالم 3D إلى عدّاد العملات في الواجهة 2D!`
    },
    {
      heading: '3. تحدي بناء وضع المشاهدة (`Spectator Mode GUI` عبر `CameraSubject`) (24:18 – 29:39)',
      body: `لبناء نظام مشاهدة اللاعبين (\`Spectate Mode\`) في ألعاب الجولات:
- الفكرة الأساسية هي تغيير **\`camera.CameraSubject\`** إلى **\`targetPlayer.Character.Humanoid\`**!
- نحتفظ بقائمة اللاعبين \`playerList = Players:GetPlayers()\` ومؤشّر \`index = 1\`:
  - عند الضغط على زر **اليمين**: نزيد \`index += 1\`، وإذا تجاوز \`#playerList\` نُعيده إلى \`1\` (التفاف دائري).
  - عند الضغط على زر **اليسار**: ننقص \`index -= 1\`، وإذا أصبح \`< 1\` نُعيده إلى \`#playerList\`.
  - وعند إغلاق وضع المشاهدة نُعيد \`camera.CameraSubject = localPlayer.Character.Humanoid\`!`,
      code: `local Players = game:GetService("Players")
local camera = workspace.CurrentCamera
local index = 1

local function updateCamera()
  local list = Players:GetPlayers()
  local target = list[index]
  if target and target.Character then
    local hum = target.Character:FindFirstChild("Humanoid")
    if hum then
      camera.CameraSubject = hum
    end
  end
end`,
      techTip: `لإعادة الكاميرا للاعبك في أي وقت بعد المشاهدة، عيّن \`camera.CameraSubject = Players.LocalPlayer.Character.Humanoid\`!`
    }
  ],
  unlocks: [
    {
      id: 'tool-currentcamera-scriptable',
      name: 'workspace.CurrentCamera & Enum.CameraType.Scriptable',
      category: 'Properties',
      desc: 'الوصول لكاميرا اللاعب المحلي وتفعيل وضع `Scriptable` لتحريك `camera.CFrame` بحرية مع `TweenService`.',
      example: 'workspace.CurrentCamera.CameraType = Enum.CameraType.Scriptable'
    },
    {
      id: 'tool-camera-subject-fov',
      name: 'Camera.CameraSubject & Camera.FieldOfView',
      category: 'Properties',
      desc: 'تغيير الهدف المتابَع لبناء وضع المشاهدة (`Spectate`)، وتعديل مجال الرؤية `FOV` للجري السريع والتكبير.',
      example: 'camera.CameraSubject = targetHumanoid\ncamera.FieldOfView = 90'
    },
    {
      id: 'tool-camera-projection',
      name: 'GetPartsObscuringTarget() & WorldToScreenPoint()',
      category: 'Functions',
      desc: 'كشف الأجزاء الحاجبة للرؤية، وتحويل إحداثيات 3D إلى إحداثيات 2D على الشاشة.',
      example: 'local pos, onScreen = camera:WorldToScreenPoint(part.Position)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا لم يتحرك موقع الكاميرا عند كتابة `workspace.CurrentCamera.CFrame = CFrame.new(100, 100, 100)` بمفردها؟',
      options: [
        'لأن نظام كاميرا روبلوكس الافتراضي يتجاوز التعديل؛ يجب ضبط `camera.CameraType = Enum.CameraType.Scriptable` أولاً',
        'لأن الكاميرا لا تملك خاصية `CFrame`',
        'لأن الكود يجب أن يكون في `ServerScriptService`',
        'لأن الرقم `100` كبير جداً'
      ],
      correctIndex: 0,
      explanation: 'صحيح! يجب تحويل `CameraType` إلى `Scriptable` لإيقاف نظام الكاميرا الافتراضي والسماح للسكريبت بالتحكم بـ `CFrame`.',
      wrongHint: 'تذكّر التجربة التي قام بها الشارح في الدقيقة 8:36!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الخاصية التي نغيّرها في `workspace.CurrentCamera` لبناء نظام **المشاهدة (`Spectate Mode`)** ومتابعة لاعب آخر؟',
      options: [
        '`camera.FieldOfView`',
        '`camera.CameraSubject` (نعيّنها إلى `Humanoid` اللاعب الآخر)',
        '`camera.Focus`',
        '`camera.Name`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! تعيين `camera.CameraSubject = targetPlayer.Character.Humanoid` يجعل الكاميرا تتابع اللاعب الآخر تلقائياً.',
      wrongHint: 'تذكّر شرح `CameraSubject` وتحدي `Spectator Mode GUI` في الدقيقة 26:14!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الوحيد بين `camera:WorldToScreenPoint(pos)` و `camera:WorldToViewportPoint(pos)`؟',
      options: [
        '`WorldToViewportPoint` تتجاهل الشريط العلوي (`GuiInset`) بينما `WorldToScreenPoint` تأخذه في الحسبان',
        '`WorldToScreenPoint` تعمل على السيرفر فقط',
        '`WorldToViewportPoint` تغيّر لون الكاميرا',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! الفرق الوحيد هو تجاهل `GuiInset` في `WorldToViewportPoint`.',
      wrongHint: 'تذكّر التوضيح في الدقيقة 23:30!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Camera Manipulation',
      prompt: 'طابق كل أداة من الفيديو الثاني والثلاثين بوظيفتها الصحيحة:',
      items: [
        { label: 'DevCameraOcclusionMode = Invisicam', answer: 'جعل الجدران الحاجبة شفافة بدلاً من تقريب الكاميرا' },
        { label: 'camera.FieldOfView = 95', answer: 'توسيع مجال الرؤية لإعطاء إحساس السرعة عند الجري (Sprint)' },
        { label: 'camera:GetPartsObscuringTarget()', answer: 'إرجاع جدول بالأجزاء التي تحجب رؤية الكاميرا لهدف معيّن' },
        { label: 'camera:WorldToScreenPoint(pos)', answer: 'تحويل موقع 3D في العالم إلى إحداثيات 2D على الشاشة' }
      ],
      choices: [
        'جعل الجدران الحاجبة شفافة بدلاً من تقريب الكاميرا',
        'توسيع مجال الرؤية لإعطاء إحساس السرعة عند الجري (Sprint)',
        'إرجاع جدول بالأجزاء التي تحجب رؤية الكاميرا لهدف معيّن',
        'تحويل موقع 3D في العالم إلى إحداثيات 2D على الشاشة'
      ],
      explanation: 'رائع! أتقنت التحكم بالكاميرا والمشاهد السينمائية ووضع المشاهدة.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Spectate Index Cycling)',
      prompt: `طبّق منطق التنقّل الدائري بين اللاعبين في \`Spectate Mode\` الذي تعلمته في الفيديو الثاني والثلاثين:
- لديك \`local players = {"Omar", "Sami", "Ali"}\` و \`local index = 3\`.
- نفّذ نقرة زر اليمين: زد \`index += 1\`، وإذا كان \`index > #players\` فأعِده إلى \`1\`.
- اطبع \`"Spectating: " .. players[index]\` (\`"Spectating: Omar"\`).`,
      starterCode: `local players = {"Omar", "Sami", "Ali"}
local index = 3

-- زد index بـ 1 مع الالتفاف إلى 1 إذا تجاوز #players ثم اطبع "Spectating: Omar"
`,
      hint: 'index += 1 if index > #players then index = 1 end print("Spectating: " .. players[index])',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Spectating: Omar'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت الالتفاف الدائري لوضع المشاهدة بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Spectating: Omar"` بعد الالتفاف من 3 إلى 1.' };
      }
    }
  ]
};
