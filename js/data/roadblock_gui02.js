'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-gui-02'] = {
  id: 'rb-gui-02',
  title: 'بوابة تحدي الواجهات #2 — الإدخال والصور والقوائم واللافتات 3D',
  subtitle: 'بعد دروس الواجهات #5–#8: أثبت إتقانك لـ `TextBox`, `ImageButton`, `ScrollingFrame`, `UIListLayout`, و `SurfaceGui` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 150, fileName: 'PromoCodeBox.lua',
      title: 'صندوق أكواد الهدايا (`TextBox` + `FocusLost`)',
      story: 'ابنِ صندوق أكواد ترويجية: إذا كتب اللاعب `"FREE50"` وضغط `Enter` يحصل على رسالة نجاح، وإلا رسالة خطأ!',
      requirements: [
        'أنشئ `TextBox` باسم `"PromoBox"` داخل `game.StarterGui` مع `PlaceholderText = "Enter Promo Code"` و `ClearTextOnFocus = false`.',
        'اربط `FocusLost(enterPressed)`: إذا كان `enterPressed == true` وكان `box.Text == "FREE50"` اطبع `"Code Redeemed!"`، وإلا إذا كان `enterPressed == true` اطبع `"Invalid Code"`.',
        'اختبرها في الكود: `box:CaptureFocus()`, `box.Text = "FREE50"`, `box:ReleaseFocus(true)`.'
      ],
      hint: 'اربط box.FocusLost:Connect(function(enterPressed) if enterPressed then ... end end) ثم نفّذ CaptureFocus و ReleaseFocus(true).',
      starterCode: `-- أنشئ PromoBox واربط FocusLost ثم اختبرها بكود "FREE50"\n`,
      referenceSolution: `local box = Instance.new("TextBox")\nbox.Name = "PromoBox"\nbox.PlaceholderText = "Enter Promo Code"\nbox.ClearTextOnFocus = false\nbox.Parent = game.StarterGui\n\nbox.FocusLost:Connect(function(enterPressed)\n  if enterPressed then\n    if box.Text == "FREE50" then\n      print("Code Redeemed!")\n    else\n      print("Invalid Code")\n    end\n  end\nend)\n\nbox:CaptureFocus()\nbox.Text = "FREE50"\nbox:ReleaseFocus(true)`,
      evaluate: (res) => {
        const box = res.services.StarterGui.FindFirstChild('PromoBox');
        const propsOk = Boolean(box && box.ClassName === 'TextBox' && box.ClearTextOnFocus === false && box.PlaceholderText === 'Enter Promo Code');
        const redeemed = res.outputs.some(s => String(s).includes('Code Redeemed!'));
        const tests = [
          { name: 'إنشاء `PromoBox` بخصائص `PlaceholderText` و `ClearTextOnFocus = false`', pass: propsOk, detail: box ? box.PlaceholderText : 'nil' },
          { name: 'استدعاء `FocusLost` بنجاح وطباعة `"Code Redeemed!"`', pass: redeemed, detail: redeemed ? 'OK' : 'لم يُطبع Code Redeemed!' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'استخدام `:CaptureFocus()` و `:ReleaseFocus(true)`', ok: redeemed }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 210, fileName: 'ScrollShop.lua',
      title: 'قائمة متجر مصوّرة (`ScrollingFrame` + `ImageButton`)',
      story: 'صمّم قائمة متجر قابلة للتمرير تحتوي على زر مصوّر بصور `rbxassetid://` وتمدّد تلقائي!',
      requirements: [
        'أنشئ `ScrollingFrame` باسم `"ItemShop"` داخل `game.StarterGui` بـ `AutomaticCanvasSize = Enum.AutomaticSize.Y` و `ClipsDescendants = true` وبداخلها `UIListLayout`.',
        'أضف بداخلها `ImageButton` باسم `"SwordBtn"` بـ `Image = "rbxassetid://101"` و `HoverImage = "rbxassetid://102"` و `BackgroundTransparency = 1`.',
        'اربط `SwordBtn.MouseButton1Click` ليطبع `"Bought Sword!"`.'
      ],
      hint: 'أنشئ ScrollingFrame وأضف UIListLayout و ImageButton بداخلها واربط MouseButton1Click.',
      starterCode: `-- أنشئ ItemShop (ScrollingFrame) وبداخلها UIListLayout و SwordBtn (ImageButton)\n`,
      referenceSolution: `local shop = Instance.new("ScrollingFrame")\nshop.Name = "ItemShop"\nshop.AutomaticCanvasSize = Enum.AutomaticSize.Y\nshop.ClipsDescendants = true\nshop.Parent = game.StarterGui\n\nlocal layout = Instance.new("UIListLayout")\nlayout.Parent = shop\n\nlocal btn = Instance.new("ImageButton")\nbtn.Name = "SwordBtn"\nbtn.Image = "rbxassetid://101"\nbtn.HoverImage = "rbxassetid://102"\nbtn.BackgroundTransparency = 1\nbtn.Parent = shop\n\nbtn.MouseButton1Click:Connect(function()\n  print("Bought Sword!")\nend)`,
      evaluate: (res) => {
        const shop = res.services.StarterGui.FindFirstChild('ItemShop');
        const btn = shop && shop.FindFirstChild('SwordBtn');
        if (btn && btn.MouseButton1Click) btn.MouseButton1Click._fire();
        const shopOk = Boolean(shop && shop.ClassName === 'ScrollingFrame' && shop.AutomaticCanvasSize === 'Y' && shop.FindFirstChildOfClass('UIListLayout'));
        const btnOk = Boolean(btn && btn.ClassName === 'ImageButton' && btn.Image === 'rbxassetid://101' && btn.HoverImage === 'rbxassetid://102' && btn.BackgroundTransparency === 1);
        const outOk = res.outputs.some(s => String(s).includes('Bought Sword!'));
        const tests = [
          { name: 'إنشاء `ItemShop` (`ScrollingFrame` + `AutomaticCanvasSize.Y` + `UIListLayout`)', pass: shopOk, detail: shopOk ? 'OK' : 'راجع ItemShop' },
          { name: 'إنشاء `SwordBtn` (`ImageButton` + `rbxassetid://` + `BackgroundTransparency = 1`)', pass: btnOk, detail: btnOk ? 'OK' : 'راجع SwordBtn' },
          { name: 'طباعة `"Bought Sword!"` عند النقر', pass: outOk, detail: outOk ? 'OK' : 'لم يُطبع' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تنظيم القائمة بـ `UIListLayout`', ok: shopOk }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 310, mode: 'studio', showTriggers: true,
      title: 'لوحة إعلانات 3D تفاعلية (`SurfaceGui` + `TextBox` داخل Studio)',
      story: 'التحدي المتكامل! اسمح للاعب بكتابة رسالة داخل `TextBox` في شاشته، وبمجرد ضغط `Enter` تتحدّث لافتة النيون ثلاثية الأبعاد (`SurfaceGui`) في `Workspace` فوراً!',
      requirements: [
        'في `SignController` (`LocalScript` داخل `StarterGui.EditorGui`): اربط `MessageBox.FocusLost(enterPressed)`.',
        'عندما يكون `enterPressed == true` والنص غير فارغ، حدّث `workspace.SignBoard.BoardGui.DisplayLabel.Text` إلى `MessageBox.Text` واضبط `BoardGui.Brightness = 4` واطبع `"Sign updated!"`.'
      ],
      hint: 'local boardGui = workspace:WaitForChild("SignBoard"):WaitForChild("BoardGui") ثم داخل FocusLost حدّث boardGui.DisplayLabel.Text.',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'SignBoard', props: { BrickColor: 'Black', Size: { X: 8, Y: 4, Z: 1 } } },
        { parentPath: 'Workspace.SignBoard', className: 'SurfaceGui', name: 'BoardGui', props: { Face: 'Front', LightInfluence: 0, Brightness: 1, MaxDistance: 80 } },
        { parentPath: 'Workspace.SignBoard.BoardGui', className: 'TextLabel', name: 'DisplayLabel', props: { Text: 'Welcome!' } },
        { parentPath: 'StarterGui', className: 'ScreenGui', name: 'EditorGui' },
        { parentPath: 'StarterGui.EditorGui', className: 'TextBox', name: 'MessageBox', props: { PlaceholderText: 'Write sign text...' } },
        { parentPath: 'StarterGui.EditorGui', className: 'LocalScript', name: 'SignController', source: `local box = script.Parent:WaitForChild("MessageBox")\nlocal boardGui = workspace:WaitForChild("SignBoard"):WaitForChild("BoardGui")\n\n-- اربط box.FocusLost لتحديث boardGui.DisplayLabel.Text و boardGui.Brightness = 4\n` }
      ],
      referenceSolution: `local box = script.Parent:WaitForChild("MessageBox")\nlocal boardGui = workspace:WaitForChild("SignBoard"):WaitForChild("BoardGui")\n\nbox.FocusLost:Connect(function(enterPressed)\n  if enterPressed and box.Text ~= "" then\n    boardGui.DisplayLabel.Text = box.Text\n    boardGui.Brightness = 4\n    print("Sign updated!")\n  end\nend)`,
      evaluate: (res) => {
        const box = res.services.StarterGui.FindFirstChild('EditorGui') && res.services.StarterGui.EditorGui.FindFirstChild('MessageBox');
        const board = res.services.Workspace.FindFirstChild('SignBoard');
        const sg = board && board.FindFirstChild('BoardGui');
        const lbl = sg && sg.FindFirstChild('DisplayLabel');
        if (box) {
          box.Text = 'HELLO 3D!';
          box.FocusLost._fire(true);
        }
        const txtOk = Boolean(lbl && lbl.Text === 'HELLO 3D!');
        const brOk = Boolean(sg && sg.Brightness === 4);
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('sign updated'));
        const tests = [
          { name: 'تحديث `BoardGui.DisplayLabel.Text` إلى `"HELLO 3D!"` عند `Enter`', pass: txtOk, detail: lbl ? lbl.Text : 'nil' },
          { name: 'رفع سطوع اللافتة (`BoardGui.Brightness == 4`)', pass: brOk, detail: sg ? `Brightness=${sg.Brightness}` : 'nil' },
          { name: 'طباعة `"Sign updated!"` في الـ Output', pass: outOk, detail: outOk ? 'OK' : 'لم يُطبع' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'ربط 2D GUI مع 3D SurfaceGui 🪧', ok: txtOk && brOk }] };
      }
    }
  ]
};
