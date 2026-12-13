'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-gui-01'] = {
  id: 'rb-gui-01',
  title: 'بوابة تحدي الواجهات #1 — أساسيات الـ GUI و UDim2 والأزرار',
  subtitle: 'بعد دروس الواجهات #1–#4: أثبت إتقانك لـ `ScreenGui`, `TextLabel`, `TextButton`, `UDim2` (Scale), و `LocalScript` في 3 تحديات عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 130, fileName: 'HudSetup.lua',
      title: 'إعداد واجهة شاشة كاملة (`ScreenGui` + `UDim2`)',
      story: 'ابنِ واجهة إشعار متجاوبة لجميع الأجهزة تغطي الشريط العلوي وتبقى محفوظة بعد موت اللاعب.',
      requirements: [
        'أنشئ `ScreenGui` باسم `"HudGui"` داخل `game.StarterGui` واضبط `IgnoreGuiInset = true` و `ResetOnSpawn = false` و `DisplayOrder = 3`.',
        'أضف بداخلها `TextLabel` باسم `"Banner"` بنص `"Welcome!"` وحجم `UDim2.new(0.5, 0, 0.15, 0)` وموضع `UDim2.new(0.25, 0, 0.05, 0)`.'
      ],
      hint: 'أنشئ ScreenGui ثم اضبط خصائصها وضع Parent = game.StarterGui، ثم أنشئ TextLabel بـ Parent = gui.',
      starterCode: `-- أنشئ HudGui وبداخلها Banner باستخدام UDim2 (Scale)\n`,
      referenceSolution: `local gui = Instance.new("ScreenGui")\ngui.Name = "HudGui"\ngui.IgnoreGuiInset = true\ngui.ResetOnSpawn = false\ngui.DisplayOrder = 3\ngui.Parent = game.StarterGui\n\nlocal banner = Instance.new("TextLabel")\nbanner.Name = "Banner"\nbanner.Text = "Welcome!"\nbanner.Size = UDim2.new(0.5, 0, 0.15, 0)\nbanner.Position = UDim2.new(0.25, 0, 0.05, 0)\nbanner.Parent = gui`,
      evaluate: (res, code) => {
        const gui = res.services.StarterGui.FindFirstChild('HudGui');
        const banner = gui && gui.FindFirstChild('Banner');
        const gOk = Boolean(gui && gui.ClassName === 'ScreenGui' && gui.IgnoreGuiInset === true && gui.ResetOnSpawn === false && gui.DisplayOrder === 3);
        const sOk = Boolean(banner && String(banner.Size).replace(/\s/g, '') === '{0.5,0},{0.15,0}');
        const pOk = Boolean(banner && String(banner.Position).replace(/\s/g, '') === '{0.25,0},{0.05,0}');
        const tests = [
          { name: 'إنشاء `HudGui` (`IgnoreGuiInset`, `ResetOnSpawn = false`, `DisplayOrder = 3`)', pass: gOk, detail: gui ? `Order=${gui.DisplayOrder}` : 'nil' },
          { name: 'إنشاء `Banner` بنص `"Welcome!"` داخل `HudGui`', pass: Boolean(banner && banner.Text === 'Welcome!'), detail: banner ? banner.Text : 'nil' },
          { name: 'ضبط `Size` و `Position` بـ `UDim2` (Scale فقط)', pass: sOk && pOk, detail: banner ? `S=${banner.Size} | P=${banner.Position}` : 'nil' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `UDim2`', ok: /UDim2\./.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 190, fileName: 'ToggleButton.lua',
      title: 'زر تبديل الحالة التفاعلي (`TextButton` + `MouseButton1Click`)',
      story: 'صمّم زراً يبدّل حالة الصوت بين `"Sound: ON"` (أخضر) و `"Sound: OFF"` (أحمر) عند كل ضغطة!',
      requirements: [
        'أنشئ `TextButton` باسم `"SoundBtn"` داخل `game.StarterGui` بنص ابتدائي `"Sound: ON"` و `TextScaled = true`.',
        'اربط `MouseButton1Click`: في الضغطة الأولى يتحول النص إلى `"Sound: OFF"` واللون إلى `Color3.fromRGB(255, 0, 0)`، وفي الضغطة الثانية يعود إلى `"Sound: ON"` واللون إلى `Color3.fromRGB(0, 255, 0)`.'
      ],
      hint: 'عرّف local isOn = true ثم داخل MouseButton1Click اعكس isOn = not isOn وحدّث Text و BackgroundColor3.',
      starterCode: `local btn = Instance.new("TextButton")\nbtn.Name = "SoundBtn"\nbtn.Text = "Sound: ON"\nbtn.TextScaled = true\nbtn.Parent = game.StarterGui\n\nlocal isOn = true\n-- اربط btn.MouseButton1Click لتبديل الحالة هنا\n`,
      referenceSolution: `local btn = Instance.new("TextButton")\nbtn.Name = "SoundBtn"\nbtn.Text = "Sound: ON"\nbtn.TextScaled = true\nbtn.BackgroundColor3 = Color3.fromRGB(0, 255, 0)\nbtn.Parent = game.StarterGui\n\nlocal isOn = true\nbtn.MouseButton1Click:Connect(function()\n  isOn = not isOn\n  if isOn then\n    btn.Text = "Sound: ON"\n    btn.BackgroundColor3 = Color3.fromRGB(0, 255, 0)\n  else\n    btn.Text = "Sound: OFF"\n    btn.BackgroundColor3 = Color3.fromRGB(255, 0, 0)\n  end\nend)`,
      evaluate: (res) => {
        const btn = res.services.StarterGui.FindFirstChild('SoundBtn');
        let c1Txt = '', c1Col = '', c2Txt = '', c2Col = '';
        if (btn && btn.MouseButton1Click) {
          btn.MouseButton1Click._fire(); c1Txt = btn.Text; c1Col = String(btn.BackgroundColor3);
          btn.MouseButton1Click._fire(); c2Txt = btn.Text; c2Col = String(btn.BackgroundColor3);
        }
        const tests = [
          { name: 'تفعيل `TextScaled = true` وربط `MouseButton1Click`', pass: Boolean(btn && btn.TextScaled === true && btn.MouseButton1Click._listenerCount() > 0), detail: 'OK' },
          { name: 'الضغطة #1: `"Sound: OFF"` بلون أحمر `(255,0,0)`', pass: c1Txt === 'Sound: OFF' && c1Col.includes('255,0,0'), detail: `Text="${c1Txt}", Color=${c1Col}` },
          { name: 'الضغطة #2: `"Sound: ON"` بلون أخضر `(0,255,0)`', pass: c2Txt === 'Sound: ON' && c2Col.includes('0,255,0'), detail: `Text="${c2Txt}", Color=${c2Col}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تبديل الحالة بـ `not`', ok: c1Txt !== c2Txt }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 290, mode: 'studio', showTriggers: true,
      title: 'لوحة استبيان تفاعلية + تحديث عملات (`LocalScript` داخل Studio)',
      story: 'التحدي المتكامل لأول 4 حلقات GUI! اربط زرّي `YesButton` و `NoButton` لتحديث `PromptLabel` (النص + اللون + الحجم بـ `UDim2`) واربط `CurrencyLabel` لتعرض `Coins` تلقائياً!',
      requirements: [
        'داخل `GuiController` (`LocalScript` في `StarterGui.MainGui`): اربط `YesButton.MouseButton1Click` لتغيير `PromptLabel.Text = "Awesome!"` و `BackgroundColor3 = Color3.fromRGB(16, 185, 129)` و `Size = UDim2.fromScale(0.6, 0.25)`.',
        'اربط `NoButton.MouseButton1Click` لتغيير `PromptLabel.Text = "Maybe later"` و `BackgroundColor3 = Color3.fromRGB(239, 68, 68)`.',
        'اقرأ `game.Players.LocalPlayer.leaderstats.Coins` واضبط `CurrencyLabel.Text` على `"Coins: " .. coins.Value` وحدثها عند `coins.Changed`.'
      ],
      hint: 'local gui = script.Parent ثم اربط gui.YesButton و gui.NoButton و player.leaderstats.Coins.Changed!',
      starterNodes: [
        { parentPath: 'StarterGui', className: 'ScreenGui', name: 'MainGui', props: { ResetOnSpawn: false } },
        { parentPath: 'StarterGui.MainGui', className: 'TextLabel', name: 'CurrencyLabel', props: { Text: 'Coins: 0', Size: '{0.4,0},{0.12,0}' } },
        { parentPath: 'StarterGui.MainGui', className: 'TextLabel', name: 'PromptLabel', props: { Text: 'Do you like Luau?', Size: '{0.5,0},{0.2,0}' } },
        { parentPath: 'StarterGui.MainGui', className: 'TextButton', name: 'YesButton', props: { Text: 'Yes', BackgroundColor3: 'rgb(16,185,129)' } },
        { parentPath: 'StarterGui.MainGui', className: 'TextButton', name: 'NoButton', props: { Text: 'No', BackgroundColor3: 'rgb(239,68,68)' } },
        { parentPath: 'StarterGui.MainGui', className: 'LocalScript', name: 'GuiController', source: `local gui = script.Parent\nlocal player = game.Players.LocalPlayer\nlocal coins = player:WaitForChild("leaderstats"):WaitForChild("Coins")\n\n-- 1. حدّث gui.CurrencyLabel.Text الآن وعند coins.Changed\n-- 2. اربط gui.YesButton و gui.NoButton لتحديث gui.PromptLabel\n` }
      ],
      referenceSolution: `local gui = script.Parent\nlocal player = game.Players.LocalPlayer\nlocal coins = player:WaitForChild("leaderstats"):WaitForChild("Coins")\nlocal prompt = gui.PromptLabel\nlocal curr = gui.CurrencyLabel\n\ncurr.Text = "Coins: " .. coins.Value\ncoins.Changed:Connect(function()\n  curr.Text = "Coins: " .. coins.Value\nend)\n\ngui.YesButton.MouseButton1Click:Connect(function()\n  prompt.Text = "Awesome!"\n  prompt.BackgroundColor3 = Color3.fromRGB(16, 185, 129)\n  prompt.Size = UDim2.fromScale(0.6, 0.25)\nend)\n\ngui.NoButton.MouseButton1Click:Connect(function()\n  prompt.Text = "Maybe later"\n  prompt.BackgroundColor3 = Color3.fromRGB(239, 68, 68)\nend)`,
      evaluate: (res) => {
        const gui = res.services.StarterGui.FindFirstChild('MainGui');
        const prompt = gui && gui.FindFirstChild('PromptLabel');
        const curr = gui && gui.FindFirstChild('CurrencyLabel');
        const yesB = gui && gui.FindFirstChild('YesButton');
        const noB = gui && gui.FindFirstChild('NoButton');
        const currInitOk = Boolean(curr && String(curr.Text).includes('100'));
        res.mockPlayer.leaderstats.Coins.Value = 250;
        const currUpdOk = Boolean(curr && String(curr.Text).includes('250'));
        let yesOk = false, noOk = false;
        if (yesB && prompt) {
          yesB.MouseButton1Click._fire();
          yesOk = prompt.Text === 'Awesome!' && String(prompt.BackgroundColor3).includes('16,185,129') && String(prompt.Size).replace(/\s/g, '') === '{0.6,0},{0.25,0}';
        }
        if (noB && prompt) {
          noB.MouseButton1Click._fire();
          noOk = prompt.Text === 'Maybe later' && String(prompt.BackgroundColor3).includes('239,68,68');
        }
        const tests = [
          { name: 'عرض وتحديث `CurrencyLabel` تلقائياً (`100` → `250`)', pass: currInitOk && currUpdOk, detail: curr ? curr.Text : 'nil' },
          { name: 'ضغط `YesButton`: نص `"Awesome!"` + أخضر + `UDim2.fromScale(0.6, 0.25)`', pass: yesOk, detail: yesOk ? 'OK' : 'راجع YesButton' },
          { name: 'ضغط `NoButton`: نص `"Maybe later"` + أحمر `(239,68,68)`', pass: noOk, detail: noOk ? 'OK' : 'راجع NoButton' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تفاعل GUI كامل داخل Studio 🎨', ok: currUpdOk && yesOk && noOk }] };
      }
    }
  ]
};
