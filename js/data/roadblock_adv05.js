'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-05'] = {
  id: 'rb-adv-05',
  title: 'بوابة تحدي المحترفين #5 — DataStore و OrderedDataStore و Badges و Animations',
  subtitle: 'بعد دروس المحترفين #17–#20: أثبت إتقانك لحفظ البيانات بـ `pcall()` ولوحات الصدارة العالمية والأوسمة والتحريك في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'SafeSave.lua',
      title: 'حفظ آمن لبيانات اللاعب (`DataStoreService` + `pcall()`)',
      story: 'احفظ رصيد اللاعب `500` للمفتاح `"User_77"` في مخزن `"PlayerStats"` باستخدام `pcall()`، ثم استرجعه واطبع `"Loaded: 500"`!',
      requirements: [
        'اجلب `DataStoreService:GetDataStore("PlayerStats")`.',
        'احفظ `500` للمفتاح `"User_77"` داخل `pcall()`, ثم استرجعه بـ `:GetAsync("User_77")` داخل `pcall()` واطبع `"Loaded: " .. val`.'
      ],
      hint: 'local ds = game:GetService("DataStoreService"):GetDataStore("PlayerStats") ثم pcall للحفظ و pcall للاسترجاع ثم print("Loaded: " .. val).',
      starterCode: `local DSS = game:GetService("DataStoreService")\nlocal ds = DSS:GetDataStore("PlayerStats")\n\n-- احفظ 500 للمفتاح "User_77" ثم استرجعه داخل pcall واطبع "Loaded: 500"\n`,
      referenceSolution: `local DSS = game:GetService("DataStoreService")\nlocal ds = DSS:GetDataStore("PlayerStats")\npcall(function() ds:SetAsync("User_77", 500) end)\nlocal ok, val = pcall(function() return ds:GetAsync("User_77") end)\nif ok then print("Loaded: " .. val) end`,
      evaluate: (res) => {
        const ds = res.services.DataStoreService.GetDataStore('PlayerStats');
        const savedOk = ds && ds.GetAsync('User_77') === 500;
        const outOk = res.outputs.some(s => String(s).includes('Loaded: 500'));
        const tests = [
          { name: 'حفظ `500` للمفتاح `"User_77"` في `"PlayerStats"`', pass: savedOk, detail: savedOk ? '500' : 'missing' },
          { name: 'استرجاع القيمة وطباعة `"Loaded: 500"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان DataStore + pcall() 💾', ok: savedOk && outOk }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'LeaderboardFormat.lua',
      title: 'منسّق لوحة الصدارة العالمية (`OrderedDataStore` Entries)',
      story: 'لديك جدول `topPlayers` مرتّب تنازلياً؛ مرّ عليه بحلقة `for` واطبع كل لاعب بصيغة `"#1 Sami - 900"` مع حساب مجموع النقاط وطباعة `"Sum: 1650"`!',
      requirements: [
        'مرّ على `topPlayers` بحلقة `for rank, entry in pairs(topPlayers) do` واطبع `"#" .. rank .. " " .. entry.key .. " - " .. entry.value`.',
        'احسب مجموع `entry.value` واطبع `"Sum: " .. total` (`1650`).'
      ],
      hint: 'local total = 0 ثم داخل حلقة for اجمع total += entry.value واطبع الصف، ثم print("Sum: " .. total).',
      starterCode: `local topPlayers = {\n  { key = "Sami", value = 900 },\n  { key = "Noor", value = 750 }\n}\n\n-- اطبع الصفوف واحسب المجموع\n`,
      referenceSolution: `local topPlayers = {\n  { key = "Sami", value = 900 },\n  { key = "Noor", value = 750 }\n}\nlocal total = 0\nfor rank, entry in pairs(topPlayers) do\n  total += entry.value\n  print("#" .. rank .. " " .. entry.key .. " - " .. entry.value)\nend\nprint("Sum: " .. total)`,
      evaluate: (res) => {
        const r1 = res.outputs.some(s => String(s).includes('#1 Sami - 900'));
        const r2 = res.outputs.some(s => String(s).includes('#2 Noor - 750'));
        const sumOk = res.outputs.some(s => String(s).includes('Sum: 1650'));
        const tests = [
          { name: 'طباعة الصف الأول `"#1 Sami - 900"`', pass: r1, detail: r1 ? 'OK' : 'missing' },
          { name: 'طباعة الصف الثاني `"#2 Noor - 750"`', pass: r2, detail: r2 ? 'OK' : 'missing' },
          { name: 'طباعة المجموع `"Sum: 1650"`', pass: sumOk, detail: sumOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان عرض OrderedDataStore 🏆', ok: r1 && r2 && sumOk }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'نظام مكافأة وحفظ بيانات (`DataStoreService` + `pcall` داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يقرأ `SaveServer` عملات اللاعب (`player.leaderstats.Coins.Value`)، يضيف لها `50` كمكافأة إنجاز، ثم يحفظ الرصيد الجديد (`150`) في `DataStoreService:GetDataStore("MainSave")` بمفتاح `tostring(player.UserId)` داخل `pcall()` ويطبع `"Saved 150"`!',
      requirements: [
        'داخل `SaveServer` (`ServerScriptService`): أضف `50` إلى `game.Players.LocalPlayer.leaderstats.Coins.Value` (ليصبح `150`).',
        'احفظ القيمة الجديدة في `DataStoreService:GetDataStore("MainSave")` بمفتاح `tostring(player.UserId)` داخل `pcall()` واطبع `"Saved 150"`.'
      ],
      hint: 'local player = game.Players.LocalPlayer player.leaderstats.Coins.Value += 50 ثم pcall(function() ds:SetAsync(tostring(player.UserId), player.leaderstats.Coins.Value) end).',
      starterNodes: [
        { parentPath: 'ServerScriptService', className: 'Script', name: 'SaveServer', source: `local DSS = game:GetService("DataStoreService")\nlocal mainSave = DSS:GetDataStore("MainSave")\nlocal player = game.Players.LocalPlayer\n\n-- أضف 50 إلى Coins.Value ثم احفظه في mainSave بمفتاح tostring(player.UserId) داخل pcall واطبع "Saved 150"\n` }
      ],
      referenceSolution: `local DSS = game:GetService("DataStoreService")\nlocal mainSave = DSS:GetDataStore("MainSave")\nlocal player = game.Players.LocalPlayer\nplayer.leaderstats.Coins.Value += 50\nlocal ok = pcall(function()\n  mainSave:SetAsync(tostring(player.UserId), player.leaderstats.Coins.Value)\nend)\nif ok then\n  print("Saved " .. player.leaderstats.Coins.Value)\nend`,
      evaluate: (res) => {
        const coins = res.mockPlayer.leaderstats && res.mockPlayer.leaderstats.Coins ? res.mockPlayer.leaderstats.Coins.Value : 0;
        const ds = res.services.DataStoreService.GetDataStore('MainSave');
        const key = String(res.mockPlayer.UserId || 1001);
        const saved = ds ? ds.GetAsync(key) : null;
        const outOk = res.outputs.some(s => String(s).includes('Saved 150'));
        const tests = [
          { name: 'رفع `leaderstats.Coins.Value` إلى `150`', pass: coins === 150, detail: `Coins=${coins}` },
          { name: 'حفظ `150` في `MainSave` بمفتاح `UserId`', pass: saved === 150, detail: `Saved=${saved}` },
          { name: 'طباعة `"Saved 150"` بعد نجاح `pcall`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'نظام حفظ ومكافأة آمن بـ DataStore + pcall 💾', ok: coins === 150 && saved === 150 && outOk }] };
      }
    }
  ]
};
