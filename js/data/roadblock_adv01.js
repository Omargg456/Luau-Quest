'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-01'] = {
  id: 'rb-adv-01',
  title: 'بوابة تحدي المحترفين #1 — العميل والسيرفر وحذف الكائنات والأدوات ومكتبة task',
  subtitle: 'بعد دروس المحترفين #1–#4: أثبت إتقانك لـ `LocalScript`, `Debris`, `Tool`, و `task.spawn/delay` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'TempSpawner.lua',
      title: 'مولّد عملات مؤقتة (`Debris:AddItem` + `task.spawn`)',
      story: 'ابنِ دالة `spawnCoin()` تنشئ قطعة `Part` باسم `"GoldCoin"` داخل `game.Workspace` وتُجدول حذفها عبر `Debris:AddItem(coin, 5)` بدون تجميد السكريبت!',
      requirements: [
        'اجلب `Debris` عبر `game:GetService("Debris")`.',
        'استخدم `task.spawn` لإنشاء `Part` باسم `"GoldCoin"` داخل `game.Workspace` وجدول حذفها بـ `Debris:AddItem(coin, 5)` واطبع `"Coin spawned!"`.'
      ],
      hint: 'local Debris = game:GetService("Debris") ثم task.spawn(function() local c = Instance.new("Part") c.Name = "GoldCoin" c.Parent = game.Workspace Debris:AddItem(c, 5) print("Coin spawned!") end)',
      starterCode: `local Debris = game:GetService("Debris")\n\n-- استخدم task.spawn لإنشاء GoldCoin وجدولة حذفها بـ Debris:AddItem(..., 5)\n`,
      referenceSolution: `local Debris = game:GetService("Debris")\n\ntask.spawn(function()\n  local coin = Instance.new("Part")\n  coin.Name = "GoldCoin"\n  coin.Parent = game.Workspace\n  Debris:AddItem(coin, 5)\n  print("Coin spawned!")\nend)`,
      evaluate: (res) => {
        const d = res.services.Debris;
        const ok1 = Boolean(d && d._items && d._items.some(x => x.item && x.item.Name === 'GoldCoin' && x.lifetime === 5));
        const ok2 = res.outputs.some(s => String(s).includes('Coin spawned!'));
        const tests = [
          { name: 'جدولة حذف `"GoldCoin"` بعد 5 ثوانٍ عبر `Debris:AddItem`', pass: ok1, detail: ok1 ? 'Debris OK' : 'missing' },
          { name: 'طباعة `"Coin spawned!"` داخل `task.spawn`', pass: ok2, detail: ok2 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان Debris و task.spawn', ok: ok1 && ok2 }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'PowerTool.lua',
      title: 'أداة سحرية متكاملة (`Tool` + `Handle` + `Activated` + `ScaleTo`)',
      story: 'صمّم أداة `"PowerStaff"` في `game.StarterPack` مع مقبض `Handle` (`Anchored = false`) تتكبر عند التفعيل وتُصدر صوتاً عند التجهيز!',
      requirements: [
        'أنشئ `Tool` باسم `"PowerStaff"` في `game.StarterPack` (`CanBeDropped = false`, `ToolTip = "Power Staff"`).',
        'أضف بداخله `Part` باسم `"Handle"` (`Anchored = false`).',
        'اربط `Equipped` ليطبع `"Staff ready"`، و `Activated` ليضبط `tool:ScaleTo(2)`، و `Deactivated` ليعيد `tool:ScaleTo(1)`.'
      ],
      hint: 'local tool = Instance.new("Tool") ... ثم اربط tool.Equipped و tool.Activated و tool.Deactivated.',
      starterCode: `-- أنشئ PowerStaff في StarterPack مع Handle واربط الأحداث المطلوبة\n`,
      referenceSolution: `local tool = Instance.new("Tool")\ntool.Name = "PowerStaff"\ntool.CanBeDropped = false\ntool.ToolTip = "Power Staff"\ntool.Parent = game.StarterPack\n\nlocal handle = Instance.new("Part")\nhandle.Name = "Handle"\nhandle.Anchored = false\nhandle.Parent = tool\n\ntool.Equipped:Connect(function()\n  print("Staff ready")\nend)\ntool.Activated:Connect(function()\n  tool:ScaleTo(2)\nend)\ntool.Deactivated:Connect(function()\n  tool:ScaleTo(1)\nend)`,
      evaluate: (res) => {
        const t = res.services.StarterPack.FindFirstChild('PowerStaff');
        const h = t && t.FindFirstChild('Handle');
        let s1 = false, s2 = false;
        if (t) {
          t.Equipped._fire();
          t.Activated._fire(); s1 = t.Scale === 2;
          t.Deactivated._fire(); s2 = t.Scale === 1;
        }
        const eqOk = res.outputs.some(s => String(s).includes('Staff ready'));
        const tests = [
          { name: 'إنشاء `PowerStaff` في `StarterPack` مع `Handle` (`Anchored = false`)', pass: Boolean(t && h && h.Anchored === false && t.CanBeDropped === false), detail: 'OK' },
          { name: 'حدث `Equipped` يطبع `"Staff ready"`', pass: eqOk, detail: eqOk ? 'OK' : 'missing' },
          { name: '`Activated` يكبّر الأداة (`ScaleTo(2)`) و `Deactivated` يعيدها (`ScaleTo(1)`)', pass: s1 && s2, detail: `Act=${s1}, Deact=${s2}` }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان برمجة الأدوات (Tools) 🔧', ok: tests.every(x => x.pass) }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 360, mode: 'studio', showTriggers: true,
      title: 'نظام قنبلة مؤقتة مع عزل Client/Server (`LocalScript` + `Debris` + `task.delay` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يطبع الـ `LocalScript` رسالة محلية عند لمس `BombPad`، بينما يجدول الـ `Server Script` انفجار القطعة عبر `task.delay` و `Debris:AddItem`!',
      requirements: [
        'داخل `ClientDetector` (`StarterPlayerScripts`): اجلب `workspace:WaitForChild("BombPad")` واربط `Touched` ليطبع `"Client warning!"`.',
        'داخل `ServerBomb` (`ServerScriptService`): اجلب `Debris` و `workspace:WaitForChild("BombPad")`؛ وعند `Touched` استخدم `task.delay(3, function() print("BOOM!") end)` و `Debris:AddItem(pad, 3)`.'
      ],
      hint: 'في ClientDetector اربط pad.Touched لطباعة "Client warning!"، وفي ServerBomb اربط pad.Touched مع task.delay و Debris:AddItem.',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'BombPad', props: { BrickColor: 'Bright red', Material: 'Neon' } },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ClientDetector', source: `local pad = game.Workspace:WaitForChild("BombPad")\n\n-- اربط pad.Touched لطباعة "Client warning!"\n` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ServerBomb', source: `local Debris = game:GetService("Debris")\nlocal pad = game.Workspace:WaitForChild("BombPad")\n\n-- اربط pad.Touched لتشغيل task.delay(3, ...) لطباعة "BOOM!" و Debris:AddItem(pad, 3)\n` }
      ],
      referenceSolution: `-- في ClientDetector:\nlocal pad = game.Workspace:WaitForChild("BombPad")\npad.Touched:Connect(function() print("Client warning!") end)\n\n-- في ServerBomb:\nlocal Debris = game:GetService("Debris")\nlocal pad = game.Workspace:WaitForChild("BombPad")\npad.Touched:Connect(function()\n  task.delay(3, function() print("BOOM!") end)\n  Debris:AddItem(pad, 3)\nend)`,
      evaluate: (res) => {
        const pad = res.services.Workspace.FindFirstChild('BombPad');
        if (pad && pad.Touched) pad.Touched._fire(res.mockPlayer.Character);
        const cOk = res.outputs.some(s => String(s).includes('Client warning!'));
        const bOk = res.outputs.some(s => String(s).includes('BOOM!'));
        const dOk = Boolean(res.services.Debris && res.services.Debris._items && res.services.Debris._items.some(x => x.item && x.item.Name === 'BombPad' && x.lifetime === 3));
        const tests = [
          { name: 'طباعة `"Client warning!"` من `LocalScript` عند لمس `BombPad`', pass: cOk, detail: cOk ? 'OK' : 'missing' },
          { name: 'تنفيذ `task.delay` وطباعة `"BOOM!"` من السيرفر', pass: bOk, detail: bOk ? 'OK' : 'missing' },
          { name: 'جدولة حذف `BombPad` بعد 3 ثوانٍ عبر `Debris:AddItem`', pass: dOk, detail: dOk ? 'Debris OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'دمج Client/Server + task.delay + Debris ⚡', ok: cOk && bOk && dOk }] };
      }
    }
  ]
};
