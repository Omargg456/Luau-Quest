# Luau Quest v5.0 — منصة تعلّم ومحاكي روبلوكس التفاعلي الشامل

## أبرز ترقيات الإصدار الرئيسي v5.0
- **شجرة `Explorer` متكاملة (13 خدمة + تداخل لا نهائي):** طيّ وفتح، بحث فوري، قائمة إضافة ذكية `+` حسب السياق، إعادة تسمية متسلسلة، تكرار، وحذف.
- **نافذة `Properties` تفاعلية ومصنّفة:** تعديل مباشر (`Checkbox`, منزلقات، منتقي ألوان `Color3` و `BrickColor`, `Material`, `Vector3`, `Script.Enabled`).
- **محرك `Luau` متكامل:** `repeat..until`, `continue`, التعيين المتعدد، `Metatables`، `Coroutines`، `Vector3`, `CFrame`, `UDim2`, `Color3`, `Random`, `Enum`, وتوسيع كامل لمكتبات `string`, `table`, `math`.
- **خدمات روبلوكس v2:** `Character / Humanoid`، `TweenService`، `UserInputService`، `ContextActionService`، `RunService`، `Workspace:Raycast()`، `Lighting`، `SoundService`، `BadgeService`، `TeleportService`، `Debris`، و `HttpService` المحلي.
- **المعاينة الحية (`Live Viewport & GUI Preview`):** معاينة العالم (`Stage` + إضاءة ديناميكية + HUD اللاعب) ومعاينة الواجهات التفاعلية (`ScreenGui`, `Frame`, `TextButton`, `TextBox`, `UICorner`, `UIListLayout`, `RichText`).
- **الخريطة بـ 3 مسارات:** 🟢 المبتدئين (`Beginner`) / 🎨 الواجهات (`GUI`) / 🔴 المتقدمين (`Advanced`) مع التبديل بين **عرض الخريطة** و**المسار العمودي**.

## طريقة التحديث على GitHub Codespaces
لأن `v5.0` إصدار رئيسي قسّم `roblox-api.js` إلى `instances.js` و `services.js`، نفّذ الأوامر التالية في Terminal:
```bash
unzip -o luau-quest-v5.0-full.zip
rm -f luau-quest-v5.0-full.zip js/engine/roblox-api.js
git add .
git commit -m "Release Luau Quest v5.0 (Full Studio Lab & 3-Track Platform)"
git push
```
