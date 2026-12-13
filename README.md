# Luau Quest v7.0 — المنصة الكاملة لتعلّم برمجة روبلوكس (Luau)

## ما الجديد في الإصدار `v7.0`؟
* **المنهج الكامل (71 درساً + 19 بوابة تحدي + 250 أداة في صندوق الأدوات):**
  * 🟢 **مسار المبتدئين:** 18 درساً + 4 بوابات تحدي (مكتمل 100%).
  * 🎨 **مسار الواجهات (`GUI & HUD`):** 16 درساً + 4 بوابات تحدي (مكتمل 100%).
  * 🔴 **مسار المحترفين (`Advanced`):** 37 درساً + 11 بوابة تحدي (مكتمل 100%).
* **نظام التكرار المتباعد (`🧠 المراجعة الذكية — SRS`):**
  * محرك جدولة Leitner بـ 5 صناديق (`1 ← 3 ← 7 ← 14 ← 30` يوماً) في `js/srs.js` وواجهة `js/ui/review.js`.
  * يدمج تلقائياً أسئلة الدروس المكتملة مع بطاقات استرجاع `Toolbox`، ومؤشر قوة الذاكرة لكل مسار، وحفظ كامل داخل `Export / Import JSON`.
* **ترقية محرك `Luau` ومختبر `Studio`:**
  * دعم `Debris._items`، `string.gmatch()`، `coroutine.close()`، `task.cancel()`، `DateTime`، `time()`، `workspace:Spherecast()`، `ContextActionService`، ومحاكاة محلية لـ `MarketplaceService` و `PathfindingService` و `HapticService` و `ContentProvider`.
* **تدقيق أمان كامل (`Security Audit`):**
  * `CSP` صارم (`default-src 'none'`, `script-src 'self'`, `connect-src 'none'`), بدون `eval()` أو اتصالات خارجية.

## خطوات الرفع على GitHub Pages / Codespaces
```bash
unzip -o Luau-Quest-v7.0.zip
rm -f Luau-Quest-v7.0.zip
git add .
git commit -m "Release Luau Quest v7.0: Complete 71-Lesson Curriculum + SRS + Engine Polish"
git push
```
