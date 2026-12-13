'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-31'] = {
  id: 'adv-31',
  number: 31,
  title: 'Drag Detectors — سحب وتحريك الأجسام ثلاثية الأبعاد (DragDetector & DragStart/End)',
  videoUrl: 'https://www.youtube.com/watch?v=k7DuVZgDaFI',
  summary: 'في الحلقة الحادية والثلاثين من مسار المحترفين نتعلّم كائن **`DragDetector`** الذي يجعل أي جسم ثلاثي الأبعاد (`Part` أو `Model`) قابلاً للسحب والتدوير مباشرة بالماوس أو اللمس داخل العالم! نغطّي الفرق بين أسلوبَي الاستجابة **`ResponseStyle` (`Physical` مقابل `Geometric`)** وعلاقتهما بخاصية `Anchored`، أنماط السحب **`DragStyle`** (`TranslateLine`, `TranslatePlane`, `RotateAxis`, `TranslateViewPlane`) وتبديل النمط أثناء السحب (**`Mode Switching`** عبر `Left Ctrl`)، ضبط خصائص الفيزياء (**`MaxForce`**, **`MaxTorque`**, **`Responsiveness`**, **`ApplyAtCenterOfMass`**)، توجيه محور السحب (`Axis` و `Orientation`)، بناء **دُرج بحدود حركة (`MinDragTranslation` / `MaxDragTranslation` + `ReferenceInstance`)**، وبرمجة أحداث **`DragStart`**, **`DragContinue`**, **`DragEnd`** ومراقبة **`DragFrame`** عبر `GetPropertyChangedSignal`!',
  sections: [
    {
      heading: '1. إضافة `DragDetector` + `ResponseStyle` + `DragStyle` و `Mode Switching` (00:00 – 19:29)',
      body: `بمجرد إدراج كائن **\`DragDetector\`** داخل \`Part\` في \`Workspace\` يصبح قابلاً للسحب تلقائياً، ويمكنك تخصيصه بدقة عبر:
- **أسلوب الاستجابة (\`ResponseStyle\`):**
  - **\`Physical\` (الافتراضي):** يحرّك الجسم بقوى فيزيائية حقيقية (يُضبط عبر \`MaxForce\`, \`MaxTorque\`, \`Responsiveness\`, و \`ApplyAtCenterOfMass\` — وتقليل \`MaxForce\` يمنع طيران الجسم بعيداً في الفضاء!).
  - **\`Geometric\`:** يحرّك الجسم مباشرة بدون فيزياء؛ وإذا كان الجسم \`Unanchored\` يثبّته مؤقتاً أثناء السحب ثم يتركه يتدحرج عند الإفلات.
- **أنماط السحب (\`DragStyle\`):**
  - **\`TranslateLine\`:** حركة خطية (1D) على طول محور \`Axis\` (الافتراضي محور \`Y\` لأعلى وأسفل).
  - **\`TranslatePlane\`:** حركة على سطح (2D) عمودي على \`Axis\` (مثلاً \`X\` و \`Z\` عندما يكون \`Axis = Y\`).
  - **\`RotateAxis\`:** تدوير الجسم حول المحور، و **\`TranslateViewPlane\`:** سحب الجسم بموازاة شاشة الكاميرا.
  - **تبديل النمط (\`Mode Switching\`):** أنماط مثل \`TranslatePlaneOrLine\` تتيح للاعب الضغط باستمرار على **\`Left Ctrl\`** أثناء السحب للتبديل مؤقتاً بين الحركة السطحية والخطية!`,
      gameUse: `يُستخدم \`DragDetector\` في ألعاب الألغاز، فتح الأدراج والأبواب، سحب جذوع الأشجار (مثل *Lumber Tycoon*)، وترتيب الأثاث!`
    },
    {
      heading: '2. بناء دُرج بحدود حركة (`Min/MaxDragTranslation` و `ReferenceInstance`) (19:30 – 31:38)',
      body: `لبناء دُرج يُسحب للخارج لمسافة محددة فقط (مثلاً \`5\` ستادز على محور \`X\`) ولا يخرج عن مساره:
1. نضبط \`ResponseStyle = Geometric\` و \`DragStyle = TranslateLine\` و \`Axis = Vector3.new(1, 0, 0)\` (محور \`X\`).
2. نضبط حدود الحركة تحت \`Drag Limits\`: مثلاً \`MinDragTranslation = (-5, 0, 0)\` و \`MaxDragTranslation = (0, 0, 0)\`.
3. **السر الحاسم (\`ReferenceInstance\`):** بدون \`ReferenceInstance\`، ستُصفَّر حدود السحب في كل مرة يُفلت فيها اللاعب الدرج ثم يسحبه مجدداً فيخرج من مكانه! لحل ذلك نربط **\`DragDetector.ReferenceInstance\`** بقطعة ثابتة ومُثبَّتة (\`Anchored\`) من إطار الدرج (مثل السقف العلوي \`TopPart\`) لتبقى الحدود مقاسةً دائماً بالنسبة لها!`,
      warningTip: `حدود \`Min/MaxDragTranslation\` وحدها ليست قيوداً ثابتة؛ يجب ربط \`ReferenceInstance\` بقطعة ثابتة (\`Anchored\`) حتى لا يتجاوز الجسم الحد عند تكرار السحب!`
    },
    {
      heading: '3. برمجة أحداث `DragDetector` ومراقبة `DragFrame` (31:39 – 37:11)',
      body: `يمكنك ربط سكريبت بـ \`DragDetector\` لالتقاط لحظات السحب وموقعه لحظياً:
- **\`DragStart(player)\`:** يعمل **مرة واحدة** عند بدء السحب.
- **\`DragContinue(player)\`:** يعمل **بشكل متكرر في كل فريم** طوال استمرار السحب.
- **\`DragEnd(player)\`:** يعمل **مرة واحدة** عند إفلات الجسم.
- **مراقبة \`DragFrame\`:** عبر **\`dragDetector:GetPropertyChangedSignal("DragFrame")\`** يمكنك قراءة \`dragDetector.DragFrame.Position\` (إزاحة السحب الحالية التي تصل مثلاً إلى \`-5\` وتعود إلى \`0\` عند الإغلاق)!`,
      code: `local dragDetector = script.Parent:WaitForChild("DragDetector")

dragDetector.DragStart:Connect(function(player)
  print(player.Name .. " started dragging")
end)

dragDetector.DragEnd:Connect(function(player)
  print(player.Name .. " stopped dragging")
end)

dragDetector:GetPropertyChangedSignal("DragFrame"):Connect(function()
  print("Drag offset:", dragDetector.DragFrame.Position)
end)`,
      techTip: `يمكنك أيضاً استكشاف \`PermissionPolicy\` لتحديد من يُسمح له بسحب الجسم، أو تشغيل السحب محلياً (\`RunLocally\`) إذا أردت أن يرى اللاعب حركته وحده!`
    }
  ],
  unlocks: [
    {
      id: 'tool-dragdetector-styles',
      name: 'DragDetector (ResponseStyle / DragStyle / Mode Switching)',
      category: 'Instances',
      desc: 'جعل الأجسام 3D قابلة للسحب والتدوير بـ `Physical` أو `Geometric` وأنماط `TranslateLine / Plane / ViewPlane / RotateAxis`.',
      example: 'dragDetector.DragStyle = Enum.DragDetectorDragStyle.TranslateLine'
    },
    {
      id: 'tool-dragdetector-limits',
      name: 'Min/MaxDragTranslation & ReferenceInstance',
      category: 'Properties',
      desc: 'تقييد مسافة السحب (مثل فتح دُرج) وتثبيت مرجع القياس عبر `ReferenceInstance` لمنع تجاوز الحد.',
      example: 'dragDetector.ReferenceInstance = cabinetTop'
    },
    {
      id: 'tool-dragdetector-events',
      name: 'DragStart / DragContinue / DragEnd & DragFrame',
      category: 'Events',
      desc: 'التقاط بداية واستمرار ونهاية السحب وقراءة إزاحة `DragFrame.Position` عبر `GetPropertyChangedSignal`.',
      example: 'dragDetector.DragStart:Connect(function(player) end)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما الفرق بين `ResponseStyle = Physical` و `ResponseStyle = Geometric` في `DragDetector`؟',
      options: [
        '`Physical` يحرّك الجسم بقوى فيزيائية حقيقية (`MaxForce`, `Responsiveness`)، أما `Geometric` فيحرّكه مباشرة بدون فيزياء',
        '`Geometric` لا يعمل مع الأجسام المثبّتة `Anchored`',
        '`Physical` يعمل على الواجهات 2D فقط',
        'لا يوجد أي فرق بينهما'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `Physical` يعتمد على قوى المحرك الفيزيائي، بينما `Geometric` يحرّك الجسم مباشرة بدون قوى فيزيائية.',
      wrongHint: 'تذكّر المقارنة في الدقيقة 5:11!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'عند بناء دُرج بحدود `MinDragTranslation = (-5, 0, 0)`، لماذا نحتاج إلى تعيين خاصية `ReferenceInstance` على `DragDetector`؟',
      options: [
        'لتغيير لون الدرج فقط',
        'لأن حدود السحب تُصفَّر بعد كل إفلات؛ وتعيين `ReferenceInstance` لقطعة ثابتة يضمن بقاء الحد مقاساً بالنسبة لإطار الدرج دائماً',
        'لجعل الدرج يطير في الهواء',
        'لأن `DragStart` لا يعمل بدونها'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! ربط `ReferenceInstance` بقطعة ثابتة يمنع الدرج من تجاوز حدوده عند إفلاته وسحبه مرة أخرى.',
      wrongHint: 'تذكّر المشكلة التي ظهرت في الدقيقة 28:28 وحلّها الشارح بـ `ReferenceInstance`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي حدث من أحداث `DragDetector` يعمل **بشكل متكرر في كل فريم** طوال فترة سحب اللاعب للجسم؟',
      options: [
        '`DragStart`',
        '`DragContinue`',
        '`DragEnd`',
        '`MouseButton1Click`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `DragStart` عند البداية فقط، `DragEnd` عند الإفلات فقط، أما `DragContinue` فيعمل طوال استمرار السحب.',
      wrongHint: 'تذكّر شرح الأحداث الثلاثة في الدقيقة 33:10!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص DragDetector',
      prompt: 'طابق كل خاصية من الفيديو الحادي والثلاثين بدورها الصحيح:',
      items: [
        { label: 'DragStyle = TranslateLine', answer: 'سحب خطي (1D) على طول محور Axis المحدد فقط' },
        { label: 'DragStyle = TranslatePlane', answer: 'سحب سطحي (2D) على المحورين العموديين على Axis' },
        { label: 'Left Ctrl (Mode Switching)', answer: 'مفتاح التبديل المؤقت بين النمط الأساسي والثانوي أثناء السحب' },
        { label: 'MaxForce & Responsiveness', answer: 'التحكم بقوة وسرعة استجابة السحب الفيزيائي ومنع طيران الجسم' }
      ],
      choices: [
        'سحب خطي (1D) على طول محور Axis المحدد فقط',
        'سحب سطحي (2D) على المحورين العموديين على Axis',
        'مفتاح التبديل المؤقت بين النمط الأساسي والثانوي أثناء السحب',
        'التحكم بقوة وسرعة استجابة السحب الفيزيائي ومنع طيران الجسم'
      ],
      explanation: 'رائع! أتقنت خصائص وأحداث `DragDetector` بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Drawer Limit Check)',
      prompt: `طبّق منطق فحص حدود فتح الدُرج الذي تعلمته في الفيديو الحادي والثلاثين:
- لديك \`local dragX = -5\` و \`local minLimit = -5\`.
- إذا كان \`dragX <= minLimit\`، اطبع \`"Drawer fully opened!"\`.`,
      starterCode: `local dragX = -5
local minLimit = -5

-- تحقق من dragX <= minLimit واطبع "Drawer fully opened!"
`,
      hint: 'if dragX <= minLimit then print("Drawer fully opened!") end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Drawer fully opened!'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! تحققت من حد فتح الدُرج بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Drawer fully opened!"`.' };
      }
    }
  ]
};
