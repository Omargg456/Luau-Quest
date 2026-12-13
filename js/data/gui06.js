'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['gui-06'] = {
  id: 'gui-06',
  number: 6,
  title: 'ImageLabel & ImageButton — الصور والأزرار المصوّرة (rbxassetid://)',
  videoUrl: 'https://www.youtube.com/watch?v=7iZWVbq9A1c',
  summary: 'في الحلقة السادسة من مسار الواجهات نتعلّم كيفية عرض الصور في واجهات لعبتك عبر **`ImageLabel`** وجعلها أزراراً تفاعلية قابلة للنقر عبر **`ImageButton`**! نغطّي جلب الصور من **`Toolbox`**، نسخ **`Asset ID`**، الصيغة الإلزامية **`"rbxassetid://ID"`** عند التعديل بالكود، الفرق بين `ImageTransparency` و `BackgroundTransparency` وتأثير الصبغة في `ImageColor3`، ثم خاصيتي **`HoverImage`** و **`PressedImage`** المميزتين لـ `ImageButton`!',
  sections: [
    {
      heading: '1. جلب الصور من `Toolbox` وإضافة `ImageLabel` (00:00 – 03:01)',
      body: `لعرض صورة على شاشة اللاعب نحتاج أولاً صورة من مكتبة روبلوكس:
- افتح نافذة **\`Toolbox\`** من تبويب \`View\` أو \`Home\`.
- غيّر القائمة المنسدلة من \`Models\` إلى **\`Images\`** لتصفّح مكتبة الصور.
- أضف \`ScreenGui\` داخل \`StarterGui\`، ثم أضف بداخلها **\`ImageLabel\`** (وظيفتها عرض الصور فقط للعرض البصري دون تفاعل نقر، تماماً مثل \`TextLabel\` للنصوص).`,
      gameUse: `تُستخدم \`ImageLabel\` لأيقونات العملات بجانب الأرقام، صور الأسلحة والحيوانات الأليفة في المخزون، وشعار لعبتك في شاشة البداية.`
    },
    {
      heading: '2. نسخ `Asset ID` وصيغة الرابط الإلزامية `"rbxassetid://"` في الكود (03:02 – 06:37)',
      body: `لكل صورة في روبلوكس رقم تعريفي فريد يُسمّى **\`Asset ID\`**:
- اضغط كليك يمين على الصورة في \`Toolbox\` ← اختر **\`Copy Asset ID\`**.
- في نافذة \`Properties\` لـ \`ImageLabel\`، ابحث عن خاصية **\`Image\`** والصق الرقم — سيقوم ستوديو تلقائياً بتحويله إلى صيغة رابط كاملة: **\`"rbxassetid://123456789"\`**.
- **القاعدة الحاسمة عند البرمجة بـ \`LocalScript\`:**
  - إذا كتبت الرقم فقط (\`image.Image = 12345\` أو \`"12345"\`) ==فلن تظهر الصورة أبداً==!
  - يجب دائماً كتابة البادئة **\`"rbxassetid://"\`** (بحرفي \`s\` في \`asset\`) قبل الرقم كـ \`String\`.`,
      code: `-- داخل LocalScript في ScreenGui:
local image = script.Parent.ImageLabel

-- ✅ الصيغة الصحيحة الإلزامية في الكود:
image.Image = "rbxassetid://123456789"`,
      warningTip: `احفظ البادئة **\`"rbxassetid://"\`** جيداً (مع حرفي \`s\` في \`asset\`)! نسيانها في الكود من أشهر أسباب اختفاء الصور في ألعاب روبلوكس.`
    },
    {
      heading: '3. خاصيتا `ImageTransparency` و `ImageColor3` (06:38 – 07:38)',
      body: `إلى جانب الخصائص العامة للواجهات، يتميز \`ImageLabel\` بخاصيتين مهمتين للتحكم بمظهر الصورة نفسها:
- **\`ImageTransparency\` (\`Number\` من \`0\` إلى \`1\`):** تتحكم بشفافية **الصورة نفسها فقط** (بينما \`BackgroundTransparency\` تتحكم بالخلفية المربعة خلف الصورة!).
- **\`ImageColor3\` (\`Color3\`):** افتراضياً لونها أبيض (\`255, 255, 255\`) لعرض ألوان الصورة الأصلية؛ وعند تغييرها تضيف **صبغة لونية (Tint)** فوق الصورة بدلاً من استبدالها بالكامل.`,
      code: `image.BackgroundTransparency = 1 -- إخفاء المربع الخلفي
image.ImageTransparency = 0      -- إظهار الصورة بوضوح كامل
image.ImageColor3 = Color3.fromRGB(255, 200, 200) -- صبغة حمراء خفيفة`,
      gameUse: `تصفير الخلفية (\`BackgroundTransparency = 1\`) مع أيقونة PNG شفافة يعطيك أيقونات احترافية عائمة بدون أي إطار أبيض مزعج!`
    },
    {
      heading: '4. `ImageButton` وأحداث النقر + خاصيتا `HoverImage` و `PressedImage` (07:39 – 12:48)',
      body: `إذا أردت أن تكون الصورة **زراً قابلاً للضغط**، استخدم **\`ImageButton\`** بدلاً من \`ImageLabel\`:
- يدعم \`ImageButton\` نفس أحداث \`TextButton\` تماماً، وأهمها **\`button.MouseButton1Click:Connect(function() ... end)\`**.
- **ميزتان حصريتان رائعتان في \`ImageButton\`:**
  - **\`HoverImage\`:** رابط صورة مختلفة تظهر تلقائياً **عند تمرير الفأرة فوق الزر** (وبمجرد إبعاد الفأرة تعود الصورة الأصلية).
  - **\`PressedImage\`:** رابط صورة ثالثة تظهر تلقائياً **أثناء الضغط المستمر على الزر**!`,
      code: `local button = script.Parent.ImageButton

button.Image = "rbxassetid://111111"
button.HoverImage = "rbxassetid://222222"
button.PressedImage = "rbxassetid://333333"

button.MouseButton1Click:Connect(function()
  print("ImageButton has been clicked!")
end)`,
      gameUse: `استخدام \`HoverImage\` و \`PressedImage\` يمنح أزرار المتجر والمخزون في لعبتك إحساساً حياً واحترافياً مثل ألعاب الكمبيوتر الكبرى بدون سطر كود إضافي!`
    }
  ],
  unlocks: [
    {
      id: 'tool-rbxassetid',
      name: '"rbxassetid://ID" URL',
      category: 'Syntax',
      desc: 'الصيغة النصية الإلزامية لتحميل الصور والأصول من سيرفرات روبلوكس داخل الكود.',
      example: 'imageLabel.Image = "rbxassetid://123456789"'
    },
    {
      id: 'tool-imagelabel',
      name: 'ImageLabel (ImageTransparency / ImageColor3)',
      category: 'Studio UI',
      desc: 'عنصر لعرض الصور في الواجهة مع التحكم بشفافية الصورة (`ImageTransparency`) وصبغتها (`ImageColor3`).',
      example: 'img.BackgroundTransparency = 1\nimg.ImageTransparency = 0'
    },
    {
      id: 'tool-imagebutton',
      name: 'ImageButton (HoverImage / PressedImage)',
      category: 'Studio UI',
      desc: 'زر مصوّر تفاعلي يدعم `MouseButton1Click` مع صور مخصصة لحالتي التمرير (`HoverImage`) والضغط (`PressedImage`).',
      example: 'btn.HoverImage = "rbxassetid://222"\nbtn.PressedImage = "rbxassetid://333"'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي سطر هو الطريقة **الصحيحة 100%** لتغيير صورة `ImageLabel` بالكود داخل `LocalScript`؟',
      options: [
        '`image.Image = 123456789`',
        '`image.Image = "123456789"`',
        '`image.Image = "rbxassetid://123456789"`',
        '`image.AssetId = 123456789`'
      ],
      correctIndex: 2,
      explanation: 'صحيح! في الكود يجب دائماً كتابة البادئة `"rbxassetid://"` قبل رقم الصورة كـ `String` وإلا لن تُحمَّل الصورة.',
      wrongHint: 'تذكّر ما حدث في الفيديو عندما وضع الشارح الأرقام فقط داخل السكريبت بدون البادئة!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `BackgroundTransparency = 1` و `ImageTransparency = 1` على `ImageLabel`؟',
      options: [
        '`BackgroundTransparency = 1` تخفي الخلفية المربعة فقط وتُبقي الصورة ظاهرة، بينما `ImageTransparency = 1` تخفي الصورة نفسها',
        'كلاهما يخفي الصورة بالكامل',
        '`ImageTransparency` تغيّر لون الصبغة فقط',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `BackgroundTransparency` للخلفية، أما `ImageTransparency` فللصورة نفسها.',
      wrongHint: 'فكّر باسم كل خاصية: `Background` (الخلفية) مقابل `Image` (الصورة).'
    },
    {
      id: 'q3',
      type: 'debug',
      badge: 'اكتشف الخطأ وصلّحه',
      prompt: `المبرمج أراد تعيين الصورة \`987654321\` على \`icon\` لكنه نسي البادئة الإلزامية \`"rbxassetid://"\`!
صلّح الكود لتصبح قيمة \`icon.Image\` صالحة:`,
      starterCode: `local icon = Instance.new("ImageLabel")
icon.Name = "CoinIcon"
icon.Image = "987654321"
icon.Parent = game.StarterGui`,
      hint: 'أضف البادئة `rbxassetid://` قبل الرقم لتصبح `"rbxassetid://987654321"`.',
      validate: (res) => {
        const icon = res.services.StarterGui.FindFirstChild('CoinIcon');
        const ok = icon && icon.Image === 'rbxassetid://987654321';
        if (ok) return { ok: true, output: res.outputs, error: null, msg: 'ممتاز! أضفت `"rbxassetid://987654321"` بشكل صحيح 100%.' };
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد أن `icon.Image` تساوي `"rbxassetid://987654321"`.' };
      }
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ImageLabel و ImageButton',
      prompt: 'طابق كل خاصية من الفيديو السادس بوظيفتها الصحيحة:',
      items: [
        { label: 'ImageColor3', answer: 'إضافة صبغة لونية (Tint) فوق الصورة' },
        { label: 'HoverImage', answer: 'صورة بديلة تظهر تلقائياً عند تمرير الفأرة فوق ImageButton' },
        { label: 'PressedImage', answer: 'صورة بديلة تظهر تلقائياً أثناء الضغط المستمر على ImageButton' },
        { label: 'Copy Asset ID', answer: 'نسخ الرقم التعريفي للصورة من نافذة Toolbox' }
      ],
      choices: [
        'إضافة صبغة لونية (Tint) فوق الصورة',
        'صورة بديلة تظهر تلقائياً عند تمرير الفأرة فوق ImageButton',
        'صورة بديلة تظهر تلقائياً أثناء الضغط المستمر على ImageButton',
        'نسخ الرقم التعريفي للصورة من نافذة Toolbox'
      ],
      explanation: 'رائع! أتقنت خصائص `ImageLabel` و `ImageButton` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (ImageButton)',
      prompt: `طبّق ما تعلمته في الفيديو السادس:
- أنشئ \`ImageButton\` باسم \`"ShopIcon"\` داخل \`game.StarterGui\`.
- اضبط \`Image = "rbxassetid://111"\` و \`HoverImage = "rbxassetid://222"\` و \`PressedImage = "rbxassetid://333"\` و \`BackgroundTransparency = 1\`.
- اربط \`MouseButton1Click\` ليطبع \`"Shop Opened!"\`.`,
      starterCode: `-- أنشئ ImageButton باسم ShopIcon واضبط الصور واربط MouseButton1Click\n`,
      hint: 'local btn = Instance.new("ImageButton") ... btn.MouseButton1Click:Connect(function() print("Shop Opened!") end)',
      validate: (res) => {
        const btn = res.services.StarterGui.FindFirstChild('ShopIcon');
        if (btn && btn.MouseButton1Click) btn.MouseButton1Click._fire();
        const imgsOk = Boolean(btn && btn.ClassName === 'ImageButton' && btn.Image === 'rbxassetid://111' && btn.HoverImage === 'rbxassetid://222' && btn.PressedImage === 'rbxassetid://333' && btn.BackgroundTransparency === 1);
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('shop opened'));
        const missing = [];
        if (!imgsOk) missing.push('إنشاء `ShopIcon` بـ `Image`, `HoverImage`, `PressedImage` (`rbxassetid://...`) و `BackgroundTransparency = 1`');
        if (!outOk) missing.push('ربط `MouseButton1Click` لطباعة `"Shop Opened!"`');
        if (missing.length === 0) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! بنيت `ImageButton` كامل بـ `HoverImage` و `PressedImage` و `MouseButton1Click` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'ينقصك: ' + missing.join(' + ') };
      }
    }
  ]
};
