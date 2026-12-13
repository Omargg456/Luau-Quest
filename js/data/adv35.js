'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-35'] = {
  id: 'adv-35',
  number: 35,
  title: 'Pathfinding — الذكاء الاصطناعي وتوجيه الشخصيات (PathfindingService & Modifiers)',
  videoUrl: 'https://www.youtube.com/watch?v=ckA4fVkAjIA',
  summary: 'في الحلقة الخامسة والثلاثين من مسار المحترفين نتعلّم خدمة **`PathfindingService`** لتوجيه الشخصيات (**`NPCs`**) بذكاء من نقطة البداية إلى الهدف مع **تجاوز العقبات والجدران والحواجز تلقائياً**! نغطّي إنشاء المسار بـ **`CreatePath(agentParams)`** وحسابه داخل **`pcall()`** عبر **`path:ComputeAsync(startPos, endPos)`** مع فحص **`path.Status == Enum.PathStatus.Success`**، استخراج نقاط المسار (**`Waypoints`**) بـ **`path:GetWaypoints()`** وتحريك الشخصية بـ **`humanoid:MoveTo()`** و **`MoveToFinished:Wait()`**، دعم **القفز (`Waypoint.Action == Enum.PathWaypointAction.Jump`)** و **التسلّق (`AgentCanClimb = true`)** وضبط **`AgentRadius` / `AgentHeight`**، توجيه قرارات الذكاء الاصطناعي بـ **معدّلات المسار (`Costs` للمواد + كائن `PathfindingModifier` و `Label`)**، وبناء نظام **NPC يطارد أقرب لاعب داخل نطاق محدد (`Magnitude` + `table.sort`)**!',
  sections: [
    {
      heading: '1. حساب المسار وتحريك الـ NPC مع القفز والتسلّق (`CreatePath`, `ComputeAsync`, `GetWaypoints`) (00:00 – 16:42)',
      body: `إذا استخدمت \`humanoid:MoveTo()\` مباشرة فسيصطدم الـ NPC بالجدار ويتوقف؛ أما **\`PathfindingService\`** فتحسب أقصر مسار ذكي مكوّن من نقاط متتالية (**\`Waypoints\`**) لتجاوز العقبات:
1. نُنشئ مساراً عبر **\`PathfindingService:CreatePath(params)\`** حيث نضبط خصائص الوكيل (\`AgentRadius\`, \`AgentHeight\`, \`AgentCanJump = true\`, \`AgentCanClimb = true\`).
2. نحسب المسار داخل **\`pcall()\`** عبر **\`path:ComputeAsync(npc.PrimaryPart.Position, goalPart.Position)\`**.
3. ==مهم جداً:== نتحقق من شرطين معاً: **\`if success and path.Status == Enum.PathStatus.Success then\`** (لأن \`pcall\` قد ينجح لكن المسار نفسه يفشل لعدم وجود طريق!).
4. نمرّ على **\`path:GetWaypoints()\`**: لكل \`waypoint\` نستدعي \`humanoid:MoveTo(waypoint.Position)\`، وإذا كان **\`waypoint.Action == Enum.PathWaypointAction.Jump\`** نضبط **\`humanoid.Jump = true\`**، ثم ننتظر الوصول عبر **\`humanoid.MoveToFinished:Wait()\`**!`,
      code: `local PathfindingService = game:GetService("PathfindingService")
local npc = script.Parent
local humanoid = npc:WaitForChild("Humanoid")
local goalPart = workspace:WaitForChild("GoalPart")

local path = PathfindingService:CreatePath({
  AgentRadius = 3,
  AgentHeight = 5,
  AgentCanJump = true,
  AgentCanClimb = true
})

local ok, err = pcall(function()
  path:ComputeAsync(npc.PrimaryPart.Position, goalPart.Position)
end)

if ok and path.Status == Enum.PathStatus.Success then
  for _, waypoint in pairs(path:GetWaypoints()) do
    humanoid:MoveTo(waypoint.Position)
    if waypoint.Action == Enum.PathWaypointAction.Jump then
      humanoid.Jump = true
    end
    humanoid.MoveToFinished:Wait()
  end
else
  warn("Path failed:", err)
end`,
      warningTip: `لا تكتفِ بفحص \`if success then\` بعد \`pcall\`؛ افحص دائماً \`and path.Status == Enum.PathStatus.Success\` للتأكد من إيجاد طريق فعلي!`
    },
    {
      heading: '2. معدّلات المسار الذكية (`Costs` للمواد + `PathfindingModifier` و `Label`) (16:43 – 25:20)',
      body: `ماذا لو كان أقصر طريق يمرّ فوق **حمم بركانية (\`Neon\`)** أو **منطقة خطر**؟ نوجّه الـ NPC لاتخاذ قرارات أذكى عبر جدول **\`Costs\`** داخل \`CreatePath()\`:
- **تكلفة المواد (\`Material Costs\`):** القيمة الافتراضية لكل مادة هي \`1\`. فإذا ضبطنا \`Costs = { Wood = 1, Neon = 100 }\`، سيتجنب الـ NPC الحمم (\`Neon\`) ويختار الجسر الخشبي (\`Wood\`) — ويمكن زيادة \`AgentRadius = 4\` لإبعاده أفقياً عن حافة الحمم!
- **مناطق غير قابلة للمشي أو اختيار باب محدد (\`PathfindingModifier\`):** نُدرج كائن **\`PathfindingModifier\`** داخل أي \`Part\` (مثل منطقة خطر أو باب) ونعطيه اسماً في خاصية **\`Label\`** (مثلاً \`"DangerZone"\` أو \`"Door1"\` و \`"Door2"\`)، ثم نحدّد تكلفته في جدول \`Costs\`:
  - تكلفة ضخمة (مثل \`DangerZone = 1000\` أو \`math.huge\`) تجعل الـ NPC يلتف حول المنطقة بالكامل!
  - تكلفة أقل لأحد البابين (مثلاً \`Door1 = 10, Door2 = 5\`) تجعل الـ NPC يفضّل \`Door2\` حتى لو لم يكن الأقصر!`,
      code: `local path = PathfindingService:CreatePath({
  AgentRadius = 4,
  AgentCanJump = true,
  Costs = {
    Wood = 1,
    Neon = 100,
    DangerZone = 1000,
    Door1 = 10,
    Door2 = 5
  }
})`,
      gameUse: `استخدم \`PathfindingModifier\` + \`Costs\` لتوجيه الأعداء لتجنّب الفخاخ والحمم، أو لتفضيل الطرق الممهّدة والأبواب المفتوحة!`
    },
    {
      heading: '3. بناء نظام مطاردة أقرب لاعب (`Magnitude` + `table.sort`) (25:21 – 34:29)',
      body: `لجعل الـ NPC يطارد **أقرب لاعب** داخل نطاق محدد (مثلاً \`RANGE = 50\` ستادز):
- **حساب المسافة بـ \`Magnitude\`:** نطرح موقعَي الشخصيتين ونأخذ طول المتجه: **\`local dist = (playerPos - npcPos).Magnitude\`**.
- نمرّ على جميع اللاعبين، وكل لاعب مسافته \`<= RANGE\` نضيفه إلى جدول \`magnitudes\` على شكل \`{ dist, player }\`.
- نرتّب الجدول تصاعدياً عبر **\`table.sort(magnitudes, function(a, b) return a[1] < b[1] end)\`** فيصبح أقرب لاعب في الخانة الأولى \`magnitudes[1][2]\`!
- ثم نحسب مساراً نحو ذلك اللاعب ونحرّك الـ NPC إليه داخل حلقة مستمرة!`,
      code: `local RANGE = 50

local function getClosestPlayer(npcPos)
  local list = {}
  for _, plr in pairs(game.Players:GetPlayers()) do
    local hrp = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
    if hrp then
      local dist = (hrp.Position - npcPos).Magnitude
      if dist <= RANGE then
        table.insert(list, { dist, plr })
      end
    end
  end
  table.sort(list, function(a, b) return a[1] < b[1] end)
  return #list > 0 and list[1][2] or nil
end`,
      techTip: `تذكّر: \`PathfindingService\` ممتاز للبدء والمهام القياسية، لكنه يحتاج لتعامل حذر مع العقبات الديناميكية ومسارات الـ Obby المعقدة.`
    }
  ],
  unlocks: [
    {
      id: 'tool-pathfinding-core',
      name: 'PathfindingService (:CreatePath / :ComputeAsync / :GetWaypoints)',
      category: 'Services',
      desc: 'حساب المسارات الذكية للـ NPC وتجاوز العقبات مع فحص `path.Status == Enum.PathStatus.Success` و `MoveToFinished:Wait()`.',
      example: 'local path = PFS:CreatePath({ AgentCanJump = true })\npath:ComputeAsync(startPos, endPos)'
    },
    {
      id: 'tool-pathfinding-modifiers',
      name: 'PathfindingModifier & Agent Costs / Radius',
      category: 'Instances',
      desc: 'تحديد تكاليف المواد والمناطق عبر `Costs` وكائن `PathfindingModifier` (`Label`) لتجنّب المخاطر أو تفضيل مسار محدد.',
      example: 'Costs = { Wood = 1, Neon = 100, DangerZone = 1000 }'
    },
    {
      id: 'tool-magnitude-closest',
      name: 'Vector3 .Magnitude & Closest Target (table.sort)',
      category: 'Patterns',
      desc: 'حساب المسافة بين نقطتين بالستادز عبر `(posA - posB).Magnitude` وفرز أقرب لاعب للمطاردة.',
      example: 'local dist = (hrp.Position - npcPos).Magnitude'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'بعد استدعاء `path:ComputeAsync(startPos, endPos)` داخل `pcall()`، ما الشرط الكامل الصحيح للتأكد من نجاح حساب المسار؟',
      options: [
        '`if success then` فقط',
        '`if success and path.Status == Enum.PathStatus.Success then`',
        '`if path.Status == true then`',
        '`if not success then`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! قد ينجح الـ `pcall` بدون خطأ برمجي لكن المسار يكون `NoPath`؛ لذلك يجب فحص `path.Status == Enum.PathStatus.Success` أيضاً.',
      wrongHint: 'تذكّر الإضافة المهمة التي رجع لها الشارح في الدقيقة 15:38!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'كيف نجعل الـ NPC يقفز تلقائياً عند الوصول إلى نقطة مسار (`waypoint`) تتطلب قفزاً فوق حاجز؟',
      options: [
        'نفحص `if waypoint.Action == Enum.PathWaypointAction.Jump then humanoid.Jump = true end`',
        'نضبط `humanoid.WalkSpeed = 100`',
        'نستدعي `character:MoveTo()`',
        'يقفز الـ NPC تلقائياً بدون أي كود'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! نفحص `waypoint.Action == Enum.PathWaypointAction.Jump` ثم نضبط `humanoid.Jump = true`.',
      wrongHint: 'تذكّر الشرط داخل حلقة الـ `Waypoints` في الدقيقة 13:24!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في جدول `Costs` داخل `CreatePath()`، لديك بابان: `Door1 = 10` و `Door2 = 5`. أي باب سيُفضّل الـ NPC المرور منه؟',
      options: [
        '`Door1` لأن رقمه أكبر',
        '`Door2` لأن تكلفته (`5`) أقل وبالتالي يُعتبر أسهل وأفضل للمرور',
        'لن يمرّ من أي باب',
        'سيقفز فوق السقف'
      ],
      correctIndex: 1,
      explanation: 'صحيح! كلما قلّت التكلفة (`Cost`) زادت أفضلية المسار، وكلما ارتفعت التكلفة تجنّبه الـ NPC.',
      wrongHint: 'تذكّر تجربة `Door1` و `Door2` في الدقيقة 24:42!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق أدوات Pathfinding',
      prompt: 'طابق كل أداة من الفيديو الخامس والثلاثين بوظيفتها الصحيحة:',
      items: [
        { label: 'AgentCanClimb = true', answer: 'السماح للـ NPC بتسلّق السلالم (TrussPart) ضمن المسار' },
        { label: 'AgentRadius = 4', answer: 'زيادة الهامش الأفقي لإبعاد الـ NPC عن حواف الحمم والعقبات' },
        { label: 'PathfindingModifier (Label)', answer: 'تسمية منطقة أو باب لتحديد تكلفته داخل جدول Costs' },
        { label: '(posA - posB).Magnitude', answer: 'حساب المسافة الفعلية بالستادز بين الـ NPC واللاعب' }
      ],
      choices: [
        'السماح للـ NPC بتسلّق السلالم (TrussPart) ضمن المسار',
        'زيادة الهامش الأفقي لإبعاد الـ NPC عن حواف الحمم والعقبات',
        'تسمية منطقة أو باب لتحديد تكلفته داخل جدول Costs',
        'حساب المسافة الفعلية بالستادز بين الـ NPC واللاعب'
      ],
      explanation: 'رائع! أتقنت `PathfindingService` ومعدّلات المسار ومطاردة أقرب لاعب.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Closest Player Magnitude)',
      prompt: `طبّق منطق تحديد أقرب لاعب داخل النطاق (\`RANGE = 50\`) الذي تعلمته في الفيديو الخامس والثلاثين:
- لديك موقع الـ NPC: \`local npcPos = Vector3.new(0, 0, 0)\` وموقع اللاعب: \`local plrPos = Vector3.new(30, 0, 40)\`.
- احسب المسافة \`local dist = (plrPos - npcPos).Magnitude\`.
- إذا كانت \`dist <= 50\`، اطبع \`"Chasing target! Dist: " .. dist\` (\`"Chasing target! Dist: 50"\`).`,
      starterCode: `local npcPos = Vector3.new(0, 0, 0)
local plrPos = Vector3.new(30, 0, 40)

-- احسب dist عبر .Magnitude وتحقق من dist <= 50 واطبع "Chasing target! Dist: 50"
`,
      hint: 'local dist = (plrPos - npcPos).Magnitude if dist <= 50 then print("Chasing target! Dist: " .. dist) end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Chasing target! Dist: 50'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! حسبت المسافة بـ `.Magnitude` وحددت الهدف بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Chasing target! Dist: 50"`.' };
      }
    }
  ]
};
