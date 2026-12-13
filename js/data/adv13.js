'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-13'] = {
  id: 'adv-13',
  number: 13,
  title: 'UserInputService — التقاط إدخال اللاعب واكتشاف الأجهزة (InputBegan / KeyCode / IsKeyDown)',
  videoUrl: 'https://www.youtube.com/watch?v=cGpoz-LRaBA',
  summary: 'في الحلقة الثالثة عشرة من مسار المحترفين نتعلّم خدمة **`UserInputService`** (تعمل في **`LocalScript` فقط**!) لالتقاط كل تفاعلات اللاعب من لوحة المفاتيح والماوس والهاتف وذراع التحكم! نغطّي حدثَي **`InputBegan`** و **`InputEnded`**، التمييز بين **`input.KeyCode`** (مفاتيح الكيبورد مثل `Enum.KeyCode.R`) و **`input.UserInputType`** (نقرات الماوس `MouseButton1/2/3` واللمس `Touch` والـ `Gamepad1`)، أهمية المعامل الثاني **`gameProcessedEvent`** لتجاهل الكتابة داخل الشات، اكتشاف جهاز اللاعب عبر **`TouchEnabled` / `GamepadEnabled` / `VREnabled`**، التقاط القفز بـ **`JumpRequest`** مع `Debounce`، والتقاط الضغط المتعدد بـ **`:IsKeyDown()`** والضغط المزدوج (`Double Tap`) بـ `tick()`!',
  sections: [
    {
      heading: '1. `InputBegan` و `InputEnded` و `KeyCode` و `gameProcessedEvent` (00:00 – 11:47)',
      body: `تذكّر القاعدة الأولى: خدمة **\`UserInputService\`** تعمل **على العميل (\`LocalScript\`) فقط** (مثلاً في \`StarterPlayerScripts\` أو \`StarterCharacterScripts\`) ولا تعمل أبداً على السيرفر!
- **\`InputBegan:Connect(function(input, gameProcessedEvent)\`:** يعمل لحظة **الضغط** على أي زر أو مفتاح.
- **\`InputEnded:Connect(function(input, gameProcessedEvent)\`:** يعمل لحظة **إفلات** الزر.
- **المعامل الأول (\`input\`):** كائن يحمل تفاصيل الإدخال، وأهم خاصية فيه للكيبورد هي **\`input.KeyCode\`** (مثل \`Enum.KeyCode.R\` أو \`Enum.KeyCode.E\`).
- **المعامل الثاني (\`gameProcessedEvent\`):** قيمة \`Boolean\` تكون \`true\` إذا كان اللاعب يتفاعل حالياً مع واجهة روبلوكس (مثل الكتابة داخل صندوق الشات!). ==نضع دائماً \`if gameProcessedEvent then return end\`== في بداية الدالة حتى لا تُفعَّل قدرات اللاعب بالخطأ وهو يكتب في الشات!`,
      code: `local UIS = game:GetService("UserInputService")

UIS.InputBegan:Connect(function(input, gameProcessedEvent)
  if gameProcessedEvent then return end -- تجاهل الإدخال أثناء الكتابة في الشات!

  if input.KeyCode == Enum.KeyCode.R then
    print("Player pressed R!")
  end
end)

UIS.InputEnded:Connect(function(input, gameProcessedEvent)
  if gameProcessedEvent then return end
  print("User lifted input:", input.KeyCode)
end)`,
      warningTip: `لا تنسَ أبداً سطر \`if gameProcessedEvent then return end\` داخل \`InputBegan\`؛ بدونه ستعمل مهاراتك في كل مرة يكتب فيها اللاعب حرف \`R\` أو \`E\` في الشات!`
    },
    {
      heading: '2. `UserInputType` واكتشاف جهاز اللاعب (`TouchEnabled` / `GamepadEnabled` / `VREnabled`) (11:48 – 16:56)',
      body: `للالتقاط من خارج لوحة المفاتيح (مثل الماوس أو اللمس أو الكونسول) نستخدم خاصية **\`input.UserInputType\`**:
- \`Enum.UserInputType.MouseButton1\` (الزر الأيسر للماوس)، \`MouseButton2\` (الأيمن)، \`MouseButton3\` (العجلة الوسطى)، \`Touch\` (شاشة لمس)، و \`Gamepad1\` (ذراع تحكم).
- **اكتشاف نوع جهاز اللاعب مباشرة:** بدلاً من انتظار ضغطة، توفّر \`UserInputService\` خصائص \`Boolean\` جاهزة فور دخول اللاعب:
  - **\`UIS.TouchEnabled\`:** هل يلعب على هاتف أو تابلت؟ (مثلاً لإظهار أزرار لمس إضافية).
  - **\`UIS.GamepadEnabled\`:** هل يستخدم ذراع تحكم Xbox/PS؟
  - **\`UIS.VREnabled\`:** هل يستخدم نظارة VR؟`,
      code: `local UIS = game:GetService("UserInputService")

if UIS.TouchEnabled then
  print("Player is on a mobile/touch device!")
end

UIS.InputBegan:Connect(function(input, gp)
  if gp then return end
  if input.UserInputType == Enum.UserInputType.MouseButton1 then
    print("Left Mouse Button clicked!")
  end
end)`,
      gameUse: `اكتشاف \`TouchEnabled\` ضروري لتصميم أزرار تحكم مخصصة للاعبي الهواتف بدلاً من الاعتماد على مفاتيح الكيبورد مثل \`E\` و \`R\` فقط!`
    },
    {
      heading: '3. `JumpRequest` و `:IsKeyDown()` والضغط المزدوج (`Double Tap`) (16:57 – 25:09)',
      body: `ثلاث تقنيات احترافية شائعة جداً في الألعاب:
- **التقاط القفز (\`UIS.JumpRequest\`):** يعمل عند محاولة اللاعب القفز من أي جهاز (مسافة \`Space\` أو زر القفز في الهاتف)، لكنه قد يتكرر عدة مرات في الثانية الواحدة؛ لذلك **نحميه بمتغير \`Debounce\`** (مثل \`isJumping\`).
- **التقاط الضغط المتعدد (\`UIS:IsKeyDown(Enum.KeyCode.Q)\`):** يفحص داخل \`InputBegan\` هل اللاعب **ممسك بمفتاح \`Q\` حالياً** أثناء ضغطه على \`R\` (مثلاً: \`if UIS:IsKeyDown(Enum.KeyCode.Q) and input.KeyCode == Enum.KeyCode.R then ...\`).
- **الضغط المزدوج (\`Double Tap\` مثل الركض بضغط \`W\` مرتين):** نحفظ وقت آخر ضغطة في متغير \`lastTap = tick()\`، وعند الضغطة التالية نتحقق إن كان الفارق الزمني \`tick() - lastTap <= 0.2\` ثانية!`,
      code: `local UIS = game:GetService("UserInputService")
local lastTap = 0

UIS.InputBegan:Connect(function(input, gp)
  if gp then return end

  -- 1. ضغط متعدد (Q + R معاً):
  if UIS:IsKeyDown(Enum.KeyCode.Q) and input.KeyCode == Enum.KeyCode.R then
    print("Combo: Q + R!")
  end

  -- 2. ضغط مزدوج سريع على W (Double Tap):
  if input.KeyCode == Enum.KeyCode.W then
    if tick() - lastTap <= 0.2 then
      print("Double-tapped W (Sprint!)")
    end
    lastTap = tick()
  end
end)`,
      gameUse: `استخدم \`IsKeyDown\` لمهارات الكومبو (\`Shift + Click\` أو \`Ctrl + E\`)، واستخدم \`Double Tap\` للركض السريع (\`Double-Tap W to Sprint\`) أو القفزة المزدوجة (\`Double Jump\`)!`
    }
  ],
  unlocks: [
    {
      id: 'tool-uis-inputbegan',
      name: 'UserInputService (.InputBegan / .InputEnded)',
      category: 'Services',
      desc: 'خدمة محلية (`LocalScript` فقط) لالتقاط ضغط وإفلات الأزرار مع معامل `gameProcessedEvent` لتجاهل الشات.',
      example: 'UIS.InputBegan:Connect(function(input, gp)\n  if gp then return end\n  if input.KeyCode == Enum.KeyCode.E then end\nend)'
    },
    {
      id: 'tool-uis-device',
      name: 'Device Detection (TouchEnabled / GamepadEnabled)',
      category: 'Services',
      desc: 'خصائص `Boolean` في `UserInputService` لاكتشاف نوع جهاز اللاعب وتخصيص الواجهة والتحكم له.',
      example: 'if UIS.TouchEnabled then showMobileButtons() end'
    },
    {
      id: 'tool-uis-iskeydown',
      name: 'UIS:IsKeyDown() & Double Tap Pattern',
      category: 'Patterns',
      desc: 'فحص استمرار الضغط على مفتاح لعمل كومبو، واستخدام الفارق الزمني `tick()` لاكتشاف الضغط المزدوج (`Double Tap`).',
      example: 'if UIS:IsKeyDown(Enum.KeyCode.Q) and input.KeyCode == Enum.KeyCode.R then end'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أين يجب أن تكتب الكود الذي يستخدم `UserInputService`؟',
      options: [
        'داخل `Script` في `ServerScriptService` فقط',
        'داخل `LocalScript` على العميل فقط (مثل `StarterPlayerScripts` أو `StarterCharacterScripts`)',
        'داخل `ServerStorage`',
        'داخل `Lighting`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `UserInputService` خدمة محلية تعمل في `LocalScript` على جهاز اللاعب فقط.',
      wrongHint: 'تذكّر ما شدّد عليه الشارح في الدقيقة 3:14 قبل إنشاء السكريبت!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما فائدة كتابة `if gameProcessedEvent then return end` في بداية حدث `UserInputService.InputBegan`؟',
      options: [
        'تجاهل ضغطات الأزرار عندما يكون اللاعب يتفاعل مع واجهة روبلوكس (مثل الكتابة داخل صندوق الشات)',
        'إيقاف اللعبة بالكامل',
        'زيادة سرعة اللاعب',
        'حذف لوحة المفاتيح'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! `gameProcessedEvent` تمنع تفعيل مهاراتك بالخطأ أثناء كتابة اللاعب في الشات أو النقر على واجهات النظام.',
      wrongHint: 'تذكّر مثال كتابة كلمة `"Rat"` في الشات في الدقيقة 9:17!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'تريد التحقق داخل `InputBegan` هل اللاعب ممسك حالياً بمفتاح `Q` أثناء ضغطه على `R`. أي دالة تستخدم؟',
      options: [
        '`UIS:IsKeyDown(Enum.KeyCode.Q)`',
        '`UIS.TouchEnabled`',
        '`UIS.JumpRequest`',
        '`input.UserInputType`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `UIS:IsKeyDown(Enum.KeyCode.Q)` تُرجع `true` إذا كان مفتاح `Q` مضغوطاً حالياً.',
      wrongHint: 'تذكّر الدالة التي شرحها الفيديو في الدقيقة 19:39 لالتقاط عدة مفاتيح معاً!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص وأحداث UserInputService',
      prompt: 'طابق كل عنصر من الفيديو الثالث عشر بدوره الصحيح:',
      items: [
        { label: 'input.KeyCode == Enum.KeyCode.R', answer: 'فحص ضغط مفتاح محدد على لوحة المفاتيح' },
        { label: 'input.UserInputType == Enum.UserInputType.MouseButton1', answer: 'فحص النقر بالزر الأيسر للماوس' },
        { label: 'UIS.TouchEnabled', answer: 'اكتشاف هل يلعب المستخدم على هاتف أو جهاز لمس' },
        { label: 'UIS.JumpRequest', answer: 'التقاط محاولة اللاعب القفز (ويُفضّل حمايته بـ Debounce)' }
      ],
      choices: [
        'فحص ضغط مفتاح محدد على لوحة المفاتيح',
        'فحص النقر بالزر الأيسر للماوس',
        'اكتشاف هل يلعب المستخدم على هاتف أو جهاز لمس',
        'التقاط محاولة اللاعب القفز (ويُفضّل حمايته بـ Debounce)'
      ],
      explanation: 'رائع! أتقنت `UserInputService` واكتشاف الأجهزة والإدخالات.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (UserInputService)',
      prompt: `طبّق ما تعلمته في الفيديو الثالث عشر:
- اجلب \`UserInputService\` عبر \`game:GetService("UserInputService")\`.
- اربط \`UIS.InputBegan:Connect(function(input, gameProcessedEvent) ... end)\`.
- تجاهل الإدخال إذا كان \`gameProcessedEvent\` صحيحاً، وإذا كان \`input.KeyCode == Enum.KeyCode.E\` اطبع \`"Pressed E!"\`.`,
      starterCode: `local UIS = game:GetService("UserInputService")

-- اربط UIS.InputBegan وتجاهل gameProcessedEvent واطبع "Pressed E!" عند ضغط Enum.KeyCode.E
`,
      hint: 'UIS.InputBegan:Connect(function(input, gp) if gp then return end if input.KeyCode == Enum.KeyCode.E then print("Pressed E!") end end)',
      validate: (res) => {
        if (res.services.UserInputService && res.services.UserInputService._pressKey) {
          res.services.UserInputService._pressKey('E');
        }
        const ok = res.outputs.some(s => String(s).includes('Pressed E!'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! التقطت مفتاح `E` عبر `UserInputService.InputBegan` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من ربط `UIS.InputBegan` وفحص `input.KeyCode == Enum.KeyCode.E` وطباعة `"Pressed E!"`.' };
      }
    }
  ]
};
