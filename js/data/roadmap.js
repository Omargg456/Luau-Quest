'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Tracks = [
  {
    id: 'beginner',
    badge: '🟢 1. المبتدئين',
    title: 'مسار المبتدئين (Beginner Scripting)',
    desc: 'البداية من الصفر داخل `Roblox Studio` فيديو تلو الآخر: المتغيرات، الخصائص، الدوال، الشروط، الحلقات، الأحداث، والجداول.'
  },
  {
    id: 'advanced',
    badge: '🔴 2. المحترفين',
    title: 'مسار المحترفين (Advanced Scripting)',
    desc: 'المرحلة الثانية — الأنظمة الاحترافية: `Vector3`, `CFrame`, `TweenService`, `ModuleScript`, `RemoteEvent`, `UserInputService`, `RunService`, `DataStore`, و `Raycast`.'
  },
  {
    id: 'gui',
    badge: '🎨 3. الواجهات',
    title: 'مسار الواجهات (GUI & HUD)',
    desc: 'المرحلة الثالثة — تصميم وبرمجة واجهات اللاعبين: `ScreenGui`, `Frame`, `TextButton`, `TextBox`, `UIListLayout`, `UICorner`, و `RichText`.'
  }
];

window.LuauQuest.Roadmap = [
  // ==================== 🟢 BEGINNER TRACK ====================
  { track: 'beginner', type: 'lesson', id: 'lesson-01', number: 1, title: 'Roblox Studio Basics — أساسيات ستوديو', subtitle: 'التحرك في العالم ثلاثي الأبعاد، نافذتي `Explorer` و `Properties`، وتعديل الـ `Part`', videoUrl: 'https://www.youtube.com/watch?v=9MUgLaF22Yo' },
  { track: 'beginner', type: 'lesson', id: 'lesson-02', number: 2, title: 'Printing — أول سكريبت والطباعة', subtitle: 'إنشاء أول `Script` وفتح `Output` وكتابة أوامر `print()` بالترتيب', videoUrl: 'https://www.youtube.com/watch?v=ei2Pc4xV1cQ' },
  { track: 'beginner', type: 'lesson', id: 'lesson-03', number: 3, title: 'Data Types — أنواع البيانات', subtitle: 'فهم `Boolean` و `Number` و `String` وربطها بخصائص الألعاب', videoUrl: 'https://www.youtube.com/watch?v=guBUdlA1s6A' },
  { track: 'beginner', type: 'lesson', id: 'lesson-04', number: 4, title: 'Variables — المتغيرات', subtitle: 'تخزين البيانات بكلمة `local`، تعديلها من مكان واحد، وأسلوب `camelCase`', videoUrl: 'https://www.youtube.com/watch?v=Irtrmwc_L30' },
  { track: 'beginner', type: 'roadblock', id: 'rb-01', title: 'بوابة التحدي #1 — أساسيات البيانات والمنطق', subtitle: '3 مشاريع متدرجة (برونزي 🥉 / فضي 🥈 / ذهبي 🥇) باختبار سلوكي حقيقي' },
  { track: 'beginner', type: 'lesson', id: 'lesson-05', number: 5, title: 'Properties — خصائص الكائنات', subtitle: 'تعديل الألوان والشفافية والخصائص برمجياً داخل اللعبة', videoUrl: 'https://www.youtube.com/watch?v=zuwX4qwQTs8' },
  { track: 'beginner', type: 'lesson', id: 'lesson-06', number: 6, title: 'Functions — الدوال', subtitle: 'تنظيم الكود في دوال قابلة لإعادة الاستدعاء بـ `local function ... end`', videoUrl: 'https://www.youtube.com/watch?v=f7aFVY5lCW4' },
  { track: 'beginner', type: 'lesson', id: 'lesson-07', number: 7, title: 'Parameters, Math, & Returns — الباراميترات والرياضيات والإرجاع', subtitle: 'تمرير القيم للدوال، العمليات الحسابية، وإرجاع النتائج بكلمة `return`', videoUrl: 'https://www.youtube.com/watch?v=kcxHckKcQxQ' },
  { track: 'beginner', type: 'lesson', id: 'lesson-08', number: 8, title: 'If Statements — الجمل الشرطية (if / elseif / else)', subtitle: 'اتخاذ القرارات والمقارنة بـ `==` ودمج الشروط داخل الدوال', videoUrl: 'https://www.youtube.com/watch?v=sTyqW1vSPSk' },
  { track: 'beginner', type: 'lesson', id: 'lesson-09', number: 9, title: 'Scoping — نطاق المتغيرات (local / Global / nil)', subtitle: 'سر كلمة `local`، حدود النطاق داخل الدوال و `if`، ونوع البيانات `nil`', videoUrl: 'https://www.youtube.com/watch?v=CJfDSEN-Q5Q' },
  { track: 'beginner', type: 'lesson', id: 'lesson-10', number: 10, title: 'Operators — العوامل المنطقية وعوامل المقارنة', subtitle: 'دمج وعكس الشروط بـ `and / or / not` والمقارنة بـ `==, ~=, >, <, >=, <=`', videoUrl: 'https://www.youtube.com/watch?v=udv7SG5ZTbQ' },
  { track: 'beginner', type: 'lesson', id: 'lesson-11', number: 11, title: 'Loops — الحلقات التكرارية (for / while / task.wait)', subtitle: 'تكرار الكود بحلقات `for` و `while` والحلقات المتداخلة وتلوين القطع بـ `task.wait()`', videoUrl: 'https://www.youtube.com/watch?v=sipD9pFL2lU' },
  { track: 'beginner', type: 'lesson', id: 'lesson-12', number: 12, title: 'Breaks, Continues & Comments — التحكم بالحلقات والتعليقات', subtitle: 'إيقاف الحلقة بـ `break` وتخطّي دورة بـ `continue` وكتابة التعليقات `--` و `--[[ ]]`', videoUrl: 'https://www.youtube.com/watch?v=wGOIHay5y2A' },
  { track: 'beginner', type: 'lesson', id: 'lesson-13', number: 13, title: 'Events — الأحداث (PlayerAdded / Touched / Debounce)', subtitle: 'ربط الأحداث بـ `:Connect()` والتعامل مع `PlayerAdded` و `Touched` وتقنية التهدئة `Debounce`', videoUrl: 'https://www.youtube.com/watch?v=Wp3WhFo-km4' },
  { track: 'beginner', type: 'lesson', id: 'lesson-14', number: 14, title: 'FindFirstChild & WaitForChild — البحث الآمن وبناء Kill Brick', subtitle: 'استخدام `script.Parent` و `:FindFirstChild()` و `:WaitForChild()` وبناء طوبة القتل `KillBrick`', videoUrl: 'https://www.youtube.com/watch?v=4cxqWRmtqyY' },
  { track: 'beginner', type: 'lesson', id: 'lesson-15', number: 15, title: 'Random — الأرقام العشوائية (math.random & Color3.fromRGB)', subtitle: 'توليد الأرقام العشوائية بـ `math.random()` وتغيير الألوان بـ `Color3.fromRGB()`', videoUrl: 'https://www.youtube.com/watch?v=5r1iB1aGuJk' },
  { track: 'beginner', type: 'lesson', id: 'lesson-16', number: 16, title: 'Playerstats — لوحة النقاط (Instance.new & leaderstats)', subtitle: 'إنشاء الكائنات بـ `Instance.new()` وبناء مجلد `leaderstats` و `IntValue` للعملات', videoUrl: 'https://www.youtube.com/watch?v=FPo3UNTfk-w' },
  { track: 'beginner', type: 'lesson', id: 'lesson-17', number: 17, title: 'Tables — الجداول (Arrays / Dictionaries / pairs & ipairs)', subtitle: 'المصفوفات والقواميس و `table.insert/remove/find` والتكرار بـ `pairs` و `:GetChildren()`', videoUrl: 'https://www.youtube.com/watch?v=PIyj-A9SZd4' },
  { track: 'beginner', type: 'lesson', id: 'lesson-18', number: 18, title: 'Final Game — بناء لعبتك الأولى (Timed Obby & Coins)', subtitle: 'تطبيق كل ما تعلمته: `ServerScriptService`, `CanCollide`, `GetPlayerFromCharacter`, و `+=`', videoUrl: 'https://www.youtube.com/watch?v=72jPOsUr_Bc' },

  // ==================== 🎨 GUI TRACK ====================
  { track: 'gui', type: 'lesson', id: 'gui-01', number: 1, title: 'ScreenGui & TextLabel — مدخل الواجهات', subtitle: 'بناء أول واجهة داخل `StarterGui` وفهم `UDim2` (Scale vs Offset)', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3Xnlu8u9hCYClLurMQYJIrz' },
  { track: 'gui', type: 'lesson', id: 'gui-02', number: 2, title: 'TextButton & TextBox — التفاعل مع اللاعب', subtitle: 'ربط `MouseButton1Click` و `FocusLost` عبر `LocalScript`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3Xnlu8u9hCYClLurMQYJIrz' },
  { track: 'gui', type: 'lesson', id: 'gui-03', number: 3, title: 'Frames, Layouts & Corners — تنظيم وتجميل الواجهة', subtitle: 'استخدام `Frame`, `ScrollingFrame`, `UIListLayout`, `UIGridLayout`, و `UICorner`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3Xnlu8u9hCYClLurMQYJIrz' },
  { track: 'gui', type: 'lesson', id: 'gui-04', number: 4, title: 'RichText & Gradients — النصوص المنسّقة والمؤثرات', subtitle: 'تلوين النصوص بـ `RichText` وتصميم التدرجات بـ `UIGradient`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3Xnlu8u9hCYClLurMQYJIrz' },

  // ==================== 🔴 ADVANCED TRACK ====================
  { track: 'advanced', type: 'lesson', id: 'adv-01', number: 1, title: 'Vector3 & CFrame — الرياضيات ثلاثية الأبعاد', subtitle: 'التحكم بالمواقع والاتجاهات والدوران باستخدام `Vector3` و `CFrame`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3WKkVHnadvhOOjz04AuMYAf' },
  { track: 'advanced', type: 'lesson', id: 'adv-02', number: 2, title: 'ModuleScripts & Metatables — المعمارية المعيارية', subtitle: 'تقسيم الكود بـ `ModuleScript` و `require()` وبناء كائنات بـ `setmetatable`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3WKkVHnadvhOOjz04AuMYAf' },
  { track: 'advanced', type: 'roadblock', id: 'rb-02', title: 'بوابة التحدي #2 — معمارية روبلوكس (Client / Server / Modules)', subtitle: 'مشاريع متعددة السكريبتات مع `Explorer` حقيقي: `ModuleScript` + `RemoteEvent` + عزل السيرفر والعميل' },
  { track: 'advanced', type: 'lesson', id: 'adv-03', number: 3, title: 'TweenService & UserInputService — التحريك والإدخال', subtitle: 'تحريك الخصائص بسلاسة بـ `TweenService` والتقاط الكيبورد بـ `UserInputService`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3WKkVHnadvhOOjz04AuMYAf' },
  { track: 'advanced', type: 'lesson', id: 'adv-04', number: 4, title: 'RunService, Coroutines & Raycasting — أنظمة متقدمة', subtitle: 'حلقات الفريم `Heartbeat`, المهام المتوازية `coroutine`, وإطلاق الأشعة `workspace:Raycast()`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3WKkVHnadvhOOjz04AuMYAf' }
];
