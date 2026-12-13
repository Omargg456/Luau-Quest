'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};

window.LuauQuest.Lessons['adv-27'] = {
  id: 'adv-27',
  number: 27,
  title: 'Teams — نظام الفرق ونقاط الظهور ومنع النيران الصديقة (Teams / SpawnLocation / LoadCharacter)',
  videoUrl: 'https://www.youtube.com/watch?v=2GI7tc6LHfw',
  summary: 'في الحلقة السابعة والعشرين من مسار المحترفين نتعلّم نظام **الفرق (`Teams`)** المدمج في روبلوكس لبناء الألعاب التنافسية (مثل ألعاب القتال وكرة القدم)! نغطّي إنشاء الفرق داخل خدمة **`Teams`** وضبط **`TeamColor`** و **`AutoAssignable`** (للتوزيع المتوازن التلقائي)، ربط نقاط الظهور **`SpawnLocation`** بكل فريق عبر **`TeamColor`** وإلغاء **`Neutral`** مع **`AllowTeamChangeOnTouch`** و **`ForceField`**، لماذا نفضّل تغيير **`player.Team`** على `player.TeamColor`، بناء **باب خاص بفريق معيّن (`Team-Only Door`)**، منع **النيران الصديقة (`Friendly Fire`)**، وتحدي بناء **نظام اختيار الفريق (`Team Selection GUI` + `RemoteEvent` + `player:LoadCharacter()`)**!',
  sections: [
    {
      heading: '1. إنشاء الفرق وربط `SpawnLocation` والدرع المؤقت (`ForceField`) (00:00 – 11:45)',
      body: `لإضافة فرق منظّمة تظهر تلقائياً في لوحة اللاعبين (\`Leaderboard\`):
- نضيف كائنات **\`Team\`** داخل خدمة **\`Teams\`** (مثل \`GreenTeam\` و \`BlueTeam\`) ونضبط لكل فريق:
  - **\`TeamColor\`:** لون الفريق المميّز (\`BrickColor\`).
  - **\`AutoAssignable\`:** إذا كان \`true\`، يوزّع روبلوكس اللاعبين الجدد تلقائياً بشكل **متوازن** بين الفرق؛ وإذا كان \`false\`، تتولى أنت تعيين الفريق برمجياً.
- **نقاط الظهور (\`SpawnLocation\`) لكل فريق:**
  - غيّر \`TeamColor\` على الـ \`SpawnLocation\` ليطابق لون الفريق (وليس \`BrickColor\` فقط، لأن \`BrickColor\` للمظهر فقط!).
  - ألغِ تفعيل **\`Neutral = false\`** حتى لا تكون نقطة ظهور عامة للجميع.
  - يمكنك تفعيل **\`AllowTeamChangeOnTouch = true\`** لتغيير فريق اللاعب عند لمس المنصة، وضبط **\`Duration\`** للـ **\`ForceField\`** (درع الحماية المؤقت ضد الضرر بعد الظهور).`,
      gameUse: `إلغاء \`Neutral\` ومطابقة \`TeamColor\` بين \`Team\` و \`SpawnLocation\` يضمن ظهور كل فريق في قاعدته الخاصة بعد كل \`Respawn\`!`
    },
    {
      heading: '2. `player.Team` مقابل `player.TeamColor` + باب الفريق ومنع النيران الصديقة (11:46 – 20:14)',
      body: `عند برمجة الفرق على السيرفر:
- **استخدم \`player.Team\` بدلاً من \`player.TeamColor\`:** تعيين كائن الفريق مباشرة (\`player.Team = Teams.BlueTeam\`) أوضح وأكثر أماناً من الاعتماد على الألوان.
- **باب خاص بفريق واحد (\`Team-Only Door\`):** عند حدث \`door.Touched\` مع \`Debounce\`، نتحقق من \`player.Team == game.Teams.BlueTeam\`؛ فإذا تطابق نجعل \`door.Transparency = 0.5\` و \`door.CanCollide = false\` لمدة 3 ثوانٍ.
- **منع النيران الصديقة (\`Friendly Fire Check\`):** في أسلحة القتال، قبل تطبيق الضرر (\`TakeDamage\`) نفحص دالة \`isTeammate(p1, p2)\` (أي \`not p1.Neutral and p1.Team == p2.Team\`) فإذا كانا في نفس الفريق نخرج بـ \`return\` ولا نُلحق به ضرراً!`,
      code: `local Teams = game:GetService("Teams")

-- 1. تغيير فريق اللاعب برمجياً:
player.Team = Teams.BlueTeam

-- 2. فحص النيران الصديقة (Friendly Fire):
local function isTeammate(player1, player2)
  if player1 and player2 and not player1.Neutral then
    return player1.Team == player2.Team
  end
  return false
end`,
      techTip: `في \`Team-Only Door\`، إذا أردت أن يمرّ لاعب الفريق فقط دون أن يتسلّل لاعب من الفريق الخصم خلفه، اجعل تغيير \`CanCollide = false\` محلياً عبر \`LocalScript\`!`
    },
    {
      heading: '3. تحدي نظام اختيار الفريق (`Team Selection GUI` + `RemoteEvent` + `:LoadCharacter()`) (20:15 – 26:08)',
      body: `لبناء شاشة اختيار فريق عند دخول اللعبة:
1. ننشئ \`ScreenGui\` (مع تفعيل \`IgnoreGuiInset = true\` وإيقاف **\`ResetOnSpawn = false\`** حتى لا تظهر الشاشة مجدداً بعد كل إعادة ظهور!) وبداخلها زران (\`Green\` و \`Blue\`).
2. في \`LocalScript\`: عند النقر على زر الفريق نرسل اسمه للسيرفر عبر \`ChangeTeam:FireServer("GreenTeam")\` ثم نخفي الواجهة (\`gui.Enabled = false\`).
3. في \`Server Script\`: عند \`ChangeTeam.OnServerEvent\` نبحث عن الفريق بـ \`game.Teams:FindFirstChild(teamName)\`، نعيّنه لـ \`player.Team = team\`، ثم نستدعي **\`player:LoadCharacter()\`** لإعادة توليد الشخصية فوراً فوق \`SpawnLocation\` الخاص بفريقها الجديد!`,
      code: `-- في Server Script (ServerScriptService):
local changeTeam = game.ReplicatedStorage:WaitForChild("ChangeTeam")

changeTeam.OnServerEvent:Connect(function(player, teamName)
  local team = game.Teams:FindFirstChild(teamName)
  if team then
    player.Team = team
    player:LoadCharacter() -- إعادة التوليد فوق SpawnLocation الفريق الجديد!
  end
end)`,
      gameUse: `\`player:LoadCharacter()\` هي الدالة الرسمية لإعادة توليد شخصية اللاعب فوراً على \`SpawnLocation\` فريقه الجديد بعد اختيار الفريق!`
    }
  ],
  unlocks: [
    {
      id: 'tool-teams-service',
      name: 'Teams Service & player.Team',
      category: 'Services',
      desc: 'تنظيم اللاعبين في فرق مع `AutoAssignable` وتعيين الفريق برمجياً عبر `player.Team = game.Teams.BlueTeam`.',
      example: 'player.Team = game:GetService("Teams").BlueTeam'
    },
    {
      id: 'tool-friendly-fire-door',
      name: 'Team-Only Door & Friendly Fire Check',
      category: 'Patterns',
      desc: 'التحقق من `player.Team` للسماح بعبور الأبواب أو منع ضرر النيران الصديقة بين أعضاء نفس الفريق.',
      example: 'if attacker.Team == victim.Team then return end'
    },
    {
      id: 'tool-loadcharacter',
      name: 'player:LoadCharacter()',
      category: 'Functions',
      desc: 'إعادة توليد شخصية اللاعب فوراً (مثلاً لنقله إلى `SpawnLocation` فريقه الجديد بعد اختيار الفريق).',
      example: 'player.Team = team\nplayer:LoadCharacter()'
    }
  ],
  quiz: [
    {
      id: 'q1',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'لكي يظهر لاعبو `GreenTeam` على منصة `SpawnLocation` الخاصة بهم فقط، ما الخاصيتان اللتان يجب ضبطهما على `SpawnLocation`؟',
      options: [
        'ضبط `TeamColor` ليطابق لون الفريق + جعل `Neutral = false`',
        'تغيير `BrickColor` فقط وترك `Neutral = true`',
        'تفعيل `Anchored = false` فقط',
        'حذف `Teams` من Explorer'
      ],
      correctIndex: 0,
      explanation: 'صحيح! `BrickColor` للمظهر فقط؛ يجب مطابقة `TeamColor` مع الفريق وإلغاء `Neutral` لتخصيص المنصة.',
      wrongHint: 'تذكّر الفرق بين `BrickColor` و `TeamColor` و `Neutral` في الدقيقة 7:46!'
    },
    {
      id: 'q2',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'في نظام اختيار الفريق (`Team Selection GUI`)، لماذا يجب ضبط `ResetOnSpawn = false` على الـ `ScreenGui`؟',
      options: [
        'حتى لا تعود شاشة اختيار الفريق للظهور مرة أخرى في كل مرة يموت فيها اللاعب أو يُستدعى `player:LoadCharacter()`',
        'لجعل الأزرار أكبر حجماً',
        'لأن `RemoteEvent` لا يعمل بدونها',
        'لإخفاء لوحة اللاعبين'
      ],
      correctIndex: 0,
      explanation: 'ممتاز! إيقاف `ResetOnSpawn` يمنع إعادة إظهار شاشة اختيار الفريق بعد كل `Respawn`.',
      wrongHint: 'تذكّر الملاحظة السريعة التي ذكرها الشارح في الدقيقة 23:13!'
    },
    {
      id: 'q3',
      type: 'predict',
      badge: 'اختيار من متعدد',
      prompt: 'بعد تغيير فريق اللاعب على السيرفر (`player.Team = team`)، ما هي الدالة التي نستدعيها لإعادة توليد شخصيته فوراً فوق نقطة ظهور فريقه الجديد؟',
      options: [
        '`player:Kick()`',
        '`player:LoadCharacter()`',
        '`player:Destroy()`',
        '`Teams:Reset()`'
      ],
      correctIndex: 1,
      explanation: 'صحيح! `player:LoadCharacter()` تعيد توليد شخصية اللاعب فوراً على `SpawnLocation` الخاص بفريقه.',
      wrongHint: 'تذكّر الدالة التي كتبها الشارح في السيرفر في الدقيقة 25:00!'
    },
    {
      id: 'q4',
      type: 'fill',
      badge: 'طابق خصائص ومفاهيم Teams',
      prompt: 'طابق كل خاصية أو مفهوم من الفيديو السابع والعشرين بدوره الصحيح:',
      items: [
        { label: 'Team.AutoAssignable = true', answer: 'توزيع اللاعبين الجدد تلقائياً بشكل متوازن على الفريق' },
        { label: 'AllowTeamChangeOnTouch = true', answer: 'تغيير فريق اللاعب تلقائياً عند لمسه لمنصة SpawnLocation' },
        { label: 'ForceField Duration', answer: 'مدة الحماية المؤقتة ضد الضرر عند ظهور اللاعب' },
        { label: 'p1.Team == p2.Team', answer: 'فحص منع النيران الصديقة (Friendly Fire) بين أعضاء نفس الفريق' }
      ],
      choices: [
        'توزيع اللاعبين الجدد تلقائياً بشكل متوازن على الفريق',
        'تغيير فريق اللاعب تلقائياً عند لمسه لمنصة SpawnLocation',
        'مدة الحماية المؤقتة ضد الضرر عند ظهور اللاعب',
        'فحص منع النيران الصديقة (Friendly Fire) بين أعضاء نفس الفريق'
      ],
      explanation: 'رائع! أتقنت نظام الفرق (`Teams`) وتطبيقاته العملية بالكامل.'
    },
    {
      id: 'q5',
      type: 'code',
      badge: 'تحدي كتابة كود حر (Friendly Fire Check)',
      prompt: `طبّق دالة فحص النيران الصديقة (\`isTeammate\`) التي تعلمتها في الفيديو السابع والعشرين:
- أنشئ جدولين للاعبين: \`local p1 = { Name = "Omar", Team = "BlueTeam" }\` و \`local p2 = { Name = "Sami", Team = "BlueTeam" }\`.
- اكتب دالة \`local function isTeammate(a, b)\` تُرجع \`a.Team == b.Team\`.
- إذا كانت \`isTeammate(p1, p2)\` صحيحة، اطبع \`"Friendly Fire Blocked!"\`.`,
      starterCode: `local p1 = { Name = "Omar", Team = "BlueTeam" }
local p2 = { Name = "Sami", Team = "BlueTeam" }

-- اكتب دالة isTeammate(a, b) واطبع "Friendly Fire Blocked!" إذا كانا في نفس الفريق
`,
      hint: 'local function isTeammate(a, b) return a.Team == b.Team end if isTeammate(p1, p2) then print("Friendly Fire Blocked!") end',
      validate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Friendly Fire Blocked!'));
        if (ok) {
          return { ok: true, output: res.outputs, error: null, msg: 'وحش! طبّقت فحص النيران الصديقة (`isTeammate`) بنجاح **100%**!' };
        }
        return { ok: false, output: res.outputs, error: null, msg: 'تأكد من طباعة `"Friendly Fire Blocked!"` عندما يكون اللاعبان في نفس الفريق.' };
      }
    }
  ]
};
