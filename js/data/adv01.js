'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-01'] = {
  id: 'adv-01',
  number: 1,
  title: 'Local Scripts (Server vs Client) — نموذج الخادم والعميل والسكريبت المحلي',
  videoUrl: 'https://www.youtube.com/watch?v=dRgvhjr2Dx0',
  summary: 'مرحباً بك في **مسار المحترفين (`Advanced Scripting`)**! نبدأ بأهم أساس معماري في روبلوكس ستستخدمه طوال رحلتك: **نموذج الخادم والعميل (`Client-Server Model`)** والـ **`LocalScript`**! نفهم دور **السيرفر (`Server`)** كمشرف مركزي يدير العالم ويزامن كل اللاعبين عبر **النسخ المتماثل (`Replication`)**، ودور **العميل (`Client`)** كجهاز كل لاعب منفرد، والتبديل بين منظورَي `Current: Client` و `Current: Server` في ستوديو، وألوان مخرجات `Output` (**الأزرق = Client** و **الأخضر = Server**)، وتجربة عملية لتغيير لون قطعة محلياً للاعب واحد فقط مع `:WaitForChild()`!',
  sections: [
    {
      heading: '1. نموذج الخادم والعميل (`Client-Server Model`) والنسخ المتماثل (`Replication`) (00:00 – 06:09)',
      body: `كل لعبة في روبلوكس — حتى لو كانت للاعب واحد فقط — تعمل وفق **نموذج الخادم والعميل (\`Client-Server Model\`)**:
- **الخادم (\`Server\`):** هو "المشرف المركزي" الذي يدير اللعبة بأكملها ويتحكم بمزامنة العالم بين جميع اللاعبين.
- **العميل (\`Client\`):** هو جهاز كل لاعب فردي يرى اللعبة من منظوره وكاميرته الخاصة.
- **النسخ المتماثل (\`Replication\`):** أي تغيير يحدث على **السيرفر** يُنسَخ تلقائياً ليراه **جميع اللاعبين**؛ بينما أي تغيير يحدث عبر **\`LocalScript\`** على **العميل** يظهر **لذلك اللاعب وحده فقط**!
- **أمثلة عملية من الألعاب:**
  - بوابات المناطق المغلقة (مثلاً في *Pet Simulator*): اللاعب الذي اشترى البوابة تختفي من شاشته فقط، بينما تبقى مغلقة أمام اللاعب الجديد.
  - واجهات المستخدم (\`GUI\`): فتح قائمة الانتقال (\`Teleport\`) أو المتجر يظهر على شاشة اللاعب الذي ضغط الزر فقط دون إزعاج الآخرين.`,
      gameUse: `إدراك ما يجب أن يعمل على **السيرفر** (للجميع وبأمان) وما يجب أن يعمل على **العميل** (للواجهات والتأثيرات الفردية) هو الفارق الأول بين المبتدئ والمحترف!`
    },
    {
      heading: '2. التبديل بين `Client` و `Server` في ستوديو + ألوان الـ `Output` (06:10 – 09:58)',
      body: `أثناء اختبار لعبتك داخل \`Roblox Studio\` (بعد الضغط على \`Play\`):
- يمكنك الضغط على زر **\`Current: Client\`** في شريط \`Test\` للتبديل فوراً إلى منظور **\`Current: Server\`** والتحرّك بحرية لمراقبة حالة السيرفر الحقيقية ومقارنتها بما يراه اللاعب!
- **أين نضع \`LocalScript\`؟** في الأماكن الخاصة بالعميل مثل \`StarterGui\`، \`StarterPlayerScripts\`، \`StarterCharacterScripts\`، أو \`StarterPack\`.
- **دلالة ألوان نافذة \`Output\`:**
  - الخط **الأزرق (Blue):** يعني أن هذا السطر نُفّذ على **العميل (\`Client\` / \`LocalScript\`)**.
  - الخط **الأخضر (Green):** يعني أن هذا السطر نُفّذ على **السيرفر (\`Server\` / \`Script\`)**.`,
      code: `-- داخل LocalScript في StarterGui:
print("Hello from Client!") -- يظهر بشريط أزرق في Output!`,
      techTip: `انتبه دائماً للون الشريط الجانبي في \`Output\` (أزرق = عميل، أخضر = سيرفر) لتعرف فوراً أي جانب نفّذ الكود!`
    },
    {
      heading: '3. تجربة عملية: تغيير لون `Part` محلياً للاعب واحد + `:WaitForChild()` (09:59 – 14:55)',
      body: `إذا أردنا أن يتغير لون قطعة صفراء إلى الأحمر **فقط على شاشة اللاعب الذي لمسها** دون أن تتغير عند بقية اللاعبين أو على السيرفر:
- نضع **\`LocalScript\`** داخل \`StarterPlayer > StarterCharacterScripts\`.
- **تنبيه مهم على العميل:** لأن الـ \`LocalScript\` قد يبدأ العمل قبل اكتمال تحميل قطع \`Workspace\` من السيرفر، ==نستخدم \`workspace:WaitForChild("Part")\`== بدلاً من \`workspace.Part\` لتفادي خطأ \`Part is not a valid member of Workspace\`!
- عند لمس القطعة، يتغيّر لونها إلى الأحمر (\`Really red\`) على شاشة اللاعب فقط؛ وإذا بدّلت المنظور إلى \`Current: Server\` ستراها ما زالت صفراء كما هي!`,
      code: `-- داخل LocalScript في StarterCharacterScripts:
local part = game.Workspace:WaitForChild("Part")

part.Touched:Connect(function()
  -- يتغيّر اللون للأحمر على شاشة هذا اللاعب فقط (لا يُنسخ للسيرفر!)
  part.BrickColor = BrickColor.new("Really red")
end)`,
      warningTip: `في الـ \`LocalScript\`، استخدم دائماً \`:WaitForChild()\` عند الوصول إلى كائنات \`Workspace\` أو \`ReplicatedStorage\` لأن العميل يحمّل الأشياء تدريجياً من السيرفر!`
    }
  ],
  unlocks: [
    {
      id: 'tool-client-server-model',
      name: 'Client-Server Model & Replication',
      category: 'Architecture',
      desc: 'السيرفر يدير العالم ويُنسخ تغييراته لجميع اللاعبين (Replication)، بينما العميل (LocalScript) يخص لاعباً واحداً فقط.',
      example: '-- Server (أخضر): للجميع\n-- Client (أزرق): للاعب واحد فقط'
    },
    {
      id: 'tool-localscript-client',
      name: 'LocalScript (Client-Side Execution)',
      category: 'Architecture',
      desc: 'سكريبت يعمل على جهاز اللاعب فقط داخل `StarterGui` أو `StarterPlayerScripts` أو `StarterCharacterScripts`.',
      example: 'local part = game.Workspace:WaitForChild("Part")\npart.BrickColor = BrickColor.new("Really red")'
    },
    {
      id: 'tool-waitforchild-client',
      name: ':WaitForChild() in LocalScripts',
      category: 'Functions',
      desc: 'ضروري في الـ `LocalScript` لانتظار تحميل الكائنات من السيرفر إلى العميل قبل استخدامها.',
      example: 'local part = workspace:WaitForChild("Part")'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نافذة `Output` داخل Roblox Studio، ظهر سطر طباعة بجانبه شريط **أزرق (Blue)** وآخر بجانبه شريط **أخضر (Green)**. ماذا يعني ذلك؟',
      options: [
        'الأزرق = خطأ برمجي، والأخضر = تحذير',
        'الأزرق = نُفّذ على العميل (`Client` / `LocalScript`)، والأخضر = نُفّذ على السيرفر (`Server` / `Script`)',
        'الأزرق = نُفّذ على السيرفر، والأخضر = نُفّذ على العميل',
        'الألوان عشوائية ولا تحمل معنى'
      ],
      correctIndex: 1,
      explanation: 'صحيح! في Roblox Studio، اللون الأزرق يدل على مخرجات العميل (`Client`) واللون الأخضر يدل على مخرجات السيرفر (`Server`).',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 9:23 عند فحص نافذة `Output`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'غيّرت لون قطعة `Part` من الأصفر إلى الأحمر داخل `LocalScript` عند لمسها. ماذا سيرى اللاعبون الآخرون والسيرفر؟',
      options: [
        'سيرونها حمراء فوراً لأن التغيير يُنسخ للجميع',
        'سيرونها ما زالت **صفراء** لأن التغيير تم في `LocalScript` على جهازك فقط ولم يُنسخ للسيرفر',
        'ستختفي القطعة من اللعبة',
        'سيتوقف السيرفر عن العمل'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! التغييرات داخل `LocalScript` محلية للاعب واحد فقط ولا تُنسخ (`Replicate`) إلى السيرفر أو اللاعبين الآخرين.',
      wrongHint: 'تذكّر ما حدث في نهاية الفيديو عندما بدّل الشارح المنظور إلى `Current: Server`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا ظهر خطأ `"Part is not a valid member of Workspace"` عند تشغيل `LocalScript` في الفيديو، وكيف حلّه الشارح؟',
      options: [
        'لأن `LocalScript` بدأ العمل قبل تحميل القطعة من السيرفر؛ والحل هو استخدام `game.Workspace:WaitForChild("Part")`',
        'لأن `LocalScript` لا يستطيع رؤية `Workspace` أبداً',
        'لأن القطعة لم تكن صفراء',
        'الحل هو حذف الـ `LocalScript`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! على العميل يجب استخدام `:WaitForChild("Part")` لانتظار اكتمال تحميل القطعة من السيرفر.',
      wrongHint: 'تذكّر الدالة التي أضافها الشارح في الدقيقة 11:58 لإصلاح الخطأ!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مفاهيم نموذج الخادم والعميل',
      prompt: 'طابق كل مفهوم من الفيديو الأول في مسار المحترفين بدوره الصحيح:',
      items: [
        { label: 'Server (Script)', answer: 'يدير العالم بالكامل ويُنسخ تغييراته لجميع اللاعبين' },
        { label: 'Client (LocalScript)', answer: 'يعمل على جهاز لاعب واحد فقط (مثل الواجهات والتأثيرات المحلية)' },
        { label: 'Replication', answer: 'عملية مزامنة وعرض تغييرات السيرفر لدى جميع اللاعبين' },
        { label: 'Current: Client / Server', answer: 'زر في Studio للتبديل بين منظور اللاعب ومنظور السيرفر' }
      ],
      choices: [
        'يدير العالم بالكامل ويُنسخ تغييراته لجميع اللاعبين',
        'يعمل على جهاز لاعب واحد فقط (مثل الواجهات والتأثيرات المحلية)',
        'عملية مزامنة وعرض تغييرات السيرفر لدى جميع اللاعبين',
        'زر في Studio للتبديل بين منظور اللاعب ومنظور السيرفر'
      ],
      explanation: 'رائع! أتقنت أساسيات نموذج الخادم والعميل (`Client-Server Model`).'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (LocalScript + WaitForChild)',
      prompt: `طبّق ما تعلمته في الفيديو الأول من مسار المحترفين:
- اجلب القطعة \`"Part"\` من \`game.Workspace\` بشكل آمن باستخدام \`:WaitForChild("Part")\`.
- اربط حدث \`part.Touched:Connect(function() ... end)\` ليغيّر \`part.BrickColor\` إلى \`BrickColor.new("Really red")\` ويطبع \`"Client touched part"\`.`,
      starterCode: `-- اجلب Part بـ WaitForChild واربط Touched لتغيير لونها إلى Really red\n`,
      hint: 'local part = game.Workspace:WaitForChild("Part") ثم part.Touched:Connect(function() part.BrickColor = BrickColor.new("Really red") print("Client touched part") end)',
      validate: (res) => {
        if (res.workspace.Part && res.workspace.Part.Touched) {
          res.workspace.Part.Touched._fire(res.mockPlayer.Character);
        }
        const colOk = Boolean(res.workspace.Part && res.workspace.Part.BrickColor === 'Really red');
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('client touched part'));
        const missing = [];
        if (!colOk) missing.push('تغيير `part.BrickColor` إلى `BrickColor.new("Really red")` عند `Touched`');
        if (!outOk) missing.push('طباعة `"Client touched part"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت أول تحدٍّ في مسار المحترفين بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
