'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['lesson-13'] = {
  id: 'lesson-13',
  number: 13,
  title: 'Events — الأحداث (PlayerAdded / Touched / Debounce)',
  videoUrl: 'https://www.youtube.com/watch?v=Wp3WhFo-km4',
  summary: 'في هذه الحلقة ندخل عالم التفاعل الحقيقي في روبلوكس عبر **الأحداث (`Events`)**: كيف ينفذ الكود تلقائياً عند وقوع حدث معيّن باستخدام `:Connect()`؟ نطبّق أشهر حدثين في روبلوكس: **`Players.PlayerAdded`** (دخول لاعب جديد) و **`Part.Touched`** (لمس قطعة في العالم)، ونحل مشكلة التكرار السريع للّمس باستخدام تقنية **الـ `Debounce` (التهدئة / Cooldown)**.',
  sections: [
    {
      heading: '1. ما هي الأحداث (`Events`)؟ وحدث `Players.PlayerAdded` (00:00 – 04:20)',
      body: `تخيّل أنك تفتح باب بيتك فتفاجئك عائلتك بحفلة عيد ميلاد — فتح الباب هو **الحدث (\`Event\`)** الذي أطلق ردة الفعل!
في \`Roblox Studio\` تعمل الأحداث بنفس المبدأ تماماً (وتُميّزها في القائمة بأيقونة **البرق ⚡**).
أول حدث أساسي نتعلمه موجود داخل مجلد \`Players\` (وليس \`Workspace\`!) وهو **\`PlayerAdded\`** الذي يعمل كلما دخل لاعب جديد للسيرفر:
- نكتب \`game.Players.PlayerAdded\` ثم **نقطتين رأسيتين \`:\`** ثم \`Connect()\`.
- داخل القوسين نكتب دالة مجهولة \`function(player) ... end\` تستقبل **باراميتر \`player\`** الذي يمرره روبلوكس تلقائياً ويمثّل اللاعب الذي دخل للتو.`,
      code: `-- الطريقة الأولى: ربط دالة مباشرة (Anonymous Function) داخل Connect
game.Players.PlayerAdded:Connect(function(player)
  print("A new player has joined the game!")
  print(player) -- يطبع اسم اللاعب في Output
end)`,
      techTip: `نستخدم **النقطتين الرأسيتين \`:\`** في \`:Connect()\` لأنها دالة تابعة للكائن (Method) — وستلاحظ هذا النمط في جميع أحداث روبلوكس.`,
      gameUse: `حدث \`PlayerAdded\` هو نقطة البداية لكل لعبة: تحميل بيانات اللاعب، إنشاء لوحة النقاط (\`leaderstats\`)، وإرسال رسالة ترحيب.`
    },
    {
      heading: '2. الطريقة الثانية لربط الأحداث: تمرير اسم دالة مُعرَّفة مسبقاً (04:21 – 05:56)',
      body: `بدل كتابة \`function(player) ... end\` داخل قوسي \`:Connect()\`، يمكنك كتابة دالة محلية عادية أولاً ثم تمرير **اسمها فقط** إلى \`:Connect()\`:
- عرّف الدالة: \`local function onPlayerAdded(player) ... end\`.
- اربطها بالحدث: \`game.Players.PlayerAdded:Connect(onPlayerAdded)\`.
- **انتبه:** عند تمرير اسم الدالة داخل \`:Connect()\` ==لا تضع قوسين \`()\` بعد اسم الدالة== — لأنك تسلّمها للحدث ليشغّلها لاحقاً عند دخول لاعب، وليس لتشغيلها فوراً!`,
      code: `-- الطريقة الثانية: تعريف دالة منفصلة ثم تمرير اسمها لـ Connect
local function playerAdded(player)
  print("A new player has joined!")
  print(player)
end

-- لاحظ: بدون قوسين () بعد playerAdded!
game.Players.PlayerAdded:Connect(playerAdded)`,
      warningTip: `خطأ شائع جداً: كتابة \`:Connect(playerAdded())\` بقوسين — هذا يشغّل الدالة فوراً قبل دخول أي لاعب ويسبب خطأ! اكتب اسم الدالة فقط: \`:Connect(playerAdded)\`.`,
      gameUse: `الطريقة الثانية تجعل سكريبتك أنظف بكثير عندما تكون الدالة طويلة أو عندما تريد ربط نفس الدالة بأكثر من حدث.`
    },
    {
      heading: '3. حدث اللمس `Part.Touched` وخاصية `Anchored` (05:57 – 09:05)',
      body: `الحدث الثاني الأشهر في روبلوكس هو **\`Touched\`**، وهو موجود في كل قطعة \`Part\` داخل \`Workspace\` ويعمل كلما لمستها قطعة أخرى (أو لمسها جسم اللاعب، لأن شخصية اللاعب تتكوّن من عدة قطع!).
- نضيف \`Part\` جديداً في \`Workspace\` ونسمّيه \`TouchPart\`.
- نفعّل خاصية **\`Anchored = true\`** في \`Properties\` حتى **تثبت القطعة في مكانها بالهواء ولا تسقط بالجاذبية**.
- نربط الحدث \`touchPart.Touched:Connect(function(otherPart) ... end)\` حيث يمثّل \`otherPart\` الجزء الذي لمس القطعة، ويمكننا طباعة اسمه عبر \`otherPart.Name\`.`,
      code: `local touchPart = game.Workspace.Part

touchPart.Touched:Connect(function(otherPart)
  print("Touched by:", otherPart.Name)
end)`,
      gameUse: `حدث \`Touched\` يصنع كل التفاعلات المكانية في روبلوكس: قطع الليزر القاتلة في ألعاب الأوبي، جمع العملات، نقاط الحفظ (Checkpoints)، وأبواب الانتقال (Teleporters).`
    },
    {
      heading: '4. حل مشكلة التكرار السريع باستخدام `Debounce` (التهدئة / Cooldown) (09:06 – 11:28)',
      body: `عندما تلمس شخصيتك قطعة \`TouchPart\`، ستلاحظ أن \`Output\` يمتلئ بعشرات الرسائل في ثانية واحدة (\`RightUpperArm\`, \`Head\`, \`UpperTorso\`...) لأن جسم اللاعب يتكوّن من عدة أجزاء تلمس القطعة معاً!
لجعل الحدث يعمل **مرة واحدة فقط** ثم ينتظر فترة تهدئة (Cooldown) قبل السماح بلمسه مجدداً، نستخدم تقنية **\`Debounce\`**:
- نعرّف متغيراً منطقياً قبل الحدث: \`local partIsTouched = false\`.
- داخل الحدث نفحص: \`if partIsTouched == false then\`.
- نغيّره فوراً إلى \`true\` (لقفل الحدث مؤقتاً)، ننفّذ الكود، ننتظر بـ \`task.wait(2)\`، ثم نعيده إلى \`false\`.`,
      code: `local touchPart = game.Workspace.Part
local partIsTouched = false -- متغير الـ Debounce

touchPart.Touched:Connect(function(otherPart)
  if partIsTouched == false then
    partIsTouched = true -- إغلاق مؤقت لمنع التكرار
    print("Touched by:", otherPart.Name)
    task.wait(2) -- مدة التهدئة (ثانيتان)
    partIsTouched = false -- إعادة الفتح
  end
end)`,
      techTip: `يمكنك اختصار \`if partIsTouched == false then\` إلى \`if not partIsTouched then\` باستخدام عامل \`not\` من الدرس #10!`,
      gameUse: `تقنية \`Debounce\` ضرورية في كل لعبة روبلوكس: بدونها لو لمس لاعب عملة واحدة سيأخذها 15 مرة في لحظة واحدة!`
    },
    {
      heading: '5. تحدي نهاية الفيديو (`Learning Objective`) (11:29 – 12:07)',
      body: `في نهاية الحلقة يطلب منك الشارح تطبيق ما تعلمته مع \`Touched\` أو \`PlayerAdded\`:
- اربط حدث \`Touched\` بقطعة \`Part\`، استخدم \`Debounce\` لتجنب التكرار، وغيّر لون القطعة (\`BrickColor\`) عند لمسها ثم أعده بعد فترة انتظار بـ \`task.wait()\`.
- *(جرّب تطبيق حدث \`Touched\` مع \`Debounce\` في سؤال الكود الحر في الكويز بالأسفل!)*`,
      code: `local part = game.Workspace.Part
local debounce = false

part.Touched:Connect(function(hit)
  if not debounce then
    debounce = true
    part.BrickColor = BrickColor.new("Really red")
    task.wait(1)
    part.BrickColor = BrickColor.new("Medium stone grey")
    debounce = false
  end
end)`,
      gameUse: `بإتقانك للأحداث و \`Debounce\` اليوم، انتقلت من كتابة سكريبتات تعمل مرة واحدة عند التشغيل إلى بناء **عالم تفاعلي حي** يستجيب لكل حركة يقوم بها اللاعب!`
    }
  ],
  unlocks: [
    {
      id: 'tool-event-connect',
      name: 'Event:Connect(fn)',
      category: 'Events',
      desc: 'ربط حدث من أحداث روبلوكس بدالة لتعمل تلقائياً في كل مرة يقع فيها الحدث.',
      example: 'game.Players.PlayerAdded:Connect(function(player)\n  print(player.Name)\nend)'
    },
    {
      id: 'tool-player-added',
      name: 'Players.PlayerAdded',
      category: 'Events',
      desc: 'حدث داخل `game.Players` يعمل فور دخول أي لاعب جديد إلى السيرفر ويمرر كائن `player`.',
      example: 'game.Players.PlayerAdded:Connect(onPlayerJoined)'
    },
    {
      id: 'tool-part-touched',
      name: 'Part.Touched',
      category: 'Events',
      desc: 'حدث في أي `Part` يعمل عندما تلمسه قطعة أخرى ويمرر `otherPart` كباراميتر.',
      example: 'part.Touched:Connect(function(otherPart)\n  print(otherPart.Name)\nend)'
    },
    {
      id: 'tool-debounce',
      name: 'Debounce (Cooldown Pattern)',
      category: 'Patterns',
      desc: 'نمط برمجي يستخدم متغير `Boolean` و `task.wait()` لمنع تكرار تنفيذ الحدث عشرات المرات في نفس اللحظة.',
      example: 'local db = false\nif not db then db = true task.wait(2) db = false end'
    },
    {
      id: 'tool-prop-anchored',
      name: 'Part.Anchored',
      category: 'Properties',
      desc: 'خاصية منطقية (`Boolean`) تثبّت القطعة في مكانها وتمنع تأثرها بالجاذبية.',
      example: 'game.Workspace.Part.Anchored = true'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الطريقة الصحيحة لربط دالة مُعرَّفة مسبقاً اسمها `onJoin` بحدث `PlayerAdded`؟',
      options: [
        '`game.Players.PlayerAdded.Connect(onJoin())`',
        '`game.Players.PlayerAdded:Connect(onJoin)` (بنقطتين رأسيتين `:` وبدون قوسين بعد `onJoin`)',
        '`game.Players.PlayerAdded:Connect(onJoin())`',
        '`game.Workspace.PlayerAdded:Connect(onJoin)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! نستخدم `game.Players` مع النقطتين `:Connect(...)` ونمرر اسم الدالة `onJoin` بدون قوسين `()`.',
      wrongHint: 'تذكّر: `:Connect` تحتاج نقطتين رأسيتين، وتمرير اسم الدالة يكون بدون `()`.'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا نستخدم تقنية `Debounce` مع حدث `Part.Touched`؟',
      options: [
        'لتثبيت القطعة في الهواء ومنع سقوطها بالجاذبية',
        'لمنع تشغيل الحدث عشرات المرات في نفس اللحظة وإضافة فترة تهدئة (Cooldown)',
        'لتغيير لون القطعة تلقائياً إلى الأحمر',
        'لحذف اللاعب من السيرفر'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! لأن شخصية اللاعب تتكون من عدة أجزاء تلمس القطعة معاً، فـ `Debounce` يضبطها لتعمل مرة واحدة ثم تنتظر فترة تهدئة.',
      wrongHint: 'تذكّر ما ظهر في `Output` قبل إضافة `partIsTouched`: طُبعت عدة أجزاء من الجسم دفعة واحدة!'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد ربط دالة \`onJoin\` بحدث \`game.Players.PlayerAdded\` لكنه وضع قوسين \`()\` بعد \`onJoin\` بالخطأ!
صلّح السطر الأخير ليرتبط الحدث بشكل صحيح:`,
      starterCode: `local function onJoin(player)
  print("Welcome!")
end

game.Players.PlayerAdded:Connect(onJoin())`,
      hint: 'احذف القوسين `()` من داخل `:Connect(onJoin)` ليصبح `:Connect(onJoin)`.',
      validate: (res, code) => {
        const cleanConnect = /PlayerAdded\s*:\s*Connect\s*\(\s*onJoin\s*\)/.test(code);
        if (cleanConnect) {
          return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! مرّرت مرجع الدالة `onJoin` بدون قوسين بشكل صحيح 100%.' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من كتابة `game.Players.PlayerAdded:Connect(onJoin)` بدون `()` بعد `onJoin`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق المفاهيم والأحداث',
      prompt: 'طابق كل عنصر من الفيديو الثالث عشر بدوره الصحيح:',
      items: [
        { label: 'game.Players.PlayerAdded', answer: 'حدث يعمل عند دخول لاعب جديد للسيرفر' },
        { label: 'part.Touched', answer: 'حدث يعمل عند ملامسة جسم آخر للقطعة' },
        { label: 'part.Anchored = true', answer: 'تثبيت القطعة في مكانها ضد الجاذبية' },
        { label: 'Debounce (Boolean + task.wait)', answer: 'إضافة فترة تهدئة ومنع تكرار تشغيل الحدث' }
      ],
      choices: [
        'حدث يعمل عند دخول لاعب جديد للسيرفر',
        'حدث يعمل عند ملامسة جسم آخر للقطعة',
        'تثبيت القطعة في مكانها ضد الجاذبية',
        'إضافة فترة تهدئة ومنع تكرار تشغيل الحدث'
      ],
      explanation: 'رائع! أصبحت تتقن الأحداث و `Debounce` و `Anchored`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Learning Objective)',
      prompt: `اكتب كوداً يربط حدث \`game.Workspace.Part.Touched\` مع \`Debounce\`:
- عرّف متغير \`local debounce = false\`.
- اربط \`game.Workspace.Part.Touched:Connect(function(otherPart) ... end)\`.
- بداخلها افحص \`debounce\`، اقلبه إلى \`true\`، اطبع \`otherPart.Name\`، ثم أعده إلى \`false\`.`,
      starterCode: `local part = game.Workspace.Part
local debounce = false

-- اربط حدث part.Touched مع Debounce هنا
`,
      hint: 'part.Touched:Connect(function(otherPart) if not debounce then debounce = true print(otherPart.Name) debounce = false end end)',
      validate: (res, code) => {
        const hasTouched = /\.Touched\s*:\s*Connect\s*\(/.test(code);
        const hasDbCheck = /\bif\b/.test(code) && /debounce/.test(code);
        const hasToggle = /debounce\s*=\s*true/.test(code) && /debounce\s*=\s*false/.test(code);
        const missing = [];
        if (!hasTouched) missing.push('ربط حدث `.Touched:Connect(...)`');
        if (!hasDbCheck) missing.push('فحص `debounce` بـ `if`');
        if (!hasToggle) missing.push('تغيير `debounce` إلى `true` ثم إعادته إلى `false`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت حدث `Touched` محمي بـ `Debounce` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
