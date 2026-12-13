'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-12'] = {
  id: 'gui-12',
  number: 12,
  title: 'ProximityPrompt — التفاعل القريب مع الأجسام (Triggered & HoldDuration)',
  videoUrl: 'https://www.youtube.com/watch?v=MrY2HJAlBM4',
  summary: 'في الحلقة الثانية عشرة من مسار الواجهات نتعلّم **`ProximityPrompt`** — نافذة التفاعل الحديثة ("اضغط E للتفاعل") التي تظهر تلقائياً عند اقتراب اللاعب من جسم ثلاثي الأبعاد! نغطّي خصائصها الأساسية (`KeyboardKeyCode`, `ObjectText`, `ActionText`, `HoldDuration`, `MaxActivationDistance`)، حدثي **`.Triggered`** و **`.TriggerEnded`**، تشغيلها من جهة العميل عبر `LocalScript` و `RemoteEvent`، حل مشكلة عدم الظهور في القطع الكبيرة باستخدام **`Attachment`**، خاصية **`Exclusivity`** عند تداخل عدة أزرار، والفرق بينها وبين **`ClickDetector`**!',
  sections: [
    {
      heading: '1. إنشاء `ProximityPrompt` وخصائصها الأساسية + حدث `.Triggered` (00:00 – 06:12)',
      body: `الـ **\`ProximityPrompt\`** يوضع مباشرة داخل قطعة \`Part\` في \`Workspace\` ليظهر للاعب تلقائياً عند الاقتراب منها (ضمن مسافة \`MaxActivationDistance\` الافتراضية \`10\` ستد):
- **\`KeyboardKeyCode\` و \`GamepadKeyCode\`:** تحديد المفتاح المطلوب للتفاعل (الافتراضي \`E\` على الكمبيوتر).
- **\`ObjectText\` و \`ActionText\`:** \`ObjectText\` هو **اسم الشيء** الذي تتفاعل معه (مثلاً \`"Jail Door"\`)، بينما \`ActionText\` هو **الفعل** المطلوب (مثلاً \`"Open"\` أو \`"Interact"\`).
- **حدث \`.Triggered(player)\`:** يعمل لحظة تفعيل اللاعب للـ \`ProximityPrompt\` ويمرّر كائن \`player\` تلقائياً.
- **خاصية \`HoldDuration\`:** مدة الضغط المستمر بالثواني (مثلاً \`2\` ثانية) قبل أن يتفعّل الحدث (القيمة \`0\` تعني تفاعلاً فورياً).`,
      code: `-- داخل Server Script في Part يحتوي ProximityPrompt:
local prompt = script.Parent.ProximityPrompt

prompt.ObjectText = "Treasure Chest"
prompt.ActionText = "Open"
prompt.HoldDuration = 2

prompt.Triggered:Connect(function(player)
  print(player.Name .. " opened the chest!")
end)`,
      gameUse: `تُستخدم \`ProximityPrompt\` لفتح الأبواب والصناديق، التحدث مع الشخصيات (NPCs)، ركوب السيارات، والتقاط الأسلحة في الألعاب الحديثة.`
    },
    {
      heading: '2. حدث `.TriggerEnded` + التشغيل من جهة العميل (`LocalScript`) (06:13 – 10:28)',
      body: `بالإضافة إلى \`.Triggered\`، لديك خيارات متقدمة للتفاعل:
- **حدث \`.TriggerEnded(player)\`:** يعمل لحظة **إفلات اللاعب للمفتاح** بعد انتهاء تفعيل الـ \`ProximityPrompt\` (مفيد لعمليات تتطلب الاستمرار بالضغط مثل شحن آلة أو فتح خزنة).
- **التشغيل من جهة العميل (\`LocalScript\`):** يمكنك ربط \`prompt.Triggered\` داخل \`LocalScript\` في \`StarterPlayerScripts\` ثم إرسال طلب للسيرفر عبر \`RemoteEvent:FireServer()\` لتنفيذ التعديلات الحساسة (مثل تعديل صحة اللاعب أو عملاته بأمان على السيرفر).`,
      code: `prompt.TriggerEnded:Connect(function(player)
  print(player.Name .. " let go of the prompt!")
end)`,
      techTip: `إذا أردت أن يظهر التأثير لجميع اللاعبين (مثل فتح باب أو خصم صحة)، اربط \`Triggered\` في \`Server Script\` أو أرسل \`RemoteEvent\` من الـ \`LocalScript\` إلى السيرفر.`
    },
    {
      heading: '3. مشكلة عدم ظهور الـ `ProximityPrompt` وحلها بـ `Attachment` + خاصية `Exclusivity` (10:29 – 16:07)',
      body: `مشكلتان شائعتان جداً وحلهما الاحترافي في هذا الفيديو:
- **لماذا لا يظهر \`ProximityPrompt\` أحياناً على قطعة كبيرة/عريضة؟** لأنه يظهر افتراضياً في **المركز الهندسي للقطعة**؛ فإذا كانت القطعة عريضة يكون مركزها بعيداً عن اللاعب بأكثر من \`10\` ستد!
  - **الحل:** أضف **\`Attachment\`** داخل القطعة، حرّك الـ \`Attachment\` إلى المكان الدقيق المطلوب (مثل مقبض الباب)، ثم **اسحب \`ProximityPrompt\` وضعها داخل الـ \`Attachment\`**!
- **خاصية \`Exclusivity\` (عند وجود عدة \`ProximityPrompt\` متقاربة):**
  - \`AlwaysShow\`: تُظهر جميع الـ Prompts القريبة في نفس الوقت.
  - \`OneGlobally\`: تُظهر **واحداً فقط** في الشاشة بأكملها مهما اختلفت مفاتيحها.
  - \`OnePerButton\` (الافتراضي): تُظهر **واحداً فقط لكل مفتاح** (فلو كان لديك اثنان بمفتاح \`E\` وواحد بمفتاح \`R\`، سيظهر واحد لـ \`E\` وواحد لـ \`R\` معاً!).`,
      code: `-- عند وضع ProximityPrompt داخل Attachment في القطعة:
local prompt = script.Parent.Attachment.ProximityPrompt
prompt.Exclusivity = Enum.ProximityPromptExclusivity.OnePerButton`,
      gameUse: `استخدام \`Attachment\` ضروري للأبواب الكبيرة والجدران والسيارات لضمان ظهور زر التفاعل عند المقبض بالضبط.`
    },
    {
      heading: '4. `ProximityPrompt` مقابل `ClickDetector` (16:08 – 18:22)',
      body: `يختم الفيديو بمقارنة سريعة بين أداتي التفاعل في روبلوكس:
- **\`ClickDetector\`:** الأسلوب القديم للتفاعل؛ يغيّر شكل مؤشر الفأرة عند التمرير على القطعة ويدعم حدث \`MouseClick(player)\` وخاصية \`MaxActivationDistance\`.
- **\`ProximityPrompt\`:** الأسلوب الحديث والأكثر مرونة؛ يدعم الكمبيوتر والهواتف والكونسول تلقائياً بواجهة جاهزة، مع دعم \`HoldDuration\` و \`ActionText\` و \`Exclusivity\`.`,
      code: `-- للمقارنة — ClickDetector:
local clickDetector = script.Parent.ClickDetector
clickDetector.MouseClick:Connect(function(player)
  print(player.Name .. " clicked the part!")
end)`,
      gameUse: `اعتمد على \`ProximityPrompt\` في أغلب تفاعلات العالم ثلاثي الأبعاد، واحتفظ بـ \`ClickDetector\` للأزرار الصغيرة جداً أو الألعاب التي تعتمد على النقر المباشر بالماوس.`
    }
  ],
  unlocks: [
    {
      id: 'tool-proximityprompt',
      name: 'ProximityPrompt (.Triggered / HoldDuration)',
      category: 'Events',
      desc: 'واجهة تفاعل حديثة ("اضغط E") توضع داخل `Part` أو `Attachment` وتعمل بـ `.Triggered(player)` و `.TriggerEnded(player)`.',
      example: 'prompt.Triggered:Connect(function(player)\n  print(player.Name)\nend)'
    },
    {
      id: 'tool-attachment-prompt',
      name: 'Attachment Positioning for Prompts',
      category: 'Patterns',
      desc: 'وضع `ProximityPrompt` داخل `Attachment` لتحديد موقع ظهوره بدقة على القطع الكبيرة (مثل مقبض الباب).',
      example: 'local prompt = part.Attachment.ProximityPrompt'
    },
    {
      id: 'tool-prompt-exclusivity',
      name: 'ProximityPrompt.Exclusivity',
      category: 'Properties',
      desc: 'التحكم بعرض عدة Prompts متقاربة: `OnePerButton` (واحد لكل مفتاح)، `OneGlobally` (واحد فقط)، أو `AlwaysShow` (الكل).',
      example: 'prompt.Exclusivity = Enum.ProximityPromptExclusivity.OneGlobally'
    },
    {
      id: 'tool-clickdetector-vs-prompt',
      name: 'ClickDetector (.MouseClick) vs ProximityPrompt',
      category: 'Patterns',
      desc: '`ClickDetector` للنقر المباشر بالماوس، بينما `ProximityPrompt` أحدث وتدعم المفاتيح واللمس والـ `HoldDuration`.',
      example: 'clickDetector.MouseClick:Connect(function(player) end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'وضعت `ProximityPrompt` داخل قطعة جدار عريضة جداً، لكنه لم يظهر عندما اقتربت من طرف الجدار. ما الحل الصحيح؟',
      options: [
        'حذف الجدار وتصغيره دائماً',
        'إضافة `Attachment` وتحريكه للمكان المطلوب على الجدار ثم وضع `ProximityPrompt` بداخله',
        'نقل `ProximityPrompt` إلى `StarterGui`',
        'تغيير `HoldDuration` إلى `10`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! افتراضياً يظهر `ProximityPrompt` في مركز القطعة؛ وبوضعه داخل `Attachment` تحدد موقعه الدقيق على سطح القطعة.',
      wrongHint: 'تذكّر القسم الرابع في الفيديو: "Not Showing Up? Use Attachments".'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لديك 3 `ProximityPrompt` متقاربة: اثنان بمفتاح `E` وواحد بمفتاح `R`، وضبطت `Exclusivity = OnePerButton`. كم `ProximityPrompt` سيظهر على الشاشة؟',
      options: [
        'واحد فقط',
        'اثنان (واحد لمفتاح `E` وواحد لمفتاح `R`)',
        'الثلاثة جميعاً',
        'لن يظهر أي شيء'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `OnePerButton` تعرض واحداً فقط لكل مفتاح مختلف (واحد لـ `E` وواحد لـ `R`).',
      wrongHint: 'اقرأ اسم الخاصية: `OnePerButton` (واحد لكل زر/مفتاح).'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `ObjectText` و `ActionText` في `ProximityPrompt`؟',
      options: [
        '`ObjectText` هو اسم الشيء الذي تتفاعل معه (مثل `"Door"`)، و `ActionText` هو الفعل (مثل `"Open"`)',
        'كلاهما متطابقان تماماً',
        '`ActionText` تحدد مفتاح الكيبورد',
        '`ObjectText` تحدد المسافة بالـ `Studs`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `ObjectText` يصف الكائن، و `ActionText` يصف الفعل الذي سيقوم به اللاعب.',
      wrongHint: 'فكّر بمعنى الكلمتين: `Object` (الكائن) و `Action` (الفعل).'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص وأحداث ProximityPrompt',
      prompt: 'طابق كل أداة من الفيديو الثاني عشر بوظيفتها الصحيحة:',
      items: [
        { label: 'prompt.Triggered:Connect(fn)', answer: 'يعمل لحظة تفعيل اللاعب للـ ProximityPrompt' },
        { label: 'prompt.TriggerEnded:Connect(fn)', answer: 'يعمل لحظة إفلات اللاعب للمفتاح بعد التفعيل' },
        { label: 'HoldDuration = 2', answer: 'يتطلب الضغط المستمر لثانيتين قبل التفعيل' },
        { label: 'Exclusivity = OneGlobally', answer: 'إظهار ProximityPrompt واحد فقط على الشاشة بأكملها' }
      ],
      choices: [
        'يعمل لحظة تفعيل اللاعب للـ ProximityPrompt',
        'يعمل لحظة إفلات اللاعب للمفتاح بعد التفعيل',
        'يتطلب الضغط المستمر لثانيتين قبل التفعيل',
        'إظهار ProximityPrompt واحد فقط على الشاشة بأكملها'
      ],
      explanation: 'رائع! أتقنت `ProximityPrompt` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (ProximityPrompt)',
      prompt: `طبّق ما تعلمته في الفيديو الثاني عشر على \`game.Workspace.Part\`:
- أنشئ \`ProximityPrompt\` باسم \`"DoorPrompt"\` داخل \`game.Workspace.Part\`.
- اضبط \`ObjectText = "Door"\` و \`ActionText = "Open"\` و \`HoldDuration = 1\` و \`Exclusivity = Enum.ProximityPromptExclusivity.OneGlobally\`.
- اربط \`prompt.Triggered:Connect(function(player) ... end)\` ليطبع \`player.Name .. " opened door"\`.`,
      starterCode: `local part = game.Workspace.Part

-- أنشئ DoorPrompt واضبط خصائصه واربط حدث Triggered
`,
      hint: 'local p = Instance.new("ProximityPrompt") p.Name = "DoorPrompt" p.ObjectText = "Door" p.ActionText = "Open" p.HoldDuration = 1 p.Exclusivity = Enum.ProximityPromptExclusivity.OneGlobally p.Parent = part ثم اربط p.Triggered.',
      validate: (res) => {
        const p = res.workspace.Part.FindFirstChild('DoorPrompt');
        if (p && p.Triggered) p.Triggered._fire(res.mockPlayer);
        const propsOk = Boolean(p && p.ClassName === 'ProximityPrompt' && p.ObjectText === 'Door' && p.ActionText === 'Open' && p.HoldDuration === 1 && p.Exclusivity === 'OneGlobally');
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('opened door'));
        const missing = [];
        if (!propsOk) missing.push('إنشاء `DoorPrompt` (`ObjectText="Door"`, `ActionText="Open"`, `HoldDuration=1`, `Exclusivity=OneGlobally`)');
        if (!outOk) missing.push('ربط `Triggered` لطباعة `player.Name .. " opened door"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت وربطت `ProximityPrompt` بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
