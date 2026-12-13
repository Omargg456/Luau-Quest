'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-29'] = {
  id: 'adv-29',
  number: 29,
  title: 'Humanoid — الخصائص والحالات والدوال وبناء نظام القفز المزدوج (Double Jump)',
  videoUrl: 'https://www.youtube.com/watch?v=MSzs0ran6fE',
  summary: 'في الحلقة التاسعة والعشرين من مسار المحترفين نتقن كائن **`Humanoid`** — القلب النابض الذي يحوّل أي `Model` إلى شخصية حية (`Character` أو `NPC`)! نغطّي الخصائص الأساسية (**`WalkSpeed`**, **`JumpPower` / `JumpHeight`**, **`Health` / `MaxHealth`**) وكيفية تبديل إعداد القفز إلى `JumpPower`، رصد حالات الشخصية عبر **`Humanoid.StateChanged`** و **`Enum.HumanoidStateType`** (`Running`, `Jumping`, `Freefall`, `Landed`)، قراءة وتغيير الحالة برمجياً بـ **`:GetState()`** و **`:ChangeState()`**، الدوال العملية (**`:TakeDamage()`**, **`Seat:Sit(humanoid)`**, والفرق الحاسم بين **`humanoid:MoveTo()`** للمشي و **`character:MoveTo()`** للانتقال الفوري)، وتطبيق عملي كامل لبناء **نظام القفز المزدوج (`Double Jump`)** باستخدام `DateTime.now().UnixTimestampMillis / 1000`!',
  sections: [
    {
      heading: '1. ما هو `Humanoid`؟ + الخصائص الأساسية (`WalkSpeed`, `JumpPower`, `Health / MaxHealth`) (00:00 – 09:01)',
      body: `وجود كائن **\`Humanoid\`** داخل \`Model\` هو ما يمنحه وظائف الشخصية الحقيقية (المشي، القفز، الصحة، شريط الاسم)، وإذا حُذف يتحوّل النموذج إلى مجرد قطع جامدة.
- **الخصائص الأساسية (والقيم الافتراضية):**
  - **\`WalkSpeed\`:** سرعة المشي (الافتراضي \`16\`).
  - **\`JumpPower\` / \`JumpHeight\`:** قوة أو ارتفاع القفز (الافتراضي في \`Game Settings > World\` هو \`JumpHeight\`، ويمكن تحويله إلى \`JumpPower\` بقيمة افتراضية \`50\`).
  - **\`Health\` و \`MaxHealth\`:** الصحة الحالية والحد الأقصى للصحة (الافتراضي \`100\`). ==انتبه:== عند رفع \`MaxHealth\` إلى \`200\` تبقى \`Health\` عند \`100\` (وتبدأ بالتجدد تدريجياً) ما لم ترفع \`Health = 200\` أيضاً؛ ولا يمكن لـ \`Health\` تجاوز \`MaxHealth\`!`,
      code: `local character = script.Parent
local humanoid = character:WaitForChild("Humanoid")

humanoid.WalkSpeed += 16
humanoid.JumpPower += 20
humanoid.MaxHealth = 200
humanoid.Health = 200`,
      gameUse: `تعديل \`WalkSpeed\` و \`JumpPower\` و \`MaxHealth\` هو الأساس في أنظمة الجري السريع (\`Sprint\`)، الجرعات (\`Potions\`)، وترقيات المستويات في ألعاب الـ RPG!`
    },
    {
      heading: '2. حالات الـ `Humanoid` (`StateChanged` / `:GetState()` / `:ChangeState()`) والدوال المفيدة (09:02 – 19:32)',
      body: `لمعرفة ما تفعله الشخصية في كل لحظة والتحكم بها برمجياً:
- **رصد تغيّر الحالة (\`Humanoid.StateChanged\`):** يُمرّر معاملين \`(oldState, newState)\` من نوع **\`Enum.HumanoidStateType\`** (عند القفز تمرّ الشخصية بالتسلسل: \`Running\` ← \`Jumping\` ← \`Freefall\` ← \`Landed\` ← \`Running\`).
- **فحص وتغيير الحالة مباشرة:** نستخدم **\`humanoid:GetState()\`** لمعرفة الحالة الحالية، و **\`humanoid:ChangeState(Enum.HumanoidStateType.Jumping)\`** لإجبار الشخصية على الدخول في حالة معيّنة!
- **أهم الدوال العملية:**
  - **\`humanoid:TakeDamage(amount)\`:** ينقص الصحة بأمان (ويحترم الـ \`ForceField\` عكس تعديل \`Health\` مباشرة!).
  - **\`seat:Sit(humanoid)\`:** يُجلس الشخصية إجبارياً على \`Seat\` أو \`VehicleSeat\`.
  - **الفرق بين \`:MoveTo()\` للـ \`Humanoid\` والـ \`Character\`:**
    - **\`humanoid:MoveTo(pos)\`:** يجعل الشخصية **تمشي** نحو الموقع (بدون \`Pathfinding\`).
    - **\`character:MoveTo(pos)\`:** **ينقل الشخصية فوراً (\`Teleport\`)** إلى الموقع!`,
      code: `humanoid.StateChanged:Connect(function(oldState, newState)
  if newState == Enum.HumanoidStateType.Jumping then
    print("Player is currently jumping!")
  end
end)

humanoid:TakeDamage(10)
-- للمشي نحو نقطة:
humanoid:MoveTo(workspace.PointPart.Position)
-- أما للنقل الفوري (Teleport):
-- character:MoveTo(workspace.PointPart.Position)`,
      warningTip: `احفظ الفرق جيداً: \`humanoid:MoveTo(pos)\` = **مشي تدريجي**، بينما \`character:MoveTo(pos)\` = **انتقال فوري (Teleport)**!`
    },
    {
      heading: '3. تطبيق عملي: بناء نظام القفز المزدوج (`Double Jump System`) (19:33 – 29:57)',
      body: `ندمج \`UserInputService\` و \`Humanoid.StateChanged\` و \`:GetState()\` و \`:ChangeState()\` و \`DateTime\` لبناء قفز مزدوج سلس ومضبوط:
1. نحتفظ بمتغيرين: \`previousJump\` (وقت آخر قفزة عبر **\`DateTime.now().UnixTimestampMillis / 1000\`** بدل \`tick()\` المهجور!) و \`isDoubleJumping = false\`.
2. في \`humanoid.StateChanged\`: عند \`Landed\` نُعيد \`isDoubleJumping = false\` (لتفعيل القفز المزدوج مجدداً)، وعند \`Jumping\` نحفظ وقت القفزة في \`previousJump\`.
3. في \`UIS.InputBegan\` عند ضغط \`Space\`: نتحقق من مرور فاصل زمني بسيط (\`>= 0.2\` ثانية) وأن \`humanoid:GetState() == Enum.HumanoidStateType.Freefall\` و \`not isDoubleJumping\`، ثم نضبط \`isDoubleJumping = true\` ونستدعي **\`humanoid:ChangeState(Enum.HumanoidStateType.Jumping)\`**!`,
      code: `local UIS = game:GetService("UserInputService")
local humanoid = script.Parent:WaitForChild("Humanoid")

local function nowSeconds()
  return DateTime.now().UnixTimestampMillis / 1000
end

local previousJump = nowSeconds()
local isDoubleJumping = false

humanoid.StateChanged:Connect(function(_, newState)
  if newState == Enum.HumanoidStateType.Landed then
    isDoubleJumping = false
  elseif newState == Enum.HumanoidStateType.Jumping then
    previousJump = nowSeconds()
  end
end)

UIS.InputBegan:Connect(function(input, gp)
  if gp then return end
  if input.KeyCode == Enum.KeyCode.Space then
    if (nowSeconds() - previousJump) >= 0.2
      and humanoid:GetState() == Enum.HumanoidStateType.Freefall
      and not isDoubleJumping then
      isDoubleJumping = true
      humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
    end
  end
end)`,
      techTip: `قسمة \`DateTime.now().UnixTimestampMillis / 1000\` تعطيك دقة أجزاء الثانية بالتوقيت العالمي الموحّد \`UTC\` بدلاً من \`tick()\` القديم!`
    }
  ],
  unlocks: [
    {
      id: 'tool-humanoid-props',
      name: 'Humanoid (WalkSpeed / JumpPower / Health / MaxHealth)',
      category: 'Properties',
      desc: 'الخصائص الأساسية للتحكم بحركة وقفز وصحة اللاعب أو الـ NPC.',
      example: 'humanoid.WalkSpeed = 32\nhumanoid.MaxHealth = 200\nhumanoid.Health = 200'
    },
    {
      id: 'tool-humanoid-states',
      name: 'Humanoid (.StateChanged / :GetState / :ChangeState)',
      category: 'Events',
      desc: 'رصد وقراءة وتغيير حالة الشخصية (`Running`, `Jumping`, `Freefall`, `Landed`) لبناء أنظمة مثل `Double Jump`.',
      example: 'humanoid:ChangeState(Enum.HumanoidStateType.Jumping)'
    },
    {
      id: 'tool-humanoid-methods',
      name: 'Humanoid:TakeDamage() / :MoveTo() & Seat:Sit()',
      category: 'Functions',
      desc: 'تطبيق الضرر، إجلاس الشخصية على مقعد، والتمييز بين `humanoid:MoveTo()` (مشي) و `character:MoveTo()` (نقل فوري).',
      example: 'humanoid:TakeDamage(25)\nhumanoid:MoveTo(target.Position)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الحاسم بين `humanoid:MoveTo(pos)` و `character:MoveTo(pos)`؟',
      options: [
        '`humanoid:MoveTo(pos)` يجعل الشخصية **تمشي** نحو الموقع، بينما `character:MoveTo(pos)` **ينقلها فوراً (`Teleport`)** إلى الموقع',
        'كلاهما ينقل الشخصية فوراً',
        '`character:MoveTo(pos)` يحذف الشخصية',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `humanoid:MoveTo()` للمشي التدريجي، أما `character:MoveTo()` (دالة الـ Model) فللانتقال الفوري.',
      wrongHint: 'تذكّر المقارنة العملية على الـ Noob في الدقيقة 18:36!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام القفز المزدوج (`Double Jump`)، عند أي حالة (`Enum.HumanoidStateType`) نُعيد المتغير `isDoubleJumping` إلى `false` لكي يستطيع اللاعب القفز المزدوج مجدداً؟',
      options: [
        '`Enum.HumanoidStateType.Freefall`',
        '`Enum.HumanoidStateType.Landed`',
        '`Enum.HumanoidStateType.Dead`',
        '`Enum.HumanoidStateType.Swimming`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! عند ملامسة الأرض (`Landed`) نُعيد `isDoubleJumping = false` للسماح بالقفز المزدوج في القفزة القادمة.',
      wrongHint: 'تذكّر الشرط الأول داخل `humanoid.StateChanged` في الدقيقة 23:37!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لديك لاعب بقيمة `MaxHealth = 100` و `Health = 100`. إذا كتبت `humanoid.Health = 300` بدون تغيير `MaxHealth`، ماذا سيحدث؟',
      options: [
        'ستصبح صحته `300` تلقائياً',
        'ستبقى صحته محدودة بـ `MaxHealth` (`100`)؛ يجب رفع `MaxHealth` أولاً ثم `Health`',
        'سيموت اللاعب فوراً',
        'ستتضاعف سرعة مشيه'
      ],
      correctIndex: 1,
      explanation: 'صحيح! لا يمكن لقيمة `Health` تجاوز `MaxHealth`، لذا يجب رفع `MaxHealth` أولاً.',
      wrongHint: 'تذكّر تجربة تعيين `Health` إلى `300` في الدقيقة 8:43!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Humanoid',
      prompt: 'طابق كل أداة من الفيديو التاسع والعشرين بوظيفتها الصحيحة:',
      items: [
        { label: 'humanoid:TakeDamage(10)', answer: 'إنقاص صحة الشخصية بمقدار 10 مع احترام ForceField' },
        { label: 'seat:Sit(humanoid)', answer: 'إجلاس الشخصية إجبارياً على مقعد Seat أو VehicleSeat' },
        { label: 'humanoid:GetState()', answer: 'قراءة حالة الشخصية الحالية (مثل Freefall أو Running)' },
        { label: 'humanoid:ChangeState(Enum.HumanoidStateType.Jumping)', answer: 'إجبار الشخصية على القفز فوراً (أساس نظام Double Jump)' }
      ],
      choices: [
        'إنقاص صحة الشخصية بمقدار 10 مع احترام ForceField',
        'إجلاس الشخصية إجبارياً على مقعد Seat أو VehicleSeat',
        'قراءة حالة الشخصية الحالية (مثل Freefall أو Running)',
        'إجبار الشخصية على القفز فوراً (أساس نظام Double Jump)'
      ],
      explanation: 'رائع! أتقنت خصائص وحالات ودوال `Humanoid` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Humanoid Stats & TakeDamage)',
      prompt: `طبّق ما تعلمته في الفيديو التاسع والعشرين على \`Humanoid\`:
- اجلب \`local hum = game.Players.LocalPlayer.Character.Humanoid\`.
- ارفع \`hum.WalkSpeed = 32\` و \`hum.MaxHealth = 200\` و \`hum.Health = 200\`.
- نفّذ \`hum:TakeDamage(40)\` واطبع \`"HP: " .. hum.Health\` (\`"HP: 160"\`).`,
      starterCode: `local hum = game.Players.LocalPlayer.Character.Humanoid

-- اضبط WalkSpeed=32 و MaxHealth=200 و Health=200 ثم TakeDamage(40) واطبع "HP: 160"
`,
      hint: 'hum.WalkSpeed = 32 hum.MaxHealth = 200 hum.Health = 200 hum:TakeDamage(40) print("HP: " .. hum.Health)',
      validate: (res) => {
        const hum = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('Humanoid');
        const wsOk = Boolean(hum && hum.WalkSpeed === 32);
        const hpOk = Boolean(hum && hum.MaxHealth === 200 && hum.Health === 160);
        const outOk = res.outputs.some(s => String(s).includes('HP: 160'));
        const missing = [];
        if (!wsOk) missing.push('ضبط `WalkSpeed = 32`');
        if (!hpOk) missing.push('ضبط `MaxHealth = 200` و `Health = 200` ثم `TakeDamage(40)` لتصبح `160`');
        if (!outOk) missing.push('طباعة `"HP: 160"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت خصائص ودوال `Humanoid` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
