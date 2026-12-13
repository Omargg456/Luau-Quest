'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-11'] = {
  id: 'gui-11',
  number: 11,
  title: 'Rich Text Markup — تنسيق أجزاء من النص بالوسوم (RichText)',
  videoUrl: 'https://www.youtube.com/watch?v=NXEsxmigy5Q',
  summary: 'في الحلقة الحادية عشرة من مسار الواجهات نتعلّم **`Rich Text Markup`** لتنسيق **كلمات محددة داخل نفس النص (`String`)** بألوان وخطوط وسمك مختلف بدون تقسيمها لعدة `TextLabel`! نغطّي تفعيل خاصية **`RichText = true`**، بنية الوسوم (`<b>`, `<u>`, `<i>`, `<s>`) وترتيب الإغلاق عند دمج عدة وسوم، تلوين وتغيير الخط بـ **`<font color="..." family="...">`**، إضافة حدود بـ **`<stroke>`**، فواصل الأسطر **`<br />`**، ورموز الهروب (**`Escape Forms`**: `&lt;`, `&gt;`, `&quot;`, `&apos;`)!',
  sections: [
    {
      heading: '1. ما هو `RichText`؟ وبنية الوسوم (`Tags`) وتفعيل الخاصية (00:00 – 05:14)',
      body: `في العادة أي تعديل على \`TextColor3\` أو \`FontFace\` ينطبق على **النص كاملاً**؛ أما **\`Rich Text Markup\`** فيسمح لك بتلوين أو تعريض كلمة واحدة فقط داخل الجملة!
- **بنية الوسم (\`Tag\`):** نحيط الكلمة المطلوبة بـ **وسم فتح** \`<b>\` و **وسم إغلاق** \`</b>\` (لاحظ الشرطة المائلة \`/\` قبل اسم الوسم في الإغلاق!).
- **شرط إلزامي:** ==يجب تفعيل خاصية \`RichText = true\`== في \`Properties\` (أو بالكود) على الـ \`TextLabel\` أو \`TextButton\`؛ وإلا ستظهر الوسوم \`<b>...</b>\` كنص عادي على الشاشة!`,
      code: `local textLabel = script.Parent
textLabel.RichText = true -- إلزامي لتفعيل الوسوم!
textLabel.Text = "This is a <b>message</b>"`,
      gameUse: `تُستخدم \`RichText\` في حوارات الشخصيات (NPCs) لإبراز الكلمات المهمة باللون الأحمر أو العريض، وفي إشعارات الدردشة والنظام.`
    },
    {
      heading: '2. دمج عدة وسوم معاً + تلوين النص والخط بـ `<font>` (05:15 – 12:17)',
      body: `يمكنك تطبيق أكثر من تنسيق على نفس الكلمة (مثل عريض \`<b>\` وتحته خط \`<u>\`) بشرط **تطابق ترتيب الإغلاق** (الوسم الأقرب للكلمة يُغلق أولاً): \`<u><b>message</b></u>\`.
- **تلوين كلمة محددة (\`<font color="...">\`):**
  - نستخدم مجموعة \`font\` مع خاصية \`color="rgb(255,0,0)"\` (أو كود Hex مثل \`"#ff0000"\`) ونغلق بـ \`</font>\`.
  - **ملاحظة مهمة في \`Luau\`:** لأن قيم الخصائص داخل الوسم تستخدم علامات تنصيص مزدوجة \`"..."\`، ==نحيط النص الكامل في الكود بعلامات تنصيص مفردة \`'...'\`== لتجنّب تعارض التنصيص!
- **تغيير عائلة الخط (\`family="..."\`):** يمكنك تغيير اللون والخط معاً داخل نفس وسم \`<font>\` بفصل الخصائص بمسافة واحدة (والفرق أن \`FontFamily\` يضم أوزان الخط كلها مثل Arial، بينما \`FontFace\` يحدد وزناً واحداً كـ Arial Bold).`,
      code: `local textLabel = script.Parent
textLabel.RichText = true

-- دمج وسمين (عريض + تسطير) بترتيب إغلاق متطابق:
textLabel.Text = "This is a <u><b>message</b></u>"

-- تلوين كلمة واحدة بالأحمر باستخدام تنصيص مفرد بالخارج ومزدوج بالداخل:
textLabel.Text = 'This is a <font color="rgb(255,0,0)">message</font>'`,
      warningTip: `لا تنسَ إغلاق وسم \`<font ...>\` بـ \`</font>\` فقط (وليس \`</font color>\`)، واستخدم التنصيص المفرد \`'...'\` خارج النص في السكريبت عند وجود \`"..."\` بداخله!`
    },
    {
      heading: '3. حدود النص (`<stroke>`) وفواصل الأسطر (`<br />`) (12:18 – 16:01)',
      body: `إضافتان قويتان لتنسيق احترافي داخل نفس الـ \`String\`:
- **وسم \`<stroke>\`:** يضيف إطاراً ملوناً حول كلمات محددة فقط عبر خاصيتي \`color\` و \`thickness\` (ولا تنسَ وضع القيم داخل \`"..."\`):
  \`<stroke color="rgb(0,255,0)" thickness="4">message</stroke>\`.
- **فاصل الأسطر (\`<br />\`):** وسم مفرد (لا يحتاج وسم إغلاق منفصل!) يُجبر النص على **النزول إلى سطر جديد** في الموضع الذي تختاره.
  - *تنبيه:* تجنّب ترك مسافات زائدة حول \`<br />\` حتى لا يبدأ السطر الجديد بمسافة فارغة.`,
      code: `textLabel.RichText = true

-- إضافة إطار أخضر بسُمك 4 حول كلمة واحدة:
textLabel.Text = 'This is a <stroke color="rgb(0,255,0)" thickness="4">message</stroke>'

-- النزول لسطر جديد باستخدام <br /> بدون مسافات زائدة:
textLabel.Text = "This is<br />a message"`,
      gameUse: `\`<br />\` ممتاز لعرض عنوان ووصف العنصر في بطاقة المتجر داخل \`TextLabel\` واحد بسطرين متناسقين!`
    },
    {
      heading: '4. رموز الهروب (`Escape Forms`) وتحدي نهاية الفيديو (16:02 – 19:41)',
      body: `ماذا لو أردت طباعة رمز \`<\` أو \`>\` داخل نص \`RichText\` دون أن يظن المحرك أنه بداية وسم؟ هنا نستخدم **رموز الهروب (\`Escape Forms\`)** التي تبدأ دائماً بـ \`&\` وتنتهي بـ \`;\`:
- \`&lt;\` لطباعة رمز أصغر من **\`<\`** (Less Than).
- \`&gt;\` لطباعة رمز أكبر من **\`>\`** (Greater Than).
- \`&quot;\` لطباعة علامة تنصيص مزدوجة **\`"\`**.
- \`&apos;\` لطباعة فاصلة عليا / تنصيص مفرد **\`'\`**.`,
      code: `textLabel.RichText = true
-- يعرض على الشاشة: <"Hello's"> بدون تعارض مع الوسوم!
textLabel.Text = "&lt;&quot;Hello&apos;s&quot;&gt;"`,
      gameUse: `تحدي نهاية الفيديو: جرّب تصميم قائمة اختيار طور اللعب (\`Game Mode\`) باستخدام \`<b>\` و \`<u>\` و \`<font color>\` و \`<stroke>\` و \`<br />\`!`
    }
  ],
  unlocks: [
    {
      id: 'tool-richtext-prop',
      name: 'GuiObject.RichText = true',
      category: 'Properties',
      desc: 'خاصية منطقية يجب تفعيلها على `TextLabel` أو `TextButton` لتفسير وسوم `RichText` بدلاً من عرضها كنص عادي.',
      example: 'label.RichText = true\nlabel.Text = "<b>Bold</b> text"'
    },
    {
      id: 'tool-richtext-font-stroke',
      name: '<font color> & <stroke>',
      category: 'Syntax',
      desc: 'وسوم لتلوين كلمات محددة وتغيير خطها وإضافة إطار ملون لها داخل نفس الـ `String`.',
      example: 'label.Text = \'<font color="rgb(255,0,0)">Danger!</font>\''
    },
    {
      id: 'tool-richtext-br',
      name: '<br /> (Line Break Tag)',
      category: 'Syntax',
      desc: 'وسم مفرد يُنزل النص إلى سطر جديد داخل `RichText` دون الحاجة لوسم إغلاق منفصل.',
      example: 'label.Text = "Line 1<br />Line 2"'
    },
    {
      id: 'tool-richtext-escape',
      name: 'Escape Forms (&lt; &gt; &quot; &apos;)',
      category: 'Syntax',
      desc: 'رموز هروب تبدأ بـ `&` وتنتهي بـ `;` لعرض `<`, `>`, `"`, `\'` بأمان داخل `RichText`.',
      example: 'label.Text = "5 &lt; 10"'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كتبت `label.Text = "Hello <b>Roblox</b>"` لكن ظهرت الوسوم `<b>` و `</b>` حرفياً على الشاشة بدلاً من تعريض الكلمة. ما السبب؟',
      options: [
        'لأن وسم التعريض هو `<bold>` وليس `<b>`',
        'لأن خاصية `label.RichText` ما زالت `false` ولم يتم تفعيلها إلى `true`',
        'لأننا لم نستخدم `SurfaceGui`',
        'لأن `TextScaled` مفعّلة'
      ],
      correctIndex: 1,
      explanation: 'صحيح! بدون تفعيل `label.RichText = true` يعرض روبلوكس الوسوم كنص عادي حرفياً.',
      wrongHint: 'تذكّر الخاصية التي فعّلها الشارح في نافذة `Properties` في الدقيقة 4:45!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي طريقة لدمج وسمي التسطير (`<u>`) والتعريض (`<b>`) مكتوبة بترتيب إغلاق **صحيح 100%**؟',
      options: [
        '`<u><b>Hello</u></b>`',
        '`<u><b>Hello</b></u>` (الوسم الأقرب للكلمة `<b>` يُغلق أولاً)',
        '`<u><b>Hello</ub>`',
        '`<b><u>Hello</b>`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! في `RichText` يجب إغلاق الوسم الداخلي الأقرب للنص أولاً (`</b>`) ثم الوسم الخارجي (`</u>`).',
      wrongHint: 'تذكّر قاعدة التطابق في الفيديو: الأقرب للكلمة من اليسار يكون الأقرب لها من اليمين!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي رمز هروب (`Escape Form`) نستخدمه لعرض علامة **أصغر من (`<`)** بأمان داخل نص `RichText`؟',
      options: [
        '`&gt;`',
        '`&lt;`',
        '`&quot;`',
        '`<br />`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `&lt;` اختصار `Less Than` لعرض `<`، بينما `&gt;` اختصار `Greater Than` لعرض `>`.',
      wrongHint: 'ما اختصار كلمتي Less Than؟'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق وسوم RichText',
      prompt: 'طابق كل وسم من الفيديو الحادي عشر بوظيفته الصحيحة:',
      items: [
        { label: '<b>...</b>', answer: 'جعل النص عريضاً (Bold)' },
        { label: '<font color="rgb(255,0,0)">...</font>', answer: 'تلوين جزء محدد من النص بالأحمر' },
        { label: '<br />', answer: 'إدراج فاصل سطر للنزول لسطر جديد' },
        { label: '&apos;', answer: 'عرض الفاصلة العليا (Single Quote) بأمان' }
      ],
      choices: [
        'جعل النص عريضاً (Bold)',
        'تلوين جزء محدد من النص بالأحمر',
        'إدراج فاصل سطر للنزول لسطر جديد',
        'عرض الفاصلة العليا (Single Quote) بأمان'
      ],
      explanation: 'رائع! أتقنت وسوم `RichText` ورموز الهروب بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (RichText)',
      prompt: `طبّق ما تعلمته في الفيديو الحادي عشر:
- أنشئ \`TextLabel\` باسم \`"RichLabel"\` داخل \`game.StarterGui\` وفعّل \`label.RichText = true\`.
- اضبط \`label.Text\` ليحتوي على: كلمة عريضة بـ \`<b>...</b>\`، وكلمة ملونة بـ \`<font color="rgb(255,0,0)">...</font>\`، وفاصل سطر \`<br />\`.`,
      starterCode: `-- أنشئ RichLabel بـ RichText = true واستخدم <b> و <font color> و <br />\n`,
      hint: 'local lbl = Instance.new("TextLabel") lbl.Name = "RichLabel" lbl.RichText = true lbl.Text = \'<b>Alert</b><br /><font color="rgb(255,0,0)">Danger!</font>\' lbl.Parent = game.StarterGui',
      validate: (res) => {
        const lbl = res.services.StarterGui.FindFirstChild('RichLabel');
        const t = lbl ? String(lbl.Text) : '';
        const rtOk = Boolean(lbl && lbl.ClassName === 'TextLabel' && lbl.RichText === true);
        const bOk = /<b>.+<\/b>/i.test(t);
        const fOk = /<font\s+color="rgb\(\s*255\s*,\s*0\s*,\s*0\s*\)">.+<\/font>/i.test(t);
        const brOk = /<br\s*\/?>/i.test(t);
        const missing = [];
        if (!rtOk) missing.push('إنشاء `RichLabel` وتفعيل `RichText = true`');
        if (!bOk) missing.push('وسم `<b>...</b>`');
        if (!fOk) missing.push('وسم `<font color="rgb(255,0,0)">...</font>`');
        if (!brOk) missing.push('وسم `<br />`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! نسّقت `RichLabel` بوسوم `RichText` الاحترافية بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
