# Luau Quest v4.3 — منصة تعلّم ومحاكي روبلوكس التفاعلي

## ما الجديد في الإصدار v4.3
- **إكتمال أول 4 دروس من سلسلة BrawlDev:**
  - الدرس #1: `Roblox Studio Basics` (`js/data/lesson01.js`)
  - الدرس #2: `Printing` (`js/data/lesson02.js`)
  - الدرس #3: `Data Types` — مراجَع ومحدّث بالكامل (`js/data/lesson03.js`)
  - الدرس #4: `Variables` (`js/data/lesson04.js`)
- **تبديل عرض الخريطة:** زر تبديل فوري بين **🗺️ عرض الخريطة** و **📋 المسار العمودي** مع حفظ اختيارك تلقائياً.
- **تنسيق بصري واضح وآمن (`Security.formatRichText`):** ألوان مخصصة للمصطلحات البرمجية، خط عريض، قوائم نقطية، وعزل كامل لاتجاه العربي/الإنجليزي (`unicode-bidi: isolate`).

## طريقة التحديث على GitHub Codespaces (10 ثوانٍ)
- **لو عندك v4.1 مرفوع مسبقاً:** ارفع `patch-v4.3.zip` وشغّل:
  ```bash
  unzip -o patch-v4.3.zip
  rm patch-v4.3.zip
  git add .
  git commit -m "Update to Luau Quest v4.3 (Lessons 1-4 + Visual Upgrade)"
  git push
  ```
- **أو للرفع من الصفر:** استخدم `luau-quest-v4.3-full.zip` بنفس الأوامر.
