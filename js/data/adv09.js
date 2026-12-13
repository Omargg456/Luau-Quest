'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-09'] = {
  id: 'adv-09',
  number: 9,
  title: 'Sounds & Sound Groups — الصوتيات والمجموعات الصوتية (Play / Pause / SoundService)',
  videoUrl: 'https://www.youtube.com/watch?v=iZlh13mUwtU',
  summary: 'في الحلقة التاسعة من مسار المحترفين نتعلّم تصميم وبرمجة **الصوتيات (`Sounds`) والمجموعات الصوتية (`SoundGroups`)** لرفع جودة وتجربة لعبتك! نغطّي خصائص `Sound` (`SoundId`, `Looped`, `PlaybackSpeed`, `TimePosition`, `Volume`)، الدوال الأربع (**`:Play()`, `:Pause()`, `:Resume()`, `:Stop()`**)، الفرق بين **الأصوات العامة (`Global`)** و **المحلية (`Local` في `StarterGui`)** و **المكانية (`Proximity 3D` داخل `Part`)**، وتنظيم الموسيقى في **`SoundService`** عبر **`SoundGroup`** حيث يعمل `SoundGroup.Volume` كـ **مضاعِف (`Multiplier`)** وليس كقيمة ثابتة، مع لمحة عن المؤثرات الصوتية مثل `ChorusSoundEffect` و `ReverbSoundEffect`!',
  sections: [
    {
      heading: '1. خصائص `Sound` ودوال التشغيل الأربع (`Play / Pause / Resume / Stop`) (00:00 – 07:58)',
      body: `لإضافة صوت في روبلوكس نستخدم كائن **\`Sound\`** (ويمكن جلب معرّفات الصوت من مكتبة \`Toolbox > Audio\`):
- **أهم خصائص \`Sound\`:**
  - **\`SoundId\`:** الرابط الفريد للصوت بصيغة \`"rbxassetid://123456789"\`.
  - **\`Looped\`:** عند تفعيلها (\`true\`) يعيد الصوت تشغيل نفسه تلقائياً عند نهايته.
  - **\`PlaybackSpeed\`:** سرعة تشغيل الصوت (الافتراضي \`1\`، و \`2\` يضاعف السرعة).
  - **\`TimePosition\`:** الثانية التي يبدأ منها الصوت.
  - **\`Volume\`:** مستوى الصوت (الافتراضي \`0.5\` ويصل حتى \`10\`).
- **دوال التحكم الأربع:**
  - **\`:Play()\`:** يبدأ تشغيل الصوت.
  - **\`:Pause()\`:** يوقف الصوت مؤقتاً عند نفس اللحظة.
  - **\`:Resume()\`:** يكمل التشغيل من حيث توقف \`Pause()\`.
  - **\`:Stop()\`:** يوقف الصوت تماماً ويُعيد \`TimePosition\` إلى البداية (\`0\`).`,
      code: `local music = script.Parent.TestMusic

music:Play()
task.wait(3)
music:Pause()  -- إيقاف مؤقت
task.wait(2)
music:Resume() -- إكمال من نفس اللحظة
task.wait(5)
music:Stop()   -- إيقاف كامل والعودة للبداية`,
      gameUse: `استخدم \`:Pause()\` و \`:Resume()\` عند فتح قائمة الإيقاف المؤقت (\`Pause Menu\`)، واستخدم \`:Stop()\` عند انتهاء الجولة!`
    },
    {
      heading: '2. الأصوات العامة (`Global`) مقابل المحلية (`Local`) مقابل المكانية (`Proximity 3D`) (07:59 – 13:13)',
      body: `مكان وضع كائن \`Sound\` يحدد تماماً **من يسمعه وكيف يسمعه**:
- **صوت عام (\`Global Sound\`):** يُوضع في \`Workspace\` أو \`SoundService\` ويُشغَّل من \`Server Script\`؛ فيسمعه **جميع اللاعبين** في نفس اللحظة وبنفس الصوت.
- **صوت محلي (\`Local Sound\`):** يُوضع داخل \`StarterGui\` (أو \`StarterPlayer\`) ويُشغَّل من \`LocalScript\`؛ فيسمعه **لاعب واحد فقط** (مثلاً صوت النقر على أزرار المتجر أو موسيقى خاصة بكل لاعب).
- **صوت مكاني ثلاثي الأبعاد (\`Proximity / 3D Sound\`):** يُوضع **داخل قطعة \`Part\` في \`Workspace\`**؛ ==كلما اقترب اللاعب من القطعة علا الصوت، وكلما ابتعد خفت تدريجياً حتى يختفي==!`,
      code: `-- صوت مكاني 3D داخل Part في Workspace:
local bubbles = script.Parent.Bubbles
bubbles.Volume = 2
bubbles.Looped = true
bubbles:Play()`,
      techTip: `إذا أردت صوت نار أو شلال أو راديو داخل غرفة، ضع الـ \`Sound\` داخل الـ \`Part\` مباشرة ليصبح ثلاثي الأبعاد تلقائياً!`
    },
    {
      heading: '3. `SoundService` و `SoundGroup` (سر الـ `Volume Multiplier`) والمؤثرات الصوتية (13:14 – 23:44)',
      body: `لتنظيم عدة أصوات (مثل قائمة موسيقى أو مؤثرات) والتحكم بها دفعة واحدة (مثلاً زر كتم الموسيقى في الإعدادات)، نضع **\`SoundGroup\`** داخل **\`SoundService\`**:
- **تشغيل صوت عشوائي من المجموعة:** نجلب الأبناء بـ \`local tracks = musicGroup:GetChildren()\` ثم نختار \`tracks[math.random(1, #tracks)]:Play()\`.
- **انتبه لسر \`SoundGroup.Volume\`:** هذه الخاصية **ليست قيمة ثابتة** تُفرض على الأصوات، بل هي **مضاعِف (\`Multiplier\`)** يُضرب في \`Volume\` كل صوت داخل المجموعة!
  - مثال: لو كان \`Sound.Volume = 2\` و \`SoundGroup.Volume = 0.5\`، يصبح الصوت الفعلي \`2 × 0.5 = 1\`. ولو جعلت \`SoundGroup.Volume = 0\`، تُكتم جميع أصوات المجموعة فوراً!
- **المؤثرات الصوتية (\`Sound Effects\`):** يمكنك إضافة مؤثرات مثل \`ChorusSoundEffect\` أو \`ReverbSoundEffect\` أو \`EchoSoundEffect\` داخل \`SoundGroup\` فتُطبَّق تلقائياً على كل الأصوات بداخلها!`,
      code: `local SoundService = game:GetService("SoundService")
local musicGroup = SoundService:WaitForChild("Music")

-- تشغيل أغنية عشوائية من المجموعة:
local tracks = musicGroup:GetChildren()
local randomSound = tracks[math.random(1, #tracks)]
randomSound:Play()

-- كتم جميع أصوات المجموعة بسطر واحد (Multiplier = 0):
musicGroup.Volume = 0`,
      gameUse: `استخدم \`SoundGroup\` منفصل للموسيقى (\`Music\`) وآخر للمؤثرات (\`SFX\`) حتى يتمكن اللاعب من التحكم بصوت كل فئة من قائمة الإعدادات بسهولة!`
    }
  ],
  unlocks: [
    {
      id: 'tool-sound-methods',
      name: 'Sound (:Play / :Pause / :Resume / :Stop)',
      category: 'Functions',
      desc: 'تشغيل الصوت والتحكم به مع خصائص `SoundId`, `Volume`, `Looped`, `PlaybackSpeed`, و `TimePosition`.',
      example: 'sound:Play()\nsound:Pause()\nsound:Resume()\nsound:Stop()'
    },
    {
      id: 'tool-sound-3d-types',
      name: 'Global vs Local vs Proximity (3D) Sounds',
      category: 'Patterns',
      desc: 'في `Workspace` = عام للجميع، في `StarterGui` + `LocalScript` = للاعب واحد، داخل `Part` = صوت مكاني 3D.',
      example: '-- داخل Part: يصبح الصوت 3D تلقائياً!'
    },
    {
      id: 'tool-soundgroup',
      name: 'SoundService & SoundGroup (Volume Multiplier)',
      category: 'Services',
      desc: 'تجميع الأصوات داخل `SoundGroup`؛ حيث يعمل `SoundGroup.Volume` كمضاعِف (`Multiplier`) لكل الأصوات بداخله.',
      example: 'local sg = game:GetService("SoundService"):WaitForChild("Music")\nsg.Volume = 0.5'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `sound:Pause()` و `sound:Stop()`؟',
      options: [
        '`:Pause()` يوقف الصوت عند نفس اللحظة لتكمله بـ `:Resume()`، أما `:Stop()` فيوقفه ويعيد `TimePosition` إلى البداية (`0`)',
        'كلاهما متطابقان تماماً',
        '`:Stop()` يحذف كائن الصوت نهائياً',
        '`:Pause()` يعمل على `SoundGroup` فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `:Pause()` يحفظ موضع التوقف لتكمل بـ `:Resume()`، بينما `:Stop()` يعيد الصوت للبداية.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 6:42 عند مقارنة `Pause` و `Stop`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أين تضع كائن `Sound` لكي يصبح **صوتاً مكانياً (Proximity 3D Sound)** يعلو كلما اقترب اللاعب منه ويخفت كلما ابتعد؟',
      options: [
        'داخل `StarterGui`',
        'داخل قطعة `Part` في `Workspace`',
        'داخل `ServerStorage`',
        'داخل `ReplicatedStorage`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! وضع الـ `Sound` داخل `Part` في `Workspace` يجعله صوتاً ثلاثي الأبعاد يتأثر بمسافة اللاعب عنه تلقائياً.',
      wrongHint: 'تذكّر مثال صوت الفقاعات (`Bubbles`) في الدقيقة 11:05!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لديك `Sound` بقيمة `Volume = 2` داخل `SoundGroup` بقيمة `Volume = 0.5`. ما هو مستوى الصوت الفعلي الذي سيسمعه اللاعب؟',
      options: [
        '`0.5` (لأن المجموعة تستبدل الصوت)',
        '`1` (لأن `SoundGroup.Volume` يعمل كمضاعِف: `2 × 0.5 = 1`)',
        '`2.5` (حاصل الجمع)',
        '`4`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `SoundGroup.Volume` يعمل كـ **مضاعِف (`Multiplier`)** وليس كقيمة ثابتة: `2 × 0.5 = 1`.',
      wrongHint: 'تذكّر القسم المهم في الدقيقة 18:48: "Sound Group Volume is a Multiplier"!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مفاهيم الصوتيات في روبلوكس',
      prompt: 'طابق كل مفهوم من الفيديو التاسع بدوره الصحيح:',
      items: [
        { label: 'Sound داخل StarterGui', answer: 'صوت محلي يُشغَّل عبر LocalScript للاعب واحد فقط' },
        { label: 'Sound داخل Part', answer: 'صوت مكاني 3D يعلو بالاقتراب ويخفت بالابتعاد' },
        { label: 'SoundGroup.Volume = 0', answer: 'كتم جميع الأصوات داخل المجموعة لأن المضاعِف أصبح صفراً' },
        { label: 'Looped = true', answer: 'إعادة تشغيل الصوت تلقائياً عند وصوله للنهاية' }
      ],
      choices: [
        'صوت محلي يُشغَّل عبر LocalScript للاعب واحد فقط',
        'صوت مكاني 3D يعلو بالاقتراب ويخفت بالابتعاد',
        'كتم جميع الأصوات داخل المجموعة لأن المضاعِف أصبح صفراً',
        'إعادة تشغيل الصوت تلقائياً عند وصوله للنهاية'
      ],
      explanation: 'رائع! أتقنت الصوتيات والمجموعات الصوتية بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (SoundService & SoundGroup)',
      prompt: `طبّق ما تعلمته في الفيديو التاسع:
- اجلب \`SoundService\` عبر \`game:GetService("SoundService")\`.
- أنشئ \`SoundGroup\` باسم \`"MusicGroup"\` داخل \`SoundService\` واضبط \`Volume = 0.5\`.
- أنشئ \`Sound\` باسم \`"Theme"\` داخل \`MusicGroup\` واضبط \`Looped = true\` و \`Volume = 2\` ثم شغّله بـ \`:Play()\`.`,
      starterCode: `local SoundService = game:GetService("SoundService")

-- أنشئ MusicGroup و Theme بداخله وشغّل الصوت
`,
      hint: 'local g = Instance.new("SoundGroup") g.Name = "MusicGroup" g.Volume = 0.5 g.Parent = SoundService ثم Sound باسم Theme بـ Looped = true و Volume = 2 ثم s:Play()',
      validate: (res) => {
        const g = res.services.SoundService.FindFirstChild('MusicGroup');
        const s = g && g.FindFirstChild('Theme');
        const gOk = Boolean(g && g.ClassName === 'SoundGroup' && g.Volume === 0.5);
        const sOk = Boolean(s && s.ClassName === 'Sound' && s.Looped === true && s.Volume === 2 && s.IsPlaying === true);
        const missing = [];
        if (!gOk) missing.push('إنشاء `SoundGroup` باسم `"MusicGroup"` في `SoundService` بـ `Volume = 0.5`');
        if (!sOk) missing.push('إنشاء `Sound` باسم `"Theme"` (`Looped = true`, `Volume = 2`) وتشغيله بـ `:Play()`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أنشأت وشغّلت `SoundGroup` و `Sound` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
