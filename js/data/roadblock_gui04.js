'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-gui-04'] = {
  id: 'rb-gui-04',
  title: 'بوابة تحدي الواجهات #4 (الختامية) — التخطيط والمظهر والقيود و ViewportFrame 🏆',
  subtitle: 'بعد دروس الواجهات #13–#16: 3 مشاريع ختامية تغلق مسار الواجهات (`GUI & HUD`) بالكامل وتؤهّلك لمسار المحترفين!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 180, fileName: 'StyledGridShop.lua',
      title: 'شبكة متجر مصقولة (`UIGridLayout` + `UICorner` + `UIStroke`)',
      story: 'ابنِ واجهة متجر منظّمة تلقائياً بـ `UIGridLayout` مع زر شراء مصقول بـ `UICorner` و `UIStroke`.',
      requirements: [
        'أنشئ `Frame` باسم `"ShopGrid"` داخل `game.StarterGui` وبداخله `UIGridLayout` (`CellPadding = UDim2.fromScale(0.05, 0.05)`).',
        'أنشئ `TextButton` باسم `"BuyBtn"` داخل `ShopGrid` وبداخله `UICorner` (`CornerRadius = UDim.new(0.2, 0)`) و `UIStroke` (`ApplyStrokeMode = Enum.ApplyStrokeMode.Border`, `Thickness = 3`).'
      ],
      hint: 'أنشئ ShopGrid ثم UIGridLayout ثم BuyBtn وبداخله UICorner و UIStroke.',
      starterCode: `-- ابنِ ShopGrid مع UIGridLayout وزر BuyBtn مصقول بـ UICorner و UIStroke\n`,
      referenceSolution: `local gridFrame = Instance.new("Frame")\ngridFrame.Name = "ShopGrid"\ngridFrame.Parent = game.StarterGui\n\nlocal grid = Instance.new("UIGridLayout")\ngrid.CellPadding = UDim2.fromScale(0.05, 0.05)\ngrid.Parent = gridFrame\n\nlocal btn = Instance.new("TextButton")\nbtn.Name = "BuyBtn"\nbtn.Parent = gridFrame\n\nlocal corner = Instance.new("UICorner")\ncorner.CornerRadius = UDim.new(0.2, 0)\ncorner.Parent = btn\n\nlocal stroke = Instance.new("UIStroke")\nstroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border\nstroke.Thickness = 3\nstroke.Parent = btn`,
      evaluate: (res) => {
        const f = res.services.StarterGui.FindFirstChild('ShopGrid');
        const g = f && f.FindFirstChildOfClass('UIGridLayout');
        const b = f && f.FindFirstChild('BuyBtn');
        const c = b && b.FindFirstChildOfClass('UICorner');
        const s = b && b.FindFirstChildOfClass('UIStroke');
        const tests = [
          { name: 'إنشاء `ShopGrid` و `UIGridLayout` بـ `CellPadding = {0.05,0},{0.05,0}`', pass: Boolean(g && String(g.CellPadding).replace(/\s/g, '') === '{0.05,0},{0.05,0}'), detail: g ? String(g.CellPadding) : 'nil' },
          { name: 'تجميل `BuyBtn` بـ `UICorner` و `UIStroke` (`Border`, `Thickness = 3`)', pass: Boolean(c && s && s.ApplyStrokeMode === 'Border' && s.Thickness === 3), detail: s ? `${s.ApplyStrokeMode}/${s.Thickness}` : 'nil' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'دمج UI Layouts + Appearance Modifiers', ok: tests.every(x => x.pass) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 240, fileName: 'ResponsiveHud.lua',
      title: 'لوحة HUD متجاوبة (`UIAspectRatioConstraint` + `UIScale` Toggle)',
      story: 'ابنِ لوحة HUD محمية بنسبة أبعاد ثابتة، مع دالة `toggleHud()` تبدّل `UIScale.Scale` بين `0` (مخفي) و `1` (ظاهر)!',
      requirements: [
        'أنشئ `Frame` باسم `"PlayerHud"` داخل `game.StarterGui` وبداخله `UIAspectRatioConstraint` (`AspectRatio = 1`) و `UIScale` (`Scale = 1`).',
        'أنشئ `TextButton` باسم `"ToggleBtn"` داخل `game.StarterGui` واربط `ToggleBtn.MouseButton1Click` ليبدّل `PlayerHud.UIScale.Scale` بين `0` و `1`.'
      ],
      hint: 'داخل MouseButton1Click: if uiScale.Scale == 1 then uiScale.Scale = 0 else uiScale.Scale = 1 end',
      starterCode: `-- أنشئ PlayerHud بـ UIAspectRatioConstraint و UIScale، وزر ToggleBtn يبدّل Scale بين 0 و 1\n`,
      referenceSolution: `local hud = Instance.new("Frame")\nhud.Name = "PlayerHud"\nhud.Parent = game.StarterGui\n\nlocal ratio = Instance.new("UIAspectRatioConstraint")\nratio.AspectRatio = 1\nratio.Parent = hud\n\nlocal uiScale = Instance.new("UIScale")\nuiScale.Scale = 1\nuiScale.Parent = hud\n\nlocal btn = Instance.new("TextButton")\nbtn.Name = "ToggleBtn"\nbtn.Parent = game.StarterGui\n\nbtn.MouseButton1Click:Connect(function()\n  if uiScale.Scale == 1 then\n    uiScale.Scale = 0\n  else\n    uiScale.Scale = 1\n  end\nend)`,
      evaluate: (res) => {
        const hud = res.services.StarterGui.FindFirstChild('PlayerHud');
        const ratio = hud && hud.FindFirstChildOfClass('UIAspectRatioConstraint');
        const sc = hud && hud.FindFirstChildOfClass('UIScale');
        const btn = res.services.StarterGui.FindFirstChild('ToggleBtn');
        let s1 = false, s2 = false;
        if (btn && sc) {
          btn.MouseButton1Click._fire(); s1 = sc.Scale === 0;
          btn.MouseButton1Click._fire(); s2 = sc.Scale === 1;
        }
        const tests = [
          { name: 'إنشاء `PlayerHud` بـ `UIAspectRatioConstraint (1)` و `UIScale`', pass: Boolean(ratio && ratio.AspectRatio === 1 && sc), detail: 'OK' },
          { name: 'النقر #1 على `ToggleBtn` يضبط `Scale = 0`', pass: s1, detail: `Scale==0: ${s1}` },
          { name: 'النقر #2 على `ToggleBtn` يعيد `Scale = 1`', pass: s2, detail: `Scale==1: ${s2}` }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان UI Constraints و UIScale Toggle', ok: s1 && s2 }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (ختامي — Studio)', xp: 400, mode: 'studio', showTriggers: true,
      title: 'واجهة عرض متجر 3D متكاملة (`ViewportFrame` + `Camera` + `WorldModel` + `Hover` داخل Studio)',
      story: 'التحدي الختامي لمسار الواجهات! اربط `ViewportFrame` بكاميرا مخصصة وموديل داخل `WorldModel`، واجعله يفعّل `UIScale` ويطبع حالة التمرير عند `MouseEnter` و `MouseLeave`!',
      requirements: [
        'داخل `ShowcaseClient` (`StarterPlayerScripts`): أنشئ `Camera` بـ `CFrame = CFrame.new(0, 0, 6)` واربطها بـ `viewport.CurrentCamera` وضعها داخل `viewport`.',
        'اربط `viewport.MouseEnter` ليضبط `viewport.UIScale.Scale = 1.1` ويطبع `"Hovering 3D Item"`.',
        'اربط `viewport.MouseLeave` ليعيد `viewport.UIScale.Scale = 1` ويطبع `"Left 3D Item"`.'
      ],
      hint: 'local vp = game.StarterGui.ShopGui.ItemViewport ثم أنشئ Camera واربط vp.MouseEnter و vp.MouseLeave.',
      starterNodes: [
        { parentPath: 'StarterGui', className: 'ScreenGui', name: 'ShopGui' },
        { parentPath: 'StarterGui.ShopGui', className: 'ViewportFrame', name: 'ItemViewport', props: { Size: '{0.3,0},{0.3,0}' } },
        { parentPath: 'StarterGui.ShopGui.ItemViewport', className: 'UIScale', name: 'UIScale', props: { Scale: 1 } },
        { parentPath: 'StarterGui.ShopGui.ItemViewport', className: 'UICorner', name: 'UICorner', props: { CornerRadius: '0.1,0' } },
        { parentPath: 'StarterGui.ShopGui.ItemViewport', className: 'WorldModel', name: 'WorldModel' },
        { parentPath: 'StarterGui.ShopGui.ItemViewport.WorldModel', className: 'Part', name: 'DisplaySword', props: { BrickColor: 'Gold', Material: 'Neon' } },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ShowcaseClient', source: `local viewport = game.StarterGui.ShopGui.ItemViewport\nlocal uiScale = viewport:WaitForChild("UIScale")\n\n-- 1. أنشئ Camera بـ CFrame.new(0, 0, 6) واربطها بـ viewport.CurrentCamera\n-- 2. اربط viewport.MouseEnter (Scale = 1.1 + print("Hovering 3D Item"))\n-- 3. اربط viewport.MouseLeave (Scale = 1 + print("Left 3D Item"))\n` }
      ],
      referenceSolution: `local viewport = game.StarterGui.ShopGui.ItemViewport\nlocal uiScale = viewport:WaitForChild("UIScale")\n\nlocal cam = Instance.new("Camera")\ncam.CFrame = CFrame.new(0, 0, 6)\ncam.Parent = viewport\nviewport.CurrentCamera = cam\n\nviewport.MouseEnter:Connect(function()\n  uiScale.Scale = 1.1\n  print("Hovering 3D Item")\nend)\n\nviewport.MouseLeave:Connect(function()\n  uiScale.Scale = 1\n  print("Left 3D Item")\nend)`,
      evaluate: (res) => {
        const gui = res.services.StarterGui.FindFirstChild('ShopGui');
        const vp = gui && gui.FindFirstChild('ItemViewport');
        const sc = vp && vp.FindFirstChildOfClass('UIScale');
        const camOk = Boolean(vp && vp.CurrentCamera && vp.CurrentCamera.ClassName === 'Camera' && vp.CurrentCamera.CFrame && vp.CurrentCamera.CFrame.Z === 6);
        let h1 = false, h2 = false;
        if (vp && sc) {
          vp.MouseEnter._fire(); h1 = sc.Scale === 1.1;
          vp.MouseLeave._fire(); h2 = sc.Scale === 1;
        }
        const outOk = res.outputs.some(s => String(s).includes('Hovering 3D Item')) && res.outputs.some(s => String(s).includes('Left 3D Item'));
        const tests = [
          { name: 'ربط `ItemViewport.CurrentCamera` بكاميرا في `CFrame.new(0, 0, 6)`', pass: camOk, detail: camOk ? 'Camera OK' : 'missing' },
          { name: '`MouseEnter` يكبّر `UIScale` إلى `1.1` و `MouseLeave` يعيده إلى `1`', pass: h1 && h2, detail: `Enter=${h1}, Leave=${h2}` },
          { name: 'طباعة `"Hovering 3D Item"` و `"Left 3D Item"` في `Output`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتمام مسار الواجهات (GUI & HUD) بالكامل 🏆', ok: camOk && h1 && h2 && outOk }] };
      }
    }
  ]
};
