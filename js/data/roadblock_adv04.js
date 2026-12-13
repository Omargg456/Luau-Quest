'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-adv-04'] = {
  id: 'rb-adv-04',
  title: 'بوابة تحدي المحترفين #4 — الإدخال المتقدم و CFrames و Bindables',
  subtitle: 'بعد دروس المحترفين #13–#16: أثبت إتقانك لـ `UserInputService`, `ContextActionService`, `CFrame`, و `BindableEvent` في 3 مشاريع عملية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 200, fileName: 'CFrameMove.lua',
      title: 'تحريك وتوجيه منصة بـ `CFrame` (`CFrame.new` + الضرب `*`)',
      story: 'اضبط `game.Workspace.Part.CFrame = CFrame.new(0, 4, 0)`، ثم أزِحها بضربها في `CFrame.new(10, 2, -5)` واطبع `"CFrame updated"`!',
      requirements: [
        'اضبط `game.Workspace.Part.CFrame = CFrame.new(0, 4, 0)`.',
        'أزِحها بالضرب: `part.CFrame = part.CFrame * CFrame.new(10, 2, -5)` واطبع `"CFrame updated"`.'
      ],
      hint: 'local part = game.Workspace.Part part.CFrame = CFrame.new(0, 4, 0) part.CFrame = part.CFrame * CFrame.new(10, 2, -5) print("CFrame updated")',
      starterCode: `local part = game.Workspace.Part\n\n-- اضبط part.CFrame إلى (0, 4, 0) ثم اضربها في CFrame.new(10, 2, -5)\n`,
      referenceSolution: `local part = game.Workspace.Part\npart.CFrame = CFrame.new(0, 4, 0)\npart.CFrame = part.CFrame * CFrame.new(10, 2, -5)\nprint("CFrame updated")`,
      evaluate: (res) => {
        const p = res.workspace.Part;
        const posOk = Boolean(p && p.Position.X === 10 && p.Position.Y === 6 && p.Position.Z === -5);
        const outOk = res.outputs.some(s => String(s).includes('CFrame updated'));
        const tests = [
          { name: 'نتيجة `Part.Position` هي `(10, 6, -5)` بعد ضرب الـ `CFrame`', pass: posOk, detail: p ? p.Position.toString() : 'nil' },
          { name: 'طباعة `"CFrame updated"`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'إتقان عمليات CFrame 🧭', ok: posOk && outOk }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 260, fileName: 'SkillInput.lua',
      title: 'تفعيل مهارة بالكيبورد (`UserInputService.InputBegan` + `gameProcessedEvent`)',
      story: 'اربط `UserInputService.InputBegan` ليتجاهل `gameProcessedEvent` ويطبع `"Fireball!"` عند ضغط مفتاح `Enum.KeyCode.E`!',
      requirements: [
        'اجلب `UserInputService` عبر `game:GetService("UserInputService")`.',
        'اربط `InputBegan` وتجاهل `gameProcessedEvent` واطبع `"Fireball!"` عند `input.KeyCode == Enum.KeyCode.E`.'
      ],
      hint: 'UIS.InputBegan:Connect(function(input, gp) if gp then return end if input.KeyCode == Enum.KeyCode.E then print("Fireball!") end end)',
      starterCode: `local UIS = game:GetService("UserInputService")\n\n-- اربط UIS.InputBegan لطباعة "Fireball!" عند ضغط E\n`,
      referenceSolution: `local UIS = game:GetService("UserInputService")\nUIS.InputBegan:Connect(function(input, gp)\n  if gp then return end\n  if input.KeyCode == Enum.KeyCode.E then\n    print("Fireball!")\n  end\nend)`,
      evaluate: (res) => {
        if (res.services.UserInputService && res.services.UserInputService._pressKey) {
          res.services.UserInputService._pressKey('E');
        }
        const ok = res.outputs.some(s => String(s).includes('Fireball!'));
        const tests = [
          { name: 'التقاط مفتاح `E` عبر `UserInputService.InputBegan` وطباعة `"Fireball!"`', pass: ok, detail: ok ? 'OK' : 'missing' }
        ];
        return { passed: ok, tests, rubric: [{ label: 'إتقان UserInputService ⌨️', ok }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب — Studio)', xp: 380, mode: 'studio', showTriggers: true,
      title: 'بثّ حدث سيرفر-لسيرفر (`BindableEvent` بين سكريبتين داخل Studio)',
      story: 'التحدي المتكامل! داخل بيئة Studio، يطلق `RoundController` إشارة `RoundSignal:Fire("Night")`، فيلتقطها `WorldListener` عبر `.Event` ويغيّر `Lighting.ClockTime = 0` ويطبع `"Night mode!"`!',
      requirements: [
        'داخل `WorldListener` (`ServerScriptService`): اربط `ReplicatedStorage.RoundSignal.Event:Connect(function(mode) ... end)` ليضبط `game.Lighting.ClockTime = 0` ويطبع `"Night mode!"` إذا كانت `mode == "Night"`.',
        'داخل `RoundController` (`ServerScriptService`): أطلق `ReplicatedStorage.RoundSignal:Fire("Night")`.'
      ],
      hint: 'في WorldListener اربط signal.Event أولاً، وفي RoundController استدعِ signal:Fire("Night").',
      starterNodes: [
        { parentPath: 'ReplicatedStorage', className: 'BindableEvent', name: 'RoundSignal' },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'WorldListener', source: `local signal = game.ReplicatedStorage:WaitForChild("RoundSignal")\n\n-- اربط signal.Event لضبط game.Lighting.ClockTime = 0 وطباعة "Night mode!" عندما mode == "Night"\n` },
        { parentPath: 'ServerScriptService', className: 'Script', name: 'RoundController', source: `local signal = game.ReplicatedStorage:WaitForChild("RoundSignal")\n\n-- أطلق signal:Fire("Night")\n` }
      ],
      referenceSolution: `-- في WorldListener:\nlocal signal = game.ReplicatedStorage:WaitForChild("RoundSignal")\nsignal.Event:Connect(function(mode)\n  if mode == "Night" then\n    game.Lighting.ClockTime = 0\n    print("Night mode!")\n  end\nend)\n\n-- في RoundController:\nlocal signal = game.ReplicatedStorage:WaitForChild("RoundSignal")\nsignal:Fire("Night")`,
      evaluate: (res) => {
        const clockOk = res.services.Lighting && res.services.Lighting.ClockTime === 0;
        const outOk = res.outputs.some(s => String(s).includes('Night mode!'));
        const tests = [
          { name: 'تغيير `game.Lighting.ClockTime` إلى `0` عبر `BindableEvent`', pass: clockOk, detail: `ClockTime=${res.services.Lighting ? res.services.Lighting.ClockTime : 'nil'}` },
          { name: 'طباعة `"Night mode!"` من `WorldListener`', pass: outOk, detail: outOk ? 'OK' : 'missing' }
        ];
        return { passed: tests.every(x => x.pass), tests, rubric: [{ label: 'تواصل سيرفر-لسيرفر عبر BindableEvent 🔗', ok: clockOk && outOk }] };
      }
    }
  ]
};
