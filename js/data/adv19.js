'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-19'] = {
  id: 'adv-19',
  number: 19,
  title: 'Badges — الأوسمة والإنجازات (BadgeService & pcall)',
  videoUrl: 'https://www.youtube.com/watch?v=eYHgLbrCiTM',
  summary: 'في الحلقة التاسعة عشرة من مسار المحترفين نتعلّم نظام **الأوسمة والإنجازات (`Badges`)** عبر خدمة **`BadgeService`** (تعمل على **السيرفر `Script` فقط** بعد نشر اللعبة)! نغطّي إنشاء الأوسمة من `Game Settings > Monetization` ونسخ الـ **`BadgeId`**، منح الوسام للاعب بـ **`AwardBadge(userId, badgeId)`**، التحقق المسبق من امتلاك اللاعب للوسام عبر **`UserHasBadgeAsync(userId, badgeId)`**، جلب معلومات الوسام (`Name`, `Description`, `IsEnabled`, `IconImageId`) عبر **`GetBadgeInfoAsync(badgeId)`**، وإتقان **طريقتَي كتابة `pcall()`** (الدالة المجهولة مقابل تمرير الدالة بالنقطة مع الكائن: `pcall(BadgeService.AwardBadge, BadgeService, player.UserId, badgeId)`)!',
  sections: [
    {
      heading: '1. إنشاء الأوسمة ومنحها والتحقق منها (`AwardBadge` & `UserHasBadgeAsync`) (00:00 – 09:00)',
      body: `الأوسمة (\`Badges\`) هي إنجازات تظهر في ملف اللاعب الشخصي على روبلوكس، وتتطلب أن تكون لعبتك **منشورة (\`Published\`)**:
- **إنشاء وسام:** من \`Game Settings > Monetization > Badges\` (أول 5 أوسمة مجانية لكل لعبة، ثم 100 Robux لكل وسام إضافي)، ثم ننسخ رقم الوسام (**\`BadgeId\`**) من النقاط الثلاث (\`Copy ID to Clipboard\`).
- **منح الوسام من السيرفر (\`ServerScriptService\`):**
  - **\`BadgeService:AwardBadge(player.UserId, badgeId)\`:** يمنح الوسام للاعب ويُظهر إشعاراً في أسفل يمين الشاشة.
- **التحقق المسبق قبل المنح:** لتجنّب محاولة منح الوسام في كل مرة يدخل فيها اللاعب، نفحص أولاً بـ **\`BadgeService:UserHasBadgeAsync(player.UserId, badgeId)\`** (ترجع \`true\` أو \`false\`).`,
      code: `local BadgeService = game:GetService("BadgeService")
local badgeId = 2124567890

game.Players.PlayerAdded:Connect(function(player)
  local hasBadge = BadgeService:UserHasBadgeAsync(player.UserId, badgeId)
  if not hasBadge then
    BadgeService:AwardBadge(player.UserId, badgeId)
  else
    print(player.Name .. " already has the badge!")
  end
end)`,
      gameUse: `تُستخدم الأوسمة لتحفيز اللاعبين: وسام الترحيب عند أول دخول (\`Welcome Badge\`)، إنهاء مراحل الـ Obby الصعبة، أو هزيمة الزعيم الأول!`
    },
    {
      heading: '2. جلب معلومات الوسام (`GetBadgeInfoAsync`) (09:01 – 11:53)',
      body: `يمكنك قراءة تفاصيل أي وسام برمجياً داخل لعبتك عبر **\`BadgeService:GetBadgeInfoAsync(badgeId)\`** التي تُرجع **جدولاً (\`Table\`)** يحتوي على 4 خصائص رئيسية:
- **\`badgeInfo.Name\`:** اسم الوسام.
- **\`badgeInfo.Description\`:** وصف الوسام.
- **\`badgeInfo.IsEnabled\`:** قيمة \`Boolean\` تحدد هل الوسام مفعّل ويمكن للاعبين الحصول عليه حالياً أم لا.
- **\`badgeInfo.IconImageId\`:** معرّف صورة أيقونة الوسام (لعرضها في واجهة الإنجازات مثلاً!).`,
      code: `local badgeInfo = BadgeService:GetBadgeInfoAsync(badgeId)
print("Name:", badgeInfo.Name)
print("Description:", badgeInfo.Description)
print("Enabled:", badgeInfo.IsEnabled)
print("Icon ID:", badgeInfo.IconImageId)`,
      techTip: `تحقّق دائماً من \`badgeInfo.IsEnabled\` قبل منح الوسام حتى لا يحاول السيرفر منح وسام معطّل!`
    },
    {
      heading: '3. طريقتا كتابة `pcall()` وتأمين كود الأوسمة بالكامل (11:54 – 23:30)',
      body: `لأن كل دوال \`BadgeService\` تتواصل مع سيرفرات روبلوكس عبر الشبكة، يجب تغليفها دائماً بـ **\`pcall()\`**. إليك الطريقتان لكتابة \`pcall()\`:
- **الطريقة الأولى (دالة مجهولة — Anonymous Function):**
  \`local ok, result = pcall(function() return BadgeService:UserHasBadgeAsync(player.UserId, badgeId) end)\`
- **الطريقة الثانية (المختصرة — تمرير الدالة بالنقطة \`.\` + الكائن + المعاملات):**
  \`local ok, err = pcall(BadgeService.AwardBadge, BadgeService, player.UserId, badgeId)\`
  - ==انتبه للفرق المهم:== نستخدم **النقطة (\`.\`)** وليس النقطتين (\`:\`) لأننا نمرّر مرجع الدالة نفسها ولا نستدعيها، ثم نمرّر \`BadgeService\` كمعامل ثانٍ (ليحلّ محل \`self\`) متبوعاً بباقي المعاملات!`,
      code: `local BadgeService = game:GetService("BadgeService")
local badgeId = 2124567890

game.Players.PlayerAdded:Connect(function(player)
  local infoOk, badgeInfo = pcall(BadgeService.GetBadgeInfoAsync, BadgeService, badgeId)
  if not infoOk or not badgeInfo.IsEnabled then return end

  local checkOk, hasBadge = pcall(BadgeService.UserHasBadgeAsync, BadgeService, player.UserId, badgeId)
  if checkOk and not hasBadge then
    local awardOk, err = pcall(BadgeService.AwardBadge, BadgeService, player.UserId, badgeId)
    if not awardOk then
      warn("Failed to award badge:", err)
    end
  end
end)`,
      gameUse: `الطريقة الثانية لـ \`pcall\` أنظف وأسرع في الذاكرة لأنها لا تنشئ دالة جديدة (\`Closure\`) في كل مرة يُستدعى فيها الحدث!`
    }
  ],
  unlocks: [
    {
      id: 'tool-badgeservice-award',
      name: 'BadgeService (:AwardBadge / :UserHasBadgeAsync)',
      category: 'Services',
      desc: 'منح الأوسمة للاعبين والتحقق من امتلاكهم لها عبر `player.UserId` و `badgeId` من السيرفر.',
      example: 'if not BadgeService:UserHasBadgeAsync(player.UserId, id) then\n  BadgeService:AwardBadge(player.UserId, id)\nend'
    },
    {
      id: 'tool-badgeservice-info',
      name: 'BadgeService:GetBadgeInfoAsync(badgeId)',
      category: 'Services',
      desc: 'جلب جدول معلومات الوسام (`Name`, `Description`, `IsEnabled`, `IconImageId`) لعرضها أو فحص تفعيلها.',
      example: 'local info = BadgeService:GetBadgeInfoAsync(badgeId)\nprint(info.Name, info.IsEnabled)'
    },
    {
      id: 'tool-pcall-method-syntax',
      name: 'pcall(Service.Method, Service, args...)',
      category: 'Patterns',
      desc: 'الطريقة المختصرة لكتابة `pcall` بتمرير الدالة بالنقطة `.` ثم الكائن نفسه كمعامل ثانٍ متبوعاً بالمعاملات.',
      example: 'local ok, err = pcall(BadgeService.AwardBadge, BadgeService, player.UserId, badgeId)'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'ما هي الدالة الصحيحة في `BadgeService` للتحقق مما إذا كان اللاعب يمتلك الوسام مسبقاً قبل منحه إياه؟',
      options: [
        '`BadgeService:AwardBadge(userId, badgeId)`',
        '`BadgeService:UserHasBadgeAsync(userId, badgeId)`',
        '`BadgeService:GetBadgeInfoAsync(badgeId)`',
        '`BadgeService:HasTag(userId, badgeId)`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `UserHasBadgeAsync(userId, badgeId)` تُرجع `true` إذا كان اللاعب يملك الوسام مسبقاً و `false` إذا لم يملكه.',
      wrongHint: 'تذكّر القسم "Checking for Earned Badge" في الدقيقة 7:10!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في الطريقة الثانية المختصرة لكتابة `pcall` لدوال الخدمات، أي صيغة هي الصحيحة؟',
      options: [
        '`pcall(BadgeService:AwardBadge, player.UserId, badgeId)`',
        '`pcall(BadgeService.AwardBadge, BadgeService, player.UserId, badgeId)`',
        '`pcall(BadgeService.AwardBadge(), badgeId)`',
        '`pcall(player.UserId, BadgeService.AwardBadge)`'
      ],
      correctIndex: 1,
      explanation: 'ممتاز! نستخدم النقطة `.` لتمرير مرجع الدالة دون استدعائها، ثم نمرّر `BadgeService` كمعامل ثانٍ، ثم باقي المعاملات.',
      wrongHint: 'تذكّر التصحيح المهم الذي أوضحه الشارح في الدقيقة 17:54 حول النقطة `.` مقابل النقطتين `:`!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'أي خاصية داخل الجدول المُرجَع من `BadgeService:GetBadgeInfoAsync(badgeId)` تخبرنا هل الوسام مفعّل ويمكن منحه حالياً؟',
      options: [
        '`badgeInfo.Name`',
        '`badgeInfo.IconImageId`',
        '`badgeInfo.IsEnabled`',
        '`badgeInfo.Description`'
      ],
      correctIndex: 2,
      explanation: 'صحيح! `badgeInfo.IsEnabled` تُرجع `true` إذا كان الوسام مفعّلاً ومتاحاً للمنح.',
      wrongHint: 'تذكّر الخصائص الأربع لـ `badgeInfo` في الدقيقة 11:29!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق دوال وخصائص BadgeService',
      prompt: 'طابق كل عنصر من الفيديو التاسع عشر بدوره الصحيح:',
      items: [
        { label: 'AwardBadge(userId, badgeId)', answer: 'منح الوسام للاعب وإظهار إشعار الإنجاز' },
        { label: 'UserHasBadgeAsync(userId, badgeId)', answer: 'التحقق (true/false) هل يمتلك اللاعب الوسام مسبقاً' },
        { label: 'GetBadgeInfoAsync(badgeId)', answer: 'جلب جدول يحتوي Name و Description و IsEnabled و IconImageId' },
        { label: 'pcall(fn, ...)', answer: 'تنفيذ الطلب الشبكي بأمان ومنع توقف السكريبت عند حدوث خطأ' }
      ],
      choices: [
        'منح الوسام للاعب وإظهار إشعار الإنجاز',
        'التحقق (true/false) هل يمتلك اللاعب الوسام مسبقاً',
        'جلب جدول يحتوي Name و Description و IsEnabled و IconImageId',
        'تنفيذ الطلب الشبكي بأمان ومنع توقف السكريبت عند حدوث خطأ'
      ],
      explanation: 'رائع! أتقنت خدمة `BadgeService` وطريقتَي كتابة `pcall()`.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (pcall & Badge Logic)',
      prompt: `طبّق طريقة \`pcall\` التي تعلمتها في الفيديو التاسع عشر:
- لديك دالة \`local function award(name, id) return name .. " got badge #" .. id end\`.
- استدعِها عبر \`local ok, msg = pcall(award, "Hero", 99)\`.
- إذا كان \`ok\` صحيحاً، اطبع \`msg\`.`,
      starterCode: `local function award(name, id)
  return name .. " got badge #" .. id
end

-- استدعِ award عبر pcall مع تمرير "Hero" و 99 ثم اطبع msg إذا نجحت
`,
      hint: 'local ok, msg = pcall(award, "Hero", 99) if ok then print(msg) end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Hero got badge #99'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت `pcall(fn, args...)` بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من استدعاء `pcall(award, "Hero", 99)` وطباعة `"Hero got badge #99"`.' };
      }
    }
  ]
};
