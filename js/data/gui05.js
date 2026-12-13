'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-05'] = {
  id: 'gui-05',
  number: 5,
  title: 'TextBox — صناديق إدخال النص من اللاعب (Focused / FocusLost / CaptureFocus)',
  videoUrl: 'https://www.youtube.com/watch?v=YjitnP6BZRQ',
  summary: 'في الحلقة الخامسة من مسار الواجهات نتعلّم كيفية استقبال **مدخلات نصية من اللاعب (`User Input`)** عبر **`TextBox`**! نفرّق بين حالتي **التركيز (`Focusing`) وإلغاء التركيز (`Defocusing`)**، نضبط الخصائص الخمس المميزة (`ClearTextOnFocus`, `MultiLine`, `TextEditable`, `PlaceholderText`, `PlaceholderColor3`)، نربط حدثي **`.Focused`** و **`.FocusLost(enterPressed)`**، ونستخدم الدوال الثلاث **`:CaptureFocus()`**, **`:IsFocused()`**, و **`:ReleaseFocus(submitted)`** مع `task.delay()`!',
  sections: [
    {
      heading: '1. ما هو `TextBox`؟ ومفهوم `Focusing` و `Defocusing` (00:00 – 03:53)',
      body: `الـ **\`TextBox\`** يشبه \`TextLabel\` لكنه يسمح **للاعب بالنقر عليه والكتابة بداخله أثناء اللعب** (مثل إدخال إجابة سؤال، كتابة كود هدية، أو البحث في المتجر).
نضيفه كالمعتاد داخل \`ScreenGui\` في \`StarterGui\`.
مصطلحان أساسيان يعتمد عليهما كل شيء في \`TextBox\`:
- **\`Focusing\` (التركيز / التحديد):** عندما ينقر اللاعب على \`TextBox\` ليصبح جاهزاً للكتابة.
- **\`Defocusing\` (إلغاء التركيز):** عندما يخرج اللاعب من الصندوق (بالنقر خارجه، أو الضغط على \`Enter\`، أو الضغط على \`Escape\`).`,
      gameUse: `يُستخدم \`TextBox\` في أنظمة الأكواد الترويجية (Promo Codes)، تسمية الشخصيات أو الحيوانات الأليفة، شريط البحث في المخزون، ولوحات أوامر المشرفين.`
    },
    {
      heading: '2. خصائص `TextBox` الخمس المميزة (03:54 – 08:30)',
      body: `بالإضافة للخصائص المشتركة (\`TextScaled\`, \`TextColor3\`...)، يتميز \`TextBox\` بـ **5 خصائص** مهمة جداً:
- **\`ClearTextOnFocus\` (\`Boolean\`):** افتراضياً تكون \`true\`، فتمسح النص الموجود تلقائياً بمجرد نقر اللاعب على الصندوق؛ إذا أردت **الإبقاء على النص القديم** لتعديله أوقفها (\`false\`).
- **\`MultiLine\` (\`Boolean\`):** عند تفعيلها (\`true\`) يسمح زر \`Enter\` بالنزول لسطر جديد داخل الصندوق؛ وعند إيقافها (\`false\`) فإن الضغط على \`Enter\` يُنهي الكتابة ويلغي التركيز (\`Defocus\`).
- **\`TextEditable\` (\`Boolean\`):** إذا عطّلتها (\`false\`) يصبح الصندوق للقراءة فقط ولا يستطيع اللاعب الكتابة فيه مؤقتاً.
- **\`PlaceholderText\` (\`String\`):** نص إرشادي يظهر تلقائياً عندما يكون \`Text\` فارغاً (مثل \`"Enter your answer here..."\`) ويختفي بمجرد بدء الكتابة.
- **\`PlaceholderColor3\`:** لون النص الإرشادي (\`PlaceholderText\`) بشكل مستقل عن \`TextColor3\`.`,
      code: `local box = script.Parent
box.ClearTextOnFocus = false
box.MultiLine = false
box.TextEditable = true
box.PlaceholderText = "Enter code here..."
box.PlaceholderColor3 = Color3.fromRGB(150, 150, 150)`,
      gameUse: `استخدام \`PlaceholderText\` يوضّح للاعب فوراً المطلوب كتابته داخل الصندوق بدون الحاجة لإضافة \`TextLabel\` إضافي فوقه.`
    },
    {
      heading: '3. حدَثا `.Focused` و `.FocusLost(enterPressed)` (08:31 – 12:46)',
      body: `داخل \`LocalScript\` في \`TextBox\` نربط حدثين أساسيين:
- **\`textBox.Focused\`:** يعمل **مرة واحدة** لحظة تحديد اللاعب للصندوق (لا يتكرر إذا نقر داخله مجدداً وهو محدد أصلاً).
- **\`textBox.FocusLost(enterPressed)\`:** يعمل لحظة خروج اللاعب من الصندوق (سواء بالضغط على \`Enter\` أو \`Escape\` أو النقر بالخارج).
  - **أهم باراميتر هو \`enterPressed\` (\`Boolean\`):** يكون \`true\` **فقط** إذا أنهى اللاعب الكتابة بالضغط على مفتاح **\`Enter\`**، ويكون \`false\` إذا ضغط \`Escape\` أو نقر خارج الصندوق!`,
      code: `local textBox = script.Parent

textBox.Focused:Connect(function()
  print("Player selected the TextBox!")
end)

textBox.FocusLost:Connect(function(enterPressed)
  if enterPressed then
    print("Submitted with Enter:", textBox.Text)
  else
    print("Cancelled / clicked outside")
  end
end)`,
      techTip: `في أنظمة الأكواد والبحث نتحقق دائماً من \`if enterPressed then\` حتى لا يُرسل الكود بالخطأ عندما ينقر اللاعب خارج الصندوق لإغلاقه!`
    },
    {
      heading: '4. دوال التحكم بالتركيز: `:CaptureFocus()` و `:IsFocused()` و `:ReleaseFocus(submitted)` (12:47 – 18:23)',
      body: `يمكنك التحكم بتركيز اللاعب برمجياً عبر **3 دوال (Methods)** بنقطتين رأسيتين \`:\`:
- **\`textBox:CaptureFocus()\`:** تُجبر اللاعب على تحديد الصندوق تلقائياً (وتُطلق حدث \`.Focused\`).
- **\`textBox:IsFocused()\`:** دالة فحص تُرجع \`Boolean\` (\`true\` إذا كان اللاعب محدداً للصندوق الآن، و \`false\` إذا لم يكن).
- **\`textBox:ReleaseFocus(submitted)\`:** تُلغي تركيز اللاعب تلقائياً (وتُطلق حدث \`.FocusLost\`)؛ ويمكن تمرير باراميتر اختياري \`submitted\` (\`true\` أو \`false\`) لتحديد قيمة \`enterPressed\` التي تصل لحدث \`.FocusLost\`!
- **ملاحظة \`task.delay(5, function() ... end)\`:** استخدمها الفيديو للانتظار 5 ثوانٍ وتشغيل الفحص **بدون تجميد** بقية السكريبت.`,
      code: `local textBox = script.Parent

task.wait(5)
textBox:CaptureFocus() -- إجبار اللاعب على التحديد

task.delay(5, function()
  if textBox:IsFocused() then
    print("Player is still focused! Releasing...")
    textBox:ReleaseFocus(true) -- إلغاء التركيز وتمرير enterPressed = true
  end
end)`,
      gameUse: `تُستخدم \`:CaptureFocus()\` لفتح صندوق الدردشة أو البحث تلقائياً بمجرد ضغط اللاعب على اختصار من الكيبورد (مثل \`/\` أو \`Ctrl+K\`).`
    }
  ],
  unlocks: [
    {
      id: 'tool-textbox-props',
      name: 'ClearTextOnFocus / MultiLine / TextEditable',
      category: 'Properties',
      desc: 'خصائص `TextBox`: مسح النص عند التحديد، السماح بعدة أسطر، وقفل/فتح إمكانية التعديل.',
      example: 'box.ClearTextOnFocus = false\nbox.TextEditable = true'
    },
    {
      id: 'tool-placeholder',
      name: 'PlaceholderText & PlaceholderColor3',
      category: 'Properties',
      desc: 'نص ولون إرشادي يظهر داخل `TextBox` عندما يكون فارغاً ويختفي تلقائياً عند الكتابة.',
      example: 'box.PlaceholderText = "Enter code..."'
    },
    {
      id: 'tool-textbox-events',
      name: 'TextBox.Focused / FocusLost(enterPressed)',
      category: 'Events',
      desc: 'حدثا التحديد وإلغاء التحديد؛ يمرّر `FocusLost` القيمة المنطقية `enterPressed` لمعرفة هل ضغط اللاعب `Enter`.',
      example: 'box.FocusLost:Connect(function(enterPressed)\n  if enterPressed then print(box.Text) end\nend)'
    },
    {
      id: 'tool-focus-methods',
      name: ':CaptureFocus() / :IsFocused() / :ReleaseFocus()',
      category: 'Functions',
      desc: 'دوال التحكم البرمجي بتركيز `TextBox`: فرض التحديد، فحص حالة التحديد، وإلغاء التحديد مع خيار `submitted`.',
      example: 'box:CaptureFocus()\nif box:IsFocused() then box:ReleaseFocus(true) end'
    },
    {
      id: 'tool-task-delay',
      name: 'task.delay(seconds, fn)',
      category: 'Functions',
      desc: 'جدولة تشغيل دالة بعد عدد محدد من الثواني دون إيقاف أو تجميد بقية أسطر السكريبت.',
      example: 'task.delay(5, function()\n  print("5 seconds later!")\nend)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'متى تكون قيمة الباراميتر `enterPressed` تساوي `true` داخل حدث `textBox.FocusLost:Connect(function(enterPressed) ... end)`؟',
      options: [
        'كلما نقر اللاعب خارج الـ `TextBox`',
        'فقط عندما يُنهي اللاعب الكتابة بالضغط على مفتاح `Enter` (أو عبر `:ReleaseFocus(true)`)',
        'عندما يضغط اللاعب مفتاح `Escape`',
        'عندما يبدأ اللاعب بالتركيز على الصندوق'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `enterPressed` يكون `true` فقط عند الضغط على `Enter` أو استدعاء `:ReleaseFocus(true)`، ويكون `false` عند `Escape` أو النقر بالخارج.',
      wrongHint: 'تذكّر تجربة الفيديو عندما ضغط الشارح `Enter` مقارنة بالضغط على `Escape`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أردت أن يتمكن اللاعب من تعديل النص الموجود مسبقاً داخل `TextBox` **دون أن يُمسح تلقائياً** عند النقر عليه. أي خاصية تعدّل؟',
      options: [
        'ضبط `ClearTextOnFocus = false`',
        'ضبط `TextEditable = false`',
        'ضبط `MultiLine = true`',
        'ضبط `Visible = false`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! تعطيل `ClearTextOnFocus = false` يمنع مسح النص السابق عند إعادة التركيز على الصندوق.',
      wrongHint: 'انظر لاسم الخاصية التي تمسح النص عند التركيز (`ClearTextOnFocus`).'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد فرض التركيز على \`box\` باستخدام \`:CaptureFocus()\` ثم إلغائه مع تمرير \`true\` عبر \`:ReleaseFocus(true)\`، لكنه استخدم نقطة \`.\` بدل نقطتين \`:\`!
صلّح الكود ليطبع \`"Submitted!"\` بنجاح:`,
      starterCode: `local box = Instance.new("TextBox")
box.Name = "CodeBox"
box.Parent = game.StarterGui

box.FocusLost:Connect(function(enterPressed)
  if enterPressed then
    print("Submitted!")
  end
end)

box.CaptureFocus()
box.ReleaseFocus(true)`,
      hint: 'الدوال التابعة للـ `Instance` تُستدعى بنقطتين رأسيتين `:`: `box:CaptureFocus()` و `box:ReleaseFocus(true)`.',
      validate: (res, code) => {
        const usedColons = /:CaptureFocus\s*\(/.test(code) && /:ReleaseFocus\s*\(\s*true\s*\)/.test(code);
        const okOut = res.outputs.some(s => String(s).toLowerCase().includes('submitted'));
        if (usedColons && okOut) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! استخدمت `:` مع `:CaptureFocus()` و `:ReleaseFocus(true)` وطُبعت `"Submitted!"`.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من استخدام `box:CaptureFocus()` و `box:ReleaseFocus(true)`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ودوال TextBox',
      prompt: 'طابق كل أداة من الفيديو الخامس بدورها الصحيح:',
      items: [
        { label: 'PlaceholderText', answer: 'نص إرشادي يظهر عندما يكون الصندوق فارغاً' },
        { label: 'TextEditable = false', answer: 'منع اللاعب من الكتابة أو التعديل مؤقتاً' },
        { label: 'box:IsFocused()', answer: 'إرجاع Boolean يوضح هل اللاعب محدد للصندوق الآن' },
        { label: 'box:CaptureFocus()', answer: 'إجبار اللاعب على تحديد الصندوق تلقائياً بالكود' }
      ],
      choices: [
        'نص إرشادي يظهر عندما يكون الصندوق فارغاً',
        'منع اللاعب من الكتابة أو التعديل مؤقتاً',
        'إرجاع Boolean يوضح هل اللاعب محدد للصندوق الآن',
        'إجبار اللاعب على تحديد الصندوق تلقائياً بالكود'
      ],
      explanation: 'رائع! أتقنت خصائص وأحداث ودوال `TextBox` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (TextBox)',
      prompt: `طبّق ما تعلمته في الفيديو الخامس:
- أنشئ \`TextBox\` باسم \`"AnswerBox"\` داخل \`game.StarterGui\` واضبط \`ClearTextOnFocus = false\` و \`PlaceholderText = "Type here"\`.
- اربط \`box.FocusLost:Connect(function(enterPressed) ... end)\` بحيث إذا كان \`enterPressed\` صحيحاً تطبع \`"Answer: " .. box.Text\`.
- استدعِ \`box:CaptureFocus()\`، ثم ضع \`box.Text = "4"\`، ثم استدعِ \`box:ReleaseFocus(true)\`.`,
      starterCode: `-- أنشئ AnswerBox واضبط خصائصها واربط FocusLost ثم جرّبها بـ CaptureFocus و ReleaseFocus\n`,
      hint: 'بعد ربط FocusLost اكتب box:CaptureFocus() ثم box.Text = "4" ثم box:ReleaseFocus(true).',
      validate: (res) => {
        const box = res.services.StarterGui.FindFirstChild('AnswerBox');
        const propsOk = Boolean(box && box.ClassName === 'TextBox' && box.ClearTextOnFocus === false && box.PlaceholderText === 'Type here');
        const outOk = res.outputs.some(s => String(s).includes('Answer:') && String(s).includes('4'));
        const missing = [];
        if (!propsOk) missing.push('إنشاء `AnswerBox` بـ `ClearTextOnFocus = false` و `PlaceholderText = "Type here"`');
        if (!outOk) missing.push('طباعة `"Answer: 4"` عبر `FocusLost` و `:CaptureFocus()` و `:ReleaseFocus(true)`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت واختبرت `TextBox` بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
