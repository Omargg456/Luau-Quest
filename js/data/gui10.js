'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-10'] = {
  id: 'gui-10',
  number: 10,
  title: 'VideoFrame — تشغيل الفيديوهات والتحكم بها (Play / Pause / Ended)',
  videoUrl: 'https://www.youtube.com/watch?v=xoTov10jzMc',
  summary: 'في الحلقة العاشرة من مسار الواجهات نتعلّم كيفية إضافة وتشغيل **الفيديوهات (`VideoFrame`)** داخل ألعاب روبلوكس! نغطّي جلب الفيديوهات من **`Toolbox`** وإدراجها داخل **`SurfaceGui`**، التحقق من التحميل عبر **`IsLoaded`**، التحكم بالتشغيل (`:Play()`, `:Pause()`, `TimePosition`, `Looped`)، الفرق بين **الصوت 2D (العام) و 3D (المكاني)**، حد تشغيل فيديوهين فقط في نفس الوقت، وبناء **زر تفاعلي يشغّل فيديو عدّ تنازلي ويعيده للبداية عبر `.Ended:Wait()`**!',
  sections: [
    {
      heading: '1. إضافة `VideoFrame` من `Toolbox` وتشغيلها بالكود (00:00 – 05:45)',
      body: `يتيح عنصر **\`VideoFrame\`** تشغيل مقاطع فيديو مصحوبة بالصوت داخل لعبتك (سواء على شاشة تلفاز في العالم ثلاثي الأبعاد عبر \`SurfaceGui\` أو على شاشة اللاعب عبر \`ScreenGui\`):
- افتح نافذة **\`Toolbox\`** ← اختر قسم **\`Videos\`** لتصفّح مكتبة الفيديوهات المتاحة.
- أنشئ \`Part\` في \`Workspace\` وأضف بداخله \`SurfaceGui\`، ثم أضف \`VideoFrame\` بداخله (وتقبل خاصية \`Video\` رابط \`"rbxassetid://ID"\`).
- **التشغيل بالكود:** لا يعمل الفيديو تلقائياً في وضع التعديل؛ بل نضيف \`Script\` ونستدعي **\`videoFrame:Play()\`**، وإذا أردت تكراره باستمرار فعّل خاصية **\`Looped = true\`**.`,
      code: `local videoFrame = script.Parent
videoFrame.Looped = true
videoFrame:Play()`,
      gameUse: `تُستخدم \`VideoFrame\` لشاشات التلفاز والسينما داخل اللعبة، الإعلانات المتحركة في المدن، وشاشات العدّ التنازلي قبل انطلاق المباريات.`
    },
    {
      heading: '2. التحكم بالتشغيل: `IsLoaded`, `:Pause()`, و `TimePosition` (05:46 – 08:55)',
      body: `أحياناً يبدأ السكريبت قبل أن يكتمل تحميل ملف الفيديو من سيرفرات روبلوكس، لذلك نستخدم نمط انتظار آمن مع دوال التحكم:
- **الانتظار حتى التحميل (\`IsLoaded\`):** نكتب \`while not videoFrame.IsLoaded do task.wait() end\` قبل استدعاء \`:Play()\` لتجنّب الأخطاء.
- **الإيقاف المؤقت (\`:Pause()\`):** يجمّد الفيديو عند اللقطة الحالية (Freeze Frame) حتى تستدعي \`:Play()\` مجدداً.
- **تغيير موضع الزمن (\`TimePosition\`):** خاصية قابلة للتعديل تحدّد الثانية التي يبدأ منها التشغيل (مثلاً \`videoFrame.TimePosition = 1\` للقفز للثانية الأولى، أو \`0\` للعودة للبداية).`,
      code: `local videoFrame = script.Parent

-- الانتظار بأمان حتى يكتمل تحميل الفيديو:
while not videoFrame.IsLoaded do
  task.wait()
end

videoFrame:Play()
task.wait(8)
videoFrame:Pause()        -- تجميد الفيديو مؤقتاً
task.wait(2)
videoFrame.TimePosition = 1 -- القفز إلى الثانية 1
videoFrame:Play()         -- استئناف التشغيل`,
      techTip: `لاحظ أنه لا توجد دالة \`:Stop()\` في \`VideoFrame\`! لإيقاف الفيديو وإعادته للبداية نستخدم سطرين معاً: \`videoFrame:Pause()\` ثم \`videoFrame.TimePosition = 0\`.`
    },
    {
      heading: '3. الصوت 2D مقابل 3D + القيود المهمة (`Limitations`) (08:56 – 13:28)',
      body: `معلومتان عمليتان مهمتان جداً عند استخدام الفيديوهات:
- **الصوت ثلاثي الأبعاد (\`3D Sound\`) مقابل ثنائي الأبعاد (\`2D / Global Sound\`):**
  - عندما يكون \`VideoFrame\` داخل \`SurfaceGui\` على \`Part\` في \`Workspace\`، يصبح صوته **مكانياً (3D)** — يعلو كلما اقتربت من الشاشة ويخفت كلما ابتعدت!
  - أما إذا وُضع في \`Workspace\` مباشرة (أو \`ScreenGui\`) فيُسمع صوته **بشكل عام (2D)** بنفس المستوى في كل مكان.
- **قيد مهم في روبلوكس (\`Limitation\`):** ==يُسمح بتشغيل فيديوهين (\`2\`) فقط في نفس اللحظة==! إذا حاولت تشغيل فيديو ثالث سيظهر تحذير ولن يعمل حتى تُوقف (\`:Pause()\`) أحد الفيديوهين الآخرين.`,
      warningTip: `احذر! تشغيل أكثر من **فيديوهين (2)** في نفس الوقت في لعبتك سيمنع الفيديو الثالث من العمل. احرص دائماً على إيقاف الفيديوهات البعيدة بـ \`:Pause()\`.`
    },
    {
      heading: '4. مثال تفاعلي: زر يشغّل فيديو ويعيده للبداية عبر `.Ended:Wait()` (13:29 – 20:16)',
      body: `في نهاية الحلقة نبني زراً أحمر على الأرض (\`Part.Touched\`) يشغّل فيديو عدّ تنازلي مرة واحدة (بـ \`Debounce\`)، ثم ينتظر انتهاء الفيديو تماماً ويعيده للبداية ليكون جاهزاً للاستخدام مجدداً:
- نربط \`button.Touched:Connect(function(hit) ... end)\` ونتحقق من \`Humanoid\` و \`not touched\`.
- نشغّل الفيديو بـ \`videoFrame:Play()\`.
- ننتظر انتهاءه بـ **\`videoFrame.Ended:Wait()\`** (تُوقف الدالة حتى يصل الفيديو لنهايته!).
- بعد انتهائه: ننفّذ \`videoFrame:Pause()\` ثم \`videoFrame.TimePosition = 0\` ثم \`touched = false\`.`,
      code: `local touched = false

button.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChild("Humanoid")
  if humanoid and not touched then
    touched = true
    videoFrame:Play()
    videoFrame.Ended:Wait() -- انتظار انتهاء الفيديو بالكامل
    videoFrame:Pause()
    videoFrame.TimePosition = 0
    touched = false
  end
end)`,
      gameUse: `نمط \`:Wait()\` على الأحداث (مثل \`videoFrame.Ended:Wait()\` أو \`tween.Completed:Wait()\`) أنظف بكثير من كتابة دوال متداخلة عندما تريد انتظار انتهاء حركة أو فيديو قبل إكمال السطر التالي.`
    }
  ],
  unlocks: [
    {
      id: 'tool-videoframe',
      name: 'VideoFrame (:Play() / :Pause() / Looped)',
      category: 'Studio UI',
      desc: 'عنصر واجهة لتشغيل مقاطع الفيديو بالصوت داخل `SurfaceGui` أو `ScreenGui` باستخدام `:Play()` و `:Pause()`.',
      example: 'videoFrame.Looped = true\nvideoFrame:Play()'
    },
    {
      id: 'tool-video-playback',
      name: 'IsLoaded & TimePosition',
      category: 'Properties',
      desc: '`IsLoaded` للتحقق من اكتمال تحميل الفيديو قبل تشغيله، و `TimePosition` للقفز لأي ثانية (أو `0` لإعادته للبداية).',
      example: 'while not vf.IsLoaded do task.wait() end\nvf.TimePosition = 0'
    },
    {
      id: 'tool-video-ended-wait',
      name: 'VideoFrame.Ended:Wait()',
      category: 'Events',
      desc: 'انتظار انتهاء تشغيل الفيديو بالكامل قبل إيقافه وإعادة `TimePosition = 0` وإعادة فتح الـ `Debounce`.',
      example: 'vf:Play()\nvf.Ended:Wait()\nvf:Pause()\nvf.TimePosition = 0'
    },
    {
      id: 'tool-video-limit',
      name: '2 Simultaneous Videos Limit',
      category: 'Patterns',
      desc: 'قيد في محرك روبلوكس يسمح بتشغيل فيديوهين (2) فقط في نفس اللحظة؛ يجب إيقاف أحدهما قبل تشغيل الثالث.',
      example: '-- أوقف الفيديوهات غير المرئية بـ :Pause() لتجنب تجاوز الحد (2)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كم عدد مقاطع الـ `VideoFrame` التي يسمح محرك روبلوكس بتشغيلها **في نفس اللحظة**؟',
      options: [
        'فيديو واحد فقط',
        'فيديوهان (`2`) كحد أقصى في نفس اللحظة',
        '10 فيديوهات',
        'عدد لا نهائي'
      ],
      correctIndex: 1,
      explanation: 'صحيح! يسمح روبلوكس بتشغيل فيديوهين (`2`) فقط في نفس الوقت؛ الفيديو الثالث لن يعمل حتى تُوقف أحدهما.',
      wrongHint: 'تذكّر التحذير الذي ظهر في الفيديو عندما كرّر الشارح شاشة الفيديو 3 مرات!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'بما أنه لا توجد دالة `:Stop()` في `VideoFrame`، كيف نُوقف الفيديو ونعيده إلى البداية بعد انتهائه؟',
      options: [
        'نستدعي `videoFrame:Pause()` ثم نضبط `videoFrame.TimePosition = 0`',
        'نحذف الـ `VideoFrame` بـ `:Destroy()`',
        'نضبط `videoFrame.Looped = true`',
        'نضبط `videoFrame.Volume = 0`'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! نستدعي `:Pause()` لإيقاف التشغيل ثم نضبط `TimePosition = 0` للعودة إلى الثانية صفر.',
      wrongHint: 'تذكّر السطرين اللذين كتبهما الشارح بعد `videoFrame.Ended:Wait()` في نهاية الفيديو.'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا نكتب `while not videoFrame.IsLoaded do task.wait() end` قبل استدعاء `videoFrame:Play()` عند بداية اللعبة؟',
      options: [
        'لجعل الصوت 3D بدلاً من 2D',
        'للانتظار بأمان حتى يكتمل تحميل الفيديو من سيرفرات روبلوكس وتجنّب حدوث خطأ',
        'لتفعيل خاصية `Looped` تلقائياً',
        'لإعادة `TimePosition` إلى `0`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! فحص `IsLoaded` يضمن أن الفيديو جاهز تماماً قبل استدعاء `:Play()`.',
      wrongHint: 'انظر لاسم الخاصية: `IsLoaded` (هل اكتمل التحميل؟).'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ودوال VideoFrame',
      prompt: 'طابق كل أداة من الفيديو العاشر بوظيفتها الصحيحة:',
      items: [
        { label: 'VideoFrame داخل SurfaceGui على Part', answer: 'صوت ثلاثي الأبعاد (3D) يعلو بالاقتراب ويخفت بالابتعاد' },
        { label: 'videoFrame.Looped = true', answer: 'تكرار تشغيل الفيديو تلقائياً عند نهايته' },
        { label: 'videoFrame.TimePosition = 1', answer: 'القفز إلى الثانية الأولى من الفيديو' },
        { label: 'videoFrame.Ended:Wait()', answer: 'إيقاف الدالة مؤقتاً حتى ينتهي الفيديو بالكامل' }
      ],
      choices: [
        'صوت ثلاثي الأبعاد (3D) يعلو بالاقتراب ويخفت بالابتعاد',
        'تكرار تشغيل الفيديو تلقائياً عند نهايته',
        'القفز إلى الثانية الأولى من الفيديو',
        'إيقاف الدالة مؤقتاً حتى ينتهي الفيديو بالكامل'
      ],
      explanation: 'رائع! أتقنت جميع خصائص ودوال `VideoFrame` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (VideoFrame)',
      prompt: `طبّق ما تعلمته في الفيديو العاشر:
- أنشئ \`VideoFrame\` باسم \`"IntroVideo"\` داخل \`game.StarterGui\` واضبط \`Video = "rbxassetid://5608297917"\` و \`Looped = false\`.
- شغّله بـ \`:Play()\`، ثم أوقفه بـ \`:Pause()\`، ثم أعده للبداية بـ \`TimePosition = 0\`.
- اطبع \`vf.Playing\` و \`vf.TimePosition\` في \`Output\`.`,
      starterCode: `-- أنشئ VideoFrame باسم IntroVideo وجرّب :Play() ثم :Pause() و TimePosition = 0\n`,
      hint: 'local vf = Instance.new("VideoFrame") vf.Name = "IntroVideo" vf.Video = "rbxassetid://5608297917" vf.Parent = game.StarterGui vf:Play() vf:Pause() vf.TimePosition = 0 print(vf.Playing, vf.TimePosition)',
      validate: (res, code) => {
        const vf = res.services.StarterGui.FindFirstChild('IntroVideo');
        const usedMethods = /:Play\s*\(/.test(code) && /:Pause\s*\(/.test(code);
        const propsOk = Boolean(vf && vf.ClassName === 'VideoFrame' && vf.Video === 'rbxassetid://5608297917' && vf.Playing === false && vf.TimePosition === 0);
        const missing = [];
        if (!propsOk) missing.push('إنشاء `IntroVideo` بـ `Video = "rbxassetid://5608297917"` و `Playing == false` و `TimePosition == 0`');
        if (!usedMethods) missing.push('استخدام `:Play()` و `:Pause()`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أنشأت وتحكمت في `VideoFrame` بالكامل بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
