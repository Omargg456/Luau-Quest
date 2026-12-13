'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-16'] = {
  id: 'adv-16',
  number: 16,
  title: 'Bindable Events & Bindable Functions — التواصل داخل نفس الجانب (Fire / Event / Invoke)',
  videoUrl: 'https://www.youtube.com/watch?v=Z8X2Fc1Iz0s',
  summary: 'في الحلقة السادسة عشرة من مسار المحترفين نُكمل "الأربعة الكبار" للتواصل في روبلوكس بتعلّم **`BindableEvent`** و **`BindableFunction`**! بينما تعمل الـ `Remotes` بين السيرفر والعميل، تتيح الـ **`Bindables`** التواصل **داخل نفس الجانب فقط** (`Server -> Server` أو `Client -> Client`)! نغطّي إرسال الإشارة عبر **`:Fire(...)`** واستقبالها في عدة سكريبتات عبر **`.Event:Connect(...)`** بدون معامل `player` تلقائي، والتعامل مع عدد غير محدد من المعاملات عبر **الثلاث نقاط (`...` — Ellipsis)** ووضعها في جدول `{...}`، والتواصل ثنائي الاتجاه عبر **`:Invoke(...)`** و **`.OnInvoke = function(...)`**، والفرق الجوهري بين الـ `Bindables` و `ModuleScripts`!',
  sections: [
    {
      heading: '1. `BindableEvent` — تواصل أحادي الاتجاه داخل نفس الجانب (`:Fire()` و `.Event`) (00:00 – 09:52)',
      body: `إذا كان لديك عدة سكريبتات سيرفر (مثلاً سكريبت للإضاءة وآخر للأرضية وآخر للصوت) وتريد من سكريبت واحد أن يُطلق إشارة تلتقطها جميعها معاً في نفس اللحظة:
- نضع **\`BindableEvent\`** في \`ReplicatedStorage\` (أو \`ServerStorage\` للسيرفر فقط).
- **الإرسال:** نستدعي **\`bindableEvent:Fire(arg1, arg2)\`** (بدون كلمة \`Server\` أو \`Client\`!).
- **الاستقبال:** نربط الحدث **\`bindableEvent.Event:Connect(function(arg1, arg2) ... end)\`** — ==انتبه: لا يوجد معامل \`player\` تلقائي== هنا؛ المعاملات التي ترسلها هي بالضبط التي تستقبلها!`,
      code: `-- في Script 1 (المُرسِل):
local bindable = game.ReplicatedStorage:WaitForChild("MyBindable")
bindable:Fire(5, 10)

-- في Script 2 (المُستقبِل):
local bindable = game.ReplicatedStorage:WaitForChild("MyBindable")
bindable.Event:Connect(function(num1, num2)
  print("Sum:", num1 + num2) -- 15
end)`,
      gameUse: `ممتاز لبثّ أحداث داخلية بين أنظمة السيرفر (مثلاً \`RoundEnded:Fire()\` فيلتقطها سكريبت المكافآت وسكريبت الخريطة وسكريبت الإضاءة في وقت واحد!).`
    },
    {
      heading: '2. التعامل مع عدد غير محدد من المعاملات (`...` — Ellipsis) (09:53 – 13:29)',
      body: `ماذا لو أردت من دالة الاستقبال أن تقبل **أي عدد من المعاملات** دون تحديد أسمائها مسبقاً؟
- نستخدم صيغة **الثلاث نقاط (\`...\`)** وتُسمّى **\`Ellipsis\`** داخل قوسَي الدالة: \`function(...)\`.
- ثم نجمع كل المعاملات المستلمة داخل جدول بسطر واحد: **\`local arguments = {...}\`**، وبعدها يمكننا المرور عليها بحلقة \`for\` أو فحص أول معامل بـ \`arguments[1]\`!`,
      code: `bindable.Event:Connect(function(...)
  local args = {...}
  for i, v in pairs(args) do
    print("Arg", i, "=", v)
  end
  if args[1] == 5 then
    print("First argument is 5!")
  end
end)`,
      techTip: `صيغة \`local args = {...}\` تعمل مع أي دالة في Luau وليس فقط مع \`BindableEvent\`!`
    },
    {
      heading: '3. `BindableFunction` (`:Invoke()` / `.OnInvoke`) والفرق بين `Bindables` و `ModuleScripts` (13:30 – 22:37)',
      body: `للتواصل **ثنائي الاتجاه** داخل نفس الجانب (إرسال طلب من سكريبت إلى آخر وانتظار نتيجة \`return\`):
- نستخدم **\`BindableFunction\`** عبر:
  - الإرسال: **\`local result = bindableFunc:Invoke(2, 4)\`**
  - الاستقبال (Callback): **\`bindableFunc.OnInvoke = function(a, b) return a + b end\`** (بنفس قاعدة \`=\` بدون \`:Connect()\`!).
- **الفرق بين \`BindableEvent\` و \`ModuleScript\`:**
  - **\`ModuleScript\`:** مخصص لـ **إعادة استخدام الكود** (\`Code Reusability\`) — تستدعي دالة واحدة فيه عند الحاجة.
  - **\`BindableEvent\`:** مخصص لـ **بثّ الإشارات بين عدة سكريبتات** (\`Script-to-Script Communication\`) — استدعاء \`:Fire()\` واحد يمكن أن يُشغّل 3 أو 5 سكريبتات مختلفة في نفس اللحظة!`,
      code: `-- في Script 2 (المستقبل):
local bf = game.ReplicatedStorage:WaitForChild("AddFunc")
bf.OnInvoke = function(num1, num2)
  return num1 + num2
end

-- في Script 1 (المُرسِل):
local bf = game.ReplicatedStorage:WaitForChild("AddFunc")
local sum = bf:Invoke(2, 4)
print("Result:", sum) -- 6`,
      gameUse: `احفظ "الأربعة الكبار" للتواصل: \`RemoteEvent\` / \`RemoteFunction\` بين **العميل والسيرفر**، و \`BindableEvent\` / \`BindableFunction\` **داخل نفس الجانب**!`
    }
  ],
  unlocks: [
    {
      id: 'tool-bindable-event',
      name: 'BindableEvent (:Fire / .Event)',
      category: 'Architecture',
      desc: 'تواصل أحادي الاتجاه داخل نفس الجانب (`Server->Server` أو `Client->Client`) لبثّ إشارة لعدة سكريبتات معاً.',
      example: 'be:Fire(5, 10)\nbe.Event:Connect(function(a, b) print(a + b) end)'
    },
    {
      id: 'tool-ellipsis-varargs',
      name: 'Ellipsis (...) & {...} Table',
      category: 'Functions',
      desc: 'استقبال عدد غير محدد من المعاملات في أي دالة وجمعها في جدول عبر `local args = {...}`.',
      example: 'be.Event:Connect(function(...)\n  local args = {...}\n  print(args[1])\nend)'
    },
    {
      id: 'tool-bindable-function',
      name: 'BindableFunction (:Invoke / .OnInvoke)',
      category: 'Architecture',
      desc: 'تواصل ثنائي الاتجاه داخل نفس الجانب يُرجع قيمة (`return`) من سكريبت إلى آخر.',
      example: 'bf.OnInvoke = function(a, b) return a + b end\nlocal res = bf:Invoke(2, 4)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي بين `RemoteEvent` و `BindableEvent`؟',
      options: [
        '`RemoteEvent` للتواصل بين **السيرفر والعميل**، أما `BindableEvent` فللتواصل **داخل نفس الجانب** (`Server->Server` أو `Client->Client`)',
        'كلاهما متطابقان تماماً',
        '`BindableEvent` يعمل بين العميل والسيرفر فقط',
        '`RemoteEvent` لا يقبل معاملات'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `BindableEvent` و `BindableFunction` يعملان داخل نفس الجانب فقط (`Server->Server` أو `Client->Client`).',
      wrongHint: 'تذكّر المقارنة في بداية الفيديو (الدقيقة 2:40)!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند استدعاء `bindableEvent:Fire(5, 10)`، هل يُمرَّر معامل `player` تلقائياً كأول معامل في `bindableEvent.Event:Connect(...)`؟',
      options: [
        'نعم، دائماً يُمرَّر `player` أولاً',
        'لا؛ المعاملات التي ترسلها في `:Fire(5, 10)` هي بالضبط التي تصل (`num1 = 5, num2 = 10`) بدون أي معامل تلقائي',
        'نعم، ولكن في السيرفر فقط',
        'لا يمكن تمرير أرقام إلى `BindableEvent`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! عكس `OnServerEvent`، لا يوجد معامل `player` تلقائي في `BindableEvent.Event`.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 8:18!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما فائدة كتابة `function(...)` ثم `local args = {...}`؟',
      options: [
        'استقبال أي عدد غير محدد من المعاملات وجمعها داخل جدول واحد لتسهيل المرور عليها وفحصها',
        'إيقاف السكريبت لمدة 3 ثوانٍ',
        'حذف جميع المعاملات',
        'إنشاء `ModuleScript` جديد'
      ],
      correctIndex: 0,
      explanation: 'صحيح! الثلاث نقاط (`...` — Ellipsis) تسمح باستقبال عدد غير محدود من المعاملات وجمعها في جدول `{...}`.',
      wrongHint: 'تذكّر قسم "Handling Multiple Ambiguous Arguments (...)" في الدقيقة 9:53!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق الأربعة الكبار في التواصل',
      prompt: 'طابق كل أداة تواصل من الفيديو السادس عشر بدورها الصحيح:',
      items: [
        { label: 'BindableEvent (:Fire / .Event)', answer: 'تواصل أحادي الاتجاه داخل نفس الجانب لعدة سكريبتات معاً' },
        { label: 'BindableFunction (:Invoke / .OnInvoke)', answer: 'تواصل ثنائي الاتجاه داخل نفس الجانب مع إرجاع نتيجة return' },
        { label: 'RemoteEvent / RemoteFunction', answer: 'تواصل عبر الشبكة بين العميل والسيرفر' },
        { label: 'ModuleScript (require)', answer: 'مشاركة وإعادة استخدام الدوال والكود بدون بثّ أحداث' }
      ],
      choices: [
        'تواصل أحادي الاتجاه داخل نفس الجانب لعدة سكريبتات معاً',
        'تواصل ثنائي الاتجاه داخل نفس الجانب مع إرجاع نتيجة return',
        'تواصل عبر الشبكة بين العميل والسيرفر',
        'مشاركة وإعادة استخدام الدوال والكود بدون بثّ أحداث'
      ],
      explanation: 'رائع! أتقنت الفروق بين الأربعة الكبار و `ModuleScript` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (BindableEvent)',
      prompt: `طبّق ما تعلمته في الفيديو السادس عشر:
- أنشئ \`BindableEvent\` باسم \`"RoundEvent"\` داخل \`game.ReplicatedStorage\`.
- اربط \`RoundEvent.Event:Connect(function(a, b) ... end)\` ليطبع \`"Total: " .. (a + b)\`.
- أطلق الحدث عبر \`RoundEvent:Fire(7, 8)\`.`,
      starterCode: `-- أنشئ BindableEvent باسم RoundEvent في ReplicatedStorage واربط .Event ثم أطلقه بـ :Fire(7, 8)\n`,
      hint: 'local be = Instance.new("BindableEvent") be.Name = "RoundEvent" be.Parent = game.ReplicatedStorage be.Event:Connect(function(a, b) print("Total: " .. (a + b)) end) be:Fire(7, 8)',
      validate: (res) => {
        const be = res.services.ReplicatedStorage.FindFirstChild('RoundEvent');
        const beOk = Boolean(be && be.ClassName === 'BindableEvent');
        const outOk = res.outputs.some(s => String(s).includes('15'));
        const missing = [];
        if (!beOk) missing.push('إنشاء `BindableEvent` باسم `"RoundEvent"` في `ReplicatedStorage`');
        if (!outOk) missing.push('ربط `.Event` وإطلاق `:Fire(7, 8)` لطباعة `15`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت `BindableEvent` والتواصل داخل نفس الجانب بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
