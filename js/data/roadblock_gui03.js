'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-gui-03'] = {
  id: 'rb-gui-03',
  title: 'بوابة تحدي الواجهات #3 — الواجهات العائمة والفيديو و RichText و ProximityPrompt',
  subtitle: 'بعد دروس الواجهات #9–#12: أثبت إتقانك لـ `BillboardGui`, `VideoFrame`, `RichText`, و `ProximityPrompt` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 160, fileName: 'RichBanner.lua',
      title: 'لافتة ترحيب منسّقة (`RichText` + `Escape Forms`)',
      story: 'صمّم لافتة ترحيب احترافية تستخدم وسوم `RichText` المتعددة وفاصل الأسطر ورموز الهروب.',
      requirements: [
        'أنشئ `TextLabel` باسم `"WelcomeBanner"` داخل `game.StarterGui` وفعّل `RichText = true`.',
        'اجعل `Text` يحتوي على: وسم `<b>...</b>`، وسم `<font color="rgb(0,255,0)">...</font>`، فاصل سطر `<br />`، ورمز الهروب `&lt;`.'
      ],
      hint: 'lbl.RichText = true ثم lbl.Text = \'<b>Welcome</b><br /><font color="rgb(0,255,0)">&lt;VIP&gt;</font>\'',
      starterCode: `-- أنشئ WelcomeBanner بـ RichText = true واستخدم الوسوم المطلوبة\n`,
      referenceSolution: `local lbl = Instance.new("TextLabel")\nlbl.Name = "WelcomeBanner"\nlbl.RichText = true\nlbl.Text = '<b>Welcome</b><br /><font color="rgb(0,255,0)">&lt;VIP&gt;</font>'\nlbl.Parent = game.StarterGui`,
      evaluate: (res) => {
        const lbl = res.services.StarterGui.FindFirstChild('WelcomeBanner');
        const t = lbl ? String(lbl.Text) : '';
        const tests = [
          { name: 'إنشاء `WelcomeBanner` وتفعيل `RichText = true`', pass: Boolean(lbl && lbl.RichText === true), detail: lbl ? `RichText=${lbl.RichText}` : 'nil' },
          { name: 'استخدام `<b>`, `<font color="rgb(0,255,0)">`, `<br />`, و `&lt;`', pass: /<b>.+<\/b>/i.test(t) && /<font\s+color="rgb\(\s*0\s*,\s*255\s*,\s*0\s*\)">.+<\/font>/i.test(t) && /<br\s*\/?>/i.test(t) && t.includes('&lt;'), detail: t.slice(0, 60) }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان وسوم RichText و Escape Forms', ok: tests.every(x => x.pass) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 220, fileName: 'VideoKiosk.lua',
      title: 'شاشة فيديو تفاعلية بـ `ProximityPrompt` (`VideoFrame` + `Triggered`)',
      story: 'ابنِ شاشة فيديو على `game.Workspace.Part` تعمل وتُوقف تلقائياً عندما يتفاعل اللاعب مع `ProximityPrompt`!',
      requirements: [
        'أنشئ `VideoFrame` باسم `"PromoVideo"` داخل `game.Workspace.Part` بـ `Video = "rbxassetid://5608297917"`.',
        'أنشئ `ProximityPrompt` باسم `"PlayPrompt"` داخل `game.Workspace.Part` بـ `ActionText = "Toggle Video"`.',
        'اربط `PlayPrompt.Triggered`: إذا كان `PromoVideo.Playing == false` يشغّله بـ `:Play()`، وإذا كان `true` يوقفه بـ `:Pause()` ويعيد `TimePosition = 0`.'
      ],
      hint: 'داخل prompt.Triggered: if vf.Playing then vf:Pause() vf.TimePosition = 0 else vf:Play() end',
      starterCode: `local part = game.Workspace.Part\n\n-- أنشئ PromoVideo و PlayPrompt واربط التبديل بين Play و Pause\n`,
      referenceSolution: `local part = game.Workspace.Part\nlocal vf = Instance.new("VideoFrame")\nvf.Name = "PromoVideo"\nvf.Video = "rbxassetid://5608297917"\nvf.Parent = part\n\nlocal prompt = Instance.new("ProximityPrompt")\nprompt.Name = "PlayPrompt"\nprompt.ActionText = "Toggle Video"\nprompt.Parent = part\n\nprompt.Triggered:Connect(function(player)\n  if vf.Playing then\n    vf:Pause()\n    vf.TimePosition = 0\n  else\n    vf:Play()\n  end\nend)`,
      evaluate: (res) => {
        const vf = res.workspace.Part.FindFirstChild('PromoVideo');
        const pr = res.workspace.Part.FindFirstChild('PlayPrompt');
        let p1 = false, p2 = true;
        if (pr && vf) {
          pr.Triggered._fire(res.mockPlayer); p1 = vf.Playing === true;
          pr.Triggered._fire(res.mockPlayer); p2 = vf.Playing === false && vf.TimePosition === 0;
        }
        const tests = [
          { name: 'إنشاء `PromoVideo` (`VideoFrame`) و `PlayPrompt` (`ProximityPrompt`)', pass: Boolean(vf && pr && vf.ClassName === 'VideoFrame' && pr.ClassName === 'ProximityPrompt'), detail: 'OK' },
          { name: 'التفعيل #1 يشغّل الفيديو (`Playing == true`)', pass: p1, detail: `Playing=${p1}` },
          { name: 'التفعيل #2 يوقف الفيديو ويعيده للبداية (`Playing == false`, `TimePosition == 0`)', pass: p2, detail: `Stopped=${p2}` }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'تبديل الفيديو عبر ProximityPrompt 🎬', ok: p1 && p2 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 330, mode: 'studio', showTriggers: true,
      title: 'محطة علاج ثلاثية الأبعاد (`BillboardGui` Health Bar + `ProximityPrompt` داخل Studio)',
      story: 'التحدي المتكامل! أنشئ محطة علاج بـ `ProximityPrompt`: عندما يفعّلها اللاعب تُعالج `Humanoid.Health = 100`، ويتحدّث شريط الصحة العائم (`BillboardGui`) تلقائياً عبر `:GetPropertyChangedSignal("Health")`!',
      requirements: [
        'داخل `HealStationScript` (`ServerScriptService`): اربط `workspace.HealPad.HealPrompt.Triggered` ليضبط `player.Character.Humanoid.Health = 100` واطبع `"Healed!"`.',
        'اربط `humanoid:GetPropertyChangedSignal("Health")` ليحدّث `workspace.HealPad.HealthBoard.Meter.Size` إلى `UDim2.new(humanoid.Health / humanoid.MaxHealth, 0, 1, 0)` و `HealthBoard.StatusLabel.Text` إلى `"<b>HP:</b> " .. humanoid.Health`.'
      ],
      hint: 'local pad = workspace:WaitForChild("HealPad") ثم اربط pad.HealPrompt.Triggered و humanoid:GetPropertyChangedSignal("Health").',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'HealPad', props: { BrickColor: 'Bright green', Material: 'Neon' } },
        { parentPath: 'Workspace.HealPad', className: 'ProximityPrompt', name: 'HealPrompt', props: { ObjectText: 'Heal Station', ActionText: 'Heal', HoldDuration: 0 } },
        { parentPath: 'Workspace.HealPad', className: 'BillboardGui', name: 'HealthBoard', props: { Size: '{5,0},{1.5,0}', StudsOffset: { X: 0, Y: 3, Z: 0 } } },
        { parentPath: 'Workspace.HealPad.HealthBoard', className: 'TextLabel', name: 'Meter', props: { Size: '{0.4,0},{1,0}', BackgroundColor3: 'rgb(16,185,129)', Text: '' } },
        { parentPath: 'Workspace.HealPad.HealthBoard', className: 'TextLabel', name: 'StatusLabel', props: { RichText: true, Text: '<b>HP:</b> 40' } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'HealStationScript', source: `local pad = workspace:WaitForChild("HealPad")\nlocal prompt = pad:WaitForChild("HealPrompt")\nlocal board = pad:WaitForChild("HealthBoard")\nlocal humanoid = game.Players.LocalPlayer.Character:WaitForChild("Humanoid")\n\n-- 1. اربط humanoid:GetPropertyChangedSignal("Health") لتحديث board.Meter.Size و board.StatusLabel.Text\n-- 2. اربط prompt.Triggered لعلاج اللاعب (Health = 100) وطباعة "Healed!"\n` }
      ],
      referenceSolution: `local pad = workspace:WaitForChild("HealPad")\nlocal prompt = pad:WaitForChild("HealPrompt")\nlocal board = pad:WaitForChild("HealthBoard")\nlocal humanoid = game.Players.LocalPlayer.Character:WaitForChild("Humanoid")\n\nhumanoid:GetPropertyChangedSignal("Health"):Connect(function()\n  board.Meter.Size = UDim2.new(humanoid.Health / humanoid.MaxHealth, 0, 1, 0)\n  board.StatusLabel.Text = "<b>HP:</b> " .. humanoid.Health\nend)\n\nprompt.Triggered:Connect(function(player)\n  local hum = player.Character and player.Character:FindFirstChild("Humanoid")\n  if hum then\n    hum.Health = 100\n    print("Healed!")\n  end\nend)`,
      evaluate: (res) => {
        const pad = res.services.Workspace.FindFirstChild('HealPad');
        const pr = pad && pad.FindFirstChild('HealPrompt');
        const board = pad && pad.FindFirstChild('HealthBoard');
        const hum = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('Humanoid');
        if (hum) hum.Health = 40;
        const midOk = Boolean(board && String(board.Meter.Size).replace(/\s/g, '') === '{0.4,0},{1,0}');
        if (pr) pr.Triggered._fire(res.mockPlayer);
        const fullOk = Boolean(hum && hum.Health === 100 && board && String(board.Meter.Size).replace(/\s/g, '') === '{1,0},{1,0}');
        const txtOk = Boolean(board && String(board.StatusLabel.Text).includes('<b>HP:</b>') && String(board.StatusLabel.Text).includes('100'));
        const tests = [
          { name: 'تحديث `BillboardGui` تلقائياً عند تغيّر الصحة إلى `40` (`0.4`)', pass: midOk, detail: board ? `Size=${board.Meter.Size}` : 'nil' },
          { name: 'علاج اللاعب عند `HealPrompt.Triggered` (`Health == 100` و `Meter == {1,0},{1,0}`)', pass: fullOk, detail: hum ? `HP=${hum.Health}` : 'nil' },
          { name: 'تحديث `StatusLabel.Text` بوسم `RichText` (`<b>HP:</b> 100`)', pass: txtOk, detail: board ? board.StatusLabel.Text : 'nil' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'دمج BillboardGui + RichText + ProximityPrompt 🎈', ok: midOk && fullOk && txtOk }] };
      }
    }
  ]
};
