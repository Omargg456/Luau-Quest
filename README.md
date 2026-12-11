# Luau Quest v4.1 — منصة تعلّم ومحاكي روبلوكس التفاعلي

## هيكل المشروع (Modular Architecture)
- `index.html`: الصفحة الرئيسية مع سياسة أمان صارمة (`CSP: script-src 'self'`).
- `css/`: ملفات التصميم (`style.css`, `studio.css`).
- `js/security.js` & `js/storage.js`: أدوات التعقيم والحفظ المحلي المحصّن.
- `js/engine/`: محرك Luau ومحاكي روبلوكس (`lexer.js`, `parser.js`, `roblox-api.js`, `runtime.js`).
- `js/ui/`: مكونات الواجهة (`editor.js`, `explorer.js`, `quiz.js`, `roadblock.js`, `sandbox.js`).
- `js/data/`: بيانات الدروس وبوابات التحدي (`roadmap.js`, `lesson03.js`, `roadblock01.js`, `roadblock02.js`).
- `js/app.js`: ربط التطبيق وإدارة التنقل.

## تشغيل على GitHub Pages
ارفع جميع الملفات والمجلدات بنفس الهيكل إلى جذر المستودع، ثم فعّل **Settings → Pages → Deploy from a branch (`main` / `root`)**.
