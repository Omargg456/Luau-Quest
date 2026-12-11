'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-02'] = {
  id: 'rb-02', title: 'بوابة التحدي #2 — معمارية روبلوكس (Server / Client / Modules / RemoteEvents)',
  subtitle: 'مشاريع حقيقية متعددة السكريبتات داخل Mini Roblox Studio! تكتب في ServerScriptService و StarterPlayerScripts و ReplicatedStorage وتشوف التواصل بينهم حياً.',
  projects: [
    {
      tier: 'bronze', mode: 'studio', badge: '🥉 برونزي (ModuleScript)', xp: 150, title: 'مكتبة قتال مشتركة (ModuleScript + require)',
      story: 'بدل ما تكرر معادلات لعبتك في كل سكريبت، حطها داخل ModuleScript في ReplicatedStorage واستدعها من السيرفر بـ require().',
      requirements: ['في ModuleScript باسم CombatLib داخل ReplicatedStorage: أضف دالة CombatLib.CalculateXP(level) ترجع level * 100.', 'في Script باسم ServerMain داخل ServerScriptService: استدعِ المكتبة بـ require(...) واطبع ناتج CalculateXP(5).'],
      hint: 'في CombatLib اكتب function CombatLib.CalculateXP(level) return level * 100 end، وفي ServerMain استخدم require(RS:WaitForChild("CombatLib")).',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'CombatLib', source: `local CombatLib = {}\n\n-- أضف دالة CalculateXP(level) التي ترجع level * 100\n\nreturn CombatLib` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ServerMain', source: `local RS = game:GetService("ReplicatedStorage")\n-- استخدم require() لتحميل CombatLib وطباعة CalculateXP(5)\n` }
      ],
      referenceSolution: `-- [CombatLib]\nlocal CombatLib = {}\nfunction CombatLib.CalculateXP(level)\n  return level * 100\nend\nreturn CombatLib\n\n-- [ServerMain]\nlocal CombatLib = require(game:GetService("ReplicatedStorage"):WaitForChild("CombatLib"))\nprint(CombatLib.CalculateXP(5))`,
      evaluate: (res, nodes) => {
        const modInst = res.services.ReplicatedStorage.FindFirstChild('CombatLib'); let modTable = null;
        try { if (modInst && res.scriptEnvs.ServerMain) modTable = res.scriptEnvs.ServerMain.globals.require(modInst); } catch {}
        const fnOk = modTable && typeof modTable.CalculateXP === 'function';
        const c5 = fnOk ? modTable.CalculateXP(5) : null, c12 = fnOk ? modTable.CalculateXP(12) : null;
        const printed500 = res.printEvents.flat().some(p => p.type === 'number' && p.value === 500);
        const usedReq = nodes.some(n => n.name === 'ServerMain' && /\brequire\s*\(/.test(n.source || ''));
        const tests = [
          { name: 'تصدير CalculateXP من ModuleScript', pass: Boolean(fnOk), detail: fnOk ? 'OK' : 'غير موجودة' },
          { name: 'CalculateXP(5) == 500 و CalculateXP(12) == 1200', pass: c5 === 500 && c12 === 1200, detail: `Got(5)=${c5}, Got(12)=${c12}` },
          { name: 'استدعاء المكتبة في ServerMain وطباعة 500', pass: usedReq && printed500, detail: printed500 ? '500 Printed' : 'راجع require و print' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'Module في ReplicatedStorage', ok: Boolean(modInst) }, { label: 'استخدام require()', ok: usedReq }] };
      }
    },
    {
      tier: 'silver', mode: 'studio', badge: '🥈 فضي (RemoteEvent)', xp: 220, title: 'تواصل العميل مع السيرفر (Client → Server RemoteEvent)',
      story: 'العميل يطلب مكافأة عبر RemoteEvent في ReplicatedStorage، والسيرفر يضيفها إلى رصيد اللاعب بأمان.',
      requirements: ['في LocalScript (ClientSender): استدعِ GiveReward:FireServer(50).', 'في Script (ServerReceiver): استمع لـ GiveReward.OnServerEvent وأضف amount إلى player.leaderstats.Coins.Value.'],
      hint: 'في OnServerEvent أول باراميتر يوصلك تلقائياً هو player، والثاني هو amount!',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'GiveReward' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ServerReceiver', source: `local RS = game:GetService("ReplicatedStorage")\nlocal GiveReward = RS:WaitForChild("GiveReward")\n\n-- اربط OnServerEvent وأضف amount إلى player.leaderstats.Coins.Value\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ClientSender', source: `local RS = game:GetService("ReplicatedStorage")\nlocal GiveReward = RS:WaitForChild("GiveReward")\n\n-- أرسل 50 إلى السيرفر عبر FireServer\n` }
      ],
      referenceSolution: `-- [ServerReceiver]\nlocal GiveReward = game:GetService("ReplicatedStorage"):WaitForChild("GiveReward")\nGiveReward.OnServerEvent:Connect(function(player, amount)\n  player.leaderstats.Coins.Value += amount\nend)\n\n-- [ClientSender]\nlocal GiveReward = game:GetService("ReplicatedStorage"):WaitForChild("GiveReward")\nGiveReward:FireServer(50)`,
      evaluate: (res) => {
        const ev = res.services.ReplicatedStorage.FindFirstChild('GiveReward');
        const fired = ev && ev._remoteLog.some(l => l.dir === 'C->S' && l.args[0] === 50);
        const coins = res.mockPlayer.leaderstats.Coins.Value, listened = ev && ev.OnServerEvent._listenerCount() > 0;
        const tests = [
          { name: 'استماع السيرفر على GiveReward.OnServerEvent', pass: Boolean(listened), detail: listened ? 'Connected' : 'غير مربوط' },
          { name: 'إرسال العميل عبر :FireServer(50)', pass: Boolean(fired), detail: fired ? 'C->S(50) OK' : 'لم يُرسل 50' },
          { name: 'تحديث رصيد اللاعب على السيرفر (100 → 150)', pass: coins === 150, detail: `Coins = ${coins}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'التعديل على السيرفر فقط', ok: coins === 150 }, { label: 'عزل Client/Server', ok: res.ok }] };
      }
    },
    {
      tier: 'gold', mode: 'studio', badge: '🥇 ذهبي (Full Architecture)', xp: 350, title: 'نظام متجر متكامل (Client ↔ Server + Module + Validation)',
      story: 'متجر آمن ضد الغش: العميل يطلب شراء عنصر بالاسم فقط، السيرفر يجلب السعر من ShopItems، يتحقق من الرصيد، يخصمه، ويرد بـ FireClient!',
      requirements: ['ShopItems يحتوي Sword = 60 و Armor = 120.', 'ShopClient يطلب شراء "Sword" عبر BuyEvent:FireServer("Sword") ويستمع لـ OnClientEvent.', 'ShopServer يتحقق أن الرصيد يكفي، يخصم السعر، ويرد بـ BuyEvent:FireClient(player, "Purchased").', 'حماية من الغش: لو طُلب "Armor" والرصيد غير كافٍ، لا يخصم شيئاً ويرد بـ "InsufficientFunds".'],
      hint: 'local price = ShopItems[itemName]; if price and coins.Value >= price then coins.Value -= price; BuyEvent:FireClient(player, "Purchased") else BuyEvent:FireClient(player, "InsufficientFunds") end',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'BuyEvent' },
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'ShopItems', source: `local ShopItems = {\n  Sword = 60,\n  Armor = 120\n}\nreturn ShopItems` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ShopServer', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyEvent = RS:WaitForChild("BuyEvent")\nlocal ShopItems = require(RS:WaitForChild("ShopItems"))\n\n-- استقبل الطلب، تحقق من السعر والرصيد، اخصم، ورد عبر FireClient\n` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ShopClient', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyEvent = RS:WaitForChild("BuyEvent")\n\n-- استمع لـ OnClientEvent ثم اطلب شراء "Sword"\n` }
      ],
      referenceSolution: `-- [ShopServer]\nlocal RS = game:GetService("ReplicatedStorage")\nlocal BuyEvent = RS:WaitForChild("BuyEvent")\nlocal ShopItems = require(RS:WaitForChild("ShopItems"))\nBuyEvent.OnServerEvent:Connect(function(player, itemName)\n  local price = ShopItems[itemName]\n  local coins = player.leaderstats.Coins\n  if price and coins.Value >= price then\n    coins.Value -= price\n    BuyEvent:FireClient(player, "Purchased")\n  else\n    BuyEvent:FireClient(player, "InsufficientFunds")\n  end\nend)\n\n-- [ShopClient]\nlocal BuyEvent = game:GetService("ReplicatedStorage"):WaitForChild("BuyEvent")\nBuyEvent.OnClientEvent:Connect(function(status) print("Status:", status) end)\nBuyEvent:FireServer("Sword")`,
      evaluate: (res) => {
        const ev = res.services.ReplicatedStorage.FindFirstChild('BuyEvent');
        const c1 = res.mockPlayer.leaderstats.Coins.Value;
        const ok1 = ev && ev._remoteLog.some(l => l.dir === 'S->C' && l.args[0] === 'Purchased');
        const listened = ev && ev.OnClientEvent._listenerCount() > 0;
        if (ev) ev._fireServer(res.mockPlayer, 'Armor');
        const c2 = res.mockPlayer.leaderstats.Coins.Value;
        const ok2 = ev && ev._remoteLog.some(l => l.dir === 'S->C' && l.args[0] === 'InsufficientFunds');
        const tests = [
          { name: 'شراء Sword وخصم 60 من 100 (الباقي 40)', pass: c1 === 40, detail: `Coins = ${c1}` },
          { name: 'رد السيرفر بـ "Purchased" عبر FireClient', pass: Boolean(ok1 && listened), detail: ok1 ? 'S->C Purchased OK' : 'راجع FireClient و OnClientEvent' },
          { name: 'حماية من الغش: رفض Armor بدون خصم الرصيد', pass: c2 === 40 && Boolean(ok2), detail: `Coins=${c2}, Rejected=${Boolean(ok2)}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'التحقق على السيرفر (Anti-Exploit)', ok: c2 === 40 }, { label: 'تواصل ثنائي الاتجاه', ok: Boolean(ok1) }] };
      }
    }
  ]
};
