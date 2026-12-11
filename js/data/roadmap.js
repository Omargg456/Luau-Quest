'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Tracks = [
  {
    id: 'beginner',
    badge: '🟢 المبتدئين',
    title: 'مسار المبتدئين (Beginner Scripting)',
    desc: 'من الصفر داخل `Roblox Studio` حتى بناء لعبة كاملة: المتغيرات، الخصائص، الدوال، الشروط، الحلقات، الأحداث، والجداول.'
  },
  {
    id: 'gui',
    badge: '🎨 الواجهات',
    title: 'مسار الواجهات (GUI & HUD)',
    desc: 'تصميم وبرمجة واجهات اللاعبين باستخدام `ScreenGui`, `Frame`, `TextButton`, `TextBox`, `UIListLayout`, `UICorner`, و `RichText`.'
  },
  {
    id: 'advanced',
    badge: '🔴 المتقدمين',
    title: 'مسار المتقدمين (Advanced Scripting)',
    desc: 'مفاهيم الأنظمة الاحترافية: `Vector3`, `CFrame`, `TweenService`, `ModuleScript`, `RemoteEvent`, `UserInputService`, `RunService`, `DataStore`, و `Raycast`.'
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
  { track: 'beginner', type: 'lesson', id: 'lesson-06', number: 6, title: 'Functions — الدوال', subtitle: 'تنظيم الكود في أوامر قابلة لإعادة الاستدعاء مع الباراميترات', videoUrl: 'https://www.youtube.com/watch?v=f7aFVY5lCW4' },
  { track: 'beginner', type: 'lesson', id: 'lesson-07', number: 7, title: 'If Statements — الجمل الشرطية', subtitle: 'اتخاذ القرارات داخل اللعبة باستخدام `if`, `elseif`, `else`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3W_CGDzYOp7enyHlOuO3MtC' },
  { track: 'beginner', type: 'lesson', id: 'lesson-08', number: 8, title: 'Loops & Events — الحلقات والأحداث', subtitle: 'حلقات `for` و `while` و `repeat` وربط أحداث `.Touched`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3W_CGDzYOp7enyHlOuO3MtC' },
  { track: 'beginner', type: 'lesson', id: 'lesson-09', number: 9, title: 'Tables & Leaderstats — الجداول ولوحة النقاط', subtitle: 'تخزين القوائم واستخدام `pairs` / `ipairs` وبناء `leaderstats`', videoUrl: 'https://youtube.com/playlist?list=PLQ1Qd31Hmi3W_CGDzYOp7enyHlOuO3MtC' },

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
