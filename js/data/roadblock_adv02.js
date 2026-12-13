'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-02'] = {
  id: 'rb-adv-02',
  title: 'بوابة تحدي المحترفين #2 — التواصل الشبكي و Vector3 و Coroutines',
  subtitle: 'بعد دروس المحترفين #5–#8: أثبت إتقانك لـ `RemoteEvent`, `RemoteFunction`, `Vector3`, و `Coroutines` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'VectorTeleport.lua',
      title: 'بوابة انتقال ثلاثية الأبعاد (`Vector3` + `HumanoidRootPart`)',
      story: 'اضبط منصة الانتقال `game.Workspace.Part` في الموقع `(20, 4, -10)`، ثم انقل `HumanoidRootPart` فوقها بـ `+5` على محور `Y`!',
      requirements: [
        'اضبط `game.Workspace.Part.Position = Vector3.new(20, 4, -10)`.',
        'انقل `game.Players.LocalPlayer.Character.HumanoidRootPart.Position` إلى `part.Position + Vector3.new(0, 5, 0)` واطبع `"Teleported!"`.'
      ],
      hint: 'part.Position = Vector3.new(20, 4, -10) ثم hrp.Position = part.Position + Vector3.new(0, 5, 0) print("Teleported!")',
      starterCode: `local part = game.Workspace.Part\nlocal hrp = game.Players.LocalPlayer.Character.HumanoidRootPart\n\n-- اضبط موقع Part ثم انقل hrp فوقها بـ +5 على محور Y\n`,
      referenceSolution: `local part = game.Workspace.Part\nlocal hrp = game.Players.LocalPlayer.Character.HumanoidRootPart\npart.Position = Vector3.new(20, 4, -10)\nhrp.Position = part.Position + Vector3.new(0, 5, 0)\nprint("Teleported!")`,
      evaluate: (res) => {
        const hrp = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('HumanoidRootPart');
        const posOk = Boolean(hrp && hrp.Position.X === 20 && hrp.Position.Y === 9 && hrp.Position.Z === -10);
        const outOk = res.outputs.some(s => String(s).includes('Teleported!'));
        const tests = [
          { name: 'نقل `HumanoidRootPart` إلى `(20, 9, -10)`', pass: posOk, detail: hrp ? hrp.Position.toString() : 'nil' },
          { name: 'طباعة `"Teleported!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان Vector3 و HumanoidRootPart', ok: posOk && outOk }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'CoroutineWave.lua',
      title: 'موجات أعداء بـ `Coroutines` (`create` / `resume` / `status`)',
      story: 'ابنِ مسار `Coroutine` يطبع `"Wave 1"` و `"Wave 2"` مع فحص حالته قبل وبعد التشغيل!',
      requirements: [
        'أنشئ `waveCo = coroutine.create(function(n) ... end)` يطبع `"Wave " .. n` ثم `"Wave " .. (n + 1)`.',
        'اطبع `coroutine.status(waveCo)` قبل التشغيل (`suspended`)، ثم استدعِ `coroutine.resume(waveCo, 1)`، ثم اطبع `coroutine.status(waveCo)` بعد الانتهاء (`dead`).'
      ],
      hint: 'local waveCo = coroutine.create(function(n) print("Wave " .. n) print("Wave " .. (n + 1)) end) ثم status و resume و status.',
      starterCode: `-- أنشئ waveCo بـ coroutine.create واطبع حالته قبل وبعد coroutine.resume(waveCo, 1)\n`,
      referenceSolution: `local waveCo = coroutine.create(function(n)\n  print("Wave " .. n)\n  print("Wave " .. (n + 1))\nend)\nprint(coroutine.status(waveCo))\ncoroutine.resume(waveCo, 1)\nprint(coroutine.status(waveCo))`,
      evaluate: (res) => {
        const s1 = res.outputs.some(s => String(s).trim() === 'suspended');
        const wOk = res.outputs.some(s => String(s).includes('Wave 1')) && res.outputs.some(s => String(s).includes('Wave 2'));
        const s2 = res.outputs.some(s => String(s).trim() === 'dead');
        const tests = [
          { name: 'حالة المسار قبل التشغيل `"suspended"`', pass: s1, detail: s1 ? 'OK' : 'missing' },
          { name: 'طباعة `"Wave 1"` و `"Wave 2"` عبر `coroutine.resume(waveCo, 1)`', pass: wOk, detail: wOk ? 'OK' : 'missing' },
          { name: 'حالة المسار بعد الانتهاء `"dead"`', pass: s2, detail: s2 ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان دورة حياة Coroutine', ok: s1 && wOk && s2 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'متجر سيوف آمن (`RemoteFunction` + `ServerStorage` + `Clone` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يطلب `ShopClient` شراء `"GoldSword"` (سعرها 30) عبر `BuyToolRF:InvokeServer("GoldSword", 30)`، ويتحقق `ShopServer` من الرصيد ويخصم 30 وينسخ السيف من `ServerStorage` إلى `player.Backpack` (أو `StarterPack`) ويعيد `true`!',
      requirements: [
        'داخل `ShopServer` (`ServerScriptService`): اضبط `ReplicatedStorage.BuyToolRF.OnServerInvoke = function(player, toolName, price)` ليخصم `price` من `player.leaderstats.Coins.Value` وينسخ الأداة من `ServerStorage` إلى `player.Backpack` (أو `StarterPack`) ويعيد `true` (أو `false` عند عدم كفاية الرصيد).',
        'داخل `ShopClient` (`StarterPlayerScripts`): استدعِ `local ok = ReplicatedStorage.BuyToolRF:InvokeServer("GoldSword", 30)` واطبع `"Bought!"` إذا كانت `ok == true`.'
      ],
      hint: 'في ShopServer استخدم game.ServerStorage:FindFirstChild(toolName):Clone() وضعه في player.Backpack.',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteFunction', name: 'BuyToolRF' },
        { parentPath: 'ServerStorage', className: 'Tool', name: 'GoldSword' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ShopServer', source: `local rf = game.ReplicatedStorage:WaitForChild("BuyToolRF")\n\n-- اضبط rf.OnServerInvoke لخصم price ونسخ الأداة من ServerStorage إلى player.Backpack وإرجاع true/false\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ShopClient', source: `local rf = game.ReplicatedStorage:WaitForChild("BuyToolRF")\n\n-- استدعِ rf:InvokeServer("GoldSword", 30) واطبع "Bought!" عند النجاح\n` }
      ],
      referenceSolution: `-- في ShopServer:\nlocal rf = game.ReplicatedStorage:WaitForChild("BuyToolRF")\nrf.OnServerInvoke = function(player, toolName, price)\n  local coins = player.leaderstats.Coins\n  local tool = game.ServerStorage:FindFirstChild(toolName)\n  if tool and coins.Value >= price then\n    coins.Value -= price\n    local clone = tool:Clone()\n    clone.Parent = player:FindFirstChild('Backpack') or game.StarterPack\n    return true\n  end\n  return false\nend\n\n-- في ShopClient:\nlocal rf = game.ReplicatedStorage:WaitForChild("BuyToolRF")\nlocal ok = rf:InvokeServer("GoldSword", 30)\nif ok then print("Bought!") end`,
      evaluate: (res) => {
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const bp = res.mockPlayer.FindFirstChild('Backpack') || res.services.StarterPack;
        const hasSword = Boolean(bp && bp.FindFirstChild('GoldSword'));
        const outOk = res.outputs.some(s => String(s).includes('Bought!'));
        const tests = [
          { name: 'خصم `30` من `Coins` على السيرفر (`Coins == 70`)', pass: coins === 70, detail: `Coins=${coins}` },
          { name: 'نسخ `"GoldSword"` من `ServerStorage` إلى `player.Backpack` (أو `StarterPack`)', pass: hasSword, detail: hasSword ? 'In Backpack' : 'missing' },
          { name: 'استقبال `true` في `ShopClient` وطباعة `"Bought!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'بناء متجر آمن بـ RemoteFunction + ServerStorage 🛒', ok: coins === 70 && hasSword && outOk }] };
      }
    }
  ]
};
