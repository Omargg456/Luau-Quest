'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadblocks['rb-beg-03'] = {
  id: 'rb-beg-03',
  title: 'بوابة التحدي #3 — الحلقات والأحداث وطوبة القتل',
  subtitle: 'بعد الدروس #11–#14: أثبت مهارتك في `for / while`, `break / continue`, `Touched`, `Debounce`, و `:FindFirstChild("Humanoid")` لبناء فخاخ حقيقية!',
  projects: [
    {
      tier: 'bronze', badge: '🥉 برونزي (سهل)', xp: 140, fileName: 'FilteredCountdown.lua',
      title: 'العدّاد الذكي (`for` + `continue` + `break`)',
      story: 'ابنِ عدّاداً يمر من `1` إلى `10` لكنه يتخطّى الرقم `4` ويتوقف نهائياً عند `6`، ثم يغيّر لون `Baseplate`.',
      requirements: [
        'اكتب حلقة `for i = 1, 10 do` تستخدم `continue` لتخطّي `i == 4` و `break` للتوقف بعد طباعة `6` (فتطبع `1, 2, 3, 5, 6`).',
        'غيّر `game.Workspace.Baseplate.BrickColor` إلى `BrickColor.new("Gold")`.'
      ],
      hint: 'for i = 1, 10 do if i == 4 then continue end print(i) if i == 6 then break end end',
      starterCode: `-- اكتب حلقة for تستخدم continue و break وغيّر لون Baseplate\n`,
      referenceSolution: `for i = 1, 10 do\n  if i == 4 then\n    continue\n  end\n  print(i)\n  if i == 6 then\n    break\n  end\nend\ngame.Workspace.Baseplate.BrickColor = BrickColor.new("Gold")`,
      evaluate: (res, code) => {
        const nums = res.printEvents.flat().filter(p => p.type === 'number').map(p => p.value);
        const seqOk = nums.length === 5 && [1,2,3,5,6].every((v, i) => nums[i] === v);
        const colOk = res.workspace.Baseplate && res.workspace.Baseplate.BrickColor === 'Gold';
        const tests = [
          { name: 'استخدام `continue` و `break`', pass: /\bcontinue\b/.test(code) && /\bbreak\b/.test(code), detail: 'Syntax OK' },
          { name: 'طباعة `1, 2, 3, 5, 6` بالضبط', pass: seqOk, detail: `Got: [${nums.join(', ')}]` },
          { name: 'تغيير لون `Baseplate` إلى `"Gold"`', pass: colOk, detail: `Color=${res.workspace.Baseplate ? res.workspace.Baseplate.BrickColor : 'nil'}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'كود نظيف بدون تكرار', ok: /\bfor\b/.test(code) }] };
      }
    },
    {
      tier: 'silver', badge: '🥈 فضي (متوسط)', xp: 200, fileName: 'TouchButton.lua',
      title: 'زر اللمس التفاعلي المحمي بـ `Debounce`',
      story: 'عندما يلمس اللاعب القطعة `game.Workspace.Part` يتغير لونها إلى `"Really red"` وتطبع رسالة، مع حماية `Debounce`.',
      requirements: [
        'عرّف متغير `local debounce = false`.',
        'اربط `game.Workspace.Part.Touched:Connect(function(otherPart) ... end)` مع فحص `debounce`.',
        'عند اللمس غيّر `Part.BrickColor` إلى `BrickColor.new("Really red")` واطبع `"Activated!"`.'
      ],
      hint: 'local part = game.Workspace.Part\nlocal debounce = false\npart.Touched:Connect(function(hit) if not debounce then debounce = true part.BrickColor = BrickColor.new("Really red") print("Activated!") debounce = false end end)',
      starterCode: `local part = game.Workspace.Part\nlocal debounce = false\n\n-- اربط حدث part.Touched مع Debounce هنا\n`,
      referenceSolution: `local part = game.Workspace.Part\nlocal debounce = false\npart.Touched:Connect(function(otherPart)\n  if not debounce then\n    debounce = true\n    part.BrickColor = BrickColor.new("Really red")\n    print("Activated!")\n    debounce = false\n  end\nend)`,
      evaluate: (res, code) => {
        res.triggerPartTouched('Part');
        const colOk = res.workspace.Part.BrickColor === 'Really red';
        const outOk = res.outputs.some(s => String(s).toLowerCase().includes('activated'));
        const hasDb = /debounce/.test(code) && /\bif\b/.test(code);
        const tests = [
          { name: 'ربط حدث `Part.Touched`', pass: res.workspace.Part.Touched._listenerCount() > 0, detail: 'Connected' },
          { name: 'تغيير لون القطعة إلى `"Really red"` عند اللمس', pass: colOk, detail: `BrickColor=${res.workspace.Part.BrickColor}` },
          { name: 'طباعة `"Activated!"` عند اللمس', pass: outOk, detail: outOk ? 'OK' : 'لم يُطبع' },
          { name: 'حماية الحدث بـ `Debounce`', pass: hasDb, detail: hasDb ? 'OK' : 'ناقص debounce' }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'تثبيت `Anchored = true` أو `Debounce`', ok: hasDb }] };
      }
    },
    {
      tier: 'gold', badge: '🥇 ذهبي (صعب)', xp: 280, mode: 'studio', showTriggers: true,
      title: 'طوبة القتل الحقيقية (`KillBrick` داخل Studio)',
      story: 'ابنِ طوبة قتل كاملة داخل `Workspace` تستخدم `script.Parent` و `:FindFirstChild("Humanoid")` لقتل اللاعب عند لمسها!',
      requirements: [
        'داخل `KillScript` (ابن `KillBrick`): استخدم `local killBrick = script.Parent`.',
        'اربط `killBrick.Touched:Connect(function(otherPart) ... end)`.',
        'ابحث بأمان عن `Humanoid` بـ `otherPart.Parent:FindFirstChild("Humanoid")` وإذا وُجد اضبط `humanoid.Health = 0`.'
      ],
      hint: 'local killBrick = script.Parent\nkillBrick.Touched:Connect(function(otherPart)\n  local hum = otherPart.Parent:FindFirstChild("Humanoid")\n  if hum then hum.Health = 0 end\nend)',
      starterNodes: [
        { parentPath: 'Workspace', className: 'Part', name: 'KillBrick', props: { BrickColor: 'Really red', Material: 'Neon', Anchored: true } },
        { parentPath: 'Workspace.KillBrick', className: 'Script', name: 'KillScript', source: `local killBrick = script.Parent\n\n-- اربط Touched وابحث عن Humanoid بـ FindFirstChild واضبط Health = 0\n` }
      ],
      referenceSolution: `local killBrick = script.Parent\nkillBrick.Touched:Connect(function(otherPart)\n  local humanoid = otherPart.Parent:FindFirstChild("Humanoid")\n  if humanoid then\n    humanoid.Health = 0\n    print("Player eliminated!")\n  end\nend)`,
      evaluate: (res, nodes) => {
        const kb = res.services.Workspace.FindFirstChild('KillBrick');
        const src = (nodes.find(n => n.name === 'KillScript') || {}).source || '';
        const hum = res.mockPlayer.Character && res.mockPlayer.Character.FindFirstChild('Humanoid');
        if (kb) res.triggerPartTouched('KillBrick');
        const dead = hum && hum.Health === 0;
        const tests = [
          { name: 'استخدام `script.Parent` و `:FindFirstChild("Humanoid")`', pass: /script\.Parent/.test(src) && /:FindFirstChild\s*\(\s*["']Humanoid["']\s*\)/.test(src), detail: 'Safe Lookup OK' },
          { name: 'ربط `KillBrick.Touched`', pass: Boolean(kb && kb.Touched._listenerCount() > 0), detail: 'Connected' },
          { name: 'تصفير `Humanoid.Health` عند لمس اللاعب للطوبة', pass: Boolean(dead), detail: `Health=${hum ? hum.Health : 'nil'}` }
        ];
        return { passed: tests.every(t => t.pass), tests, rubric: [{ label: 'كود محمول باستخدام `script.Parent`', ok: /script\.Parent/.test(src) }] };
      }
    }
  ]
};
