'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-02'] = {
  id: 'adv-02',
  number: 2,
  title: 'Delete Instances — حذف الكائنات وإدارة الذاكرة (Destroy / Remove / Debris)',
  videoUrl: 'https://www.youtube.com/watch?v=DCIv8MbUVBQ',
  summary: 'في الحلقة الثانية من مسار المحترفين نتعلّم كيف نحافظ على أداء لعبتنا ونمنع تسرّب الذاكرة (`Garbage Collection`) عبر **طرق حذف الكائنات الثلاث في روبلوكس**! نغطّي لماذا يجب تجنّب **`:Remove()`** (الذي يكتفي بضبط `Parent = nil` دون تنظيف)، ولماذا يُعد **`:Destroy()`** الخيار الأمثل للحذف الفوري (يضبط `Parent = nil`، يقفل `Parent`، يفصل جميع الاتصالات، ويحذف الأبناء)، وكيف تستخدم خدمة **`Debris:AddItem(item, seconds)`** لجدولة الحذف بعد وقت محدد **بدون تجميد الكود** مثل `task.wait()`!',
  sections: [
    {
      heading: '1. `:Remove()` مقابل `:Destroy()` — لماذا `:Destroy()` هو المعيار؟ (00:00 – 06:06)',
      body: `إذا تركت القطع والعملات غير المستخدمة تتراكم في \`Workspace\`، سيبطؤ أداء اللعبة. يوفّر روبلوكس طريقتين للحذف المباشر:
- **\`:Remove()\` (قديمة — لا تستخدمها!):** كل ما تفعله هو ضبط \`part.Parent = nil\` فقط؛ فيبقى الكائن عالقاً في الذاكرة وتبقى اتصالاته (\`Connections\`) تعمل في الخلفية!
- **\`:Destroy()\` (الخيار الأمثل للحذف الفوري):** تفعل 4 أشياء متكاملة لحماية أداء لعبتك:
  1. تضبط \`Parent = nil\`.
  2. **تقفل خاصية \`Parent\`** (لا يمكن إعادة إضافته للعالم).
  3. **تفصل جميع اتصالات الأحداث (\`:Disconnect()\`)** المرتبطة به لمنع تسرّب الذاكرة.
  4. تستدعي \`:Destroy()\` على جميع أبنائه (\`Children\`) تلقائياً!`,
      code: `local part = script.Parent

-- ❌ قديمة ولا تنظّف الاتصالات (تجنّبها):
-- part:Remove()

-- ✅ الطريقة الصحيحة للحذف الفوري والآمن:
part:Destroy()`,
      warningTip: `استخدم \`:Destroy()\` دائماً عند الحذف الفوري، ولا تستخدم \`:Remove()\` لأنها قديمة ولا تفصل اتصالات الأحداث!`
    },
    {
      heading: '2. خدمة `Debris` (`Debris:AddItem`) — الحذف المؤجّل بدون تجميد السكريبت (06:07 – 12:36)',
      body: `ماذا لو أردت إنشاء عملة (أو قنبلة أو تأثير بصري) ثم **حذفها تلقائياً بعد 5 ثوانٍ**؟
- **الخطأ الشائع:** كتابة \`task.wait(5)\` ثم \`coin:Destroy()\` داخل حلقة توليد العملات (\`while true do\`)!
  - **المشكلة:** \`task.wait(5)\` **تُجمّد السكريبت بالكامل** 5 ثوانٍ بانتظار اختفاء العملة الأولى قبل أن تسمح للحلقة بتوليد العملة الثانية (فيصبح التوليد كل 6 ثوانٍ بدل كل ثانية!).
- **الحل الاحترافي — خدمة \`Debris\`:**
  - نستدعي **\`game:GetService("Debris"):AddItem(newCoin, 5)\`** (أو \`game.Debris:AddItem(newCoin, 5)\`) في سطر واحد!
  - تقوم \`Debris\` بجدولة حذف \`newCoin\` بعد \`5\` ثوانٍ **بشكل مستقل تماماً** دون إيقاف السكريبت، فتستمر الحلقة في توليد عملة جديدة كل ثانية بسلاسة!`,
      code: `local Debris = game:GetService("Debris")

-- جدولة حذف العملة تلقائياً بعد 5 ثوانٍ بدون إيقاف السكريبت!
Debris:AddItem(newCoin, 5)
print("السكريبت يكمل عمله فوراً بدون انتظار!")`,
      gameUse: `القاعدة الذهبية: استخدم **\`:Destroy()\`** للحذف **الفوري** (مثل اختفاء عملة لحظة التقاطها)، واستخدم **\`Debris:AddItem(obj, seconds)\`** للحذف **المؤجّل** (مثل اختفاء الرصاصات، القنابل، أو العملات التي لم تُلتقط بعد 5 ثوانٍ).`
    }
  ],
  unlocks: [
    {
      id: 'tool-instance-destroy',
      name: 'Instance:Destroy()',
      category: 'Functions',
      desc: 'الحذف الفوري الآمن: يضبط `Parent = nil`، يقفل `Parent`، يفصل كل الاتصالات، ويحذف جميع الأبناء.',
      example: 'coin:Destroy()'
    },
    {
      id: 'tool-debris-service',
      name: 'Debris:AddItem(instance, lifetime)',
      category: 'Services',
      desc: 'جدولة حذف أي كائن تلقائياً بعد عدد محدد من الثواني **بدون إيقاف/تجميد السكريبت** (`Non-yielding`).',
      example: 'local Debris = game:GetService("Debris")\nDebris:AddItem(bullet, 5)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق الأساسي الذي يجعل `:Destroy()` أفضل بكثير من `:Remove()`؟',
      options: [
        '`:Remove()` تحذف الكائن فوراً بينما `:Destroy()` تنتظر 5 ثوانٍ',
        '`:Remove()` تكتفي بضبط `Parent = nil`، أما `:Destroy()` فتقفل `Parent` وتفصل جميع الاتصالات وتحذف الأبناء لمنع تسرّب الذاكرة',
        'لا يوجد أي فرق بينهما',
        '`:Destroy()` تعمل في `LocalScript` فقط'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `:Destroy()` تنظّف الكائن وأبناءه واتصالاته بالكامل وتقفل `Parent`، بينما `:Remove()` قديمة وتكتفي بـ `Parent = nil`.',
      wrongHint: 'تذكّر ما أوضحه الشارح في الدقيقة 5:23 حول المزايا الإضافية لـ `:Destroy()`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في حلقة تولّد عملة كل ثانية، لماذا يُعد `Debris:AddItem(coin, 5)` أفضل من `task.wait(5)` ثم `coin:Destroy()`؟',
      options: [
        'لأن `Debris:AddItem` لا تُجمّد السكريبت؛ فتستمر الحلقة في توليد العملات كل ثانية بينما تختفي كل عملة مستقلة بعد 5 ثوانٍ',
        'لأن `task.wait(5)` لا تعمل داخل `while true do`',
        'لأن `Debris` تزيد عدد عملات اللاعب',
        'لأن `Destroy()` لا تعمل على العملات'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `task.wait(5)` توقف تنفيذ الحلقة 5 ثوانٍ كاملة، أما `Debris:AddItem` فتُجدول الحذف في الخلفية دون تعطيل السكريبت.',
      wrongHint: 'تذكّر ما حدث لمولّد العملات في الفيديو (الدقيقة 9:17) عندما استخدم الشارح `task.wait(5)`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'متى تستخدم `:Destroy()` ومتى تستخدم `Debris:AddItem()`؟',
      options: [
        '`:Destroy()` للحذف الفوري فوراً، و `Debris:AddItem()` للحذف المؤجّل بعد مدة زمنية محددة',
        '`:Destroy()` للحذف المؤجّل، و `Debris:AddItem()` للحذف الفوري',
        'نستخدم `:Remove()` في كل الحالات',
        'نستخدم `Debris` للواجهات فقط'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `:Destroy()` للحذف الفوري، و `Debris:AddItem(obj, seconds)` للحذف بعد وقت محدد.',
      wrongHint: 'تذكّر ملخص نهاية الفيديو في الدقيقة 11:58!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات حذف الكائنات',
      prompt: 'طابق كل أداة من الفيديو الثاني بوظيفتها الصحيحة:',
      items: [
        { label: 'part:Remove()', answer: 'طريقة قديمة تكتفي بضبط Parent = nil (تجنّبها)' },
        { label: 'part:Destroy()', answer: 'حذف فوري آمن يفصل الاتصالات ويقفل Parent ويحذف الأبناء' },
        { label: 'Debris:AddItem(part, 5)', answer: 'جدولة حذف الكائن بعد 5 ثوانٍ بدون تجميد السكريبت' },
        { label: 'Garbage Collection', answer: 'تنظيف الذاكرة من الكائنات غير المستخدمة للحفاظ على الأداء' }
      ],
      choices: [
        'طريقة قديمة تكتفي بضبط Parent = nil (تجنّبها)',
        'حذف فوري آمن يفصل الاتصالات ويقفل Parent ويحذف الأبناء',
        'جدولة حذف الكائن بعد 5 ثوانٍ بدون تجميد السكريبت',
        'تنظيف الذاكرة من الكائنات غير المستخدمة للحفاظ على الأداء'
      ],
      explanation: 'رائع! أتقنت إدارة وحذف الكائنات في روبلوكس.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Debris & Destroy)',
      prompt: `طبّق ما تعلمته في الفيديو الثاني:
- أنشئ \`Part\` باسم \`"TempCoin"\` داخل \`game.Workspace\`.
- اجلب خدمة \`Debris\` عبر \`game:GetService("Debris")\` وجدول حذف \`TempCoin\` بعد \`5\` ثوانٍ باستخدام \`:AddItem(coin, 5)\`.
- اطبع \`"Scheduled cleanup"\`.`,
      starterCode: `local Debris = game:GetService("Debris")

-- أنشئ TempCoin في Workspace وجدول حذفها بـ Debris:AddItem(..., 5)
`,
      hint: 'local coin = Instance.new("Part") coin.Name = "TempCoin" coin.Parent = game.Workspace Debris:AddItem(coin, 5) print("Scheduled cleanup")',
      validate: (res) => {
        const debris = res.services.Debris;
        const itemOk = Boolean(debris && debris._items && debris._items.some(x => x.item && x.item.Name === 'TempCoin' && x.lifetime === 5));
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('scheduled cleanup'));
        const missing = [];
        if (!itemOk) missing.push('استدعاء `Debris:AddItem(coin, 5)` لقطعة باسم `"TempCoin"`');
        if (!outOk) missing.push('طباعة `"Scheduled cleanup"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! استخدمت `Debris:AddItem` لإدارة الذاكرة بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
