'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-09'] = {
  id: 'rb-adv-09',
  title: 'بوابة تحدي المحترفين #9 — HapticService و Lighting و Pathfinding و Physics',
  subtitle: 'بعد دروس المحترفين #33–#36: أثبت إتقانك للاهتزازات التفاعلية، الإضاءة ودورة الليل والنهار، تتبّع أقرب هدف بـ `Magnitude`، وحسابات المقذوفات في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'NightLampController.lua',
      title: 'متحكّم إضاءة المدينة الليلي (`Lighting.ClockTime` + `Material`)',
      story: 'اضبط وقت اللعبة على الساعة `22` (ليلاً) في `Lighting`، ثم تحقق من شرط الليل (`>= 18 or <= 6`) لتشغيل مصباح `Workspace.Part` (`Material = Enum.Material.Neon`) وطباعة `"City Lights ON!"`!',
      requirements: [
        'اضبط `game:GetService("Lighting").ClockTime = 22`.',
        'تحقق من `ClockTime >= 18 or ClockTime <= 6` ثم اضبط `game.Workspace.Part.Material = Enum.Material.Neon` واطبع `"City Lights ON!"`.'
      ],
      hint: 'local Lighting = game:GetService("Lighting") Lighting.ClockTime = 22 if Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then game.Workspace.Part.Material = Enum.Material.Neon print("City Lights ON!") end',
      starterCode: `local Lighting = game:GetService("Lighting")\nlocal lamp = game.Workspace.Part\n\n-- اضبط ClockTime = 22 وتحقق من شرط الليل ثم شغّل المصباح (Neon) واطبع "City Lights ON!"\n`,
      referenceSolution: `local Lighting = game:GetService("Lighting")\nlocal lamp = game.Workspace.Part\nLighting.ClockTime = 22\nif Lighting.ClockTime >= 18 or Lighting.ClockTime <= 6 then\n  lamp.Material = Enum.Material.Neon\n  print("City Lights ON!")\nend`,
      evaluate: (res) => {
        const p = res.workspace.Part;
        const clockOk = res.services.Lighting && res.services.Lighting.ClockTime === 22;
        const matOk = Boolean(p && String(p.Material).includes('Neon'));
        const outOk = res.outputs.some(s => String(s).includes('City Lights ON!'));
        const tests = [
          { name: 'ضبط `Lighting.ClockTime = 22`', pass: clockOk, detail: clockOk ? '22' : 'wrong' },
          { name: 'تحويل `Part.Material` إلى `Neon`', pass: matOk, detail: matOk ? 'Neon' : 'wrong' },
          { name: 'طباعة `"City Lights ON!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان Lighting.ClockTime 💡', ok: clockOk && matOk && outOk }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'ClosestTargetFinder.lua',
      title: 'محدّد أقرب هدف للمطاردة (`Magnitude` + `table.sort`)',
      story: 'لديك NPC في `(0, 0, 0)` ولاعبان: `"Omar"` عند `(30, 0, 40)` (مسافة 50) و `"Sami"` عند `(6, 0, 8)` (مسافة 10). احسب المسافة بـ `.Magnitude`، رتّبهما بـ `table.sort`، واطبع `"Target: Sami (10)"`!',
      requirements: [
        'احسب `(p.pos - npcPos).Magnitude` لكل لاعب وأضف `{ dist, p.name }` إلى جدول `list`.',
        'رتّب `list` تصاعدياً بـ `table.sort` واطبع `"Target: " .. list[1][2] .. " (" .. list[1][1] .. ")"`.'
      ],
      hint: 'table.sort(list, function(a, b) return a[1] < b[1] end) ثم print("Target: " .. list[1][2] .. " (" .. list[1][1] .. ")").',
      starterCode: `local npcPos = Vector3.new(0, 0, 0)\nlocal targets = {\n  { name = "Omar", pos = Vector3.new(30, 0, 40) },\n  { name = "Sami", pos = Vector3.new(6, 0, 8) }\n}\n\n-- احسب المسافات بـ .Magnitude ورتّبها بـ table.sort واطبع "Target: Sami (10)"\n`,
      referenceSolution: `local npcPos = Vector3.new(0, 0, 0)\nlocal targets = {\n  { name = "Omar", pos = Vector3.new(30, 0, 40) },\n  { name = "Sami", pos = Vector3.new(6, 0, 8) }\n}\nlocal list = {}\nfor _, t in pairs(targets) do\n  local dist = (t.pos - npcPos).Magnitude\n  table.insert(list, { dist, t.name })\nend\ntable.sort(list, function(a, b) return a[1] < b[1] end)\nprint("Target: " .. list[1][2] .. " (" .. list[1][1] .. ")")`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Target: Sami (10)'));
        const tests = [
          { name: 'فرز المسافات وطباعة `"Target: Sami (10)"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان Magnitude و table.sort 🧭', ok }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'إطلاق مقذوف عبر `RemoteEvent` (`Projectile Physics` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يرسل `FireClient` موقع الهدف `Vector3.new(0, 0, -20)` عبر `FireballEvent:FireServer(...)`، فيستقبله `FireServer` ويحسب `dir = (targetPos - origin).Unit` و `vel = dir * 100` ويطبع `"Launched! Z=" .. vel.Z`!',
      requirements: [
        'داخل `FireServer` (`ServerScriptService`): اربط `ReplicatedStorage.FireballEvent.OnServerEvent:Connect(function(player, targetPos) ... end)` لحساب `dir = (targetPos - Vector3.new(0, 0, 0)).Unit` و `vel = dir * 100` وطباعة `"Launched! Z=" .. vel.Z`.',
        'داخل `FireClient` (`StarterPlayerScripts`): أرسل `ReplicatedStorage.FireballEvent:FireServer(Vector3.new(0, 0, -20))`.'
      ],
      hint: 'في FireServer احسب local dir = (targetPos - Vector3.new(0, 0, 0)).Unit و local vel = dir * 100 ثم print("Launched! Z=" .. vel.Z).',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'FireballEvent' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'FireServer', source: `local re = game.ReplicatedStorage:WaitForChild("FireballEvent")\n\n-- اربط re.OnServerEvent لحساب dir و vel = dir * 100 وطباعة "Launched! Z=-100"\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'FireClient', source: `local re = game.ReplicatedStorage:WaitForChild("FireballEvent")\n\n-- أرسل re:FireServer(Vector3.new(0, 0, -20))\n` }
      ],
      referenceSolution: `-- في FireServer:\nlocal re = game.ReplicatedStorage:WaitForChild("FireballEvent")\nre.OnServerEvent:Connect(function(player, targetPos)\n  local dir = (targetPos - Vector3.new(0, 0, 0)).Unit\n  local vel = dir * 100\n  print("Launched! Z=" .. vel.Z)\nend)\n\n-- في FireClient:\nlocal re = game.ReplicatedStorage:WaitForChild("FireballEvent")\nre:FireServer(Vector3.new(0, 0, -20))`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Launched! Z=-100'));
        const tests = [
          { name: 'إرسال الهدف من العميل وحساب سرعة المقذوف (`"Launched! Z=-100"`)', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'معمارية إطلاق المقذوفات بالفيزياء 🔥', ok }] };
      }
    }
  ]
};
