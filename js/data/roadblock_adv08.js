'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-08'] = {
  id: 'rb-adv-08',
  title: 'بوابة تحدي المحترفين #8 — Humanoid و Subscriptions و DragDetector و Camera',
  subtitle: 'بعد دروس المحترفين #29–#32: أثبت إتقانك للـ `Humanoid` والاشتراكات والسحب 3D والتحكم بالكاميرا في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'DoubleJumpGuard.lua',
      title: 'حارس القفز المزدوج (`Humanoid` + `Freefall` + `DateTime`)',
      story: 'لديك متغيرات حالة القفز: `state = "Freefall"` و `isDoubleJumping = false` و `elapsed = 0.35`. تحقق من الشروط الثلاثة وفعّل القفز المزدوج!',
      requirements: [
        'تحقق من أن `state == "Freefall"` و `not isDoubleJumping` و `elapsed >= 0.2`.',
        'اضبط `isDoubleJumping = true` واطبع `"Double Jump Triggered!"`.'
      ],
      hint: 'if state == "Freefall" and not isDoubleJumping and elapsed >= 0.2 then isDoubleJumping = true print("Double Jump Triggered!") end',
      starterCode: `local state = "Freefall"\nlocal isDoubleJumping = false\nlocal elapsed = 0.35\n\n-- تحقق من الشروط الثلاثة واضبط isDoubleJumping = true واطبع "Double Jump Triggered!"\n`,
      referenceSolution: `local state = "Freefall"\nlocal isDoubleJumping = false\nlocal elapsed = 0.35\nif state == "Freefall" and not isDoubleJumping and elapsed >= 0.2 then\n  isDoubleJumping = true\n  print("Double Jump Triggered!")\nend`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Double Jump Triggered!'));
        const tests = [
          { name: 'تفعيل القفز المزدوج وطباعة `"Double Jump Triggered!"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان منطق Double Jump 🦘', ok }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'SpectateSwitcher.lua',
      title: 'متنقّل وضع المشاهدة الدائري (`Spectate Mode` لليمين واليسار)',
      story: 'ابنِ دالتَي `nextPlayer()` و `prevPlayer()` للتنقل الدائري في قائمة `{"Omar", "Sami", "Ali"}` بدءاً من `index = 1`، بحيث تطبع `prevPlayer()` اللاعب `"Ali"` ثم `nextPlayer()` اللاعب `"Omar"`!',
      requirements: [
        'عند `prevPlayer()`: أنقص `index -= 1` وإذا كان `< 1` اجعله `#players` واطبع `"Viewing: " .. players[index]`.',
        'عند `nextPlayer()`: زد `index += 1` وإذا كان `> #players` اجعله `1` واطبع `"Viewing: " .. players[index]`.'
      ],
      hint: 'استدعِ prevPlayer() أولاً (تلتف من 1 إلى 3 -> Ali) ثم nextPlayer() (تلتف من 3 إلى 1 -> Omar).',
      starterCode: `local players = {"Omar", "Sami", "Ali"}\nlocal index = 1\n\n-- اكتب prevPlayer() و nextPlayer() واستدعِ prevPlayer() ثم nextPlayer()\n`,
      referenceSolution: `local players = {"Omar", "Sami", "Ali"}\nlocal index = 1\nlocal function prevPlayer()\n  index -= 1\n  if index < 1 then index = #players end\n  print("Viewing: " .. players[index])\nend\nlocal function nextPlayer()\n  index += 1\n  if index > #players then index = 1 end\n  print("Viewing: " .. players[index])\nend\nprevPlayer()\nnextPlayer()`,
      evaluate: (res) => {
        const ok1 = res.outputs.some(s => String(s).includes('Viewing: Ali'));
        const ok2 = res.outputs.some(s => String(s).includes('Viewing: Omar'));
        const tests = [
          { name: 'الالتفاف للخلف من 1 إلى 3 (`"Viewing: Ali"`)', pass: ok1, detail: ok1 ? 'OK' : 'missing' },
          { name: 'الالتفاف للأمام من 3 إلى 1 (`"Viewing: Omar"`)', pass: ok2, detail: ok2 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان منطق Spectate Mode 🎥', ok: ok1 && ok2 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'باب VIP للمشتركين عبر `RemoteFunction` (`Subscriptions` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يسأل `DoorClient` السيرفر عبر `GetSubStatus:InvokeServer("EXP-VIP")`، فيُرجع `SubServer` القيمة `true`، ويفتح `DoorClient` باب `Workspace.VIPDoor` محلياً (`Transparency = 1`, `CanCollide = false`)!',
      requirements: [
        'داخل `SubServer` (`ServerScriptService`): اربط `ReplicatedStorage.GetSubStatus.OnServerInvoke = function(player, subId) return subId == "EXP-VIP" end`.',
        'داخل `DoorClient` (`StarterPlayerScripts`): استدعِ `GetSubStatus:InvokeServer("EXP-VIP")`؛ وإذا أرجعت `true` اضبط `Workspace.VIPDoor.Transparency = 1` و `CanCollide = false` واطبع `"VIP Door Opened Locally!"`.'
      ],
      hint: 'في SubServer أرجع subId == "EXP-VIP"، وفي DoorClient استدعِ rf:InvokeServer("EXP-VIP") وافتح VIPDoor.',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'VIPDoor', props: { Anchored: true, CanCollide: true, Transparency: 0 } },
        { parentPath: 'ReplicatedStorage', className: 'RemoteFunction', name: 'GetSubStatus' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'SubServer', source: `local rf = game.ReplicatedStorage:WaitForChild("GetSubStatus")\n\n-- اضبط rf.OnServerInvoke لإرجاع true عندما subId == "EXP-VIP"\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'DoorClient', source: `local rf = game.ReplicatedStorage:WaitForChild("GetSubStatus")\nlocal door = game.Workspace:WaitForChild("VIPDoor")\n\n-- استدعِ rf:InvokeServer("EXP-VIP") وافتح door محلياً واطبع "VIP Door Opened Locally!"\n` }
      ],
      referenceSolution: `-- في SubServer:\nlocal rf = game.ReplicatedStorage:WaitForChild("GetSubStatus")\nrf.OnServerInvoke = function(player, subId)\n  return subId == "EXP-VIP"\nend\n\n-- في DoorClient:\nlocal rf = game.ReplicatedStorage:WaitForChild("GetSubStatus")\nlocal door = game.Workspace:WaitForChild("VIPDoor")\nif rf:InvokeServer("EXP-VIP") then\n  door.Transparency = 1\n  door.CanCollide = false\n  print("VIP Door Opened Locally!")\nend`,
      evaluate: (res) => {
        const door = res.workspace.FindFirstChild('VIPDoor');
        const doorOk = Boolean(door && door.Transparency === 1 && door.CanCollide === false);
        const outOk = res.outputs.some(s => String(s).includes('VIP Door Opened Locally!'));
        const tests = [
          { name: 'فتح `Workspace.VIPDoor` (`Transparency = 1`, `CanCollide = false`)', pass: doorOk, detail: doorOk ? 'Open' : 'closed' },
          { name: 'طباعة `"VIP Door Opened Locally!"` بعد رد `RemoteFunction`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'معمارية باب VIP المحلي بالاشتراكات 🚪', ok: doorOk && outOk }] };
      }
    }
  ]
};
