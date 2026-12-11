'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Lessons = window.LuauQuest.Lessons || {};
window.LuauQuest.Roadblocks = window.LuauQuest.Roadblocks || {};

window.LuauQuest.Roadmap = [
  { type: 'lesson', id: 'lesson-01', number: 1, title: 'Roblox Studio Basics — أساسيات ستوديو', subtitle: 'التحرك في العالم ثلاثي الأبعاد، نافذتي `Explorer` و `Properties`، وتعديل الـ `Part`', videoUrl: 'https://www.youtube.com/watch?v=9MUgLaF22Yo' },
  { type: 'lesson', id: 'lesson-02', number: 2, title: 'Printing — أول سكريبت والطباعة', subtitle: 'إنشاء أول `Script` وفتح `Output` وكتابة أوامر `print()` بالترتيب', videoUrl: 'https://www.youtube.com/watch?v=ei2Pc4xV1cQ' },
  { type: 'lesson', id: 'lesson-03', number: 3, title: 'Data Types — أنواع البيانات', subtitle: 'فهم `Boolean` و `Number` و `String` وربطها بخصائص الألعاب', videoUrl: 'https://www.youtube.com/watch?v=guBUdlA1s6A' },
  { type: 'lesson', id: 'lesson-04', number: 4, title: 'Variables — المتغيرات', subtitle: 'تخزين البيانات بكلمة `local`، تعديلها من مكان واحد، وأسلوب `camelCase`', videoUrl: 'https://www.youtube.com/watch?v=Irtrmwc_L30' },
  { type: 'roadblock', id: 'rb-01', title: 'بوابة التحدي #1 — أساسيات البيانات والمنطق', subtitle: '3 مشاريع متدرجة (برونزي 🥉 / فضي 🥈 / ذهبي 🥇) باختبار سلوكي حقيقي' },
  { type: 'lesson', id: 'lesson-05', number: 5, title: 'Properties — خصائص الكائنات', subtitle: 'تعديل الألوان والشفافية والخصائص برمجياً داخل اللعبة', videoUrl: 'https://www.youtube.com/watch?v=zuwX4qwQTs8' },
  { type: 'lesson', id: 'lesson-06', number: 6, title: 'Functions — الدوال', subtitle: 'تنظيم الكود في أوامر قابلة لإعادة الاستدعاء', videoUrl: 'https://www.youtube.com/watch?v=f7aFVY5lCW4' },
  { type: 'roadblock', id: 'rb-02', title: 'بوابة التحدي #2 — معمارية روبلوكس (Client / Server / Modules)', subtitle: 'مشاريع متعددة السكريبتات مع `Explorer` حقيقي: `ModuleScript` + `RemoteEvent` + عزل السيرفر والعميل' }
];
