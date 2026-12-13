'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-12'] = {
  id: 'adv-12',
  number: 12,
  title: 'TweenService — التحريك السلس للخصائص والواجهات (TweenInfo / EasingStyle)',
  videoUrl: 'https://www.youtube.com/watch?v=okbX_NtmEqc',
  summary: 'في الحلقة الثانية عشرة من مسار المحترفين نتعلّم واحدة من أمتع وأقوى خدمات روبلوكس: **`TweenService`** للتحريك السلس والتدريجي (`Interpolation`) للخصائص الرقمية مثل **`Position`**, **`Size`**, **`Orientation`**, **`Transparency`**, و **`Color`** بدون قفزات مفاجئة! نغطّي أركان الـ Tween الثلاثة: الكائن المستهدف، **`TweenInfo.new()`** (المدة، **`Enum.EasingStyle`**, **`Enum.EasingDirection`**, التكرار والعكس والتأخير)، وجدول الأهداف (**`Goal` Table** لهدف واحد أو عدة أهداف معاً)، ودوال التشغيل (**`:Play()`, `:Pause()`, `:Cancel()`**)، وحدث الانتهاء (**`.Completed:Connect()`** و **`.Completed:Wait()`**)!',
  sections: [
    {
      heading: '1. أركان الـ Tween الثلاثة (`TweenInfo`, `Goal`, `TweenService:Create`) (00:00 – 11:06)',
      body: `بدلاً من نقل قطعة فجأة من نقطة إلى أخرى، تقوم **\`TweenService\`** بتغيير الخصائص تدريجياً بسلاسة عالية. لإنشاء أي \`Tween\` نحتاج 3 عناصر بالترتيب:
1. **الكائن المستهدف (\`Instance\`):** مثل \`part\` أو زر \`TextButton\`.
2. **معلومات التحريك (\`TweenInfo.new(...)\`):** تحدد المدة بالثواني (الأهم والأقل إلزاماً: \`TweenInfo.new(5)\`)، ويمكن إضافة \`Enum.EasingStyle\` و \`Enum.EasingDirection\` وعدد التكرارات والعكس والتأخير.
3. **جدول الأهداف (\`Goal\` Table):** جدول يحتوي على أسماء الخصائص (حساسة لحالة الأحرف!) والقيم النهائية المطلوبة، ويمكن وضع **أكثر من هدف معاً** (مثلاً تغيير \`Position\` و \`Size\` في نفس الوقت!).
- بعد إنشاء الـ Tween عبر **\`TweenService:Create(part, tweenInfo, goal)\`**، لا يبدأ تلقائياً حتى تستدعي **\`tween:Play()\`**!`,
      code: `local TweenService = game:GetService("TweenService")
local part = script.Parent

local tweenInfo = TweenInfo.new(5) -- مدة 5 ثوانٍ
local goal = {
  Position = Vector3.new(45, 2, 51),
  Size = Vector3.new(10, 10, 10) -- هدفان في نفس الـ Tween!
}

local tween = TweenService:Create(part, tweenInfo, goal)
tween:Play()`,
      gameUse: `تُستخدم \`TweenService\` في فتح الأبواب المنزلقة بسلاسة، تكبير أزرار الواجهة عند تمرير الماوس، وإخفاء الشاشات تدريجياً عبر \`BackgroundTransparency = 1\`!`
    },
    {
      heading: '2. أنماط الحركة (`EasingStyle` / `EasingDirection`) ودوال `:Pause()` و `:Cancel()` (11:07 – 17:47)',
      body: `لتخصيص "إحساس" الحركة والتحكم بها أثناء التشغيل:
- **\`Enum.EasingStyle\`:** يحدد شكل تسارع الحركة (الافتراضي \`Sine\`، ومن أشهرها \`Linear\` حركة ثابتة، و \`Bounce\` حركة ارتدادية مرنة، و \`Quad\`، و \`Back\`).
- **\`Enum.EasingDirection\`:** اتجاه التسارع (\`In\`, \`Out\`, \`InOut\`).
- **التحكم أثناء التشغيل:**
  - **\`tween:Play()\`** لا يُجمّد السكريبت! لذلك يمكنك استدعاء **\`tween:Pause()\`** لإيقاف الحركة مؤقتاً في منتصفها، ثم استدعاء **\`tween:Play()\`** مجدداً لإكمالها من حيث توقفت (لا توجد دالة \`:Resume()\` في Tween!).
  - **\`tween:Cancel()\`:** يُلغي الحركة تماماً ويعيد ضبط حالتها فلا يمكن استئنافها من نقطة التوقف.`,
      code: `local tweenInfo = TweenInfo.new(
  3,                       -- Time (المدة)
  Enum.EasingStyle.Bounce, -- EasingStyle
  Enum.EasingDirection.Out -- EasingDirection
)

local tween = TweenService:Create(part, tweenInfo, { Transparency = 0.5 })
tween:Play()
task.wait(1)
tween:Pause()  -- إيقاف مؤقت
task.wait(1)
tween:Play()   -- استئناف من حيث توقف!`,
      techTip: `انتبه للفرق بين \`Sound\` و \`Tween\`: في الصوت نستأنف بـ \`sound:Resume()\`، أما في الـ Tween فنستأنف بنفس الدالة \`tween:Play()\`!`
    },
    {
      heading: '3. حدث الانتهاء (`.Completed:Connect()` مقابل `.Completed:Wait()`) (17:48 – 21:33)',
      body: `لأن \`tween:Play()\` لا يوقف السكريبت، كيف نعرف اللحظة الدقيقة التي انتهت فيها الحركة؟ عبر حدث **\`tween.Completed\`** بطريقتين:
- **\`tween.Completed:Connect(function() ... end)\`:** يشغّل دالة عند انتهاء الحركة بدون إيقاف السكريبت.
- **\`tween.Completed:Wait()\`:** يوقف السكريبت بدقة تامة حتى لحظة انتهاء الـ Tween تماماً (ممتاز لتسلسل عدة حركات متتالية أو داخل حلقة \`while true do\`!).`,
      code: `tween:Play()

-- الطريقة 1: عبر Connect
tween.Completed:Connect(function()
  print("Tween has been completed!")
end)

-- الطريقة 2: انتظار دقيق حتى انتهاء الحركة
tween.Completed:Wait()
print("Next animation starts now!")`,
      gameUse: `لعمل مصعد يصعد للأعلى ثم ينتظر ثانيتين ثم يعود للأسفل، استخدم \`upTween:Play()\` ثم \`upTween.Completed:Wait()\` ثم \`task.wait(2)\` ثم \`downTween:Play()\`!`
    }
  ],
  unlocks: [
    {
      id: 'tool-tweenservice-create',
      name: 'TweenService:Create(inst, info, goal)',
      category: 'Services',
      desc: 'تحريك خصائص الكائنات والواجهات تدريجياً بسلاسة (Position, Size, Color, Transparency) مع إمكانية دمج عدة أهداف في جدول واحد.',
      example: 'local t = TweenService:Create(part, TweenInfo.new(2), { Transparency = 1 })\nt:Play()'
    },
    {
      id: 'tool-tweeninfo-easing',
      name: 'TweenInfo.new() & Enum.EasingStyle',
      category: 'Data Types',
      desc: 'ضبط مدة الحركة ونمط التسارع (`Linear`, `Sine`, `Bounce`) واتجاهه (`In`, `Out`, `InOut`) والتكرار.',
      example: 'TweenInfo.new(3, Enum.EasingStyle.Bounce, Enum.EasingDirection.Out)'
    },
    {
      id: 'tool-tween-completed',
      name: 'Tween.Completed (:Connect / :Wait)',
      category: 'Events',
      desc: 'التقاط لحظة انتهاء الـ Tween بدقة عبر `.Completed:Connect()` أو الانتظار لها عبر `.Completed:Wait()`.',
      example: 'tween:Play()\ntween.Completed:Wait()'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي المعاملات الثلاثة المطلوبة بالترتيب داخل `TweenService:Create(...)`؟',
      options: [
        '`(Goal, Instance, TweenInfo)`',
        '`(Instance, TweenInfo, GoalTable)`',
        '`(TweenInfo, Instance, Time)`',
        '`(Instance, Speed, Color)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! الترتيب الصحيح دائماً هو: `(الكائن المستهدف, TweenInfo, جدول الأهداف Goal)`.',
      wrongHint: 'تذكّر ما كتبه الشارح في الدقيقة 9:07 داخل `TweenService:Create()`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أوقفت حركة Tween مؤقتاً باستخدام `tween:Pause()`. كيف تستأنفها من نفس النقطة التي توقفت عندها؟',
      options: [
        '`tween:Resume()`',
        '`tween:Play()`',
        '`tween:Cancel()`',
        '`tween:Continue()`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! لا توجد دالة `:Resume()` للـ Tween؛ نستأنفها باستدعاء `tween:Play()` مجدداً.',
      wrongHint: 'تذكّر الملاحظة المهمة في الدقيقة 16:50 حول عدم وجود دالة `Resume` في Tween!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'تريد إيقاف السكريبت بدقة تامة حتى ينتهي الـ `tween` تماماً قبل تنفيذ السطر التالي. ماذا تكتب بعد `tween:Play()`؟',
      options: [
        '`tween.Completed:Wait()`',
        '`tween:Pause()`',
        '`tween:Destroy()`',
        '`task.spawn(tween)`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `tween.Completed:Wait()` ينتظر اللحظة الدقيقة لانتهاء الـ Tween قبل إكمال السكريبت.',
      wrongHint: 'تذكّر الطريقة الثانية لاستخدام حدث `Completed` في الدقيقة 19:10!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مكونات TweenService',
      prompt: 'طابق كل عنصر من الفيديو الثاني عشر بدوره الصحيح:',
      items: [
        { label: 'TweenInfo.new(5, Enum.EasingStyle.Bounce)', answer: 'تحديد مدة الحركة (5 ثوانٍ) ونمط التسارع الارتدادي' },
        { label: '{ Position = ..., Size = ... }', answer: 'جدول الأهداف (Goal) لتحريك عدة خصائص معاً في نفس الـ Tween' },
        { label: 'tween:Cancel()', answer: 'إلغاء الحركة نهائياً وإعادة ضبط حالتها' },
        { label: 'tween.Completed', answer: 'حدث يعمل لحظة اكتمال الـ Tween' }
      ],
      choices: [
        'تحديد مدة الحركة (5 ثوانٍ) ونمط التسارع الارتدادي',
        'جدول الأهداف (Goal) لتحريك عدة خصائص معاً في نفس الـ Tween',
        'إلغاء الحركة نهائياً وإعادة ضبط حالتها',
        'حدث يعمل لحظة اكتمال الـ Tween'
      ],
      explanation: 'رائع! أتقنت `TweenService` و `TweenInfo` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (TweenService)',
      prompt: `طبّق ما تعلمته في الفيديو الثاني عشر:
- اجلب \`TweenService\` عبر \`game:GetService("TweenService")\`.
- أنشئ \`Tween\` لقطعة \`game.Workspace.Part\` بمدة \`2\` ثانية (\`TweenInfo.new(2)\`) وهدف مزدوج: \`Position = Vector3.new(20, 5, 0)\` و \`Transparency = 0.5\`.
- اربط \`tween.Completed:Connect(function() print("Tween done!") end)\` ثم شغّله بـ \`tween:Play()\`.`,
      starterCode: `local TweenService = game:GetService("TweenService")
local part = game.Workspace.Part

-- أنشئ Tween بمدة 2 ثانية لـ Position و Transparency واربط Completed ثم شغّله
`,
      hint: 'local t = TweenService:Create(part, TweenInfo.new(2), { Position = Vector3.new(20, 5, 0), Transparency = 0.5 }) t.Completed:Connect(function() print("Tween done!") end) t:Play()',
      validate: (res) => {
        const p = res.workspace.Part;
        const logOk = Boolean(res.services.TweenService._tweenLog && res.services.TweenService._tweenLog.length > 0);
        const posOk = Boolean(p && p.Position.X === 20 && p.Position.Y === 5 && p.Position.Z === 0 && p.Transparency === 0.5);
        const outOk = res.outputs.some(s => String(s).includes('Tween done!'));
        const missing = [];
        if (!logOk) missing.push('استخدام `TweenService:Create()` و `:Play()`');
        if (!posOk) missing.push('تحقيق هدفي `Position = Vector3.new(20, 5, 0)` و `Transparency = 0.5`');
        if (!outOk) missing.push('ربط `tween.Completed` لطباعة `"Tween done!"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت التحريك السلس بـ `TweenService` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
