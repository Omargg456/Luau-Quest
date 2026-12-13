'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-10'] = {
  id: 'rb-adv-10',
  title: 'بوابة تحدي المحترفين #10 (الختامية) — Raycasting و Shapecasts ومشروع التخرّج 🏆',
  subtitle: 'الاختبار الختامي لمسار المحترفين بعد الدرس #37: أثبت إتقانك لحسابات الأشعة والـ `Spherecast` وبناء نظام سلاح ناري متكامل في 3 مشاريع تخرّج!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 220, fileName: 'LaserVisualizer.lua',
      title: 'حسابات تصوير الشعاع (`visualizeRay`: Length & Midpoint)',
      story: 'احسب طول الشعاع `length` ونقطة المنتصف `midpoint` لشعاع يبدأ من `(0, 5, 0)` باتجاه `(0, 0, -80)`، واطبع `"Laser: 80 studs @ Z=-40"`!',
      requirements: [
        'احسب `local length = direction.Magnitude` و `local midpoint = origin + direction * 0.5`.',
        'اطبع `"Laser: " .. length .. " studs @ Z=" .. midpoint.Z`.'
      ],
      hint: 'local length = direction.Magnitude local midpoint = origin + direction * 0.5 print("Laser: " .. length .. " studs @ Z=" .. midpoint.Z)',
      starterCode: `local origin = Vector3.new(0, 5, 0)\nlocal direction = Vector3.new(0, 0, -80)\n\n-- احسب length و midpoint واطبع "Laser: 80 studs @ Z=-40"\n`,
      referenceSolution: `local origin = Vector3.new(0, 5, 0)\nlocal direction = Vector3.new(0, 0, -80)\nlocal length = direction.Magnitude\nlocal midpoint = origin + direction * 0.5\nprint("Laser: " .. length .. " studs @ Z=" .. midpoint.Z)`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Laser: 80 studs @ Z=-40'));
        const tests = [
          { name: 'حساب الطول والمنتصف وطباعة `"Laser: 80 studs @ Z=-40"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان رياضيات Raycast Visualizer 🔦', ok }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 280, fileName: 'SpherecastBullet.lua',
      title: 'أبعاد طلقة الـ `Spherecast` (`Diameter` & `Distance`)',
      story: 'أطلقت طلقة `Spherecast` بنصف قطر `bulletRadius = 3` من `(0, 0, 0)` وأصابت هدفاً عند `(30, 0, 40)`. احسب المسافة `dist = (hitPos - origin).Magnitude` والقطر `diameter = bulletRadius * 2` واطبع `"Cylinder: 50x6x6"`!',
      requirements: [
        'احسب `dist = (hitPos - origin).Magnitude` (`50`) و `diameter = bulletRadius * 2` (`6`).',
        'اطبع `"Cylinder: " .. dist .. "x" .. diameter .. "x" .. diameter`.'
      ],
      hint: 'local dist = (hitPos - origin).Magnitude local d = bulletRadius * 2 print("Cylinder: " .. dist .. "x" .. d .. "x" .. d)',
      starterCode: `local origin = Vector3.new(0, 0, 0)\nlocal hitPos = Vector3.new(30, 0, 40)\nlocal bulletRadius = 3\n\n-- احسب dist و diameter واطبع "Cylinder: 50x6x6"\n`,
      referenceSolution: `local origin = Vector3.new(0, 0, 0)\nlocal hitPos = Vector3.new(30, 0, 40)\nlocal bulletRadius = 3\nlocal dist = (hitPos - origin).Magnitude\nlocal d = bulletRadius * 2\nprint("Cylinder: " .. dist .. "x" .. d .. "x" .. d)`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Cylinder: 50x6x6'));
        const tests = [
          { name: 'حساب أبعاد الأسطوانة وطباعة `"Cylinder: 50x6x6"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان أبعاد Spherecast / Shapecast ⚪', ok }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (مشروع التخرّج — Studio)', xp: 450, mode: 'studio', showTriggers: true,
      title: 'نظام السلاح الناري الكامل (`RemoteEvent` + `Raycast` + `TakeDamage` داخل Studio)',
      story: 'مشروع تخرّج مسار المحترفين! داخل بيئة Studio، يرسل `GunClient` نقطة البداية وموقع التصويب عبر `FireGun:FireServer(origin, target)`، فيستقبله `GunServer` ويحسب `dir = (target - origin).Unit * 100`، يطبّق ضرراً مقداره `25` على `Humanoid` الهدف، ويطبع `"Target Hit! HP=75"`!',
      requirements: [
        'داخل `GunServer` (`ServerScriptService`): اربط `ReplicatedStorage.FireGun.OnServerEvent:Connect(function(player, origin, targetPos) ... end)` لحساب `dir = (targetPos - origin).Unit * 100`، وتنفيذ `game.Players.LocalPlayer.Character.Humanoid:TakeDamage(25)` وطباعة `"Target Hit! HP=" .. hum.Health`.',
        'داخل `GunClient` (`StarterPlayerScripts`): أرسل `ReplicatedStorage.FireGun:FireServer(Vector3.new(0, 0, 0), Vector3.new(0, 0, -50))`.'
      ],
      hint: 'في GunServer احسب dir ثم استدعِ hum:TakeDamage(25) واطبع "Target Hit! HP=" .. hum.Health.',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'FireGun' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'GunServer', source: `local re = game.ReplicatedStorage:WaitForChild("FireGun")\n\n-- اربط re.OnServerEvent لحساب dir وتطبيق TakeDamage(25) وطباعة "Target Hit! HP=75"\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'GunClient', source: `local re = game.ReplicatedStorage:WaitForChild("FireGun")\n\n-- أرسل re:FireServer(Vector3.new(0, 0, 0), Vector3.new(0, 0, -50))\n` }
      ],
      referenceSolution: `-- في GunServer:\nlocal re = game.ReplicatedStorage:WaitForChild("FireGun")\nre.OnServerEvent:Connect(function(player, origin, targetPos)\n  local dir = (targetPos - origin).Unit * 100\n  local hum = game.Players.LocalPlayer.Character.Humanoid\n  hum:TakeDamage(25)\n  print("Target Hit! HP=" .. hum.Health)\nend)\n\n-- في GunClient:\nlocal re = game.ReplicatedStorage:WaitForChild("FireGun")\nre:FireServer(Vector3.new(0, 0, 0), Vector3.new(0, 0, -50))`,
      evaluate: (res) => {
        const hum = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('Humanoid');
        const hpOk = Boolean(hum && hum.Health === 75);
        const outOk = res.outputs.some(s => String(s).includes('Target Hit! HP=75'));
        const tests = [
          { name: 'تطبيق الضرر على السيرفر لتصبح `Humanoid.Health == 75`', pass: hpOk, detail: hpOk ? 'HP=75' : 'wrong' },
          { name: 'طباعة `"Target Hit! HP=75"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'تخرّج مسار المحترفين — نظام السلاح الناري 🏆', ok: hpOk && outOk }] };
      }
    }
  ]
};
