'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-07'] = {
  id: 'rb-adv-07',
  title: 'بوابة تحدي المحترفين #7 — ReplicatedFirst و TeleportService و Teams و Time',
  subtitle: 'بعد دروس المحترفين #25–#28: أثبت إتقانك لشاشات التحميل ونقل اللاعبين والفرق وإدارة الوقت في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'PreloadTracker.lua',
      title: 'حساب تقدم شاشة التحميل (`ReplicatedFirst` + `ContentProvider`)',
      story: 'لديك قائمة 4 أصول `assets = {"Workspace", "Lighting", "ReplicatedStorage", "StarterGui"}`؛ مرّ عليها بحلقة `for` واطبع تقدم كل خطوة حتى `"100% Loaded!"`!',
      requirements: [
        'مرّ على `assets` بحلقة `for i, name in pairs(assets) do` واحسب `progress = (i / #assets) * 100`.',
        'اطبع `"Loaded " .. name .. " - " .. progress .. "%"` ثم بعد الحلقة اطبع `"100% Loaded!"`.'
      ],
      hint: 'for i, name in pairs(assets) do print("Loaded " .. name .. " - " .. ((i / #assets) * 100) .. "%") end print("100% Loaded!")',
      starterCode: `local assets = {"Workspace", "Lighting", "ReplicatedStorage", "StarterGui"}\n\n-- مرّ على assets واطبع التقدم ثم "100% Loaded!"\n`,
      referenceSolution: `local assets = {"Workspace", "Lighting", "ReplicatedStorage", "StarterGui"}\nfor i, name in pairs(assets) do\n  print("Loaded " .. name .. " - " .. ((i / #assets) * 100) .. "%")\nend\nprint("100% Loaded!")`,
      evaluate: (res) => {
        const ok1 = res.outputs.some(s => String(s).includes('Loaded Workspace - 25%'));
        const ok2 = res.outputs.some(s => String(s).includes('100% Loaded!'));
        const tests = [
          { name: 'طباعة `"Loaded Workspace - 25%"`', pass: ok1, detail: ok1 ? 'OK' : 'missing' },
          { name: 'طباعة `"100% Loaded!"` بعد انتهاء الحلقة', pass: ok2, detail: ok2 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان حساب تقدم التحميل ⏳', ok: ok1 && ok2 }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'CodeExpiration.lua',
      title: 'نظام أكواد بصلاحية زمنية (`UnixTimestamp` + `string.lower`)',
      story: 'اختبر كودين: `"VIP2026"` (صالح: `expiresAt = 2000000000`) و `"OLD2020"` (منتهي: `expiresAt = 1500000000`) مقارنة بـ `now = 1750000000`!',
      requirements: [
        'اكتب دالة `checkCode(code, expiresAt)` تتحقق من `(expiresAt - now) > 0`.',
        'استدعِها مرتين لتطبع `"VIP2026: Valid"` و `"OLD2020: Expired"`.'
      ],
      hint: 'local function checkCode(code, exp) if (exp - now) > 0 then print(code .. ": Valid") else print(code .. ": Expired") end end',
      starterCode: `local now = 1750000000\n\n-- اكتب دالة checkCode(code, expiresAt) واختبر VIP2026 (2000000000) و OLD2020 (1500000000)\n`,
      referenceSolution: `local now = 1750000000\nlocal function checkCode(code, expiresAt)\n  if (expiresAt - now) > 0 then\n    print(code .. ": Valid")\n  else\n    print(code .. ": Expired")\n  end\nend\ncheckCode("VIP2026", 2000000000)\ncheckCode("OLD2020", 1500000000)`,
      evaluate: (res) => {
        const ok1 = res.outputs.some(s => String(s).includes('VIP2026: Valid'));
        const ok2 = res.outputs.some(s => String(s).includes('OLD2020: Expired'));
        const tests = [
          { name: 'قبول الكود الصالح `"VIP2026: Valid"`', pass: ok1, detail: ok1 ? 'OK' : 'missing' },
          { name: 'رفض الكود المنتهي `"OLD2020: Expired"`', pass: ok2, detail: ok2 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان مقارنة UnixTimestamp ⏱️', ok: ok1 && ok2 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'نظام اختيار الفريق عبر `RemoteEvent` (`Teams` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يرسل `TeamClient` اختيار `"BlueTeam"` عبر `ChangeTeam:FireServer("BlueTeam")`، فيستقبله `TeamServer` ويتحقق من وجود `"BlueTeam"` في `game.Teams` ويطبع `"Joined BlueTeam!"`!',
      requirements: [
        'داخل `TeamServer` (`ServerScriptService`): اربط `ReplicatedStorage.ChangeTeam.OnServerEvent:Connect(function(player, teamName) ... end)` ليبحث عن الفريق في `game.Teams:FindFirstChild(teamName)` ويطبع `"Joined " .. team.Name .. "!"`.',
        'داخل `TeamClient` (`StarterPlayerScripts`): أرسل `ReplicatedStorage.ChangeTeam:FireServer("BlueTeam")`.'
      ],
      hint: 'في TeamServer استخدم game.Teams:FindFirstChild(teamName) ثم print("Joined " .. team.Name .. "!").',
      starterNodes: [
        { parentPath: 'Teams', className: 'Team', name: 'BlueTeam', props: { TeamColor: 'Cyan' } },
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'ChangeTeam' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'TeamServer', source: `local re = game.ReplicatedStorage:WaitForChild("ChangeTeam")\n\n-- اربط re.OnServerEvent للبحث عن teamName في game.Teams وطباعة "Joined BlueTeam!"\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'TeamClient', source: `local re = game.ReplicatedStorage:WaitForChild("ChangeTeam")\n\n-- أرسل re:FireServer("BlueTeam")\n` }
      ],
      referenceSolution: `-- في TeamServer:\nlocal re = game.ReplicatedStorage:WaitForChild("ChangeTeam")\nre.OnServerEvent:Connect(function(player, teamName)\n  local team = game.Teams:FindFirstChild(teamName)\n  if team then\n    print("Joined " .. team.Name .. "!")\n  end\nend)\n\n-- في TeamClient:\nlocal re = game.ReplicatedStorage:WaitForChild("ChangeTeam")\nre:FireServer("BlueTeam")`,
      evaluate: (res) => {
        const teamOk = Boolean(res.services.Teams && res.services.Teams.FindFirstChild('BlueTeam'));
        const outOk = res.outputs.some(s => String(s).includes('Joined BlueTeam!'));
        const tests = [
          { name: 'وجود `"BlueTeam"` في `game.Teams`', pass: teamOk, detail: teamOk ? 'OK' : 'missing' },
          { name: 'استقبال اختيار الفريق على السيرفر وطباعة `"Joined BlueTeam!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'نظام اختيار الفريق بـ Teams + RemoteEvent 🚩', ok: teamOk && outOk }] };
      }
    }
  ]
};
