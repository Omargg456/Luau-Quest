'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-06'] = {
  id: 'rb-adv-06',
  title: 'بوابة تحدي المحترفين #6 — المشتريات والنصوص المتقدمة و RunService',
  subtitle: 'بعد دروس المحترفين #21–#24: أثبت إتقانك لـ `Gamepasses`, `Developer Products`, `string` Library, و `RunService` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'ChatCommandParser.lua',
      title: 'محلّل أوامر الشات (`string.split` + `string.lower` + `string.format`)',
      story: 'حلّل أمر الشات `"/GIVE Ahmad 500"` بتقسيمه عبر `string.split(cmd, " ")`، حوّل الأمر الأول لحروف صغيرة، واطبع `"Giving 500 to Ahmad"` عبر `string.format`!',
      requirements: [
        'قسّم `cmd = "/GIVE Ahmad 500"` باستخدام `string.split(cmd, " ")`.',
        'تحقق من `string.lower(parts[1]) == "/give"` واطبع `string.format("Giving %s to %s", parts[3], parts[2])`.'
      ],
      hint: 'local parts = string.split(cmd, " ") if string.lower(parts[1]) == "/give" then print(string.format("Giving %s to %s", parts[3], parts[2])) end',
      starterCode: `local cmd = "/GIVE Ahmad 500"\n\n-- قسّم cmd بـ string.split وتحقق من "/give" ثم اطبع "Giving 500 to Ahmad" عبر string.format\n`,
      referenceSolution: `local cmd = "/GIVE Ahmad 500"\nlocal parts = string.split(cmd, " ")\nif string.lower(parts[1]) == "/give" then\n  print(string.format("Giving %s to %s", parts[3], parts[2]))\nend`,
      evaluate: (res) => {
        const ok = res.outputs.some(s => String(s).includes('Giving 500 to Ahmad'));
        const tests = [
          { name: 'تحليل الأمر وطباعة `"Giving 500 to Ahmad"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان string.split و string.format 🔤', ok }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'ProductProcessor.lua',
      title: 'معالج منتجات المطورين (`productFunctions` + `pcall` + `DataStore`)',
      story: 'سجّل منتجاً رقم `55` في جدول `productFunctions` يضيف `150` عملة للاعب، نفّذه داخل `pcall()`, واحفظ المفتاح `"1001_PURCHASE_1"` بقيمة `true` في `DataStoreService:GetDataStore("Receipts")`!',
      requirements: [
        'سجّل `productFunctions[55]` لإضافة `150` إلى `game.Players.LocalPlayer.leaderstats.Coins.Value` وإرجاع `true`.',
        'نفّذه عبر `pcall` واحفظ `"1001_PURCHASE_1" = true` في `DataStoreService:GetDataStore("Receipts")` واطبع `"Granted!"`.'
      ],
      hint: 'productFunctions[55] = function() ... return true end ثم pcall للتنفيذ و pcall لـ store:SetAsync("1001_PURCHASE_1", true) ثم print("Granted!").',
      starterCode: `local DSS = game:GetService("DataStoreService")\nlocal receipts = DSS:GetDataStore("Receipts")\nlocal productFunctions = {}\n\n-- سجّل المنتج 55 ونفّذه بـ pcall واحفظ الإيصال "1001_PURCHASE_1"\n`,
      referenceSolution: `local DSS = game:GetService("DataStoreService")\nlocal receipts = DSS:GetDataStore("Receipts")\nlocal productFunctions = {}\nproductFunctions[55] = function()\n  game.Players.LocalPlayer.leaderstats.Coins.Value += 150\n  return true\nend\nlocal ok, granted = pcall(productFunctions[55])\nif ok and granted then\n  pcall(function() receipts:SetAsync("1001_PURCHASE_1", true) end)\n  print("Granted!")\nend`,
      evaluate: (res) => {
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const ds = res.services.DataStoreService.GetDataStore('Receipts');
        const recOk = ds && ds.GetAsync('1001_PURCHASE_1') === true;
        const outOk = res.outputs.some(s => String(s).includes('Granted!'));
        const tests = [
          { name: 'زيادة `Coins.Value` إلى `250` عبر `productFunctions[55]`', pass: coins === 250, detail: `Coins=${coins}` },
          { name: 'حفظ الإيصال `"1001_PURCHASE_1" = true` في `"Receipts"`', pass: recOk, detail: recOk ? 'Saved' : 'missing' },
          { name: 'طباعة `"Granted!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان Developer Products + Receipts 💳', ok: coins === 250 && recOk && outOk }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'حماية وحدة مشتركة بـ `RunService:IsServer()` (`ModuleScript` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، ابنِ وحدة `SecureMod` في `ReplicatedStorage` تتحقق من `RunService:IsServer()` قبل تنفيذ دالة `SecureMod.reward(player)`، ثم استدعِها من `ServerRunner` عبر `require()`!',
      requirements: [
        'داخل `SecureMod` (`ReplicatedStorage`): عرّف `SecureMod.reward(player)` بحيث تخرج بـ `return` إذا كانت `RunService:IsClient()`، وتزيد `player.leaderstats.Coins.Value += 75` وتطبع `"Server rewarded!"` على السيرفر.',
        'داخل `ServerRunner` (`ServerScriptService`): استورد `SecureMod` عبر `require()` واستدعِ `SecureMod.reward(game.Players.LocalPlayer)`.'
      ],
      hint: 'في SecureMod استخدم game:GetService("RunService"):IsClient() كحارس، وفي ServerRunner استدعِ require(...) ثم SecureMod.reward(game.Players.LocalPlayer).',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'SecureMod', source: `local RunService = game:GetService("RunService")\nlocal SecureMod = {}\n\n-- عرّف SecureMod.reward(player) مع حارس RunService:IsClient() لزيادة Coins بـ 75 وطباعة "Server rewarded!"\n\nreturn SecureMod` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ServerRunner', source: `-- استورد SecureMod عبر require() واستدعِ SecureMod.reward(game.Players.LocalPlayer)\n` }
      ],
      referenceSolution: `-- في SecureMod:\nlocal RunService = game:GetService("RunService")\nlocal SecureMod = {}\nfunction SecureMod.reward(player)\n  if RunService:IsClient() then return end\n  player.leaderstats.Coins.Value += 75\n  print("Server rewarded!")\nend\nreturn SecureMod\n\n-- في ServerRunner:\nlocal SecureMod = require(game.ReplicatedStorage:WaitForChild("SecureMod"))\nSecureMod.reward(game.Players.LocalPlayer)`,
      evaluate: (res) => {
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const outOk = res.outputs.some(s => String(s).includes('Server rewarded!'));
        const tests = [
          { name: 'استيراد `SecureMod` وزيادة `Coins.Value` إلى `175` على السيرفر', pass: coins === 175, detail: `Coins=${coins}` },
          { name: 'طباعة `"Server rewarded!"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'حماية ModuleScript بـ RunService Context 🛡️', ok: coins === 175 && outOk }] };
      }
    }
  ]
};
