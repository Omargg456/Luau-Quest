'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 10. UI: SANDBOX (v5.0) ==================== */
window.LuauQuest.Sandbox = (function () {
  const TEMPLATES = {
    remoteShop: {
      label: '📡 RemoteEvent Shop',
      nodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'BuyItem' },
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'Prices', source: `local Prices = {\n  Katana = 40,\n  Shield = 25\n}\nreturn Prices` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ShopServer', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyItem = RS:WaitForChild("BuyItem")\nlocal Prices = require(RS:WaitForChild("Prices"))\n\nBuyItem.OnServerEvent:Connect(function(player, itemName)\n  local cost = Prices[itemName]\n  local coins = player.leaderstats.Coins\n  if cost and coins.Value >= cost then\n    coins.Value -= cost\n    print(player.Name .. " bought " .. itemName .. "! Coins:", coins.Value)\n    BuyItem:FireClient(player, "Success", itemName)\n  else\n    BuyItem:FireClient(player, "NotEnoughCoins", itemName)\n  end\nend)` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ShopClient', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyItem = RS:WaitForChild("BuyItem")\n\nBuyItem.OnClientEvent:Connect(function(status, item)\n  print("Server replied:", status, "for", item)\nend)\n\nBuyItem:FireServer("Katana")` }
      ]
    },
    partStage: {
      label: '✨ Tween & Stage',
      nodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'MagicCube', props: { BrickColor: 'Bright blue', Material: 'Neon', Transparency: 0, Size: { X: 5, Y: 2, Z: 4 } } },
        { parentPath: 'Workspace', className: 'SpawnLocation', name: 'SpawnLocation', props: { BrickColor: 'Medium stone grey' } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'StageScript', source: `local TweenService = game:GetService("TweenService")\nlocal Lighting = game:GetService("Lighting")\nlocal cube = workspace:WaitForChild("MagicCube")\n\ncube.Touched:Connect(function(hit)\n  Lighting.ClockTime = 21\n  local info = TweenInfo.new(0.8, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)\n  local tween = TweenService:Create(cube, info, {\n    BrickColor = BrickColor.new("Hot pink"),\n    Transparency = 0.35\n  })\n  tween:Play()\n  print("MagicCube activated by:", hit.Parent.Name)\nend)\nprint("اضغط (⚡ لمس) على MagicCube داخل معاينة العالم!")` }
      ]
    },
    guiInteractive: {
      label: '🎨 Live GUI App',
      nodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'ClaimBonus' },
        { parentPath: 'StarterGui', className: 'ScreenGui', name: 'ShopGui' },
        { parentPath: 'StarterGui.ShopGui', className: 'Frame', name: 'Card', props: { BackgroundColor3: 'rgb(19,27,46)', Size: '{0,260},{0,170}' } },
        { parentPath: 'StarterGui.ShopGui.Card', className: 'UICorner', name: 'Corner', props: { CornerRadius: '0,14' } },
        { parentPath: 'StarterGui.ShopGui.Card', className: 'UIListLayout', name: 'Layout', props: { Padding: '0,8' } },
        { parentPath: 'StarterGui.ShopGui.Card', className: 'TextLabel', name: 'Title', props: { Text: '<b>🏆 Daily Bonus</b>', BackgroundTransparency: 1, TextColor3: 'rgb(253,224,71)' } },
        { parentPath: 'StarterGui.ShopGui.Card', className: 'TextBox', name: 'CodeInput', props: { PlaceholderText: 'اكتب اسمك واضغط Enter...' } },
        { parentPath: 'StarterGui.ShopGui.Card', className: 'TextButton', name: 'BonusButton', props: { Text: 'Claim +50 Coins', BackgroundColor3: 'rgb(99,102,241)' } },
        { parentPath: 'StarterGui.ShopGui.Card.BonusButton', className: 'UICorner', name: 'BtnCorner', props: { CornerRadius: '0,8' } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'BonusServer', source: `local event = game:GetService("ReplicatedStorage"):WaitForChild("ClaimBonus")\nevent.OnServerEvent:Connect(function(player, note)\n  player.leaderstats.Coins.Value += 50\n  print(player.Name .. " claimed +50 (" .. tostring(note) .. ") → Coins:", player.leaderstats.Coins.Value)\nend)` },
        { parentPath: 'StarterGui.ShopGui', className: 'LocalScript', name: 'GuiController', source: `local card = script.Parent:WaitForChild("Card")\nlocal title = card:WaitForChild("Title")\nlocal input = card:WaitForChild("CodeInput")\nlocal btn = card:WaitForChild("BonusButton")\nlocal event = game:GetService("ReplicatedStorage"):WaitForChild("ClaimBonus")\n\ninput.FocusLost:Connect(function(enterPressed)\n  if input.Text ~= "" then\n    title.Text = "<b>👋 أهلاً " .. input.Text .. "</b>"\n    print("Updated title for:", input.Text)\n  end\nend)\n\nbtn.MouseButton1Click:Connect(function()\n  btn.Text = "✓ Claimed!"\n  btn.BackgroundColor3 = Color3.fromRGB(16, 185, 129)\n  event:FireServer(input.Text ~= "" and input.Text or "VIP")\nend)\nprint("جرّب الكتابة في الصندوق واضغط الزر مباشرة داخل معاينة الواجهات!")` }
      ]
    },
    raycastInput: {
      label: '🎯 Raycast & Input',
      nodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'TargetWall', props: { BrickColor: 'Bright red', Position: { X: 0, Y: 3, Z: -10 }, Size: { X: 8, Y: 6, Z: 2 } } },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ScannerClient', source: `local UIS = game:GetService("UserInputService")\nlocal Players = game:GetService("Players")\n\nlocal function fireRay()\n  local params = RaycastParams.new()\n  params.FilterType = Enum.RaycastFilterType.Exclude\n  params.FilterDescendantsInstances = { Players.LocalPlayer.Character }\n  local hit = workspace:Raycast(Vector3.new(0, 3, 0), Vector3.new(0, 0, -25), params)\n  if hit then\n    print("🎯 Raycast hit:", hit.Instance.Name, "| Dist:", hit.Distance)\n    hit.Instance.BrickColor = BrickColor.new("Bright green")\n  else\n    print("Raycast missed!")\n  end\nend\n\nUIS.InputBegan:Connect(function(input)\n  if input.KeyCode == Enum.KeyCode.E then\n    fireRay()\n  end\nend)\nprint("اضغط زر (⌨️ ضغط مفتاح Key E) لإطلاق Raycast على TargetWall!")` }
      ]
    },
    blank: {
      label: '📄 مشروع فارغ',
      nodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'Part' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ServerMain', source: `-- Server Script\nprint("Server ready!")` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ClientMain', source: `-- LocalScript\nlocal Players = game:GetService("Players")\nprint("Client ready for:", Players.LocalPlayer.Name)` }
      ]
    }
  };

  let mounted = false;
  function init(showToast) {
    if (mounted) return;
    mounted = true;
    const mountEl = document.getElementById('sandbox-mount');
    const bar = document.createElement('div'); bar.className = 'btn-row'; bar.style.marginBottom = '14px';
    bar.innerHTML = `<span class="muted" style="font-weight:700">قوالب جاهزة للتجربة:</span>`;
    const host = document.createElement('div');
    const { Storage } = window.LuauQuest;
    const SANDBOX_KEY = 'sandbox_active_project';
    function loadTpl(k, useSaved = false) {
      const saved = useSaved ? Storage.getDraft(SANDBOX_KEY) : null;
      window.LuauQuest.StudioWorkspace.mount(host, {
        starterNodes: TEMPLATES[k].nodes,
        initialNodes: Array.isArray(saved) && saved.length ? saved : null,
        allowAddObjects: true, showTriggers: true,
        runLabel: '▶ تشغيل المختبر (Server + Client)',
        onChange: (nodes) => Storage.saveDraft(SANDBOX_KEY, nodes)
      });
      if (!useSaved) Storage.saveDraft(SANDBOX_KEY, TEMPLATES[k].nodes);
      if (showToast && !useSaved) showToast('تم تحميل قالب: ' + TEMPLATES[k].label);
    }
    Object.entries(TEMPLATES).forEach(([k, t]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-outline btn-sm';
      b.textContent = t.label; b.onclick = () => loadTpl(k, false); bar.appendChild(b);
    });
    mountEl.innerHTML = ''; mountEl.append(bar, host);
    loadTpl('partStage', true);
  }
  return { init };
})();
