'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-03'] = {
  id: 'rb-adv-03',
  title: 'بوابة تحدي المحترفين #3 — الصوتيات والوسوم والوحدات و TweenService',
  subtitle: 'بعد دروس المحترفين #9–#12: أثبت إتقانك لـ `SoundGroup`, `CollectionService`, `ModuleScript`, و `TweenService` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'TaggedTween.lua',
      title: 'تحريك كل القطع الموسومة (`CollectionService` + `TweenService`)',
      story: 'أضف وسم `"MovingPads"` إلى `game.Workspace.Part`، ثم مرّ على `CollectionService:GetTagged("MovingPads")` وحرّكها بسلاسة عبر `TweenService` إلى `Transparency = 0.5`!',
      requirements: [
        'اجلب `CollectionService` و `TweenService`.',
        'أضف وسم `"MovingPads"` إلى `game.Workspace.Part` عبر `:AddTag()`.',
        'مرّ بحلقة `for` على `GetTagged("MovingPads")` وشغّل `TweenService:Create(p, TweenInfo.new(1), { Transparency = 0.5 }):Play()`.'
      ],
      hint: 'CS:AddTag(game.Workspace.Part, "MovingPads") ثم حلقة for على CS:GetTagged("MovingPads") مع TweenService:Create(...):Play().',
      starterCode: `local CS = game:GetService("CollectionService")\nlocal TS = game:GetService("TweenService")\n\n-- أضف وسم MovingPads لـ Workspace.Part وحرّك شفافيتها بـ TweenService\n`,
      referenceSolution: `local CS = game:GetService("CollectionService")\nlocal TS = game:GetService("TweenService")\nCS:AddTag(game.Workspace.Part, "MovingPads")\nfor _, p in pairs(CS:GetTagged("MovingPads")) do\n  TS:Create(p, TweenInfo.new(1), { Transparency = 0.5 }):Play()\nend`,
      evaluate: (res) => {
        const p = res.workspace.Part;
        const tOk = res.services.CollectionService.HasTag(p, 'MovingPads');
        const twOk = Boolean(p && p.Transparency === 0.5 && res.services.TweenService._tweenLog.length > 0);
        const tests = [
          { name: 'إضافة وسم `"MovingPads"` إلى `Part` عبر `CollectionService`', pass: tOk, detail: tOk ? 'Tagged' : 'missing' },
          { name: 'تحريك `Transparency` إلى `0.5` عبر `TweenService`', pass: twOk, detail: `T=${p ? p.Transparency : 'nil'}` }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'دمج CollectionService و TweenService', ok: tOk && twOk }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'AudioManager.lua',
      title: 'مدير صوتيات ومجموعات (`SoundService` + `SoundGroup` + `Looped`)',
      story: 'أنشئ مجموعة صوتية `"SFX"` في `SoundService` بـ `Volume = 0.5` وبداخلها صوت `"ClickSound"` بـ `Volume = 2` وشغّله، ثم اطبع `"Audio ready"`!',
      requirements: [
        'أنشئ `SoundGroup` باسم `"SFX"` داخل `SoundService` واضبط `Volume = 0.5`.',
        'أنشئ `Sound` باسم `"ClickSound"` داخل `"SFX"` واضبط `Volume = 2` و `Looped = false` ثم شغّله بـ `:Play()` واطبع `"Audio ready"`.'
      ],
      hint: 'local SS = game:GetService("SoundService") ثم Instance.new("SoundGroup") و Instance.new("Sound") ثم Play().',
      starterCode: `local SoundService = game:GetService("SoundService")\n\n-- أنشئ SFX و ClickSound بداخله وشغّله\n`,
      referenceSolution: `local SoundService = game:GetService("SoundService")\nlocal sfx = Instance.new("SoundGroup")\nsfx.Name = "SFX"\nsfx.Volume = 0.5\nsfx.Parent = SoundService\nlocal click = Instance.new("Sound")\nclick.Name = "ClickSound"\nclick.Volume = 2\nclick.Looped = false\nclick.Parent = sfx\nclick:Play()\nprint("Audio ready")`,
      evaluate: (res) => {
        const g = res.services.SoundService.FindFirstChild('SFX');
        const s = g && g.FindFirstChild('ClickSound');
        const ok1 = Boolean(g && g.ClassName === 'SoundGroup' && g.Volume === 0.5);
        const ok2 = Boolean(s && s.ClassName === 'Sound' && s.Volume === 2 && s.IsPlaying === true);
        const ok3 = res.outputs.some(x => String(x).includes('Audio ready'));
        const tests = [
          { name: 'إنشاء `SoundGroup` باسم `"SFX"` بـ `Volume = 0.5`', pass: ok1, detail: ok1 ? 'OK' : 'missing' },
          { name: 'إنشاء وتشغيل `"ClickSound"` (`Volume = 2`) داخل `"SFX"`', pass: ok2, detail: ok2 ? 'Playing' : 'missing' },
          { name: 'طباعة `"Audio ready"`', pass: ok3, detail: ok3 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان SoundService و SoundGroup 🔊', ok: ok1 && ok2 && ok3 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'معمارية بوابة متحركة (`ModuleScript` + `TweenService` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، ابنِ وحدة `DoorModule` في `ReplicatedStorage` تحتوي دالة `DoorModule.open(door)` تحرّك `door.Position` إلى `Vector3.new(0, 12, 0)` بـ `TweenService`، ثم استدعِها من `MainServer` عبر `require()`!',
      requirements: [
        'داخل `DoorModule` (`ReplicatedStorage`): عرّف `DoorModule.open(door)` لتشغّل `TweenService:Create(door, TweenInfo.new(2), { Position = Vector3.new(0, 12, 0) }):Play()` وتطبع `"Door opened!"`.',
        'داخل `MainServer` (`ServerScriptService`): استورد `DoorModule` بـ `require(game.ReplicatedStorage:WaitForChild("DoorModule"))` واستدعِ `DoorModule.open(game.Workspace:WaitForChild("Gate"))`.'
      ],
      hint: 'في DoorModule أرجع جدول DoorModule بعد تعريف DoorModule.open، وفي MainServer استدعِ require(...) ثم DoorModule.open(gate).',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'Gate', props: { BrickColor: 'Bright blue', Position: { X: 0, Y: 2, Z: 0 } } },
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'DoorModule', source: `local TweenService = game:GetService("TweenService")\nlocal DoorModule = {}\n\n-- عرّف DoorModule.open(door) لتحريك door إلى Vector3.new(0, 12, 0) وطباعة "Door opened!"\n\nreturn DoorModule` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'MainServer', source: `-- استورد DoorModule عبر require() واستدعِ DoorModule.open(game.Workspace:WaitForChild("Gate"))\n` }
      ],
      referenceSolution: `-- في DoorModule:\nlocal TweenService = game:GetService("TweenService")\nlocal DoorModule = {}\nfunction DoorModule.open(door)\n  TweenService:Create(door, TweenInfo.new(2), { Position = Vector3.new(0, 12, 0) }):Play()\n  print("Door opened!")\nend\nreturn DoorModule\n\n-- في MainServer:\nlocal DoorModule = require(game.ReplicatedStorage:WaitForChild("DoorModule"))\nDoorModule.open(game.Workspace:WaitForChild("Gate"))`,
      evaluate: (res) => {
        const gate = res.services.Workspace.FindFirstChild('Gate');
        const posOk = Boolean(gate && gate.Position.X === 0 && gate.Position.Y === 12 && gate.Position.Z === 0);
        const twOk = Boolean(res.services.TweenService._tweenLog && res.services.TweenService._tweenLog.length > 0);
        const outOk = res.outputs.some(s => String(s).includes('Door opened!'));
        const tests = [
          { name: 'استيراد `DoorModule` عبر `require()` وتشغيل `TweenService`', pass: twOk, detail: twOk ? 'Tween OK' : 'missing' },
          { name: 'تحريك `Gate.Position` إلى `(0, 12, 0)`', pass: posOk, detail: gate ? gate.Position.toString() : 'nil' },
          { name: 'طباعة `"Door opened!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'معمارية ModuleScript + TweenService 🧩', ok: posOk && twOk && outOk }] };
      }
    }
  ]
};
