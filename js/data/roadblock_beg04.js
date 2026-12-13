'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-beg-04'] = {
  id: 'rb-beg-04',
  title: 'بوابة التحدي #4 (الختامية) — الجداول والإحصائيات ولعبتك الأولى 🏆',
  subtitle: 'ختام مسار المبتدئين (#15–#18): اجمع `math.random`, `Color3.fromRGB`, `Instance.new`, `leaderstats`, `Tables`, `pairs/ipairs`, و `CanCollide` في تحديات حقيقية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 160, fileName: 'LootBox.lua',
      title: 'صندوق الحظ والمخزون (`math.random` + `Arrays`)',
      story: 'أنشئ مصفوفة مخزون، أضف لها عنصراً جديداً بـ `table.insert`، وابحث عنه بـ `table.find`، ثم غيّر لون `Part` عشوائياً.',
      requirements: [
        'أنشئ مصفوفة `local inv = {"Sword", "Shield"}` ثم أضف `"Potion"` باستخدام `table.insert`.',
        'اطبع موقع `"Potion"` عبر `table.find(inv, "Potion")` (يجب أن يطبع `3`).',
        'غيّر `game.Workspace.Part.Color` باستخدام `Color3.fromRGB(math.random(0, 255), math.random(0, 255), math.random(0, 255))`.'
      ],
      hint: 'table.insert(inv, "Potion")\nprint(table.find(inv, "Potion"))\ngame.Workspace.Part.Color = Color3.fromRGB(math.random(0,255), math.random(0,255), math.random(0,255))',
      starterCode: `local inv = {"Sword", "Shield"}\n\n-- أضف Potion واطبع موقعها وغيّر لون Part عشوائياً\n`,
      referenceSolution: `local inv = {"Sword", "Shield"}\ntable.insert(inv, "Potion")\nprint(table.find(inv, "Potion"))\ngame.Workspace.Part.Color = Color3.fromRGB(math.random(0, 255), math.random(0, 255), math.random(0, 255))`,
      evaluate: (res, code) => {
        const printed3 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 3);
        const tests = [
          { name: 'استخدام `table.insert` و `table.find`', pass: /table\.insert/.test(code) && /table\.find/.test(code), detail: 'OK' },
          { name: 'طباعة الموقع `3` لـ `"Potion"`', pass: printed3, detail: printed3 ? 'Index 3 OK' : 'لم يُطبع 3' },
          { name: 'تلوين القطعة عشوائياً بـ `Color3.fromRGB` و `math.random`', pass: /Color3\.fromRGB/.test(code) && /math\.random/.test(code), detail: `Color=${res.workspace.Part.Color}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تطبيق عشوائية كاملة (0..255)', ok: /255/.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 220, fileName: 'MenuAndStats.lua',
      title: 'قاموس المتجر وإحصائيات اللاعب (`Dictionary` + `pairs` + `Instance.new`)',
      story: 'احسب مجموع أسعار قائمة طعام باستخدام `pairs()`، وخزّن النتيجة داخل `IntValue` في مجلد `"leaderstats"`.',
      requirements: [
        'أنشئ قاموساً `local menu = { Burger = 15, Cola = 5, Cake = 10 }` واحسب مجموع أسعاره عبر حلقة `pairs(menu)`.',
        'أنشئ `Instance.new("Folder")` باسم `"leaderstats"` وداخله `IntValue` باسم `"Total"` وقيمته المجموع (`30`), ثم اطبع `total.Value`.'
      ],
      hint: 'local sum = 0\nfor _, price in pairs(menu) do sum += price end\n-- ثم أنشئ Folder و IntValue بـ Instance.new',
      starterCode: `local menu = { Burger = 15, Cola = 5, Cake = 10 }\n\n-- احسب المجموع بـ pairs() وخزّنه في IntValue داخل leaderstats\n`,
      referenceSolution: `local menu = { Burger = 15, Cola = 5, Cake = 10 }\nlocal sum = 0\nfor _, price in pairs(menu) do\n  sum += price\nend\nlocal ls = Instance.new("Folder")\nls.Name = "leaderstats"\nls.Parent = game.Workspace\nlocal total = Instance.new("IntValue")\ntotal.Name = "Total"\ntotal.Value = sum\ntotal.Parent = ls\nprint(total.Value)`,
      evaluate: (res, code) => {
        const printed30 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 30);
        const tests = [
          { name: 'استخدام حلقة `pairs()` لحساب المجموع', pass: /\bpairs\s*\(/.test(code), detail: 'pairs() OK' },
          { name: 'إنشاء `"leaderstats"` و `IntValue` عبر `Instance.new`', pass: /Instance\.new\s*\(\s*["']Folder["']/.test(code) && /Instance\.new\s*\(\s*["']IntValue["']/.test(code), detail: 'Instance.new OK' },
          { name: 'طباعة المجموع الصحيح `30`', pass: printed30, detail: printed30 ? '30 OK' : 'المطلوب طباعة 30' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام عامل الاختصار `+=`', ok: /\+=/.test(code) }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (التحدي الختامي 🏆)', xp: 350, mode: 'studio', showTriggers: true,
      title: 'لعبة Timed Obby المصغّرة (`Gate` + `Coin` + `leaderstats`)',
      story: 'التحدي الختامي لمسار المبتدئين! اربط زر المرحلة لفتح البوابة (`CanCollide = false`)، واربط العملة لإضافة رصيد عشوائي (`1..5`) إلى `leaderstats.Coins`!',
      requirements: [
        'في `MainScript` (`ServerScriptService`): اربط `Stage1Button.Touched` لفتح `Stage1Gate` (`Transparency = 0.5` و `CanCollide = false`).',
        'اربط `GoldCoin.Touched` لاستخدام `game.Players:GetPlayerFromCharacter(otherPart.Parent)` وإضافة `math.random(1, 5)` إلى `player.leaderstats.Coins.Value` بـ `+=` وجعل `GoldCoin.Transparency = 0.75`.'
      ],
      hint: 'local gate = workspace:WaitForChild("Stage1Gate")\nbtn.Touched:Connect(function() gate.Transparency = 0.5 gate.CanCollide = false end)',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'Stage1Button', props: { BrickColor: 'Really red', Material: 'Neon', Anchored: true } },
        { parentPath: 'Workspace', className: 'Part', name: 'Stage1Gate', props: { BrickColor: 'Bright green', Anchored: true, CanCollide: true } },
        { parentPath: 'Workspace', className: 'Part', name: 'GoldCoin', props: { BrickColor: 'Bright yellow', Material: 'Neon', Anchored: true, CanCollide: false } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'MainScript', source: `local btn = game.Workspace:WaitForChild("Stage1Button")\nlocal gate = game.Workspace:WaitForChild("Stage1Gate")\nlocal coin = game.Workspace:WaitForChild("GoldCoin")\n\n-- 1. اربط btn.Touched لفتح البوابة (Transparency = 0.5, CanCollide = false)\n-- 2. اربط coin.Touched لإضافة math.random(1, 5) إلى player.leaderstats.Coins.Value\n` }
      ],
      referenceSolution: `local btn = game.Workspace:WaitForChild("Stage1Button")\nlocal gate = game.Workspace:WaitForChild("Stage1Gate")\nlocal coin = game.Workspace:WaitForChild("GoldCoin")\n\nbtn.Touched:Connect(function(hit)\n  if hit.Parent:FindFirstChild("Humanoid") then\n    gate.Transparency = 0.5\n    gate.CanCollide = false\n  end\nend)\n\nlocal collected = false\ncoin.Touched:Connect(function(hit)\n  local player = game.Players:GetPlayerFromCharacter(hit.Parent)\n  if player and not collected then\n    collected = true\n    player.leaderstats.Coins.Value += math.random(1, 5)\n    coin.Transparency = 0.75\n  end\nend)`,
      evaluate: (res, nodes) => {
        const beforeCoins = res.mockPlayer.leaderstats.Coins.Value;
        res.triggerPartTouched('Stage1Button');
        res.triggerPartTouched('GoldCoin');
        const gate = res.services.Workspace.FindFirstChild('Stage1Gate');
        const coin = res.services.Workspace.FindFirstChild('GoldCoin');
        const afterCoins = res.mockPlayer.leaderstats.Coins.Value;
        const diff = afterCoins - beforeCoins;
        const gateOk = Boolean(gate && gate.CanCollide === false && Math.abs(gate.Transparency - 0.5) < 0.001);
        const coinOk = Boolean(coin && Math.abs(coin.Transparency - 0.75) < 0.001);
        const coinsAdded = diff >= 1 && diff <= 5;
        const tests = [
          { name: 'فتح البوابة عند لمس الزر (`CanCollide = false` و `Transparency = 0.5`)', pass: gateOk, detail: gate ? `Collide=${gate.CanCollide}, T=${gate.Transparency}` : 'nil' },
          { name: 'جمع العملة وزيادة `leaderstats.Coins` بمقدار `1..5`', pass: coinsAdded, detail: `Before=${beforeCoins} → After=${afterCoins} (+${diff})` },
          { name: 'تغيير شفافية العملة إلى `0.75` بعد الجمع', pass: coinOk, detail: coin ? `T=${coin.Transparency}` : 'nil' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'إتمام التحدي الختامي لمسار المبتدئين 🏆', ok: gateOk && coinsAdded && coinOk }] };
      }
    }
  ]
};
