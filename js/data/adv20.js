'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-20'] = {
  id: 'adv-20',
  number: 20,
  title: 'Animations — تحريك الشخصيات والـ Rigs والـ Tracks (Animation Editor / Priority / Events)',
  videoUrl: 'https://www.youtube.com/watch?v=zSK7bOoxuig',
  summary: 'في الحلقة العشرين من مسار المحترفين نتعلّم نظام **التحريك (`Animations`)** في روبلوكس من البداية حتى البرمجة الاحترافية! نغطّي إضافة هيكل عظمي (**`Rig`** عبر `Avatar > Rig Builder`)، استخدام **محرر التحريك (`Animation Editor`)** وإطارات الحركة (`Keyframes`) ونشر الحركة للحصول على **`AnimationId`**، إنشاء كائن **`Animation`** وتحويله إلى **`AnimationTrack`** عبر **`LoadAnimation()`**، ضبط أولوية الحركة (**`AnimationPriority`** مثل `Action` لتجاوز `Idle`)، تغيير السرعة بـ **`:AdjustSpeed()`** (بعد `:Play()`!)، التقاط إطارات محددة بـ **`:GetMarkerReachedSignal()`**، وتجنّب أشهر خطأين (ملكية الحركة + توافق `R6` مقابل `R15`)!',
  sections: [
    {
      heading: '1. إنشاء الـ `Rig` و `Animation Editor` وتحميل `AnimationTrack` (00:00 – 15:03)',
      body: `لتحريك شخصية أو NPC في روبلوكس نحتاج أولاً إلى هيكل عظمي (**\`Rig\`**) من \`Avatar > Rig Builder\` (بنموذج \`R15\` أو \`R6\`):
- **إنشاء ونشر الحركة:** نفتح \`Animation Editor\`، نختار الـ \`Rig\`، نضبط إطارات الحركة (\`Keyframes\`) على الخط الزمني (\`Timeline\`)، ثم ننشرها (\`Publish to Roblox\`) لنحصل على معرّفها الفريد **\`AnimationId\`**.
- **البرمجة عبر \`AnimationTrack\`:** كائن \`Animation\` وحده لا يملك دوال تشغيل؛ لذلك نحمّله على \`Humanoid\` (أو \`Animator\`) عبر **\`humanoid:LoadAnimation(animation)\`** فيُرجع لنا **\`AnimationTrack\`** نتحكم به عبر **\`:Play()\`** و **\`:Stop()\`**!`,
      code: `-- داخل LocalScript في StarterCharacterScripts (وبداخله كائن Animation):
local animation = script:WaitForChild("TestAnimation1")
local character = script.Parent
local humanoid = character:WaitForChild("Humanoid")

local animTrack = humanoid:LoadAnimation(animation)
task.wait(2)
animTrack:Play()`,
      gameUse: `تُستخدم الـ \`AnimationTracks\` في ضربات السيوف، الرقصات (\`Emotes\`)، حركات القفز المخصصة، وتفاعلات الشخصيات غير القابلة للعب (\`NPCs\`)!`
    },
    {
      heading: '2. أولوية الحركة (`AnimationPriority`) + سر `:AdjustSpeed()` + أحداث الإطارات (15:04 – 25:44)',
      body: `ثلاث تفاصيل احترافية تصنع الفارق في جودة التحريك:
- **أولوية الحركة (\`AnimationPriority\`):** إذا كانت أولوية حركتك \`Core\` فستتداخل مع حركة الوقوف الافتراضية (\`Idle\`) وتظهر ناقصة! ==ارفع الأولوية إلى \`Action\`== من القائمة (\`Set Animation Priority > Action\`) لتتغلب على \`Idle\` و \`Movement\`.
- **تغيير السرعة بـ \`animTrack:AdjustSpeed(speed)\`:** الرقم \`1\` هو السرعة الطبيعية، \`2\` ضعف السرعة، و \`0.2\` بطيء جداً. **انتبه:** ==استدعِ \`:AdjustSpeed()\` دائماً **بعد** \`animTrack:Play()\`== لأن \`:Play()\` يعيد ضبط السرعة إلى \`1\`!
- **أحداث التحريك (\`Animation Events\`):** أضف علامة (\`Marker\`) على إطار معيّن في الـ \`Timeline\` (مثلاً \`"Halfway"\` أو \`"HitFrame"\`) مع معامل اختياري، ثم التقطها برمجياً بـ **\`animTrack:GetMarkerReachedSignal("Halfway"):Connect(function(param) ... end)\`** (أفضل من \`KeyframeReached\`!).`,
      code: `animTrack:Play()
animTrack:AdjustSpeed(0.5) -- بعد :Play() دائماً!

animTrack:GetMarkerReachedSignal("Halfway"):Connect(function(param)
  print("Reached halfway marker! Param:", param)
end)`,
      techTip: `في ألعاب القتال، ضع \`Marker\` باسم \`"Hit"\` في لحظة وصول السيف للخصم، واربط \`GetMarkerReachedSignal("Hit")\` لتنفيذ الضرر في اللحظة البصرية الدقيقة!`
    },
    {
      heading: '3. أشهر خطأين في التحريك (الملكية + توافق `R6` و `R15`) (25:45 – 31:04)',
      body: `إذا لم تعمل حركتك داخل اللعبة، فغالباً السبب أحد هذين الخطأين الشائعين:
1. **سياسة الملكية (\`Animation Ownership\`):** لا يمكنك تشغيل حركة رفعها شخص آخر مباشرة بـ \`AnimationId\`؛ يجب أن تكون الحركة مرفوعة تحت **نفس حسابك** (أو **نفس المجموعة \`Group\`** المالكة للعبة). وإذا أخذت حركة مجانية من \`Toolbox\` بداخلها \`AnimSaves > KeyframeSequence\`، افتحها في \`Animation Editor\` وأعد نشرها بحسابك!
2. **توافق نوع الشخصية (\`R6\` مقابل \`R15\`):** حركة صُمّمت لهيكل **\`R6\`** (6 أجزاء) **لن تعمل** على شخصية **\`R15\`** (15 جزءاً)، والعكس صحيح! تأكد دائماً من تطابق نوع الهيكل في إعدادات اللعبة.`,
      code: `-- تذكّر:
-- 1. مالك اللعبة = مالك الـ Animation (أو نفس الـ Group)
-- 2. حركة R15 تعمل على R15 فقط، وحركة R6 تعمل على R6 فقط!`,
      warningTip: `لو عملت الحركة في Studio ولم تعمل مع اللاعبين في اللعبة المنشورة، راجع أولاً **ملكية الحركة (Owner/Group)**!`
    }
  ],
  unlocks: [
    {
      id: 'tool-animation-track',
      name: 'Animation & :LoadAnimation() / :Play()',
      category: 'Functions',
      desc: 'تحميل كائن `Animation` عبر `Humanoid:LoadAnimation()` للحصول على `AnimationTrack` وتشغيله بـ `:Play()`.',
      example: 'local track = humanoid:LoadAnimation(anim)\ntrack:Play()'
    },
    {
      id: 'tool-animation-priority-speed',
      name: 'AnimationPriority & :AdjustSpeed()',
      category: 'Patterns',
      desc: 'ضبط الأولوية إلى `Action` لتجاوز `Idle`، واستدعاء `:AdjustSpeed()` بعد `:Play()` لتغيير سرعة الحركة.',
      example: 'track:Play()\ntrack:AdjustSpeed(1.5)'
    },
    {
      id: 'tool-animation-markers',
      name: 'track:GetMarkerReachedSignal(name)',
      category: 'Events',
      desc: 'التقاط لحظة وصول الحركة إلى علامة (`Marker`) محددة في الـ Timeline لتنفيذ مؤثر أو ضرر بدقة.',
      example: 'track:GetMarkerReachedSignal("Hit"):Connect(function(p) end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لماذا نحتاج إلى استدعاء `humanoid:LoadAnimation(animation)` بدلاً من تشغيل كائن `Animation` مباشرة؟',
      options: [
        'لأن كائن `Animation` يحمل `AnimationId` فقط، بينما `LoadAnimation()` تُرجع `AnimationTrack` يملك دوال التحكم مثل `:Play()` و `:Stop()` و `:AdjustSpeed()`',
        'لأن `Animation` يحذف الشخصية',
        'لأن `LoadAnimation()` يغيّر لون الشخصية فقط',
        'لا نحتاج `LoadAnimation()` أبداً'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `Animation` مجرد حاوية للـ `AnimationId`، أما `AnimationTrack` فهو الذي يتحكم بالتشغيل والسرعة والأحداث.',
      wrongHint: 'تذكّر القسم "Animation Track" في الدقيقة 12:25!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'متى يجب استدعاء `animTrack:AdjustSpeed(0.5)` لكي يعمل بشكل صحيح ولا يتم تجاهله؟',
      options: [
        '**قبل** `animTrack:Play()`',
        '**بعد** `animTrack:Play()` لأن `:Play()` يعيد ضبط السرعة إلى السرعة الطبيعية (`1`)',
        'داخل `DataStoreService`',
        'لا فرق بين قبل وبعد'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! استدعاء `:AdjustSpeed()` قبل `:Play()` يتم تجاهله؛ يجب استدعاؤه دائماً بعد `:Play()`.',
      wrongHint: 'تذكّر التجربة التي قام بها الشارح في الدقيقة 20:54!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'صمّمت حركة على هيكل `R6` (6 أجزاء) وحاولت تشغيلها على لاعب بشخصية `R15` (15 جزءاً). ما الذي سيحدث؟',
      options: [
        'ستعمل بشكل طبيعي تماماً',
        'لن تعمل الحركة لأن حركات `R6` لا تتوافق مع شخصيات `R15` (والعكس صحيح)',
        'ستتحول الشخصية إلى `R6` تلقائياً',
        'ستعمل بسرعة مضاعفة'
      ],
      correctIndex: 1,
      explanation: 'صحيح! يجب أن يتطابق نوع الهيكل (`R6` مع `R6`، و `R15` مع `R15`) لكي تعمل الحركة.',
      wrongHint: 'تذكّر قسم "Common Animation Issues" في الدقيقة 28:55!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق مفاهيم التحريك في روبلوكس',
      prompt: 'طابق كل مفهوم من الفيديو العشرين بدوره الصحيح:',
      items: [
        { label: 'AnimationPriority = Action', answer: 'رفع أولوية الحركة لتتغلب على Idle و Movement' },
        { label: 'track:AdjustSpeed(2)', answer: 'مضاعفة سرعة تشغيل الحركة (يُستدعى بعد :Play())' },
        { label: 'track:GetMarkerReachedSignal("Hit")', answer: 'التقاط لحظة وصول الحركة لعلامة Marker محددة في Timeline' },
        { label: 'Rig Builder', answer: 'إضافة هيكل عظمي R15 أو R6 داخل Workspace للتحريك عليه' }
      ],
      choices: [
        'رفع أولوية الحركة لتتغلب على Idle و Movement',
        'مضاعفة سرعة تشغيل الحركة (يُستدعى بعد :Play())',
        'التقاط لحظة وصول الحركة لعلامة Marker محددة في Timeline',
        'إضافة هيكل عظمي R15 أو R6 داخل Workspace للتحريك عليه'
      ],
      explanation: 'رائع! أتقنت نظام التحريك والـ `AnimationTracks` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Animation Priority & Speed Logic)',
      prompt: `طبّق منطق إدارة \`AnimationTrack\` في جدول محاكاة:
- لديك جدول \`local track = { speed = 1, priority = "Core", playing = false }\`.
- اضبط \`track.priority = "Action"\`، ثم اضبط \`track.playing = true\`، ثم عدّل \`track.speed = 1.5\`، واطبع \`"Playing " .. track.priority .. " at " .. track.speed .. "x"\`.`,
      starterCode: `local track = { speed = 1, priority = "Core", playing = false }

-- اضبط priority إلى "Action" ثم playing = true ثم speed = 1.5 واطبع الرسالة
`,
      hint: 'track.priority = "Action" track.playing = true track.speed = 1.5 print("Playing " .. track.priority .. " at " .. track.speed .. "x")',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Playing Action at 1.5x'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أتقنت ترتيب تشغيل وضبط `AnimationTrack` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Playing Action at 1.5x"`.' };
      }
    }
  ]
};
