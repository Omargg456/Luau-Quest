'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-14'] = {
  id: 'adv-14',
  number: 14,
  title: 'ContextActionService — الإدخال السياقي وأزرار الجوال (BindAction / UnbindAction / Priority)',
  videoUrl: 'https://www.youtube.com/watch?v=gsA2_hlvfF0',
  summary: 'في الحلقة الرابعة عشرة من مسار المحترفين نتعلّم خدمة **`ContextActionService`** — الامتداد العملي لـ `UserInputService` الذي يربط الإدخال **بسياق محدد (`Context`)** فقط (مثل إطلاق بوق السيارة عند الجلوس في مقعد السائق، أو تفعيل مهارة فقط عند تجهيز أداة `Tool`)! نغطّي ربط وإلغاء الإجراءات عبر **`BindAction()`** و **`UnbindAction()`**، ربط عدة مفاتيح لنفس الإجراء، حل تضارب المفاتيح بالأولوية عبر **`BindActionAtPriority()`**، وإنشاء وتخصيص **أزرار اللمس التلقائية للجوال (`createTouchButton = true`)** باستخدام **`SetTitle()`**, **`SetImage()`**, **`SetPosition()`**, و **`GetButton()`**!',
  sections: [
    {
      heading: '1. الإدخال السياقي (`BindAction` / `UnbindAction`) وربطه بـ `Tool.Equipped` (00:00 – 11:56)',
      body: `الفرق الجوهري بين \`UserInputService\` و **\`ContextActionService\`** (وكلاهما يعملان في **\`LocalScript\` فقط**) هو **السياق (\`Context\`)**:
- نربط الإجراء عبر **\`ContextActionService:BindAction(actionName, callbackFn, createTouchButton, input1, input2, ...)\`**.
- دالة الاستجابة (\`callbackFn\`) تستقبل تلقائياً \`(actionName, inputState, inputObject)\`؛ فنفحص دائماً:
  **\`if actionName == "PressE" and inputState == Enum.UserInputState.Begin then ... end\`**.
- عند انتهاء السياق (مثلاً عند \`tool.Unequipped\`) نفصل الإجراء بـ **\`ContextActionService:UnbindAction("PressE")\`** فيتوقف المفتاح عن العمل ويختفي زر الجوال تلقائياً!`,
      code: `-- داخل LocalScript في Tool:
local CAS = game:GetService("ContextActionService")
local tool = script.Parent

local function handleAction(actionName, inputState)
  if actionName == "PressE" and inputState == Enum.UserInputState.Begin then
    print("Player pressed E while holding the tool!")
  end
end

tool.Equipped:Connect(function()
  CAS:BindAction("PressE", handleAction, true, Enum.KeyCode.E, Enum.KeyCode.R)
end)

tool.Unequipped:Connect(function()
  CAS:UnbindAction("PressE")
end)`,
      gameUse: `ربط \`BindAction\` عند \`Tool.Equipped\` وفصله عند \`Tool.Unequipped\` يمنع تفعيل قدرات السلاح عندما لا يكون اللاعب ممسكاً به، ويُظهر زر اللمس للجوال في الوقت المناسب فقط!`
    },
    {
      heading: '2. الأولويات (`BindActionAtPriority`) وربط عدة مفاتيح (11:57 – 18:10)',
      body: `يمكنك تمرير أكثر من مفتاح في نهاية \`BindAction\` (مثل \`Enum.KeyCode.E, Enum.KeyCode.R\`) لتشغيل نفس الإجراء.
- **حل تضارب نفس المفتاح (\`BindActionAtPriority\`):** إذا كان هناك إجراءان مرتبطان بنفس المفتاح (\`E\`) في نفس الوقت، نستخدم **\`CAS:BindActionAtPriority(actionName, fn, createTouch, priorityLevel, input)\`** حيث **الرقم الأكبر له الأولوية الأعلى** ويُنفَّذ بدل الإجراء ذي الأولوية الأقل!
- ==تنبيه مهم:== \`BindAction()\` العادية تملك أعلى أولوية افتراضياً فوق \`BindActionAtPriority()\`, لذلك عند المقارنة بالأولوية يجب استخدام \`BindActionAtPriority\` للإجراءين معاً.`,
      code: `-- الإجراء ذو الأولوية الأعلى (1) يتغلب على الأولوية (0) عند ضغط E:
CAS:BindActionAtPriority("NormalE", handleAction, true, 0, Enum.KeyCode.E)
CAS:BindActionAtPriority("PriorityE", handleAction, true, 1, Enum.KeyCode.E)`,
      warningTip: `تذكّر: \`BindAction\` العادية تتفوق دائماً على \`BindActionAtPriority\`؛ لذا استخدم \`BindActionAtPriority\` لكلا الإجراءين عندما تريد التحكم بالترتيب!`
    },
    {
      heading: '3. تخصيص أزرار الجوال (`SetTitle`, `SetImage`, `SetPosition`, `GetButton`) (18:11 – 29:17)',
      body: `عند تمرير \`true\` في معامل \`createTouchButton\`، يُنشئ روبلوكس تلقائياً زر لمس للاعبي الهواتف والأجهزة اللوحية، ويمكنك تخصيصه عبر:
- **\`CAS:SetTitle("PressE", "Press E")\`:** وضع نص واضح فوق الزر.
- **\`CAS:SetImage("PressE", "rbxassetid://...")\`:** وضع أيقونة فوق الزر.
- **\`CAS:SetPosition("PressE", UDim2.new(...))\`:** تغيير موقع الزر على الشاشة لإبعاده عن زر القفز.
- **\`local btn = CAS:GetButton("PressE")\`:** جلب كائن الـ \`ImageButton\` نفسه لتعديل خصائصه مثل \`btn.ImageColor3\` و \`btn.ImageTransparency\` (مع التحقق دائماً بـ \`if btn then\` لأنه يعود \`nil\` على الكمبيوتر!).`,
      code: `CAS:SetTitle("PressE", "Use Skill")
CAS:SetPosition("PressE", UDim2.new(0.5, 0, 0.5, 0))

local mobileBtn = CAS:GetButton("PressE")
if mobileBtn then
  mobileBtn.ImageColor3 = Color3.fromRGB(80, 160, 255)
  mobileBtn.ImageTransparency = 0.3
end`,
      techTip: `تحقّق دائماً من \`if mobileBtn then\` بعد \`CAS:GetButton()\` لأن الزر لا يُنشأ إلا على الأجهزة اللمسية (\`Touch\`)!`
    }
  ],
  unlocks: [
    {
      id: 'tool-cas-bind-unbind',
      name: 'ContextActionService (:BindAction / :UnbindAction)',
      category: 'Services',
      desc: 'ربط الإدخال بسياق محدد (مثل تجهيز أداة أو قيادة سيارة) مع إنشاء زر لمس تلقائي للجوال وفصله عند انتهاء السياق.',
      example: 'CAS:BindAction("Skill", fn, true, Enum.KeyCode.E)\nCAS:UnbindAction("Skill")'
    },
    {
      id: 'tool-cas-priority',
      name: 'CAS:BindActionAtPriority()',
      category: 'Services',
      desc: 'تحديد أولوية رقمية للإجراءات المرتبطة بنفس المفتاح بحيث يتغلب الرقم الأعلى على الأقل.',
      example: 'CAS:BindActionAtPriority("Dash", fn, true, 1, Enum.KeyCode.E)'
    },
    {
      id: 'tool-cas-mobile-ui',
      name: 'CAS (:SetTitle / :SetImage / :SetPosition / :GetButton)',
      category: 'Functions',
      desc: 'تخصيص عنوان وصورة وموقع ومظهر زر اللمس التلقائي للاعبي الهواتف والأجهزة اللوحية.',
      example: 'CAS:SetTitle("Skill", "Attack")\nlocal btn = CAS:GetButton("Skill")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الميزة الأساسية التي يضيفها `ContextActionService` مقارنة بـ `UserInputService`؟',
      options: [
        'ربط الإدخال بسياق محدد (`BindAction` / `UnbindAction`) وإنشاء أزرار لمس تلقائية للجوال (`createTouchButton = true`)',
        'يعمل على السيرفر (`ServerScriptService`) فقط',
        'يحذف الحاجة لاستخدام `LocalScript`',
        'يعمل مع الماوس فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `ContextActionService` مخصص لربط الإدخال بسياق معيّن (مثل قيادة سيارة أو حمل أداة) وتوليد أزرار جوال تلقائياً.',
      wrongHint: 'تذكّر مثال السيارة والأداة في بداية الفيديو (الدقيقة 0:44 و 9:06)!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند استخدام `CAS:BindActionAtPriority(...)` لإجراءين مربوطين بنفس المفتاح `E`: الأول بأولوية `0` والثاني بأولوية `1`. أيهما سيعمل عند ضغط `E`؟',
      options: [
        'الإجراء ذو الأولوية `0`',
        'الإجراء ذو الأولوية `1` لأن الرقم الأعلى له الأولوية الأكبر',
        'لن يعمل أي منهما',
        'سيعملان معاً في نفس اللحظة'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! في `BindActionAtPriority`، كلما ارتفع رقم الأولوية زادت أسبقية الإجراء عند تضارب المفاتيح.',
      wrongHint: 'تذكّر تجربة تبديل `0` و `1` في الدقيقة 17:45!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند استدعاء `local btn = CAS:GetButton("PressE")`، لماذا يجب فحص `if btn then` قبل تعديل `btn.ImageColor3`؟',
      options: [
        'لأن زر اللمس لا يُنشأ إلا على الأجهزة اللمسية (`Touch`)، وعلى الكمبيوتر (PC) ترجع `GetButton` القيمة `nil`',
        'لأن `GetButton` تعمل مرة واحدة فقط في الساعة',
        'لأن `ImageColor3` لا يعمل مع `ImageButton`',
        'لإخفاء الزر عن لاعبي الجوال'
      ],
      correctIndex: 0,
      explanation: 'صحيح! على أجهزة الكمبيوتر لا يوجد زر لمس فترجع `GetButton()` القيمة `nil`؛ وفحص `if btn then` يمنع حدوث خطأ.',
      wrongHint: 'تذكّر الشرط الذي كتبه الشارح في الدقيقة 26:10!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال ContextActionService',
      prompt: 'طابق كل دالة من الفيديو الرابع عشر بوظيفتها الصحيحة:',
      items: [
        { label: 'CAS:BindAction(name, fn, true, key)', answer: 'ربط إجراء بمفتاح وإنشاء زر لمس تلقائي للجوال' },
        { label: 'CAS:UnbindAction(name)', answer: 'فصل الإجراء وإخفاء زر الجوال عند انتهاء السياق' },
        { label: 'CAS:SetTitle(name, "Text")', answer: 'تغيير النص الظاهر فوق زر اللمس على الجوال' },
        { label: 'CAS:SetPosition(name, UDim2)', answer: 'تغيير موقع زر اللمس على الشاشة لإبعاده عن زر القفز' }
      ],
      choices: [
        'ربط إجراء بمفتاح وإنشاء زر لمس تلقائي للجوال',
        'فصل الإجراء وإخفاء زر الجوال عند انتهاء السياق',
        'تغيير النص الظاهر فوق زر اللمس على الجوال',
        'تغيير موقع زر اللمس على الشاشة لإبعاده عن زر القفز'
      ],
      explanation: 'رائع! أتقنت `ContextActionService` وتخصيص أزرار الجوال بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (ContextActionService)',
      prompt: `طبّق ما تعلمته في الفيديو الرابع عشر:
- اجلب \`ContextActionService\` عبر \`game:GetService("ContextActionService")\`.
- اكتب دالة \`local function onHorn(actionName, inputState)\` تتحقق من \`inputState == Enum.UserInputState.Begin\` وتطبع \`"Beep!"\`.
- اربط الإجراء \`"HonkHorn"\` بمفتاح \`Enum.KeyCode.E\` مع \`createTouchButton = true\` عبر \`CAS:BindAction(...)\`.`,
      starterCode: `local CAS = game:GetService("ContextActionService")

-- اكتب دالة onHorn واربطها بـ CAS:BindAction("HonkHorn", onHorn, true, Enum.KeyCode.E)
`,
      hint: 'local function onHorn(name, state) if state == Enum.UserInputState.Begin then print("Beep!") end end CAS:BindAction("HonkHorn", onHorn, true, Enum.KeyCode.E)',
      validate: (res) => {
        if (res.services.UserInputService && res.services.UserInputService._pressKey) {
          res.services.UserInputService._pressKey('E');
        }
        const ok = res.outputs.some(s => String(s).includes('Beep!'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! ربطت الإجراء السياقي عبر `ContextActionService:BindAction` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من ربط `"HonkHorn"` على `Enum.KeyCode.E` وطباعة `"Beep!"` عند `Enum.UserInputState.Begin`.' };
      }
    }
  ]
};
