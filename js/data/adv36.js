'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-36'] = {
  id: 'adv-36',
  number: 36,
  title: 'Physics — الفيزياء والمحرّكات والقيود والمقذوفات (LinearVelocity / AlignPosition / Ragdoll)',
  videoUrl: 'https://www.youtube.com/watch?v=0Dt-Ab8czPw',
  summary: 'في الحلقة السادسة والثلاثين من مسار المحترفين نتعلّم **الفيزياء في روبلوكس (`Physics`)** وتطبيقاتها العملية: من الخصائص الأساسية (**`Anchored`**, **`workspace.Gravity`** = `196.2`، والتجميعات **`Assemblies`** والقوة **`Force`** والدوران **`Torque`**) إلى **مُحرّكات الحركة (`Mover Constraints`)** مثل **`LinearVelocity`**, **`AngularVelocity`**, **`AlignPosition`**, و **`AlignOrientation`** (لبناء نظام تتبّع حيوان أليف `Pet Follow` مثلاً)، والقيود الميكانيكية (**`RopeConstraint`**, **`BallSocketConstraint`**, و **`WeldConstraint`** لبناء نظام **`Ragdoll`** عند الموت مع تعطيل `BreakJointsOnDeath`)، وصولاً إلى برمجة **حركة المقذوفات (`Projectile Motion`)** على السيرفر عبر `RunService.Heartbeat` وحساب `stepVelocity` و `stepDisplacement` مع إتلاف المقذوف عند بلوغ `maxDistance`!',
  sections: [
    {
      heading: '1. أساسيات الفيزياء ومُحرّكات الحركة (`LinearVelocity`, `AngularVelocity`, `AlignPosition`, `AlignOrientation`) (00:00 – 11:08)',
      body: `يعتمد محرك الفيزياء في روبلوكس على \`Anchored\`، و \`workspace.Gravity\` (الافتراضي \`196.2\`، وعند جعله \`0\` تنعدم الجاذبية)، ومفهوم **التجميع (\`Assembly\` — مثل هيكل \`R15\` الذي يمثل تجميعاً واحداً مترابطاً)**، و **\`Force\` (القوة الخطية)** مقابل **\`Torque\` (عزم الدوران)**:
- **\`LinearVelocity\`:** يطبّق قوة على \`Attachment\` للحفاظ على **سرعة خطية ثابتة** (\`VectorVelocity\`) في اتجاه أو مستوى أو فضاء 3D.
- **\`AngularVelocity\`:** يطبّق عزم دوران (\`AngularVelocity\` مع \`MaxTorque\` كافٍ) لـ **تدوير الجسم باستمرار** حول محور معيّن.
- **\`AlignPosition\` و \`AlignOrientation\`:** يقرّبان أو يطابقان موقع واتجاه \`Attachment\` (في وضع \`TwoAttachment\` بين مرفقَين أو \`OneAttachment\` نحو هدف محدّد في السكريبت)!`,
      code: `-- مثال LinearVelocity على AttachmentZero:
local part = script.Parent
local att = Instance.new("Attachment", part)
att.Name = "Attachment0"

local lv = Instance.new("LinearVelocity", part)
lv.Attachment0 = att
lv.VectorVelocity = Vector3.new(50, 0, 0)`,
      gameUse: `استخدم \`AlignPosition\` و \`AlignOrientation\` في وضع \`OneAttachment\` لتحريك الأجسام بسلاسة نحو هدف متغير دون الحاجة لكتابة فيزياء يدوية!`
    },
    {
      heading: '2. تتبّع الحيوان الأليف (`Pet Follow`) + القيود الميكانيكية ونظام `Ragdoll` (11:09 – 21:54)',
      body: `تطبيقات عملية قوية للقيود والمرفقات:
- **نظام تتبّع الحيوان الأليف (\`Pet Follow\`):** نضع \`Attachment\` و \`AlignPosition\` و \`AlignOrientation\` (بوضع \`OneAttachment\`) داخل الـ \`Pet\`، وفي حلقة \`RunService.Heartbeat\` نحدّث هدف الموقع خلف وإلى يمين اللاعب باستخدام \`LookVector\` و \`RightVector\`، وهدف الاتجاه إلى \`hrp.CFrame\`!
- **القيود الميكانيكية (\`Mechanical Constraints\`) ونظام \`Ragdoll\`:**
  - قيود مثل \`RopeConstraint\` تربط التجميعات بقيود ميكانيكية.
  - لبناء **\`Ragdoll\`** عند موت اللاعب: نضبط \`humanoid.BreakJointsOnDeath = false\` حتى لا تتفكك الأجزاء، ونستبدل مفاصل \`Motor6D\` بـ **\`BallSocketConstraint\`** (الذي يسمح بالدوران الحر مع تثبيت نقطة الالتقاء)، مع استخدام **\`WeldConstraint\`** للعنق (\`Neck\`) حتى لا تترنّح الكاميرا المرتبطة بالرأس بشكل مزعج!`,
      code: `-- حساب موقع خلف اللاعب (3 ستادز) وإلى يمينه (3 ستادز):
local goalPos = hrp.Position - (hrp.CFrame.LookVector * 3) + (hrp.CFrame.RightVector * 3)
alignPos.Position = goalPos
alignOri.CFrame = hrp.CFrame`,
      warningTip: `في نظام \`Ragdoll\`، اربط الرقبة (\`Neck\`) بـ \`WeldConstraint\` بدلاً من \`BallSocketConstraint\` لتجنّب اهتزاز الكاميرا العنيف مع الرأس!`
    },
    {
      heading: '3. برمجة حركة المقذوفات (`Projectile Motion` عبر `Heartbeat`) (21:55 – 43:03)',
      body: `لإطلاق مقذوف (مثل \`Fireball\`) بمسار قوسي طبيعي تحت تأثير الجاذبية على السيرفر:
1. نرسل \`mouse.Hit.Position\` من \`LocalScript\` في \`Tool\` عبر \`RemoteEvent\` إلى السيرفر.
2. نحسب \`direction = (mousePos - origin).Unit\` و \`gravity = Vector3.new(0, -workspace.Gravity * gravityMultiplier, 0)\` و \`velocity = direction * speed\`.
3. في كل فريم عبر \`RunService.Heartbeat:Connect(function(dt)\`)\`:
   - نحدث سرعة الخطوة: **\`local stepVel = velocity + gravity * dt\`**.
   - نحسب الإزاحة المتوسطة: **\`local stepDisp = ((velocity + stepVel) / 2) * dt\`**.
   - نحدّث \`velocity = stepVel\`، وننقل \`projectile.CFrame = CFrame.new(nextPos, nextPos + velocity.Unit)\`، ونجمع \`totalDist += stepDisp.Magnitude\`.
   - عندما تصل **\`totalDist >= maxDistance\`** (مثلاً \`250\` ستاداً)، نستدعي **\`projectile:Destroy()\`** ونفصل الاتصال **\`conn:Disconnect()\`**!`,
      code: `local stepVelocity = velocity + (gravity * dt)
local stepDisplacement = ((velocity + stepVelocity) / 2) * dt
velocity = stepVelocity

local nextPosition = currentPosition + stepDisplacement
projectile.CFrame = CFrame.new(nextPosition, nextPosition + velocity.Unit)
currentPosition = nextPosition
totalDistance += stepDisplacement.Magnitude

if totalDistance >= maxDistance then
  projectile:Destroy()
  connection:Disconnect()
end`,
      techTip: `ضرب \`gravity\` في معامل (\`gravityMultiplier\` مثل \`0.25\`) يتيح لك التحكم بدرجة انحناء قوس المقذوف ومداه!`
    }
  ],
  unlocks: [
    {
      id: 'tool-mover-constraints',
      name: 'Mover Constraints (LinearVelocity / AngularVelocity / AlignPosition / AlignOrientation)',
      category: 'Instances',
      desc: 'مُحرّكات فيزيائية تعمل على `Attachment` لتطبيق سرعة خطية أو دورانية أو محاذاة موقع واتجاه جسم.',
      example: 'lv.VectorVelocity = Vector3.new(0, 0, -100)'
    },
    {
      id: 'tool-ragdoll-ballsocket',
      name: 'BallSocketConstraint & BreakJointsOnDeath = false (Ragdoll)',
      category: 'Patterns',
      desc: 'بناء تأثير سقوط حر واقعي (`Ragdoll`) للشخصية عند الموت مع تثبيت الرقبة بـ `WeldConstraint`.',
      example: 'humanoid.BreakJointsOnDeath = false'
    },
    {
      id: 'tool-projectile-motion',
      name: 'Projectile Motion via Heartbeat (dt + stepDisplacement)',
      category: 'Patterns',
      desc: 'محاكاة قوس المقذوفات بالجاذبية و `deltaTime` مع إتلاف المقذوف وفصل الاتصال عند بلوغ `maxDistance`.',
      example: 'totalDistance += stepDisplacement.Magnitude'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي القيمة الافتراضية لجاذبية العالم (`workspace.Gravity`) في روبلوكس؟',
      options: [
        '`196.2`',
        '`9.81`',
        '`100`',
        '`0`'
      ],
      correctIndex: 0,
      explanation: 'صحيح! القيمة الافتراضية لـ `workspace.Gravity` في روبلوكس هي `196.2` ستد/ثانية².',
      wrongHint: 'تذكّر ما ذكره الشارح عند اختبار انعدام الجاذبية في الدقيقة 3:05!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام الـ `Ragdoll` عند موت الشخصية، لماذا نستخدم `WeldConstraint` للعنق (`Neck`) بينما نستخدم `BallSocketConstraint` لبقية المفاصل؟',
      options: [
        'لمنع اهتزاز وترنّح الكاميرا المرتبطة بالرأس بشكل مزعج أثناء السقوط',
        'لأن `BallSocketConstraint` لا يعمل إلا على الأرجل',
        'لجعل الشخصية تطير للأعلى',
        'لأن `WeldConstraint` يحذف الرأس'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! تثبيت العنق بـ `WeldConstraint` يمنع دوران الرأس العشوائي الذي يزعج كاميرا اللاعب في الـ Ragdoll.',
      wrongHint: 'تذكّر شرح حالة العنق (`Neck`) في الدقيقة 21:08!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام المقذوفات (`Projectile Motion`) عبر `RunService.Heartbeat`، ماذا نفعل عندما تصبح `totalDistance >= maxDistance`؟',
      options: [
        'نستدعي `projectile:Destroy()` ونفصل اتصال `Heartbeat` عبر `connection:Disconnect()`',
        'نزيد `maxDistance` إلى مليون',
        'نُعيد تشغيل السيرفر',
        'نُخفي المقذوف دون حذفه أو فصل الاتصال'
      ],
      correctIndex: 0,
      explanation: 'صحيح! نحذف المقذوف بـ `:Destroy()` ونفصل اتصال `Heartbeat` بـ `:Disconnect()` لمنع تسريب الذاكرة والأداء.',
      wrongHint: 'تذكّر نهاية حلقة `Heartbeat` في الدقيقة 36:06!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات الفيزياء والقيود',
      prompt: 'طابق كل أداة أو مفهوم من الفيديو السادس والثلاثين بدوره الصحيح:',
      items: [
        { label: 'LinearVelocity', answer: 'الحفاظ على سرعة خطية ثابتة لمرفق Attachment في اتجاه أو فضاء محدد' },
        { label: 'AngularVelocity', answer: 'تطبيق عزم دوران مستمر لتدوير الجسم حول محور معيّن' },
        { label: 'AlignPosition & AlignOrientation', answer: 'مطابقة موقع واتجاه مرفق مع هدف أو مرفق آخر (مثل Pet Follow)' },
        { label: '(mousePos - origin).Unit', answer: 'استخراج متجه الاتجاه الموحّد (طوله 1) دون الاعتماد على المسافة' }
      ],
      choices: [
        'الحفاظ على سرعة خطية ثابتة لمرفق Attachment في اتجاه أو فضاء محدد',
        'تطبيق عزم دوران مستمر لتدوير الجسم حول محور معيّن',
        'مطابقة موقع واتجاه مرفق مع هدف أو مرفق آخر (مثل Pet Follow)',
        'استخراج متجه الاتجاه الموحّد (طوله 1) دون الاعتماد على المسافة'
      ],
      explanation: 'رائع! أتقنت مُحرّكات الحركة والقيود وحسابات المقذوفات في روبلوكس.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Projectile Direction & Range)',
      prompt: `طبّق حساب اتجاه ومدى المقذوف الذي تعلمته في الفيديو السادس والثلاثين:
- لديك \`local origin = Vector3.new(0, 0, 0)\` و \`local target = Vector3.new(0, 0, -10)\` و \`local speed = 100\`.
- احسب \`local dir = (target - origin).Unit\` و \`local vel = dir * speed\`.
- اطبع \`"Vel Z: " .. vel.Z\` (\`"Vel Z: -100"\`).`,
      starterCode: `local origin = Vector3.new(0, 0, 0)
local target = Vector3.new(0, 0, -10)
local speed = 100

-- احسب dir = (target - origin).Unit ثم vel = dir * speed واطبع "Vel Z: -100"
`,
      hint: 'local dir = (target - origin).Unit local vel = dir * speed print("Vel Z: " .. vel.Z)',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Vel Z: -100'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! حسبت متجه الاتجاه الموحّد وسرعة المقذوف بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Vel Z: -100"`.' };
      }
    }
  ]
};
