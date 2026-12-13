'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-24'] = {
  id: 'adv-24',
  number: 24,
  title: 'RunService — حلقات الفريم وسياق السكريبت (Heartbeat / Stepped / RenderStepped)',
  videoUrl: 'https://www.youtube.com/watch?v=Sx6MB6mMsYo',
  summary: 'في الحلقة الرابعة والعشرين من مسار المحترفين نتعلّم خدمة **`RunService`** التي تربط أكوادك بدورة الفريمات في روبلوكس (**Frame-by-Frame Loop**) وتكشف لك **سياق تشغيل السكريبت (`Script Context`)**! نغطّي هرمية جدولة المهام (`Task Scheduler`) وأحداث الفريم الثلاثة: **`Heartbeat`** (بعد الفيزياء — الأكثر استخداماً)، **`Stepped`** (قبل الفيزياء ويستقبل `time, deltaTime`)، و **`RenderStepped`** (قبل الرسم — على **العميل `LocalScript` فقط**!)، وأهمية استخدام **`deltaTime`** والاتصالات المؤقتة (**`:Disconnect()`**) بدلاً من حلقات `while` الدائمة، بالإضافة إلى دوال فحص السياق: **`IsStudio()`**, **`IsServer()`**, و **`IsClient()`** لحماية دوال الـ `ModuleScript`!',
  sections: [
    {
      heading: '1. `Heartbeat` و `deltaTime` والاتصالات المؤقتة (`:Disconnect()`) (00:00 – 16:31)',
      body: `يعمل محرك روبلوكس في حلقة مستمرة من الفريمات (\`FPS\`)؛ وفي كل فريم يمرّ \`Task Scheduler\` بمراحل مرتّبة (الإدخال ← الرسم ← الفيزياء ← \`Heartbeat\`):
- **\`RunService.Heartbeat\`:** يعمل **بعد محاكاة الفيزياء** في كل فريم، وهو الحدث الأكثر استخداماً وأماناً على السيرفر والعميل.
- **لماذا نفضّله على \`while task.wait() do\`؟** لأن \`RunService\` يتكيّف مع معدل فريمات جهاز اللاعب ويمنحك معامل **\`deltaTime\`** (الوقت المنقضي منذ آخر فريم بالثواني)؛ وبضرب السرعة في \`deltaTime\` (\`speed * deltaTime\`) تضمن حركة ثابتة وسلسة على جميع الأجهزة!
- **قاعدة الأداء (الاتصالات المؤقتة):** لا تترك حدث \`Heartbeat\` يعمل للأبد دون حاجة؛ احفظه في متغير \`local conn = RunService.Heartbeat:Connect(...)\` وأوقفه بـ **\`conn:Disconnect()\`** فور انتهاء مهمته!`,
      code: `local RunService = game:GetService("RunService")
local part = workspace:WaitForChild("HeartbeatPart")

local connection = RunService.Heartbeat:Connect(function(deltaTime)
  local distance = deltaTime * -10
  part.Position = part.Position + Vector3.new(distance, 0, 0)
end)

task.wait(5)
connection:Disconnect() -- إيقاف الاتصال المؤقت لتوفير الأداء!`,
      gameUse: `تُستخدم \`Heartbeat\` + \`deltaTime\` في تحريك المقذوفات بسلاسة، تدوير العملات، وتحديث أنظمة الأعداء بشكل متناسق على كل الأجهزة!`
    },
    {
      heading: '2. الفرق بين `Heartbeat` و `Stepped` و `RenderStepped` (16:32 – 24:45)',
      body: `اختر الحدث المناسب حسب توقيته في دورة الفريم ومكان تشغيله:
- **\`RunService.Heartbeat\` (السيرفر والعميل):** يعمل **بعد الفيزياء** — يستقبل \`(deltaTime)\` — الخيار الافتراضي لمعظم المهام.
- **\`RunService.Stepped\` (السيرفر والعميل):** يعمل **قبل محاكاة الفيزياء** — يستقبل معاملين \`(totalTime, deltaTime)\` — مثالي لتعديل \`CFrame\` أو السرعة قبل حساب الفيزياء مباشرة.
- **\`RunService.RenderStepped\` (==العميل \`LocalScript\` فقط!==):** يعمل **قبل رسم الفريم على الشاشة** — يستقبل \`(deltaTime)\` — مثالي لتحريك **الكاميرا** أو **عناصر الواجهة (\`GUI\`)** بسلاسة فائقة!`,
      code: `-- في LocalScript فقط (تدوير واجهة بسلاسة قبل الرسم):
local RunService = game:GetService("RunService")
local label = script.Parent

local conn = RunService.RenderStepped:Connect(function(dt)
  label.Rotation += dt * 100
end)

task.wait(5)
conn:Disconnect()`,
      warningTip: `استدعاء \`RunService.RenderStepped\` داخل \`Server Script\` سيُظهر خطأً فورياً لأن السيرفر لا يرسم إطارات على شاشة!`
    },
    {
      heading: '3. سياق السكريبت (`IsStudio()`, `IsServer()`, `IsClient()`) وحماية `ModuleScript` (24:46 – 34:19)',
      body: `توفّر \`RunService\` دوال \`Boolean\` لمعرفة البيئة التي يعمل فيها الكود حالياً:
- **\`RunService:IsStudio()\`:** يُرجع \`true\` إذا كنت تختبر داخل \`Roblox Studio\` (مفيد جداً لتخطّي المشاهد السينمائية \`Cutscenes\` أثناء التطوير فقط!).
- **\`RunService:IsServer()\` و \`RunService:IsClient()\`:** يُرجعان \`true\` حسب جانب التنفيذ — ومفيدان جداً داخل **\`ModuleScript\`** مشترك في \`ReplicatedStorage\` لمنع العميل (أو الـ Exploiter) من استدعاء دالة مخصصة للسيرفر فقط!`,
      code: `-- داخل ModuleScript مشترك في ReplicatedStorage:
local RunService = game:GetService("RunService")
local module = {}

function module.serverOnlyAction()
  if RunService:IsClient() then
    return -- منع التنفيذ من جانب العميل!
  end
  print("Executed safely on Server!")
end

if RunService:IsStudio() then
  print("Running inside Roblox Studio")
end

return module`,
      techTip: `وضع حارس \`if RunService:IsClient() then return end\` في بداية دوال السيرفر داخل الـ \`ModuleScript\` المشترك طبقة أمان وتنظيم ممتازة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-runservice-events',
      name: 'RunService (.Heartbeat / .Stepped / .RenderStepped)',
      category: 'Services',
      desc: 'أحداث دورة الفريم: `Heartbeat` (بعد الفيزياء)، `Stepped` (قبل الفيزياء)، و `RenderStepped` (قبل الرسم — عميل فقط).',
      example: 'local conn = RunService.Heartbeat:Connect(function(dt) end)\nconn:Disconnect()'
    },
    {
      id: 'tool-deltatime-pattern',
      name: 'deltaTime & Temporary Connections (:Disconnect)',
      category: 'Patterns',
      desc: 'ضرب السرعة في `deltaTime` لحركة متسقة عبر كل الأجهزة، وفصل الاتصال بـ `:Disconnect()` لتوفير الأداء.',
      example: 'part.Position += Vector3.new(dt * 10, 0, 0)'
    },
    {
      id: 'tool-runservice-context',
      name: 'RunService (:IsStudio / :IsServer / :IsClient)',
      category: 'Services',
      desc: 'فحص بيئة التشغيل الحالية (ستوديو أم لعبة، سيرفر أم عميل) لتخصيص الاختبار وحماية دوال `ModuleScript`.',
      example: 'if RunService:IsClient() then return end'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي حدث من أحداث `RunService` يعمل **على العميل (`LocalScript`) فقط** ويُستخدم قبل رسم الفريم على الشاشة (مثل الكاميرا والـ GUI)؟',
      options: [
        '`RunService.Heartbeat`',
        '`RunService.Stepped`',
        '`RunService.RenderStepped`',
        '`RunService.PlayerAdded`'
      ],
      correctIndex: 2,
      explanation: 'صحيح! `RenderStepped` يعمل على العميل (`LocalScript`) فقط قبل رسم كل فريم على الشاشة.',
      wrongHint: 'تذكّر كلمة `Render` (الرسم) في الدقيقة 21:11!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هو معامل `deltaTime` الذي يمرّره `RunService.Heartbeat` في كل فريم؟',
      options: [
        'الوقت المنقضي بالثواني منذ بداية الفريم السابق وحتى الفريم الحالي',
        'عدد اللاعبين في السيرفر',
        'رقم الفريم الكلي منذ تشغيل الجهاز',
        'سرعة مشي اللاعب'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `deltaTime` هو الفارق الزمني بين فريمين متتاليين، ونستخدمه لجعل الحركة متسقة بغض النظر عن سرعة FPS.',
      wrongHint: 'تذكّر قسم "What is delta time?" في الدقيقة 13:39!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كيف تمنع استدعاء دالة داخل `ModuleScript` مشترك في `ReplicatedStorage` إذا حاول `LocalScript` (العميل) استدعاءها؟',
      options: [
        'نضع في بدايتها `if RunService:IsClient() then return end`',
        'نضع في بدايتها `if RunService:IsStudio() then return end`',
        'نحذف الـ `ModuleScript`',
        'نستخدم `task.wait(10)`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `RunService:IsClient()` تُرجع `true` عند الاستدعاء من العميل، فيخرج فوراً بـ `return`.',
      wrongHint: 'تذكّر مثال حماية دالة `ModuleScript` في الدقيقة 29:34!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أحداث ودوال RunService',
      prompt: 'طابق كل أداة من الفيديو الرابع والعشرين بدورها الصحيح:',
      items: [
        { label: 'RunService.Heartbeat', answer: 'يعمل في كل فريم بعد محاكاة الفيزياء (سيرفر وعميل)' },
        { label: 'RunService.Stepped', answer: 'يعمل في كل فريم قبل محاكاة الفيزياء ويستقبل (time, dt)' },
        { label: 'RunService.RenderStepped', answer: 'يعمل قبل رسم الفريم على العميل LocalScript فقط' },
        { label: 'RunService:IsStudio()', answer: 'يرجع true إذا كانت اللعبة تعمل داخل Roblox Studio' }
      ],
      choices: [
        'يعمل في كل فريم بعد محاكاة الفيزياء (سيرفر وعميل)',
        'يعمل في كل فريم قبل محاكاة الفيزياء ويستقبل (time, dt)',
        'يعمل قبل رسم الفريم على العميل LocalScript فقط',
        'يرجع true إذا كانت اللعبة تعمل داخل Roblox Studio'
      ],
      explanation: 'رائع! أتقنت `RunService` وأحداث الفريم وفحص السياق بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (RunService Context & Heartbeat)',
      prompt: `طبّق ما تعلمته في الفيديو الرابع والعشرين:
- اجلب \`RunService\` عبر \`game:GetService("RunService")\`.
- افحص \`if RunService:IsStudio() then print("In Studio") end\`.
- اربط \`local conn = RunService.Heartbeat:Connect(function(dt) print("Tick") end)\` ثم افصله بعد ذلك بـ \`conn:Disconnect()\`.`,
      starterCode: `local RunService = game:GetService("RunService")

-- افحص IsStudio() واربط Heartbeat في متغير conn ثم افصله بـ conn:Disconnect()
`,
      hint: 'if RunService:IsStudio() then print("In Studio") end local conn = RunService.Heartbeat:Connect(function(dt) print("Tick") end) conn:Disconnect()',
      validate: (res) => {
        const stOk = res.outputs.some(s => String(s).includes('In Studio'));
        const hbOk = res.services.RunService && res.services.RunService.Heartbeat;
        if (stOk && hbOk) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! استخدمت `RunService:IsStudio()` و `Heartbeat` مع الاتصال المؤقت بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من فحص `RunService:IsStudio()` وطباعة `"In Studio"` وربط وفصل `RunService.Heartbeat`.' };
      }
    }
  ]
};
