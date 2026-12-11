'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 10. UI: SANDBOX ==================== */
window.LuauQuest.Sandbox = (function () {
  const TEMPLATES = {
    remoteShop: {
      label: '📡 RemoteEvent Shop (Client ↔ Server)',
      nodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'BuyItem' },
        { parentPath: 'ReplicatedStorage', className: 'ModuleScript', name: 'Prices', source: `local Prices = {\n  Katana = 40,\n  Shield = 25\n}\nreturn Prices` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'ShopServer', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyItem = RS:WaitForChild("BuyItem")\nlocal Prices = require(RS:WaitForChild("Prices"))\n\nBuyItem.OnServerEvent:Connect(function(player, itemName)\n  local cost = Prices[itemName]\n  local coins = player.leaderstats.Coins\n  if cost and coins.Value >= cost then\n    coins.Value -= cost\n    print(player.Name .. " bought " .. itemName .. "! Coins:", coins.Value)\n    BuyItem:FireClient(player, "Success", itemName)\n  else\n    BuyItem:FireClient(player, "NotEnoughCoins", itemName)\n  end\nend)` },
        { parentPath: 'StarterPlayer.StarterPlayerScripts', className: 'LocalScript', name: 'ShopClient', source: `local RS = game:GetService("ReplicatedStorage")\nlocal BuyItem = RS:WaitForChild("BuyItem")\n\nBuyItem.OnClientEvent:Connect(function(status, item)\n  print("Server replied:", status, "for", item)\nend)\n\nBuyItem:FireServer("Katana")` }
      ]
    },
    partEvents: {
      label: '🧱 Part.Touched & Properties',
      nodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'Part', props: { Transparency: 0, BrickColor: 'Bright blue' } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'TrapScript', source: `local part = workspace:WaitForChild("Part")\npart.Touched:Connect(function(hit)\n  part.Transparency = 0.6\n  part.BrickColor = BrickColor.new("Bright red")\n  print("Trap triggered by:", hit.Parent.Name)\nend)\nprint("اضغط زر (لمس Part) بالأسفل وشاهد تحديث Properties!")` }
      ]
    },
    uiButton: {
      label: '🔘 UI Button → RemoteEvent',
      nodes: [
        { parentPath: 'ReplicatedStorage', className: 'RemoteEvent', name: 'ClaimBonus' },
        { parentPath: 'StarterGui', className: 'TextButton', name: 'BonusButton', props: { Text: 'Claim +50 Coins' } },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'BonusServer', source: `local event = game:GetService("ReplicatedStorage"):WaitForChild("ClaimBonus")\nevent.OnServerEvent:Connect(function(player)\n  player.leaderstats.Coins.Value += 50\n  print(player.Name .. " Coins:", player.leaderstats.Coins.Value)\nend)` },
        { parentPath: 'StarterGui', className: 'LocalScript', name: 'ButtonClient', source: `local btn = game:GetService("StarterGui"):WaitForChild("BonusButton")\nlocal event = game:GetService("ReplicatedStorage"):WaitForChild("ClaimBonus")\nbtn.MouseButton1Click:Connect(function()\n  btn.Text = "Claimed!"\n  event:FireServer()\nend)\nprint("اضغط زر (ضغط زر UI) بالأسفل لتجربة الزر!")` }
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
    if (mounted) return; mounted = true;
    const mountEl = document.getElementById('sandbox-mount');
    const bar = document.createElement('div'); bar.className = 'btn-row'; bar.style.marginBottom = '14px';
    bar.innerHTML = `<span class="muted" style="font-weight:700">قوالب جاهزة للتجربة:</span>`;
    const host = document.createElement('div');
    function loadTpl(k) {
      window.LuauQuest.StudioWorkspace.mount(host, { starterNodes: TEMPLATES[k].nodes, allowAddObjects: true, showTriggers: true, runLabel: '▶ تشغيل المختبر (Server + Client)' });
      if (showToast) showToast('تم تحميل قالب: ' + TEMPLATES[k].label);
    }
    Object.entries(TEMPLATES).forEach(([k, t]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-outline btn-sm'; b.textContent = t.label; b.onclick = () => loadTpl(k); bar.appendChild(b);
    });
    mountEl.innerHTML = ''; mountEl.append(bar, host); loadTpl('remoteShop');
  }
  return { init };
})();
