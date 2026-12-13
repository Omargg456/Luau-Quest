'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-33'] = {
  id: 'adv-33',
  number: 33,
  title: 'HapticService — اهتزازات يد التحكم والهاتف (Controller Vibration & HapticController)',
  videoUrl: 'https://www.youtube.com/watch?v=V4VmhlfDliE',
  summary: 'في الحلقة الثالثة والثلاثين من مسار المحترفين نتعلّم خدمة **`HapticService`** لإضافة **اهتزازات تفاعلية (`Rumble / Vibrations`)** على **يد التحكم (`Gamepad`)** أو **الأجهزة اللمسية (`Touch` كالهواتف والأجهزة اللوحية)** على جانب العميل (`LocalScript`)! نغطّي اختبار يد التحكم عبر **`Gamepad Emulator`** في Roblox Studio، فحص دعم الاهتزاز والمحرّكات بـ **`IsVibrationSupported()`** و **`IsMotorSupported()`** (`Enum.VibrationMotor.Large` / `Small`)، تشغيل وإيقاف المحرّك بـ **`SetMotor(inputType, motor, intensity)`** (قيمة بين `0` و `1`)، دعم الهواتف عبر **`Enum.UserInputType.Touch`**، بناء وحدة **`HapticController`** (`ModuleScript`) مع **`task.delay()`** ودعم المدة اللانهائية (`duration == -1`)، وتحدي بناء **نظام الجري السريع بالـ Right Trigger (`ButtonR2`) مع اهتزاز مستمر**!',
  sections: [
    {
      heading: '1. محاكي يد التحكم (`Gamepad Emulator`) + فحص الدعم وتشغيل المحرّكات (`SetMotor`) (00:00 – 11:28)',
      body: `تعمل خدمة **\`HapticService\`** على جانب **العميل (\`LocalScript\`)** لإضفاء واقعية على اللعب (مثل اهتزاز السيارة أو ضربات الأسلحة أو الجري السريع):
- **اختبار بدون يد تحكم فعلية:** من \`File > Beta Features\` فعّل \`Gamepad Emulator\` ثم من \`Test > Controller\` لمحاكاة أزرار يد التحكم بالكيبورد.
- **فحص الدعم قبل التشغيل:**
  - **\`HapticService:IsVibrationSupported(Enum.UserInputType.Gamepad1)\`:** يتأكد إن كان الجهاز يدعم الاهتزاز.
  - **\`HapticService:IsMotorSupported(Enum.UserInputType.Gamepad1, Enum.VibrationMotor.Large)\`:** يتأكد من دعم محرّك معيّن (أشهرها \`Large\` و \`Small\`).
- **التشغيل والإيقاف (\`SetMotor\`):** نستدعي **\`HapticService:SetMotor(inputType, motor, value)\`** بقيمة بين **\`0\` (إيقاف)** و **\`1\` (أقصى شدة)** — ويبقى المحرّك يهتز حتى توقفه بتمرير \`0\`!
- **دعم الهواتف والأجهزة اللوحية:** استبدل \`Enum.UserInputType.Gamepad1\` بـ **\`Enum.UserInputType.Touch\`**!`,
      code: `local HapticService = game:GetService("HapticService")
local gamepad = Enum.UserInputType.Gamepad1
local motor = Enum.VibrationMotor.Large

if HapticService:IsVibrationSupported(gamepad)
  and HapticService:IsMotorSupported(gamepad, motor) then
  HapticService:SetMotor(gamepad, motor, 1) -- تشغيل بأقصى شدة
  task.wait(2)
  HapticService:SetMotor(gamepad, motor, 0) -- إيقاف المحرّك
end`,
      gameUse: `إضافة اهتزاز خفيف (\`0.3–0.5\`) عند القفز والهبوط أو إطلاق النار يجعل لعبتك تبدو بمستوى ألعاب الكونسول الاحترافية!`
    },
    {
      heading: '2. بناء وحدة `HapticController` (`ModuleScript`) مع `task.delay()` والمدة اللانهائية `-1` (11:29 – 18:30)',
      body: `بدلاً من تشغيل وإيقاف المحرّكات يدوياً في كل سكريبت، نبني وحدة منظّمة **\`HapticController\`** في \`ReplicatedStorage\` تضم 3 دوال:
1. **\`isMotorSupported(inputType, motor)\`:** فحص دعم المحرّك.
2. **\`stop(inputType, motor)\`:** إيقاف المحرّك بتمرير شدة \`0\`.
3. **\`start(inputType, motor, intensity, duration)\`:** تشغيل المحرّك بالشدة المطلوبة، ثم:
   - إذا كانت \`duration ~= -1\`: نجدول إيقافه تلقائياً عبر **\`task.delay(duration, function() ... end)\`** (لكي لا يجمّد الكود ويسمح بتشغيل عدة محرّكات معاً!).
   - إذا كانت **\`duration == -1\`**: يستمر الاهتزاز **بشكل مفتوح** حتى نستدعي \`stop()\` يدوياً (مثالي طالما اللاعب يضغط زر الجري!).`,
      code: `-- ModuleScript باسم HapticController في ReplicatedStorage:
local HapticService = game:GetService("HapticService")
local HapticController = {}

function HapticController.isMotorSupported(inputType, motor)
  return HapticService:IsMotorSupported(inputType, motor)
end

function HapticController.stop(inputType, motor)
  HapticService:SetMotor(inputType, motor, 0)
end

function HapticController.start(inputType, motor, intensity, duration)
  HapticService:SetMotor(inputType, motor, intensity)
  if duration ~= -1 then
    task.delay(duration, function()
      HapticController.stop(inputType, motor)
    end)
  end
end

return HapticController`,
      techTip: `استخدام \`task.delay()\` بدلاً من \`task.wait()\` داخل \`HapticController.start\` يسمح بتشغيل محرّكَين (\`Large\` و \`Small\`) في نفس اللحظة بدون تعطيل أحدهما للآخر!`
    },
    {
      heading: '3. تحدي الجري السريع بزر `ButtonR2` (Right Trigger) مع اهتزاز مستمر (18:31 – 25:04)',
      body: `ندمج \`UserInputService\` مع وحدتنا \`HapticController\` في \`LocalScript\` داخل \`StarterCharacterScripts\`:
- عند **\`InputBegan\`**: نفحص \`input.UserInputType == Enum.UserInputType.Gamepad1\` و **\`input.KeyCode == Enum.KeyCode.ButtonR2\`** (الزناد الأيمن)، ثم نرفع \`humanoid.WalkSpeed = 48\` ونبدأ الاهتزاز بمدة مفتوحة \`HapticController.start(..., 1, -1)\`.
- عند **\`InputEnded\`**: عند إفلات \`ButtonR2\`، نوقف الاهتزاز بـ \`HapticController.stop(...)\` ونُعيد \`humanoid.WalkSpeed = 16\`!`,
      code: `UIS.InputBegan:Connect(function(input)
  if input.UserInputType == Enum.UserInputType.Gamepad1
    and input.KeyCode == Enum.KeyCode.ButtonR2 then
    if HapticController.isMotorSupported(input.UserInputType, Enum.VibrationMotor.Small) then
      HapticController.start(input.UserInputType, Enum.VibrationMotor.Small, 1, -1)
      humanoid.WalkSpeed = 48
    end
  end
end)

UIS.InputEnded:Connect(function(input)
  if input.UserInputType == Enum.UserInputType.Gamepad1
    and input.KeyCode == Enum.KeyCode.ButtonR2 then
    HapticController.stop(input.UserInputType, Enum.VibrationMotor.Small)
    humanoid.WalkSpeed = 16
  end
end)`,
      gameUse: `يمكنك دمج هذا النظام مع زيادة \`Camera.FieldOfView\` من الدرس #32 للحصول على تجربة جري سريع متكاملة بصرياً وحسياً!`
    }
  ],
  unlocks: [
    {
      id: 'tool-hapticservice-core',
      name: 'HapticService (:IsVibrationSupported / :IsMotorSupported / :SetMotor)',
      category: 'Services',
      desc: 'فحص دعم الاهتزاز والمحرّكات وتشغيلها/إيقافها (`0` إلى `1`) على `Gamepad1` أو `Touch`.',
      example: 'HapticService:SetMotor(Enum.UserInputType.Gamepad1, Enum.VibrationMotor.Large, 1)'
    },
    {
      id: 'tool-haptic-controller-pattern',
      name: 'HapticController Module (task.delay & duration = -1)',
      category: 'Architecture',
      desc: 'تغليف `HapticService` في `ModuleScript` يدعم الإيقاف التلقائي بـ `task.delay` أو الاستمرار المفتوح بـ `-1`.',
      example: 'HapticController.start(Enum.UserInputType.Gamepad1, Enum.VibrationMotor.Small, 0.5, 2)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي القيمة التي نمرّرها كمعامل ثالث في `HapticService:SetMotor(inputType, motor, value)` لإيقاف اهتزاز المحرّك؟',
      options: [
        '`1`',
        '`0` (حيث `0` = إيقاف، و `1` = أقصى شدة اهتزاز)',
        '`false`',
        '`-1`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! تتراوح شدة الاهتزاز بين `0` (إيقاف تام) و `1` (أقصى شدة).',
      wrongHint: 'تذكّر شرح قيم `SetMotor` في الدقيقة 9:06!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي قيمة من `Enum.UserInputType` نستخدمها مع `HapticService` لتفعيل الاهتزاز على **الهواتف والأجهزة اللوحية**؟',
      options: [
        '`Enum.UserInputType.Keyboard`',
        '`Enum.UserInputType.Touch`',
        '`Enum.UserInputType.MouseButton1`',
        '`Enum.UserInputType.Focus`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `Enum.UserInputType.Touch` مخصصة للهواتف والأجهزة اللوحية اللمسية.',
      wrongHint: 'تذكّر القسم "Making Mobile-Compatible Vibrations" في الدقيقة 10:18!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في وحدة `HapticController` التي بناها الشارح، لماذا استخدم `task.delay(duration, ...)` بدلاً من `task.wait(duration)` داخل دالة `start`؟',
      options: [
        'لأن `task.delay` لا تجمّد تنفيذ الكود وتسمح بتشغيل عدة محرّكات (`Large` و `Small`) في نفس الوقت',
        'لأن `task.wait` لا تعمل في `ModuleScript`',
        'لجعل الاهتزاز أقوى مرتين',
        'لإخفاء أخطاء الشبكة'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `task.delay` تجدول الإيقاف في الخلفية بدون حجب تشغيل محرّكات أخرى بالتوازي.',
      wrongHint: 'تذكّر سبب استخدام `task.delay` الذي ذكره الشارح في الدقيقة 15:08!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات HapticService',
      prompt: 'طابق كل أداة من الفيديو الثالث والثلاثين بوظيفتها الصحيحة:',
      items: [
        { label: 'IsVibrationSupported(inputType)', answer: 'التحقق من دعم الجهاز للاهتزاز قبل تشغيله' },
        { label: 'Enum.VibrationMotor.Large / Small', answer: 'تحديد نقطة المحرّك المراد اهتزازها داخل يد التحكم' },
        { label: 'duration = -1 في HapticController', answer: 'تشغيل اهتزاز مستمر حتى يتم إيقافه يدوياً بـ stop()' },
        { label: 'Enum.KeyCode.ButtonR2', answer: 'الزناد الأيمن (Right Trigger) في يد التحكم لتفعيل الجري السريع' }
      ],
      choices: [
        'التحقق من دعم الجهاز للاهتزاز قبل تشغيله',
        'تحديد نقطة المحرّك المراد اهتزازها داخل يد التحكم',
        'تشغيل اهتزاز مستمر حتى يتم إيقافه يدوياً بـ stop()',
        'الزناد الأيمن (Right Trigger) في يد التحكم لتفعيل الجري السريع'
      ],
      explanation: 'رائع! أتقنت خدمة `HapticService` وبناء وحدة `HapticController` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Haptic Sprint Toggle)',
      prompt: `طبّق منطق تفعيل الجري السريع مع الاهتزاز المستمر الذي تعلمته في الفيديو الثالث والثلاثين:
- لديك \`local hum = game.Players.LocalPlayer.Character.Humanoid\` و \`local duration = -1\`.
- إذا كان \`duration == -1\`، ارفع \`hum.WalkSpeed = 48\` واطبع \`"Sprint vibration started!"\`.`,
      starterCode: `local hum = game.Players.LocalPlayer.Character.Humanoid
local duration = -1

-- إذا كان duration == -1 اجعل hum.WalkSpeed = 48 واطبع "Sprint vibration started!"
`,
      hint: 'if duration == -1 then hum.WalkSpeed = 48 print("Sprint vibration started!") end',
      validate: (res) => {
        const hum = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('Humanoid');
        const wsOk = Boolean(hum && hum.WalkSpeed === 48);
        const outOk = res.outputs.some(s => String(s).includes('Sprint vibration started!'));
        if (wsOk && outOk) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! فعّلت الجري السريع مع الاهتزاز المستمر بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من ضبط `hum.WalkSpeed = 48` وطباعة `"Sprint vibration started!"`.' };
      }
    }
  ]
};
