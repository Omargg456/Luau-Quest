'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-03'] = {
  id: 'gui-03',
  number: 3,
  title: 'TextButton — الأزرار التفاعلية والأحداث (TextScaled & MouseButton1Click)',
  videoUrl: 'https://www.youtube.com/watch?v=QYskgw5n40s',
  summary: 'في الحلقة الثالثة من مسار الواجهات ننتقل للتفاعل الحقيقي مع اللاعب عبر **`TextButton`**! نتقن خاصية **`AutoButtonColor`**، والفرق الحاسم بين **`TextScaled`** و **`TextSize`**، وخصائص التفاف وقصّ ومحاذاة النص (`TextWrapped`, `TextTruncate`, `TextXAlignment`, `TextYAlignment`)، ثم نربط **أحداث الزر الأربع** (`MouseEnter`, `MouseLeave`, `MouseButton1Click`, `MouseButton2Click`) ونبني مثال الجمل العشوائية وتحدي **Yes / No Prompt**!',
  sections: [
    {
      heading: '1. إنشاء `TextButton` وخاصية `AutoButtonColor` (00:00 – 02:55)',
      body: `الـ **\`TextButton\`** يشبه \`TextLabel\` تماماً في معظم خصائصه، لكنه يتميز بأن اللاعب يستطيع **النقر والتفاعل معه**.
- نضيف \`TextButton\` داخل \`MainGui\` في \`StarterGui\`.
- ستلاحظ فور تمرير الفأرة فوقه أن لونه يصبح أغمق قليلاً تلقائياً ليدل على أنه قابل للضغط — هذا بفضل خاصية **\`AutoButtonColor\`** المفعّلة (\`true\`) افتراضياً.
- إذا عطّلت \`AutoButtonColor = false\` فلن يتغير لونه تلقائياً عند التمرير (مفيد إذا أردت برمجة تأثير Hover مخصص بنفسك).`,
      gameUse: `تفعيل \`AutoButtonColor\` يعطي اللاعب إحساساً فورياً بأن العنصر زر قابل للضغط دون كتابة سطر كود واحد.`
    },
    {
      heading: '2. `TextScaled` مقابل `TextSize` + `TextWrapped` و `TextTruncate` والمحاذاة (02:58 – 08:48)',
      body: `هذه الخصائص النصية المتقدمة مشتركة بين \`TextButton\` و \`TextLabel\` وستوفّر عليك الكثير من المتاعب:
- **\`TextScaled\` (\`Boolean\`):** من أهم خصائص الواجهات! عند تفعيلها (\`true\`) ==يضبط روبلوكس حجم النص تلقائياً ليلائم حجم الزر على كل الشاشات== (وعند تفعيلها يُتجاهل \`TextSize\` تماماً).
- **\`TextWrapped\` (\`Boolean\`):** عند إيقاف \`TextScaled\`، تسمح للنص الطويل بالنزول إلى **سطر جديد** داخل الزر بدل خروجه عن الحدود.
- **\`TextTruncate\`:** عند ضبطها على \`AtEnd\` (مع إيقاف \`TextWrapped\`) تضع ثلاث نقاط \`...\` في نهاية النص الزائد عن حجم الزر.
- **\`TextXAlignment\` و \`TextYAlignment\`:** تحددان محاذاة النص أفقياً (\`Left\` / \`Center\` / \`Right\`) وعمودياً (\`Top\` / \`Center\` / \`Bottom\`).`,
      code: `local button = script.Parent.TextButton
button.TextScaled = true -- الأفضل لمعظم الأزرار والواجهات!
button.AutoButtonColor = true`,
      techTip: `ينصح الشارح بتفعيل \`TextScaled = true\` في أغلب واجهاتك حتى تبدو النصوص متناسقة على الجوال والآيباد والكمبيوتر تلقائياً.`
    },
    {
      heading: '3. برمجة أحداث الزر الأربع (`MouseEnter`, `MouseLeave`, `MouseButton1Click`, `MouseButton2Click`) (08:49 – 14:04)',
      body: `نضيف \`LocalScript\` داخل \`MainGui\` لنربط تفاعل اللاعب مع الزر عبر **4 أحداث أساسية**:
- **\`button.MouseEnter\`:** يعمل لحظة دخول مؤشر الفأرة فوق الزر (Hover).
- **\`button.MouseLeave\`:** يعمل لحظة خروج مؤشر الفأرة من فوق الزر (لا يعمل إلا بعد \`MouseEnter\`).
- **\`button.MouseButton1Click\`:** الحدث الأهم والأكثر استخداماً! يعمل عند **النقر بالزر الأيسر** على الكمبيوتر، **اللمس** على الجوال/الآيباد، و **الزناد الأيمن** على Xbox/PlayStation.
- **\`button.MouseButton2Click\`:** يعمل عند **النقر بالزر الأيمن** على الكمبيوتر فقط *(لا يعمل على الجوال أو الكونسول، لذا نعتمد أساساً على \`MouseButton1Click\`)*!`,
      code: `local gui = script.Parent
local button = gui.TextButton

button.MouseEnter:Connect(function()
  print("Player entered the button!")
end)

button.MouseLeave:Connect(function()
  print("Player left the button!")
end)

button.MouseButton1Click:Connect(function()
  print("Button clicked!")
end)`,
      warningTip: `تجنّب الاعتماد على \`MouseButton2Click\` للأزرار الأساسية في لعبتك لأنها **حصرية للكمبيوتر (PC)** فقط ولا تعمل على الهواتف والأجهزة اللوحية!`
    },
    {
      heading: '4. مثال الجمل العشوائية (`phrases`) + تحدي نهاية الفيديو (`Yes / No Prompt`) (14:05 – 23:56)',
      body: `طبّق الفيديو مثالين رائعين يجمعان مسار المبتدئين مع الواجهات:
- **مثال الجمل العشوائية:** نضع عدة جمل داخل مصفوفة \`phrases\`، وعند كل ضغطة \`MouseButton1Click\` نختار جملة عشوائية عبر \`phrases[math.random(1, #phrases)]\` ونعرضها في \`button.Text\`!
- **تحدي نهاية الفيديو (\`Yes / No Prompt\`):** سؤال في \`PromptLabel\` ("Do you like Roblox?") مع زرّين: \`YesButton\` (أخضر) و \`NoButton\` (أحمر)؛ عند الضغط على أحدهما يتغير \`PromptLabel.Text\` و \`PromptLabel.BackgroundColor3\` حسب الإجابة!`,
      code: `-- مثال الجمل العشوائية عند الضغط على الزر:
local phrases = {
  "Ow that hurt!",
  "Stop clicking on me!",
  "Don't do that!",
  "This makes me mad!"
}

button.MouseButton1Click:Connect(function()
  local randomIndex = math.random(1, #phrases)
  button.Text = phrases[randomIndex]
end)`,
      gameUse: `يمكنك تجربة زر \`TextButton\` وحدث \`MouseButton1Click\` مباشرة بالضغط عليه حياً داخل تبويب **🎨 معاينة الواجهات (GUI)** في \`مختبر Studio\`!`
    }
  ],
  unlocks: [
    {
      id: 'tool-textbutton-click',
      name: 'TextButton.MouseButton1Click',
      category: 'Events',
      desc: 'أهم حدث للأزرار — يعمل عند النقر الأيسر على PC واللمس على الجوال والضغط على الكونسول.',
      example: 'button.MouseButton1Click:Connect(function()\n  print("Clicked!")\nend)'
    },
    {
      id: 'tool-mouse-enter-leave',
      name: 'MouseEnter / MouseLeave',
      category: 'Events',
      desc: 'حدثان لالتقاط لحظة مرور الفأرة فوق الزر (`MouseEnter`) ولحظة مغادرتها له (`MouseLeave`).',
      example: 'button.MouseEnter:Connect(function() print("Hover") end)'
    },
    {
      id: 'tool-textscaled',
      name: 'TextScaled vs TextSize',
      category: 'Properties',
      desc: 'تفعيل `TextScaled = true` يكبّر ويصغّر النص تلقائياً ليلائم حجم الزر على كل الشاشات (ويُعطّل تأثير `TextSize`).',
      example: 'button.TextScaled = true'
    },
    {
      id: 'tool-autobuttoncolor',
      name: 'TextButton.AutoButtonColor',
      category: 'Properties',
      desc: 'تغميق لون الزر تلقائياً عند تمرير الفأرة فوقه (`true` افتراضياً) لتمييزه كزر تفاعلي.',
      example: 'button.AutoButtonColor = true'
    },
    {
      id: 'tool-text-align',
      name: 'TextXAlignment / TextYAlignment',
      category: 'Properties',
      desc: 'محاذاة النص داخل الزر أو الملصق أفقياً (`Left/Center/Right`) وعمودياً (`Top/Center/Bottom`).',
      example: 'label.TextXAlignment = Enum.HorizontalAlignment.Left'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'إذا كانت خاصية `TextScaled = true` مفعّلة على `TextButton`، وحاولت تغيير `TextSize = 100`، ماذا يحدث؟',
      options: [
        'يكبر النص ليصبح حجمه 100 فوراً',
        'لن يتغير حجم النص لأن `TextScaled = true` تتجاهل `TextSize` وتتحكم بالحجم تلقائياً',
        'يختفي النص تماماً من الزر',
        'يظهر خطأ أحمر في `Output`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! عند تفعيل `TextScaled = true` يتولى المحرك تحجيم النص تلقائياً ولا يكون لـ `TextSize` أي تأثير.',
      wrongHint: 'تذكّر ما حدث في الفيديو عندما كتب الشارح `100` في `TextSize` بينما `TextScaled` كانت مفعّلة!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا نعتمد على `MouseButton1Click` بدلاً من `MouseButton2Click` للأزرار الرئيسية في لعبتك؟',
      options: [
        'لأن `MouseButton1Click` تعمل على الكمبيوتر والجوال والآيباد والكونسول، بينما `MouseButton2Click` حصرية للكمبيوتر (PC) فقط',
        'لأن `MouseButton2Click` لا تعمل في `LocalScript`',
        'لأن `MouseButton1Click` تغيّر لون الزر تلقائياً',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `MouseButton1Click` تدعم جميع الأجهزة (PC / Mobile / Console)، أما `MouseButton2Click` فهي للزر الأيمن على PC فقط.',
      wrongHint: 'تذكّر تحذير الشارح حول الهواتف و Xbox و PlayStation مع `MouseButton2Click`.'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد ربط حدث \`MouseButton1Click\` على \`btn\` ليغيّر نصه إلى \`"Clicked!"\`, لكنه نسي النقطتين \`:\` قبل \`Connect\`!
صلّح الكود ليعمل الحدث بنجاح:`,
      starterCode: `local btn = Instance.new("TextButton")
btn.Name = "MyBtn"
btn.Parent = game.StarterGui

btn.MouseButton1Click.Connect(function()
  btn.Text = "Clicked!"
end)`,
      hint: 'غيّر `.Connect(` إلى `:Connect(` بنقطتين رأسيتين.',
      validate: (res, code) => {
        const btn = res.services.StarterGui.FindFirstChild('MyBtn');
        if (btn && btn.MouseButton1Click) btn.MouseButton1Click._fire();
        const ok = btn && btn.Text === 'Clicked!';
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! صلّحت `:Connect` وتغيّر نص الزر إلى `"Clicked!"` عند الضغط.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من استخدام `btn.MouseButton1Click:Connect(function() ... end)`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص وأحداث TextButton',
      prompt: 'طابق كل عنصر من الفيديو الثالث بدوره الصحيح:',
      items: [
        { label: 'AutoButtonColor = true', answer: 'تغميق لون الزر تلقائياً عند تمرير الفأرة فوقه' },
        { label: 'TextScaled = true', answer: 'تحجيم النص تلقائياً ليلائم حجم الزر' },
        { label: 'MouseEnter / MouseLeave', answer: 'التقاط دخول وخروج مؤشر الفأرة من فوق الزر' },
        { label: 'phrases[math.random(1, #phrases)]', answer: 'اختيار جملة عشوائية من جدول الجمل' }
      ],
      choices: [
        'تغميق لون الزر تلقائياً عند تمرير الفأرة فوقه',
        'تحجيم النص تلقائياً ليلائم حجم الزر',
        'التقاط دخول وخروج مؤشر الفأرة من فوق الزر',
        'اختيار جملة عشوائية من جدول الجمل'
      ],
      explanation: 'رائع! أتقنت خصائص وأحداث `TextButton` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Yes Button)',
      prompt: `طبّق جزءاً من تحدي نهاية الفيديو الثالث:
- أنشئ \`TextLabel\` باسم \`"PromptLabel"\` و \`TextButton\` باسم \`"YesButton"\` داخل \`game.StarterGui\`.
- اربط \`yesButton.MouseButton1Click:Connect(function() ... end)\` بحيث تغيّر \`promptLabel.Text = "Yay!"\` و \`promptLabel.BackgroundColor3 = Color3.fromRGB(0, 255, 0)\`.`,
      starterCode: `local prompt = Instance.new("TextLabel")
prompt.Name = "PromptLabel"
prompt.Parent = game.StarterGui

local yesBtn = Instance.new("TextButton")
yesBtn.Name = "YesButton"
yesBtn.Parent = game.StarterGui

-- اربط yesBtn.MouseButton1Click لتحديث prompt.Text و prompt.BackgroundColor3
`,
      hint: 'yesBtn.MouseButton1Click:Connect(function() prompt.Text = "Yay!" prompt.BackgroundColor3 = Color3.fromRGB(0, 255, 0) end)',
      validate: (res) => {
        const prompt = res.services.StarterGui.FindFirstChild('PromptLabel');
        const btn = res.services.StarterGui.FindFirstChild('YesButton');
        if (btn && btn.MouseButton1Click) btn.MouseButton1Click._fire();
        const txtOk = prompt && prompt.Text === 'Yay!';
        const colOk = prompt && String(prompt.BackgroundColor3).includes('0,255,0');
        const missing = [];
        if (!btn || btn.MouseButton1Click._listenerCount() === 0) missing.push('ربط `yesBtn.MouseButton1Click:Connect(...)`');
        if (!txtOk) missing.push('تغيير `prompt.Text = "Yay!"`');
        if (!colOk) missing.push('تغيير `prompt.BackgroundColor3 = Color3.fromRGB(0, 255, 0)`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! ربطت `YesButton` بـ `PromptLabel` وتغيّر النص واللون بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
