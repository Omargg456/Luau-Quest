'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-01'] = {
  id: 'gui-01',
  number: 1,
  title: 'Intro to GUI — مدخل الواجهات (StarterGui / ScreenGui / PlayerGui)',
  videoUrl: 'https://www.youtube.com/watch?v=boFURxnptyY',
  summary: 'أول حلقة في **مسار الواجهات (`GUI & HUD`)**! نتعرف على معنى **`GUI` (الواجهة الرسومية)** وأمثلتها في ألعاب روبلوكس (`Frame`, `TextLabel`, `TextBox`, `ImageButton`)، الفرق الجوهري بين **`StarterGui`** و **`PlayerGui`** أثناء اللعب، كيفية إضافة **`ScreenGui`**، وخصائصها الأربع الأساسية: **`Enabled`**, **`IgnoreGuiInset`**, **`ResetOnSpawn`**, و **`DisplayOrder`**.',
  sections: [
    {
      heading: '1. ما هي الواجهة الرسومية (`GUI`)؟ ونظرة على عناصرها الأساسية (00:00 – 04:11)',
      body: `اختصار **\`GUI\`** يعني **الواجهة الرسومية للمستخدم (\`Graphical User Interface\`)** — وهي كل العناصر ثنائية الأبعاد الثابتة على شاشة اللاعب (لا تتحرك بتحريك الكاميرا ثلاثية الأبعاد) مثل لوحة النقاط، شريط الصحة، أزرار القائمة، ومتجر اللعبة.
من أبرز الكائنات التي ستبني بها واجهاتك في هذا المسار:
- **\`Frame\`:** حاوية (Container) تضم بداخلها بقية العناصر، وإذا حرّكتها أو أخفيتها تتأثر كل العناصر بداخلها معاً.
- **\`TextLabel\`:** عنصر لعرض نص ثابت فقط للقراءة (لا يمكن للاعب الكتابة فيه).
- **\`TextBox\`:** صندوق نصي يسمح للاعب بالنقر والكتابة بداخله لتقرأه السكريبتات.
- **\`ImageButton\`:** زر يعرض صورة من كتالوج روبلوكس ويمكن للاعب الضغط عليه.`,
      gameUse: `كل لعبة روبلوكس ناجحة تعتمد على واجهة واضحة وسريعة الاستجابة لعرض العملات، الصحة، المخزون، والمتجر.`
    },
    {
      heading: '2. `StarterGui` و `ScreenGui` والفرق الحاسم مع `PlayerGui` (04:12 – 07:27)',
      body: `لبناء واجهة في \`Roblox Studio\` نستخدم مجلداً جديداً في \`Explorer\` هو **\`StarterGui\`**:
- **قاعدة إلزامية:** ==لا تضع \`TextLabel\` أو \`Frame\` مباشرة داخل \`StarterGui\`== وإلا لن تظهر على الشاشة! يجب أولاً إضافة **\`ScreenGui\`** داخل \`StarterGui\`، ثم وضع كل عناصر الواجهة بداخل \`ScreenGui\`.
- **كيف تعمل \`StarterGui\` مقابل \`PlayerGui\`؟**
  - عند دخول كل لاعب للعبة، تقوم روبلوكس **بنسخ** كل ما داخل \`StarterGui\` إلى مجلد خاص باللاعب اسمه **\`PlayerGui\`** (موجود داخل \`game.Players[PlayerName].PlayerGui\`).
  - لذلك، إذا أردت تعديل أو إخفاء واجهة اللاعب **أثناء اللعب بالكود**، ==يجب تعديلها داخل \`PlayerGui\` وليس \`StarterGui\`==! (تعديل \`StarterGui\` أثناء اللعب لا يؤثر على شاشة اللاعب الحالي).`,
      code: `-- داخل LocalScript: الوصول لواجهة اللاعب الحالي يكون عبر PlayerGui
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")
local mainGui = playerGui:WaitForChild("MainGui")`,
      warningTip: `خطأ شائع جداً للمبتدئين: تعديل \`game.StarterGui.MainGui\` بالكود أثناء اللعب — هذا لن يغيّر شيئاً على شاشة اللاعب! عدّل دائماً \`player.PlayerGui.MainGui\`.`,
      gameUse: `يمكنك تجربة إضافة \`ScreenGui\` و \`TextLabel\` داخل \`StarterGui\` ومشاهدتها مباشرة في تبويب **🎨 معاينة الواجهات (GUI)** داخل \`مختبر Studio\` هنا!`
    },
    {
      heading: '3. خاصيتا `Enabled` و `IgnoreGuiInset` في `ScreenGui` (07:28 – 09:59)',
      body: `تحتوي \`ScreenGui\` على 4 خصائص أساسية ستستخدمها في كل مشروع، نبدأ بأول اثنتين:
- **\`Enabled\` (\`Boolean\`):** تتحكم في إظهار (\`true\`) أو إخفاء (\`false\`) **كامل الواجهة** وكل العناصر بداخلها دفعة واحدة — وتعمل في ستوديو وأثناء اللعب!
- **\`IgnoreGuiInset\` (\`Boolean\`):** افتراضياً تترك روبلوكس **فراغاً علوياً (Topbar Gap)** محجوزاً لأزرار روبلوكس (القائمة والدردشة). إذا سحبت واجهة لأعلى الشاشة ستجد فراغاً فوقها؛ ولتغطية الشاشة بالكامل حتى الحافة العلوية نفعّل **\`IgnoreGuiInset = true\`**.`,
      code: `-- إخفاء الواجهة بالكامل أو تغطية الشريط العلوي:
mainGui.Enabled = false
mainGui.IgnoreGuiInset = true`,
      gameUse: `تُستخدم \`IgnoreGuiInset = true\` لشاشات التحميل (Loading Screens) وخلفيات القوائم الرئيسية التي يجب أن تغطي 100% من شاشة اللاعب بدون فراغ علوي.`
    },
    {
      heading: '4. خاصيتا `ResetOnSpawn` و `DisplayOrder` في `ScreenGui` (10:00 – 13:13)',
      body: `الخاصيتان الأخريان تحلان مشكلتين شائعتين جداً في ألعاب روبلوكس:
- **\`ResetOnSpawn\` (\`Boolean\`):** افتراضياً تكون \`true\`، مما يعني أنه كلما مات اللاعب وأعيد إحياؤه (Respawn)، تعيد روبلوكس نسخ الواجهة الأصلية من \`StarterGui\` وتُمسح أي تغييرات حصلت عليها أثناء اللعب! إذا أردت **الحفاظ على حالة الواجهة** بعد الموت، اضبط **\`ResetOnSpawn = false\`**.
- **\`DisplayOrder\` (\`Number\`):** عندما يكون لديك أكثر من \`ScreenGui\` متداخلة على الشاشة (مثلاً \`MainGui\` و \`MainGui2\`)، تحدد هذه الخاصية **أيهما يظهر فوق الآخر** — ==الرقم الأكبر يظهر دائماً في الأمام (فوق الرقم الأصغر)==!`,
      code: `-- منع إعادة تعيين الواجهة عند موت اللاعب:
mainGui.ResetOnSpawn = false

-- جعل MainGui2 تظهر فوق MainGui:
mainGui.DisplayOrder = 1
mainGui2.DisplayOrder = 5`,
      gameUse: `تُستخدم \`DisplayOrder\` لضمان ظهور نافذة المتجر أو شاشة التحميل (\`DisplayOrder = 10\`) دائماً فوق أزرار اللعب العادية (\`DisplayOrder = 1\`).`
    }
  ],
  unlocks: [
    {
      id: 'tool-startergui-playergui',
      name: 'StarterGui vs PlayerGui',
      category: 'Services',
      desc: '`StarterGui` قالب يُنسخ لكل لاعب عند الدخول إلى مجلده الخاص `PlayerGui` (حيث نعدّل الواجهة أثناء اللعب).',
      example: 'local gui = game.Players.LocalPlayer:WaitForChild("PlayerGui")'
    },
    {
      id: 'tool-screengui',
      name: 'ScreenGui (Enabled / ResetOnSpawn)',
      category: 'Studio UI',
      desc: 'الحاوية الإلزامية لأي واجهة 2D على الشاشة؛ تتحكم بإظهارها (`Enabled`) وبقائها بعد الموت (`ResetOnSpawn`).',
      example: 'mainGui.Enabled = true\nmainGui.ResetOnSpawn = false'
    },
    {
      id: 'tool-ignoreguiinset',
      name: 'ScreenGui.IgnoreGuiInset',
      category: 'Properties',
      desc: 'عند تفعيلها (`true`) تتجاهل الواجهة الفراغ العلوي لشريط روبلوكس وتغطي 100% من ارتفاع الشاشة.',
      example: 'loadingGui.IgnoreGuiInset = true'
    },
    {
      id: 'tool-displayorder',
      name: 'ScreenGui.DisplayOrder',
      category: 'Properties',
      desc: 'رقم يحدد ترتيب الطبقات بين عدة `ScreenGui`؛ الرقم الأكبر يظهر دائماً فوق الرقم الأصغر.',
      example: 'shopGui.DisplayOrder = 5\nhudGui.DisplayOrder = 1'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أضفت `TextLabel` مباشرة داخل `StarterGui` بدون `ScreenGui` وشغّلت اللعبة، لكنها لم تظهر على الشاشة. ما السبب؟',
      options: [
        'لأن `TextLabel` يجب أن توضع داخل `Workspace`',
        'لأن عناصر الواجهة لا تظهر على الشاشة إلا إذا كانت داخل `ScreenGui`',
        'لأن `DisplayOrder` يساوي `0`',
        'لأننا لم نفعّل `IgnoreGuiInset`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `ScreenGui` هي الحاوية الأساسية الإلزامية داخل `StarterGui` لكي تُعرض العناصر على شاشة اللاعب.',
      wrongHint: 'تذكّر القاعدة الأولى عند إنشاء واجهة داخل `StarterGui`!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أثناء تشغيل اللعبة، أردت إخفاء واجهة اللاعب الحالي بالكود. أي مسار يجب أن تعدّله؟',
      options: [
        '`game.StarterGui.MainGui.Enabled = false`',
        '`player.PlayerGui.MainGui.Enabled = false` (داخل `PlayerGui` الخاص باللاعب)',
        '`game.Workspace.MainGui.Enabled = false`',
        '`game.Lighting.MainGui.Enabled = false`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! `StarterGui` مجرد قالب يُنسخ عند الدخول، أما الواجهة الحية التي يراها اللاعب فهي داخل `player.PlayerGui`.',
      wrongHint: 'تذكّر تجربة الحذف في الفيديو: ماذا حدث عند حذف `MainGui` من `StarterGui` مقابل `PlayerGui`؟'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لديك واجهتان متداخلتان: `MainGui` لها `DisplayOrder = 1` و `MainGui2` لها `DisplayOrder = 5`. أيهما ستظهر **فوق الأخرى (في الأمام)**؟',
      options: [
        '`MainGui` لأن رقمها أصغر (`1`)',
        '`MainGui2` لأن رقم `DisplayOrder` الأكبر (`5`) يظهر دائماً في الأمام',
        'تختفي كلتا الواجهتين',
        'تعتمد على اسم المجلد أبجدياً فقط'
      ],
      correctIndex: 1,
      explanation: 'صحيح! في `DisplayOrder` الرقم الأكبر دائماً له الأولوية ويظهر فوق الرقم الأصغر.',
      wrongHint: 'تذكّر مثال الفيديو عندما غيّر الشارح `DisplayOrder` إلى `1` ثم غيّر الثانية إلى `5`.'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ScreenGui الأربع',
      prompt: 'طابق كل خاصية من خصائص `ScreenGui` بوظيفتها الصحيحة:',
      items: [
        { label: 'Enabled = false', answer: 'إخفاء كامل الواجهة وعناصرها مؤقتاً' },
        { label: 'IgnoreGuiInset = true', answer: 'تجاهل الفراغ العلوي وتغطية كامل الشاشة' },
        { label: 'ResetOnSpawn = false', answer: 'الحفاظ على تعديلات الواجهة بعد موت اللاعب' },
        { label: 'DisplayOrder = 10', answer: 'إظهار هذه الواجهة فوق الواجهات ذات الرقم الأصغر' }
      ],
      choices: [
        'إخفاء كامل الواجهة وعناصرها مؤقتاً',
        'تجاهل الفراغ العلوي وتغطية كامل الشاشة',
        'الحفاظ على تعديلات الواجهة بعد موت اللاعب',
        'إظهار هذه الواجهة فوق الواجهات ذات الرقم الأصغر'
      ],
      explanation: 'رائع! أتقنت جميع خصائص `ScreenGui` الأربع الأساسية.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر',
      prompt: `أنشئ \`ScreenGui\` برمجياً باستخدام \`Instance.new("ScreenGui")\` واضبط خصائصها الأربع كما تعلمنا:
- سمّها \`"MainGui"\` وضعها داخل \`game.StarterGui\`.
- اضبط \`IgnoreGuiInset = true\` و \`ResetOnSpawn = false\` و \`DisplayOrder = 5\`.
- اطبع \`gui.DisplayOrder\` في \`Output\`.`,
      starterCode: `-- أنشئ ScreenGui باسم MainGui واضبط خصائصها الأربع\n`,
      hint: 'local gui = Instance.new("ScreenGui") gui.Name = "MainGui" gui.IgnoreGuiInset = true gui.ResetOnSpawn = false gui.DisplayOrder = 5 gui.Parent = game.StarterGui print(gui.DisplayOrder)',
      validate: (res, code) => {
        const gui = res.services.StarterGui.FindFirstChild('MainGui');
        const printed5 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 5);
        const missing = [];
        if (!gui || gui.ClassName !== 'ScreenGui') missing.push('إنشاء `ScreenGui` باسم `"MainGui"` داخل `game.StarterGui`');
        if (gui && gui.IgnoreGuiInset !== true) missing.push('`IgnoreGuiInset = true`');
        if (gui && gui.ResetOnSpawn !== false) missing.push('`ResetOnSpawn = false`');
        if (gui && gui.DisplayOrder !== 5) missing.push('`DisplayOrder = 5`');
        if (!printed5) missing.push('طباعة `gui.DisplayOrder` (`5`)');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! أنشأت `ScreenGui` وضبطت خصائصها الأربع بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
